import { BibGourmand } from '@/components/BibGourmand';
import { MichelinStar } from '@/components/MichelinStar';
import { ScrollColorText } from '@/components/ScrollColorText';
import { metaData, socialLinks } from '@/config';
import {
	getAdjacentPosts,
	getPostBySlug,
	loadPostComponent,
	readingTime,
	type MDXComponent,
} from '@/lib/mdx';
import { format, parseISO } from 'date-fns';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, Navigate, useParams } from 'react-router-dom';

export default function FieldNotesPost() {
	const { slug } = useParams<{ slug: string }>();
	const post = slug ? getPostBySlug(slug) : null;
	const [PostComponent, setPostComponent] = useState<MDXComponent | null>(
		null
	);

	useEffect(() => {
		if (!slug || !post) return;
		loadPostComponent(slug).then((comp) => setPostComponent(() => comp));
	}, [slug, post]);

	if (!post) return <Navigate to="/404" replace />;

	const { prev, next } = getAdjacentPosts(post.slug);

	return (
		<article>
			<Helmet>
				<title>
					{post.title} | {metaData.name}
				</title>
				<meta name="description" content={post.excerpt} />
			</Helmet>
			<Link
				to="/fieldnotes"
				className="text-xs text-meta hover:text-ink transition-colors mb-6 inline-block"
			>
				← All Field Notes
			</Link>
			<header className="mb-12 max-w-2xl">
				<h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-3">
					{post.title}
				</h1>
				{post.excerpt && (
					<p className="text-lg text-muted mb-5">{post.excerpt}</p>
				)}
				<div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-meta">
					<time dateTime={post.date}>
						{format(parseISO(post.date), 'MMMM d, yyyy')}
					</time>
					<span aria-hidden="true">·</span>
					<span>{readingTime(post.wordCount)}</span>
					{post.tags && post.tags.length > 0 && (
						<>
							<span aria-hidden="true">·</span>
							<span className="flex flex-wrap gap-2">
								{post.tags.map((tag) => (
									<Link
										key={tag}
										to={`/fieldnotes/tags/${tag}`}
										className="text-xs text-meta hover:text-ink border border-line hover:border-faint rounded px-2 py-0.5 uppercase transition-colors"
									>
										#{tag}
									</Link>
								))}
							</span>
						</>
					)}
				</div>
			</header>
			<div className="prose prose-neutral max-w-2xl">
				{PostComponent ? (
					<PostComponent
						components={{
							p: (props: object) => (
								<ScrollColorText {...props} />
							),
							MichelinStar,
							BibGourmand,
						}}
					/>
				) : (
					<p className="text-meta">Loading…</p>
				)}
			</div>

			<footer className="mt-12 max-w-2xl border-t border-line pt-6 flex flex-wrap items-start justify-between gap-4">
				<p className="text-sm text-muted max-w-md">
					Written by{' '}
					<Link to="/about" className="text-ink hover:text-muted transition-colors">
						Andrew Whitely
					</Link>
					, a software engineer. See{' '}
					<Link to="/works" className="text-ink hover:text-muted transition-colors">
						what I've built
					</Link>{' '}
					or{' '}
					<a href={socialLinks.email} className="text-ink hover:text-muted transition-colors">
						say hi
					</a>
					.
				</p>
				<ShareButton title={post.title} />
			</footer>

			{(prev || next) && (
				<div className="mt-8 max-w-2xl flex justify-between gap-6 py-4">
					{prev && (
						<Link
							to={`/fieldnotes/${prev.slug}`}
							className="text-sm text-muted hover:text-ink transition-colors"
						>
							← {prev.title}
						</Link>
					)}
					{next && (
						<Link
							to={`/fieldnotes/${next.slug}`}
							className="text-sm text-muted hover:text-ink transition-colors ml-auto"
						>
							{next.title} →
						</Link>
					)}
				</div>
			)}
		</article>
	);
}

function ShareButton({ title }: { title: string }) {
	const [copied, setCopied] = useState(false);

	const share = async () => {
		const url = window.location.href;
		if (navigator.share) {
			try {
				await navigator.share({ title, url });
				return;
			} catch (err) {
				// user dismissed the sheet — nothing to do
				if ((err as Error).name === 'AbortError') return;
			}
		}
		try {
			await navigator.clipboard.writeText(url);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch {
			window.prompt('Copy this link:', url);
		}
	};

	return (
		<button
			type="button"
			onClick={share}
			className="text-sm text-muted hover:text-ink border border-line hover:border-faint rounded px-3 py-1 transition-colors"
			aria-live="polite"
		>
			{copied ? 'Link copied' : 'Share this note'}
		</button>
	);
}
