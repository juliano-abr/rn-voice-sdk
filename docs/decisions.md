# Decisions

| Decision                                                    | Why                                                 | Trade-off                                                  |
| ----------------------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------- |
| Engine adapter interface instead of calling native directly | Tests and CI need no microphone                     | One extra layer to maintain                                |
| Generation tokens for cancellation                          | Late async results cannot revive a cancelled turn   | Engines must tolerate a result being discarded             |
| Simulated engine ships in the core package                  | Demo, docs and tests share one deterministic engine | Not representative of real recognition latency or accuracy |
| Redux only for preferences                                  | Session state has one owner (the session object)    | Two state systems in the demo                              |
| Workspace packages export `src` directly                    | No build step for development and Metro             | Publishing needs a build step (see `versioning.md`)        |
| `typecheck` runs `tsc` per package                          | Simple, no project-reference emit                   | No incremental cross-package build                         |

## Known limits

- The iOS and Android native code has not been run on a device or simulator by the author of
  this repo. It is written against the Expo Modules API and the Android/iOS speech APIs, but
  treat it as unverified until you run it in a development build.
- `speak` resolves when the utterance is queued, not when it finishes, on both platforms.
- Android uses `SpeechRecognizer`, which depends on a recognition service being installed on
  the device.
