import { ProjectScript } from "../types/voiceover";

export const CAPTAIN_DUCK_SUBSCRIBE_SCRIPT: ProjectScript = {
  id: "suitcase-captain-duck-subscribe-en",
  title: "Professor Sharp & Captain Duck — Subscribe Outro (2 Voices)",
  subtitle: "English · Native Multi-Speaker Promo (5 lines · 12–15 s · Sharp: Achird, Captain Duck: Puck)",
  language: "en-US",
  wordsPerMinute: 155,
  fileSlug: "Sharp_CaptainDuck_Subscribe",
  defaultVoice: "Achird",
  secondaryVoiceDefault: "Puck",
  primaryRoleLabel: "Professor Sharp — Achird (Primary)",
  secondaryRoleLabel: "Captain Duck — Puck + Cartoon Duck Direction (Secondary)",
  primarySpeakerName: "Professor",
  secondarySpeakerName: "Captain Duck",
  multiSpeakerMode: true,
  setupInstructions:
    "Нативный двухголосый режим (Multi-Speaker TTS на gemini-3.8-flash-tts): Professor Sharp — голос Achird (тёплый, театральный, харизматичный), Captain Duck — Puck со стилевым дизайном забавного хрипловато-крякающего мультяшного селезня в духе Дональда Дака, но со своим характером и чёткой разборчивой речью. Ориентир длительности: 12–15 с, живые быстрые реакции без роботизированных пауз и без фоновой музыки.",
  editingNotes:
    "Чистый диалог двух друзей-персонажей (~12–15 с) для концовки видео / призыва к подписке. Фоновая музыка и звуковые эффекты отсутствуют, добавляются на монтаже.",
  globalDirections: `Clean, dry studio multi-speaker English dialogue (en-US) between two distinct cartoon-show friends with brisk, lively comic timing, quick natural reactions, and NO robotic pauses (target ~12–15 seconds total, zero background music, zero extra narration, zero sound effects). Professor (Achird): warm, expressive, theatrical, playful, naturally charismatic Professor Sharp. Captain Duck (Puck): funny, raspy, slightly squawky cartoon duck voice with the energetic comic spirit of Donald Duck yet clearly understandable and full of mischievous personality. Never speak speaker names or stage directions aloud — speak ONLY the exact 5 dialogue lines.`,
  takes: [
    {
      id: "duck-subscribe-01",
      number: 1,
      label: "Captain Duck & Sharp · Subscribe Dialogue (5 lines · 12–15 s)",
      scene: "Outro Promo · Professor Sharp & Captain Duck",
      roleLabel: "MULTI-SPEAKER · PROFESSOR (Achird) + CAPTAIN DUCK (Puck)",
      roleKind: "primary",
      multiSpeaker: true,
      exportStem: "Sharp_CaptainDuck_Subscribe",
      takeDirection:
        "Fast, natural, playful comic repartee in ~12–15 seconds total with snappy reactions and crisp emotion shifts across all 5 turns.",
      dialogueTurns: [
        {
          line: 1,
          speaker: "Captain Duck",
          roleKind: "secondary",
          timecode: "00:00–00:02",
          text: "Why so sad, Professor?",
          translationRu: "Чего такой грустный, профессор?",
          direction:
            "Funny, raspy, slightly squawky cartoon duck voice with energetic Donald-Duck comic spirit, curious and genuinely concerned, crisp and easy to understand.",
        },
        {
          line: 2,
          speaker: "Professor",
          roleKind: "primary",
          timecode: "00:02–00:05.5",
          text: "People watch our show... but forget to subscribe.",
          translationRu: "Люди смотрят наше шоу... но забывают подписаться.",
          direction:
            "Warm theatrical Achird voice, playfully sad with a soft, expressive little sigh right before 'but forget to subscribe'.",
        },
        {
          line: 3,
          speaker: "Captain Duck",
          roleKind: "secondary",
          timecode: "00:05.5–00:07.5",
          text: "You there! Yes, YOU!",
          translationRu: "Эй, ты! Да, именно ТЫ!",
          direction:
            "Raspy, squawky cartoon duck voice suddenly snapping toward the viewer, playfully accusing and indignant with snappy comic energy.",
        },
        {
          line: 4,
          speaker: "Professor",
          roleKind: "primary",
          timecode: "00:07.5–00:12.5",
          text: "Easy, Captain! Subscribe if you like us. It's free, and you can unsubscribe anytime!",
          translationRu:
            "Полегче, капитан! Подписывайтесь, если мы вам нравимся. Это бесплатно, и отписаться можно в любой момент!",
          direction:
            "Amused, warmly chuckling, gently calming the duck with charismatic, reassuring charm and brisk natural flow.",
        },
        {
          line: 5,
          speaker: "Captain Duck",
          roleKind: "secondary",
          timecode: "00:12.5–00:14",
          text: "Quack-quack!",
          translationRu: "Кря-кря!",
          direction:
            "Delighted, cheerful, funny raspy squawky cartoon duck 'Quack-quack!' ending on a bright comic beat.",
        },
      ],
      transcript: `Why so sad, Professor?

People watch our show... but forget to subscribe.

You there! Yes, YOU!

Easy, Captain! Subscribe if you like us. It's free, and you can unsubscribe anytime!

Quack-quack!`,
    },
  ],
};
