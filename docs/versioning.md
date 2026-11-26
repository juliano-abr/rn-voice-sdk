# Versioning and publishing

Packages are `private` while the API settles. Plan for the first public release:

1. Adopt [Changesets](https://github.com/changesets/changesets) for per-package semver and
   changelogs.
2. Add a build step per package that emits `dist/` (ESM + `.d.ts`) and point `main`/`types`
   at it for the published tarball.
3. `@rn-voice/types` is released first; the other packages depend on it with a caret range.
4. Breaking changes to `SpeechEngine` or `VoiceSnapshot` are major bumps.

Until then, versions in `package.json` are informational.
