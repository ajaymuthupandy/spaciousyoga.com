export const site = {
  name: "Spacious Yoga",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://spaciousyoga.com",
  tagline: "Ashtanga Yoga in Bali with Iain Grysak",
  description:
    "Mysore style Ashtanga yoga in Ubud, Bali, with Iain Grysak (Sharath Yoga Center Level 2 Authorized) and Allen Enrique. Daily practice, special courses, writing and videos.",
  email: "iaingrysak@gmail.com",
  allenEmail: "allenenrique@gmail.com",
  venue: {
    name: "Gayatri",
    street: "41 Jl. Monkey Forest, Gg. Beji",
    locality: "Ubud, Bali",
    country: "Indonesia",
    mapsUrl: "https://maps.app.goo.gl/FnUmsXqAjHCbDmJZ9",
    website: "https://www.gayatri.org/",
  },
  social: [
    { label: "Facebook", href: "https://www.facebook.com/spaciousyogaashtanga/" },
    { label: "Instagram", href: "https://www.instagram.com/iain_grysak" },
    { label: "YouTube", href: "https://www.youtube.com/channel/UC53DHdqxcjiiVFgOl26P7ng" },
  ],
  /** The video pages link to the separate "Spacious Yoga" channel. */
  youtubeChannel: "https://www.youtube.com/channel/UCSwe3fxLsBCxE4AUDsC1_bg",
  mailmunchSiteId: "654674",
  mailmunchWidgetId: "896965",
} as const;

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; items: NavLink[] };
export type NavEntry = NavLink | NavGroup;

export const isGroup = (entry: NavEntry): entry is NavGroup => "items" in entry;

/**
 * Primary navigation. Labels describe destinations rather than mirroring the old
 * all-caps menu; the old "IAIN" duplicate entry is folded into Teachers.
 */
export const primaryNav: NavEntry[] = [
  {
    label: "Mysore practice",
    items: [
      {
        label: "Morning Mysore practice",
        href: "/morning-mysore-practice",
        description: "How the method works, why daily practice, and guidelines",
      },
      {
        label: "Schedule & tuition",
        href: "/morning-class-schedule",
        description: "Class times, moon days, fees and your first day",
      },
    ],
  },
  {
    label: "Courses",
    items: [
      {
        label: "Breath, Bandha & Pranayama",
        href: "/ashtanga-pranayama-course",
        description: "One or two weeks of breath, bandha and pranayama",
      },
      {
        label: "Ashtanga Immersion",
        href: "/ashtanga-immersion-course",
        description: "Two or four weeks of practice, pranayama and discussion",
      },
    ],
  },
  {
    label: "Teachers",
    items: [
      { label: "Iain Grysak", href: "/iain-grysak", description: "Practising since 2003, teaching since 1999" },
      { label: "Allen Enrique", href: "/allen-enrique", description: "Level 2 Authorized, practising since 2005" },
    ],
  },
  { label: "Writing", href: "/writing" },
  {
    label: "Media",
    items: [
      { label: "Practice videos", href: "/practice-videos", description: "Unedited footage of real practice" },
      {
        label: "Instructional videos",
        href: "/instructional-videos",
        description: "Posture demonstrations and mini workshops",
      },
      { label: "Asanas and more", href: "/asanas-and-more", description: "Photographs of practice and landscape" },
    ],
  },
  { label: "Resources", href: "/resources" },
];

export const contactLink: NavLink = { label: "Contact", href: "/contact" };

export const footerNav: NavGroup[] = [
  {
    label: "Practice",
    items: [
      { label: "Morning Mysore practice", href: "/morning-mysore-practice" },
      { label: "Schedule & tuition", href: "/morning-class-schedule" },
      { label: "Breath, Bandha & Pranayama", href: "/ashtanga-pranayama-course" },
      { label: "Ashtanga Immersion", href: "/ashtanga-immersion-course" },
    ],
  },
  {
    label: "About",
    items: [
      { label: "Iain Grysak", href: "/iain-grysak" },
      { label: "Allen Enrique", href: "/allen-enrique" },
      { label: "Resources & Ubud guide", href: "/resources" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Read & watch",
    items: [
      { label: "Writing", href: "/writing" },
      { label: "Practice videos", href: "/practice-videos" },
      { label: "Instructional videos", href: "/instructional-videos" },
      { label: "Asanas and more", href: "/asanas-and-more" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Site notice", href: "/site-notice" },
  { label: "Privacy policy", href: "/privacy-policy" },
];

/** mailto: link with an optional subject and body, correctly encoded. */
export function mailto(address: string, subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${address}${query ? `?${query}` : ""}`;
}
