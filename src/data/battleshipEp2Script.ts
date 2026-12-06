import { ProjectScript } from "../types/voiceover";

export const BATTLESHIP_EP2_SCRIPT: ProjectScript = {
  id: "missing-battleship-ep02",
  title: "The Missing Battleship · Episode 2",
  subtitle:
    "American English · 8 Takes (01_ELLIE_S01 — 08_ELLIE_S07) · Single-Speaker Zephyr",
  language: "en-US",
  wordsPerMinute: 150,
  fileSlug: "The_Missing_Battleship_Ep02",
  defaultVoice: "Zephyr",
  primaryRoleLabel: "Ellie Voice (Single-speaker · Zephyr)",
  setupInstructions:
    "Single-speaker mode using Zephyr across all 8 takes (01_ELLIE_S01.txt — 08_ELLIE_S07.txt), matching Episode 1. One voice reads Ellie’s narration and distinguishes Rosa, Sera, Thomas Venn, the duty officer, Nia, and Jo by pace and intention. There is no mechanical or terminal announcer in Episode 2.",
  editingNotes:
    "Take 01 (01_ELLIE_S01): Read PAID IN FULL as normal words (“paid in full”); optionally narrow/attenuate the old radio quotes (“Tell them we can wait” / “We can’t”) in post while keeping Ellie dry and clean. Take 05/06/07: Work collars A and B pronounced “ay” and “bee”; keep Ellie’s line “Close that lock. Nobody else comes through here.” in 06_ELLIE_S06 completely dry and clean for reuse in Episode 3. Take 08 (08_ELLIE_S07): Hold a short quiet beat before the final line “The Long Measure never made its second trip.” Add relay clicks, radio static, and boarding footsteps during post-production mix.",
  globalDirections: `Synthesize a single-speaker audiobook performance in natural American English (en-US) using the Zephyr voice (matching Episode 1). Read as Ellie, a young American shipyard electrician telling someone she trusts what happened on the job. Keep the dry humor conversational. Distinguish quoted speakers with a small change in pace or intention: Rosa is steady and practical; Sera is calm, focused, and quietly determined; Thomas Venn is warm and unhurried in dispatch; the duty officer is patient and bureaucratic; Nia is friendly until she hears the passenger count; Jo delivers deadpan comments with a completely straight face.

Keep names, counts, and radio calls clear. In the docking scenes, make the commands short and precise. Read “PAID IN FULL” as normal spoken words (“paid in full”), and pronounce work collars A and B clearly (“ay” and “bee”). Read all dialogue in the same selected Zephyr voice—there is no separate mechanical or terminal voice in this episode. Keep the recording dry and intelligible; leave relay clicks, radio static, and footsteps for post-production editing.

Read only the text after TRANSCRIPT. Speak it verbatim and in order. Do not read the label, these directions, or any extra introduction.`,
  takes: [
    {
      id: "battleship-ep02-take-01",
      number: 1,
      label: "Take 01 · 01_ELLIE_S01",
      scene: "Сцена 01 · Корабль, который отвечает",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "01_ELLIE_S01",
      takeDirection:
        "In the old radio recording quote, voice “Tell them we can wait” as a quieter background voice, and “We can’t” as a second speaker close to the mic answering crisply (any subtle radio filtering will be added in post, so keep Ellie’s narration clean). Read “PAID IN FULL” as normal words (“paid in full”). End sharply on “You’ll need it to pull clear.”",
      transcript: `The yard sold the guns for scrap. Two years later, the ship called the port and asked for a docking slot.

I heard the recording aboard the salvage cutter. The station slid across the windshield, its ring bright against the dark curve of the planet. The voice came from a speaker held to the dash with yellow tape. The voice gave the ship’s name twice. Between the two calls, someone in the background said, “Tell them we can wait.” The first voice answered, “We can’t.”

“That was last night,” said Rosa, the woman who’d hired me. “The insurer heard about it through the old owner. That’s when they asked for an inspection.”

“Did anybody give them a slot?”

“They told them to confirm their registration. After that, the ship went quiet.”

Rosa leaned over the controls and took us around the end of a line of old radiator panels. The battleship came out from behind them one piece at a time. The bow first. Then three empty circles where the gun mounts had been. Then an engine housing big enough to park my tug inside, if I could ever get the Kite out of impound. A green light slid down its side and came back the other way.

I took the file out of my pocket. It was still folded through the stamp that said PAID IN FULL.

“The insurer paid to have the whole thing cut up?”

“That’s what they hired the yard for.”

“So what did the yard turn in?”

“Three weight slips. One gun and one mount on each.”

There was just enough sun on the hull to read the number through the windshield. Rosa held us steady while I read it back to her, one digit at a time. It matched the file.

“What were you expecting?” she asked.

“Less ship.”

“Put that in your report.”

She eased the cutter in until our nose collar met the battleship’s little service hatch. The green light stopped right over us.

Rosa hailed the ship. Someone answered before she’d finished.

“You brought an electrician?”

“I did,” said Rosa.

“Then send her across with her tools. And keep your engine running.”

I was already out of my seat. I sat back down long enough to ask why.

“Because we’re already moving,” the voice said. “You’ll need it to pull clear.”`,
    },
    {
      id: "battleship-ep02-take-02",
      number: 2,
      label: "Take 02 · 02_ELLIE_S02",
      scene: "Сцена 02 · Занятая палуба",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "02_ELLIE_S02",
      takeDirection:
        "Keep the machine space observation grounded. When Sera reveals the passenger count—“Two hundred and sixteen. Nine on stretchers.”—have her deliver both numbers calmly with a short, clear pause between them. End thoughtfully on Sera’s “I just made the call that gets us in.”",
      transcript: `The woman on the other side of the hatch had a dark ponytail and blue tape wrapped around two fingers. She said her name was Sera. She kept one hand on a valve wheel while we shook with the other.

“Life support,” she said, when she saw me looking. “My department.”

The machine space smelled the way the Kite did when I opened her panels after a long run: warm dust, a little oil, and something underneath that made me want to take my jacket off. Sera showed me where to hang it.

I plugged my work lamp into a service socket. The lamp came on, and a green glow came on beside it. When I pulled the lamp’s plug, the glow stayed.

“Emergency battery?” I asked.

Sera pointed under the panel at an empty tray. Two neatly tied wires ran out of it and through a new hole in the wall.

“Where do those go?”

“Deck Three.”

Two knocks came from the other side of the wall. Sera knocked twice back, checked the gauge above the valve, and led me to the door.

The first person I saw was a boy trying to sleep with his shoes on the wrong feet. He was too big for the woman’s lap, but she’d gotten both arms around him anyway. Beyond her, people sat along both walls of the passage. At the far end a man was pouring water into a paper cup for someone lying flat. He used both hands, as if a drop on the floor would have to come out of his pay.

“Two hundred and sixteen,” Sera said. “Nine on stretchers.”

“From where?”

“Low Arc.”

I knew Low Arc. When I was little I thought it was three stations, because it had three train stops. People had worked whole lives down there. You could get new soles put on your work boots while you waited.

“They closed it?”

“The order came down three days early. The last licensed ferry was already gone.”

“And this is what you had?”

Sera looked down the crowded passage. “Everybody who was still at Low Arc is on this deck. We had enough charge for two short runs, if we were lucky. Getting here took one.”

A woman on a stretcher had her face turned to the wall. She was counting her breaths on her fingers. When she saw me watching, she put her hand down.

Sera pulled the door almost shut. The light over it changed from green to amber.

“How long have you been trying to get into port?” I asked.

“Since before you heard the recording.” She looked at the light. “I just made the call that gets us in.”`,
    },
    {
      id: "battleship-ep02-take-03",
      number: 3,
      label: "Take 03 · 03_ELLIE_S03",
      scene: "Сцена 03 · Причал с красными дверями",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "03_ELLIE_S03",
      takeDirection:
        "Give Thomas Venn an easy, steady dispatch rhythm. Keep Sera’s explanation about the woman on the second stretcher quiet and resolute, and tighten the pacing slightly as the helmsman counts down four minutes to the guide post.",
      transcript: `I knew the dispatcher by the way he said “stand by,” as if there were a chair at his end of the line and he was keeping it warm for you. It was Venn. He was the one who’d cleared Nia to take her tug, the Mallow, out of impound.

“Long Measure, I’ve got your medical distress call,” he said. “Red doors, forward slot. The med team will meet your nine stretchers.”

Somebody on the bridge said, “Thank God.”

“Can the rest go through with them?” Sera asked.

Static crackled.

“The medical lock opens for stretcher cases. Civilian arrivals go through the terminal.”

“Then give me a berth at the terminal.”

“Your passenger clearance came back denied again. Same closure order. I can put you through to the duty officer.”

Sera didn’t reach for the radio.

I turned to her. “You gave him our position?”

“I did.”

Rosa had already uncoupled her cutter and pulled out ahead of us. I heard her breathe in over the radio before she spoke.

“If you’ve given them your position, they’ll send a harbor cutter. Your hull’s flagged for impound. It’ll be waiting when Medical is done with you.”

Sera had a pencil behind her ear. She took it out and laid it down carefully, as if it might break.

“The woman on the second stretcher couldn’t finish a sentence an hour ago,” she said. “I could wait for a normal berth, or I could tell Venn exactly where to find her.”

The man who’d thanked God was at the helm. Two pictures were taped above his instruments. In one, somebody’s thumb covered half a birthday cake. He wiped his palms on his knees.

“I can aim the bow,” he said. “It’s the last few yards, sideways, that’s the problem.”

He showed me a diagram. The little side drive he needed to swing us in line with the red doors was crossed out in grease pencil.

“Starboard push cuts out the second I put any weight on it. We’ve been turning the whole ship just to slide her sideways.”

Outside, a row of cream-colored houses ran along the lower curve of the station. I could make out separate rows of windows. We were close enough to watch somebody turn on a light.

“How long to the red doors?” I asked.

“Four minutes to the guide post. After that, I either turn us away or put us into the wall.”

Venn came back. “Forward slot is yours. Can you make the approach?”

The man at the helm looked at me.

“Keep answering him,” I said, and took my tool roll downstairs.`,
    },
    {
      id: "battleship-ep02-take-04",
      number: 4,
      label: "Take 04 · 04_ELLIE_S04",
      scene: "Сцена 04 · Заход на стыковку",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "04_ELLIE_S04",
      takeDirection:
        "Make the docking commands short, crisp, and urgent. As Rosa calls the narrowing gap (“Six feet…”, “Four. Three.”, “Straight now. Let go.”), make each short call progressively more focused and collected. Deliver Venn’s “Medical seal confirmed” as a live, grounded confirmation, and end on the tense cliffhanger of the duty officer joining the channel.",
      transcript: `The side drive controller sat under the deck, behind a narrow inspection flap. I knew the smell from inside before I had the flap all the way open. The last bad relay I’d pulled from a ship had left the same sweet, burnt taste in the back of my throat.

I asked the man at the helm for one short push.

The relay clicked. The floor nudged my knees. Then the relay dropped out, and the hum of the drive went away.

“Again,” I said.

It clicked twice that time, and the second click was the bad one.

Sera came down to find me. I pointed at the drive’s local hold lever.

“I can hold it in from here,” I told her. “One push. Any longer than that and we cook the relay.”

“Then we only get one,” Sera said.

Rosa came over the radio. “Your bow’s crossing the guide post. I’ve got room to back away. The post doesn’t.”

The flap kept dropping onto my wrist. My screwdriver handle stuck to my glove when I pulled it out, so I wedged it under the flap and took the lever in both hands.

“Rosa, I can’t see the doors from down here.”

“I can,” she said. “I’ll call the gap.”

Sera shut off a rattling bench fan so I could hear. From the deck below us, a man was saying a girl’s name. He said it twice, the second time slower.

“Six feet,” Rosa said. “Bow needs to come right.”

I pushed the lever in. The drive caught. My elbow slammed into the deck.

“Four. Three.”

The insulation at the end of the relay had begun to shine. I could see it through the gap beside my thumb.

“Straight now. Let go.”

I let go of the lever. It stayed where it was.

Sera reached past my arm, pulled the screwdriver out from under the flap, and jammed its handle against the lever. “Together.” We pulled. The lever came back. Under us, the drive died.

The bow hit something soft, and then something hard. For half a second I lay with my cheek on the deck, trying to work out which one we’d wanted.

Then Venn said, “Medical seal confirmed.”

Sera pressed the screwdriver back into my hand and ran for the stretchers. The first set of wheels went over the bow ramp with a little double bump. I counted until I’d heard nine.

When she came back, she had a strip of white tape stuck to her sleeve. She looked at it. It had a bed number written on it.

“They’ve got her,” she said.

Then the radio crackled again, and Venn’s voice had gone careful. “Long Measure, the duty officer is on the channel. He’d like a word.”`,
    },
    {
      id: "battleship-ep02-take-05",
      number: 5,
      label: "Take 05 · 05_ELLIE_S05",
      scene: "Сцена 05 · Рабочие шлюзы A и B",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "05_ELLIE_S05",
      takeDirection:
        "Have the duty officer answer Ellie patiently and evenly. Play Nia friendly and casual at first, then let her tone shift immediately into sharp focus once she hears “Two hundred and seven people.” Pronounce collars A and B clearly (“ay” and “bee”).",
      transcript: `The duty officer gave us thirty-eight minutes. His cutter was on the far side of the ring and still had the freight locks to clear. He told the helm to keep the bow attached to Medical. He would take custody when he arrived.

“What about the people who aren’t on stretchers?” I asked.

“Leave them where they are. We’ll arrange transport to the holding pier at Low Arc.”

“Low Arc is closed,” Sera said.

“The housing is,” the officer said. “The holding pier has a guard detail.”

He said it so patiently that for a moment I thought I’d misheard him.

I asked Venn if he was still on the line.

“I am.”

“Is the co-op’s relief pontoon still out past the fuel slips?”

“It is.”

The pontoon was a long floating shed where they took crews off boats that had caught fire. I’d done two shifts replacing its lights. It had benches, water, and its own ride into town, and a boat could put in there without ever touching the port terminal.

“Could a civilian tug take people there?”

“A working tug with a certified cabin can. I’d need captains willing to sign for their loads.”

I called Nia. She picked up with her mouth full.

“Have you got any room on the Mallow?”

She swallowed. “How much room?”

“Two hundred and seven people.”

“You’ve got the wrong end of a joke, Ellie.”

“I’m looking at them.”

She was quiet just long enough that I checked to see if she’d hung up.

“Put me through to Venn,” she said. “Half the co-op’s at the fuel slips right now. Jo’s here with me.”

Sera found the old plans for the work collars. A and B sat side by side at the stern. We could load two tugs at once. The yard had taken the heavy copper bars that fed the stern. The wires from the service inlet to both collar motors were still there.

“Can you get them back?” Sera asked.

“I can get power to them. I’d like to see them move before I promise anything else.”

Rosa brought a spare feed over from her cutter and clipped it into the ship’s old service inlet. Both collars now drew power from Rosa’s cutter. Deck Three had its own supply. If my side went dark, hers would stay lit. Sera handed me my jacket, then a harness.

“You got two hundred and sixteen people off Low Arc by yourself?” I asked while she pulled the side strap tight.

“I got the doors to open. They got themselves onto the ship.” She tugged the strap once more. “They’ll do it again if you give them somewhere to go.”`,
    },
    {
      id: "battleship-ep02-take-06",
      number: 6,
      label: "Take 06 · 06_ELLIE_S06",
      scene: "Сцена 06 (часть 1) · Закрытие шлюза B",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "06_ELLIE_S06",
      takeDirection:
        "Have Sera log the status cleanly and personally: “Long Measure, work collar B. Transfer still in progress. Logging it at seven twenty-three in the morning.” Pronounce B clearly as “bee.” Deliver Ellie’s command—“Everybody’s clear. Close that lock. Nobody else comes through here.”—crisp, clean, and fully intelligible, with no overlapping noise or rush (this clean line will be reused in Episode 3).",
      transcript: `Jo came across at A carrying a spare wrench and a bag with two buns in it. She handed me the wrench.

“What’s in the bag?”

“Two things you’re going to have to live long enough to steal.”

Behind her I could see Nia’s cabin already filling with people. Nia had set her pink slippers on the dash next to the radio. A boy on his way in touched them both with one finger, as if asking permission.

We loaded the tugs in pairs. By the time the harbor cutter came around the rim, five tugs had cleared the rings. The sixth, a gray tug, was taking the last of its passengers at B. Eleven people were left in the passage behind it, the one at the front leaning on a cane that kept folding at the joint.

Sera’s voice came over my headset. “Long Measure, work collar B. Transfer still in progress. Logging it at seven twenty-three in the morning.”

The gray tug at B was nearly loaded when its clamp began to chatter. I watched the line where the two steel rims met. A rubber lip ran between them, and the lip had started to show.

“Hold where you are,” I told the people behind me.

A man on the tug side still had one foot on our deck. He’d turned back for a canvas bag. By the time I got to him, the gap was an inch wide.

“Leave it. Both feet on your side.”

He looked down, and I saw him understand. He pulled his foot back and reached through to me instead. I gave him the bag. It was lighter than I’d expected.

Jo braced herself at the manual shutoff on our side.

“Everybody’s clear,” I said. “Close that lock. Nobody else comes through here.”`,
    },
    {
      id: "battleship-ep02-take-07",
      number: 7,
      label: "Take 07 · 07_ELLIE_S06",
      scene: "Сцена 06 (часть 2) · Авария на B и последний рейс Bay Runner",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "07_ELLIE_S06",
      takeDirection:
        "Keep the troubleshooting between Ellie and Jo brisk and clear, pronouncing A (“ay”) and B (“bee”) distinctly. End cleanly as the hatch shuts behind the man with the folding cane and boots sound on the bow ramp.",
      transcript: `The shutter slid across between us. A gust got through just before the edges met, and my tool roll jumped off the deck and stopped at the end of its clip. On the other side, the gray tug sealed its own hatch and pulled away with everyone it had loaded.

Only then did I let go of the rail. I couldn’t get my first two fingers to straighten at the same time.

Sera was already walking the eleven passengers back toward A.

“Nia,” she said into the radio. “Can you come around again?”

“I’m full and I’m gone,” Nia said. “But I’ve got the Bay Runner behind me with fourteen seats free.”

I looked at A’s display. It had gone dark.

“Jo?”

“I’m here,” she said. “So is the fault on B. It took both collars down.”

The harbor cutter called us. Two minutes. Through A’s window I could see its blue light sliding past the last pane.

Jo pointed at the junction box where we’d brought in Rosa’s feed. The overload light on Rosa’s feed was blinking. Every time the feed came back, B’s jammed clamp tried to draw power again. A’s display flickered and went dark.

“Take B off the line,” I said.

Jo opened the B disconnect. The chatter stopped. I reset A, and this time the green light came back and stayed.

The Bay Runner settled onto the ring. The man with the folding cane stepped aside to let the other ten through. “I take a minute,” he said. At the hatch he handed the cane to Sera so he could take the rail, and she passed it back to him through the opening.

He looked into the cabin. “Three seats left,” he said. “You coming?”

“I’m working.”

He nodded. The hatch shut behind him. From the other end of the ship came the sound of boots on the bow ramp. The harbor crew was aboard.`,
    },
    {
      id: "battleship-ep02-take-08",
      number: 8,
      label: "Take 08 · 08_ELLIE_S07",
      scene: "Сцена 07 · Последний катер и финал",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "08_ELLIE_S07",
      takeDirection:
        "Give Venn room to finish confirming the last city shuttle. During the galley coffee routine, have Jo deliver her play-by-play commentary completely deadpan with a straight face. Leave a quiet, deliberate beat before the final sentence—“The Long Measure never made its second trip.”—and deliver that last line calmly, with finality.",
      transcript: `We waited at A until the Bay Runner called in from the pontoon. Then Sera got the final count from the pontoon and from Medical. Two hundred and seven at the pontoon. Nine through the red doors. She took a moment to add them, though she already knew both. Venn came back on the radio. “The city shuttles picked up all two hundred and seven. The last one just pulled out.” Only then did Sera sit down.

I went back down Deck Three with her. The boy’s shoes were gone. The paper cup was still there. Sera closed the valve she’d been holding when we met, and the pipe went quiet.

I sent Rosa my report from the passage. Hull verified. Gun mounts removed. Main structure intact. On a line by itself I wrote occupied at time of inspection. Underneath it, I signed my name.

Rosa read it back to me over the radio.

“The insurer reopened the claim,” she said. “They’re asking the yard to pay back what it charged for cutting up that hull. Your day rate’s gone through. Still want that ride?”

I looked through the open door into the galley. Jo was waiting with the buns.

“Give me a minute.”

The galley had one clean cup and just enough instant coffee left to cover the bottom of it. I announced the last pour in my best championship voice. Jo leaned against the sink and called the play-by-play.

“Ward approaches the cup. Good grip. Terrible posture.”

I blew on it and took a sip. Hot water. Jo didn’t even blink.

Jo pulled the real coffee out from behind the bread box. I made her put it back so I could do the approach again. After the morning I’d had, I wanted the applause.

When we came up to A, the last co-op tug was holding for Sera. The duty officer had accepted the helm officer’s handover, and Venn had cleared everyone else to leave. Sera had a little recorder in one hand and the wrench Jo had lent me in the other.

“That’s the whole trip?” I asked.

“From the first order at Low Arc to the last transfer.”

I held out my hand for the recorder. She put the wrench in it.

“Some of those people say where they’re going next,” she said. “Some of them had to give their names to get on a stretcher.”

“Then leave me just the part with the order.”

She looked at the recorder, then past my shoulder toward the bow.

“The closure order and the families’ names are on the same track. I can’t hand either one to anybody until I know who’s listening.”

She slipped the recorder into her inside pocket.

“Call me when you land,” I said.

She thought about it. “I’ll call you when I know where I’m staying.”

Jo tucked the last bun into her pocket and followed Sera across. “Meet you at the yard gate,” she called back. I put my hand on the window and watched until the tug cleared the ring. Up ahead, the harbor crew was taking down the names of everyone still aboard. Somebody on the bridge called for the electrician, and I went to give them mine. I spelled it twice, slowly, and watched him write every letter.

The Long Measure never made its second trip.`,
    },
  ],
};
