import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';

export function ScrollToTop() {
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > 400);
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<AnimatePresence>
			{visible && (
				<motion.button
					initial={{ opacity: 0, y: 8 }}
					animate={{ opacity: 1, y: 0 }}
					exit={{ opacity: 0, y: 8 }}
					transition={{ duration: 0.2 }}
					onClick={() =>
						window.scrollTo({ top: 0, behavior: 'smooth' })
					}
					aria-label="Scroll to top"
					className="fixed bottom-24 right-6 z-50 p-2 rounded-full border border-line bg-surface/80 backdrop-blur-sm text-muted hover:text-ink hover:border-faint transition-colors shadow-sm"
				>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="16"
						height="16"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					>
						<path d="M18 15l-6-6-6 6" />
					</svg>
				</motion.button>
			)}
		</AnimatePresence>
	);
}
