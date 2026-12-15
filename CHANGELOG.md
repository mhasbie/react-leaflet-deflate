react-leaflet-deflate Changelog
=========================

## 3.3.1 (2026-12-15)

* Fix the standalone react-leaflet v5 example and demo page, which failed to load: pin `leaflet@1.9.4` for both `react-leaflet` and `react-leaflet-deflate` via esm.sh `?deps=leaflet@1.9.4` in the import map, and remove the separate `@react-leaflet/core`, `Leaflet.Deflate`, and `leaflet.markercluster` import-map entries.

## 3.3.0 (2026-12-15)

* Breaking: remove the UMD bundles and the `unpkg`/`jsdelivr` package fields. Browser/CDN users should load the ESM bundle via an import map or an `+esm` CDN URL (see the standalone react-leaflet v5 example) instead of the `ReactLeafletDeflate` global.
* Remove the `@rollup/plugin-terser` devDependency.

## 3.2.1 (2026-12-15)

* Update development dependencies, including webpack-cli 7 and React 19.3.
* Migrate unit tests from Jest to Vitest (React Testing Library).
* Add compatibility with `leaflet.markercluster` 2.x while retaining 1.x support.
* Replace Babel and Webpack with a Rollup build that outputs ESM, CJS, and UMD bundles.
* Modernize package metadata (`type`, `exports`, `main`/`module`, `unpkg`/`jsdelivr`, `files`, `sideEffects`).
* Replace the webpack-based Playwright fixture build with an esbuild script.
* Remove the `deepmerge` override.
* Remaining moderate `glob`/`minimatch` advisories affect development dependencies.

## 3.1.3 (2026-11-14)

* Fix UMD build runtime error when `markerCluster` is enabled: use Leaflet's `DomUtil.addClass` instead of the mis-externalized `@react-leaflet/core` helper.
* Remove unused dependencies.
* Add `react` to `peerDependencies`.
* Align `jest-environment-jsdom` with Jest 29.

## 3.1.2 (2026-01-11)

* NPM Audit Fix

## 3.1.0 (2025-12-05)

* Add gh-pages docs
* Update dependencies

## 3.0.1 (2025-11-28)

* NPM Audit Fix

## 3.0.0 (2025-11-07)

* Update Leaflet.Deflate dependency to 2.1.0.
* Update Leaflet dependency to 1.9.4
* Update react-leaflet dependency to 5.0.0
* Update react dependency to 19.2.0

## 2.2.1 (2019-02-11)

* Update Leaflet.Deflate dependency to 1.1.0 ([PR #5](https://github.com/mhasbie/react-leaflet-deflate/pull/5) by _oliverroick_).
* Remove unused dependencies


## 2.2.0 (2019-01-20)

* Make compatible with `react-leaflet@2.x`
* Update dependencies
* Update README
* Add example
* Add unit test
* Bugs fixes
