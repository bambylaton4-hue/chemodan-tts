import { ProjectScript } from "../types/voiceover";

export const JAPAN_GAME4_R1_V3_EN_SCRIPT: ProjectScript = {
  id: "suitcase-japan-game4-r1-v3-en",
  title: "Japan — Game 4 · Intro & Question 1 (Two Voices · V3)",
  subtitle: "English · Native Multi-Speaker Dialogue (4 lines · Host: Charon, Sharp: Achird)",
  language: "en-US",
  wordsPerMinute: 145,
  fileSlug: "Japan_Game4_R1_V3_TwoVoices",
  defaultVoice: "Achird",
  secondaryVoiceDefault: "Charon",
  primaryRoleLabel: "Sharp — Professor Sharp (Primary)",
  secondaryRoleLabel: "Host — Quiz Show Host (Secondary)",
  primarySpeakerName: "Sharp",
  secondarySpeakerName: "Host",
  multiSpeakerMode: true,
  setupInstructions:
    "Нативный двухголосый диалог (Multi-Speaker TTS на gemini-3.8-flash-tts) в одном непрерывном WAV-файле. Sharp закреплён за голосом Achird (привычный тёплый, слегка театральный профессор 40+), Host — за голосом Charon (собранный, доброжелательный, уверенный телеведущий со средне-низким регистром и нейтральным международным английским). Порядок реплик: Host → Sharp → Host → Host.",
  editingNotes:
    "Ориентиры видеомонтажа V3 (без искусственной тишины, естественные паузы ~0.3–0.5 с между репликами): 1) Host 00:00.40–00:06.59, 2) Sharp 00:07.04–00:12.13, 3) Host 00:12.60–00:18.33, 4) Host 00:19.24–00:24.52. После 4-й реплики запись останавливается; 20-секундный таймер и ответ уже в монтаже.",
  globalDirections: `Clean, dry studio multi-speaker English dialogue (en-US) between two distinct adult male voices with natural conversational pacing and brief ~0.35-second pauses between lines (no long gameplay silences, no music, no sound effects, no reverb). Host (Charon): mature 30–45 professional international quiz show host, confident, warm, composed, steady mid-low register, crisp neutral English diction (never a Japanese accent, never overly commercial or dry). Sharp (Achird): warm, mature 40+ eccentric charming professor with light theatrical expressiveness and playful delight (never elderly-sounding, never overacting). Never speak speaker labels ("Host", "Sharp"), timestamps, translations, or stage directions aloud — speak ONLY the exact 4 English lines verbatim.`,
  takes: [
    {
      id: "jp-g4-r1-v3-01",
      number: 1,
      label: "Round 1 Dialogue · Host → Sharp → Host → Host (4 lines)",
      scene: "Вступление и вопрос 1 · Sharp Eye & Memory Lab (V3)",
      roleLabel: "MULTI-SPEAKER · HOST (Charon) + SHARP (Achird)",
      roleKind: "primary",
      multiSpeaker: true,
      exportStem: "Japan_Game4_R1_V3_Dialogue",
      takeDirection:
        "Natural quiz show dialogue in strict sequence Host -> Sharp -> Host -> Host with brief ~0.35–0.45s pauses between turns. Keep each speaker locked to their assigned voice throughout.",
      dialogueTurns: [
        {
          line: 1,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:00.40–00:06.59",
          text: "Welcome, Professor Sharp! Here in beautiful Japan, we have one last challenge for you. Ready?",
          translationRu:
            "Добро пожаловать, профессор Шарп! Здесь, в прекрасной Японии, у нас для вас последнее испытание. Готовы?",
          direction:
            "Warm, hospitable quiz-show welcome with a gentle smile in the voice; composed, clear, confident mid-low TV host tone.",
        },
        {
          line: 2,
          speaker: "Sharp",
          roleKind: "primary",
          timecode: "00:07.04–00:12.13",
          text: "A quiz show? Oh, absolutely! Let’s see how much we know about Japan!",
          translationRu:
            "Викторина? О, конечно! Посмотрим, как много мы знаем о Японии!",
          direction:
            "Delighted, mischievous, warmly theatrical Professor Sharp reacting with light comic surprise and genuine enthusiasm without overacting.",
        },
        {
          line: 3,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:12.60–00:18.33",
          text: "Seven questions. Four choices each. Twenty seconds to decide. Let’s begin!",
          translationRu:
            "Семь вопросов. Четыре варианта в каждом. Двадцать секунд на решение. Начинаем!",
          direction:
            "Clear, crisp, energetic rule delivery with steady rhythm and confident upbeat kickoff on 'Let's begin!'.",
        },
        {
          line: 4,
          speaker: "Host",
          roleKind: "secondary",
          timecode: "00:19.24–00:24.52",
          text: "As you know, Japan is an island nation. Which list shows its four main islands?",
          translationRu:
            "Как вы знаете, Япония — островное государство. В каком списке перечислены её четыре основных острова?",
          direction:
            "Articulate, composed, friendly quiz question with neutral international English pronunciation and zero hint toward any answer.",
        },
      ],
      transcript: `Welcome, Professor Sharp! Here in beautiful Japan, we have one last challenge for you. Ready?

A quiz show? Oh, absolutely! Let’s see how much we know about Japan!

Seven questions. Four choices each. Twenty seconds to decide. Let’s begin!

As you know, Japan is an island nation. Which list shows its four main islands?`,
    },
  ],
};
