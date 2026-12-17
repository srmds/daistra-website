import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
	const origin = url.origin || 'https://daistra.com';
	const body = `User-agent: *
Allow: /

# Prefer HTML routes; assets are fine to crawl but need not be listed
Disallow: /_app/

Sitemap: ${origin}/sitemap.xml
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=3600'
		}
	});
};
