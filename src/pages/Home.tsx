import { metaData, status } from '@/config';
import { Jobs, endKey } from '@/data/experience-data';
import { projects } from '@/data/works-data';
import { getAllPosts } from '@/lib/mdx';
import { format, parseISO } from 'date-fns';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

const container = {
	hidden: {},
	show: { transition: { staggerChildren: 0.1 } },
};

const item = {
	hidden: { opacity: 0, y: 10 },
	show: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.4, ease: 'easeOut' as const },
	},
};

// One word rotates inside a fixed sentence, so the full pitch is always readable.
const verbs = ['feels'];

const FEATURED = ['crumbs', 'pins'];

function RotatingText({
	words,
	interval = 2200,
	delay = 0,
}: {
	words: string[];
	interval?: number;
	/** Wait this long before the first swap, so two rotators don't change together */
	delay?: number;
}) {
	const reduce = useReducedMotion();
	const [index, setIndex] = useState(0);
	const measureRefs = useRef<(HTMLSpanElement | null)[]>([]);
	const [widths, setWidths] = useState<number[]>([]);

	useEffect(() => {
		if (reduce) return;
		let id: ReturnType<typeof setInterval> | undefined;
		const start = setTimeout(() => {
			id = setInterval(
				() => setIndex((i) => (i + 1) % words.length),
				interval
			);
		}, delay);
		return () => {
			clearTimeout(start);
			clearInterval(id);
		};
	}, [reduce, words.length, interval, delay]);

	// Measure every word so the slot can resize to fit each one. The headline's
	// size is fluid, so re-measure on resize and once the webfont has loaded.
	useLayoutEffect(() => {
		const measure = () =>
			setWidths(
				measureRefs.current.map(
					(el) => el?.getBoundingClientRect().width ?? 0
				)
			);
		measure();
		document.fonts?.ready.then(measure).catch(() => {});
		window.addEventListener('resize', measure);
		return () => window.removeEventListener('resize', measure);
	}, [words]);

	const width = widths[index];

	return (
		<motion.span
			className="relative inline-block whitespace-nowrap align-baseline"
			initial={false}
			animate={width ? { width } : undefined}
			transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
		>
			{/* off-screen copies of each word, used only for measuring */}
			<span aria-hidden="true" className="pointer-events-none invisible absolute left-0 top-0">
				{words.map((v, i) => (
					<span
						key={v}
						ref={(el) => {
							measureRefs.current[i] = el;
						}}
						className="absolute left-0 top-0 whitespace-nowrap"
					>
						{v}
					</span>
				))}
			</span>
			<AnimatePresence mode="wait" initial={false}>
				<motion.span
					key={words[index]}
					className="inline-block"
					initial={{ opacity: 0, y: '0.3em' }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: '-0.3em' }}
					transition={{ duration: 0.25, ease: 'easeOut' }}
				>
					{words[index]}
				</motion.span>
			</AnimatePresence>
		</motion.span>
	);
}

