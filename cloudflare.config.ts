import { defineConfig, triggers } from 'cf/config';

export default defineConfig(({ isPreview }) => ({
	worker: {
		name: 'daistra-website',
		compatibilityDate: '2025-12-17',
		compatibilityFlags: ['nodejs_compat'],
		// Needed once custom routes exist; otherwise preview/dev workers.dev URLs stay off.
		workersDev: true,
		previewUrls: true,
		observability: {
			enabled: true
		},
		// Preview uploads reject the `triggers` field; production routes stay on the Worker.
		...(isPreview
			? {}
			: {
					triggers: [
						triggers.fetch({ pattern: 'daistra.com', zone: 'daistra.com' }),
						triggers.fetch({ pattern: 'daistra.com/*', zone: 'daistra.com' }),
						triggers.fetch({ pattern: 'daistra.nl', zone: 'daistra.nl' }),
						triggers.fetch({ pattern: 'daistra.nl/*', zone: 'daistra.nl' })
					]
				})
	}
}));
