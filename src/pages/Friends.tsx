import { metaData } from '@/config';
import { friends } from '@/data/friends-data';
import { Helmet } from 'react-helmet-async';

export default function Friends() {
	return (
		<section>
			<Helmet>
				<title>Friends | {metaData.name}</title>
				<meta name="description" content="People worth knowing." />
			</Helmet>
			<h1 className="mb-8 text-sm font-medium tracking-widest uppercase text-muted">
				Friends
			</h1>
			<p className="text-sm text-muted mb-8">
				A handful of great folks to connect with.
			</p>
			<div role="table" aria-label="Friends" className="text-sm">
				<div
					role="row"
					className="hidden grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,1.5fr)_minmax(0,1fr)_1.5rem] gap-4 border-b border-line pb-2 text-xs font-medium uppercase tracking-widest text-meta sm:grid"
				>
					<span role="columnheader">No.</span>
					<span role="columnheader">Name</span>
					<span role="columnheader">Doing</span>
					<span role="columnheader">Site</span>
					<span role="columnheader" aria-hidden="true" />
				</div>
				{friends.map((friend, index) => {
					const site = friend.url
						? (friend.label ??
							friend.url
								.replace(/(^\w+:|^)\/\//, '')
								.replace(/^www\./, '')
								.replace(/\/$/, ''))
						: '';
					const cells = (
						<>
							<span role="cell" className="tabular-nums text-meta">
								{String(index + 1).padStart(2, '0')}
							</span>
							<span role="cell" className="min-w-0">
								<span className="block truncate font-display text-base font-semibold tracking-tight text-ink">
									{friend.name}
								</span>
								{friend.description && (
									<span className="block truncate text-muted sm:hidden">
										{friend.description}
									</span>
								)}
							</span>
							<span role="cell" className="hidden truncate text-muted sm:block">
								{friend.description}
							</span>
							<span role="cell" className="hidden truncate text-meta sm:block">
								{site}
							</span>
							<span
								role="cell"
								aria-hidden="true"
								className="text-faint transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ink"
							>
								{friend.url ? '→' : ''}
							</span>
						</>
					);
					const rowClass =
						'group grid grid-cols-[2.5rem_minmax(0,1fr)_1.5rem] items-baseline gap-4 border-b border-line py-4 transition-colors sm:grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,1.5fr)_minmax(0,1fr)_1.5rem]';
					return friend.url ? (
						<a
							key={index}
							role="row"
							href={friend.url}
							target="_blank"
							rel="noopener noreferrer"
							className={`${rowClass} hover:bg-ink/[0.03]`}
						>
							{cells}
						</a>
					) : (
						<div key={index} role="row" className={rowClass}>
							{cells}
						</div>
					);
				})}
			</div>
		</section>
	);
}