export default function Home() {
	const current = Jobs.find((j) => j.current && j.role);
	const past = Jobs.filter((j) => !j.current && j.role)
		.sort((a, b) => endKey(b) - endKey(a))
		.slice(0, 2)
		.map((j) => j.title);
	const latestPosts = getAllPosts().slice(0, 3);
	const featured = FEATURED.map((slug) =>
		projects.find((p) => p.slug === slug)
	).filter((p): p is NonNullable<typeof p> => Boolean(p));

	return (
		<section>
			<Helmet>
				<title>{metaData.title}</title>
				<meta name="description" content={metaData.description} />
				<meta property="og:title" content={metaData.title} />
				<meta
					property="og:description"
					content={metaData.description}
				/>
				<meta property="og:image" content={metaData.ogImage} />
				<meta property="og:url" content={metaData.baseUrl} />
				<meta name="twitter:card" content="summary_large_image" />
			</Helmet>

			<motion.div
				variants={container}
				initial="hidden"
				animate="show"
			>
				<motion.h1
					variants={item}
					className="font-display font-semibold text-[clamp(1.75rem,4.2vw,3.25rem)] leading-[1.1] tracking-[-0.035em] text-ink max-w-4xl text-balance"
				>
					{/* <RotatingText words={verbs} /> */}
					I build software that makes people excited to use it.{' '}
					<span className="text-faint">Over two decades in, with no plans on stopping.
					</span>
				</motion.h1>

				<motion.p
					variants={item}
					className="mt-6 text-sm text-ink-2"
				>
					<span
						aria-hidden="true"
						className="relative mr-2 inline-flex h-2 w-2 align-middle -translate-y-px"
					>
						<span className="absolute inline-flex h-full w-full rounded-full bg-[#3fae6a] opacity-60 motion-safe:animate-ping" />
						<span className="relative inline-flex h-2 w-2 rounded-full bg-[#3fae6a]" />
					</span>
					{status ? (
						<span>{status}</span>
					) : (
						<span>
							{current && (
								<>
									Currently a {current.role} at{' '}
									<a
										href={current.url}
										target="_blank"
										rel="noopener noreferrer"
										className="text-ink underline decoration-ghost underline-offset-4 hover:decoration-ink transition-colors"
									>
										{current.title}
									</a>
								</>
							)}					
							{/* {past.length > 0 && (
								<span className="text-meta">
									{' '}
									· previously {past.join(', ')}
								</span>
							)} */}
						</span>
					)}
				</motion.p>

				{/* <motion.div
					variants={item}
					className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm"
				>
					<Link
						to="/works"
						className="text-ink underline decoration-ghost underline-offset-4 hover:decoration-ink transition-colors"
					>
						See the work →
					</Link>
					<Link
						to="/about"
						className="text-muted hover:text-ink transition-colors"
					>
						About me
					</Link>
				</motion.div> */}

				{featured.length > 0 && (
					<motion.div variants={item} className="mt-16">
						<div className="mb-4 flex items-baseline justify-between">
							<h2 className="font-sans text-xs font-medium tracking-widest uppercase text-muted">
								Selected work
							</h2>
							<Link
								to="/works"
								className="text-xs text-meta hover:text-ink transition-colors"
							>
								View More →
							</Link>
						</div>
						<ul className="grid gap-3 sm:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
							{featured.map((p) => (
								<li key={p.slug}>
									<Link
										to={`/works/${p.slug}`}
										className="group flex h-full flex-col justify-between gap-10 rounded-lg border border-line bg-surface/60 p-5 transition-all hover:-translate-y-0.5 hover:border-ghost hover:bg-surface"
									>
										<span className="text-xs text-meta tabular-nums">
											{p.year} ·{' '}
											{(Array.isArray(p.category)
												? p.category
												: [p.category]
											).join(' / ')}
										</span>
										<span>
											<span className="block font-display font-semibold text-2xl tracking-tight text-ink">
												{p.title}
											</span>
											<span className="mt-1 block text-sm text-muted">
												{p.description}
											</span>
										</span>
									</Link>
								</li>
							))}
						</ul>
					</motion.div>
				)}

				{latestPosts.length > 0 && (
					<motion.div variants={item} className="mt-16">
						<div className="mb-2 flex items-baseline justify-between">
							<h2 className="font-sans text-xs font-medium tracking-widest uppercase text-muted">
								Field notes
							</h2>
							<Link
								to="/fieldnotes"
								className="text-xs text-meta hover:text-ink transition-colors"
							>
								Read More →
							</Link>
						</div>
						<ul>
							{latestPosts.map((post) => (
								<li key={post.slug}>
									<Link
										to={`/fieldnotes/${post.slug}`}
										className="group flex items-baseline justify-between gap-6 border-b border-line py-4"
									>
										<span className="min-w-0">
											<span className="block font-display text-lg font-semibold tracking-tight text-ink transition-colors group-hover:text-ink-2">
												{post.title}
											</span>
											<span className="block truncate text-sm text-muted">
												{post.excerpt}
											</span>
										</span>
										<time
											dateTime={post.date}
											className="shrink-0 text-xs tabular-nums text-meta"
										>
											{format(parseISO(post.date), 'MMM yyyy')}
										</time>
									</Link>
								</li>
							))}
						</ul>
					</motion.div>
				)}
			</motion.div>
		</section>
	);
}
