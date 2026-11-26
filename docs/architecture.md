# Architecture

`rn-voice-sdk` separates _what a voice turn is_ from _how audio is captured_. That split is what
makes the session logic testable without a microphone.

```
apps/demo (Voice Bench)         Redux preferences + provider + feature UI
        |
packages/voice-react-native     useVoiceSession(): session -> React state
        |
packages/voice-core             state machine, createVoiceSession, SimulatedSpeechEngine
        |
packages/voice-types            contracts: SpeechEngine, VoiceSession, VoiceSnapshot
        ^
packages/voice-native           Expo module (Swift/Kotlin) + createNativeSpeechEngine adapter
```

## Session state machine

States: `idle`, `requesting-permission`, `listening`, `processing`, `speaking`, `error`,
`cancelled`. The legal transitions live in one table (`packages/voice-core/src/machine.ts`).
Anything outside the table throws `VoiceSessionError` with code `invalid-transition`, so
illegal flows fail loudly in tests instead of corrupting UI state.

## Cancellation

Each `start`/`speak` captures a generation number. `cancel()` increments it, so any promise
that resolves later from the previous turn is ignored. Without that, a slow recognizer result
could overwrite a session the user already cancelled.

## Engines

`SpeechEngine` has five methods: `requestPermissions`, `startListening`, `stopListening`,
`speak`, `cancel`.

- `SimulatedSpeechEngine` is deterministic and drives tests, CI, the web demo and Expo Go.
- `createNativeSpeechEngine(bindings)` adapts the Expo module to the same interface. It is
  tested against a fake binding object.
- The demo resolves `native` to `simulated` when the module is not linked, and says so in
  the UI.

## Demo layout

The demo follows a feature-first layout: `src/{components,features,hooks,providers,store,utils}`
with `__tests__` next to the code they cover. Features own their `components/`, `hooks/`,
`utils/` and `styles.ts`. Providers expose a hook (`useVoiceBench`). Redux Toolkit holds only
user preferences; the live session state belongs to the session object.
