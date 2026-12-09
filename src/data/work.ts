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
    slug: "phone-80-percent",
    title: "Why your phone slows at 80%",
    category: "explainer",
    label: "Explainer",
    summary: "3D icons, a live chart and a takeaway table in 35 seconds.",
    brief: "Bust a common phone myth fast, and leave viewers with one rule they can use today.",
    did: [
      "Hook: “That's not a bug.”",
      "3D battery, charger and phone icons rendered in Blender",
      "A charging chart that draws itself: constant current, then constant voltage",
      "Ends on a daily-charging table instead of “follow for more”",
    ],
    tools: ["Blender", "Remotion", "ElevenLabs"],
    specs: [
      { value: "8", label: "shots" },
      { value: "0:35", label: "length" },
      { value: "9:16", label: "1080×1920" },
      { value: "−14", label: "LUFS" },
    ],
    parts: [v("phone-80-percent", "0:35")],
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
    slug: "google-antigravity",
    title: "Google Antigravity explained",
    category: "explainer",
    label: "Motion graphics",
    summary: "Google's agent-first code editor, explained with animated UI.",
    brief: "Explain a brand-new AI coding tool in about a minute, to people who have never seen it.",
    did: [
      "Script from the launch facts: released in November 2025, the same day as Gemini 3",
      "Animated UI mockups: agent manager, plans, browser checks",
      "Built in After Effects from code, one scene per idea",
      "Ends on the safety setting that matters: ask before running commands",
    ],
    tools: ["After Effects", "ExtendScript", "ElevenLabs"],
    specs: [
      { value: "UI", label: "motion graphics" },
      { value: "1:09", label: "length" },
      { value: "9:16", label: "1080×1920" },
      { value: "AE", label: "editable project" },
    ],
    parts: [v("google-antigravity", "1:09")],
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
