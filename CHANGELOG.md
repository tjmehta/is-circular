# Changelog

## 1.1.0

- Add TypeScript definitions (`index.d.ts`, `types` field) (#11).
- Publish only the runtime files (`index.js`, `lib/`), the definitions, the README and the LICENSE. Tests, the benchmark and CI config are no longer in the package.
- No runtime change: `index.js` and `lib/node.js` are byte-identical to 1.0.2.
- Development: replace Travis CI with GitHub Actions on Node 22, 24 and 26; update jest and standard; replace matcha with a plain Node benchmark.
