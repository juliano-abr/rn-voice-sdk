import { createVoiceSession, SimulatedSpeechEngine } from "@rn-voice/core";

async function main(): Promise<void> {
  const session = createVoiceSession({
    engine: new SimulatedSpeechEngine({ transcript: "Schedule the glaze test." }),
    reply: (text) => `You said: ${text}`,
  });
  session.subscribe((snapshot) => console.log(snapshot.state, snapshot.transcript));
  await session.start();
  await session.stop();
}

void main();
