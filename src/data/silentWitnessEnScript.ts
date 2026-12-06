import { ProjectScript } from "../types/voiceover";

export const SILENT_WITNESS_EN_SCRIPT: ProjectScript = {
  id: "silent-witness-en-5",
  title: "The Silent Witness",
  subtitle: "English · 5 Chapters · Steady Hardboiled Detective · Algenib",
  language: "en-US",
  wordsPerMinute: 142,
  fileSlug: "Silent_Witness_EN",
  defaultVoice: "Algenib",
  primaryRoleLabel: "Captain / Narrator (Algenib)",
  setupInstructions:
    "Single-speaker noir detective audiobook narration in English (en-US) using voice Algenib across all 5 chapters. Steady hardboiled detective pacing, clean dry studio sound without music or sound effects. Chapter titles and director notes are excluded from speech and used only as performance cues.",
  editingNotes:
    "5 consecutive chapters of 'The Silent Witness'. Leave ~1.5–2.0 seconds of clean room tone between chapters when assembling the final master.",
  globalDirections: `Perform in natural American English (en-US) using voice Algenib in the steady, gravelly, observant style of a hardboiled detective (first-person Captain narrator). Keep a consistent, grounded, deep male studio vocal presence and dry intelligibility across all 5 chapters without music, sound effects, or theatrical melodrama. Subtly distinguish dialogue through cadence and vocal attitude while remaining within the single narrator voice: the Captain — calm, dry-witted, hard-edged, unhurried; Zhora the parrot — sharp, raspy, uncanny mimicry; Arkady — nasal, fussy, flustered; Vadim — quiet, even, and overly polite until his composure cracks with cold anger in Chapter 4. Speak ONLY the exact story text of each chapter verbatim — never read chapter titles, headers, or director notes aloud.`,
  takes: [
    {
      id: "sw-en-ch-01",
      number: 1,
      label: "Chapter One. The Off-the-Record Witness",
      scene: "Chapter 1 · Golden Knot Pawnshop",
      roleLabel: "CAPTAIN / NARRATOR (Algenib)",
      roleKind: "primary",
      exportStem: "Silent_Witness_EN_Ch01",
      takeDirection:
        "The opening line needs dry irony, with a micro-pause before the end of the sentence. Zhora's line ('Everybody freeze! Face to the floor!'): sharp, raspy, contrasting with the dry cough. Arkady: nasal and fussy. Vadim: quiet, even, and polite.",
      transcript: `The heist of the century in our provincial capital began with the star witness cursing me out with a highly colorful reference to my mother.

The cramped lobby of the "Golden Knot" pawnshop smelled of cheap coffee, wet wool, and menthol lozenges. Outside the display window, wet February snow was falling. Inside, a large grey parrot with a bright red tail sat in a brass cage by the register. He turned his head, squinted a yellow eye at me, and let out a string of filthy, top-shelf curses that made even the security guard at the door choke on his spit. Then, the bird gave a short, dry cough and added in a deep, unnatural baritone:

"Everybody freeze! Face to the floor!"

"Don't mind him, Captain," the pawnshop owner, Arkady, said, pressing a plaid handkerchief to his chest. "He’s got a tough personality. But we have a serious situation: a diamond brooch and three hundred-gram gold bars are missing from the vault. That’s over two million rubles."

"Arkady Lvovich, maybe this isn't the time for the parrot?" Vadim, the manager, noted quietly. He stood a bit further back by the door to the breakroom, holding a clipboard with an inventory list, his eyes fixed on me. "The Captain needs facts."

"Facts are exactly what I’m gathering," I replied, flipping my notepad open. "Talk to me. Who went in, who went out, and why the hell was the alarm completely silent?"

Arkady sniffled and spoke in a dull, nasal voice. He claimed he stepped out to the bakery next door at two o'clock for ten minutes to grab a hot tea. The guard was at the entrance, Vadim was checking paperwork in the breakroom, and when Arkady returned—the safe deposit box was empty. Yet, the neighboring pledges and a fat stack of cash on the shelf were left untouched.

I jotted down the timeline, called in a patrol unit and forensics, and went to inspect the vault's steel door. From the outside, there were no scratches, no signs of forced entry—the door had been opened with a key or a personal PIN code.`,
    },
    {
      id: "sw-en-ch-02",
      number: 2,
      label: "Chapter Two. The Bakery, the Policy, and the Borrowed Tool",
      scene: "Chapter 2 · Vault, Bakery & Breakroom",
      roleLabel: "CAPTAIN / NARRATOR (Algenib)",
      roleKind: "primary",
      exportStem: "Silent_Witness_EN_Ch02",
      takeDirection:
        "The calm, observant rhythm of an investigator. Emphasize the matching cough at the end of the chapter.",
      transcript: `The vault was tiny: just metal shelving and a steel door with an electronic keypad that logged every entry by the employee's personal code. On the middle shelf, there was an empty spot clearly meant for a flat case and a plastic container. Right next to it sat the untouched pawned items and a stack of five-thousand-ruble notes held together by a rubber band.

Next door at the bakery, the cashier confirmed Arkady's story: he came in just after two o'clock empty-handed, bought a cup of tea, and headed straight back to the pawnshop. There was no way he could have smuggled out two million rubles' worth of gold and diamonds unnoticed during that ten-minute window.

Back in the pawnshop's breakroom, I spotted a Phillips-head screwdriver lying on the table. Under a stack of invoices next to it, I found two documents: a copy of an expired final demand notice from creditors for two and a half million rubles, and an insurance policy. A month ago, the payout limit for theft from the vault had been significantly increased.

"Whose screwdriver?" I asked, nodding at the table.

"It’s for the shop," Vadim answered smoothly. "Arkady Lvovich was tightening something out in the lobby this morning, then left it there."

Out in the lobby, Arkady’s short, dry cough echoed again. A minute later, the parrot repeated: "Everybody freeze! Face to the floor!"—piercing the sentence right in the middle with that exact same cough. It seemed the owner had spent more than one night rehearsing this little performance in front of the cage to make his upcoming robbery report sound convincing.`,
    },
    {
      id: "sw-en-ch-03",
      number: 3,
      label: "Chapter Three. The Feeder and the Empty Case",
      scene: "Chapter 3 · The False Bottom & Fake Gold",
      roleLabel: "CAPTAIN / NARRATOR (Algenib)",
      roleKind: "primary",
      exportStem: "Silent_Witness_EN_Ch03",
      takeDirection:
        "Make Vadim's muttered line on the phone ('Don't sweat it, chump. I'll be on the train by tonight.') a harsh, whispered undertone—it's the key to the finale. The end of the chapter needs Arkady's explosive reaction, followed by the Captain's icy pivot to Vadim.",
      transcript: `When the patrol officers arrived and we started the search with the official witnesses, they briefly rolled Zhora’s cage closer to the breakroom hallway to air out the lobby. Through the cracked breakroom door, I heard Vadim take a smoke break, quietly muttering into his phone:

"Don't sweat it, chump. I'll be on the train by tonight."

The parrot lazily bobbed his head, clearly soaking up every syllable.

Looking closely at the metal feeder attached to the cage, I noticed two mounting screws were much shinier than the rest. Under the counter, tossed in the trash, was a torn blister pack for furniture screws. When I lifted the feeder by its edge, the bottom panel felt unusually heavy. Tilting it slightly, something inside shifted with a dull, heavy clunk against the metal wall.

"Were you tightening this up this morning?" I asked Arkady, staring right at the feeder.

He blinked and nodded.

"Yeah, it got a little loose. Zhora’s a heavy bird, he swings on it."

With the forensics tech and the witnesses watching, I detached the feeder and slid out the false bottom panel. Inside lay a flat jewelry case and a plastic container, bound together with a rubber band. Arkady had planned to stash the valuables under the cage, claim a vault robbery, and collect the insurance money to pay off his creditors—all while keeping the actual gold and diamonds for himself. That’s why, at one o’clock, he had grabbed them from the safe without breaking the numbered pawnshop seals he'd applied during the morning intake. He was dead certain the originals were still inside.

But when the forensics tech snipped the seals and popped the case open, it held nothing but a cheap rhinestone hair clip. And in the container? Instead of three gold bars, there were three chunks of heavy brass, wrapped tightly in black electrical tape.

"What kind of fake garbage is this?!" Arkady roared, grabbing his head. "I put them in the safe myself at ten-thirty!"

"Calm down, Arkady Lvovich," I said, turning slowly to Vadim. "You claimed you sat in the breakroom all day and never opened the vault. So why did the electronic lock register an entry using your personal code at exactly eleven a.m.?"`,
    },
    {
      id: "sw-en-ch-04",
      number: 4,
      label: "Chapter Four. Outplayed",
      scene: "Chapter 4 · Confrontation & Access Log",
      roleLabel: "CAPTAIN / NARRATOR (Algenib)",
      roleKind: "primary",
      exportStem: "Silent_Witness_EN_Ch04",
      takeDirection:
        "The climax. Slightly faster tempo during the confrontation. The Captain's voice should be calm, hard, and factual when laying out the timeline. Vadim finally drops his quiet demeanor at the end with real anger.",
      transcript: `Vadim kept his cool, though his fingers gripped the clipboard a little tighter.

"Anyone could have peeked at my code. Maybe Arkady Lvovich opened it himself at eleven."

"Impossible," I replied. "We already checked the pharmacy down the street. The security camera and the receipt show Arkady walked in at five to eleven and bought cough drops at eleven-oh-eight. At exactly eleven a.m., when your personal code was used, the owner wasn't even in the building. And the second time the lock opened was at one p.m., using Arkady’s code—that’s when he took the cases out of the vault, completely unaware that you had already swapped the contents."

Vadim’s jaw tightened, but he kept his mouth shut. Just then, a patrol officer walked out of the breakroom carrying Vadim’s travel backpack. Inside, tucked beneath a change of clothes, was a train ticket for that evening. And wrapped up next to it was the real diamond brooch and the three gold bars.

"That's not mine!" Vadim snapped, backing away toward the counter. "The breakroom was open all day! My bag was just sitting by the coat rack. Anyone could have planted it!"

"And they planted the ticket in your name, too?" I asked calmly. "And the roll of black electrical tape in your work vest—the exact same tape wrapped around those brass chunks?"

The manager choked on his words and looked down. Arkady, on the other hand, was staring at him like he was seeing the man he’d worked with for five years for the very first time.

"You knew about the insurance policy?" the owner asked, his voice hollow.

"I knew," Vadim said, real anger finally bleeding into his voice. "I saw the new policy, the debt notices on your desk, and I heard you rehearsing in front of the bird for weeks. I knew you were staging a hit to wipe your debts. So I figured, if you were gonna report the goods stolen anyway, the real gold might as well take a train ride with me. You could keep the brass."

"You're both staying exactly where you are," I said, blocking the exit. "One of you stashed the goods for an insurance scam and cried robbery. The other swapped them out and packed his bags. But you both left a trail a mile wide."`,
    },
    {
      id: "sw-en-ch-05",
      number: 5,
      label: "Chapter Five. The Witness Gets the Last Word",
      scene: "Chapter 5 · Snow-Covered Porch Epilogue",
      roleLabel: "CAPTAIN / NARRATOR (Algenib)",
      roleKind: "primary",
      exportStem: "Silent_Witness_EN_Ch05",
      takeDirection:
        "The final chord. The parrot's line ('Don't sweat it, chump! I'll be on the train by tonight!') must mirror the tone and rhythm of Vadim's line from Chapter 3, delivered in a raspy voice. The Captain's closing narration should be grounded, quiet, and slightly cynical.",
      transcript: `After the tech bagged the evidence and the uniforms escorted both suspects out to the squad cars, a disgruntled rustling came from beneath the blanket we’d thrown over Zhora’s cage to protect him from the cold. The parrot poked his beak out and squawked in a raspy voice:

"Don't sweat it, chump! I'll be on the train by tonight!"

I chuckled, standing in the doorway. The bird was just echoing what it had heard through the cracked breakroom door.

"Well, how about that," I said, stepping out onto the snow-covered porch. "At least somebody today didn't try to fake an alibi."

The snow was falling heavily now. Blue and red lights flashed through the dark, and my beat-up Niva was already warming its engine by the curb. The case was closed, but in this town, the roles shifted fast. I knew I was still a long way from a quiet evening.`,
    },
  ],
};
