import { ProjectScript } from "../types/voiceover";

export const JAPAN_GAME4_R6_7_V2_EN_SCRIPT: ProjectScript = {
  id: "suitcase-japan-game4-r6-7-v2-en",
  title: "Japan — Game 4 · Rounds 6–7 · Cats & Japan’s Islands (Two Voices · V2)",
  subtitle: "English · Native Multi-Speaker Dialogue (16 lines · Host: Charon, Sharp: Achird)",
  language: "en-US",
  wordsPerMinute: 142,
  fileSlug: "Japan_Game4_R6_7_V2_TwoVoices",
  defaultVoice: "Achird",
  secondaryVoiceDefault: "Charon",
  primaryRoleLabel: "Sharp — Professor Sharp (Primary)",
  secondaryRoleLabel: "Host — Quiz Show Host (Secondary)",
  primarySpeakerName: "Sharp",
  secondarySpeakerName: "Host",
  multiSpeakerMode: true,
  setupInstructions:
    "Нативный двухголосый режим (Multi-Speaker TTS на gemini-3.8-flash-tts): Host — Charon, Sharp — Achird. Один чистый студийный WAV (PCM 16-bit, 24 kHz, моно) с короткими естественными паузами (~0.5–0.6 с) между 16 английскими репликами, без музыки, эффектов и 20-секундных игровых пауз. Живой отчётливый темп с акцентом на числах. Роли, перевод, ремарки и тайм-коды не озвучиваются.",
  editingNotes:
    "Монтажные ориентиры V2 (не длительность тишины): Переход и Раунд 6 Вопрос (Host 00:00.15–00:09.15, 2 реплики), Раунд 6 Объяснение — кошки Тасиродзимы (Sharp 00:29.88–01:03.35, 7 реплик), Переход и Раунд 7 Вопрос (Host 01:03.83–01:12.82, 2 реплики), Раунд 7 Объяснение — 14 125 островов Японии (Sharp 01:33.56–02:02.55, 5 реплик).",
  globalDirections: `Clean, dry studio multi-speaker English dialogue (en-US) between two distinct adult male voices with lively, crisp, natural conversational pacing and short natural ~0.55-second clean pauses between lines (no long gameplay silences, no music, no sound effects, no reverb, zero ad-libbing or extra words). Host (Charon): mature 30–45 confident, composed, warm quiz show host with steady mid-low register and crisp neutral international English diction (never a Japanese accent). Sharp (Achird): warm, mischievous, slightly melodic, expressive 40+ Professor Sharp consistent with all previous Japan rounds (never elderly-sounding, never overacting). Deliver all numbers and proper nouns with lively, crisp clarity, and speak strictly verbatim with no improvisation.`,
  takes: [
    {
      id: "jp-g4-r6-7-v2-01",
      number: 1,
      label: "Rounds 6–7 · Cats & Islands (16 lines · Host + Sharp)",
      scene: "Игра 4 · Раунды 6–7 · Кошки и острова Японии (V2 · 2 голоса)",
      roleLabel: "MULTI-SPEAKER · HOST (Charon) + SHARP (Achird)",
      roleKind: "primary",
      multiSpeaker: true,
      exportStem: "Japan_Game4_R6_7_V2_Dialogue",
      takeDirection:
        "Natural two-voice studio run of all 16 lines in strict order (Host [1–2] -> Sharp [3–9] -> Host [10–11] -> Sharp [12–16]) with short natural ~0.55s pauses between separate lines for V2 timeline editing. Keep Round 7 numbers lively and crisp, keep line 15 compact, and end line 16 with rising pre-finale enthusiasm.",
      dialogueTurns: [
        {
          line: 1,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:00.15–00:03.05",
          text: "Japan has another surprise for us.",
          translationRu: "Япония приготовила нам ещё один сюрприз.",
          direction:
            "Smooth, intrigued, warm quiz-show transition without giving away the answer.",
        },
        {
          line: 2,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:03.64–00:09.15",
          text: "Which animals outnumber people on some Japanese islands?",
          translationRu:
            "Каких животных на некоторых японских островах больше, чем людей?",
          direction:
            "Clear, articulate question with light playful intrigue and zero hint.",
        },
        {
          line: 3,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:29.88–00:33.00",
          text: "Cats! The correct answer is C.",
          translationRu: "Кошки! Правильный ответ — C.",
          direction: "Joyful reveal with a mischievous, playful sparkle.",
        },
        {
          line: 4,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:33.00–00:37.00",
          text: "Welcome to Tashirojima, a little island in Japan.",
          translationRu:
            "Добро пожаловать на Тасиродзиму, небольшой остров в Японии.",
          direction:
            "Warm, enthusiastic welcome; pronounce 'Tashirojima' smoothly and clearly.",
        },
        {
          line: 5,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:37.00–00:44.20",
          text: "In November twenty twenty-one, it had fifty-five residents and more than a hundred cats.",
          translationRu:
            "В ноябре 2021 года здесь насчитывалось 55 жителей и более ста кошек.",
          direction:
            "Informative, lively tempo with crisp, clear articulation on 'November twenty twenty-one', 'fifty-five', and 'more than a hundred'.",
        },
        {
          line: 6,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:44.20–00:49.20",
          text: "Look at them! They seem quite at home by the sea.",
          translationRu:
            "Посмотрите на них! Кажется, у моря они чувствуют себя как дома.",
          direction:
            "Smiling, fond admiration as if watching the cats lounging by the sea.",
        },
        {
          line: 7,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:49.20–00:53.20",
          text: "And there is even a shrine dedicated to cats!",
          translationRu: "И здесь даже есть святилище, посвящённое кошкам!",
          direction: "Delighted surprise and playful wonder.",
        },
        {
          line: 8,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:53.20–00:59.20",
          text: "A whole island of whiskers and curious little faces.",
          translationRu: "Целый остров усов и любопытных мордочек.",
          direction: "Warm, gentle humor and affection.",
        },
        {
          line: 9,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:59.20–01:03.35",
          text: "Now that is my kind of island!",
          translationRu: "Вот это остров по мне!",
          direction: "Mischievous, brief warm smile in the voice.",
        },
        {
          line: 10,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "01:03.83–01:06.73",
          text: "And now, our final question!",
          translationRu: "А теперь — наш последний вопрос!",
          direction:
            "Ceremonial, poised, with crisp quiz-show intrigue building to the final round.",
        },
        {
          line: 11,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "01:07.32–01:12.82",
          text: "How many islands does Japan have in total?",
          translationRu: "Сколько всего островов в Японии?",
          direction:
            "Clear, confident, poised question without hinting at the answer.",
        },
        {
          line: 12,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:33.56–01:39.00",
          text: "Fourteen thousand one hundred and twenty-five! The correct answer is D.",
          translationRu:
            "Четырнадцать тысяч сто двадцать пять! Правильный ответ — D.",
          direction:
            "Admiring, lively tempo with crisp, punchy emphasis on 'Fourteen thousand one hundred and twenty-five' and 'D'.",
        },
        {
          line: 13,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:39.00–01:45.50",
          text: "For many years, the official count was six thousand eight hundred and fifty-two.",
          translationRu:
            "Много лет официальный подсчёт составлял шесть тысяч восемьсот пятьдесят два острова.",
          direction:
            "Informative, lively and clear, highlighting 'six thousand eight hundred and fifty-two'.",
        },
        {
          line: 14,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:45.50–01:51.00",
          text: "In twenty twenty-three, a new count revealed thousands more.",
          translationRu:
            "В 2023 году новый подсчёт выявил ещё тысячи островов.",
          direction:
            "Lightly amazed, brisk clarity on 'twenty twenty-three' and 'thousands more'.",
        },
        {
          line: 15,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:51.00–01:57.00",
          text: "The islands did not suddenly appear. Better digital maps helped count them more accurately.",
          translationRu:
            "Острова не возникли внезапно. Более совершенные цифровые карты помогли подсчитать их точнее.",
          direction:
            "Clear, engaged, compact pacing without dragging.",
        },
        {
          line: 16,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:57.00–02:02.55",
          text: "What an extraordinary country! So much more to explore!",
          translationRu:
            "Какая удивительная страна! Столько ещё предстоит исследовать!",
          direction:
            "Rapturous, rising enthusiasm leading joyfully into the finale.",
        },
      ],
      transcript: `Japan has another surprise for us.

Which animals outnumber people on some Japanese islands?

Cats! The correct answer is C.

Welcome to Tashirojima, a little island in Japan.

In November twenty twenty-one, it had fifty-five residents and more than a hundred cats.

Look at them! They seem quite at home by the sea.

And there is even a shrine dedicated to cats!

A whole island of whiskers and curious little faces.

Now that is my kind of island!

And now, our final question!

How many islands does Japan have in total?

Fourteen thousand one hundred and twenty-five! The correct answer is D.

For many years, the official count was six thousand eight hundred and fifty-two.

In twenty twenty-three, a new count revealed thousands more.

The islands did not suddenly appear. Better digital maps helped count them more accurately.

What an extraordinary country! So much more to explore!`,
    },
  ],
};
