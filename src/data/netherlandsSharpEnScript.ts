import { ProjectScript } from "../types/voiceover";

export const NETHERLANDS_SHARP_EN_SCRIPT: ProjectScript = {
  id: "netherlands-part1-sharp-en",
  title: "Suitcase — Netherlands · Part 1 (Find 3 Differences)",
  subtitle: "English · 7 Editing Blocks (22 timed lines) · Sharp (Achird)",
  language: "en-US",
  wordsPerMinute: 145,
  fileSlug: "Netherlands_Part1_Sharp_EN",
  defaultVoice: "Achird",
  primaryRoleLabel: "Sharp (Achird)",
  setupInstructions:
    "Character: Sharp, voice: Achird (warm, mature male voice with light theatricality). All 22 English lines from the SSML script are stripped of XML tags/comments and grouped into 7 editing blocks matching the video timecodes (standalone gameplay hint lines are isolated as separate WAVs for exact timeline placement).",
  editingNotes:
    "Video timeline placement: Block 01 (00:00.88–00:18.20), Block 02 (00:26.80–00:28.60), Block 03 (00:37.29–00:48.30), Block 04 (00:57.20–00:59.15), Block 05 (01:09.69–01:20.68), Block 06 (01:31.00–01:33.20), Block 07 (01:46.09–02:01.76).",
  globalDirections: `Perform in natural American English (en-US) as Sharp using voice Achird — a warm, mature, charming male voice with light theatricality and an audible smile. Maintain a consistent timbre, close studio mic presence, and clean dry audio across all 7 blocks. Follow the pacing, pauses, emphasis, soft under-the-breath delivery, and pitch shifts noted in the take directions. Speak ONLY the exact English lines below verbatim — never read timecodes, XML tags, Russian notes, or stage directions aloud.`,
  takes: [
    {
      id: "nl-sharp-en-01",
      number: 1,
      label: "Block 01 · 00:00.88–00:18.20 · Intro & Game Start",
      scene: "Intro (6 lines · 00:00.88–00:18.20)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P1_EN_01_Intro_00m00s",
      takeDirection:
        "1) 'Welcome to the Netherlands, navigator!' — warmly, with a smile, medium volume, slight upward lift. 2) 'Our boat's route goes right through a road.' — interested, strongly emphasize the word 'road'. 3) Brief 250ms pause -> 'How does that work?' — genuinely puzzled, slightly higher pitch. 4) 'Two identical postcards.' — self-assured, steady pace. 5) 300ms pause -> 'I checked.' — very seriously, slightly slower and lower in pitch. 6) Brief pause -> 'Can you find three differences?' — clear, brisk, and eager/exciting.",
      transcript: `Welcome to the Netherlands, navigator!

Our boat's route goes right through a road.

How does that work?

Two identical postcards.

I checked.

Can you find three differences?`,
    },
    {
      id: "nl-sharp-en-02",
      number: 2,
      label: "Block 02 · 00:26.80–00:28.60 · Hint 1 (under breath)",
      scene: "Gameplay Insert 1 (00:26.80–00:28.60)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P1_EN_02_Hint1_00m26s",
      takeDirection:
        "Under breath, soft volume, playful and conspiratorial, unhurried pace.",
      transcript: `I saw that, too.`,
    },
    {
      id: "nl-sharp-en-03",
      number: 3,
      label: "Block 03 · 00:37.29–00:48.30 · Answers 1 & Bike",
      scene: "Postcard 1 Reveal (4 lines · 00:37.29–00:48.30)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P1_EN_03_Answers1_00m37s",
      takeDirection:
        "1) 'A window here. A shutter there.' — clear ~450ms pause between details. 2) 'Roof flowers here. A chimney there.' — clear ~450ms pause between details. 3) 'Wait... my bike was orange.' — surprised on 'Wait...', ~300ms pause, then fondly remembering his bike with slightly higher pitch. 4) 'Next stop: the windmills!' — energetic, brisk, upbeat.",
      transcript: `A window here. A shutter there.

Roof flowers here. A chimney there.

Wait... my bike was orange.

Next stop: the windmills!`,
    },
    {
      id: "nl-sharp-en-04",
      number: 4,
      label: "Block 04 · 00:57.20–00:59.15 · Hint 2 (my turn)",
      scene: "Gameplay Insert 2 (00:57.20–00:59.15)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P1_EN_04_Hint2_00m57s",
      takeDirection:
        "'My turn?' — surprised at first with raised pitch; ~250ms pause, then conspiratorial with a sly smile: 'Oh, right.'",
      transcript: `My turn? Oh, right.`,
    },
    {
      id: "nl-sharp-en-05",
      number: 5,
      label: "Block 05 · 01:09.69–01:20.68 · Answers 2 & Harbor",
      scene: "Postcard 2 Reveal (4 lines · 01:09.69–01:20.68)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P1_EN_05_Answers2_01m09s",
      takeDirection:
        "1) 'Look up. That cloud is new.' — noticeably raise intonation on 'Look up.', then clearly state 'That cloud is new.' 2) 'An orange bench. A red bench.' — separate the colors with a clear ~450ms pause. 3) 'Where did the yellow tulip go?' — kindly puzzled, warm tone. 4) 'Now, off to the harbor!' — brisk, lively, energetic.",
      transcript: `Look up. That cloud is new.

An orange bench. A red bench.

Where did the yellow tulip go?

Now, off to the harbor!`,
    },
    {
      id: "nl-sharp-en-06",
      number: 6,
      label: "Block 06 · 01:31.00–01:33.20 · Hint 3 (under breath)",
      scene: "Gameplay Insert 3 (01:31.00–01:33.20)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P1_EN_06_Hint3_01m31s",
      takeDirection:
        "Under breath, soft volume, slightly sheepish and amused, relaxed pace.",
      transcript: `I almost gave it away.`,
    },
    {
      id: "nl-sharp-en-07",
      number: 7,
      label: "Block 07 · 01:46.09–02:01.76 · Answers 3 & Amsterdam Finale",
      scene: "Postcard 3 Reveal & Finale (5 lines · 01:46.09–02:01.76)",
      roleLabel: "SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P1_EN_07_Answers3_Finale_01m46s",
      takeDirection:
        "1) 'There's a flower box over here.' — gently guide the gaze, warm tone. 2) 'Orange flag. Blue flag.' — ~500ms pause while moving the pointer between colors. 3) 'Red buoy. Now it's yellow.' — state colors clearly with a ~300ms pause. 4) 'Well spotted, navigator!' — warm and genuine praise. 5) 'Ah, Amsterdam... I led a parade once.' — slightly slower, dreamy, with a smug theatrical smile and a clear ~450ms pause after 'Amsterdam...'.",
      transcript: `There's a flower box over here.

Orange flag. Blue flag.

Red buoy. Now it's yellow.

Well spotted, navigator!

Ah, Amsterdam... I led a parade once.`,
    },
  ],
};
