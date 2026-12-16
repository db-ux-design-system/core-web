import dbUxFlatten from '@db-ux/core-postcss-plugin';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
	base: '/vue-showcase/',
	plugins: [vue()],
	build: {
		outDir: '../../build-showcases/vue-showcase',
		emptyOutDir: true,
		cssMinify: 'esbuild'
	},
	resolve: {
		alias: {
			'@components': path.resolve(__dirname, '../../output/vue/src')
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
