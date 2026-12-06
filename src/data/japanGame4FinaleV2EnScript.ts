import { ProjectScript } from "../types/voiceover";

export const JAPAN_GAME4_FINALE_V2_EN_SCRIPT: ProjectScript = {
  id: "suitcase-japan-game4-finale-v2-en",
  title: "Japan — Game 4 · Suitcase Finale (V2 · Achird)",
  subtitle: "English · 1 Continuous Take (7 lines · Finale with Suitcase) · Professor Sharp (Achird)",
  language: "en-US",
  wordsPerMinute: 138,
  fileSlug: "Japan_Game4_Finale_V2",
  defaultVoice: "Achird",
  primaryRoleLabel: "Professor Sharp (Achird)",
  setupInstructions:
    "Рабочая версия V2 · Только профессор Шарп (голос Achird, обычный одноголосый режим, без Charon и без Multi-Speaker). Один непрерывный прогон 7 английских реплик в чистый сухой студийный WAV PCM 16-bit, 24 kHz, моно с естественными короткими паузами, без музыки, эффектов и длинной тишины. Перевод, тайм-коды и ремарки не озвучиваются.",
  editingNotes:
    "Монтажные ориентиры относительно начала финальной сценки (исходник Japan_Game4_Round7_Finale_Draft_V1.mp4, 00:55.97–01:22.57, 26,60 с): 1) 00:00.25–00:02.37 My suitcase is ready!; 2) 00:02.64–00:07.99 Fourteen thousand one hundred and twenty-five islands! I want to visit them all!; 3) 00:09.00–00:11.60 No time to lose!; 4) 00:12.92–00:15.81 Oh, my suitcase!; 5) 00:16.08–00:19.03 Oh, Captain! We nearly left without you!; 6) 00:20.08–00:22.59 Thanks for traveling through Japan with us.; 7) 00:22.86–00:24.77 See you on our next adventure! Сохранить комические эффекты, музыку и финальный звук уточки при монтаже; игровые баллы не упоминать.",
  globalDirections: `Single-speaker studio narration in natural English (en-US) strictly as Professor Sharp using voice Achird — preserving his signature warm, mischievous, slightly melodic, expressive 40+ professor voice from the Japan episodes (never elderly-sounding, never overacting). Clean dry studio recording with zero music, zero sound effects, zero reverb, and no long artificial silences. Deliver all 7 lines verbatim in one lively, natural continuous take with crisp, clean ~0.55-second breathing pauses between lines. Articulate numbers clearly without dragging, hit the comic physical beats brightly, and close with warm, smiling, slightly lilting sincerity. Speak ONLY the exact 7 English lines verbatim — never read timestamps, Russian text, speaker labels, or stage directions aloud, and never ad-lib.`,
  takes: [
    {
      id: "jp-g4-finale-v2-01",
      number: 1,
      label: "Suitcase Finale V2 · 7 lines (Achird)",
      scene: "Япония · Игра 4 · Финальная сценка с чемоданом (V2 · Achird)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "Japan_Game4_Finale_V2",
      takeDirection:
        "Follow each line's acting beat cleanly with natural ~0.55s pauses between the 7 lines: 1) 'My suitcase is ready!' — pleased, mischievous smile, eager to hit the road. 2) 'Fourteen thousand one hundred and twenty-five islands! I want to visit them all!' — building delight, crisp clear number delivery without dragging. 3) 'No time to lose!' — sudden, cheerful, comic haste as he dashes off. 4) 'Oh, my suitcase!' — brief comic surprise as the suitcase pops open. 5) 'Oh, Captain! We nearly left without you!' — chuckling, affectionate warmth toward the little captain duck. 6) 'Thanks for traveling through Japan with us.' — warm, sincere gratitude speaking directly to the viewers. 7) 'See you on our next adventure!' — joyful, slightly lilting, smiling, expressive farewell.",
      transcript: `My suitcase is ready!

Fourteen thousand one hundred and twenty-five islands! I want to visit them all!

No time to lose!

Oh, my suitcase!

Oh, Captain! We nearly left without you!

Thanks for traveling through Japan with us.

See you on our next adventure!`,
    },
  ],
};
