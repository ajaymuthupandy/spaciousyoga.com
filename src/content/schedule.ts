/** Content from https://spaciousyoga.com/morning-class-schedule/ (October 2026). */

export const weeklySchedule = [
  { days: "Sunday to Thursday", detail: "Mysore style practice begins at 6:30 am", note: "first-visit" },
  { days: "Friday", detail: "Led Primary Series at 6:30 am" },
  { days: "Saturday", detail: "Rest" },
  { days: "Full and new moon", detail: "Rest" },
] as const;

/** ISO dates so the page can mark which moon days are still ahead. */
export const moonDays: { month: string; full: string; fullLabel: string; newMoon: string; newLabel: string }[] = [
  { month: "July 2026", full: "2026-07-29", fullLabel: "Wednesday 29", newMoon: "2026-07-14", newLabel: "Tuesday 14" },
  { month: "August 2026", full: "2026-08-28", fullLabel: "Friday 28", newMoon: "2026-08-12", newLabel: "Wednesday 12" },
  { month: "September 2026", full: "2026-09-27", fullLabel: "Sunday 27", newMoon: "2026-09-11", newLabel: "Friday 11" },
  { month: "October 2026", full: "2026-10-26", fullLabel: "Monday 26", newMoon: "2026-10-11", newLabel: "Sunday 11" },
  { month: "November 2026", full: "2026-11-24", fullLabel: "Tuesday 24", newMoon: "2026-11-09", newLabel: "Monday 9" },
  { month: "December 2026", full: "2026-12-24", fullLabel: "Thursday 24", newMoon: "2026-12-09", newLabel: "Wednesday 9" },
  { month: "January 2027", full: "2027-01-22", fullLabel: "Friday 22", newMoon: "2027-01-08", newLabel: "Friday 8" },
  { month: "February 2027", full: "2027-02-21", fullLabel: "Sunday 21", newMoon: "2027-02-07", newLabel: "Sunday 7" },
];

export const tuition = [
  { period: "Two or more months", fee: "2 450 000 rp", unit: "per month", footnote: true },
  { period: "One month", fee: "3 000 000 rp" },
  { period: "One week", fee: "950 000 rp" },
  { period: "Single class", fee: "250 000 rp" },
] as const;

export const tuitionNotes = [
  "First two months must be paid for upfront for the long term (2+ months) pass rate.",
  "Class passes are non-refundable, so please consider carefully before committing to a pass.",
  "Payment can be made in cash in Indonesian Rupiah.",
  "Payment should be completed at the beginning of your first class.",
];

export const firstPracticeChecklist = [
  "Your starting date.",
  "How long you plan to practice with us.",
  "Your usual practice (which posture/series).",
];

export const firstPracticeEmailBody = `Hello Iain,

I would like to practice with you at Gayatri.

1) My starting date:
2) How long I plan to practice with you:
3) My usual practice (which posture/series):

Thank you,
`;
