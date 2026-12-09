import { metaData } from '@/config';
import {
	EarlyDays,
	Education,
	Jobs,
	buildingSince,
	Projects,
	endKey,
	formatRange,
	startKey,
	type Role,
} from '@/data/experience-data';
import { motion, useReducedMotion } from 'motion/react';
import { useId, useState, type ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import { FaArrowUpRightFromSquare } from 'react-icons/fa6';

const ROW =
	'grid gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[10rem_minmax(0,1fr)]';
const SECTION_LABEL =
	'pb-2 text-xs font-medium uppercase tracking-widest text-meta';

/** A row that opens to reveal more — v2's "[+ more]" toggle, in this site's style. */
function Expandable({
	summary,
	children,
	className = '',
}: {
	summary: ReactNode;
	children: ReactNode;
	className?: string;
}) {
	const [open, setOpen] = useState(false);
	const id = useId();
	return (
		<div className={className}>
			<button
				type="button"
				aria-expanded={open}
				aria-controls={id}
				onClick={() => setOpen((o) => !o)}
				className="group flex w-full items-baseline justify-between gap-6 text-left"
			>
				<span className="min-w-0">{summary}</span>
				<span
					aria-hidden="true"
					className={`shrink-0 text-meta transition-transform duration-300 group-hover:text-ink ${
						open ? 'rotate-45' : ''
					}`}
				>
					+
				</span>
			</button>
			<div
				id={id}
				className="grid transition-[grid-template-rows] duration-300 ease-in-out"
				style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
				// Collapsed content stays out of the tab order and the accessibility
				// tree. React 18's types don't know `inert`, so pass it as an attribute.
				{...(open ? {} : { inert: '' })}
			>
				<div className="overflow-hidden">{children}</div>
			</div>
		</div>
	);
}

function RoleRow({ item, last }: { item: Role; last?: boolean }) {
	return (
		<div className={`${ROW} ${last ? 'border-b-0' : ''}`}>
			<span className="pt-1 text-sm tabular-nums text-meta">
				{formatRange(item)}
			</span>
			<div>
				<h3 className="font-display text-xl font-semibold tracking-tight text-ink">
					{item.role}
				</h3>
				<a
					href={item.url}
					target="_blank"
					rel="noopener noreferrer"
					className={`mt-0.5 inline-flex items-center gap-1 text-sm text-muted hover:text-ink transition-colors ${
						item.locked ? 'cursor-not-allowed pointer-events-none' : ''
					}`}
				>
					{item.title}
					<FaArrowUpRightFromSquare className="h-2.5 w-2.5" />
				</a>
				{item.location && (
					<span className="text-sm text-meta"> · {item.location}</span>
				)}
				{item.description && (
					<p className="mt-2 text-sm leading-relaxed text-ink-2">
						{item.description}
					</p>
				)}
			</div>
		</div>
	);
}

type Era = { label: string; start: number; end: number };

const yy = (y: number) => `'${String(y).slice(-2)}`;

/** Two lines: one unbroken bar for the whole span (always building), and
 *  under it the chapters, getting darker as they get closer to the present. */
function Eras({ eras }: { eras: Era[] }) {
	const reduce = useReducedMotion();
	const first = eras[0].start;
	const last = eras[eras.length - 1].end;
	const total = last - first;
	const tones = ['bg-ghost', 'bg-faint', 'bg-ink-2'];
	const grow = (delay: number) => ({
		initial: reduce ? false : { scaleX: 0 },
		animate: { scaleX: 1 },
		transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
	});

	return (
		<figure className="mt-8">
			<figcaption className="flex items-baseline justify-between text-sm text-meta">
				<span>Since {yy(first)}</span>
				<span className="font-display text-3xl font-semibold tracking-tight text-ink">
					{total}
					<span className="ml-1 text-base text-meta">yrs</span>
				</span>
			</figcaption>

			{/* The whole span, unbroken */}
			<motion.span
				aria-hidden="true"
				className="mt-3 block h-1.5 origin-left rounded-full bg-ink"
				{...grow(0.1)}
			/>
			<p className="mt-2 text-sm text-ink">Always building</p>

			{/* The chapters inside it */}
			<ol className="mt-4 flex gap-1">
				{eras.map((era, i) => (
					<li
						key={era.label}
						className="min-w-0"
						style={{ flexGrow: Math.max(era.end - era.start, 1), flexBasis: 0 }}
					>
						<motion.span
							aria-hidden="true"
							className={`block h-1 origin-left rounded-full ${tones[i] ?? 'bg-ink-2'}`}
							{...grow(0.5 + i * 0.18)}
						/>
						<span className="mt-2 block truncate text-sm text-ink-2">
							{era.label}
						</span>
						<span className="block text-xs tabular-nums text-meta">
							{yy(era.start)}–{i === eras.length - 1 ? 'now' : yy(era.end)}
						</span>
					</li>
				))}
			</ol>
		</figure>
	);
}

export default function Experience() {
	const now = new Date();
	const nowKey = now.getFullYear() * 12 + now.getMonth() + 1;

	const roles = [...Projects, ...Jobs];
	const isCurrent = (r: Role) =>
		startKey(r) <= nowKey && (endKey(r) >= nowKey || r.current === true);
	const current = roles
		.filter(isCurrent)
		.sort((a, b) => startKey(b) - startKey(a));
	const earlier = roles
		.filter((r) => !isCurrent(r))
		.sort((a, b) => endKey(b) - endKey(a) || startKey(b) - startKey(a));

	const firstJobYear = Math.min(...roles.map((r) => r.start));
	const earlierSpan = earlier.length
		? `${Math.min(...earlier.map((r) => r.start))} – ${Math.max(
				...earlier.map((r) => (typeof r.end === 'number' ? r.end : r.start))
			)}`
		: '';

	return (
		<section className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
			<Helmet>
				<title>Experience | {metaData.name}</title>
				<meta name="description" content="Work history and experience." />
			</Helmet>

			{/* Left column — stays put while the roles scroll past */}
			<aside className="md:sticky md:top-8 md:self-start">
				<h1 className="mb-4 text-sm font-medium tracking-widest uppercase text-muted">
					Experience
				</h1>
				<p className="font-display text-2xl font-semibold leading-snug tracking-tight text-ink text-balance">
					One day at a time.
				</p>
				<Eras
					eras={[
						{ label: EarlyDays.title, start: buildingSince, end: Education.start },
						{ label: 'College', start: Education.start, end: Education.end },
						{ label: 'Career', start: firstJobYear, end: now.getFullYear() },
					]}
				/>
				<a
					href="mailto:hey@aw.works"
					className="mt-6 inline-block text-sm text-muted underline decoration-ghost underline-offset-4 hover:text-ink hover:decoration-ink transition-colors"
				>
					Working on something? Say hi →
				</a>
			</aside>

			<div>
				<h2 className={`${SECTION_LABEL}`}>Currently</h2>
				{current.map((item) => (
					<RoleRow key={item.title} item={item} />
				))}

				{earlier.length > 0 && (
					<>
						<h2 className={`${SECTION_LABEL} pt-4`}>Previously</h2>
						<Expandable
							className="border-b border-line py-5"
							summary={
								<>
									<span className="block font-display text-xl font-semibold tracking-tight text-ink">
										Earlier Roles
									</span>
									<span className="mt-0.5 block text-sm text-muted">
										{earlier.map((r) => r.title).join(', ')}
										<span className="text-meta"> · {earlierSpan}</span>
									</span>
								</>
							}
						>
							<div className="mt-4 border-t border-line">
								{earlier.map((item, i) => (
									<RoleRow
										key={item.title}
										item={item}
										last={i === earlier.length - 1}
									/>
								))}
							</div>
						</Expandable>
					</>
				)}

				<h2 className={`${SECTION_LABEL} pt-4`}>Education</h2>
				<div className={ROW}>
					<span className="pt-1 text-sm tabular-nums text-meta">
						{formatRange(Education)}
					</span>
					<div>
						<h3 className="font-display text-xl font-semibold tracking-tight text-ink">
							{Education.degree}
						</h3>
						<p className="mt-0.5 text-sm text-muted">
							<a
								href={Education.schoolUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="hover:text-ink transition-colors"
							>
								{Education.school}
							</a>
							{' · '}
							<a
								href={Education.collegeUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="hover:text-ink transition-colors"
							>
								{Education.college}
							</a>
							<span className="text-meta"> · {Education.location}</span>
						</p>
						<ul className="mt-2 text-sm leading-relaxed text-ink-2">
							{Education.details.map((d) => (
								<li key={d}>{d}</li>
							))}
						</ul>
						<Expandable
							className="mt-3"
							summary={
								<span className="text-sm text-muted group-hover:text-ink transition-colors">
									Courses and leadership
								</span>
							}
						>
							<div className="space-y-5 pt-4 text-sm">
								<dl className="space-y-2">
									{Education.courses.map((c) => (
										<div key={c.label}>
											<dt className="text-meta">{c.label}</dt>
											<dd className="leading-relaxed text-ink-2">{c.value}</dd>
										</div>
									))}
								</dl>
								<dl className="space-y-3">
									{Education.leadership.map((l) => (
										<div key={l.name}>
											<dt className="text-ink">
												{l.name}{' '}
												<span className="text-meta">· {l.role}</span>
											</dt>
											<dd className="mt-0.5 leading-relaxed text-ink-2">
												{l.description}
											</dd>
										</div>
									))}
								</dl>
							</div>
						</Expandable>
					</div>
				</div>

				{/* Before any of it was a job — set lighter than the roles above */}
				<h2 className={`${SECTION_LABEL} pt-4`}>Before All That</h2>
				<div className={`${ROW} border-b-0`}>
					<span className="pt-0.5 text-sm tabular-nums text-meta">
						{EarlyDays.start} – {EarlyDays.end}
					</span>
					<div>
						<h3 className="font-display text-lg font-semibold tracking-tight text-ink-2">
							{EarlyDays.title}
						</h3>
						{EarlyDays.description && (
							<p className="mt-1 text-sm leading-relaxed text-muted">
								{EarlyDays.description}
							</p>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
