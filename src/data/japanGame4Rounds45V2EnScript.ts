import { ProjectScript } from "../types/voiceover";

export const JAPAN_GAME4_R4_5_V2_EN_SCRIPT: ProjectScript = {
  id: "suitcase-japan-game4-r4-5-v2-en",
  title: "Japan — Game 4 · Rounds 4–5 · Instant Noodles & Longevity (Two Voices · V2)",
  subtitle: "English · Native Multi-Speaker Dialogue (16 lines · Host: Charon, Sharp: Achird)",
  language: "en-US",
  wordsPerMinute: 140,
  fileSlug: "Japan_Game4_R4_5_V2_TwoVoices",
  defaultVoice: "Achird",
  secondaryVoiceDefault: "Charon",
  primaryRoleLabel: "Sharp — Professor Sharp (Primary)",
  secondaryRoleLabel: "Host — Quiz Show Host (Secondary)",
  primarySpeakerName: "Sharp",
  secondarySpeakerName: "Host",
  multiSpeakerMode: true,
  setupInstructions:
    "Нативный двухголосый режим (Multi-Speaker TTS на gemini-3.8-flash-tts): Host — Charon, Sharp — Achird. Один чистый студийный WAV (PCM 16-bit, 24 kHz, моно) без музыки, эффектов и 20-секундных игровых пауз; короткие естественные паузы между 16 английскими репликами. Роли, перевод, ремарки и тайм-коды не озвучиваются.",
  editingNotes:
    "Монтажные ориентиры V2 (не длительность тишины): Переход к Р4 (Sharp 00:00.15–00:03.05), Раунд 4 Вопрос (Host 00:03.64–00:09.15), Раунд 4 Объяснение — лапша (Sharp 00:29.88–00:58.40, 6 реплик), Переход и Раунд 5 Вопрос (Host 00:59.03–01:09.80, 2 реплики), Раунд 5 Объяснение — долгожители Огими (Sharp 01:30.48–01:56.00, 6 реплик).",
  globalDirections: `Clean, dry studio multi-speaker English dialogue (en-US) between two distinct adult male voices with natural conversational pacing and brief ~0.55-second clean pauses between lines (no long gameplay silences, no music, no sound effects, no reverb). Sharp (Achird): warm, mischievous, slightly melodic, expressive 40+ Professor Sharp from the previous Japan episodes (never elderly-sounding, never overacting). Host (Charon): mature 30–45 confident, composed, warm quiz show host with steady mid-low register and crisp neutral international English diction (never a Japanese accent). Keep every line strictly assigned to its speaker (Sharp on lines 1, 3–8, 11–16; Host on lines 2, 9–10). Pronounce Japanese names clearly and naturally ("Momofuku Ando", "Chicken Ramen", "Ogimi, in Okinawa") and articulate all years and numbers crisply ("nineteen fifty-eight", "nineteen seventy-one", "September twenty twenty-six", "one hundred thousand", "one hundred and seven thousand"). Never speak speaker labels ("Host", "Sharp"), timestamps, headings, Russian translations, or stage directions aloud — speak ONLY the exact 16 English lines verbatim in order.`,
  takes: [
    {
      id: "jp-g4-r4-5-v2-01",
      number: 1,
      label: "Rounds 4–5 · Noodles & Longevity (16 lines · Sharp + Host)",
      scene: "Игра 4 · Раунды 4–5 · Лапша и долгожители (V2 · 2 голоса)",
      roleLabel: "MULTI-SPEAKER · HOST (Charon) + SHARP (Achird)",
      roleKind: "primary",
      multiSpeaker: true,
      exportStem: "Japan_Game4_R4_5_V2_Dialogue",
      takeDirection:
        "Natural two-voice studio run of all 16 lines in strict order (Sharp [1] -> Host [2] -> Sharp [3–8] -> Host [9–10] -> Sharp [11–16]) with clean ~0.55s natural pauses between separate lines for easy V2 timeline alignment. Keep line 8 compact without dragging, and close line 16 warmly and sincerely.",
      dialogueTurns: [
        {
          line: 1,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:00.15–00:03.05",
          text: "All that wrestling made me hungry!",
          translationRu: "После всей этой борьбы я проголодался!",
          direction:
            "Mischievous, playful short quip with a warm smile.",
        },
        {
          line: 2,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:03.64–00:09.15",
          text: "In which year were instant noodles invented in Japan?",
          translationRu:
            "В каком году в Японии изобрели лапшу быстрого приготовления?",
          direction:
            "Clear, articulate, curious quiz question with zero hint toward the answer.",
        },
        {
          line: 3,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:29.88–00:34.80",
          text: "Nineteen fifty-eight! The correct answer is B.",
          translationRu: "1958 год! Правильный ответ — B.",
          direction:
            "Joyful, upbeat reveal with crisp pronunciation of 'Nineteen fifty-eight' and 'B'.",
        },
        {
          line: 4,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:34.80–00:39.20",
          text: "Meet Momofuku Ando, the inventor of instant noodles.",
          translationRu:
            "Знакомьтесь: Момофуку Андо, изобретатель лапши быстрого приготовления.",
          direction:
            "Warm, respectful introduction; pronounce 'Momofuku Ando' smoothly and clearly.",
        },
        {
          line: 5,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:39.20–00:43.20",
          text: "He experimented in a little workshop.",
          translationRu: "Он экспериментировал в небольшой мастерской.",
          direction: "Engaged, enthusiastic storyteller tone.",
        },
        {
          line: 6,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:43.20–00:47.20",
          text: "The result was Chicken Ramen. Just add hot water!",
          translationRu:
            "Результатом стала лапша Chicken Ramen. Просто добавьте горячей воды!",
          direction:
            "Lively, bright, with light delight on 'Just add hot water!'.",
        },
        {
          line: 7,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:47.20–00:51.20",
          text: "And a whole new food industry was born.",
          translationRu: "Так появилась целая новая пищевая индустрия.",
          direction: "Admiring, warmly impressed tone.",
        },
        {
          line: 8,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:51.20–00:58.40",
          text: "In nineteen seventy-one came Cup Noodles. Brilliant! Now, where is my kettle?",
          translationRu:
            "В 1971 году появилась лапша Cup Noodles в стаканчике. Гениально! Так, где мой чайник?",
          direction:
            "Informative first, then playful and comic on 'Brilliant! Now, where is my kettle?'; keep pacing compact without dragging.",
        },
        {
          line: 9,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:59.03–01:01.93",
          text: "Next, a question about long lives.",
          translationRu: "Далее — вопрос о долгой жизни.",
          direction: "Smooth, engaged, warm quiz-show transition.",
        },
        {
          line: 10,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "01:02.52–01:09.80",
          text: "About how many people in Japan were aged one hundred or older in September twenty twenty-six?",
          translationRu:
            "Примерно сколько человек в Японии были в возрасте ста лет и старше в сентябре 2026 года?",
          direction:
            "Steady, friendly, moderate pace with clear phrasing on 'one hundred or older' and 'September twenty twenty-six'.",
        },
        {
          line: 11,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:30.48–01:34.80",
          text: "About one hundred thousand! The answer is C.",
          translationRu: "Около ста тысяч! Правильный ответ — C.",
          direction: "Joyful, lightly amazed reveal.",
        },
        {
          line: 12,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:34.80–01:39.10",
          text: "Over one hundred and seven thousand, in fact!",
          translationRu: "На самом деле — более ста семи тысяч!",
          direction:
            "Admiring, emphasizing the impressive scale of 'Over one hundred and seven thousand'.",
        },
        {
          line: 13,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:39.10–01:43.10",
          text: "This is Ogimi, in Okinawa, famous for longevity.",
          translationRu:
            "Это Огими на Окинаве, известное долголетием своих жителей.",
          direction:
            "Warm, informative tone; pronounce 'Ogimi' and 'Okinawa' clearly.",
        },
        {
          line: 14,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:43.10–01:47.10",
          text: "A beautiful village with remarkable older residents.",
          translationRu:
            "Красивое селение с удивительными пожилыми жителями.",
          direction: "Gentle, sincere, respectful warmth.",
        },
        {
          line: 15,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:47.10–01:51.10",
          text: "Here, a long life is something to celebrate.",
          translationRu: "Здесь долгая жизнь — повод для праздника.",
          direction: "Warm, affectionate smile in the voice.",
        },
        {
          line: 16,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:51.10–01:56.00",
          text: "Just look at those smiles! Wonderful, absolutely wonderful!",
          translationRu:
            "Только взгляните на эти улыбки! Чудесно, просто чудесно!",
          direction:
            "Genuine, joyful admiration with a soft, heartwarming finish.",
        },
      ],
      transcript: `All that wrestling made me hungry!

In which year were instant noodles invented in Japan?

Nineteen fifty-eight! The correct answer is B.

Meet Momofuku Ando, the inventor of instant noodles.

He experimented in a little workshop.

The result was Chicken Ramen. Just add hot water!

And a whole new food industry was born.

In nineteen seventy-one came Cup Noodles. Brilliant! Now, where is my kettle?

Next, a question about long lives.

About how many people in Japan were aged one hundred or older in September twenty twenty-six?

About one hundred thousand! The answer is C.

Over one hundred and seven thousand, in fact!

This is Ogimi, in Okinawa, famous for longevity.

A beautiful village with remarkable older residents.

Here, a long life is something to celebrate.

Just look at those smiles! Wonderful, absolutely wonderful!`,
    },
  ],
};
