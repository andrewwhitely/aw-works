import { metaData } from '@/config';
import { getAllPosts, type Post } from '@/lib/mdx';
import { format, parseISO } from 'date-fns';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const description = 'Notes from whatever I’m into at the moment — films, trips, and things I’ve been building.';

function FieldNotesList({ posts }: { posts: Post[] }) {
	return (
		<ul className="space-y-5">
			{posts.map((post) => (
				<li key={post.slug}>
					<Link to={`/fieldnotes/${post.slug}`} className="group block">
						<span className="flex items-baseline gap-2">
							<span className="text-sm text-ink group-hover:text-muted transition-colors shrink-0">
								{post.title}
							</span>
							<span className="flex-1 border-b border-dotted border-line mb-[3px]" />
							<span className="text-xs text-meta shrink-0 tabular-nums">
								{format(parseISO(post.date), 'MMM d, yyyy')}
							</span>
						</span>
						{post.excerpt && (
							<span className="mt-1 block text-sm text-muted max-w-2xl">
								{post.excerpt}
							</span>
						)}
					</Link>
				</li>
			))}
		</ul>
	);
}

export default function FieldNotes() {
	const posts = getAllPosts();

	return (
		<section>
			<Helmet>
				<title>Field Notes | {metaData.name}</title>
				<meta name="description" content={description} />
			</Helmet>
			<h1 className="mb-8 text-sm font-medium tracking-widest uppercase text-muted">
				Field Notes
			</h1>
			{/* <p className="mb-3 max-w-2xl text-ink">{description}</p>
			<div className="mb-10 flex gap-4 text-xs text-meta">
				<Link
					to="/fieldnotes/tags"
					className="hover:text-ink transition-colors"
				>
					Browse by tag
				</Link>
				<a href="/rss.xml" className="hover:text-ink transition-colors">
					RSS feed
				</a>
			</div> */}
			<FieldNotesList posts={posts} />
		</section>
	);
}
