import dbUxFlatten from '@db-ux/core-postcss-plugin';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
	base: '/react-showcase/',
	plugins: [react()],
	build: {
		outDir: '../../build-showcases/react-showcase',
		emptyOutDir: true,
		cssMinify: 'esbuild'
	},
	optimizeDeps: {
		include: ['next/navigation', 'next/router']
	},
	define: {
		process: {
			env: {
				REDIRECT_URL_SEARCH_PARAMS: JSON.stringify(
					process.env.REDIRECT_URL_SEARCH_PARAMS
				),
				BASE_PATH: JSON.stringify(process.env.BASE_PATH),
				NEXT_SHOWCASE_VARIANT: JSON.stringify(
					process.env.NEXT_SHOWCASE_VARIANT
				)
			}
		}
	},
	resolve: {
		alias: {
			'@components': path.resolve(__dirname, '../../output/react/src')
		}
	},
	dev: {
		sourcemap: {
			css: true // Enables source maps in dev mode for CSS
		}
	},
	css: {
		postcss: {
			plugins: [dbUxFlatten()]
		}
	}
});
