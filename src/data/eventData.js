export const eventData = {
  code: "SDF//26",
  name: "seize da flaq",
  edition: "Edition III",
  tagline: "Every system has an entry point.",
  standfirst:
    "An 18-hour offensive-security CTF wrapped at GLA University — 50 challenges, finalists from across the grid, and one neon sector.",
  dates: {
    label: "21-22 NOV 2026",
    start: "2026-11-21",
    end: "2026-11-22",
  },
  venue: {
    name: "GLA University",
    city: "Mathura, IN",
    coords: "27.605837° N / 77.594537° E",
  },
  organizer: "By Cyberonites Club",
  status: "wrapped",

  about: {
    eyebrow: "DOSSIER",
    heading: "Three days.\nOne exposed sector.",
    body: "Seize da Flaq drop hundreds of hackers into a live sandbox built to fail in interesting ways. Days run hot — bring a laptop, a team, and a plan you're willing to abandon.",
  },

  highlights: [
    {
      id: "ctf",
      index: "01",
      title: "Capture The Flag",
      description:
        "Jeopardy + attack-defense hybrid across web, pwn, crypto, and a live corporate network nobody has mapped yet.",
      meta: "24HR // TEAMS OF 4",
    },
    {
      id: "workshops",
      index: "02",
      title: "Live-Fire Workshops",
      description:
        "Binary exploitation, red-team tradecraft, and hardware hacking taught by people who do it for a living.",
      meta: "12 SESSIONS",
    },
    {
      id: "competitions",
      index: "03",
      title: "Bounty Floor",
      description:
        "A sandboxed bug-bounty arena with real payouts, real triage, and a leaderboard on the main screen all weekend.",
      meta: "LIVE PAYOUTS",
    },
    {
      id: "networking",
      index: "04",
      title: "After Dark",
      description:
        "Rooftop sessions once the sun drops — recruiters, crews, and the kind of conversations that don't happen over Slack.",
      meta: "FRI + SAT NIGHT",
    },
    {
      id: "prizes",
      index: "05",
      title: "The Vault",
      description:
        "$50K in the prize pool, split across CTF standings, bounty floor payouts, and best exploit writeup.",
      meta: "$50,000 POOL",
    },
  ],
  nav: {
    sponsor: {
      label: "Sponsor Us",
      href: "https://docs.google.com/forms/d/e/1FAIpQLSdRPr-ypbHPr-1RJgYu6zBGVYZv689lyY6xZbcG1Nj_6aBwSA/viewform",
    },
    ctaLabel: "Top 10 Results",
  },

  story: {
    eyebrow: "THE BRIEF",
    lines: [
      "This isn't a event with a CTF bolted on.",
      "It's a sector built to be broken — and a CTF built to break it.",
    ],
  },

  cta: {
    heading: "Edition III\nWrapped Up.",
    sub: "21–22 November 2026 at GLA University, Mathura. Thanks to every finalist, alumnus, and partner who powered Sector 305.",
    buttonLabel: "View Top 10",
    buttonHref: "/leaderboard",
  },

  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/cyberonites-club" },
    { label: "Instagram", href: "https://www.instagram.com/official_cyberonites/?hl=en" },
  ],

  media: {
    hero: "/media/duo.webp",
    about: "/media/dawgs.webp",
    highlightsBg: "/media/cityrise.webp",
    story: "/media/seaside.webp",
    final: "/media/evening.webp",
  },
};

export const scenes = [
  { id: "intro", label: "Signal", stage: "00" },
  { id: "about", label: "About", stage: "01" },
  { id: "leaderboard", label: "Top 10", stage: "02" },
  { id: "highlights", label: "Timeline", stage: "03" },
  { id: "sponsors", label: "Sponsors", stage: "04" },
  { id: "story", label: "Alumni", stage: "05" },
  { id: "final", label: "Connect", stage: "06" },
];
