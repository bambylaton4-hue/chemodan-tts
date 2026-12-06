import { ProjectScript } from "../types/voiceover";

export const CROSSING_GAME3_EN_SCRIPT: ProjectScript = {
  id: "suitcase-game3-crossing-en",
  title: "Suitcase — Game 3 · Logic at the Crossing",
  subtitle: "English · 3 Editing Blocks (22 timed lines) · Professor Sharp (Achird)",
  language: "en-US",
  wordsPerMinute: 145,
  fileSlug: "Crossing_Game3_Sharp_EN",
  defaultVoice: "Achird",
  primaryRoleLabel: "Professor Sharp (Achird)",
  setupInstructions:
    "Character: Professor Sharp, voice: Achird (warm, mature male voice with light theatricality). All 22 English lines from the Logic at the Crossing SSML script are stripped of XML tags/comments and organized into 3 clean editing blocks (Intro + Rounds 1–2, Rounds 3–4, Rounds 5–6 + Outro) with clear pauses between every cue line for effortless timeline slicing.",
  editingNotes:
    "Timeline placement: Block 01 Intro + Rounds 1–2 (00:00.5–01:30.0, 8 cues), Block 02 Rounds 3–4 (01:35.5–02:50.0, 6 cues), Block 03 Rounds 5–6 + Transition Outro (02:55.5–04:28.0, 8 cues).",
  globalDirections: `Perform in natural American English (en-US) as Professor Sharp using voice Achird — a warm, mature, charming male voice with light theatricality, dry humor, and an audible smile. Maintain consistent timbre, close studio mic presence, and clean dry recording across all 3 blocks. Leave a clear, clean pause between every separate cue paragraph so the editor can easily slice each question, hint, and answer onto the video timeline. Pronounce choice letters A, B, and C distinctly as single letters. Follow every acting direction (emphasis, softer hints, rhythmic lists, warm smile). Speak ONLY the exact English lines below verbatim — never read timecodes, XML tags, Russian notes, or directions aloud.`,
  takes: [
    {
      id: "nl-g3-en-01",
      number: 1,
      label: "Block 01 · 00:00.5–01:30.0 · Intro + Rounds 1–2 (Flags & Bridge)",
      scene: "Intro & Rounds 1–2 (8 lines · 00:00.5–01:30.0)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G3_EN_01_Intro_R1_R2_00m00s",
      takeDirection:
        "Leave a clean breath pause between every paragraph. 1) 'Remember where the boat stopped? Before we cross, let's try a few little tests.' — warm conversational tone, light smile on 'a few little tests'. 2) 'Pick A, B, or C. I'll give you a hint before the answer.' — brisk and clear, pronounce letters A, B, C separately. 3) 'The same group of flags repeats. Which flag goes in the empty slot?' — emphasize 'repeats', curious upward question. 4) 'Look at the first group of three.' — slightly softer like a helpful hint, stress 'first'. 5) 'B. Blue. Each group goes red, blue, blue.' — clear pauses after 'B.' and 'Blue.', say 'red, blue, blue' evenly and rhythmically. 6) 'The mast is three and a half meters high. Which opening is high enough?' — say 'three and a half' slightly slower, crisp question. 7) 'Compare each opening with the height of the mast.' — calm and friendly, lightly stress 'height of the mast'. 8) 'C. Four meters is the only opening higher than the mast.' — pause after 'C.', emphasize 'Four meters', confident finish.",
      transcript: `Remember where the boat stopped? Before we cross, let's try a few little tests.

Pick A, B, or C. I'll give you a hint before the answer.

The same group of flags repeats. Which flag goes in the empty slot?

Look at the first group of three.

B. Blue. Each group goes red, blue, blue.

The mast is three and a half meters high. Which opening is high enough?

Compare each opening with the height of the mast.

C. Four meters is the only opening higher than the mast.`,
    },
    {
      id: "nl-g3-en-02",
      number: 2,
      label: "Block 02 · 01:35.5–02:50.0 · Rounds 3–4 (Canals & Order)",
      scene: "Rounds 3–4 (6 lines · 01:35.5–02:50.0)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G3_EN_02_R3_R4_01m35s",
      takeDirection:
        "Leave a clean breath pause between every paragraph. 1) 'All three canals reach the dock. Which route is shortest? Add both legs.' — lively, pause after the question, 'Add both legs.' crisp like an instruction. 2) 'The duck votes for lunch. I say add the two numbers.' — mock seriousness slightly lower on the first sentence, short pause, then return to business with a warm smile. 3) 'C. Three plus two makes five. The other routes take six and seven.' — pause after 'C.', emphasize 'five', calmly state 'six and seven'. 4) 'The blue boat goes before the duck. The flag boat goes after the duck. Which line is right?' — emphasize 'before' and 'after', light curious question. 5) 'If the duck is between them, which boat has to lead?' — softer conspiratorial tone (not whispering), emphasize 'between them'. 6) 'B. The blue boat leads, the duck is in the middle, and the flag boat comes last.' — pause after 'B.', list all three evenly with crisp micro-pauses.",
      transcript: `All three canals reach the dock. Which route is shortest? Add both legs.

The duck votes for lunch. I say add the two numbers.

C. Three plus two makes five. The other routes take six and seven.

The blue boat goes before the duck. The flag boat goes after the duck. Which line is right?

If the duck is between them, which boat has to lead?

B. The blue boat leads, the duck is in the middle, and the flag boat comes last.`,
    },
    {
      id: "nl-g3-en-03",
      number: 3,
      label: "Block 03 · 02:55.5–04:28.0 · Rounds 5–6 & Transition Outro",
      scene: "Rounds 5–6 & Outro (8 lines · 02:55.5–04:28.0)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_G3_EN_03_R5_R6_Outro_02m55s",
      takeDirection:
        "Leave a clean breath pause between every paragraph. 1) 'We need a red flag and an empty berth. Which berth meets both rules?' — state both conditions clearly, emphasize 'both'. 2) 'One red flag already has a boat beside it.' — slightly quieter observation, stress 'already'. 3) 'A. It has a red flag and room to tie up.' — soft smile, pause after 'A.', calm confirmation. 4) 'Same boat, same tall mast. Which crossing lets both the boat and the cars keep moving?' — rhythmic opening pair, pause, stress 'boat' and 'cars' equally. 5) 'The mast cannot fit under the low bridge. Does a lift bridge let cars keep moving?' — confident opening, lift intonation thoughtfully on the question. 6) 'C. In this setup, the boat stays on the water and the cars go under it.' — light admiration, pause after 'C.', highlight 'on the water' and 'under it'. 7) 'It looks odd on a model. But there is a place where they actually built it.' — kindly surprised, pause, emphasize 'actually' with intrigue. 8) 'Come on, navigator. Let's see where the road goes.' — warm invitation with a smile, relaxed ending.",
      transcript: `We need a red flag and an empty berth. Which berth meets both rules?

One red flag already has a boat beside it.

A. It has a red flag and room to tie up.

Same boat, same tall mast. Which crossing lets both the boat and the cars keep moving?

The mast cannot fit under the low bridge. Does a lift bridge let cars keep moving?

C. In this setup, the boat stays on the water and the cars go under it.

It looks odd on a model. But there is a place where they actually built it.

Come on, navigator. Let's see where the road goes.`,
    },
  ],
};
