export interface Role {
	title: string;
	start: number;
	/** 1–12. Optional — shown as "Mar 2023" when set. */
	startMonth?: number;
	end?: number | string;
	endMonth?: number;
	description?: string;
	url: string;
	locked?: boolean;
	current?: boolean;
	role?: string;
	location?: string;
	bullets?: string[];
}

// Order matters for the homepage status line: the first `current` role with a
// `role` is the one it shows.
export const Jobs: Role[] = [
	{
		title: 'Incerta Intel',
		start: 2026,
		startMonth: 10,
		url: 'https://incertaintel.ai/',
		locked: false,
		current: true,
		role: 'Senior Software Engineer',
		location: 'Charlotte, NC',
	},
	{
		title: 'Lunchbox Studios',
		url: 'https://lunchbox.studio',
		start: 2024,
		locked: false,
		current: true,
		role: 'Founder',
		location: 'Charlotte, NC',
		description:
			'',
	},
	{
		title: 'Booz Allen Hamilton',
		start: 2023,
		startMonth: 1,
		end: 2026,
		endMonth: 10,
		url: 'https://boozallen.com/',
		locked: false,
		current: false,
		role: 'Senior Software Engineer',
		location: 'Remote',
		description:
			'',
	},
	{
		title: 'Surely + Work',
		start: 2023,
		startMonth: 3,
		end: 2025,
		endMonth: 12,
		locked: false,
		current: false,
		url: 'https://surelywork.com/',
		role: 'Lead Engineer',
		location: 'Remote',
		description:
			'',
	},
	{
		title: 'FirstFloor Studios',
		start: 2022,
		startMonth: 2,
		end: 2022,
		endMonth: 10,
		url: 'https://firstfloor.app/',
		locked: false,
		current: false,
		role: 'Senior Software Engineer',
		location: 'Remote',
		description:
			'',
	},
	{
		title: 'Capital One',
		start: 2018,
		startMonth: 7,
		end: 2022,
		endMonth: 2,
		url: 'https://capitalone.com/',
		locked: false,
		current: false,
		role: 'Software Engineer',
		location: 'McLean, VA',
		description:
			'',
	},
];

export const Projects: Role[] = [];

// When I started building things — 4th grade (freshman year of high school
// was 2010–11). Drives the "years building" count on the Experience page.
export const buildingSince = 2005;

// Before any of it was a job
export const EarlyDays = {
	title: 'Early Days',
	start: 2005,
	end: 2014,
	description:
		'',
};

export const Education = {
	school: 'Florida State University',
	schoolUrl: 'https://fsu.edu',
	college: 'College of Communication & Information',
	collegeUrl: 'https://www.cci.fsu.edu',
	degree: 'Bachelor of Science in Information Technology',
	details: [
		'Minor in Computer Science',
		'Focus in Application Development and User-Centered Design',
	],
	location: 'Tallahassee, FL',
	start: 2014,
	startMonth: 8,
	end: 2018,
	endMonth: 5,
	courses: [
		{ label: 'Systems', value: 'Information Systems & Services' },
		{
			label: 'Coding',
			value: 'Object-Oriented Programming (C++), Web App Development, Mobile App Development, Database Design, Management & Analysis, Introduction to UNIX',
		},
		{
			label: 'UX/UI',
			value: 'User Experience Design, Information Architecture, UX/UI Research',
		},
	],
	leadership: [
		{
			name: 'STARS Leadership Alliance',
			role: 'Executive Board Member',
			description:
				'Worked to increase participation of K–12 and college students in STEM and grow the IT and computing workforce.',
		},
		{
			name: 'Codeducation',
			role: 'President',
			description:
				'Introduced non-STEM students to coding through community volunteering and campus workshops on HTML and CSS, web design and development, and git.',
		},
	],
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

type Dated = {
	start: number;
	startMonth?: number;
	end?: number | string;
	endMonth?: number;
};

const stamp = (year: number, month?: number) =>
	month ? `${MONTHS[month - 1]} ${year}` : `${year}`;

/** "Mar 2023 – Dec 2025", "Feb – Oct 2022", "Oct 2026 – Now" */
export function formatRange(r: Dated): string {
	if (typeof r.end !== 'number') return `${stamp(r.start, r.startMonth)} – Now`;
	if (r.end === r.start) {
		if (r.startMonth && r.endMonth && r.startMonth !== r.endMonth)
			return `${MONTHS[r.startMonth - 1]} – ${MONTHS[r.endMonth - 1]} ${r.end}`;
		return stamp(r.start, r.startMonth ?? r.endMonth);
	}
	return `${stamp(r.start, r.startMonth)} – ${stamp(r.end, r.endMonth)}`;
}

/** Sortable end date; open-ended roles sort as "now". */
export const endKey = (r: Dated) =>
	typeof r.end === 'number' ? r.end * 12 + (r.endMonth ?? 12) : Infinity;
export const startKey = (r: Dated) => r.start * 12 + (r.startMonth ?? 1);
