import {
	motion,
	useMotionValue,
	useMotionValueEvent,
	useScroll,
} from 'motion/react';
import {
	ElementType,
	HTMLAttributes,
	ReactNode,
	useEffect,
	useRef,
} from 'react';

interface Props extends HTMLAttributes<HTMLElement> {
	as?: ElementType;
	children?: ReactNode;
}

// Faint → ink, using the theme's colour tokens so it works in dark mode too
const FROM = 'rgb(var(--c-faint))';
const TO = 'rgb(var(--c-ink))';

function interpolateColor(t: number): string {
	const pct = Math.round(Math.min(1, Math.max(0, t)) * 100);
	return `color-mix(in srgb, ${TO} ${pct}%, ${FROM})`;
}

export function ScrollColorText({
	as = 'p',
	children,
	className,
	style,
	...props
}: Props) {
	const ref = useRef<HTMLElement>(null);
	const color = useMotionValue(FROM);
	const { scrollY } = useScroll();

	const update = () => {
		const el = ref.current;
		if (!el) return;

		const rect = el.getBoundingClientRect();
		const vh = window.innerHeight;

		// When the page is fully scrolled, show all visible elements at full color
		const atPageEnd =
			window.scrollY + vh >= document.documentElement.scrollHeight - 4;
		if (atPageEnd && rect.top >= 0 && rect.top < vh) {
			color.set(TO);
			return;
		}

		const readingLine = vh * 0.55; // fully colored above this point
		const enterLine = vh * 0.9; // starts transitioning as it enters viewport

		if (rect.top < readingLine) {
			color.set(TO);
		} else if (rect.top < enterLine) {
			const t = 1 - (rect.top - readingLine) / (enterLine - readingLine);
			color.set(interpolateColor(t));
		} else {
			color.set(FROM);
		}
	};

	// Run on every scroll frame
	useMotionValueEvent(scrollY, 'change', update);

	// Set initial color on mount
	useEffect(() => {
		update();
	}, []);

	const MotionTag = motion[as as keyof typeof motion] as typeof motion.p;

	return (
		<MotionTag
			// @ts-expect-error ref type mismatch between motion and generic element
			ref={ref}
			style={{ color, ...style }}
			className={className}
			{...(props as object)}
		>
			{children}
		</MotionTag>
	);
}
