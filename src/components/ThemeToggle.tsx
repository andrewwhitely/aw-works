import { nextThemePref, setThemePref, useThemePref } from '@/lib/theme';

const LABEL = { system: 'Auto', light: 'Light', dark: 'Dark' } as const;

export function ThemeToggle() {
	const pref = useThemePref();
	const next = nextThemePref(pref);
	return (
		<button
			type="button"
			onClick={() => setThemePref(next)}
			aria-label={`Theme: ${LABEL[pref]}. Switch to ${LABEL[next]}`}
			title={`Theme: ${LABEL[pref]}`}
			className="-m-1.5 inline-flex items-center p-1.5 text-muted hover:text-ink transition-colors"
		>
			<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
				{pref === 'light' ? (
					<>
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
					</>
				) : pref === 'dark' ? (
					<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
				) : (
					<>
						<circle cx="12" cy="12" r="9" />
						<path d="M12 3v18" />
						<path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
					</>
				)}
			</svg>
		</button>
	);
}
