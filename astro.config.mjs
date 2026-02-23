// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://tciles-eni.github.io',
	// base: '/documentation',
	integrations: [
		starlight({
			title: 'Thomas CILES',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/tciles-eni' }
			],
			sidebar: [
				{
					label: 'Cours',
					items: [
						{ label: 'Analyse et conception', slug: 'cours/analyse_et_conception' },
						{ label: 'Angular', slug: 'cours/angular' },
					],
				},
				{
					label: 'Reference',
					autogenerate: { directory: 'reference' },
				},
			],
		}),
	],
});
