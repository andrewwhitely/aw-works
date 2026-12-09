import { metaData } from '@/config';
import { categories, projects, type Project } from '@/data/works-data';
import { ProjectCover } from '@/components/ProjectCover';
import {
	AnimatePresence,
	motion,
	useMotionValue,
	useReducedMotion,
	useSpring,
} from 'motion/react';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';

function ProjectDrawer({ project }: { project: Project }) {
	return (
		<div className="pt-3 pb-4 border-b border-line">
			{project.cover && (
				<div className="mb-4 aspect-[16/9] max-w-md overflow-hidden rounded-lg">
					<ProjectCover project={project} />
				</div>
			)}
			<p className="text-sm text-ink-2 leading-relaxed mb-4">
				{project.description}
			</p>

			{project.tags && project.tags.length > 0 && (
				<div className="flex flex-wrap gap-1.5 mb-4">
					{project.tags.map((tag) => (
						<span
							key={tag}
							className="text-xs text-meta border border-line rounded px-2 py-0.5"
						>
							{tag}
						</span>
					))}
				</div>
			)}

			{project.notes && project.notes.length > 0 && (
				<div className="flex flex-wrap gap-x-6 gap-y-1 mb-4">
					{project.notes.slice(0, 3).map((note) => (
						<div
							key={note.label}
							className="flex items-baseline gap-1.5"
						>
							<span className="text-xs text-meta">
								{note.label}
							</span>
							<span className="text-xs text-muted">
								{note.value}
							</span>
						</div>
					))}
				</div>
			)}

			<Link
				to={`/works/${project.slug}`}
				className="text-xs text-muted hover:text-ink transition-colors underline decoration-line underline-offset-2 hover:decoration-faint"
			>
				Read more →
			</Link>
		</div>
	);
}

const populatedCategories = categories.filter(({ key }) =>
	projects.some((p) =>
		Array.isArray(p.category)
			? p.category.includes(key)
			: p.category === key
	)
);

// Floating cover that trails the cursor while you hover a project name.
// Only on devices with a real pointer, and never with reduced motion.
function CursorPreview({ project }: { project: Project | null }) {
	const reduce = useReducedMotion();
	const [fine, setFine] = useState(false);
	const x = useMotionValue(0);
	const y = useMotionValue(0);
	const sx = useSpring(x, { stiffness: 300, damping: 30, mass: 0.6 });
	const sy = useSpring(y, { stiffness: 300, damping: 30, mass: 0.6 });

	useEffect(() => {
		const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
		setFine(mq.matches);
		const move = (e: PointerEvent) => {
			x.set(e.clientX + 24);
			y.set(e.clientY - 110);
		};
		window.addEventListener('pointermove', move);
		return () => window.removeEventListener('pointermove', move);
	}, [x, y]);

	if (!fine || reduce) return null;
	return (
		<motion.div
			aria-hidden="true"
			className="pointer-events-none fixed left-0 top-0 z-40 h-[190px] w-[280px]"
			style={{ x: sx, y: sy }}
		>
			<AnimatePresence mode="popLayout">
				{project && (
					<motion.div
						key={project.slug}
						initial={{ opacity: 0, scale: 0.9, rotate: -4 }}
						animate={{ opacity: 1, scale: 1, rotate: -2 }}
						exit={{ opacity: 0, scale: 0.95, rotate: 0 }}
						transition={{ duration: 0.2, ease: 'easeOut' }}
						className="h-full w-full overflow-hidden rounded-lg shadow-2xl shadow-black/25"
					>
						<ProjectCover project={project} />
					</motion.div>
				)}
			</AnimatePresence>
		</motion.div>
	);
}

function WorksList() {
	const [activeTab, setActiveTab] = useState(
		populatedCategories[0]?.key ?? ''
	);
	const [open, setOpen] = useState<string | null>(null);
	const [hovered, setHovered] = useState<Project | null>(null);

	const visibleProjects = projects
		.filter((p) =>
			Array.isArray(p.category)
				? p.category.includes(activeTab)
				: p.category === activeTab
		)
		.sort((a, b) => b.year - a.year);

	return (
		<div>
			{/* Tabs */}
			<div className="flex gap-4 mb-4">
				{populatedCategories.map(({ key, label }) => (
					<button
						key={key}
						onClick={() => {
							setActiveTab(key);
							setOpen(null);
						}}
						className={`text-xs font-medium tracking-widest uppercase transition-colors ${
							activeTab === key
								? 'text-ink'
								: 'text-meta hover:text-ink'
						}`}
					>
						{label}
					</button>
				))}
			</div>

			<CursorPreview project={hovered} />

			{/* Project list */}
			<div onPointerLeave={() => setHovered(null)}>
				{visibleProjects.map((project) => {
					const isOpen = open === project.slug;
					return (
						<div
							key={project.slug}
							className="border-t border-line"
						>
							<button
								onClick={() =>
									setOpen(isOpen ? null : project.slug)
								}
								aria-expanded={isOpen}
								onPointerEnter={() => setHovered(project)}
								onFocus={() => setHovered(null)}
								className="w-full flex items-end justify-between gap-6 pt-5 pb-4 group text-left"
							>
								<span>
									<span className="block text-xs text-meta tabular-nums mb-1">
										{project.year} ·{' '}
										{(Array.isArray(project.category)
											? project.category
											: [project.category]
										).join(' / ')}
									</span>
									<span className="block font-display font-semibold text-[clamp(2rem,5vw,3.5rem)] leading-none tracking-[-0.035em] text-ink transition-[color,transform] duration-300 group-hover:text-ink-2 group-hover:translate-x-1">
										{project.title}
									</span>
								</span>
								<span className="hidden sm:block ml-auto max-w-xs text-right text-sm text-muted pb-1">
									{project.description}
								</span>
								<span
									aria-hidden="true"
									className={`shrink-0 pb-1 text-meta transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
								>
									+
								</span>
							</button>
							<div
								className="grid transition-[grid-template-rows] duration-300 ease-in-out"
								style={{
									gridTemplateRows: isOpen ? '1fr' : '0fr',
								}}
							>
								<div className="overflow-hidden">
									<ProjectDrawer project={project} />
								</div>
							</div>
						</div>
					);
				})}
			</div>
		</div>
	);
}

export default function Works() {
	return (
		<section>
			<Helmet>
				<title>Works | {metaData.name}</title>
				<meta
					name="description"
					content="Selected projects and work."
				/>
			</Helmet>
			<h1 className="mb-8 text-sm font-medium tracking-widest uppercase text-muted">
				Selected Works
			</h1>
			{/* <p className='text-sm text-faint'>Coming soon.</p> */}
			<WorksList />
		</section>
	);
}
