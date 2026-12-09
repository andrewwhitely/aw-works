import { useEffect, useState } from 'react';

export type ThemePref = 'system' | 'light' | 'dark';

const KEY = 'aw-theme';
const EVENT = 'aw-theme-change';

export function getThemePref(): ThemePref {
	try {
		const v = localStorage.getItem(KEY);
		if (v === 'light' || v === 'dark') return v;
	} catch {
		// storage unavailable
	}
	return 'system';
}

export function setThemePref(pref: ThemePref) {
	try {
		if (pref === 'system') localStorage.removeItem(KEY);
		else localStorage.setItem(KEY, pref);
	} catch {
		// storage unavailable — still apply for this page view
	}
	const root = document.documentElement;
	if (pref === 'system') root.removeAttribute('data-theme');
	else root.setAttribute('data-theme', pref);
	window.dispatchEvent(new CustomEvent(EVENT, { detail: pref }));
}

export const nextThemePref = (p: ThemePref): ThemePref =>
	p === 'system' ? 'light' : p === 'light' ? 'dark' : 'system';

export function useThemePref(): ThemePref {
	const [pref, setPref] = useState<ThemePref>(getThemePref);
	useEffect(() => {
		const on = (e: Event) => setPref((e as CustomEvent<ThemePref>).detail);
		window.addEventListener(EVENT, on);
		return () => window.removeEventListener(EVENT, on);
	}, []);
	return pref;
}
