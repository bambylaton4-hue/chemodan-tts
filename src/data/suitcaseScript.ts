import { ModelOption, ProjectScript, VoiceOption } from "../types/voiceover";

export const VOICE_OPTIONS: VoiceOption[] = [
  {
    id: "Achird",
    label: "Achird",
    roleFit: "Warm, mature male voice with light theatricality (Sharp)",
    gender: "Male",
  },
  {
    id: "Algenib",
    label: "Algenib",
    roleFit: "Deep, gravelly, dry-witted baritone male narrator",
    gender: "Male",
  },
  {
    id: "Kore",
    label: "Kore",
    roleFit: "Recommended · Composed, observant female narrator",
    gender: "Female",
  },
  {
    id: "Zephyr",
    label: "Zephyr",
    roleFit: "Lighter, conversational female narrator",
    gender: "Female",
  },
  {
    id: "Puck",
    label: "Puck",
    roleFit: "Measured, natural male reading voice",
    gender: "Male",
  },
  {
    id: "Charon",
    label: "Charon",
    roleFit: "Deep, unhurried male reading voice",
    gender: "Male",
  },
  {
    id: "Fenrir",
    label: "Fenrir",
    roleFit: "Gravelly, matter-of-fact male reading voice",
    gender: "Male",
  },
];

export const MODEL_OPTIONS: ModelOption[] = [
  {
    id: "gemini-3.8-flash-tts",
    label: "Gemini 3.8 Flash TTS",
    summary: "Recommended · Expressive voice design & nuanced dialogue shifts",
  },
  {
    id: "gemini-3.1-flash-tts-preview",
    label: "Gemini 3.1 Flash TTS Preview",
    summary: "Preview TTS fallback model with Zephyr & style directions",
  },
  {
    id: "gemini-3.8-flash-lite-tts",
    label: "Gemini 3.8 Flash Lite TTS",
    summary: "Fast, steady pacing for multi-take audiobook consistency",
  },
];

