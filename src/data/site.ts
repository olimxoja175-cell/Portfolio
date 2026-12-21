/**
 * The shape of the site's content.
 *
 * The content itself is edited in the admin panel (backend/). On hosts where
 * the admin does not run, the site shows the copy in published.json, written
 * by `python manage.py publish_site`.
 *
 * S is the text type: {uz, en, ru} in the stored data, a plain string on the site.
 * Words wrapped in *asterisks* are set in the italic serif accent.
 */

/** Small "Sample" tags on entries marked `sample: true`. */
export const showSampleTags = false;

/* ── Types (S is the text type: translated here, plain string on the site) ── */

export type Skill<S = string> = {
  /** Plain text, or t(...) when the name needs translating. */
  name: S | string;
  /** Optional: one line on how you use it. Leave out if you have nothing to add. */
  note?: S;
};

export type SkillCategory<S = string> = {
  title: S;
  summary: S;
  skills: Skill<S>[];
  sample?: boolean;
};

export type Experience<S = string> = {
  company: S;
  /** The company's own site, linked from its name. */
  website?: string;
  role: S;
  period: S;
  location?: S;
  summary: S;
  responsibilities: S[];
  achievements: S[];
  tech: string[];
  sample?: boolean;
};

export type Project<S = string> = {
  slug: string;
  name: S;
  type: S;
  /** Leave empty ("") to hide it. */
  year: string;
  role: S;
  description: S;
  /** Longer text for the project page. One entry per paragraph. */
  story: S[];
  features: S[];
  tech: string[];
  /** Leave empty ("") to hide the button. */
  github: string;
  live: string;
  /**
   * Real cover: put a file in /public/projects and point to it, e.g.
   *   cover: { type: "image", src: "/projects/my-app.jpg" }
   *   cover: { type: "video", src: "/projects/my-app.mp4" }
   * Without a cover the site draws an abstract one from `tone`.
   */
  cover?: { type: "image" | "video"; src: string; /** Shown instead of `src` on light backgrounds. */ srcLight?: string };
  tone: string;
  /** Listed compactly under "Smaller work" instead of as a big card. */
  small?: boolean;
  sample?: boolean;
};

export type Education<S = string> = {
  title: S;
  place: S;
  period: string;
  note?: S;
  /** Certificates: a picture of the document and a link to verify it. */
  image?: string;
  link?: string;
  sample?: boolean;
};

export type Achievement<S = string> = {
  title: S;
  year: string;
  description: S;
  sample?: boolean;
};

export type SiteData<S = string> = {
  profile: {
    firstName: string;
    /** Add your surname here; the hero sets it on a second line. */
    lastName: string;
    title: S;
    intro: S;
    location: S;
    /** IANA time zone, used for the live local clock. */
    timeZone: string;
    available: boolean;
    availabilityText: S;
    /** Optional portrait, e.g. "/images/portrait.jpg". Empty shows a monogram. */
    portrait: string;
    /** One file per language, in /public. */
    cv: S;
    /** Your public address once deployed. Used for SEO and link previews. */
    url: string;
    sample?: boolean;
  };
  about: {
    statement: S;
    paragraphs: S[];
    philosophy: { title: S; text: S }[];
    interests: S[];
    softSkills: S[];
    sample?: boolean;
  };
  skills: SkillCategory<S>[];
  experience: Experience<S>[];
  projects: Project<S>[];
  education: Education<S>[];
  certifications: Education<S>[];
  achievements: Achievement<S>[];
  contact: {
    heading: S;
    message: S;
    email: string;
    telegram?: { label: string; href: string } | null;
    github?: { label: string; href: string } | null;
    linkedin?: { label: string; href: string } | null;
    /** Optional. Leave out to hide the row. */
    phone?: { label: string; href: string } | null;
    sample?: boolean;
  };
};
