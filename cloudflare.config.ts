import { defineConfig, triggers } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'daistra-website',
		compatibilityDate: '2025-12-17',
		compatibilityFlags: ['nodejs_compat'],
		observability: {
			enabled: true
		},
		triggers: [
			triggers.fetch({ pattern: 'daistra.com', zone: 'daistra.com' }),
			triggers.fetch({ pattern: 'daistra.com/*', zone: 'daistra.com' }),
			triggers.fetch({ pattern: 'daistra.nl', zone: 'daistra.nl' }),
			triggers.fetch({ pattern: 'daistra.nl/*', zone: 'daistra.nl' })
		]
	}
});
