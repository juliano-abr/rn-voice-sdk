# rn-voice-sdk

A small React Native voice-session SDK: a tested state machine for one voice turn
(permission, listen, process, speak, cancel), a React hook, an Expo native module for iOS and
Android, and a demo app ("Voice Bench") that runs without a microphone.

![Voice Bench showing a captured transcript](docs/screenshots/transcript.png)

## What is in the box

| Path                          | Package                  | Purpose                                                      |
| ----------------------------- | ------------------------ | ------------------------------------------------------------ |
| `packages/voice-types`        | `@rn-voice/types`        | Contracts: `SpeechEngine`, `VoiceSession`, `VoiceSnapshot`   |
| `packages/voice-core`         | `@rn-voice/core`         | State machine, `createVoiceSession`, `SimulatedSpeechEngine` |
| `packages/voice-react-native` | `@rn-voice/react-native` | `useVoiceSession` hook                                       |
| `packages/voice-native`       | `@rn-voice/native`       | Expo module (Swift/Kotlin) and engine adapter                |
| `apps/demo`                   | `voice-bench`            | Expo app that exercises the SDK                              |

## Quick start

Requirements: Node 22 and pnpm 10 (`corepack enable`).

```bash
pnpm install
pnpm demo:web      # Voice Bench in the browser
pnpm demo          # Expo dev server (Expo Go or a development build)
pnpm verify        # format check, lint, typecheck, tests
```

Individual checks: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm format:check`.

## Using the session API

```ts
import { createVoiceSession, SimulatedSpeechEngine } from "@rn-voice/core";

const session = createVoiceSession({
  engine: new SimulatedSpeechEngine({ transcript: "Schedule the glaze test." }),
  reply: (text) => `You said: ${text}`,
});
session.subscribe((snapshot) => console.log(snapshot.state));
await session.start();
await session.stop();
```

In React: `const { snapshot, session } = useVoiceSession({ engine, language })`.
See [docs/api.md](docs/api.md).

## Real speech on a device

The simulated engine is the default. To use device speech recognition and synthesis you need a
development build, because Expo Go cannot load custom native modules:

```bash
cd apps/demo
npx expo prebuild
npx expo run:ios      # or run:android
```

Then pick **native** in the demo's Engine setting. If the module is not linked, the demo
falls back to the simulated engine and shows why.

**Status of the native code:** it is written against the Expo Modules API and has not been
run on a device or simulator yet. The TypeScript adapter around it is unit tested. Expect to
debug the first device run.

## Environment

No environment variables or secrets are required. Speech runs on the device; nothing is sent
to a server by this repo's code. Do not commit `.env` files (they are git-ignored).

## Quality gates

- TypeScript strict, plus `noUncheckedIndexedAccess` and `exactOptionalPropertyTypes`
- ESLint 9 (typescript-eslint) and Prettier
- Jest tests for the state machine, cancellation races, the hook, the native adapter, and the
  demo's reducers and helpers
- GitHub Actions: format, lint, typecheck, test, and a web export of the demo

## Documentation

- [Architecture](docs/architecture.md)
- [API](docs/api.md)
- [Decisions and known limits](docs/decisions.md)
- [Versioning and publishing](docs/versioning.md)

## License

MIT
