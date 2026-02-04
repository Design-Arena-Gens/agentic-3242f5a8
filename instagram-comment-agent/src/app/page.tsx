/* eslint-disable @next/next/no-img-element */
"use client";

import { useMemo, useState } from "react";

type ToneOption =
  | "playful"
  | "supportive"
  | "hype"
  | "professional"
  | "grateful"
  | "curious";

type ContentType = "reel" | "photo" | "story" | "carousel" | "live";

type GoalOption = "boost" | "convert" | "network" | "celebrate" | "educate";

interface CommentRecipe {
  intro: string[];
  bridge: string[];
  callToAction: string[];
  emoji: string[];
}

const toneConfig: Record<ToneOption, CommentRecipe> = {
  playful: {
    intro: [
      "Ok but why is this giving me life",
      "Wait a sec, this is iconic",
      "Well hello there, content goals",
    ],
    bridge: [
      "the vibe is unmatched",
      "these colors are everything",
      "I wasn't ready for this glow-up",
    ],
    callToAction: [
      "Can we get a part two?",
      "Dropping this on my story ASAP",
      "Teach us your ways, please",
    ],
    emoji: ["🤭", "🔥", "✨", "🙌", "🎉"],
  },
  supportive: {
    intro: [
      "Absolutely obsessed with how you showed up here",
      "The dedication behind this is so inspiring",
      "Your consistency is really paying off",
    ],
    bridge: [
      "the message hits home",
      "every detail feels intentional",
      "the energy is contagious",
    ],
    callToAction: [
      "Proud of you, keep leading the way",
      "Saving this as a reminder to stay focused",
      "Tagging a friend who needs to see this",
    ],
    emoji: ["👏", "💯", "🌟", "💪", "🫶"],
  },
  hype: {
    intro: [
      "Screaming, crying, throwing confetti",
      "BREAKING: you just broke the internet",
      "Serving legendary levels of content",
    ],
    bridge: [
      "the energy is off the charts",
      "this is what peak performance looks like",
      "the execution is chef's kiss",
    ],
    callToAction: [
      "We need this on repeat all week",
      "Tag the team, this is a rally moment",
      "Running to the comments so everyone sees it",
    ],
    emoji: ["🚀", "🔥", "🤩", "🏆", "📣"],
  },
  professional: {
    intro: [
      "Exceptional delivery on this concept",
      "This strategy breakdown is elite",
      "Love how you structured this insight",
    ],
    bridge: [
      "the framing is crystal clear",
      "the storytelling keeps attention",
      "each takeaway lands perfectly",
    ],
    callToAction: [
      "Sharing this with the team immediately",
      "Bookmarking as a best-in-class example",
      "Let's talk about how we can implement this",
    ],
    emoji: ["💼", "📈", "🧠", "📌", "🤝"],
  },
  grateful: {
    intro: [
      "Feeling so thankful for this drop",
      "This just made my whole day brighter",
      "So grateful you shared this",
    ],
    bridge: [
      "it's exactly what I needed today",
      "the heart behind this is so real",
      "the authenticity is everything",
    ],
    callToAction: [
      "Appreciating you big time",
      "Sending this to someone who needs the reminder",
      "Can we celebrate this moment all week?",
    ],
    emoji: ["🙏", "💖", "🌈", "✨", "🥰"],
  },
  curious: {
    intro: [
      "Hold up, let's unpack this brilliance",
      "My brain just lit up reading this",
      "Intrigued is an understatement",
    ],
    bridge: [
      "the details are sparking ideas",
      "this angle is something I'd love to explore more",
      "the way you layered the narrative is smart",
    ],
    callToAction: [
      "Mind if I ask a follow-up question?",
      "Definitely starting a convo about this",
      "Need a deep dive in the next post!",
    ],
    emoji: ["🧩", "🧐", "💡", "📚", "🤔"],
  },
};

