/** Video libraries from /practice-videos/ and /instructional-videos/ on the original site. */

export type Video = { id: string; title: string };
export type VideoGroup = { title: string; videos: Video[] };
export type VideoCollection = { title: string; intro: string[]; groups: VideoGroup[] };

/**
 * Availability checked 12 Oct 2026: YouTube returns 404 for the thumbnails of the
 * Stu Girling interview and every instructional video, i.e. they have been removed
 * or made private. The practice videos are still public. Flip these flags back to
 * true if the videos are restored.
 */
export const INSTRUCTIONAL_VIDEOS_AVAILABLE = false;
export const INTERVIEW_AVAILABLE = false;

export const stuGirlingInterview: Video = {
  id: "uREwx6Y9kzY",
  title: "Interview with Stu Girling (LoveYogaAnatomy)",
};

export const practiceCollections: VideoCollection[] = [
  {
    title: "Bali 2016",
    intro: [
      "Taken from my early morning practice at my home in the rice fields near Ubud, Bali in 2016.",
      "The videos are shot between 3 am and 5 am, which is the time I usually practice before teaching Mysore style classes in town. As usual, the clips are unedited and unrehearsed. They are actual cuts from real practice sessions. Imperfections are not edited out, so that they give an accurate portrayal of what real, every day practice is actually like.",
      "As I usually practice in a room with very low light, I turned on more lights on the days we were filming, and I also increased the overall brightness of each video clip using Windows Movie Maker. They are still somewhat dark, but I feel this helps to characterize the introspective and meditative mood of my solitary practice sessions at home.",
      "Many of the clips include extensive write ups about the postures. You can read these by clicking “show more” at the bottom of the description for each clip on YouTube.",
    ],
    groups: [
      {
        title: "Foundations",
        videos: [
          { id: "0z3bprtynTs", title: "Surya Namaskar B with trini handstand" },
          { id: "nza17TGiLdw", title: "Standing Series: Padangusthasana to Parsvottanasana" },
        ],
      },
      {
        title: "Intermediate Series",
        videos: [
          { id: "niZ25oPClm8", title: "Pasasana & Krounchasana" },
          { id: "oNa5rqGsmUQ", title: "Salabhasana to Parsva Danurasana" },
          { id: "lbKQ-V92tJU", title: "Ustrasana, Laghu Vajrasana & Kapotasana" },
          { id: "7jRAJO7an8w", title: "Bakasana to Ardha Matsyendrasana" },
          { id: "5zfKjW_2Hcc", title: "Eka Pada Sirsasana to Tittibhasana" },
          { id: "4rGm2ABKgME", title: "Pincha Mayurasana to Nakrasana" },
          { id: "LTXfYB6SgzE", title: "Vatayanasana to Supta Urdhva Pada Vajrasana" },
        ],
      },
    ],
  },
  {
    title: "Istanbul 2013",
    intro: [
      "These are clips from my early morning practice sessions in Istanbul in spring 2013.",
      "As the clips are unedited and taken from real full series practices, they portray the various stiffnesses and imbalances which are inevitable in most practices. These practices were usually between 4 and 6 am, before teaching. Special thanks to Susan Su for getting up early to film me before her practice!",
      "I was using the Full Vinyasa method at the time. When my teacher Rolf split my 3rd and 4th series practice into two separate practices in January 2013, he suggested using Full Vinyasa as a way to help me adapt to 4th series as a stand-alone practice. I did this for about 6 months and included Full Vinyasa in my intermediate and 3rd series practices as well, to keep the energy consistent.",
    ],
    groups: [
      {
        title: "Intermediate Series",
        videos: [
          { id: "xUsSsqqko-4", title: "Pasasana to Krounchasana" },
          { id: "Lj1AZbkvxhU", title: "Salabhasana to Ustrasana" },
          { id: "TPHSG5j8T4I", title: "Laghu Vajrasana to Kapotasana" },
        ],
      },
      {
        title: "Advanced A (Third Series)",
        videos: [
          { id: "JYXNxN_d4lE", title: "Vishvamitrasana to Vasisthasana" },
          { id: "PFTMVln1tKg", title: "Urdhva Kukkutasana to Eka Pada Galavasana" },
          { id: "R-e6oJaGqHY", title: "Koundinyasana to Astavakrasana" },
        ],
      },
      {
        title: "Advanced B (Fourth Series)",
        videos: [
          { id: "D7Fscnz6-ok", title: "Buddhasana to Arkana Dhanurasana" },
          { id: "b4jFg4-KMLI", title: "Marichyasana G to Tadasana" },
          { id: "AAe9zz3JXK8", title: "Parivrttasana A & B" },
        ],
      },
    ],
  },
];

