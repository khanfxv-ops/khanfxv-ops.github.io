import { getRelativeLocaleUrl } from 'astro:i18n';

export const languages = {
	es: 'Español',
	en: 'English',
} as const;

export type Language = keyof typeof languages;

export function getLangFromUrl(url: URL): Language {
	return url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'es';
}

export function getLocaleUrl(url: URL, locale: Language): string {
	const path = url.pathname
		.replace(/^\/en(?=\/|$)/, '')
		.replace(/^\/+|\/+$/g, '');
	const localized = getRelativeLocaleUrl(locale, path);
	return localized === '/' ? '/' : `${localized.replace(/\/+$/g, '')}/`;
}
