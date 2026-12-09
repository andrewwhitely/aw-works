interface NowDataItem {
	value: string;
	href?: string;
}

interface NowData {
	lastUpdated?: string;
	working?: NowDataItem & {
		label: string;
		detail?: string;
		detailHref?: string;
	};
	reading?: NowDataItem[];
	listening?: NowDataItem[];
	watching?: NowDataItem[];
}

export const nowData = {
	reading: [] as NowDataItem[],
	listening: [
		{
			value: `Good People by Patmeena Sabit`,
			href: 'https://www.goodreads.com/en/book/show/233717140-good-people',
		},
	],
	watching: [
		{
			value: `Minnesota Vikings (9-3)`,
			href: 'https://www.espn.com/nfl/team/_/name/min/minnesota-vikings',
		},
	],
} satisfies NowData;
