export interface Product {
	name: string;
	category: string;
	description?: string | string[];
}

export const Products: Product[] = [
	{
		name: 'MacBook Pro 14"',
		category: 'workspace',
		description: ['2023', 'Apple M3', '8GB RAM', '1TB Storage'],
	},
	{
		name: 'MacBook Pro 16"',
		category: 'workspace',
		description: ['2026', 'Apple M5 Pro', '24GB RAM', '1TB Storage'],
	},
	{
		name: 'PC',
		category: 'workspace',
		description: [
			'NVIDIA RTX 3070 TI Founders Edition',
			'AMD Ryzen 7 5800XT, 8-Core, 3.8 GHz',
			'80GB RAM',
			'NZXT H510 ATX Case',
			'Windows 11 Pro',
		],
	},
	{
		name: 'Keychron K6 Pro',
		category: 'workspace',
		description: ['65% Mechanical Keyboard', 'Brown Switches'],
	},
	{
		name: 'Logitech MX Master 3',
		category: 'workspace',
	},
	{
		name: 'Sony WH-1000XM4',
		category: 'workspace',
	},
	{
		name: 'Apple AirPods Pro 3',
		category: 'workspace',
	},
	{
		name: 'iPhone 16 Pro Max',
		category: 'workspace',
		description: ['256GB', 'Natural Titanium'],
	},
	{
		name: 'PlayStation 5',
		category: 'gaming',
	},
	{
		name: 'Nintendo Switch',
		category: 'gaming',
	},
	{
		name: 'Fujifilm GS645S Professional Wide 60',
		category: 'photography',
		description: ['6x4.5 Medium Format', '60mm f/4 Lens'],
	},
	{
		name: 'Yashica T4',
		category: 'photography',
		description: [
			'35mm Point & Shoot',
			'Carl Zeiss Tessar 35mm f/3.5 Lens',
		],
	},
	{
		name: 'Fujifilm X100VI',
		category: 'photography',
	},
	{
		name: 'Mamiya 7',
		category: 'photography',
		description: ['6x7 Medium Format', '65mm f/4 Lens'],
	},
	{
		name: 'Canon EOS 650',
		category: 'photography',
		description: ['35mm SLR', '50mm f/1.8 Lens, 28-105 f/3.5 - f/4.5 Lens, 85mm f/1.8 Lens'],
	},
	{
		name: 'Godox iT32 Flash',
		category: 'photography',
	},
	{
		name: 'Visual Studio Code',
		category: 'software',
	},
	{
		name: 'Claude',
		category: 'software',
	},
	{
		name: 'T3 Code',
		category: 'software',
	},
	{
		name: 'Raycast',
		category: 'software',
	},
	{
		name: 'Rectangle',
		category: 'software',
	},
	{
		name: 'ohmyzsh',
		category: 'software',
	},
	{
		name: 'Blue Yeti Nano',
		category: 'equipment',
	},
	{
		name: 'Logitech C920 Webcam',
		category: 'equipment',
	},
];
