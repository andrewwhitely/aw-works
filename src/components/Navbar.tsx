import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Current from './Current';
import { useCommandMenu } from './CommandMenu';
import { ThemeToggle } from '@/components/ThemeToggle';

const navItems = {
	'/': { name: 'home' },
	'/about': { name: 'about' },
	'/experience': { name: 'experience' },
	'/works': { name: 'works' },
	'': { name: '·' },
	'/fieldnotes': { name: 'field notes' },
	'/friends': { name: 'friends' },
	'/photos': { name: 'photos' },
	'/uses': { name: 'uses' },
};

const isMac =
	typeof navigator !== 'undefined' &&
	/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export function Navbar() {
	const { pathname } = useLocation();
	const [open, setOpen] = useState(false);
	const { open: openMenu } = useCommandMenu();

	useEffect(() => {
		setOpen(false);
	}, [pathname]);

	return (
		<nav className="pt-5">
			<div className="flex items-center justify-between">
				<Link
					to="/"
					className="shrink-0 whitespace-nowrap text-sm font-medium tracking-tight text-ink hover:text-muted transition-colors"
					onClick={() => setOpen(false)}
				>
					Andrew Whitely
				</Link>

				{/* Desktop nav — only once there's room for every link on one line */}
				<div className="hidden lg:flex items-center gap-5 xl:gap-6">
					{Object.entries(navItems).map(([path, { name }]) => (
						<Link
							key={path}
							to={path}
							className={
								`whitespace-nowrap text-sm transition-colors ${
									pathname === path
										? 'text-ink'
										: 'text-muted hover:text-ink'
								}` +
								(path === ''
									? ' cursor-default pointer-events-none'
									: '')
							}
						>
							{name}
						</Link>
					))}
					<ThemeToggle />
					<button
						type="button"
						onClick={openMenu}
						aria-label="Open command menu"
						title="Command menu"
						className="-my-1 rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-meta hover:border-faint hover:text-ink transition-colors"
					>
						{isMac ? '⌘K' : 'Ctrl K'}
					</button>
				</div>

				{/* Narrow screens: theme icon + hamburger (lines animate into X) */}
				<div className="flex items-center gap-4 lg:hidden">
				<ThemeToggle />
				<button
					className="flex flex-col justify-center gap-[5px] w-5 h-5 text-muted hover:text-ink transition-colors"
					onClick={() => setOpen((o) => !o)}
					aria-label={open ? 'Close menu' : 'Open menu'}
				>
					<span
						className="block h-px bg-current transition-all duration-300 origin-center"
						style={{
							transform: open
								? 'translateY(6px) rotate(45deg)'
								: 'none',
						}}
					/>
					<span
						className="block h-px bg-current transition-all duration-300"
						style={{
							opacity: open ? 0 : 1,
							transform: open ? 'scaleX(0)' : 'none',
						}}
					/>
					<span
						className="block h-px bg-current transition-all duration-300 origin-center"
						style={{
							transform: open
								? 'translateY(-6px) rotate(-45deg)'
								: 'none',
						}}
					/>
				</button>
				</div>
			</div>

			{/* Mobile menu — grid-rows trick for smooth height animation */}
			<div
				className="lg:hidden grid transition-[grid-template-rows] duration-300 ease-in-out"
				style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
			>
				<div className="overflow-hidden">
					<div className="mt-4 flex flex-col gap-4 border-t border-b border-line py-4">
						{Object.entries(navItems)
							.filter(([path]) => path !== '')
							.map(([path, { name }]) => (
								<Link
									key={path}
									to={path}
									onClick={() => setOpen(false)}
									className={`text-sm transition-colors ${
										pathname === path
											? 'text-ink'
											: 'text-muted hover:text-ink'
									}`}
								>
									{name}
								</Link>
							))}
						<button
							type="button"
							onClick={() => {
								setOpen(false);
								openMenu();
							}}
							className="text-left text-sm text-muted hover:text-ink transition-colors"
						>
							search…
						</button>
					</div>
				</div>
			</div>

			{/* On phones the status strip eats the first screen, so keep it to the homepage there */}
			<div className={pathname === '/' ? '' : 'hidden sm:block'}>
				<Current />
			</div>
			<div className="mt-4 pt-4 border-t border-line" />
		</nav>
	);
}
