import { ProjectScript } from "../types/voiceover";

export const JAPAN_GAME4_R1_ANSWER_V2_EN_SCRIPT: ProjectScript = {
  id: "suitcase-japan-game4-r1-answer-v2-en",
  title: "Japan — Game 4 · Round 1 Answer Explanation (V2 · Achird)",
  subtitle: "English · 1 Continuous Take (7 lines · 24–26 s target) · Professor Sharp (Achird)",
  language: "en-US",
  wordsPerMinute: 120,
  fileSlug: "Japan_Game4_R1_Answer_V2",
  defaultVoice: "Achird",
  primaryRoleLabel: "Professor Sharp (Achird)",
  setupInstructions:
    "Рабочая версия V2 · Только Professor Sharp (голос Achird, обычный одноголосый режим, без Charon и без Multi-Speaker). Все 7 английских реплик записываются одним непрерывным прогоном в чистый сухой студийный WAV PCM 16-bit, 24 kHz, mono без музыки, эффектов, реверберации и длинных искусственных пауз. Ориентир длительности: 24–26 с (исходник Japan_Four_Islands_Hybrid_V3(2).mp4 — 26,00 с).",
  editingNotes:
    "Окна сцен исходника (ориентиры для синхронизации, не озвучивать): 1) 00:00–00:02 The answer is B!; 2) 00:02–00:06 Hokkaido, Honshu, Shikoku, and Kyushu.; 3) 00:06–00:10 On Hokkaido, the beautiful Blue Pond in Biei.; 4) 00:10–00:14 On Honshu, the magnificent Mount Fuji.; 5) 00:14–00:18 On Shikoku, a vine bridge in the Iya Valley.; 6) 00:18–00:22 And on Kyushu, the mighty Mount Aso.; 7) 00:22–00:26 Four islands, and so much to explore! Монтажная заметка V2: сохранить утверждённые варианты ответа из V4, двухголосое вступление, таймер и его сигналы; старый голос в объяснении заменить, японскую музыку сохранить/восстановить отдельной дорожкой.",
  globalDirections: `Single-speaker studio narration in natural English (en-US) strictly as Professor Sharp using voice Achird — preserving his signature warm, mischievous, slightly melodic, expressive, crystal-clear 40+ professor timbre (never elderly-sounding, never rushed, never flat). Clean dry studio recording with zero music, zero sound effects, zero reverb, and no long artificial silences. Maintain an unhurried, admiring, moderate storytelling pace (overall flow around 24–26 seconds, letting each scenic postcard breathe with natural ~0.65-second pauses between the 7 separate lines and clear, respectful pronunciation of Japanese names: Hokkaido, Honshu, Shikoku, Kyushu, Biei, Mount Fuji, Iya Valley, Mount Aso). Speak ONLY the exact 7 English lines verbatim — never read timestamps, Russian text, role names, or stage directions aloud.`,
  takes: [
    {
      id: "jp-g4-r1-ans-v2-01",
      number: 1,
      label: "Round 1 Answer V2 · 7 lines (24–26 s target)",
      scene: "Игра 4 · Раунд 1 — объяснение ответа (V2 · Achird)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "Japan_Game4_R1_Answer_V2",
      takeDirection:
        "Deliver all 7 lines in one continuous, unhurried, warmly expressive run (~24–26 seconds total) with natural short pauses (~0.65s) between lines: 1) 'The answer is B!' — joyful, with a playful, mischievous emphasis on 'B'. 2) 'Hokkaido, Honshu, Shikoku, and Kyushu.' — crisp, clear articulation with a natural, measured listing rhythm. 3) 'On Hokkaido, the beautiful Blue Pond in Biei.' — gentle, admiring wonder, savoring 'beautiful Blue Pond in Biei'. 4) 'On Honshu, the magnificent Mount Fuji.' — warm, glowing delight and awe. 5) 'On Shikoku, a vine bridge in the Iya Valley.' — intrigued curiosity and light wonder. 6) 'And on Kyushu, the mighty Mount Aso.' — rich, expressive admiration on 'mighty Mount Aso'. 7) 'Four islands, and so much to explore!' — mischievous, smiling enthusiasm as Professor Sharp returns to the studio.",
      transcript: `The answer is B!

Hokkaido, Honshu, Shikoku, and Kyushu.

On Hokkaido, the beautiful Blue Pond in Biei.

On Honshu, the magnificent Mount Fuji.

On Shikoku, a vine bridge in the Iya Valley.

And on Kyushu, the mighty Mount Aso.

Four islands, and so much to explore!`,
    },
  ],
};
