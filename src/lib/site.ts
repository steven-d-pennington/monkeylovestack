import factory from "../../factory.json";
import siteContent from "../../content/site.json";
import workList from "../../content/work.json";

/** One showcase project. `pending` is set while permission to show it is outstanding. */
export type Work = {
  slug: string;
  title: string;
  kind: string;
  blurb: string;
  url: string;
  address: string;
  image: string;
  /** What the screenshot shows, for people who cannot see it. */
  alt: string;
  pending: string;
  /** The project page (/work/<slug>): its title without the brand, and its search description. */
  pageTitle: string;
  summary: string;
  /** A few short paragraphs in Steven's voice. */
  story: string[];
  /** What was built, one line each. */
  built: string[];
  /** The tools, in plain words. */
  tools: string;
};

/** True once factory.json says the site is launched. Until then nothing is indexable. */
export const launched: boolean = factory.launched;

export const client = factory.client;
export const site = siteContent;
export const work: Work[] = workList;

/** Shown projects (not waiting on permission), each with its own page at /work/<slug>. */
export const publishedWork: Work[] = work.filter((item) => !item.pending);

export function workBySlug(slug: string): Work | undefined {
  return publishedWork.find((item) => item.slug === slug);
}

/** Pre-launch notices (the draft banner) disappear at launch. */
export const prelaunchOnly = !launched;
