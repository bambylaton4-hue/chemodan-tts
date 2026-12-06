import { ProjectScript } from "../types/voiceover";

export const KINDERDIJK_GAME2_EN_SCRIPT: ProjectScript = {
  id: "suitcase-game2-kinderdijk-en",
  title: "Suitcase — Game 2 · Animal Album (Kinderdijk)",
  subtitle: "English · 8 Editing Blocks (34 timed lines) · Sharp (Achird)",
  language: "en-US",
  wordsPerMinute: 145,
  fileSlug: "Kinderdijk_Game2_Sharp_EN",
  defaultVoice: "Achird",
  primaryRoleLabel: "Sharp (Achird)",
  setupInstructions:
    "Character: Sharp, voice: Achird (warm, mature male voice with light theatricality). All 34 English lines from the Kinderdijk Animal Album SSML script are stripped of XML tags/comments and organized into 8 clean editing blocks, with the tight 0.09s butterfly cue ('Lovely butterfly.' / 'Still the wrong seat.') split into two isolated short WAV files for exact timeline placement before 04:22.21.",
  editingNotes:
    "Timeline placement: Block 01 Intro (00:00.35–00:26.70), Block 02 Pages 1–2 (00:37.20–01:44.42), Block 03 Pages 3–4 (01:55.20–03:01.93), Block 04 Page 5 (03:13.20–03:42.42), Block 05 Page 6 (03:52.20–04:14.05), Block 06 Butterfly 1 (04:19.49–04:20.90), Block 07 Butterfly 2 (04:20.99–04:22.05), Block 08 Outro (04:26.40–04:36.20).",
  globalDirections: `Perform in natural American English (en-US) as Sharp using voice Achird — a warm, mature, charming male voice with light theatricality, dry wit, and an audible smile. Maintain consistent timbre, close studio mic presence, and clean dry recording across all 8 blocks. Leave clean, clear breath pauses between separate cue lines so the editor can easily slice each question and answer onto the video timeline. Follow every acting direction (smug, softer second clause, deadpan, brisk/lively, kindly warm). Speak ONLY the exact English lines below verbatim — never read timecodes, XML tags, Russian notes, or directions aloud.`,
  takes: [
    {
      id: "nl-g2-en-01",
      number: 1,
      label: "Block 01 · 00:00.35–00:26.70 · Parade Intro & Kinderdijk",
      scene: "Intro & Rules (5 lines · 00:00.35–00:26.70)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G2_EN_01_Intro_00m00s",
      takeDirection:
        "1) 'I had the finest boat in the parade. Look at that wave.' — smugly, with a smile, unhurried, ~350ms pause between sentences. 2) 'The others sailed off. I forgot to untie my boat.' — ~450ms pause between sentences, deliver the second sentence noticeably softer and slightly lower. 3) 'They promoted the duck.' — completely deadpan, unbothered, pause after. 4) 'Next stop, Kinderdijk. Look at each page, then try two questions from memory.' — lively, crisp, upbeat (~300ms pause after Kinderdijk). 5) 'Meet the animals. Remember their places.' — with a smile, ~250ms pause, last sentence slightly quieter.",
      transcript: `I had the finest boat in the parade. Look at that wave.

The others sailed off. I forgot to untie my boat.

They promoted the duck.

Next stop, Kinderdijk. Look at each page, then try two questions from memory.

Meet the animals. Remember their places.`,
    },
    {
      id: "nl-g2-en-02",
      number: 2,
      label: "Block 02 · 00:37.20–01:44.42 · Pages 1–2 Q&A & Page 3 Intro",
      scene: "Pages 1–2 (9 lines · 00:37.20–01:44.42)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G2_EN_02_Pages1_2_00m37s",
      takeDirection:
        "Leave a clean pause after every separate line for video editing. Questions ('Who was second?', 'Who was last?', 'Who was at the top right?', 'Who was below the turtle?') — ask clearly with bright upward curiosity. Answers ('The fox was second. The dog was last.' and 'The crocodile was top right. The donkey was below the turtle.') — warmly/kindly with a ~400ms pause between the two answers. 'This time, watch the corners.' and 'Some cards repeat. Watch closely.' — with a smile, soften the second part. 'The donkey knew all along.' — dryly and with a knowing smile.",
      transcript: `Who was second?

Who was last?

The fox was second. The dog was last.

This time, watch the corners.

Who was at the top right?

Who was below the turtle?

The crocodile was top right. The donkey was below the turtle.

The donkey knew all along.

Some cards repeat. Watch closely.`,
    },
    {
      id: "nl-g2-en-03",
      number: 3,
      label: "Block 03 · 01:55.20–03:01.93 · Pages 3–4 Q&A & Page 5 Intro",
      scene: "Pages 3–4 (9 lines · 01:55.20–03:01.93)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G2_EN_03_Pages3_4_01m55s",
      takeDirection:
        "Leave a clean pause after every separate line for video editing. Questions ('How many penguins?', 'Who was in the top middle?', 'Who is missing?', 'Who was just left of that card?') — clear and crisp with bright upward inflection. Answers ('Three penguins. The buffalo was in the top middle.' and 'The fox is missing. The panda was just to its left.') — warmly/kindly with a ~400ms pause between answers. 'One of these cards will go missing.' and 'One card will show a new face.' — with a smile, soften the second half. 'The fox is good at this.' — dryly and with an amused smile.",
      transcript: `How many penguins?

Who was in the top middle?

Three penguins. The buffalo was in the top middle.

One of these cards will go missing.

Who is missing?

Who was just left of that card?

The fox is missing. The panda was just to its left.

The fox is good at this.

One card will show a new face.`,
    },
    {
      id: "nl-g2-en-04",
      number: 4,
      label: "Block 04 · 03:13.20–03:42.42 · Page 5 Q&A & Page 6 Intro",
      scene: "Page 5 (4 lines · 03:13.20–03:42.42)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G2_EN_04_Page5_03m13s",
      takeDirection:
        "Leave a clean pause after each line. 1) 'Who was there before the penguin?' — ask clearly. 2) 'Who was directly above that spot?' — ask clearly. 3) 'The dog was there before. The flamingo was directly above it.' — warmly/kindly with ~400ms pause between sentences. 4) 'Two cards will swap. Keep your eyes on the whole page.' — with a smile, ~250ms pause, second sentence slightly quieter.",
      transcript: `Who was there before the penguin?

Who was directly above that spot?

The dog was there before. The flamingo was directly above it.

Two cards will swap. Keep your eyes on the whole page.`,
    },
    {
      id: "nl-g2-en-05",
      number: 5,
      label: "Block 05 · 03:52.20–04:14.05 · Page 6 Q&A (Swap)",
      scene: "Page 6 (3 lines · 03:52.20–04:14.05)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G2_EN_05_Page6_03m52s",
      takeDirection:
        "Leave a clean pause after each line. 1) 'Which pair swapped places?' — ask clearly. 2) 'Where was the penguin at first?' — ask clearly. 3) 'The penguin and the turtle swapped. The penguin started at the bottom left.' — warmly/kindly with ~400ms pause between sentences.",
      transcript: `Which pair swapped places?

Where was the penguin at first?

The penguin and the turtle swapped. The penguin started at the bottom left.`,
    },
    {
      id: "nl-g2-en-06",
      number: 6,
      label: "Block 06 · 04:19.49–04:20.90 · Butterfly Cue 1 (isolated)",
      scene: "Butterfly Cue 1 (04:19.49–04:20.90)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G2_EN_06_Butterfly1_04m19s",
      takeDirection:
        "Short, crisp isolated take (~1.2–1.4s): genuine curiosity and gentle delight, slightly raised pitch.",
      transcript: `Lovely butterfly.`,
    },
    {
      id: "nl-g2-en-07",
      number: 7,
      label: "Block 07 · 04:20.99–04:22.05 · Butterfly Cue 2 (isolated)",
      scene: "Butterfly Cue 2 (04:20.99–04:22.05 · before 04:22.21 takeoff)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G2_EN_07_Butterfly2_04m20s",
      takeDirection:
        "Short, crisp isolated take (~1.0s): completely deadpan, dry, and serious, slightly lower pitch, no long trailing drawl so it lands cleanly before 04:22.21.",
      transcript: `Still the wrong seat.`,
    },
    {
      id: "nl-g2-en-08",
      number: 8,
      label: "Block 08 · 04:26.40–04:36.20 · Outro (Boat & Brains)",
      scene: "Outro (2 lines · 04:26.40–04:36.20)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G2_EN_08_Outro_04m26s",
      takeDirection:
        "1) 'Good work, navigator. That road is still in our way. Let's go and take a look.' — lively, clear, upbeat with crisp ~250ms pauses between sentences. 2) Brief pause -> 'I'll bring the boat. You bring the brains.' — friendly, warm, with an amused smile and a ~300ms pause between the two sentences.",
      transcript: `Good work, navigator. That road is still in our way. Let's go and take a look.

I'll bring the boat. You bring the brains.`,
    },
  ],
};
