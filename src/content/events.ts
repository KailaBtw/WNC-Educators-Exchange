import { withBase } from "../lib/paths";
import {
  januarySponsorOrgs,
  novemberParticipatingOrgs,
  type PartnerOrg,
} from "./partners";

export type ProgramSession = {
  id: string;
  time: string;
  title: string;
  /** One-line teaser shown on the timeline card. */
  blurb: string;
  leads?: string;
  detail?: string;
  topics?: string[];
  link?: { href: string; label: string };
};

export type EventItem = {
  slug: string;
  title: string;
  category: string;
  dateLabel: string;
  status: "upcoming" | "past";
  summary: string;
  location?: string;
  images: { src: string; alt: string; caption?: string; subtitle?: string }[];
  /** Optional modal / hero banner override (defaults to first gallery image). */
  bannerSrc?: string;
  /** Simple bullet program (past events / fallback). */
  program?: string[];
  /**
   * Blog-style narrative paragraphs for a recap page.
   * Supports inline links written as [label](/root-path or https://url).
   */
  story?: string[];
  /** Structured program (session title + speakers) for recap pages. */
  sessions?: ProgramSession[];
  /** Participating / sponsor organizations for logo strip. */
  participatingOrgs?: PartnerOrg[];
};

const novemberTableTopics = [
  "Differentiating Instruction for Different Student Ethical Stances",
  "No Tech, Low Tech “solutions”",
  "AI Equity and Free vs. Paid Tools",
  "Governance, Guidance, Autonomy, Clarity",
  "AI and Employment",
  "Human Concerns in a world of AI",
  "How does AI change thinking and learning?",
];

