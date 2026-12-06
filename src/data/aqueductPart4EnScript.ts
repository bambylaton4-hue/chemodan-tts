import { ProjectScript } from "../types/voiceover";

export const AQUEDUCT_PART4_EN_SCRIPT: ProjectScript = {
  id: "suitcase-part4-aqueduct-en",
  title: "Suitcase — Part 4 · Veluwemeer Aqueduct (Finale)",
  subtitle: "English · 5 Editing Blocks (11 timed lines) · Professor Sharp (Achird)",
  language: "en-US",
  wordsPerMinute: 142,
  fileSlug: "Aqueduct_Part4_Sharp_EN",
  defaultVoice: "Achird",
  primaryRoleLabel: "Professor Sharp (Achird)",
  setupInstructions:
    "Character: Professor Sharp, voice: Achird (warm, mature male voice with light theatricality). All 11 English lines from the updated 01:09 Veluwemeer Aqueduct finale are stripped of XML tags/comments and delivered as 5 editing WAVs, with the three tight back-to-back photo album cues (00:36–00:39, 00:39–00:42, 00:42–00:45) isolated as three separate WAV files.",
  editingNotes:
    "Timeline placement: Block 01 Crossing (00:01–00:35, 4 lines), Block 02 Photo 1 (00:36–00:39), Block 03 Photo 2 (00:39–00:42), Block 04 Photo 3 (00:42–00:45), Block 05 Score & Farewell (00:46–01:08, 4 lines). Remember to update subtitles on 00:36–00:45.",
  globalDirections: `Perform in natural American English (en-US) as Professor Sharp using voice Achird — a warm, mature, charming male voice with light theatricality, tour-guide warmth, and an audible smile. Pronounce Dutch place names Veluwemeer and Harderwijk calmly and clearly. Maintain consistent timbre, close studio mic presence, and clean dry audio across all 5 blocks. Leave clean pauses between separate paragraphs so the editor can place each cue cleanly onto the 01:09 finale timeline. Speak ONLY the exact English lines below verbatim — never read timecodes, XML tags, Russian notes, or directions aloud.`,
  takes: [
    {
      id: "nl-p4-en-01",
      number: 1,
      label: "Block 01 · 00:01–00:35 · Veluwemeer Aqueduct & Diagram",
      scene: "Crossing & Diagram (4 lines · 00:01–00:35)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P4_EN_01_Crossing_00m01s",
      takeDirection:
        "Leave a clean pause between each of the 4 paragraphs. 1) 'This is the Veluwemeer Aqueduct, near Harderwijk in the Netherlands.' — warmly like a tour guide, pronounce Veluwemeer Aqueduct and Harderwijk calmly and clearly, slightly slower. 2) 'On the map, it looked like the road cut through the water. Now watch from the side.' — mysterious intrigue, ~350ms pause before 'Now watch from the side.' with raised anticipation. 3) 'The boat stays up here in the water. The road dips down, so the cars pass underneath.' — emphasize 'up here' and 'dips down', steady visual rhythm matching motion on the diagram (~300ms pause between sentences). 4) 'The two routes cross at different heights. The boat and car can pass at the same time.' — light admiration, ~250ms pause, emphasize 'at the same time'.",
      transcript: `This is the Veluwemeer Aqueduct, near Harderwijk in the Netherlands.

On the map, it looked like the road cut through the water. Now watch from the side.

The boat stays up here in the water. The road dips down, so the cars pass underneath.

The two routes cross at different heights. The boat and car can pass at the same time.`,
    },
    {
      id: "nl-p4-en-02",
      number: 2,
      label: "Block 02 · 00:36–00:39 · Photo Album 1 (isolated)",
      scene: "Photo 1 · Overview (00:36–00:39)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P4_EN_02_Photo1_00m36s",
      takeDirection:
        "Short isolated take (< 2.5s): with a bright smile, as if opening a photo album.",
      transcript: `Here it is from above.`,
    },
    {
      id: "nl-p4-en-03",
      number: 3,
      label: "Block 03 · 00:39–00:42 · Photo Album 2 (isolated)",
      scene: "Photo 2 · Sailboat above road (00:39–00:42)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P4_EN_03_Photo2_00m39s",
      takeDirection:
        "Short isolated take (< 2.5s): with warm curiosity and upward question inflection.",
      transcript: `See the sailboat up there?`,
    },
    {
      id: "nl-p4-en-04",
      number: 4,
      label: "Block 04 · 00:42–00:45 · Photo Album 3 (isolated)",
      scene: "Photo 3 · Cars underneath (00:42–00:45)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P4_EN_04_Photo3_00m42s",
      takeDirection:
        "Short isolated take (< 2.5s): with soft surprise, clearly emphasize 'right underneath'.",
      transcript: `And the cars go right underneath.`,
    },
    {
      id: "nl-p4-en-05",
      number: 5,
      label: "Block 05 · 00:46–01:08 · Score, Farewell & Duck Finale",
      scene: "Score & Farewell (4 lines · 00:46–01:08)",
      roleLabel: "PROFESSOR SHARP (Achird)",
      roleKind: "primary",
      exportStem: "NL_P4_EN_05_Outro_00m46s",
      takeDirection:
        "Leave a clean pause between each of the 4 paragraphs. 1) 'Did you keep score? One point per correct answer. Or just pick your favorite puzzle.' — casual, warm, short ~300ms pause after the question and ~250ms before 'Or just pick...'. 2) 'If you like, tell me which puzzle surprised you most.' — friendly invitation to chat. 3) 'Thanks for traveling with me, navigator. See you next time.' — warm, heartfelt farewell, ~300ms pause after 'navigator.'. 4) 'And yes, the duck is still captain.' — mock seriousness with an audible amused smile on 'captain'.",
      transcript: `Did you keep score? One point per correct answer. Or just pick your favorite puzzle.

If you like, tell me which puzzle surprised you most.

Thanks for traveling with me, navigator. See you next time.

And yes, the duck is still captain.`,
    },
  ],
};
