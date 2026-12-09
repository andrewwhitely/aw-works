import { ScrollColorText } from '@/components/ScrollColorText';
import { metaData, socialLinks } from '@/config';
import { Helmet } from 'react-helmet-async';
import { Link, useLocation } from 'react-router-dom';

export default function About() {
	const { pathname } = useLocation();
	return (
		<section>
			<Helmet>
				<title>About | {metaData.name}</title>
				<meta name="description" content="About | Andrew Whitely" />
			</Helmet>
			<h1 className="mb-8 text-sm font-medium tracking-widest uppercase text-muted">
				About
			</h1>
			<p className="mb-6 text-sm text-meta">
				Andrew Whitely ("white-lee") · he/him · Charlotte, NC
			</p>
			<div className="prose prose-neutral mb-12">
				<ScrollColorText>
					I'm a software engineer who loves diving into the deep end.
					As early as I can remember, I was always finding ways to
					build things on my computer &mdash; virtual servers to host
					radio stations, spinning up web forums, developing games,
					and more. I always had a passion for making things that
					looked great, felt great, and helped people.
				</ScrollColorText>
				<ScrollColorText>
					My first <span className="font-display font-semibold">oh, wow</span>{' '}
					moment was when I would spend hours making{' '}
					<a
						href="https://x.com/ilyamiskov/status/1679535386987462656"
						target="_blank"
						rel="noopener noreferrer"
					>
						userbars
					</a>{' '}
					on a RuneScape private server forum. I was obsessed with exploring
					Photoshop and just learning as much as I could about design.
					This exposure and love for how I was able to create such
					simple graphics has stuck with me and is a driving force
					that I bring to the products I build today &mdash; nearly a
					decade of it is over on my{' '}
					<Link to="/experience">experience</Link> page.
				</ScrollColorText>
				<ScrollColorText>
					When I'm not coding, you can find me bingeing YouTube videos
					on the history of video games, watching Formula 1, or
					cycling. I also love{' '}
					<a
						href="https://letterboxd.com/andrewwhitely"
						target="_blank"
						rel="noopener noreferrer"
					>
						movies
					</a>
					,{' '}
					<Link
						key="photos"
						to="/photos"
						className={`transition-colors ${
							pathname
								? 'text-ink'
								: 'text-muted hover:text-ink'
						}`}
					>
						photography
					</Link>
					, and am always trying to{' '}
					<a
						href="https://fable.co/fabler/andrewwhitely-192731124337"
						target="_blank"
						rel="noopener noreferrer"
					>
						read
					</a>{' '}
					a good book.
				</ScrollColorText>
			</div>
			<figure className="mb-12">
				<div className="flex flex-col gap-1.5">
					{[
						['software-engineer', 'Software Engineer'],
						['film-photographer', 'Film Photographer'],
						['chronic-hobbyist', 'Chronic Hobbyist'],
					].map(([file, label]) => (
						<img
							key={file}
							src={`/userbars/${file}.png`}
							alt={`Userbar: ${label}`}
							width={450}
							height={25}
							className="h-auto w-[450px] max-w-full [image-rendering:pixelated]"
						/>
					))}
				</div>
				<figcaption className="mt-3 text-xs text-meta">
					Userbars, made the way I made them on that forum.
				</figcaption>
			</figure>
			<div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6 mb-12 text-sm">
				<Link
					to="/works"
					className="text-ink underline decoration-ghost underline-offset-4 hover:decoration-ink transition-colors"
				>
					See what I've built →
				</Link>
				<a
					href={socialLinks.email}
					className="text-muted hover:text-ink transition-colors"
				>
					Say hi at {socialLinks.email.replace('mailto:', '')}
				</a>
			</div>
		</section>
	);
}
