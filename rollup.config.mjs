import esbuild from 'rollup-plugin-esbuild';
import terser from '@rollup/plugin-terser';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

const input = 'src/index.jsx';
const external = [
	'react',
	'react-dom',
	'react/jsx-runtime',
	'leaflet',
	'react-leaflet',
	'leaflet.markercluster',
	'Leaflet.Deflate',
];

const globals = {
	react: 'React',
	'react-dom': 'ReactDOM',
	leaflet: 'L',
	'react-leaflet': 'ReactLeaflet',
	// Side-effect Leaflet plugins (no direct global binding used by this bundle).
	'leaflet.markercluster': 'L',
	'Leaflet.Deflate': 'L',
};

const banner = `/*! ${pkg.name} v${pkg.version} | ${pkg.license} */`;

const esbuildPlugin = esbuild({
	include: /\.[jt]sx?$/,
	exclude: /node_modules/,
	sourceMap: true,
	minify: false,
	jsx: 'transform',
	jsxFactory: 'React.createElement',
	jsxFragment: 'React.Fragment',
	target: 'es2018',
});

export default [
	{
		input,
		external,
		plugins: [esbuildPlugin],
		output: [
			{
				file: 'dist/index.js',
				format: 'es',
				sourcemap: true,
				banner,
			},
			{
				file: 'dist/index.cjs',
				format: 'cjs',
				sourcemap: true,
				banner,
				exports: 'default',
			},
		],
	},
	{
		input,
		external,
		plugins: [esbuildPlugin],
		output: [
			{
				file: 'dist/react-leaflet-deflate.js',
				format: 'umd',
				name: 'ReactLeafletDeflate',
				globals,
				sourcemap: true,
				banner,
				exports: 'default',
			},
			{
				file: 'dist/react-leaflet-deflate.min.js',
				format: 'umd',
				name: 'ReactLeafletDeflate',
				globals,
				sourcemap: true,
				banner,
				exports: 'default',
				plugins: [terser()],
			},
		],
	},
];
