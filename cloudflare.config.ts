import { defineConfig } from 'cf/config';

export default defineConfig({
	worker: {
		name: 'daistra-website',
		compatibilityDate: '2025-12-17',
		compatibilityFlags: ['nodejs_compat'],
		observability: {
			enabled: true
		}
	}
});
