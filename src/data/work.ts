// Your videos. Each entry is one card; `parts` holds one video, or two for a series.
//
// Video files live in /public/videos (made by scripts/make_media.py):
//   src:    "/videos/<slug>.mp4"   web copy (720p)
//   poster: "/videos/<slug>.jpg"   still frame shown before playing
// To use a YouTube upload instead, set `youtube: "VIDEO_ID"` on a part.

export type Category = "story" | "3d" | "explainer" | "music";

export type Part = {
  label: string;
  src: string;
  poster: string;
  duration: string;
  youtube?: string;
};

export type WorkItem = {
  slug: string;
  title: string;
  category: Category;
  label: string; // style tag on the card
  badge?: string; // yellow tag on the card
  wide?: boolean; // 16:9 video
  summary: string;
  brief: string;
  did: string[];
  tools: string[];
  specs: { value: string; label: string }[];
  parts: Part[];
};

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "story", label: "Stories" },
  { id: "3d", label: "3D" },
  { id: "explainer", label: "Explainers" },
  { id: "music", label: "Music" },
];

const v = (slug: string, duration: string, label = "Watch"): Part => ({
  label,
  src: `/videos/${slug}.mp4`,
  poster: `/videos/${slug}.jpg`,
  duration,
});

export const work: WorkItem[] = [
  {
    slug: "jesus",
    title: "Jesus: the whole story",
    category: "story",
    label: "Stick-figure story",
    badge: "Part 1 + 2",
    summary: "140 shots, 40+ characters, and a cliffhanger into Part 2.",
    brief:
      "Tell the whole life of Jesus to a scrolling audience, keep them watching to the end, and send them on to Part 2.",
    did: [
      "Wrote a shocking-but-true hook and both scripts",
      "Designed 40+ stick characters and new poses: praying, blessing, carrying the cross",
      "Drew every set and prop as 2D vector art: Bethlehem, the temple, Pilate's palace, the tomb",
      "Timed 140 shots to the voiceover, word by word",
      "Kept the crucifixion non-graphic: silhouettes against a red sky",
      "Sound effects only, mixed to −14 LUFS",
    ],
    tools: ["Remotion", "Python", "ElevenLabs", "Claude"],
    specs: [
      { value: "140", label: "shots" },
      { value: "2", label: "parts" },
      { value: "9:16", label: "1080×1920" },
      { value: "−14", label: "LUFS" },
    ],
    parts: [v("jesus-part-1", "2:18", "Part 1"), v("jesus-part-2", "2:48", "Part 2")],
  },
  {
    slug: "leper-king",
    title: "The Leper King",
    category: "3d",
    label: "3D animation",
    summary: "76 animated Blender shots: battles, crowds and moving cameras.",
    brief:
      "Tell the true story of Baldwin IV, the boy-king with leprosy who beat Saladin at sixteen, in a blocky game-style look.",
    did: [
      "Built the characters, horses and medieval Jerusalem in Blender for this video",
      "Animated all 76 shots: walking, riding and fighting, with dolly and orbit camera moves",
      "Hook in the first line: “This king couldn't feel pain.”",
      "AI voiceover with word-timed captions and sound effects",
      "Passed all 13 automated quality checks: loudness, pacing, captions",
    ],
    tools: ["Blender", "Remotion", "ElevenLabs", "Python"],
    specs: [
      { value: "76", label: "animated shots" },
      { value: "2:03", label: "length" },
      { value: "9:16", label: "1080×1920" },
      { value: "−14", label: "LUFS" },
    ],
    parts: [v("leper-king", "2:03")],
  },
  {
    slug: "napoleon",
    title: "Napoleon: the whole story",
    category: "story",
    label: "Stick-figure story",
    badge: "Part 1 + 2",
    summary: "Bullied at school, chased by rabbits, and exiled twice—told in 139 shots.",
    brief:
      "Cover Napoleon's full rise and fall across two fast-paced shorts, from Corsica and Toulon to burning Moscow and Waterloo.",
    did: [
      "Hook: “The kid everyone bullied grew up to conquer half of Europe.”",
      "139 shots across Part 1 (72) and Part 2 (67), built with the reusable 2D film engine",
      "Custom props and sets: Toulon harbor, Egypt, Austerlitz, charging rabbits, burning Moscow and Waterloo",
      "Part 1 ends on the Russian invasion cliffhanger leading straight into Part 2",
      "Word-by-word captions and sound effects, mixed to −14 LUFS",
    ],
    tools: ["Remotion", "Python", "ElevenLabs", "Claude"],
    specs: [
      { value: "139", label: "shots" },
      { value: "2", label: "parts" },
      { value: "9:16", label: "1080×1920" },
      { value: "−14", label: "LUFS" },
    ],
    parts: [v("napoleon-part-1", "2:48", "Part 1"), v("napoleon-part-2", "2:35", "Part 2")],
  },
  {
    slug: "santa",
    title: "The real Santa Claus went to jail",
    category: "3d",
    label: "3D clay story",
    summary: "The true history of Saint Nicholas—secret gold, Roman prison, and stolen bones.",
    brief:
      "Retell the surprising real history behind Santa Claus in under 90 seconds using a tactile 3D clay-puppet style.",
    did: [
      "Hook: “The real Santa Claus went to jail. And after he died, sailors stole his bones.”",
      "38 animated 3D clay-style puppet shots rendered in Three.js and Remotion",
      "Custom lighting, shallow depth-of-field camera moves and medieval stone sets",
      "ElevenLabs voiceover timed word by word with captions and sound effects, mixed to −14 LUFS",
    ],
    tools: ["Three.js", "Remotion", "ElevenLabs", "Python"],
    specs: [
      { value: "38", label: "shots" },
      { value: "1:23", label: "length" },
      { value: "9:16", label: "1080×1920" },
      { value: "−14", label: "LUFS" },
    ],
    parts: [v("santa", "1:23")],
  },
  {
    slug: "alexander",
    title: "Alexander the Great",
    category: "story",
    label: "Stick-figure story",
    badge: "Part 1 + 2",
    summary: "Never lost a battle. Dead at thirty-two. Told in two fast parts.",
    brief:
      "Make a world conqueror's life fun to watch, with a hook strong enough to carry a two-part series.",
    did: [
      "Hook: “He never lost a battle, and he was dead at thirty-two.”",
      "Built a reusable 2D film kit: characters, poses, sets, props and camera moves written as code",
      "122 shots across both parts, with maps, armies and battle scenes",
      "Part 1 ends on a cliffhanger that asks viewers to subscribe for Part 2",
      "Word-by-word captions and sound effects, mixed to −14 LUFS",
    ],
    tools: ["Remotion", "Python", "ElevenLabs", "Claude"],
    specs: [
      { value: "122", label: "shots" },
      { value: "2", label: "parts" },
      { value: "9:16", label: "1080×1920" },
      { value: "−14", label: "LUFS" },
    ],
    parts: [v("alexander-part-1", "2:06", "Part 1"), v("alexander-part-2", "2:16", "Part 2")],
  },
  {
    slug: "pretend-poor",
    title: "He Pretended to Be Poor",
    category: "3d",
    label: "3D animation",
    summary: "A billionaire's son mopping floors at a convenience store—with a multi-voice cast.",
    brief:
      "Tell a fast 85-second twist romance in a blocky 3D look, voiced by a cast of distinct AI characters instead of a single narrator.",
    did: [
      "Hook: “He's a billionaire's son, so why has he been mopping floors at a convenience store for a month?”",
      "45 animated Blender shots: rainy store exterior, aisles, sports car and black-car reveal",
      "Multi-voice ElevenLabs cast with separate speakers for narrator, lead, Bella and the butler",
      "Word-by-word captions with accent and danger color highlights",
    ],
    tools: ["Blender", "Remotion", "ElevenLabs", "Python"],
    specs: [
      { value: "45", label: "animated shots" },
      { value: "1:25", label: "length" },
      { value: "9:16", label: "1080×1920" },
      { value: "Cast", label: "multi-voice" },
    ],
    parts: [v("pretend-poor", "1:25")],
  },
  {
    slug: "the-odyssey",
    title: "The Odyssey in 2 minutes",
    category: "story",
    label: "Stick-figure story",
    summary: "Built in After Effects, with 3D-camera parallax and whip transitions.",
    brief:
      "Homer's Odyssey retold in about two minutes, made in After Effects so the project stays fully editable.",
    did: [
      "Script built around one payoff: the “My name is Nobody” trick",
      "Generated the whole After Effects project from code: puppets, sets, camera and transitions",
      "3D-camera parallax, motion blur, glow, rain and fog",
      "Fitted the final voice recording to the finished edit, with no re-render",
    ],
    tools: ["After Effects", "ExtendScript", "Python", "ElevenLabs"],
    specs: [
      { value: "AE", label: "editable project" },
      { value: "2:18", label: "length" },
      { value: "9:16", label: "1080×1920" },
      { value: "SFX", label: "no music" },
    ],
    parts: [v("the-odyssey", "2:18")],
  },
  {
    slug: "style-reel",
    title: "Eight visual styles, one scene",
    category: "explainer",
    label: "Style showcase",
    summary: "The same Napoleon-and-rabbits scene rendered in 8 completely different visual styles.",
    brief:
      "Show how quickly a channel look can be prototyped in code by rendering one beat across eight original illustrated styles.",
    did: [
      "8 distinct looks built from scratch in Remotion: Matchbox, Red String, Stained Glass, Ancient Vase, Sign People, Tapestry, Shadow Show and Tarot",
      "Consistent beat and framing across every style so clients can compare looks side by side",
      "100% procedural art, typography and motion—editable in code without redrawing from zero",
    ],
    tools: ["Remotion", "Python"],
    specs: [
      { value: "8", label: "styles" },
      { value: "0:26", label: "length" },
      { value: "9:17", label: "1080×2040" },
      { value: "Code", label: "100% Remotion" },
    ],
    parts: [v("style-reel", "0:26")],
  },
  {
    slug: "alice",
    title: "Alice",
    category: "music",
    label: "3D music video",
    badge: "Tagalog",
    summary: "A single dad's story told over the song, scene by scene.",
    brief:
      "A music video for “Alice” by GDEE: tell a whole life story with pictures alone, following the lyrics line by line.",
    did: [
      "Wrote the story beat by beat to the lyrics, around one object: her red ribbon",
      "Built and animated the home, school, jeepney, hospital and wedding scenes in Blender",
      "Added short spoken lines in Tagalog",
      "Tagalog lyrics on screen, timed to the singing",
    ],
    tools: ["Blender", "ElevenLabs", "Python", "FFmpeg"],
    specs: [
      { value: "3D", label: "Blender" },
      { value: "0:57", label: "length" },
      { value: "9:16", label: "1080×1920" },
      { value: "PH", label: "Tagalog" },
    ],
    parts: [v("alice", "0:57")],
  },
  {
    slug: "project-hail-mary",
    title: "Project Hail Mary",
    category: "story",
    label: "Stick-figure story",
    summary: "The whole novel in two minutes, in my own words and designs.",
    brief:
      "A full plot recap of Andy Weir's novel for Shorts and TikTok, with original character designs.",
    did: [
      "Hook: he wakes up on a spaceship with no memory, next to two dead crewmates",
      "76 shots of 2D stick puppets over flat vector sets",
      "Designed Rocky from the book's description, not from any film",
      "Captions, pop-up labels and sound effects timed to every word",
    ],
    tools: ["Remotion", "ElevenLabs", "Python"],
    specs: [
      { value: "76", label: "shots" },
      { value: "2:18", label: "length" },
      { value: "9:16", label: "1080×1920" },
      { value: "−14", label: "LUFS" },
    ],
    parts: [v("project-hail-mary", "2:18")],
  },
  {
    slug: "vital-signs",
    title: "Vital Signs",
    category: "music",
    label: "Lyric video",
    summary: "Big kinetic lyrics, with a stick man acting out every line.",
    brief: "A lyric video for “Vital Signs” by Azkal that's fun to watch even with the sound off.",
    did: [
      "Every lyric line gets its own scene and its own joke",
      "Words pop in one by one as they're sung",
      "Its own colour theme: heart-monitor pinks and reds",
      "Under 60 seconds, ready for Shorts and TikTok",
    ],
    tools: ["Remotion", "Python"],
    specs: [
      { value: "Lyrics", label: "word-timed" },
      { value: "0:39", label: "length" },
      { value: "9:16", label: "1080×1920" },
      { value: "2D", label: "stick man" },
    ],
    parts: [v("vital-signs", "0:39")],
  },
  {
    slug: "rhenel-intro",
    title: "Hi, I'm Rhenel",
    category: "explainer",
    label: "Channel intro",
    badge: "16:9",
    wide: true,
    summary: "A 20-second hand-drawn doodle intro at 60 fps: no camera, no actors, no crew.",
    brief:
      "Introduce myself as an AI video creator in twenty seconds by turning my own pitch into a live animated cartoon.",
    did: [
      "Hand-drawn doodle character synced to voice amplitude at 60 fps",
      "Voiceover: “No camera. No actors. No crew. I just type one idea—and it becomes a video.”",
      "Includes a mini animated callback to Napoleon getting chased by rabbits",
      "Built in Remotion and Python, mixed with SFX to −14 LUFS",
    ],
    tools: ["Remotion", "ElevenLabs", "Python"],
    specs: [
      { value: "60", label: "fps" },
      { value: "0:20", label: "length" },
      { value: "16:9", label: "1920×1080" },
      { value: "−14", label: "LUFS" },
    ],
    parts: [v("rhenel-intro", "0:20")],
  },
  {
    slug: "handover-process",
    title: "The Handover Process",
    category: "explainer",
    label: "Presentation video",
    badge: "16:9",
    wide: true,
    summary: "A thesis-defense video: an AI speech model explained with 3D objects and on-screen callouts.",
    brief:
      "Show a thesis panel how a text-to-speech method works from input to output, with every key number on screen.",
    did: [
      "Turned each step of the model into a physical 3D object that changes form",
      "Callouts pinned to the objects, showing the real numbers",
      "25 shots in 16:9 for a projector screen",
      "Plain wording, voiceover and sound effects only",
    ],
    tools: ["Blender", "Remotion", "ElevenLabs", "Python"],
    specs: [
      { value: "25", label: "shots" },
      { value: "3:12", label: "length" },
      { value: "16:9", label: "1920×1080" },
      { value: "−14", label: "LUFS" },
    ],
    parts: [v("handover-process", "3:12")],
  },
];