/** Store root paths here; base prefix applied once on export. */
const eventsRaw: EventItem[] = [
  {
    slug: "november-2026",
    title: "Western North Carolina AI Educators’ Exchange",
    category: "Past Event",
    dateLabel: "November 13, 2026",
    status: "past",
    summary:
      "Educators from across Western North Carolina met at Mars Hill University to compare what their campuses are doing with AI. The program also introduced the 2027 Student AI Innovator Award.",
    location: "Student Center · Mars Hill University",
    story: [
      "The November 2026 WNC Educators’ Exchange began on a cold, foggy morning at Mars Hill University. The fog made a beautiful backdrop against the Appalachian Mountains. Mars Hill sits in a valley surrounded by tall mountains, so everyone had a wonderful view of what this area has to offer.",
      "The event was on the top floor of the Mars Hill Student Center, a new student union building that also houses student services, such as financial aid, along its main corridors.",
      "Spirits were high from the start, with coffee, snacks, and time to network. Many of the educators had been at earlier events, so it was useful to hear what other people have put in place since the last meeting.",
      "That is the point of the Exchange: to open up discussion and support collaboration, including the [2027 Student AI Innovator Award](/contest).",
    ],
    participatingOrgs: novemberParticipatingOrgs,
    images: [
      {
        src: "/images/events/archive/brain-04.jpg",
        alt: "Educators seated at round tables across a convention center floor",
        caption: "In the room",
        subtitle: "From recent WNC educator gatherings",
      },
      {
        src: "/images/events/archive/brain-03.jpg",
        alt: "Educators networking at round tables in a large hall",
        caption: "Networking",
        subtitle: "Cross-campus conversation",
      },
      {
        src: "/images/events/archive/brain-05.jpg",
        alt: "Wide view of the Brainhub AI Summit floor with educators at round tables",
        caption: "Full house",
        subtitle: "Brainhub · June 2026",
      },
    ],
    sessions: [
      {
        id: "welcome",
        time: "9:30 – 10:00 am",
        title: "Welcome",
        blurb: "Host welcome and opening remarks",
        leads: "Chris Cain and Mars Hill Leadership · Bill Sederburg",
        detail:
          "Chris Cain and Mars Hill leadership welcomed the group, and Bill Sederburg gave opening remarks.",
      },
      {
        id: "issues-context",
        time: "10:00 – 10:20 am",
        title: "Issues in AI and Education: The Western North Carolina Context",
        blurb: "Survey snapshot and regional context",
        leads: "Jonathan Wade",
        detail:
          "Jonathan Wade shared a summary of the pre-survey on issues in AI and education, then led a discussion of the challenges it raised. The session included a demonstration of avatars and a discussion of agentic course completion. It also introduced the table topics and the resources offered by hosts, sponsors, and speakers.",
      },
      {
        id: "campus-intros",
        time: "10:20 – 10:40 am",
        title: "Campus Introductions",
        blurb: "Campus share-outs",
        leads: "Chris Cain",
        detail:
          "Chris Cain facilitated campus share-outs. Invited institutions and their lead representatives introduced their current AI work.",
      },
      {
        id: "sherlock",
        time: "10:40 – 11:30 am",
        title:
          "More than a Human in the Loop: Equipping Learners for Cognitive Sovereignty in a world of AI",
        blurb: "Keynote on learning with AI",
        leads: "Dr. John Sherlock, Professor, Western Carolina University",
        detail:
          "Dr. Sherlock drew on international work on AI, learning, pedagogy, and human development, including an EDUCAUSE / Dell faculty cohort on teaching and learning with AI.",
        link: {
          href: "https://members.educause.edu/john-sherlock",
          label: "John Sherlock · EDUCAUSE profile",
        },
      },
      {
        id: "lunch-conversations",
        time: "11:30 – 1:00 pm",
        title: "Lunch Conversations",
        blurb: "Table topics during lunch",
        leads: "Ian Selig",
        detail:
          "Ian Selig led table conversations over lunch, with each table working from a printed topic. The topics were:",
        topics: novemberTableTopics,
      },
      {
        id: "scapin",
        time: "1:00 – 1:50 pm",
        title: "Answers to Evidence: Assessment in the Age of AI",
        blurb: "Rethinking assessment with AI",
        detail:
          "Tim Scapin of Haywood Community College was planned to lead this session on assessment in the age of AI. He was unable to attend because he was sick.",
      },
      {
        id: "bring-together",
        time: "1:50 – 2:20 pm",
        title: "Bringing Together the Day",
        blurb: "Synthesis of what we heard",
        leads: "Jonathan Wade",
        detail: "Jonathan Wade pulled together what the group had heard over the course of the day.",
      },
      {
        id: "contest",
        time: "2:20 – 2:40 pm",
        title: "2027 Student AI Innovator Award",
        blurb: "Award launch and how to enter",
        leads: "Steven Young",
        detail:
          "Steven Young introduced the 2027 Student AI Innovator Award, covering categories, timeline, and how to nominate student work.",
        link: { href: "/contest", label: "2027 award guidelines" },
      },
      {
        id: "wrap",
        time: "2:40 – 3:00 pm",
        title: "Wrap-Up and Next Steps",
        blurb: "Closing and what comes next",
        leads: "Bill Sederburg",
        detail: "Bill Sederburg closed the day and covered next steps.",
      },
    ],
  },
  {
    slug: "brain-hub",
    title: "Brainhub",
    category: "Past Event",
    dateLabel: "June 2026",
    status: "past",
    summary:
      "WNC educators packed an Asheville floor to share classroom AI practice, workforce pathways, and what campuses were trying next.",
    location: "Asheville",
    images: [
      {
        src: "/images/events/archive/brain-04.jpg",
        alt: "Convention center floor filled with educators at round tables",
        caption: "On the floor",
        subtitle: "Brainhub · June 2026",
      },
      {
        src: "/images/events/archive/brain-05.jpg",
        alt: "Elevated view of the Brainhub AI Summit with full round tables",
        caption: "Full house",
        subtitle: "Asheville Athletics venue",
      },
      {
        src: "/images/events/archive/brain-02.jpg",
        alt: "Educators gathered for Brainhub sessions",
        caption: "Opening energy",
        subtitle: "Faculty and partners filling the room",
      },
      {
        src: "/images/events/archive/brain-03.jpg",
        alt: "Two educators talking beside round tables at Brainhub",
        caption: "Networking",
        subtitle: "Cross-campus contacts between sessions",
      },
      {
        src: "/images/events/archive/brain-01.jpg",
        alt: "Attendees checking in at the Brainhub registration table",
        caption: "Check-in",
        subtitle: "NC Works partners at the desk",
      },
      {
        src: "/images/events/archive/brain-06.jpg",
        alt: "Educator listening at a Brainhub round table",
        caption: "In session",
        subtitle: "Table talk during the program",
      },
      {
        src: "/images/events/archive/brain-07.jpg",
        alt: "Educator smiling during conversation at Brainhub",
        caption: "In conversation",
        subtitle: "Practice sharing across institutions",
      },
      {
        src: "/images/events/archive/brain-08.jpg",
        alt: "Brainhub attendees engaged in discussion",
        caption: "Table talk",
        subtitle: "Campus partners comparing notes",
      },
      {
        src: "/images/events/archive/brain-09.jpg",
        alt: "Educators talking between Brainhub sessions",
        caption: "Between sessions",
        subtitle: "Cross-campus contacts",
      },
    ],
    program: [
      "Opening context: AI in WNC classrooms",
      "Breakout: guidance over prohibition",
      "Workforce board pathway discussion",
      "Closing notes and next convening",
    ],
  },
  {
    slug: "january-event",
    title: "January AI Summit",
    category: "Past Event",
    dateLabel: "January 23, 2026",
    status: "past",
    summary:
      "Campus leads compared survey findings and classroom practice. Those conversations became the Top 10 Issues.",
    participatingOrgs: januarySponsorOrgs,
    bannerSrc: "/images/events/archive/jan-11.jpg",
    images: [
      {
        src: "/images/events/archive/jan-01.jpg",
        alt: "Panelists seated at a wood conference table during the January AI Summit",
        caption: "Summit panel",
        subtitle: "January 23, 2026",
      },
      {
        src: "/images/events/archive/jan-03.jpg",
        alt: "Panelist in a purple blazer gesturing while speaking at the January AI Summit",
        caption: "On the mic",
        subtitle: "Ideas that shaped the Top 10 Issues",
      },
      {
        src: "/images/events/archive/jan-05.jpg",
        alt: "Panelist smiling while speaking into a microphone at the January AI Summit",
        caption: "Campus voices",
        subtitle: "Partners comparing practice",
      },
      {
        src: "/images/events/archive/jan-07.jpg",
        alt: "Educator from Warren Wilson College speaking with campus partners listed on screen",
        caption: "Open forum",
        subtitle: "Montreat, Haywood CC, and neighbors in the mix",
      },
      {
        src: "/images/events/archive/jan-09.jpg",
        alt: "Educator speaking and gesturing at the January AI Summit panel table",
        caption: "From the table",
        subtitle: "Survey themes into shared priorities",
      },
      {
        src: "/images/events/archive/jan-02.jpg",
        alt: "Panelists listening during the January AI Summit discussion",
        caption: "Listening in",
        subtitle: "Cross-campus dialogue",
      },
      {
        src: "/images/events/archive/jan-11.jpg",
        alt: "Educator speaking into a microphone at the January AI Summit",
        caption: "Policy & practice",
        subtitle: "What became the Top 10 Issues",
      },
      {
        src: "/images/events/archive/jan-12.jpg",
        alt: "January AI Summit panelists at the conference table",
        caption: "Closing stretch",
        subtitle: "Toward the next convening",
      },
    ],
    program: [
      "Survey snapshot: what educators reported",
      "Fast vs. slow knowledge dialogue",
      "Campus updates and open problems",
      "Preview of the next convening",
    ],
  },
];

export const events: EventItem[] = eventsRaw.map((event) => ({
  ...event,
  bannerSrc: event.bannerSrc ? withBase(event.bannerSrc) : undefined,
  images: event.images.map((img) => ({ ...img, src: withBase(img.src) })),
  sessions: event.sessions?.map((session) =>
    session.link ? { ...session, link: { ...session.link, href: withBase(session.link.href) } } : session,
  ),
  participatingOrgs: event.participatingOrgs?.map((org) => ({
    ...org,
    logo: org.logo ? withBase(org.logo) : undefined,
  })),
}));

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}