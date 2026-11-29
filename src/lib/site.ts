import factory from "../../factory.json";
import siteContent from "../../content/site.json";
import directionList from "../../content/directions.json";
import reviewContent from "../../content/review.json";
import workList from "../../content/work.json";

export type Direction = { id: string; name: string; idea: string };

/** One showcase project. `pending` is set while permission to show it is outstanding. */
export type Work = {
  slug: string;
  title: string;
  kind: string;
  blurb: string;
  url: string;
  address: string;
  image: string;
  pending: string;
};

/** True once factory.json says the site is launched. Until then nothing is indexable. */
export const launched: boolean = factory.launched;

export const client = factory.client;
export const site = siteContent;
export const directions: Direction[] = directionList;
export const review = reviewContent;
export const work: Work[] = workList;

/** Pre-launch pages (the review page and mockup directions) disappear at launch. */
export const prelaunchOnly = !launched;
