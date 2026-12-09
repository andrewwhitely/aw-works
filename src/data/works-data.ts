export type CategoryKey = string;

export interface Project {
	slug: string;
	title: string;
	category: CategoryKey | CategoryKey[];
	year: number;
	description: string;
	/** Optional cover image (e.g. '/works/pins.jpg' in public/). Falls back to a generated poster. */
	cover?: string;
	tags?: string[];
	links?: { label: string; href: string }[];
	about?: string[];
	features?: string[];
	planned?: string[];
	notes?: { label: string; value: string; href?: string }[];
	capabilities?: string[] | { [key: string]: string[] }[];
	services?: string[];
	privacy?: { label?: string; href: string }[];
}

export const projects: Project[] = [
	// {
	// 	slug: 'lunchbox-studio',
	// 	title: 'Lunchbox Studio',
	// 	category: 'web',
	// 	year: 2024,
	// 	description:
	// 		'A technology-first, creative design and development studio.',
	// 	tags: ['Studio', 'Design', 'Development'],
	// 	links: [{ label: 'Visit →', href: 'https://lunchbox.studio' }],
	// 	about: [
	// 		'Lunchbox Studio is an independent design and development studio I founded to take on creative endeavors — building beautiful and engaging digital experiences for the people.',
	// 	],
	// 	capabilities: [
	// 		{
	// 			Product: [
	// 				'Research',
	// 				'Strategy',
	// 				'Design',
	// 				'Development',
	// 				'Copywriting',
	// 				'SEO',
	// 				'User Testing',
	// 			],
	// 		},
	// 		{
	// 			Branding: [
	// 				'Identity',
	// 				'Design Systems',
	// 				'Photography',
	// 				'Voice & Tone',
	// 				'Typography',
	// 			],
	// 		},
	// 		{
	// 			Digital: [
	// 				'Responsive Website Design',
	// 				'User Experience',
	// 				'User Interface Design',
	// 				'Digital Experiences',
	// 				'Architecture',
	// 			],
	// 		},
	// 		{
	// 			Technology: [
	// 				'Web Design & Development',
	// 				'iOS Development',
	// 				'eCommerce',
	// 				'Consulting',
	// 				'Strategy',
	// 				'Architecture Design',
	// 				'API Design, Development & Integration',
	// 				'AI Strategy, Design, & Implementation',
	// 			],
	// 		},
	// 	],
	// 	notes: [
	// 		{ label: 'Type', value: 'Studio' },
	// 		{ label: 'Role', value: 'Founder' },
	// 		{ label: 'Year', value: '2024' },
	// 		{
	// 			label: 'Status',
	// 			value: 'Active',
	// 			href: 'https://lunchbox.studio',
	// 		},
	// 	],
	// },
	{
		slug: 'crumbs',
		title: 'Crumbs',
		category: ['mobile', 'desktop', 'web'],
		year: 2026,
		description: 'A save-for-later app with boards and a project planner.',
		tags: ['Design', 'Development', 'Product', 'Website', 'Mobile'],
		links: [{ label: 'Visit →', href: 'https://crumbs.here' }],
		about: [
			'Crumbs is an app for saving the things you come across: a jacket, a lamp, a tent. Paste a link, snap a photo or jot a note, and it lands on a board you made. No accounts to follow and no feed to scroll — just your trail of things worth coming back to.',
			'When a few crumbs start to point somewhere, like a weekend camping kit or a desk setup, turn them into a project. Crumbs works out what goes with what, finds real prices, and lays out a plan you can actually follow.',
			'I built it because I was always losing track of the things I wanted to buy — and never had an answer when someone asked what I wanted for my birthday.',
		],
		features: [
			'Save from anywhere — the share sheet, the browser extension, or the web, desktop and iOS apps',
			'Boards to group finds however you think, like Wishlist, Desk Setup, or Weekend Camping Trip',
			"Tags and search to filter by type or find anything you've saved",
			'A to-buy list for what you still want, with a quick way to mark things bought',
			'Projects that turn saved finds into a plan with the parts you need, real prices and a total',
			'Share a board or project with a link, with a proper preview in iMessage and Slack',
			'Syncs across iPhone, web and desktop, and saving still works offline',
			'Private by default — nothing is public unless you share it',
		],
		notes: [
			{ label: 'Type', value: 'Web, Desktop + iOS App' },
			{ label: 'Role', value: 'Design + Development' },
			{ label: 'Year', value: '2026' },
			{ label: 'Status', value: 'Live', href: 'https://crumbs.here' },
		],
		privacy: [
			{ label: 'Privacy Policy →', href: 'https://crumbs.here/privacy' },
		],
	},
	{
		slug: 'pins',
		title: 'Pins',
		category: ['mobile'],
		year: 2026,
		description: 'A bowling scorecard and stats tracker for iOS.',
		tags: ['Design', 'Development', 'Product', 'Mobile'],
		links: [{ label: 'Visit →', href: 'https://getpins.app' }],
		about: [
			'Pins is an iOS app for tracking bowling games, calculating stats, and managing equipment. It is built for the bowler who wants more than a paper scorecard — a clean record of every game, session trends, and a handicap that updates automatically.',
			'I built it because I wanted something that felt like it belonged on iOS, not a ported web app. Everything from session logging to stats charts is native SwiftUI on iOS 18+.',
		],
		features: [
			'An on-device AI coach that spots trends and gives tips once you have a few games logged',
			'Log games frame by frame with fast, accurate score entry',
			'Dashboard with rolling average, high game, strike rate, spare rate, and current handicap',
			'Shared leagues and standings with friends via CloudKit — Sign in with Apple, no separate account',
			'Session mode for tracking multi-game sets in a single sitting',
			'Handicap calculator supporting the USBC formula or a custom percentage and base score',
			'Equipment tracker for your ball bag with per-ball notes',
			'Stats charts for average over time, strike and spare trends, and game-by-game breakdowns',
		],
		notes: [
			{ label: 'Type', value: 'iOS App' },
			{ label: 'Role', value: 'Design + Development' },
			{ label: 'Year', value: '2026' },
			{ label: 'Status', value: 'Live', href: 'https://getpins.app' },
		],
		privacy: [
			{ label: 'Support →', href: '/works/pins/support' },
			{ label: 'Privacy Policy →', href: '/works/pins/privacy' },
		],
	},
];

export const categories: { key: CategoryKey; label: string }[] = [
	{ key: 'web', label: 'Web' },
	{ key: 'mobile', label: 'Mobile' },
	{ key: 'desktop', label: 'Desktop' },
	{ key: 'other', label: 'Other' },
];
