import { ProjectScript } from "../types/voiceover";

const TERMINAL_GLOBAL_DIRECTIONS = `Synthesize a short public-address claims terminal announcement in natural American English (en-US). Use a clean, neutral, slightly metallic automated announcer voice—steady rhythm, crisp consonants, flat and indifferent delivery with zero emotion or dramatic inflection.

Keep the exact same voice, pitch, speed, and dry close-mic quality across all three TERMINAL takes (02, 04, and 06). Leave chimes and PA reverb for editing.

Read only the text after TRANSCRIPT. Speak it verbatim. Do not read the label, these directions, or any extra introduction.`;

export const CAUGHT_ME_SCRIPT: ProjectScript = {
  id: "the-man-who-caught-me",
  title: "The Man Who Caught Me",
  subtitle: "American English · 15 Takes (12 ELLIE + 3 TERMINAL)",
  language: "en-US",
  wordsPerMinute: 150,
  fileSlug: "The_Man_Who_Caught_Me",
  defaultVoice: "Zephyr",
  secondaryVoiceDefault: "Puck",
  primaryRoleLabel: "Ellie Voice (Young Bright Female)",
  secondaryRoleLabel: "Terminal Voice (Male PA)",
  setupInstructions:
    "Dual-role single-speaker setup matching 01_ELLIE_S01.txt — 15_ELLIE_S07.txt. All 12 ELLIE takes (01, 03, 05, 07–15) synthesize automatically with the young bright female narrator voice (Zephyr), while TERMINAL takes (02, 04, 06) switch to the crisp male PA announcer voice (Puck) with its dedicated automated terminal prompt.",
  editingNotes:
    "Scene 01: Place a short chime before 02_TERMINAL_S01, insert 03_ELLIE_S01 between terminal lines 02 and 04, and place 06_TERMINAL_S01 immediately after Ellie notes the terminal spoke again in 05_ELLIE_S01. Scene 04: Narrow EQ slightly on the radio recording in 10_ELLIE_S04 and the top of 11_ELLIE_S04. Scene 06: Hold 1.5–2 seconds of silence after \"I needed a controller for my tug\" in 13_ELLIE_S06; Mercer delivers the final \"Chief.\" in 14_ELLIE_S06 quietly and without a smile.",
  globalDirections: `Synthesize a single-speaker audiobook performance in natural American English (en-US). Use the selected young adult female voice as Ellie Ward (“Electro”), the first-person narrator, and all human characters. Sound grounded, sharp-witted, observant, and blue-collar—capable with her hands and unintimidated by officials. Speak at a steady conversational pace, roughly 145–155 words per minute, with natural breaths. Let dry humor, pauses, and concrete details carry the tension. Avoid a trailer voice, exaggerated melodrama, or sentimental delivery.

Keep the same voice, accent, pace, and mic distance across all ELLIE takes. Distinguish dialogue with subtle shifts in rhythm and intonation: Jo has a light, teasing edge; Rowan Mercer is calm, measured, and quietly authoritative; Nia Bell is direct, weary, and low-voiced; Lydia Hale is smooth, polite, and even; Thomas Venn is calm and matter-of-fact. Read all dialogue in the same selected voice. Keep the recording dry and intelligible. Leave radio filtering, chimes, and sound effects for editing.

Read only the text after TRANSCRIPT. Speak it verbatim and in order. Do not read the label, these directions, or any extra introduction.`,
  takes: [
    {
      id: "caught-take-01",
      number: 1,
      label: "Take 01 · 01_ELLIE_S01",
      scene: "Сцена 01 · Торги и претензии у терминала",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "01_ELLIE_S01",
      takeDirection:
        "Tell the story of the three fake sales with lively, mischievous momentum and dry humor. Play the banter with Jo briskly, ending cleanly right before the terminal speaks.",
      transcript: `At nine o’clock the port auctioned off my impounded tug. By five past, I had sold it to three different people.

I’d have made it four, but Jo stole my toast.

“Eat something,” I said, “and let the businesswoman work.”

“I’m eating your something. What did you do?”

I showed her the three claims I’d filed against the sale. Each came with a transfer slip: me as the seller, a different buyer, all of them claiming the Kite. I hadn’t taken a cent from anyone. I only needed the real winner to walk up to the release desk and hear somebody say, “Hang on a minute.”

Jo put the toast down. “One of your buyers is named Jo Nathan.”

“Jonathan was taken.”

“By who?”

“Another one of my guys.”

She was still wheezing when the claims terminal lit up. Somebody had bolted it to the wall at the exact height for a six-foot man to read over his coffee. I’m five-four. I had to get up on my toes. All week I’d been picturing the man who’d bought my tug, and every day I made him a little taller.`,
    },
    {
      id: "caught-take-02",
      number: 2,
      label: "Take 02 · 02_TERMINAL_S01",
      scene: "Сцена 01 · Терминал (реплика 1)",
      roleLabel: "TERMINAL",
      roleKind: "secondary",
      exportStem: "02_TERMINAL_S01",
      globalDirectionsOverride: TERMINAL_GLOBAL_DIRECTIONS,
      takeDirection:
        "Deliver this short status line in a flat, crisp, slightly metallic PA announcer voice, like someone reading a menu.",
      transcript: `Three owners on file.`,
    },
    {
      id: "caught-take-03",
      number: 3,
      label: "Take 03 · 03_ELLIE_S01",
      scene: "Сцена 01 · Вставка рассказчицы между репликами терминала",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "03_ELLIE_S01",
      takeDirection:
        "Deliver this brief narrative bridge in Ellie’s dry, observant voice at a steady conversational pace, matching Take 01.",
      transcript: `the speaker said, in the voice of someone reading a menu.`,
    },
    {
      id: "caught-take-04",
      number: 4,
      label: "Take 04 · 04_TERMINAL_S01",
      scene: "Сцена 01 · Терминал (реплика 2)",
      roleLabel: "TERMINAL",
      roleKind: "secondary",
      exportStem: "04_TERMINAL_S01",
      globalDirectionsOverride: TERMINAL_GLOBAL_DIRECTIONS,
      takeDirection:
        "Deliver this short status line in the exact same flat, crisp, slightly metallic PA announcer voice as Take 02.",
      transcript: `One overdue docking fee.`,
    },
    {
      id: "caught-take-05",
      number: 5,
      label: "Take 05 · 05_ELLIE_S01",
      scene: "Сцена 01 · Реакция Элли перед вызовом в арбитраж",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "05_ELLIE_S01",
      takeDirection:
        "Deliver Ellie’s quip “Great. Split it three ways” with a quick grin, then let the amusement drop as the terminal speaks again.",
      transcript: `“Great. Split it three ways.”

Somebody down the bench snorted. Then the terminal spoke again, and I stopped enjoying myself.`,
    },
    {
      id: "caught-take-06",
      number: 6,
      label: "Take 06 · 06_TERMINAL_S01",
      scene: "Сцена 01 · Терминал (вызов в Комнату № 2)",
      roleLabel: "TERMINAL",
      roleKind: "secondary",
      exportStem: "06_TERMINAL_S01",
      globalDirectionsOverride: TERMINAL_GLOBAL_DIRECTIONS,
      takeDirection:
        "Deliver this summons in the exact same neutral, crisp, slightly metallic PA voice as Takes 02 and 04—matter-of-fact and unhurried.",
      transcript: `Ellie Ward. Please report to Arbitration, Room Two.`,
    },
    {
      id: "caught-take-07",
      number: 7,
      label: "Take 07 · 07_ELLIE_S01",
      scene: "Сцена 01 · Финал сцены с Джо и краем тоста",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "07_ELLIE_S01",
      takeDirection:
        "Drop the playful energy for a beat when Ellie notes nobody calls her Ellie, then close warmly on Jo’s deadpan “Take provisions, businesswoman.”",
      transcript: `Nobody at the yard called me Ellie. I was Electro, to Jo and to everyone else with grease on their hands. I waited to see if she’d try the other name on me. She handed back my toast instead. All that was left was the corner.

“Take provisions, businesswoman.”`,
    },
    {
      id: "caught-take-08",
      number: 8,
      label: "Take 08 · 08_ELLIE_S02",
      scene: "Сцена 02 · Кабинет Роуэна Мерсера",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "08_ELLIE_S02",
      takeDirection:
        "Take a slightly slower, more measured pace in Mercer’s office. Keep Mercer calm and authoritative. When Mercer asks “Is that yours?” about the signature, give Ellie a brief, guarded pause before answering “Yes.”",
      transcript: `Rowan Mercer’s window looked out over the impound docks. I could see the Kite’s nose, and the square of yellow paint where I’d covered a dent from my first paid job, with a can Jo swore was orange.

Mercer laid my three claims side by side on the desk. He’d printed them, which I took as a bad sign.

“Which of these gentlemen shall I call first?”

“Mr. Nathan keeps odd hours.”

“I imagine Mr. Bottomley does too.” He pushed the sheets across to me. “All three came in on one service pass. You paid for that pass in your own name.”

“I was in a hurry.”

“I put your claims on the terminal for one reason: to get you into this office. Four people with real boats have asked me to review this morning’s auction.” He pulled a folder off the stack at his elbow. “Do you know Nia Bell?”

“She runs the Mallow.”

“Until eleven days ago.”

Over his shoulder I could see half the Mallow’s wheelhouse behind a fuel tender, and the green stripe I knew by sight. Nia used to let me eat lunch aboard whenever I had service calls on her end of the ring, where there was nowhere warm to sit.

Mercer turned a page to face me. According to the report, a port inspector had boarded the Mallow at two-twenty in the afternoon on May sixth and found her abandoned at the berth, nobody aboard. On the strength of that, the port had pulled her off her working slip and put her in impound.

The inspector had signed with a loopy E and a W that ran down into the date box.

I knew that W. I used to draw it in wet sealant when I finished a job, and Jo would come along behind me and add a little crown.

“Is that yours?” Mercer asked.

I had a bad idea where it had come from, so I kept my face very still. “Yes.”

“Were you aboard her?”

I read the time again. Two-twenty, May sixth. “I’ve never inspected the Mallow. I’ve never inspected anything. I fix wiring.”

“Then somebody has some explaining to do.” He tapped the page. “I can hold the transfers until tomorrow’s hearing. But I’ll need something I can put on the table when we get there.”

He gave me a copy. I folded it down the middle, and my name disappeared into the crease.`,
    },
    {
      id: "caught-take-09",
      number: 9,
      label: "Take 09 · 09_ELLIE_S03",
      scene: "Сцена 03 · Обед с Джо и архив мастерской",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "09_ELLIE_S03",
      takeDirection:
        "Give Jo a light, teasing tone at lunch. After Ellie says “I signed it,” hold a short pause and let the laughter die down completely before she explains the blank forms and the controller.",
      transcript: `At lunch I pinned a badge to Jo’s coveralls while she was filling two bowls at the soup vat. It said CHIEF OF DOING NOTHING. She appointed the vat her deputy.

By the time I sat down, the whole table was calling me Chief. Jo had been busy. I signed a napkin for a welder and told him it would make him rich. He folded it with great care and slid it under the short leg of the table.

“Nice to see you growing into the job,” Jo said.

The badge was on my jacket. She’d moved it when she reached across me for the hot sauce.

I laughed hard enough to inhale a noodle. Jo pounded my back with more enthusiasm than the medical situation called for. When I could breathe again, I asked her to come with me to the shop archive.

“May sixth,” I told her. “Heater relay on the far side of the ring. The nursery with the giant rabbit on the door.”

“The rabbit was an ear of corn.”

“It had eyes.”

“It was a friendly ear of corn.” She found the paid work order and pulled it up. The nursery supervisor had signed me in a little before two and out a little after three. The old relay had fused shut, and I’d spent forty minutes waiting for the housing to cool while twelve kids brought me cups of imaginary water.

Two-twenty. I’d been flat on my back under a heater with a toddler holding my flashlight.

Jo printed the work order. I laid Mercer’s copy beside it.

“So you tell them somebody copied your signature,” she said.

“I signed it.”

Jo looked from one sheet to the other. I let her.

“Remember when the Kite started dropping thrust every time you put the kettle on?”

“Sure. I told you to give up tea.”

“It was the controller. It was shot, and the parts guy wanted the money up front. Around then a man from Dock Services started coming by at closing, buying signatures from people with trade cards. I signed a stack for him.”

“Signed what?”

“Sheets like that one. The boxes were empty.”

She printed a spare. The paper went in crooked, thought about it, and straightened itself out.

“How many?” she asked.

“Twelve, I think. Enough for the controller.”

Jo handed me both copies. “Give Nia one she can keep.”`,
    },
    {
      id: "caught-take-10",
      number: 10,
      label: "Take 10 · 10_ELLIE_S04",
      scene: "Сцена 04 (часть 1) · Стойка диспетчера и начало радиозаписи",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "10_ELLIE_S04",
      takeDirection:
        "Play Nia direct and unsentimental, and Thomas Venn calm and businesslike. Keep the recorded radio lines clean (frequency narrowing will be added in editing), and pronounce the timestamp “two-nineteen” clearly.",
      transcript: `Nia was at the dispatch counter with a canvas bag between her boots, a lunch tin in one side pocket and a pair of house slippers in the other. I knew those slippers. They lived under the Mallow’s pilot seat. Out here, among people waiting on visitor passes, they made me look away first.

“Mercer sent you.”

“He showed me the report.”

“Did he show you the part where I wasn’t on my own boat?”

“I saw that part.”

“Good. I’d like to meet whoever went looking for me.”

I put the report on the counter and flattened it with both hands. Nia bent over to read the name, and stayed bent over it a second longer than reading takes.

“I did sign it,” I said. “Before anything was written in.”

She straightened. “And you’re telling me now because?”

“He only showed it to me this morning.”

She looked me over. “If he’d shown it to you yesterday, would I be seeing you today?”

I took too long to say yes, and we both heard how long.

Through the glass, the dispatcher, Thomas Venn, pulled off his headset and crooked a finger at Nia. She’d asked for the Mallow’s radio log the day they took her, and he’d finally dug it out of the archive. He set a little speaker on his side of the counter and pressed play.

First came his own voice, clearing the Mallow outbound just before two. Then Nia, calling in from a compressor platform outside the station. A timestamp chimed: two-nineteen.

“Can you tell Berth Six I’ll be late?” her recorded voice said. “They’ve fed me. I’m in no hurry to leave.”`,
    },
    {
      id: "caught-take-11",
      number: 11,
      label: "Take 11 · 11_ELLIE_S04",
      scene: "Сцена 04 (часть 2) · Пирог, время и разговор наверху",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "11_ELLIE_S04",
      takeDirection:
        "Articulate “two-nineteen” and “three thirty-seven” clearly. Let Nia’s remark about the pear cake sound wry and grounded, and keep Mercer’s ruling upstairs calm and firm.",
      transcript: `On the far end of the recording, somebody told her to take a second slice.

“Pear cake,” Nia said beside me. “I remember that one.”

At two-nineteen, the beacon had the Mallow out at the platform. A minute later, the report put her back at the berth, empty.

The Mallow had cleared back in at three thirty-seven. Venn stamped a copy of the log for her and showed her how to send Mercer the audio.

Nia folded the log in thirds. “I do that platform run twice a week. Or I did. My deckhand called yesterday to ask whether he should take a warehouse job. I said of course he should. Took me the rest of the call to ask what they pay.”

I gave her the spare work order. She read it through to the supervisor’s name. A smear of soup from my cuff had dried on one corner.

“You get one for yourself?”

I showed her.

“Then I’ll keep this one.”

We carried the papers upstairs together. Mercer put the Mallow on the docket for eight the next morning. Nia asked if the log alone would get her boat back.

“It puts your boat somewhere else,” he said. “But the port is still relying on a signed inspection. I’d like the person who signed it to tell me how it got into the file.”

Nia didn’t look at me. She let me answer for myself.

“I’ll tell you,” I said. “I just need the afternoon.”

Mercer gave me until the desk closed at six. In the corridor Nia set her bag down and pushed one slipper deeper inside. I thought she might ask me again, now that nobody else was around. She zipped the bag and left.`,
    },
    {
      id: "caught-take-12",
      number: 12,
      label: "Take 12 · 12_ELLIE_S05",
      scene: "Сцена 05 · Предложение юриста Лидии Хейл",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "12_ELLIE_S05",
      takeDirection:
        "Give Lydia Hale a polite, smooth, even tone—keep her volume completely steady on “They can pull your trade card” without raising her voice. Have Ellie answer after a short, weighing pause, and end quietly on the walk home.",
      transcript: `Lydia Hale, the port’s lawyer, sent for me at twenty to five. Her office had a glass shelf of little models of the station as it had been built, one ring at a time. The first one had six berths. I could have fit the whole thing in the Kite’s tool locker.

She set a release order in front of me. My hull number was printed across the top. I knew it better than my birthday.

“We can settle the berth charge,” she said. “Your buyer gets his deposit back. You withdraw your claims against the sale and sign to take her as she stands.”

“When?”

“Sign now, and I can have someone meet you at the gate.”

The best towing work went to whoever showed up right after shift change. I could make it to the service slips by then. If I called Jo, she’d come along and insist on testing the kettle before anyone else went aboard.

I found the line where I was supposed to sign.

“What about the Mallow?”

“That’s a separate matter. The inspection report goes in front of Mercer in the morning. If he lifts the hold, the sale stands and she goes to her buyer.”

“Nia sent him the dispatch log.”

“I’ve seen it. The port’s position is that dispatch times can be entered after the fact. We have an inspector’s signed statement placing the Mallow at her berth.”

“You have my signature. I was fixing a heater.”

Hale looked up from the order. She slid it an inch closer.

“You’re free to testify,” she said. “But if you tell Mercer you took money for those forms, I’ll have to refer your file to Licensing. They can pull your trade card. They can send the Kite back to the dock. Read the last line. This release is conditional until the hearing closes.”

My screwdriver was still in the Kite’s dash tray. I’d left it there the day they locked the gate, thinking I’d be back in ten minutes. I could sign. I could take the Kite home and leave Nia to her morning in Room Two.

I picked up the pen. PORT PROPERTY was printed all the way around the barrel, so you couldn’t even turn it to the good side. I put it down without signing, and it rolled into the fold of the release order.

“Can I have a copy?” I asked.

Hale made me one without asking what for.

I took it to Room Two and set it beside Mercer’s stack. He was putting the day’s papers in order. One of my fake claims had a coffee ring across it, right over the name Bottomley.

“Put me down for eight,” I said.

“Full name?”

I gave it to him. He wrote it on the list in pencil. All the way home I kept thinking how easy it would be to rub out.`,
    },
    {
      id: "caught-take-13",
      number: 13,
      label: "Take 13 · 13_ELLIE_S06",
      scene: "Сцена 06 (часть 1) · Слушание в Комнате № 2: показания Элли",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "13_ELLIE_S06",
      takeDirection:
        "Capture the quiet tension of the hearing room. Deliver “I signed them blank. I knew they were blank. I needed a controller for my tug” plainly and steadily, then hold roughly 1.5 to 2 seconds of silence right after “for my tug” before continuing.",
      transcript: `In the morning somebody had wedged the hearing room door open with a rubber boot. The room smelled of wet coats. I counted seats on the public side and stopped when I got to Jo. She raised two fingers. I raised two back, and only then noticed I was still wearing my orange work gloves. I clipped them to my belt. The little snap sounded like I’d shut a toolbox in a church.

Nia sat at the end of the table with her bag between her feet. When Mercer called my name I moved up next to her. The microphone had a yellow light on it. I waited for it to turn green, and behind me people began to shift in their seats.

“Yellow means it’s on,” Mercer said.

“Right. Ellie Ward.”

I put my thumb over the signature at the bottom of the inspection report. Hale asked me to move it.

“Is that your signature?”

“Yes.”

“And you say this inspection never happened?”

“I didn’t do it.”

Mercer leaned toward his microphone. “Tell me how you came to sign the report.”

I’d practiced this with Jo in her kitchen. We’d agreed I should open with being eighteen now and having been seventeen when I signed. Both things were true. Sitting there, I could hear how it would sound if I said that first.

“I signed them blank,” I said. “I knew they were blank. I needed a controller for my tug.”

In Jo’s kitchen, that was where the kettle had gone off. In the hearing room nothing did. Out in the corridor, somebody dragged the boot a little farther across the floor.

“A man from Dock Services paid me at the end of a shift. He had the forms on a clipboard. He’d lift the bottom of each page with his thumb so I could reach the signature box. After a few, I told him he could take his thumb away. I knew where the box was.”

Mercer asked whether I could identify him. I could pick him out of a crowd. I’d never read the name on his badge. Then he asked how many sheets, and I said twelve, probably, and somebody behind me sucked in air through their teeth.

“Thank you,” he said. “Stay where you are.”

I’d been gripping the underside of my chair. I made myself let go.`,
    },
    {
      id: "caught-take-14",
      number: 14,
      label: "Take 14 · 14_ELLIE_S06",
      scene: "Сцена 06 (часть 2) · Слушание: улики и решение Мерсера",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "14_ELLIE_S06",
      takeDirection:
        "Articulate “two-nineteen” clearly when discussing the platform beacon. Keep Hale procedural and Mercer fair and decisive. At the very end, deliver Mercer’s “Chief.” quietly, under his breath, with no smile in his voice.",
      transcript: `He played the dispatch recording. Hale asked about the time stamps. Venn had sent a note with the log explaining which entries he’d typed himself and which the platform beacon had stamped automatically, and the beacon had picked up the Mallow at two-nineteen. Mercer laid my work order beside the inspection report and asked Hale whose inspection the port was relying on now. She turned the report over to the blank space for a second signature. Then she turned it back. She asked for ten minutes to call her office.

We got nine. She came back and laid three more inspection reports on the table, every one of them signed with my name. “The port has located other reports bearing the same signature,” she said, “and has no objection to their review.”

Mercer called the owners up by hull number. A woman with a cracked phone showed photos of her tug lashed to a contractor’s barge on the day it had supposedly been inspected. A man two seats down held up a tow receipt in a plastic sleeve. I’d skinned two knuckles replacing his battery last winter. He’d paid me before I even got the panel back on.

My signature was on his report, too.

Mercer canceled the sales in the disputed batch. The port would hold the rest of the boats where they were until he had been through every seizure record, one at a time. He cleared the Mallow for release that morning. The inspection was the only reason the port had given for keeping her, and Hale agreed to sign the release right there.

Nia got her bag up onto her shoulder, then sat back down with it when Mercer turned to me.

“Your sale is canceled, Ms. Ward. The berth charge is still open, and I need the original records from your impound. The Kite stays in the dock.”

I looked at the clock. Shift change was in twelve minutes. I’d been keeping track without realizing it.

“Can I get my tools out of her?”

“Have the attendant go with you. Anything else?”

I shook my head. He switched off my microphone himself. When I stood, the badge Jo had stuck on my jacket caught the edge of the table and dropped into his lap. He read it. Then he handed it back with a perfectly straight face and said, “Chief.”`,
    },
    {
      id: "caught-take-15",
      number: 15,
      label: "Take 15 · 15_ELLIE_S07",
      scene: "Сцена 07 · Два причала и новый заказ",
      roleLabel: "ELLIE",
      roleKind: "primary",
      exportStem: "15_ELLIE_S07",
      takeDirection:
        "On “Tell them I’m working again,” let Nia finally allow herself a quiet exhale of relief. Bring brisk forward motion to the walk along the slips, and deliver Ellie’s final line “Where do I catch the ride?” with lively curiosity.",
      transcript: `Nia found her keys in a paper envelope at the impound gate. She shook it once, heard them, and shut her eyes. Then she went down the ramp with her bag bumping her knee while the attendant went to find a ladder.

The Mallow’s engine caught on the second try. Nia rolled down her window and held one slipper up on the sill so I could see it. I held up the badge. She put the slipper away and called dispatch.

“Mallow, you’re clear of the berth,” Venn said. “Good to hear you.”

“Anybody out at the compressor platform this morning?”

“I can ask.”

“Tell them I’m working again.”

She pulled out slowly. There were eleven days of dust on the ledge under her window, and I watched her exhaust stir it. Then the attendant whistled me over. He held the ladder while I climbed up into the Kite and collected my tools. The screwdriver came last, from the dash tray. The handle was still tacky where it had sat in a ring of spilled tea.

I’d spent the last of my tram fare that morning, so I walked the long way around to the service slips, shifting the tool roll from one shoulder to the other the whole way. My phone buzzed. Nia had sent me a job through the tug owners’ co-op: a salvage crew wanted an electrical tech to check the condition of a ship. Day rate, ride out included. In the note she’d written that she’d watched me get a burned-out deck winch running again in a crosswind. As I remembered it, she’d also watched me drop my lunch into the winch housing. She had left that part out.

The ship’s file ran to six pages. On the last one, under DISMANTLING, somebody had stamped PAID IN FULL two years ago.

I called the number on the order.

“Am I looking at the right file?” I asked. “It says you paid to have this ship cut up.”

“Yeah,” the woman said. “That’s why we’d like you to go look at it.”

I set the tool roll down between my feet. A tram slid past, its windows full of warm yellow light, somebody going home in every other seat.

“Okay,” I said. “Where do I catch the ride?”`,
    },
  ],
};
