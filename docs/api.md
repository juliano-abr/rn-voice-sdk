# API

## `createVoiceSession(options)` from `@rn-voice/core`

```ts
const session = createVoiceSession({
  engine: new SimulatedSpeechEngine({ transcript: "hello" }),
  language: "en-US",
  reply: (transcript) => `You said: ${transcript}`,
  onTranscript: (text) => console.log(text),
});

const unsubscribe = session.subscribe((snapshot) => render(snapshot));
await session.start(); // idle -> requesting-permission -> listening
await session.stop(); // listening -> processing -> speaking (if reply) -> idle
session.cancel(); // any active state -> cancelled
```

`VoiceSnapshot` holds `state`, `transcript`, `partialTranscript`, `spoken` and `error`.
Errors carry a `code` (`permission-denied`, `native-unavailable`, `engine-failure`, `cancelled`,
`invalid-transition`).

## `useVoiceSession(options)` from `@rn-voice/react-native`

Returns `{ snapshot, session }`. A new session is created when `engine`, `language` or
`reply` changes; the previous one is cancelled on unmount or replacement. Event callbacks use
the latest function you pass.

## `createNativeSpeechEngine(bindings)` and `loadVoiceNativeModule()` from `@rn-voice/native`

`loadVoiceNativeModule()` returns the Expo module or `null` when it is not linked. Pass the
result to `createNativeSpeechEngine` to get a `SpeechEngine`.
