import Link from "next/link";
import { WorkShot } from "@/components/WorkShot";
import { Contact, Footer, Header } from "@/components/system/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbData } from "@/components/seo/projectData";
import { pageMetadata } from "@/lib/seo";
import { publishedWork } from "@/lib/site";

export const metadata = pageMetadata({
  path: "/work",
  title: "Websites and apps I've built",
  description:
    "Websites and apps built by Steven Pennington: a family business site with a news show, a voice idea app, a private health tracker and a browser arcade.",
});

export default function WorkIndex() {
  return (
    <div data-theme="card" className="flex-1">
      <Header />
      <JsonLd data={breadcrumbData([{ name: "Work", path: "/work" }])} />
      <main id="top">
        <section className="py-14 md:py-20">
          <div className="ds-container">
            <p className="ds-eyebrow">Work</p>
            <h1 className="ds-h2 mt-3">Websites and apps I&apos;ve built</h1>
            <p className="ds-lead mt-4 max-w-2xl">
              From a family business&apos;s first website to apps people sign up for. Each one has a short story of what it needed and
              what I built.
            </p>
            <ul className="mt-10 grid gap-10 md:grid-cols-2">
              {publishedWork.map((item) => (
                <li key={item.slug} className="ds-clip">
                  <Link href={`/work/${item.slug}`} className="block">
                    <WorkShot item={item} />
                  </Link>
                  <p className="mt-4 text-sm font-bold uppercase tracking-wide text-muted">{item.kind}</p>
                  <h2 className="ds-h3 mt-1">
                    <Link href={`/work/${item.slug}`} className="inline-flex min-h-11 items-center hover:underline">
                      {item.title}
                    </Link>
                  </h2>
                  <p className="ds-body mt-1">{item.blurb}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
