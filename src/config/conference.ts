/**
 * Conference identity and headline content.
 * Committee, program, registration and contact data live in sibling modules.
 */

export const conference = {
  name: "AI-SGE 2027",
  shortName: "AI-SGE 2027",
  fullName:
    "First International Conference on Artificial Intelligence and Sustainable Green Energy Technologies for Future Electrification",
  edition: "1st Edition",
  description:
    "AI-SGE 2027 brings together researchers, academicians, and industry professionals to advance AI-enabled sustainable energy, power electronics, smart grids, electric mobility, and hydrogen technologies.",
  host: "SRM Institute of Science and Technology",
  location:
    "Mini Hall, Dr. T. P. Ganesan Auditorium, SRM Institute of Science and Technology, Kattankulathur, India",
  locationShort: "Mini Hall, Dr. T. P. Ganesan Auditorium, SRMIST, Kattankulathur, India",
  partner:
    "Universiti Tenaga Nasional (UNITEN), Malaysia & Universitas Ahmad Dahlan (UAD), Indonesia",
  partners: [
    "Universiti Tenaga Nasional (UNITEN), Malaysia",
    "Universitas Ahmad Dahlan (UAD), Indonesia",
  ],
  /** Organising institutions shown on hero card and popup. */
  organisedWith:
    "Department of Electrical and Electronics Engineering & Department of Electronics and Instrumentation Engineering, SRM Institute of Science and Technology, Kattankulathur, India; Universiti Tenaga Nasional (UNITEN), Malaysia; and Universitas Ahmad Dahlan (UAD), Indonesia",
  sparkLine:
    "In association with Scheme for Promotion of Academic and Research Collaboration (SPARC)",
  ministryLine: "Ministry of Education",
  venueNote:
    "Hosted at Mini Hall, Dr. T. P. Ganesan Auditorium within the SRM IST Kattankulathur campus near Chennai, one of India's major educational and technological hubs, offering a vibrant academic environment with world-class infrastructure.",
  cmtAcknowledgment:
    "The Microsoft CMT service was used for managing the peer-reviewing process for this conference. This service was provided for free by Microsoft and they bore all expenses, including costs for Azure cloud services as well as for software development and support.",
} as const;

/**
 * ── MICROSOFT CMT PORTAL ──────────────────────────────────────────────────
 * Submission portal configured for the conference.
 * ────────────────────────────────────────────────────────────────────────────
 */
export const submission = {
  platform: "Microsoft CMT",
  portalUrl: "https://cmt3.research.microsoft.com/AISGE2027",
  status:
    "Paper submissions and peer review are managed through Microsoft CMT. Submit your digest through the official portal.",
  /** Official Springer LNEE manuscript preparation guidelines. */
  templateUrl:
    "https://www.springer.com/gp/authors-editors/book-authors-editors/manuscript-preparation/5636",
} as const;

/** True when the submission portal is live. Drives every submission button's state. */
export const isSubmissionOpen = Boolean(submission.portalUrl);

export const publication = {
  headline: "Publication Opportunities",
  proceedings: "Lecture Notes in Electrical Engineering (Springer)",
  proceedingsStatus: "Awaiting Approval",
  journals: [
    "International Journal of Advances in Applied Sciences (IJAAS)",
    "International Journal of Informatics and Communication Technology (IJ-ICT)",
  ],
  journalStatement:
    "Selected high-quality papers will be recommended for publication in the following Scopus Indexed journals, subject to their respective peer-review processes and editorial approval.",
  approvalStatement:
    "Publication is subject to peer review and publisher approval.",
  summary:
    "Springer Proceedings: Lecture Notes in Electrical Engineering (Awaiting Approval). Selected high-quality papers will be recommended for publication in International Journal of Advances in Applied Sciences (IJAAS) and International Journal of Informatics and Communication Technology (IJ-ICT), subject to their respective peer-review processes and editorial approval. Publication is subject to peer review and publisher approval.",
} as const;

export const tracks = [
  "Power Electronics and Energy Conversion",
  "Renewable Energy Systems",
  "Electric Vehicles and Electrified Transportation",
  "Artificial Intelligence in Energy Systems",
  "Hydrogen Energy Technologies",
  "Smart Grid and Energy Storage",
  "Energy Management, Control and Optimization",
  "Sustainable Energy Technologies and Microgrids",
  "Power System Protection, Reliability and Cybersecurity",
  "Intelligent Computing and AI for Sustainable Energy",
  "Allied and Other Emerging Energy Technologies",
] as const;

export const features = [
  "Distinguished Keynote Lectures",
  "Technical Paper Presentations",
  "Special Sessions and Tutorials",
  "Industry Exhibitions",
] as const;

export const objectives = [
  "Provide a global forum for researchers and practitioners to present original research.",
  "Foster interdisciplinary collaboration between academia, industry, and research organizations.",
  "Advance knowledge in AI applications, sustainable energy, and future electrification.",
  "Promote technology transfer and commercialization of research outcomes.",
  "Build lasting professional networks among the global engineering community.",
] as const;

/** Scrolling announcement strip on the home page. */
export const newsTicker = [
  "🎉 AI-SGE 2027 — First International Conference jointly organised by Dept. of EEE & Dept. of EIE (SRMIST), UNITEN Malaysia & UAD Indonesia",
  "📅 Conference Dates: 18–19 March 2027 | Pre-Conference Workshop: 16–17 March 2027",
  "📝 Paper Submission via Microsoft CMT",
  "📖 Springer Proceedings: Lecture Notes in Electrical Engineering (Awaiting Approval)",
  "🌍 Selected high-quality papers recommended for Scopus Indexed journals (IJAAS & IJ-ICT), subject to peer review & editorial approval",
  "🗓️ Digest Submission Deadline: 15 January 2027",
  "📍 Venue: Mini Hall, Dr. T. P. Ganesan Auditorium, SRMIST, Kattankulathur, India",
] as const;
