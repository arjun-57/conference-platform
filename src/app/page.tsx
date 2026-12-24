import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CalendarDays,
  ExternalLink,
  FileText,
  MapPin,
  UserCheck,
  Users,
  Zap,
} from "lucide-react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { AnnouncementPopup } from "@/components/sections/AnnouncementPopup";
import { HeroBackground } from "@/components/sections/HeroBackground";
import { MilestoneCountdown } from "@/components/sections/MilestoneCountdown";
import { NewsTicker } from "@/components/sections/NewsTicker";
import { Reveal } from "@/components/ui/Reveal";
import { getCampusImages, getCampusVideo } from "@/lib/media";
import {
  committeePreview,
  conference,
  conferenceWindow,
  isSubmissionOpen,
  orTBD,
  publication,
  submission,
  tracks,
} from "@/config";

/** The three quick-access cards beneath the countdown. */
const quickAccess = [
  {
    icon: ExternalLink,
    title: "Submission Portal",
    subtitle: submission.platform,
    description:
      "Submit your research paper through the official Microsoft CMT portal.",
    href: submission.portalUrl || "/cfp",
    label: "Submit Now",
    external: isSubmissionOpen,
    disabled: !isSubmissionOpen,
  },
  {
    icon: BookOpen,
    title: "Conference Theme",
    subtitle: "AI & Sustainable Green Energy",
    description:
      "Explore the conference scope, research tracks, and submission guidelines.",
    href: "/cfp",
    label: "View Tracks",
    external: false,
    disabled: false,
  },
  {
    icon: UserCheck,
    title: "Registration",
    subtitle: "Fees, Accommodation & Travel",
    description:
      "Find registration categories, fees, accommodation and travel information.",
    href: "/registration",
    label: "View Registration",
    external: false,
    disabled: false,
  },
];

