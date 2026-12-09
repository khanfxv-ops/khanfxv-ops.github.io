import type { APIRoute } from 'astro';
import { tools } from '../data/tools';
import { toolsEn } from '../data/tools.en';

const fixedPaths = [
	'/',
	'/tools/',
	'/blog/',
	'/about-us/',
	'/contact-us/',
	'/privacy-policy/',
	'/cookie-policy/',
	'/terms-and-conditions/',
	'/disclaimer/',
	'/copyright-policy/',
];

const blogPaths = Object.keys(import.meta.glob('./blog/*.md')).map((filePath) => {
	const filename = filePath.split('/').pop() ?? '';
	return `/blog/${filename.replace(/\.md$/, '')}/`;
});

const englishBlogPaths = Object.keys(import.meta.glob('./en/blog/*.md')).map((filePath) => {
	const filename = filePath.split('/').pop() ?? '';
	return `/en/blog/${filename.replace(/\.md$/, '')}/`;
});

const escapeXml = (value: string): string => value
	.replaceAll('&', '&amp;')
	.replaceAll('<', '&lt;')
	.replaceAll('>', '&gt;')
	.replaceAll('"', '&quot;')
	.replaceAll("'", '&apos;');

export const GET: APIRoute = ({ site }) => {
	const siteUrl = (site?.toString() ?? 'https://calculadoradedescuentos.com/').replace(/\/$/, '');
	const toolPaths = tools.map((tool) => `/tools/${tool.slug}/`);
	const englishFixedPaths = fixedPaths.map((path) => `/en${path}`);
	const englishToolPaths = toolsEn.map((tool) => `/en/tools/${tool.slug}/`);
	const spanishPaths = [...new Set([...fixedPaths, ...toolPaths, ...blogPaths])];
	const englishPaths = [...new Set([...englishFixedPaths, ...englishToolPaths, ...englishBlogPaths])];
	const entries = [...spanishPaths, ...englishPaths].map((path) => {
		const spanishPath = path.startsWith('/en/') ? path.replace(/^\/en/, '') : path;
		const englishPath = `/en${spanishPath}`;
		return [
			'  <url>',
			`    <loc>${escapeXml(`${siteUrl}${path}`)}</loc>`,
			`    <xhtml:link rel="alternate" hreflang="es" href="${escapeXml(`${siteUrl}${spanishPath}`)}" />`,
			`    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(`${siteUrl}${englishPath}`)}" />`,
			`    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(`${siteUrl}${spanishPath}`)}" />`,
			'  </url>',
		].join('\n');
	}).join('\n');
	const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>`;

	return new Response(sitemap, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8' },
	});
};
