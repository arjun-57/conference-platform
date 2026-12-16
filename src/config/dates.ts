import type { Deadline, Milestone } from "./types";

/**
 * India Standard Time. India does not observe daylight saving, so a fixed
 * +05:30 offset is always correct. Every timestamp below is absolute, which
 * means the countdown is accurate for a visitor in any timezone.
 */
const IST = "+05:30";

export const conferenceWindow = {
  /** Inauguration — first day of the main conference. */
  startISO: `2027-03-18T09:00:00${IST}`,
  /** Local midnight of day 1, used to compute "Day N of 2" while live. */
  dayOneMidnightISO: `2027-03-18T00:00:00${IST}`,
  /** Close of the valedictory ceremony. */
  endISO: `2027-03-19T18:00:00${IST}`,
  totalDays: 2,
  display: "18–19 March 2027",
  workshopDisplay: "16–17 March 2027",
} as const;

/**
 * Ordered chain that drives the home-page countdown. The timer shows the first
 * milestone still in the future and rolls forward automatically as each one
 * passes, so it stays meaningful for the whole life of the site.
 *
 * Must stay sorted by `iso` ascending.
 */
export const milestones: Milestone[] = [
  {
    id: "submissions-open",
    label: "Submissions open in",
    title: "Digest Submission Opens",
    iso: `2026-11-01T00:00:00${IST}`,
    display: "01 November 2026",
  },
  {
    id: "submission-deadline",
    label: "Submission deadline in",
    title: "Digest Submission Deadline",
    iso: `2027-01-15T23:59:59${IST}`,
    display: "15 January 2027",
  },
  {
    id: "acceptance",
    label: "Acceptance notification in",
    title: "Digest Acceptance Notification",
    iso: `2027-02-10T23:59:59${IST}`,
    display: "10 February 2027",
  },
  {
    id: "camera-ready",
    label: "Camera-ready & early bird close in",
    title: "Camera-Ready Paper & Early-Bird Registration Deadline",
    iso: `2027-02-20T23:59:59${IST}`,
    display: "20 February 2027",
  },
  {
    id: "registration-fee",
    label: "Registration fee payment deadline in",
    title: "Registration Fee Payment Deadline",
    iso: `2027-02-25T23:59:59${IST}`,
    display: "25 February 2027",
  },
  {
    id: "conference",
    label: "Conference begins in",
    title: "Conference Dates",
    iso: conferenceWindow.startISO,
    display: "18–19 March 2027",
  },
];

/**
 * The deadline table shown on About and Call for Papers. Kept separate from
 * `milestones` because camera-ready and early-bird registration share a date
 * but deserve their own rows for readers.
 */
export const deadlines: Deadline[] = [
  { title: "Digest Submission Opens", display: "01 November 2026" },
  { title: "Digest Submission Deadline", display: "15 January 2027", emphasis: true },
  { title: "Acceptance Notification", display: "10 February 2027" },
  { title: "Camera-Ready Submission Deadline", display: "20 February 2027", emphasis: true },
  { title: "Registration Fee Payment Deadline", display: "25 February 2027" },
  { title: "Pre-Conference Workshop", display: "16–17 March 2027" },
  { title: "Main Conference", display: "18–19 March 2027", emphasis: true },
];

/** Flat date strings for prose and headings. */
export const dates = {
  conference: conferenceWindow.display,
  workshop: conferenceWindow.workshopDisplay,
  submissionStart: "01 November 2026",
  submissionDeadline: "15 January 2027",
  acceptanceNotification: "10 February 2027",
  cameraReady: "20 February 2027",
  registrationFeeDeadline: "25 February 2027",
} as const;
