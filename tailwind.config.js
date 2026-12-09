import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
	content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,mdx}'],
	theme: {
		extend: {
			fontFamily: {
				sans: ['var(--font-body)'],
				display: ['var(--font-display)'],
				mono: ['var(--font-jetbrains-mono)', 'monospace'],
			},
			colors: {
				paper: 'rgb(var(--c-paper) / <alpha-value>)',
				surface: 'rgb(var(--c-surface) / <alpha-value>)',
				ink: {
					DEFAULT: 'rgb(var(--c-ink) / <alpha-value>)',
					2: 'rgb(var(--c-ink-2) / <alpha-value>)',
				},
				muted: 'rgb(var(--c-muted) / <alpha-value>)',
				meta: 'rgb(var(--c-meta) / <alpha-value>)',
				faint: 'rgb(var(--c-faint) / <alpha-value>)',
				ghost: 'rgb(var(--c-ghost) / <alpha-value>)',
				line: 'rgb(var(--c-line) / <alpha-value>)',
			},
			typography: {
				quoteless: {
					css: {
						'blockquote p:first-of-type::before': {
							content: 'none',
						},
						'blockquote p:first-of-type::after': {
							content: 'none',
						},
					},
				},
			},
		},
	},
	plugins: [typography],
};
