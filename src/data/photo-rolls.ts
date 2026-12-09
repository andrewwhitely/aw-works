// Details for each photo folder in the R2 bucket (the folder name is the key).
// The scans carry no camera or film EXIF, so fill these in by hand — any field
// left out is simply not shown.
export interface PhotoRoll {
	title?: string;
	place?: string;
	year?: string;
	camera?: string;
	film?: string;
}

export const photoRolls: Record<string, PhotoRoll> = {
	europe: { title: 'Europe' },
	home: { title: 'Home' },
	travels: { title: 'Travels' },
};

export const rollTitle = (tag: string) =>
	photoRolls[tag]?.title ?? tag.charAt(0).toUpperCase() + tag.slice(1);
