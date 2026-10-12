/** Special courses, from the course pages on the original site. */

export type CourseOption = { label: string; dates: string; endsOn: string };

export type Course = {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  summary: string;
  length: string;
  /** Empty when the next dates have not been announced. */
  options: CourseOption[];
};

export const pranayamaCourse: Course = {
  slug: "ashtanga-pranayama-course",
  title: "Breath, Bandha & Pranayama Course",
  shortTitle: "Breath, Bandha & Pranayama",
  subtitle: "Daily Mysore style practice + workshop sessions on breath, bandha & pranayama",
  summary:
    "A unique opportunity to receive consistent and in-depth instruction in ujjayi and viloma breathing and the more advanced pranayama sequences as taught by Sri K Pattabhi Jois to his students in the 1990s. Participants will learn how to use the breath to its full potential, deepen their understanding of bandha and will also develop a structured pranayama practice which they can take away and continue long-term.",
  length: "1 or 2 weeks",
  // The original page lists "November 1 – 6 / 1 – 13" and notes that Monday,
  // November 9 is a moon day, which places these dates in 2026.
  options: [
    { label: "One week option", dates: "1 – 6 November 2026", endsOn: "2026-11-06" },
    { label: "Two week option", dates: "1 – 13 November 2026", endsOn: "2026-11-13" },
  ],
};

export const immersionCourse: Course = {
  slug: "ashtanga-immersion-course",
  title: "Ashtanga Immersion Course",
  shortTitle: "Ashtanga Immersion",
  subtitle: "Daily Mysore style practice, pranayama and discourse",
  summary:
    "The Immersion consists of daily asana, pranayama and discussion. It is designed to deepen all areas of practice through direct experience, and to help integrate practice into the thread of awareness that runs through daily life.",
  length: "2 or 4 weeks",
  options: [],
};

export const courses = [pranayamaCourse, immersionCourse];

/** Options whose last day is today or later (Bali time). */
export function upcomingOptions(course: Course, todayIso: string) {
  return course.options.filter((o) => o.endsOn >= todayIso);
}