const contentHooks: Record<ContentType, string[]> = {
  reel: [
    "Transitions = flawless",
    "Pacing? chef's kiss",
    "Audio choice locked in",
    "Hook grabbed me in 0.2 seconds",
  ],
  photo: [
    "Composition is dreamy",
    "Lighting deserves its own spotlight",
    "Color story is so cohesive",
    "Caught the moment perfectly",
  ],
  story: [
    "Love how you brought us behind the scenes",
    "Feels like we're all hanging out IRL",
    "Tempted to reply instantly",
    "The pacing keeps me tapping through",
  ],
  carousel: [
    "Slide-by-slide storytelling is fire",
    "Every frame earns a swipe",
    "These takeaways are screenshot worthy",
    "Saved for future reference already",
  ],
  live: [
    "Replay gang needed this",
    "Energy was so authentic the entire time",
    "Community vibes were unmatched",
    "The value kept compounding every minute",
  ],
};

const goalBoosters: Record<GoalOption, string[]> = {
  boost: [
    "Everyone run to the link in bio",
    "Smashing that share button now",
    "Comment squad assemble",
  ],
  convert: [
    "Dropping this straight into my cart",
    "Bookmarked for the next launch",
    "Consider me officially on board",
  ],
  network: [
    "Adding this to my collab inspo board",
    "DMs open if you want to jam on this",
    "We need to chat about working together",
  ],
  celebrate: [
    "Milestone unlocked and celebrated",
    "Taking a moment to applaud this win",
    "Sending all the confetti your way",
  ],
  educate: [
    "Learning so much from this share",
    "These insights are masterclass level",
    "Students, take notes immediately",
  ],
};

const hashTagBank: Record<
  ContentType,
  { goal: GoalOption; tags: string[] }[]
> = {
  reel: [
    { goal: "boost", tags: ["#ReelReady", "#TrendingNow", "#OnLoop"] },
    { goal: "convert", tags: ["#LinkInBio", "#ShopTheReel", "#AddToCart"] },
    { goal: "network", tags: ["#CreatorCommunity", "#CollabReady", "#ReelCrew"] },
    {
      goal: "celebrate",
      tags: ["#ReelMilestone", "#CreatorWins", "#ConfettiClub"],
    },
    { goal: "educate", tags: ["#ReelTips", "#WatchAndLearn", "#CreatorPlaybook"] },
  ],
  photo: [
    { goal: "boost", tags: ["#FeedGoals", "#PhotoDrop", "#InstaDaily"] },
    { goal: "convert", tags: ["#ShopTheLook", "#TapToShop", "#LinkOnProfile"] },
    {
      goal: "network",
      tags: ["#VisualStoryteller", "#CollabMood", "#CreatorMeetup"],
    },
    { goal: "celebrate", tags: ["#WorthyOfTheGrid", "#MilestoneShot", "#WinsOnly"] },
    { goal: "educate", tags: ["#BehindTheLens", "#LearnPhotography", "#HowToShot"] },
  ],
  story: [
    { goal: "boost", tags: ["#StoryFam", "#TapThrough", "#DailyDrop"] },
    { goal: "convert", tags: ["#SwipeUp", "#LinkSticker", "#StoryShop"] },
    { goal: "network", tags: ["#CreatorCheckIn", "#DMsOpen", "#StoryCollab"] },
    {
      goal: "celebrate",
      tags: ["#StoryMilestones", "#CelebrateToday", "#ConfettiTap"],
    },
    { goal: "educate", tags: ["#StoryTutorial", "#LearnInStories", "#SnackableTips"] },
  ],
  carousel: [
    { goal: "boost", tags: ["#SwipeSquad", "#CarouselCrush", "#TrendingSwipe"] },
    { goal: "convert", tags: ["#StepByStep", "#CarouselCTA", "#SwipeToShop"] },
    { goal: "network", tags: ["#CarouselCrew", "#CollabIdeas", "#CreatorSwipe"] },
    { goal: "celebrate", tags: ["#SwipeToCelebrate", "#CarouselWins", "#MilestoneSwipe"] },
    { goal: "educate", tags: ["#SlideBySlide", "#DeepDive", "#TeachOnTheFeed"] },
  ],
  live: [
    { goal: "boost", tags: ["#GoLive", "#LiveSquad", "#StreamMoments"] },
    { goal: "convert", tags: ["#LiveLaunch", "#ShopLive", "#LiveOffer"] },
    { goal: "network", tags: ["#LiveCollab", "#StreamingTogether", "#LiveCreators"] },
    { goal: "celebrate", tags: ["#LiveMilestone", "#LiveWins", "#StreamParty"] },
    { goal: "educate", tags: ["#LiveMasterclass", "#StreamSchool", "#TeachLive"] },
  ],
};

