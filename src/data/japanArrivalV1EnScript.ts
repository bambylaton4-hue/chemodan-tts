import { ProjectScript } from "../types/voiceover";

export const JAPAN_ARRIVAL_V1_EN_SCRIPT: ProjectScript = {
  id: "suitcase-japan-arrival-v1-en",
  title: "Japan Arrival — Professor Sharp (V1)",
  subtitle: "English · 1 Continuous Run (00:00.25–00:27.77 · 6 lines) · Achird",
  language: "en-US",
  wordsPerMinute: 145,
  fileSlug: "Japan_Arrival_V1_Sharp_EN",
  defaultVoice: "Achird",
  primaryRoleLabel: "Professor Sharp / Narrator (Achird)",
  setupInstructions:
    "Формат: один прогон, один голос (Achird — приятный мужской голос 40+, дружелюбный, тёплый, слегка театральный, без старческого звучания). Общий хронометраж оригинала: 00:00.250–00:27.767 (27.5 с).",
  editingNotes:
    "Таймкоды для сверки: 1) 00:00.25–00:01.94 «Japan... at last!», 2) 00:02.19–00:07.16 «Professor Sharp sails...», 3) 00:07.51–00:12.51 «With Captain Duck...», 4) 00:12.81–00:17.71 «Then a sudden ship horn...», 5) 00:18.06–00:23.20 «Moments later...», 6) 00:23.50–00:27.77 «Welcome aboard, travelers...».",
  globalDirections: `Perform in natural American English (en-US) in a single continuous studio run using voice Achird — a pleasant, warm, friendly 40+ male voice with light theatrical charm and lively energy (never elderly or raspy). Target a smooth ~27-second total flow with natural 0.25–0.35s breath beats between lines. Speak freely and vividly at the start, land a playful comic surprise on the ship horn line, and close warmly like an inviting game host. Speak ONLY the exact English lines below verbatim — never read timecodes, Russian notes, or stage directions aloud.`,
  takes: [
    {
      id: "jp-arrival-v1-01",
      number: 1,
      label: "Full Run · 00:00.25–00:27.77 · Japan Arrival V1 (6 lines)",
      scene: "Один прогон (00:00:00.250 – 00:00:27.767)",
      roleLabel: "SHARP / NARRATOR (Achird)",
      roleKind: "primary",
      exportStem: "Japan_Arrival_V1_Full_Run",
      takeDirection:
        "1) 'Japan... at last!' (~1.7s) — warm, delighted, with a vivid sense of arrival. 2) (~0.25s beat) 'Professor Sharp sails into Japan at sunrise, ready for a brand-new brain adventure.' (~5.0s) — clear, inviting, slightly cinematic. 3) (~0.35s beat) 'With Captain Duck and his trusty suitcase, he scans the horizon for wonders.' (~5.0s) — playful, observant, with a smile. 4) (~0.30s beat) 'Then a sudden ship horn blasts, and even our brave professor gets a surprise!' (~4.9s) — comic surprise, crisp emphasis on 'horn' and 'surprise'. 5) (~0.35s beat) 'Moments later, he steps into the harbor, eager to explore every corner of Japan.' (~5.1s) — bright, forward-moving, adventurous. 6) (~0.30s beat) 'Welcome aboard, travelers. Our journey through Japan begins now.' (~4.3s) — warm, friendly closing inviting viewers onward into the game.",
      transcript: `Japan... at last!

Professor Sharp sails into Japan at sunrise, ready for a brand-new brain adventure.

With Captain Duck and his trusty suitcase, he scans the horizon for wonders.

Then a sudden ship horn blasts, and even our brave professor gets a surprise!

Moments later, he steps into the harbor, eager to explore every corner of Japan.

Welcome aboard, travelers. Our journey through Japan begins now.`,
    },
  ],
};