export const instructionalIntro =
  "My friend and anatomy teacher Stu Girling kept me busy for a few afternoons filming instructional videos for the asana essentials page on his website. In these videos I give demonstrations and tips for individual postures. We covered some of the primary series and all of the intermediate series. We also filmed a few mini workshop videos:";

export const instructionalGroups: VideoGroup[] = [
  {
    title: "Video workshops",
    videos: [
      { id: "3rKaE5FrLwA", title: "Straight Leg Jump Through" },
      { id: "NVfWbZ_wNdU", title: "Healthy Forward Bending" },
      { id: "3Lit62EErNc", title: "Are You Ready for Dropbacks?" },
    ],
  },
  {
    title: "Primary Series postures",
    videos: [
      { id: "iRSB5AQmqKk", title: "Parsvottanasana" },
      { id: "Rr_KggZQytE", title: "Ardha Baddha Padmottanasana" },
      { id: "i3VPZbOkcjU", title: "Utkatasana, Virabhadrasana" },
      { id: "0bZ2QYJQyEM", title: "Ardha Baddha Padma Paschimottanasana" },
      { id: "B3K5-uPGaJo", title: "Triang Mukha Ekapada Paschimottanasana" },
      { id: "Vt7LHX9YSj8", title: "Kurmasana & Supta Kurmasana" },
      { id: "Bt45TQNOVMY", title: "Garbha Pindasana & Kukkutasana" },
      { id: "n17clHuAqGI", title: "Upavista Konasana & Supta Konasana" },
      { id: "C8_KggkDPz8", title: "Supta Padangushtasana" },
      { id: "_6YnGBQ1aC8", title: "Ubhaya Padangushtasana & Urdhva Mukha Paschimottanasana" },
      { id: "LxFzk0JZwN0", title: "Setu Bandhasana" },
    ],
  },
  {
    title: "Intermediate Series postures",
    videos: [
      { id: "60shtDumZfo", title: "Pasasana" },
      { id: "pbNmOpD26e8", title: "Krounchasana" },
      { id: "0vFtM7Iz7tY", title: "Salabhasana" },
      { id: "lh9YdePVrD4", title: "Bhekasana" },
      { id: "zJccV_TDoZg", title: "Dhanurasana & Parsva Dhanurasana" },
      { id: "CWbWtGcEQts", title: "Ustrasana" },
      { id: "jjOHpZ3QsgA", title: "Laghu Vajrasana" },
      { id: "Fcu46SSrY_E", title: "Kapotasana" },
      { id: "KpOKxf7tx3Y", title: "Supta Vajrasana" },
      { id: "azg2nahUyDQ", title: "Bakasana A" },
      { id: "6EDWWhJw7wE", title: "Bakasana B" },
      { id: "z0qW51ag7Gk", title: "Bharadvajasana" },
      { id: "_dQdmqYM-pw", title: "Ardha Matsyendrasana" },
      { id: "7r7h_r2bEl8", title: "Eka Pada Sirsasana" },
      { id: "OyaMath3gMk", title: "Dwi Pada Sirsasana" },
      { id: "OhYnbEm-wtM", title: "Yoga Nidrasana" },
      { id: "8nURs93jhFs", title: "Titthibasana" },
      { id: "7DBX4DEAR6o", title: "Pincha Mayurasana" },
      { id: "G41jElCMEVI", title: "Karandavasana" },
      { id: "Suj-1DCeuHA", title: "Mayurasana" },
      { id: "kIlp_e6JAn8", title: "Nakrasana" },
      { id: "lqjoVxfge_g", title: "Vatayanasana" },
      { id: "UIavM7f28Bc", title: "Parighasana" },
      { id: "qncLjUY7VuQ", title: "Gomukhasana" },
      { id: "1MtQF2gXyuk", title: "Supta Urdhva Pada Vajrasana" },
      { id: "D4_lzxCYAv8", title: "Intermediate Series Headstands" },
    ],
  },
];