const randomPick = (items: string[], count: number) => {
  const shuffled = [...items].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.max(1, Math.min(count, items.length)));
};

const toneLabels: Record<ToneOption, string> = {
  playful: "Playful",
  supportive: "Supportive",
  hype: "Hype",
  professional: "Professional",
  grateful: "Grateful",
  curious: "Curious",
};

const contentLabels: Record<ContentType, string> = {
  reel: "Reel",
  photo: "Photo",
  story: "Story",
  carousel: "Carousel",
  live: "Live",
};

const goalLabels: Record<GoalOption, string> = {
  boost: "Drive engagement",
  convert: "Drive conversions",
  network: "Network / collab",
  celebrate: "Celebrate milestone",
  educate: "Educate audience",
};

const defaultTopics = [
  "product launch",
  "behind the scenes",
  "creator milestone",
  "client transformation",
  "industry insight",
  "personal story",
];

const heroGradient =
  "bg-[radial-gradient(circle_at_top,_rgba(120,119,198,0.25),_rgba(255,255,255,0))]";

interface GeneratedComment {
  text: string;
  tone: ToneOption;
  createdAt: number;
}

export default function Home() {
  const [captionSummary, setCaptionSummary] = useState("");
  const [tone, setTone] = useState<ToneOption>("playful");
  const [contentType, setContentType] = useState<ContentType>("reel");
  const [goal, setGoal] = useState<GoalOption>("boost");
  const [includeHashtags, setIncludeHashtags] = useState(true);
  const [includeEmoji, setIncludeEmoji] = useState(true);
  const [history, setHistory] = useState<GeneratedComment[]>([]);
  const [lastGeneratedAt, setLastGeneratedAt] = useState<number | null>(null);

  const commentIdeas = useMemo(() => {
    const topicList =
      captionSummary.trim().length > 0
        ? captionSummary
            .split(/[.,!?]/)
            .map((fragment) => fragment.trim())
            .filter(Boolean)
        : defaultTopics;

    const base = toneConfig[tone];
    const hooks = contentHooks[contentType];
    const goalAddons = goalBoosters[goal];

    const ideas = Array.from({ length: 3 }, (_, idx) => {
      const intro = base.intro[(idx + topicList.length) % base.intro.length];
      const hook = hooks[idx % hooks.length];
      const bridge = base.bridge[(topicList.length + idx) % base.bridge.length];
      const goalLine = goalAddons[idx % goalAddons.length];
      const emojiSet = includeEmoji
        ? randomPick(base.emoji, 2).join("")
        : "";

      const topicSnippet =
        topicList[idx % topicList.length] ?? defaultTopics[idx];

      return `${intro}! ${hook}. ${bridge} — ${topicSnippet}. ${goalLine}. ${emojiSet}`.replace(
        /\s+/g,
        " ",
      );
    });

    return ideas;
  }, [captionSummary, tone, contentType, goal, includeEmoji]);

  const activeHashtags = useMemo(() => {
    if (!includeHashtags) {
      return [];
    }
    const match = hashTagBank[contentType].find((entry) => entry.goal === goal);
    if (!match) {
      return [];
    }
    return randomPick(match.tags, 3);
  }, [contentType, goal, includeHashtags]);

  const handleGenerate = () => {
    const generated = commentIdeas.map((idea) => ({
      text: activeHashtags.length
        ? `${idea} ${activeHashtags.join(" ")}`
        : idea,
      tone,
      createdAt: Date.now(),
    }));

    setHistory((prev) => [...generated, ...prev].slice(0, 20));
    setLastGeneratedAt(Date.now());
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      console.error("Clipboard copy failed", error);
    }
  };

  const lastGeneratedLabel = lastGeneratedAt
    ? new Date(lastGeneratedAt).toLocaleTimeString()
    : null;

  return (
    <div className={`min-h-screen w-full bg-slate-950 text-white`}>
      <div className="relative overflow-hidden">
        <div
          className={`pointer-events-none absolute inset-0 ${heroGradient}`}
          aria-hidden
        />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
          <header className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/70 ring-1 ring-slate-700">
                <img
                  src="https://ik.imagekit.io/vhucnspm4/emoji/rocket.png?updatedAt=1706828998859"
                  alt="Rocket emoji"
                  className="h-6 w-6"
                />
              </span>
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
                  InstaComment Studio
                </p>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                  Generate high-converting Instagram replies in seconds
                </h1>
              </div>
            </div>
            <p className="max-w-2xl text-balance text-lg leading-relaxed text-slate-300">
              Turn your gut reactions into polished, on-brand comments and DMs.
              Tailor tone, format, and goals to keep your community engaged with
              every post type—no AI API required.
            </p>
          </header>

          <section className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div className="flex flex-col gap-6 rounded-2xl bg-slate-900/80 p-6 ring-1 ring-white/5 backdrop-blur">
              <h2 className="text-lg font-medium text-slate-200">
                Creative direction
              </h2>
              <label className="flex flex-col gap-2 text-sm text-slate-300">
                <span className="font-semibold text-slate-200">
                  What&apos;s the post about?
                </span>
                <textarea
                  value={captionSummary}
                  onChange={(event) => setCaptionSummary(event.target.value)}
                  rows={4}
                  placeholder="Example: Launching our new creator studio feature set, highlighting how it helps automate client feedback."
                  className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/40"
                />
              </label>

              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {(Object.keys(contentLabels) as ContentType[]).map(
                    (option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setContentType(option)}
                        className={`rounded-xl border px-3 py-3 text-sm transition ${
                          contentType === option
                            ? "border-indigo-400 bg-indigo-500/10 text-indigo-200 shadow-[0_0_0_1px_rgba(129,140,248,0.4)]"
                            : "border-white/5 bg-slate-950/60 text-slate-300 hover:border-indigo-500/30 hover:text-indigo-200"
                        }`}
                      >
                        <span className="block font-semibold text-sm tracking-tight">
                          {contentLabels[option]}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.25em] text-slate-500">
                          format
                        </span>
                      </button>
                    ),
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {(Object.keys(toneLabels) as ToneOption[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTone(option)}
                      className={`rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] transition ${
                        tone === option
                          ? "border-emerald-400/80 bg-emerald-500/20 text-emerald-200"
                          : "border-white/10 text-slate-400 hover:border-emerald-400/50 hover:text-emerald-200"
                      }`}
                    >
                      {toneLabels[option]}
                    </button>
                  ))}
                </div>

                <div className="grid gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
                    Objective
                  </span>
                  <div className="grid gap-2">
                    {(Object.keys(goalLabels) as GoalOption[]).map((option) => (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${
                          goal === option
                            ? "border-orange-400/80 bg-orange-500/10 text-orange-200"
                            : "border-white/5 bg-slate-950/60 text-slate-300 hover:border-orange-500/40 hover:text-orange-200"
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="font-semibold tracking-tight">
                            {goalLabels[option]}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.35em] text-slate-500">
                            Goal
                          </span>
                        </div>
                        <input
                          type="radio"
                          className="hidden"
                          checked={goal === option}
                          onChange={() => setGoal(option)}
                        />
                        <span
                          className={`ml-4 inline-flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                            goal === option
                              ? "border-orange-300 bg-orange-400/30 text-orange-100"
                              : "border-white/10 text-slate-500"
                          }`}
                          aria-hidden
                        >
                          {goal === option ? "●" : ""}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 text-xs uppercase tracking-[0.35em] text-slate-500">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-4 accent-indigo-500"
                    checked={includeHashtags}
                    onChange={(event) => setIncludeHashtags(event.target.checked)}
                  />
                  <span>Hashtags</span>
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="size-4 accent-indigo-500"
                    checked={includeEmoji}
                    onChange={(event) => setIncludeEmoji(event.target.checked)}
                  />
                  <span>Emoji flair</span>
                </label>
              </div>

              <button
                type="button"
                onClick={handleGenerate}
                className="group mt-2 inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-5 py-3 text-sm font-semibold uppercase tracking-[0.4em] text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-indigo-400/50"
              >
                Generate magic
                <span className="rounded-full border border-white/40 bg-white/20 px-2 py-1 text-[10px] font-medium uppercase tracking-[0.4em] text-white transition group-hover:bg-white/40">
                  ⚡️
                </span>
              </button>
              {lastGeneratedLabel && (
                <p className="text-xs text-slate-500">
                  Last generated at {lastGeneratedLabel}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-6">
              <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 backdrop-blur">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-slate-100">
                    Ready-to-post comments
                  </h2>
                  <span className="text-xs uppercase tracking-[0.3em] text-slate-500">
                    {toneLabels[tone]} tone
                  </span>
                </div>
                <div className="mt-4 grid gap-3">
                  {commentIdeas.map((idea, index) => {
                    const commentText = activeHashtags.length
                      ? `${idea} ${activeHashtags.join(" ")}`
                      : idea;
                    return (
                      <article
                        key={index}
                        className="group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-950/60 p-5 transition hover:border-indigo-400/50 hover:bg-indigo-950/40"
                      >
                        <div className="absolute inset-0 -z-10 opacity-0 transition group-hover:opacity-100">
                          <div className="h-full w-full bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-transparent" />
                        </div>
                        <p className="text-sm leading-relaxed text-slate-200">
                          {commentText}
                        </p>
                        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                          <span className="uppercase tracking-[0.4em]">{`Idea ${
                            index + 1
                          }`}</span>
                          <button
                            onClick={() => copyToClipboard(commentText)}
                            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.4em] text-slate-200 transition hover:border-white/30 hover:text-white"
                          >
                            Copy
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
                {includeHashtags && activeHashtags.length > 0 && (
                  <div className="mt-6 rounded-xl border border-indigo-400/20 bg-indigo-500/10 p-4 text-xs text-indigo-200">
                    <p className="font-semibold uppercase tracking-[0.35em] text-indigo-200">
                      Recommended hashtags
                    </p>
                    <p className="mt-2 text-sm text-indigo-100">
                      {activeHashtags.join(" \u2022 ")}
                    </p>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 backdrop-blur">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-500">
                  <span>Comment vault</span>
                  <span>Latest first</span>
                </div>
                {history.length === 0 ? (
                  <p className="mt-4 text-sm text-slate-400">
                    Generate comments to build your saved bank. We&apos;ll keep
                    the latest 20 ideas here for quick copy-and-paste.
                  </p>
                ) : (
                  <ul className="mt-4 flex max-h-64 flex-col gap-4 overflow-y-auto pr-2 text-sm leading-relaxed text-slate-200">
                    {history.map((item) => (
                      <li
                        key={`${item.createdAt}-${item.text.slice(0, 10)}`}
                        className="rounded-xl border border-white/5 bg-slate-950/40 p-4"
                      >
                        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-slate-500">
                          <span>{toneLabels[item.tone]}</span>
                          <time>{new Date(item.createdAt).toLocaleTimeString()}</time>
                        </div>
                        <p className="mt-2 text-slate-200">{item.text}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 text-sm text-slate-300 backdrop-blur">
            <h3 className="text-lg font-semibold text-slate-100">
              Rapid playbook
            </h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-white/5 bg-slate-950/30 p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                  1. Context
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  Drop the highlight from the post or DM. We pull keywords to
                  tailor hooks and transitions.
                </p>
              </div>
              <div className="rounded-xl border border-white/5 bg-slate-950/30 p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                  2. Tone lock
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  Flip between playful, pro, or hype without rewriting from
                  scratch.
                </p>
              </div>
              <div className="rounded-xl border border-white/5 bg-slate-950/30 p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                  3. Format match
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  We automatically switch phrasing based on reel, story, or feed
                  goals.
                </p>
              </div>
              <div className="rounded-xl border border-white/5 bg-slate-950/30 p-4">
                <p className="text-xs uppercase tracking-[0.35em] text-slate-500">
                  4. Publish
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  Copy your favorite line, drop it in comments, and keep the
                  convo moving.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
