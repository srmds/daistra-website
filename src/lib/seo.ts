import type { Locale } from '#lib/i18n';
import { languages, localizedPath } from '#lib/i18n';

const FALLBACK_ORIGIN = 'https://daistra.com';

/** Prefer the request URL origin; fall back for local edge cases. */
export function siteOrigin(url: URL): string {
	if (url.origin && url.origin !== 'null') return url.origin;
	return FALLBACK_ORIGIN;
}

export function absoluteUrl(url: URL, pathname = url.pathname): string {
	const path = pathname.startsWith('/') ? pathname : `/${pathname}`;
	return `${siteOrigin(url)}${path}`;
}

export function hreflangLinks(url: URL): Array<{ hreflang: string; href: string }> {
	const origin = siteOrigin(url);
	const links = languages.map((locale: Locale) => ({
		hreflang: locale,
		href: `${origin}${localizedPath(url.pathname, locale)}`
	}));
	links.push({
		hreflang: 'x-default',
		href: `${origin}${localizedPath(url.pathname, 'en')}`
	});
	return links;
}

export const DEFAULT_OG_IMAGE = '/images/daistra-logo-full.png';
