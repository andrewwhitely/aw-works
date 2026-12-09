import type { Project } from '@/data/works-data';

// Stable hue per project so each generated poster has its own colour
function hueFor(slug: string) {
	let h = 0;
	for (const c of slug) h = (h * 31 + c.charCodeAt(0)) % 360;
	return h;
}

/** A project's cover image, or a generated poster when it doesn't have one yet. */
export function ProjectCover({
	project,
	className = '',
}: {
	project: Project;
	className?: string;
}) {
	if (project.cover) {
		return (
			<img
				src={project.cover}
				alt=""
				className={`h-full w-full object-cover ${className}`}
				loading="lazy"
			/>
		);
	}
	const hue = hueFor(project.slug);
	return (
		<div
			className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-5 text-white ${className}`}
			style={{
				background: `radial-gradient(120% 90% at 85% 10%, hsl(${(hue + 40) % 360} 70% 62%) 0%, transparent 60%), linear-gradient(160deg, hsl(${hue} 55% 38%), hsl(${(hue + 320) % 360} 60% 16%))`,
			}}
		>
			<span className="text-[11px] font-medium uppercase tracking-widest text-white/70">
				{project.year} ·{' '}
				{(Array.isArray(project.category)
					? project.category
					: [project.category]
				).join(' / ')}
			</span>
			<span className="font-display text-4xl font-semibold leading-none tracking-[-0.035em]">
				{project.title}
			</span>
		</div>
	);
}
