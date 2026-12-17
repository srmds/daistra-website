import type { RequestHandler } from './$types';

type Entry = {
	path: string;
	en: string;
	nl: string;
	priority: string;
};

const ENTRIES: Entry[] = [
	{ path: '/en', en: '/en', nl: '/nl', priority: '1.0' },
	{ path: '/nl', en: '/en', nl: '/nl', priority: '1.0' },
	{ path: '/en/privacy', en: '/en/privacy', nl: '/nl/privacy', priority: '0.6' },
	{ path: '/nl/privacy', en: '/en/privacy', nl: '/nl/privacy', priority: '0.6' }
];

export const GET: RequestHandler = ({ url }) => {
	const origin = url.origin || 'https://daistra.com';
	const lastmod = new Date().toISOString().slice(0, 10);

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${ENTRIES.map(
	({ path, en, nl, priority }) => `  <url>
    <loc>${origin}${path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${origin}${en}" />
    <xhtml:link rel="alternate" hreflang="nl" href="${origin}${nl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${origin}${en}" />
  </url>`
).join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