export const SUITCASE_SCRIPT: ProjectScript = {
  id: "suitcase-intervention",
  title: "My Brother Brought a Suitcase to His Own Intervention",
  subtitle: "American English · 12 Takes · Single-Speaker Audiobook",
  language: "en-US",
  wordsPerMinute: 150,
  fileSlug: "Suitcase",
  setupInstructions:
    "Use single-speaker output. Audition Take 01, select a voice, and keep the same voice and model across all 12 takes for consistent mic distance and tone. Directions are passed in the speechMetadata style field while the verbatim transcript is spoken.",
  editingNotes:
    "Add suitcase catches and telephone color in the mix. Leave about 1.5 seconds of room tone after Mrs. Bell's door closes, then one bell before Claire answers. Hold a short tail of room tone after Mom's final line.",
  globalDirections: `Synthesize a single-speaker audiobook performance in natural American English (en-US). Use the selected female voice as Claire, the first-person narrator. Sound close, observant, and restrained. Speak at a steady conversational pace, roughly 145–155 words per minute, with natural breaths. Let ordinary actions and short pauses carry the tension. Avoid a trailer voice, exaggerated suspense, sobbing, or a sentimental delivery.

Keep the same voice, accent, pace, and mic distance across all takes. Distinguish dialogue with small changes of rhythm and emphasis. Ray is tired and matter-of-fact. June is quick and defensive. Mom is clear and quietly authoritative. Mrs. Bell is composed, even when it costs her effort. Read the dialogue in the same selected voice. Keep the recording dry and intelligible. Leave telephone filtering, music, and sound effects for editing.

Read only the transcript verbatim and in order. Do not read labels, directions, or any extra introduction.`,
  takes: [
    {
      id: "take-01",
      number: 1,
      label: "Take 01",
      scene: "Scene 1",
      takeDirection:
        "Start immediately. Deliver Ray's line about Mrs. Bell's ring plainly. Let the reactions around the table sit for a beat.",
      transcript: `We told my brother he had until Sunday to get his things out of Mom’s house. He set his suitcase on the table and said, “Then somebody better give Mrs. Bell her ring back.”

The suitcase had two catches. He opened the one nearest him and left the other closed. June lowered her hand into her lap.

I remember that in order because I had spent the drive putting things in order. First I would tell Ray that this came from all of us. Then I would tell him he could stay through Sunday. I had written those two sentences on the back of a pharmacy receipt and put it in my coat pocket. There had been a third about how much we loved him. I had crossed it out because it looked bad next to a deadline.

Mom was at the head of the table in her good cardigan. She’d asked June to bring it down from the bedroom because she thought we were going to have this conversation like adults. A loose white thread stuck out of one cuff. She had been winding it around a finger until Ray came in. Now she let it hang.

“What ring?” I said.

Ray looked at June. She picked up her mug with her left hand. June is right-handed. I know that because she used to sit beside me at breakfast, and if we both reached for the butter she would get me with her elbow.

“Show her,” he said.

June put her right hand palm down beside the mug. The ring was on her thumb. A dark green stone sat in a gold setting that came up higher on one side. I’d seen it at Christmas. She’d kept turning her hand toward the light above the stove while I looked for a clean knife for the pie.

“He said he bought it,” June said.

“I said I got it at a sale.”

“Which is where people buy things.”

Ray opened the other catch.`,
    },
    {
      id: "take-02",
      number: 2,
      label: "Take 02",
      scene: "Scene 1",
      takeDirection:
        "Keep the inventory concrete. Soften slightly when Ray attends to Mom's tea, then return to Claire's observing tone.",
      transcript: `There was a gray dish towel folded on top of everything. Mom recognized it before I did. She said, “You could have asked me for a rag.”

He took the towel out. Under it were a small silver clock, a pair of binoculars in a zipped case, and a child’s red mitten with a gold chain curled inside it. Each thing had its own space. I had expected the contents to tumble forward when he tipped the case toward us. Nothing moved.

“Is all that from her house?” I asked.

“Her father’s apartment. The clock and the chain are. The binoculars are from a different job.”

Mom leaned forward, then stopped. Her new hip had rules about leaning forward that none of us remembered until she was halfway there.

“Don’t touch anything yet,” she said. “Where’s the lady’s number?”

June looked at me.

“Why would I have it?” I said.

“Because she came here Tuesday,” Mom said. “And I gave her your number.”

I had spent most of Wednesday complaining about a missed call from an unknown number that had come while I was in the pharmacy. There had been a message. I remembered the machine asking if I wanted to save it and my thumb choosing delete. At the time all I’d heard was the woman's name and a request to call her back. People were always calling while I stood at that particular counter. It was where they made you wait while they checked what your insurance actually covered.

Ray stood up as if to get something. June flinched. All he did was go to the counter, put the kettle on, and dip a spoon into Mom’s mug to see if she’d left the tea bag in. He took it out and set it on a saucer. She hates tea if it gets dark enough that you can't see the spoon.

I watched him do it. That was the trouble with trying to imagine the house without Ray. Every few minutes he did something you’d have to remember to do yourself.`,
    },
    {
      id: "take-03",
      number: 3,
      label: "Take 03",
      scene: "Scene 2",
      takeDirection:
        "Let the Christmas memory move at conversational speed. Keep the exchanges about the ring casual.",
      transcript: `The first estate job was supposed to last a week. Ray took it in November, when the man who did deliveries for the hardware store wanted his truck back. A woman named Bonnie managed three apartment buildings across town. She knew which families needed somebody to carry a dresser downstairs and which needed somebody to empty a place by the end of the month. If a family called her, she gave them Ray’s number.

He was good at the work. I mean there were things he was actually good at. He could get a sofa out without scratching the frame of a door. He knew when to ask somebody whether a jar full of buttons should go in a box marked keep. Once he drove back across town with a wooden spoon because a woman had remembered her husband used it to stir the gravy. She’d left a message at ten at night. He took the spoon before breakfast.

Mrs. Bell’s father had lived on the third floor of one of Bonnie’s buildings. No elevator. Mrs. Bell worked mornings at a school and had taken a few days off to sort things. By the time she hired Ray, she had split the apartment into things she wanted, things people had come to collect, and things he could take away. The first group went on a list. There was a ring in a shallow kitchen drawer. Also a box of snapshots and a little clock her father had carried from house to house and never once put a battery in.

I found out about the list that night. The ring, I’d known since Christmas.

We had gathered in Mom’s living room because the kitchen was cold around the baseboards. June gave me gloves with a strip of leather across the palms so I could still drive. I gave her a grocery gift card, which she tried to hand back because she knew approximately what was in my checking account. Ray handed her a small white box, the kind a grocery-store bakery gives you a single cookie in.

There was cotton inside it, and there was the ring.

It was too big for every finger except her thumb. She worried it almost fit there, which was June’s way of saying she had already decided to keep it. She turned it. The underside of the setting had a little crescent where gold of a lighter color had been added.

“Somebody fixed it,” I said.

“They did a nice job,” she said.

Ray stood in the doorway eating pie off a paper plate. When June asked whether he could afford it, he said, “I can afford what I gave you.”`,
    },
    {
      id: "take-04",
      number: 4,
      label: "Take 04",
      scene: "Scene 2",
      takeDirection:
        "Play Claire's admission about the money as a plain recollection. Leave a short pause after Ray says “It hasn't.”",
      transcript: `He had left the paper plate on the washing machine because I took a call from the aide who was supposed to come the following Monday. Tina said she was sorry to call on Christmas. She had an opening, but she couldn’t keep it open for us past the weekend. Mom had been coming home from rehabilitation in stages. First she could come home for four hours if somebody was there. Then for supper. Then she came home with a list of exercises and a walker that folded up small enough to fit behind the passenger seat of my car. We could cover most of what she needed between us. Most turned out to cover fewer hours than it sounded like.

I told Tina to put us down. Then I went into the laundry room and looked at my account.

Ray came in to get his plate. I told him I thought I might have promised somebody money I didn’t have. He set the plate down again. He asked how much. I said two hundred and eighty, because that was the amount I had promised by Monday, although it wasn’t the amount I needed.

He unbuttoned his coat and took folded bills out of the inside pocket. He counted them twice. Then he gave me three hundred and said I could keep the other twenty for gas.

“I thought that job hadn’t paid,” I said.

“It hasn’t.”

He said it easily. An ordinary sentence about one job among a number of others. I could have asked which one had. Instead I called Tina back from the laundry room and told her that I’d found the money.

In the family chat, June sent a row of hearts. I let those stand through Christmas. I let them stand when Ray gave me more money three weeks later. By then I knew exactly what kind of gratitude I could buy with his money without spending any of mine.`,
    },
    {
      id: "take-05",
      number: 5,
      label: "Take 05",
      scene: "Scene 3",
      takeDirection:
        "Keep the phone conversation clear. Allow a brief silence after “I threw it out,” then let Mrs. Bell's next question come naturally.",
      transcript: `June said Mrs. Bell had come to the house when she and Mom were having lunch. She had brought a photocopy of the list and a picture of her father holding a fish. The fish was smaller than his hand. He’d held it close to the camera, and the ring and the fish were sharper than his face.

“What did you tell her?” I asked.

“That there were a lot of rings like it.”

June looked down at her thumb again. There was a white line where the ring had been because she had managed to get it off without any of us seeing. It lay on the table now, on the skirt of light from the lamp.

“She pointed to the repair,” June said. “In the picture.”

Mom asked, “Did you know then?”

“I knew there probably weren't a lot like it.”

The kettle clicked off. Ray didn’t move.

June told us she had called him after Mrs. Bell left. She said he had let it ring out. Then she had called me and said we had to do something about him. I remembered that call. I had been getting into my car and had set a cup on the roof. Halfway home, I remembered the cup. I didn’t remember her saying one word about the woman with the fish.

“You said she’d threatened to call somebody,” I told her.

“She did. She said she’d call me again.”

June’s mouth moved after she said it. I think there was supposed to have been a laugh.

Mom got the number from a card on top of the refrigerator. She asked if I would make the call. I took my phone out and went to the back hall. It was the only place in the house where nobody could have seen my face. You could hear everything from there.

Mrs. Bell answered on the second ring.

I said my name and said Ray was my brother. I told her we’d only just heard about the ring and we wanted to get it back to her as soon as possible.

“Is the picture box there?” she asked.

I looked through the doorway. Ray was standing with his back against the sink.

“There are a few things here,” I said. “If you tell me what it looks like, I can see.”

“It says TOMATOES on the side. Cardboard, with the hand holes. The one thing I asked him to leave at the apartment until I could get somebody to help me downstairs.”

I repeated the word tomatoes. Ray shut his eyes. I put the call on speaker, held the bottom of the phone toward him, and said, “Is the box in the truck?”

“No.”

“Where is it?”

“I threw it out.”

I reached for the speaker button. My thumb hovered there. She had heard him, and the rest of us could hear what she asked next.

“Were the pictures in it?” she asked.

Ray looked at the floor next to my feet. There was a green sock there. One of Mom’s. A good deal of what I remember about that night has a sock in it.

“Yes,” he said.`,
    },
    {
      id: "take-06",
      number: 6,
      label: "Take 06",
      scene: "Scene 3",
      takeDirection:
        "Give Mrs. Bell room to finish the story about the photograph. Keep the emotion contained and the details clear.",
      transcript: `Mrs. Bell asked when. He told her. She asked if the building still had the dumpster it had had in December. He said he hadn’t used the building dumpster. Then she went quiet. I could hear voices through a wall at her end, somebody asking if there was enough ice. I said her name because I thought she might have set the phone down.

“I’m here,” she said.

I said we had the ring. I said it again because it was the only thing I had that might help.

“I know you have the ring. Your sister showed me her hand. She thought she was showing me the difference.”

Once when I was nine, June had borrowed my red sweater for a school trip and it came back with a hole in it. She held the sweater up to the light so I could see that it was a small hole. I remember being more angry at the light than I was at the hole. I had wanted her to take it seriously without my having to make it bigger.

Mrs. Bell said, “There was one of my dad washing dishes. A long time ago. He was trying to get the water to run into his sleeve to make my son laugh. My son’s in that picture too, leaning on the counter. He’s the same height as my dad now.”

I couldn't think of anything to say.

“I know it doesn’t sound like much,” she said.

“It does,” I said, too quickly. Then I said, “I’m sorry. I don’t have a way to get it back.”

“No,” she said. “I don’t suppose you do.”

She said she would come in the morning for the ring. She gave me a time and asked if Ray would be there. I said I didn’t know yet and would find out. She hung up before I could say we were a good family, which was the next thing I thought of saying.`,
    },
    {
      id: "take-07",
      number: 7,
      label: "Take 07",
      scene: "Scene 4",
      takeDirection:
        "Give “From Ray” its own beat. Read the amounts cleanly and let the silence that follows register.",
      transcript: `Ray had moved the suitcase off the table. The tea kettle was still warm. I put both of my hands on it and took them away when I saw what I was doing.

“Why’d you throw the pictures out?” I asked.

He picked up the gray towel. He folded it into a smaller square, once and then again.

“I’d told Bonnie the place would be ready by Friday. I was there Friday night. The woman had already come once, and she said she was coming back. I was tired of going up and down.”

“You could’ve called her.”

“Yes.”

“Did you know what was in it?”

“Yes.”

He put the towel down. That was his whole answer, and I hated him for it. I had been hoping it would turn out he’d thought they were the kind of old slide trays nobody keeps. Or that the bottom had given out in the rain. I was still shopping around for a version of the story that made him less responsible. He’d saved me the time, and I hated him for that too.

June pulled her chair back.

“Where are you going?” Mom asked.

“I’m getting my purse. I can pay her.”

“For what?”

June opened her mouth.

“For what?” Mom asked again.

June sat back down. Mom asked me to pull the kitchen drawer open. The one under the dish towels stuck if you took it straight out. I pulled up on the handle the way Ray did and found a narrow notebook with a blue elastic around it.

Mom had kept accounts that way since we were little. Each of us got a column. If we'd paid for something directly, she wrote the store or the person beside the number. If we’d given her cash, she wrote cash. The notebook smelled church-basement damp, even though she'd never taken it out of the house.

“January,” she said. “The page with the corner turned.”

I opened it. Ray’s column went down past everybody’s. He had bought the little bars with oatmeal in them that she could eat when the pills made her sick. He had paid Tina three Fridays when I thought she didn’t come on Fridays. There was a plumber’s name next to forty dollars. Mom said that was for putting back the rail by the downstairs toilet after the wall gave way. She had written small enough to leave room for more.

In my column, there were two entries with something written sideways beside them.

“Read it,” Mom said.

I read the first amount. Three hundred dollars. I read the second. Two hundred.

“What else?”

“From Ray.”

Nobody said a word. Outside a car turned in too close to the house, and the tires popped a couple of stones against the window well.`,
    },
    {
      id: "take-08",
      number: 8,
      label: "Take 08",
      scene: "Scene 4",
      takeDirection:
        "Keep the accounting and the list practical. Let Mom's ownership of her notebook come through in the firmness of her voice.",
      transcript: `“Why did you put it in my column?” I asked.

“Because you handed it to me.”

I looked up at her.

“I wrote where it came from,” she said. “I thought you’d want to know how much you owed him.”

“I told everybody I paid.”

“I know.”

She said it without looking at June. She took the notebook from me and rubbed the turned corner with her good thumb. Mom could make a piece of paper smooth that way. She could also rub it until it tore. It depended how long she’d been thinking.

Ray said, “I did pay some of that out of my own pocket.”

Mom looked at him then. “Which part?”

He came back to the table. He pulled the notebook nearer and put a finger on one line, then another. There was money from moving a piano, money from Bonnie, money he couldn’t remember. He said the first three hundred I’d taken had come out of money from selling some things out of the Bell apartment. He named a lamp I'd never seen and a set of tools. He said he'd had permission to sell neither. The second two hundred, he said, was probably from the same money. He wouldn’t say he was sure.

June said, “So how much do we give back?”

The way she said we made me want to ask when I had joined. But there I was, with my hand flat on the notebook, holding it still while Ray counted.

Mom said, “You can start by writing down what you took.”

Ray closed his eyes again.

“On a different piece of paper,” she said. “That’s my book.”

I fetched the yellow pad from beside the telephone. Ray wrote the date at the top. He crossed out the date and wrote the year beside it. He started with the clock. He could remember the apartment number but not the day of the month. I asked him to leave a space for what he didn't know. He said he could give me a plausible day. I said leave a space.

June took a picture of the ring with her phone before putting it into the little white bakery box. She did it carefully, beside the photograph Mrs. Bell had left. When she went to put the lid on, she stopped.

“She’ll want to see it first,” June said.

She set the lid underneath.`,
    },
    {
      id: "take-09",
      number: 9,
      label: "Take 09",
      scene: "Scene 5",
      takeDirection:
        "Let Mom's question about who stays land in a short pause. Claire's answer should be simple and unceremonious.",
      transcript: `Ray took the suitcase upstairs, and the little wheels made a noise on every tread. It was the kind you could hear from the sidewalk if the front window was open. Mom sat at the table until he came down again. She'd pulled the white thread all the way out of the cuff. It lay in one curved piece by her spoon.

Ray said he could sleep in his truck. June told him there was a room at the motel on the highway. She knew because she had looked. He said he hadn’t asked her to look. She said she knew that.

“I asked you to look,” Mom said.

Ray stopped winding the phone charger around his hand.

Mom told him she wanted him to go somewhere else that night. She said she had spent two days hoping he would give her a different answer about the ring. She hadn’t wanted to call June until after he’d come home Tuesday. She said she had sat in the kitchen and asked him outright whose it was, and he had turned on the television. He'd turned it up twice.

“I was going to tell you,” Ray said.

“I’m telling you now,” she said.

He nodded once. He picked up the charger again and put it in his pocket.

She said, “Who’s staying with me?”

There was a key turning in the lock next door. We heard their dog begin to run before their door was open.

June said she would stay until ten, but she had to be at the bakery at four. She said it as though it was an offer she had just thought of and not the first thing she'd been calculating since she got there. I had work too, though nothing would happen if I missed the first hour except somebody would have to move a meeting. I started to say where I had left my laptop. Then I thought of the name of the woman who had been waiting in the apartment for somebody to help her with her father's pictures. There would be a reason why she'd had to leave. She hadn't told me what it was. I'd never asked.

“I can stay,” I said.`,
    },
    {
      id: "take-10",
      number: 10,
      label: "Take 10",
      scene: "Scene 5",
      takeDirection:
        "Slow slightly as Mom gets her feet down. Allow a little waiting without stretching every sentence.",
      transcript: `Ray looked at Mom instead of at me. “Show her how you do it,” she said to him.

He walked me to the bedroom. At the door he pointed with one finger. The night-light plug was half hidden behind the dresser. On the far side of the bed was a dish with an elastic band around a plastic alarm button. Mom could press it if she needed help getting to the bathroom. If I heard it ring twice, she'd already decided I wasn't coming and would try to get up by herself.

“Why twice?” I said.

“Ask her.”

He showed me how to put the walker within reach without placing it where she would knock it over with her foot. He had put a piece of masking tape on the floor. I rolled a wheel to the tape.

“Little farther,” he said.

I rolled it a little farther. He checked that both the brakes held. Then he asked Mom if she wanted him to leave the hall light on.

“Claire can do that,” she said.

He stood in the doorway for a second. She was sitting on the bed, tugging the toe of one sock because the seam was bothering her. He didn't step forward. He said, “Good night, Mom,” like he always did, from the other side of the room because once she was in bed she didn't like anybody to lean over it.

In the front hall I heard him set the suitcase down. Then I heard the buckle on the bag’s strap strike the floor. He got his jacket from the closet and took the small paper truck key tag off the hall peg. He had left the hard case and everything in it beside the kitchen table. June had given him a soft bag for his clothes. The zipper didn’t close, and I could see the corner of a folded shirt through the gap.

“You coming back at nine?” I asked.

“Do you want me to?”

“She asked if you’d be here.”

“I’ll be here.”

He went out. I heard the suitcase bump once down the porch step and then I heard his truck starting. I went around the house and turned off the lights except the one in the hall.

When Mom rang the bell a little after midnight, I turned on the bedroom light all at once. She ducked her head. I said I was sorry. The next time I put my hand over the switch and waited until she'd opened her eyes, and then I asked if she wanted the little lamp. She said yes. I went to move the walker and she caught my sleeve.

“Let me get my feet down first.”

I stood with both hands loose at my sides while she moved herself an inch and then another. Without the light pouring down on us, there was room to wait. After a moment she let go of my sleeve and asked me to put my hand where she could find it.`,
    },
    {
      id: "take-11",
      number: 11,
      label: "Take 11",
      scene: "Scene 6",
      takeDirection:
        "Keep the morning scene practical and quiet. Ray's account of taking the ring should sound direct.",
      transcript: `In the morning it snowed just enough to make the grass look dirty. I put a pan under the place in the gutter where the drips hit the front step. Ray came through the gate carrying two paper cups. He held one out to me.

“I’m making coffee,” I said.

“This is for Mom.”

I stepped aside so he could give it to her.

He had shaved and cut himself underneath his jaw. I told him there was toilet paper on the cut. He took it off. It had been a long time since we had stood face to face and had so little to say that we could talk about his shaving.

While Mom drank her coffee, Ray and I went over the yellow pages. The list had grown overnight. Ray had called me after one and said he'd remembered a second job and a box of hand tools he'd brought home from it. I heard the motel heater cutting in behind him. I asked if he wanted me to write down the things he remembered. He said he was writing them himself, but he wanted somebody else to know about them before he had a chance to forget again.

Now he put his pages beside mine. We read them together. A few descriptions matched. Some he had remembered better after he wrote them down. There were things he could return and things he would have to tell people he couldn’t return. I asked him who had hired him for each job. When he didn't know how to get in touch with somebody, he wrote Bonnie's name in the margin. We agreed he would go to her that morning. I said I would go if he asked me to. I said I would tell her the same things I was going to tell Mrs. Bell.

Mrs. Bell pulled up at nine precisely. June had dropped off sweet rolls on her way to the bakery. I’d put them on a plate in the middle of the table. When Mrs. Bell came in I moved them out of the way. She was wearing a yellow raincoat that looked big until she took it off and I saw the thick sweater she had put on underneath.

She stood beside the chair she had sat in Tuesday. She asked if she could see the ring. June's box was at the end of the table, on its lid.

Ray picked it up and held it out. He told her he had taken the ring out of the drawer after she’d gone downstairs. He said the clock was there too. She asked him to put the box in front of her.

He did. She reached into it with a finger and turned the ring until the lighter piece of gold was facing up. Then she took a small plastic bag from her coat pocket. She put the ring in the bag and pressed along the seal. I’d seen people do that with lunch. It made a soft sound, nearly nothing.

“He caught it in a window once,” she said. “My dad. He was painting. I told him he ought to leave it off while he worked.”

Ray was still holding the empty bakery box. He put it down.`,
    },
    {
      id: "take-12",
      number: 12,
      label: "Take 12",
      scene: "Scene 6",
      takeDirection:
        "Claire names what she did without pleading. Keep the final exchange intimate. Let Mom's last line settle without an added spoken ending.",
      transcript: `I gave Mrs. Bell a copy of the page with her father's things on it, plus my name and number. She read it standing up. At the bottom I had written that I’d taken money from Ray on Christmas Day and again in January. I’d written the two amounts and what he'd told me about where they came from.

“Did you know he stole it?” she asked.

“I knew he said he hadn’t been paid for the job. I asked that much. When he gave me money again I didn’t ask.”

“Did you know it was my father’s money?”

“No. I didn’t know who it was from.”

Mrs. Bell stood very still. I wondered if I had once again put together a sentence that was true as far as it went and stopped it in the exact place that suited me.

“I told my family it was mine,” I said. “Both times.”

She looked down at the page again. “Can I keep this?”

“Yes.”

She folded it in half and tucked it into her coat pocket, then reached into the suitcase and lifted out the clock. Ray asked if she wanted the chain in another bag. She said she did. I got one from the kitchen drawer. I had to lift the handle to open it. It worked like it always did.

Mrs. Bell had brought a fabric grocery bag. I held it open while she put the clock inside. Ray asked if she wanted him to carry it. She said, “I got it.” Then she looked at the photograph of the fish on the table and, after a moment, put that in the bag too.

“Will you call me if you remember anybody who might have kept a picture?” she asked him.

“Yes,” Ray said.

She pulled up the zipper of her coat. She said she hadn't decided what she would do yet. I thought she meant with the page I'd given her. Perhaps she did. She took the bag outside, and I held the door until she was past the pan under the gutter.

Across the room the little bell went once. I heard Ray get to his feet. I said, “I’m here,” without turning around. I had meant to say it to him. I heard Mom answer from the bedroom.

“Take your time,” she said. “I haven’t got my feet down yet.”`,
    },
  ],
};
