import mdx from '@mdx-js/rollup';
import react from '@vitejs/plugin-react';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import remarkFrontmatter from 'remark-frontmatter';
import remarkMath from 'remark-math';
import remarkMdxFrontmatter from 'remark-mdx-frontmatter';
import { visit } from 'unist-util-visit';
import { Feed } from 'feed';
import { readdirSync, readFileSync } from 'fs';
import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'path';

// ─── Field Notes RSS feed ────────────────────────────────────────────────────
// Frontmatter here is flat `key: 'value'` / `key: ['a', 'b']`, so a tiny
// parser is enough and avoids pulling in a YAML dependency.
function readFrontmatter(source: string): Record<string, unknown> {
	const match = source.match(/^---\n([\s\S]*?)\n---/);
	if (!match) return {};
	const data: Record<string, unknown> = {};
	for (const line of match[1].split('\n')) {
		const m = line.match(/^(\w+):\s*(.*)$/);
		if (!m) continue;
		const raw = m[2].trim();
		if (raw.startsWith('[')) {
			data[m[1]] = [...raw.matchAll(/'([^']*)'|"([^"]*)"/g)].map(
				(x) => x[1] ?? x[2]
			);
		} else if (raw === 'true' || raw === 'false') {
			data[m[1]] = raw === 'true';
		} else {
			data[m[1]] = raw.replace(/^['"]|['"]$/g, '');
		}
	}
	return data;
}

function buildRss(): string {
	const site = 'https://www.aw.works';
	const dir = resolve(__dirname, 'content/posts');
	const feed = new Feed({
		title: 'Field Notes — Andrew Whitely',
		description:
			'Notes from whatever I’m into at the moment — films, trips, and things I’ve been building.',
		id: `${site}/fieldnotes`,
		link: `${site}/fieldnotes`,
		language: 'en',
		copyright: `© ${new Date().getFullYear()} Andrew Whitely`,
		feedLinks: { rss: `${site}/rss.xml` },
		author: { name: 'Andrew Whitely', link: site },
	});
	readdirSync(dir)
		.filter((f) => f.endsWith('.mdx') && !f.startsWith('_'))
		.map((f) => ({
			slug: f.replace(/\.mdx$/, ''),
			fm: readFrontmatter(readFileSync(resolve(dir, f), 'utf8')),
		}))
		.filter(({ fm }) => !fm.draft && fm.title && fm.date)
		.sort((a, b) => (String(a.fm.date) < String(b.fm.date) ? 1 : -1))
		.forEach(({ slug, fm }) => {
			const link = `${site}/fieldnotes/${slug}`;
			feed.addItem({
				title: String(fm.title),
				id: link,
				link,
				description: fm.excerpt ? String(fm.excerpt) : undefined,
				date: new Date(`${fm.date}T12:00:00Z`),
				category: ((fm.tags as string[]) ?? []).map((name) => ({ name })),
			});
		});
	return feed.rss2();
}

function rssFeed(): Plugin {
	return {
		name: 'aw-rss-feed',
		configureServer(server) {
			server.middlewares.use('/rss.xml', (_req, res) => {
				res.setHeader('Content-Type', 'application/rss+xml; charset=utf-8');
				res.end(buildRss());
			});
		},
		generateBundle() {
			this.emitFile({ type: 'asset', fileName: 'rss.xml', source: buildRss() });
		},
	};
}

function remarkWordCount() {
	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	return (tree: any) => {
		let count = 0;
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		visit(tree, (node: any) => {
			if (node.type === 'text' || node.type === 'inlineCode') {
				count += node.value.trim().split(/\s+/).filter(Boolean).length;
			}
		});
		tree.children.unshift({
			type: 'mdxjsEsm',
			value: `export const wordCount = ${count}`,
			data: {
				estree: {
					type: 'Program',
					sourceType: 'module',
					comments: [],
					body: [
						{
							type: 'ExportNamedDeclaration',
							specifiers: [],
							source: null,
							declaration: {
								type: 'VariableDeclaration',
								kind: 'const',
								declarations: [
									{
										type: 'VariableDeclarator',
										id: { type: 'Identifier', name: 'wordCount' },
										init: {
											type: 'Literal',
											value: count,
											raw: String(count),
										},
									},
								],
							},
						},
					],
				},
			},
		});
	};
}

export default defineConfig({
	plugins: [
		{
			enforce: 'pre',
			...mdx({
				remarkPlugins: [
					remarkFrontmatter,
					remarkMdxFrontmatter,
					remarkWordCount,
					remarkMath,
				],
				rehypePlugins: [rehypeSlug, rehypeKatex],
			}),
		},
		react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
		rssFeed(),
	],
	resolve: {
		alias: {
			'@': resolve(__dirname, 'src'),
		},
	},
	server: {
		proxy: {
			'/api': 'https://aw.works',
		},
	},
	build: {
		outDir: 'dist',
	},
});
