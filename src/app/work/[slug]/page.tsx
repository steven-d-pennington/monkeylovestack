import Link from "next/link";
import { notFound } from "next/navigation";
import { WorkShot } from "@/components/WorkShot";
import { Contact, Footer, Header } from "@/components/system/Sections";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbData, projectData } from "@/components/seo/projectData";
import { pageMetadata } from "@/lib/seo";
import { publishedWork, workBySlug } from "@/lib/site";

export function generateStaticParams() {
  return publishedWork.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = workBySlug(slug);
  if (!item) return {};
  return pageMetadata({
    path: `/work/${item.slug}`,
    title: item.pageTitle,
    description: item.summary,
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = workBySlug(slug);
  if (!item) notFound();
  const others = publishedWork.filter((other) => other.slug !== item.slug);

  return (
    <div data-theme="card" className="flex-1">
      <Header />
      <JsonLd data={projectData(item)} />
      <JsonLd
        data={breadcrumbData([
          { name: "Work", path: "/work" },
          { name: item.title, path: `/work/${item.slug}` },
        ])}
      />
      <main id="top">
        <article className="py-14 md:py-20">
          <div className="ds-container">
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <Link href="/" className="inline-flex min-h-11 items-center hover:underline">
                Home
              </Link>
              <span aria-hidden="true"> / </span>
              <Link href="/work" className="inline-flex min-h-11 items-center hover:underline">
                Work
              </Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{item.title}</span>
            </nav>
            <p className="ds-eyebrow mt-4">{item.kind}</p>
            <h1 className="ds-h2 mt-3 max-w-3xl">{item.title}</h1>
            <p className="ds-lead mt-4 max-w-2xl">{item.blurb}</p>
            <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
              <WorkShot item={item} priority />
              <div>
                {item.story.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="ds-body mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <div className="mt-12 grid gap-10 md:grid-cols-2">
              <section>
                <h2 className="ds-h3">What I built</h2>
                <ul className="ds-body mt-4 list-disc space-y-2 pl-5">
                  {item.built.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h2 className="ds-h3">Built with</h2>
                <p className="ds-body mt-4">{item.tools}</p>
                {item.url ? (
                  <p className="mt-6">
                    <a href={item.url} className="ds-btn ds-btn-secondary max-w-full whitespace-normal break-all text-center">
                      Visit {item.address}
                    </a>
                  </p>
                ) : null}
              </section>
            </div>
            <section className="mt-16">
              <h2 className="ds-h3">More of my work</h2>
              <ul className="mt-4 flex flex-wrap gap-x-6">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link href={`/work/${other.slug}`} className="ds-link">
                      {other.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </article>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
