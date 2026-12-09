import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { metaData, socialLinks } from '@/config';

const linkClass =
	'text-ink underline decoration-ghost underline-offset-4 hover:decoration-ink transition-colors';

export default function NotFound() {
	return (
		<section className="max-w-2xl py-8">
			<Helmet>
				<title>404 | {metaData.name}</title>
			</Helmet>
			<div className="mb-8">
				<img
					src="/userbars/404.png"
					alt="Userbar: 404 – Oh man, you're lost"
					width={450}
					height={25}
					className="h-auto w-[450px] max-w-full [image-rendering:pixelated]"
				/>
			</div>
			<p className="text-sm font-medium tracking-widest uppercase text-muted mb-3">
				404
			</p>
			<h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink mb-4">
				Nothing here — yet.
			</h1>
			<p className="mb-8 text-muted">
				This page doesn’t exist. It may have moved, or the link has a
				typo in it.
			</p>
			<ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
				<li>
					<Link to="/" className={linkClass}>
						Go home
					</Link>
				</li>
				<li>
					<Link to="/works" className={linkClass}>
						See my work
					</Link>
				</li>
				<li>
					<Link to="/fieldnotes" className={linkClass}>
						Read field notes
					</Link>
				</li>
				<li>
					<a href={socialLinks.email} className={linkClass}>
						Tell me what broke
					</a>
				</li>
			</ul>
		</section>
	);
}
