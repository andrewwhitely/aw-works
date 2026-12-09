import { socialLinks } from '@/config';
import { photoRolls, rollTitle } from '@/data/photo-rolls';
import { projects } from '@/data/works-data';
import { getAllPosts, getAllTags } from '@/lib/mdx';
import { getThemePref, setThemePref } from '@/lib/theme';
import { format, parseISO } from 'date-fns';
import type { IconType } from 'react-icons';
import {
	LuArrowUpRight,
	LuBox,
	LuCamera,
	LuFile,
	LuHash,
	LuPenLine,
	LuSunMoon,
	LuZap,
} from 'react-icons/lu';
import { AnimatePresence, motion } from 'motion/react';
import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useRef,
	useState,
	type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';

type Group =
	| 'Recents'
	| 'Pages'
	| 'Work'
	| 'Field notes'
	| 'Tags'
	| 'Albums'
	| 'Theme'
	| 'Elsewhere';

type Command = {
	id: string;
	group: Group;
	label: string;
	/** Shown on the right — a path, a year, a date or a count */
	hint?: string;
	keywords?: string;
	run: () => void;
};

// Display order, and the icon beside each section title
const GROUPS: [Group, IconType][] = [
	['Recents', LuZap],
	['Pages', LuFile],
	['Work', LuBox],
	['Field notes', LuPenLine],
	['Tags', LuHash],
	['Albums', LuCamera],
	['Theme', LuSunMoon],
	['Elsewhere', LuArrowUpRight],
];

// The last few things picked, kept in this browser only
const RECENTS_KEY = 'aw-cmdk-recents';
function readRecents(): string[] {
	try {
		const v = JSON.parse(localStorage.getItem(RECENTS_KEY) ?? '[]');
		return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : [];
	} catch {
		return [];
	}
}
function pushRecent(id: string) {
	try {
		const next = [id, ...readRecents().filter((x) => x !== id)].slice(0, 3);
		localStorage.setItem(RECENTS_KEY, JSON.stringify(next));
	} catch {
		// storage unavailable — recents just won't persist
	}
}

const MenuContext = createContext<{ open: () => void }>({ open: () => {} });
export const useCommandMenu = () => useContext(MenuContext);

const PAGES: [string, string][] = [
	['/', 'Home'],
	['/about', 'About'],
	['/experience', 'Experience'],
	['/works', 'Works'],
	['/fieldnotes', 'Field notes'],
	['/friends', 'Friends'],
	['/photos', 'Photos'],
	['/uses', 'Uses'],
];

export function CommandMenuProvider({ children }: { children: ReactNode }) {
	const [isOpen, setIsOpen] = useState(false);
	const open = useCallback(() => setIsOpen(true), []);

	useEffect(() => {
		const onKey = (e: KeyboardEvent) => {
			if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
				e.preventDefault();
				setIsOpen((o) => !o);
			}
		};
		window.addEventListener('keydown', onKey);
		return () => window.removeEventListener('keydown', onKey);
	}, []);

	return (
		<MenuContext.Provider value={{ open }}>
			{children}
			<AnimatePresence>
				{isOpen && <Palette onClose={() => setIsOpen(false)} />}
			</AnimatePresence>
		</MenuContext.Provider>
	);
}

