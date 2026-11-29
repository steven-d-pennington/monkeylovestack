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
};

/** True once factory.json says the site is launched. Until then nothing is indexable. */
export const launched: boolean = factory.launched;

export const client = factory.client;
export const site = siteContent;
export const work: Work[] = workList;

/** Pre-launch notices (the draft banner) disappear at launch. */
export const prelaunchOnly = !launched;