export default function HomePage() {
  // Discovered at build time — drop files into public/ and redeploy.
  const campusImages = getCampusImages();
  const campusVideo = getCampusVideo();

  return (
    <div>
      <AnnouncementPopup />

      {/* ── HERO (TWO-COLUMN OVER FULL-BLEED SLIDESHOW) ── */}
      <section className="relative isolate overflow-hidden py-14 text-white sm:py-18 lg:py-20">
        <HeroBackground
          images={campusImages}
          video={campusVideo}
          variant="home"
        />

        <div className="container">
          <div className="grid items-center gap-8 lg:grid-cols-[1.28fr_0.92fr] lg:gap-10">
            {/* LEFT COLUMN: Conference Introduction, Info Panel & CTAs */}
            <div className="text-left">
              <p className="hero-fade-in text-xs font-bold uppercase tracking-[0.28em] text-brand-light drop-shadow-[0_2px_6px_rgba(12,20,60,0.75)] sm:text-sm">
                {conference.edition}
              </p>

              <h1 className="hero-fade-up hero-delay-100 mt-3 text-4xl font-black tracking-tight drop-shadow-[0_3px_12px_rgba(12,20,60,0.75)] sm:text-5xl lg:text-6xl">
                {conference.name}
              </h1>

              <p className="hero-fade-in hero-delay-200 mt-3 max-w-2xl text-base font-semibold leading-relaxed text-white/95 drop-shadow-[0_2px_8px_rgba(12,20,60,0.75)] sm:text-lg">
                {conference.fullName}.
              </p>

              {/* Compact translucent conference information panel */}
              <div className="hero-fade-up hero-delay-300 mt-6 rounded-2xl border border-white/25 bg-brand-dark/75 p-4 shadow-2xl backdrop-blur-md sm:p-5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <CalendarDays className="mt-0.5 size-4 shrink-0 text-brand-light" />
                    <div className="text-xs leading-relaxed sm:text-[0.82rem]">
                      <strong className="block font-bold text-brand-light">
                        Conference Dates
                      </strong>
                      <span className="text-white/95">
                        {conferenceWindow.display}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-brand-light" />
                    <div className="text-xs leading-relaxed sm:text-[0.82rem]">
                      <strong className="block font-bold text-brand-light">
                        Hosted at
                      </strong>
                      <span className="text-white/95">
                        {conference.location}.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5 space-y-2.5 border-t border-white/15 pt-3.5 text-xs leading-relaxed sm:text-[0.82rem]">
                  <div className="flex items-start gap-2.5">
                    <Building2 className="mt-0.5 size-4 shrink-0 text-brand-light" />
                    <div>
                      <strong className="font-bold text-brand-light">
                        Joint Organisers:{" "}
                      </strong>
                      <span className="text-white/90">
                        Jointly organised by: {conference.organisedWith}.
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Award className="mt-0.5 size-4 shrink-0 text-brand-light" />
                    <div>
                      <strong className="font-bold text-brand-light">
                        Institutional Association:{" "}
                      </strong>
                      <span className="text-white/90">
                        {conference.sparkLine}, {conference.ministryLine}.
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary CTA buttons */}
              <div className="hero-fade-up hero-delay-400 mt-6 flex flex-wrap gap-3.5">
                <Link
                  href="/cfp"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-light px-7 text-sm font-bold text-brand-dark shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white sm:h-12 sm:px-8 sm:text-base"
                >
                  For Authors <ArrowRight className="size-4" />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex h-11 items-center rounded-full border border-white/65 bg-brand-dark/35 px-7 text-sm font-bold text-white backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-brand-dark sm:h-12 sm:px-8 sm:text-base"
                >
                  Explore Conference
                </Link>
              </div>
            </div>

            {/* RIGHT COLUMN: SRM Institute Introductory Video */}
            <div className="hero-slide-right hero-delay-300">
              <div className="rounded-2xl border border-white/25 bg-brand-dark/70 p-3.5 shadow-2xl backdrop-blur-md sm:p-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-brand-light">
                  Host Institution
                </p>
                <h2 className="mt-1 text-base font-extrabold leading-snug text-white sm:text-lg">
                  Discover SRM Institute of Science and Technology
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-white/80">
                  Explore the institution hosting AI-SGE 2027 and discover its
                  academic and research environment.
                </p>

                <div className="relative mt-3 aspect-video w-full overflow-hidden rounded-xl border border-white/20 bg-black/40 shadow-inner">
                  <iframe
                    src="https://www.youtube.com/embed/8SvHZifcxm8?rel=0"
                    title="Discover SRM Institute of Science and Technology"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    loading="lazy"
                    className="absolute inset-0 size-full border-0"
                  />
                </div>

                <div className="mt-2.5 flex items-center justify-between text-[11px] text-white/70">
                  <span>SRMIST, Kattankulathur, India</span>
                  <a
                    href="https://youtu.be/8SvHZifcxm8?si=qDKh4bFDlHj67UtL"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-brand-light transition-colors hover:text-white hover:underline"
                  >
                    Watch on YouTube <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWS TICKER ── */}
      <NewsTicker />

      {/* ── LIVE COUNTDOWN ── */}
      <section className="bg-brand-dark py-14">
        <Reveal variant="fade-in" className="container flex flex-col items-center gap-8">
          <MilestoneCountdown />
          <p className="text-center text-sm text-white/60">
            {conferenceWindow.display} · {conference.location}
          </p>
        </Reveal>
      </section>

      {/* ── QUICK ACCESS ── */}
      <section className="container py-20 lg:py-24">
        <SectionHeading
          eyebrow="Quick Access"
          title="Everything you need in one place"
          align="center"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {quickAccess.map((card, i) => (
            <Reveal key={card.title} variant="fade-up" delay={i * 90}>
              <article
                className={`content-card flex h-full flex-col items-center p-8 text-center ${
                  card.disabled ? "opacity-70" : ""
                }`}
              >
                <div className="flex size-14 items-center justify-center rounded-2xl bg-brand-dark text-white">
                  <card.icon className="size-7" />
                </div>
                <h3 className="mt-5 text-xl font-black text-brand-dark">
                  {card.title}
                </h3>
                <p className="mt-1 text-sm font-semibold text-brand">
                  {card.subtitle}
                </p>
                <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">
                  {card.description}
                </p>

                {card.disabled ? (
                  <span className="mt-6 inline-flex rounded-full bg-muted px-6 py-2.5 text-sm font-bold text-muted-foreground">
                    {card.label}
                  </span>
                ) : card.external ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand"
                  >
                    {card.label} <ExternalLink className="size-4" />
                  </a>
                ) : (
                  <Link
                    href={card.href}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand"
                  >
                    {card.label} <ArrowRight className="size-4" />
                  </Link>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PUBLICATION ── */}
      <section className="bg-muted/60 py-16 lg:py-20">
        <div className="container">
          <Reveal variant="fade-up" className="mx-auto max-w-4xl">
            <div className="content-card grid gap-6 p-8 md:grid-cols-[auto_1fr] md:p-10">
              <div className="flex items-center justify-center rounded-2xl bg-white p-2">
                <Image
                  src="/images/springer-logo.png"
                  alt="Springer logo"
                  width={140}
                  height={140}
                  className="h-20 w-auto object-contain transition-transform duration-200 hover:scale-105"
                />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-widest text-brand">
                  Publication
                </p>
                <h2 className="mt-2 text-2xl font-black text-brand-dark">
                  {publication.headline}
                </h2>
                <p className="mt-4 leading-8 text-muted-foreground">
                  <strong className="text-brand-dark">Springer Proceedings:</strong>{" "}
                  {publication.proceedings}{" "}
                  <span className="font-semibold text-brand-dark">
                    ({publication.proceedingsStatus})
                  </span>
                  .
                </p>
                <p className="mt-3 leading-8 text-muted-foreground">
                  {publication.journalStatement}
                </p>
                <ul className="mt-2 list-disc pl-5 text-sm leading-7 font-medium text-brand-dark">
                  {publication.journals.map((journal) => (
                    <li key={journal}>{journal}</li>
                  ))}
                </ul>
                <p className="mt-3 text-sm font-medium text-muted-foreground">
                  {publication.approvalStatement}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── ORGANIZING COMMITTEE PREVIEW & INSTITUTIONAL AFFILIATIONS ── */}
      <section className="container py-20 lg:py-24">
        <SectionHeading
          eyebrow="Leadership"
          title="Organizing Committee"
          description={`${conference.name} is jointly organized by SRMIST, UNITEN Malaysia, and UAD Indonesia under distinguished academic leadership.`}
          align="center"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {committeePreview.map((member, i) => (
            <Reveal key={`${member.name}-${member.tag}`} variant="fade-up" delay={i * 75}>
              <article className="content-card h-full p-6 text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-brand-light/40 text-brand-dark">
                  <Users className="size-5" />
                </div>
                <span className="mt-4 inline-block rounded-full bg-brand-light/30 px-3 py-0.5 text-xs font-bold text-brand-dark">
                  {member.tag}
                </span>
                <h3 className="mt-2 font-bold leading-snug text-brand-dark">
                  {orTBD(member.name)}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal variant="fade-in" delay={150} className="mt-8 text-center">
          <Link
            href="/committee"
            className="inline-flex items-center gap-2 font-bold text-brand-dark transition-colors hover:text-brand"
          >
            View full committee <ArrowRight className="size-4" />
          </Link>
        </Reveal>

        {/* ── INSTITUTIONAL COLLABORATORS & SUPPORTING AFFILIATIONS ── */}
        <div className="mt-16 border-t border-border pt-14">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* International Institutional Collaborators */}
            <Reveal variant="slide-left" className="rounded-2xl border border-border bg-muted/45 p-6 sm:p-8">
              <p className="text-center text-xs font-bold uppercase tracking-widest text-brand">
                International Institutional Collaborators
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="group flex flex-col items-center justify-between gap-3 rounded-xl border border-border bg-white p-5 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-20 items-center justify-center">
                    <Image
                      src="/images/WhatsApp Image 2026-12-24 at 1.11.47 PM.jpeg"
                      alt="Universiti Tenaga Nasional (UNITEN), Malaysia"
                      width={322}
                      height={157}
                      className="max-h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-xs font-bold leading-snug text-brand-dark">
                    Universiti Tenaga Nasional (UNITEN), Malaysia
                  </p>
                </div>

                <div className="group flex flex-col items-center justify-between gap-3 rounded-xl border border-border bg-white p-5 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-20 items-center justify-center">
                    <Image
                      src="/images/WhatsApp Image 2026-12-24 at 1.10.58 PM.jpeg"
                      alt="Universitas Ahmad Dahlan (UAD), Indonesia"
                      width={512}
                      height={512}
                      className="max-h-18 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-xs font-bold leading-snug text-brand-dark">
                    Universitas Ahmad Dahlan (UAD), Indonesia
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Supporting Affiliations */}
            <Reveal variant="slide-right" className="rounded-2xl border border-border bg-soft-lime/35 p-6 sm:p-8">
              <p className="text-center text-xs font-bold uppercase tracking-widest text-brand">
                Supporting Affiliations
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="group flex flex-col items-center justify-between gap-3 rounded-xl border border-border bg-white p-5 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-20 items-center justify-center">
                    <Image
                      src="/images/WhatsApp Image 2026-12-24 at 1.12.50 PM.jpeg"
                      alt="Ministry of Education, Government of India"
                      width={1600}
                      height={742}
                      className="max-h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-xs font-bold leading-snug text-brand-dark">
                    Ministry of Education
                  </p>
                </div>

                <div className="group flex flex-col items-center justify-between gap-3 rounded-xl border border-border bg-white p-5 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                  <div className="flex h-20 items-center justify-center">
                    <Image
                      src="/images/WhatsApp Image 2026-12-24 at 1.13.02 PM.jpeg"
                      alt="Scheme for Promotion of Academic and Research Collaboration (SPARC)"
                      width={302}
                      height={117}
                      className="max-h-16 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                  <p className="text-xs font-bold leading-snug text-brand-dark">
                    Scheme for Promotion of Academic and Research Collaboration (SPARC)
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CONFERENCE THEMES ── */}
      <section className="bg-muted/60 py-16 lg:py-20">
        <div className="container">
          <SectionHeading
            eyebrow="Research Areas"
            title="Conference Themes"
            align="center"
          />
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tracks.map((track, i) => (
              <Reveal key={track} variant="fade-up" delay={(i % 6) * 60}>
                <article className="content-card flex h-full items-start gap-4 p-5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-dark text-white">
                    <Zap className="size-5" />
                  </div>
                  <h3 className="pt-1.5 font-bold text-brand-dark">{track}</h3>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal variant="fade-in" delay={120} className="mt-8 text-center">
            <Link
              href="/cfp"
              className="inline-flex items-center gap-2 font-bold text-brand-dark transition-colors hover:text-brand"
            >
              View full call for papers <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── ABOUT OVERVIEW ── */}
      <section className="container py-20 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal variant="slide-left">
            <SectionHeading
              eyebrow="About the Conference"
              title="A premier international platform for energy research"
            />
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              {conference.description}
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              Jointly organised by{" "}
              <strong className="text-brand-dark">
                Department of Electrical and Electronics Engineering
              </strong>{" "}
              and{" "}
              <strong className="text-brand-dark">
                Department of Electronics and Instrumentation Engineering
              </strong>
              , {conference.host} - Kattankulathur,{" "}
              <strong className="text-brand-dark">
                Universiti Tenaga Nasional (UNITEN), Malaysia
              </strong>{" "}
              and{" "}
              <strong className="text-brand-dark">
                Universitas Ahmad Dahlan (UAD), Indonesia
              </strong>
              , the conference is envisioned as a recurring event hosted by the
              three partner universities on a rotational basis.
            </p>
            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 font-bold text-brand-dark transition-colors hover:text-brand"
            >
              Read more about the conference <ArrowRight className="size-4" />
            </Link>
          </Reveal>

          <Reveal variant="slide-right" className="rounded-3xl bg-brand-dark p-8 text-white sm:p-10">
            <FileText className="size-9 text-brand-light" />
            <h2 className="mt-5 text-2xl font-black">
              We warmly welcome you to {conference.name}
            </h2>
            <p className="mt-4 leading-8 text-white/75">
              {conference.venueNote} Join us to engage with cutting-edge research
              and innovation in AI and sustainable green energy technologies.
            </p>
            <Link
              href="/venue"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-light px-7 py-3 font-bold text-brand-dark transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              Explore the Venue <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
