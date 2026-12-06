import { ProjectScript } from "../types/voiceover";

export const JAPAN_GAME4_R2_3_V2_EN_SCRIPT: ProjectScript = {
  id: "suitcase-japan-game4-r2-3-v2-en",
  title: "Japan — Game 4 · Rounds 2–3 · Yamaha & Sumo (Two Voices · V2)",
  subtitle: "English · Native Multi-Speaker Dialogue (11 lines · Host: Charon, Sharp: Achird)",
  language: "en-US",
  wordsPerMinute: 140,
  fileSlug: "Japan_Game4_R2_3_V2_TwoVoices",
  defaultVoice: "Achird",
  secondaryVoiceDefault: "Charon",
  primaryRoleLabel: "Sharp — Professor Sharp (Primary)",
  secondaryRoleLabel: "Host — Quiz Show Host (Secondary)",
  primarySpeakerName: "Sharp",
  secondarySpeakerName: "Host",
  multiSpeakerMode: true,
  setupInstructions:
    "Нативный двухголосый режим (Multi-Speaker TTS на gemini-3.8-flash-tts): Host — Charon, Sharp — Achird. Один чистый студийный WAV (PCM 16-bit, 24 kHz, моно) без музыки, эффектов и 20-секундных игровых пауз; короткие естественные паузы между 11 английскими репликами. Роли, перевод, ремарки и тайм-коды не озвучиваются.",
  editingNotes:
    "Ориентиры монтажа V2 (таймкоды сцен, не длительность тишины): Раунд 2 Вопрос (Host 00:00.44–00:06.00), Раунд 2 Объяснение — Ямаха (Sharp 00:26.68–00:41.00, 3 реплики), Переход + Раунд 3 Вопрос (Host 00:43.14–00:50.68, 2 реплики), Раунд 3 Объяснение — сумо (Sharp 01:11.36–01:40.10, 5 реплик).",
  globalDirections: `Clean, dry studio multi-speaker English dialogue (en-US) between two distinct adult male voices with natural conversational pacing and brief ~0.55-second clean pauses between lines (no 20-second gameplay silences, no music, no sound effects, no reverb). Host (Charon): mature 30–45 confident, composed, warm quiz show host with clear, steady mid-low register and crisp neutral international English diction (never a Japanese accent). Sharp (Achird): warm, mischievous, slightly melodic, expressive 40+ Professor Sharp from the previous Japan episodes (never elderly-sounding, never overacting). Keep every line strictly assigned to its speaker (Host on lines 1, 5, 6; Sharp on lines 2, 3, 4, 7, 8, 9, 10, 11). Pronounce "YA-one" clearly as "Y-A-one", years "eighteen eighty-seven" and "nineteen fifty-five" distinctly, and "Yamaha" and "sumo" clearly. Never speak speaker labels ("Host", "Sharp"), timestamps, section headings, Russian translations, or stage directions aloud — speak ONLY the exact 11 English lines verbatim in order.`,
  takes: [
    {
      id: "jp-g4-r2-3-v2-01",
      number: 1,
      label: "Rounds 2–3 · Yamaha & Sumo (11 lines · Host + Sharp)",
      scene: "Игра 4 · Раунды 2–3 · Ямаха и сумо (V2 · 2 голоса)",
      roleLabel: "MULTI-SPEAKER · HOST (Charon) + SHARP (Achird)",
      roleKind: "primary",
      multiSpeaker: true,
      exportStem: "Japan_Game4_R2_3_V2_Dialogue",
      takeDirection:
        "Natural two-voice studio run of all 11 lines in strict order (Host -> Sharp x3 -> Host x2 -> Sharp x5) with clean ~0.55s natural pauses between each line so the editor can easily split and align each cue onto the V2 timeline. Follow every acting note cleanly and keep line 4 compact without dragging.",
      dialogueTurns: [
        {
          line: 1,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:00.44–00:06.00",
          text: "Which of these companies originally manufactured musical instruments?",
          translationRu:
            "Какая из этих компаний первоначально производила музыкальные инструменты?",
          direction:
            "Clear, articulate quiz question with a light warm smile in the voice and zero hint toward any answer.",
        },
        {
          line: 2,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:26.68–00:31.50",
          text: "Yamaha! Those three tuning forks tell a musical story.",
          translationRu:
            "Ямаха! Эти три камертона рассказывают музыкальную историю.",
          direction:
            "Joyful reveal with light delighted wonder and Professor Sharp's warm, expressive charm.",
        },
        {
          line: 3,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:31.50–00:36.00",
          text: "Its first reed organ was built in eighteen eighty-seven.",
          translationRu:
            "Её первый язычковый орган был изготовлен в 1887 году.",
          direction:
            "Engaged, enthusiastic storytelling; pronounce 'eighteen eighty-seven' crisp and clearly.",
        },
        {
          line: 4,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:36.00–00:41.00",
          text: "Then came the YA-one motorcycle in nineteen fifty-five. Quite a change of tune!",
          translationRu:
            "Затем, в 1955 году, появился мотоцикл YA-1. Вот это смена мелодии!",
          direction:
            "Playful and mischievous with a warm smile on 'Quite a change of tune!'; keep pacing compact and brisk without dragging.",
        },
        {
          line: 5,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:43.14–00:44.95",
          text: "From music to sports!",
          translationRu: "От музыки — к спорту!",
          direction:
            "Lively, crisp, compact quiz-show bridge transitioning into the next round.",
        },
        {
          line: 6,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:45.12–00:50.68",
          text: "Which of these sports is considered Japan’s national sport?",
          translationRu:
            "Какой из этих видов спорта считается национальным видом спорта Японии?",
          direction:
            "Composed, poised, crisp questioning intonation with zero hint.",
        },
        {
          line: 7,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:11.36–01:16.00",
          text: "Wrestling! More precisely, sumo, Japan’s traditional national sport.",
          translationRu:
            "Борьба! Точнее, сумо — традиционный национальный вид спорта Японии.",
          direction:
            "Enthusiastic reveal, highlighting the word 'sumo' clearly and warmly.",
        },
        {
          line: 8,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:16.00–01:21.50",
          text: "Just look at this old photograph. Sumo has a long history.",
          translationRu:
            "Только взгляните на эту старинную фотографию. У сумо долгая история.",
          direction:
            "Intrigued, slightly softer and more reflective as if admiring an archival photo.",
        },
        {
          line: 9,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:21.50–01:27.50",
          text: "The wrestlers enter the ring in a ceremony. And look at that flying salt!",
          translationRu:
            "Борцы торжественно выходят на ринг. А посмотрите, как летит соль!",
          direction:
            "Solemn and respectful on the ceremony first, then brightening with mischievous surprise on 'And look at that flying salt!'.",
        },
        {
          line: 10,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:27.50–01:33.50",
          text: "Two powerful wrestlers face each other. Who will stay inside the ring?",
          translationRu:
            "Два могучих борца стоят друг напротив друга. Кто останется в круге?",
          direction:
            "Lively, energetic, with playful sporting suspense on the question.",
        },
        {
          line: 11,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "01:33.50–01:40.10",
          text: "What an arena! Now that’s a sporting spectacle!",
          translationRu: "Какая арена! Вот это спортивное зрелище!",
          direction:
            "Full of admiration and warm, upbeat satisfaction to close the segment.",
        },
      ],
      transcript: `Which of these companies originally manufactured musical instruments?

Yamaha! Those three tuning forks tell a musical story.

Its first reed organ was built in eighteen eighty-seven.

Then came the YA-one motorcycle in nineteen fifty-five. Quite a change of tune!

From music to sports!

Which of these sports is considered Japan’s national sport?

Wrestling! More precisely, sumo, Japan’s traditional national sport.

Just look at this old photograph. Sumo has a long history.

The wrestlers enter the ring in a ceremony. And look at that flying salt!

Two powerful wrestlers face each other. Who will stay inside the ring?

What an arena! Now that’s a sporting spectacle!`,
    },
  ],
};