function Palette({ onClose }: { onClose: () => void }) {
	const navigate = useNavigate();
	const [query, setQuery] = useState('');
	const [active, setActive] = useState(0);
	const inputRef = useRef<HTMLInputElement>(null);
	const listRef = useRef<HTMLUListElement>(null);
	const restoreFocus = useRef<Element | null>(document.activeElement);

	const commands = useMemo<Command[]>(() => {
		const go = (to: string) => () => navigate(to);
		const ext = (href: string) => () =>
			window.open(href, href.startsWith('mailto') ? '_self' : '_blank');
		const theme = getThemePref();
		const mark = (on: boolean) => (on ? 'current' : undefined);
		return [
			...PAGES.map(([to, label]) => ({
				id: `page:${to}`,
				group: 'Pages' as const,
				label,
				hint: to,
				run: go(to),
			})),
			...projects
				.slice()
				.sort((a, b) => b.year - a.year)
				.map((p) => ({
					id: `work:${p.slug}`,
					group: 'Work' as const,
					label: p.title,
					hint: String(p.year),
					keywords: p.description,
					run: go(`/works/${p.slug}`),
				})),
			...getAllPosts().map((p) => ({
				id: `post:${p.slug}`,
				group: 'Field notes' as const,
				label: p.title,
				hint: format(parseISO(p.date), 'MMM yyyy'),
				keywords: `${p.excerpt} ${p.tags.join(' ')}`,
				run: go(`/fieldnotes/${p.slug}`),
			})),
			...getAllTags()
				.sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
				.map(({ tag, count }) => ({
					id: `tag:${tag}`,
					group: 'Tags' as const,
					label: tag,
					hint: `× ${count}`,
					run: go(`/fieldnotes/tags/${encodeURIComponent(tag)}`),
				})),
			...Object.entries(photoRolls).map(([tag, roll]) => ({
				id: `album:${tag}`,
				group: 'Albums' as const,
				label: rollTitle(tag),
				hint: roll.film ?? roll.camera,
				keywords: `photos ${[roll.camera, roll.film, roll.place, roll.year].filter(Boolean).join(' ')}`,
				run: go(`/photos?roll=${encodeURIComponent(tag)}`),
			})),
			{ id: 'theme:light', group: 'Theme', label: 'Light', hint: mark(theme === 'light'), keywords: 'theme mode', run: () => setThemePref('light') },
			{ id: 'theme:dark', group: 'Theme', label: 'Dark', hint: mark(theme === 'dark'), keywords: 'theme mode night', run: () => setThemePref('dark') },
			{ id: 'theme:system', group: 'Theme', label: 'Match system', hint: mark(theme === 'system'), keywords: 'theme mode auto', run: () => setThemePref('system') },
			{
				id: 'copy-email',
				group: 'Elsewhere',
				label: 'Copy email address',
				hint: socialLinks.email.replace('mailto:', ''),
				run: () =>
					navigator.clipboard
						?.writeText(socialLinks.email.replace('mailto:', ''))
						.catch(() => {}),
			},
			{ id: 'gh', group: 'Elsewhere', label: 'GitHub', run: ext(socialLinks.github) },
			{ id: 'li', group: 'Elsewhere', label: 'LinkedIn', run: ext(socialLinks.linkedin) },
			{ id: 'ig', group: 'Elsewhere', label: 'Instagram', run: ext(socialLinks.instagram) },
			{ id: 'lb', group: 'Elsewhere', label: 'Letterboxd', run: ext(socialLinks.letterboxd) },
			{ id: 'rss', group: 'Elsewhere', label: 'RSS feed', run: () => (window.location.href = '/rss.xml') },
		];
	}, [navigate]);

	const [recents] = useState(readRecents);

	// Filter, then lay out in section order. With no query, recents go on top.
	const results = useMemo(() => {
		const q = query.trim().toLowerCase();
		const words = q.split(/\s+/).filter(Boolean);
		const matches = (c: Command) => {
			const hay = `${c.label} ${c.group} ${c.hint ?? ''} ${c.keywords ?? ''}`.toLowerCase();
			return words.every((w) => hay.includes(w));
		};
		const pool = commands.filter(matches);
		const recent: Command[] = q
			? []
			: recents
					.map((id) => commands.find((c) => c.id === id))
					.filter((c): c is Command => Boolean(c))
					.map((c) => ({ ...c, id: `recent:${c.id}`, group: 'Recents' as const }));
		return GROUPS.flatMap(([g]) =>
			g === 'Recents' ? recent : pool.filter((c) => c.group === g)
		);
	}, [commands, query, recents]);

	useEffect(() => setActive(0), [query]);

	useEffect(() => {
		inputRef.current?.focus();
		const prev = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		const el = restoreFocus.current;
		return () => {
			document.body.style.overflow = prev;
			if (el instanceof HTMLElement) el.focus();
		};
	}, []);

	useEffect(() => {
		listRef.current
			?.querySelector(`[data-index="${active}"]`)
			?.scrollIntoView({ block: 'nearest' });
	}, [active]);

	const runAt = (i: number) => {
		const cmd = results[i];
		if (!cmd) return;
		pushRecent(cmd.id.replace(/^recent:/, ''));
		onClose();
		cmd.run();
	};

	const onKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			setActive((a) => Math.min(results.length - 1, a + 1));
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			setActive((a) => Math.max(0, a - 1));
		} else if (e.key === 'Enter') {
			e.preventDefault();
			runAt(active);
		} else if (e.key === 'Escape') {
			e.preventDefault();
			onClose();
		}
	};

	let lastGroup = '';
	const iconFor = (g: Group) => GROUPS.find(([name]) => name === g)?.[1];
	const counts = results.reduce<Record<string, number>>(
		(acc, c) => ({ ...acc, [c.group]: (acc[c.group] ?? 0) + 1 }),
		{}
	);
	return (
		<motion.div
			className="fixed inset-0 z-[60] flex items-start justify-center bg-black/40 px-4 pt-[12vh] backdrop-blur-[2px]"
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.15 }}
			onMouseDown={(e) => e.target === e.currentTarget && onClose()}
		>
			<motion.div
				role="dialog"
				aria-modal="true"
				aria-label="Command menu"
				className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/30"
				initial={{ opacity: 0, y: -8, scale: 0.98 }}
				animate={{ opacity: 1, y: 0, scale: 1 }}
				exit={{ opacity: 0, y: -8, scale: 0.98 }}
				transition={{ duration: 0.15, ease: 'easeOut' }}
				onKeyDown={onKeyDown}
			>
				<div className="flex items-center gap-3 border-b border-line px-5">
					<input
						ref={inputRef}
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Search pages, work, notes …"
						aria-label="Search commands"
						role="combobox"
						aria-expanded="true"
						aria-controls="cmdk-list"
						aria-activedescendant={results[active] ? `cmdk-${active}` : undefined}
						className="min-w-0 flex-1 bg-transparent py-4 text-base text-ink placeholder:text-faint focus:outline-none"
					/>
					<button
						type="button"
						onClick={onClose}
						className="shrink-0 rounded-md border border-line px-2 py-1 text-[11px] font-medium uppercase tracking-widest text-meta hover:border-faint hover:text-ink transition-colors"
					>
						Esc
					</button>
				</div>
				<ul
					ref={listRef}
					id="cmdk-list"
					role="listbox"
					className="max-h-[55vh] overflow-y-auto px-2 pb-2"
				>
					{results.length === 0 && (
						<li className="px-3 py-8 text-center text-sm text-meta">
							Nothing matches “{query}”.
						</li>
					)}
					{results.map((cmd, i) => {
						const header = cmd.group !== lastGroup ? cmd.group : null;
						lastGroup = cmd.group;
						const Icon = header ? iconFor(header) : undefined;
						return (
							<li key={cmd.id} role="presentation">
								{header && (
									<div
										role="presentation"
										className="flex items-center gap-2 px-3 pb-1.5 pt-4 text-[11px] font-medium uppercase tracking-widest text-meta"
									>
										{Icon && <Icon aria-hidden="true" className="h-3.5 w-3.5" />}
										<span>{header}</span>
										{query && (
											<span className="ml-auto tabular-nums text-faint">
												{counts[header]}
											</span>
										)}
									</div>
								)}
								<div
									id={`cmdk-${i}`}
									role="option"
									aria-selected={i === active}
									data-index={i}
									onMouseMove={() => setActive(i)}
									onClick={() => runAt(i)}
									className={`flex cursor-pointer items-baseline justify-between gap-4 rounded-lg px-3 py-2 text-[15px] font-medium ${
										i === active ? 'bg-ink/[0.07] text-ink' : 'text-ink-2'
									}`}
								>
									<span className="truncate">{cmd.label}</span>
									{cmd.hint && (
										<span className="shrink-0 text-xs font-normal tabular-nums text-meta">
											{cmd.hint === 'current' ? '✓' : cmd.hint}
										</span>
									)}
								</div>
							</li>
						);
					})}
				</ul>
				<div className="flex gap-5 border-t border-line px-5 py-2.5 text-[11px] font-medium uppercase tracking-widest text-meta">
					<span>↑↓ Move</span>
					<span>↵ Open</span>
					<span>Esc Close</span>
				</div>
			</motion.div>
		</motion.div>
	);
}
