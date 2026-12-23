import type { ReactNode } from "react";
import { About, Contact, Footer, Header, Process, Services, Work } from "./Sections";

/** A themed page: a theme, its own hero, then the shared sections. */
export function ThemedPage({
  theme,
  hero,
  servicesLayout = "grid",
  between,
}: {
  theme: "sky" | "poster" | "card" | "porch";
  hero: ReactNode;
  servicesLayout?: "grid" | "rows";
  between?: ReactNode;
}) {
  return (
    <div data-theme={theme} className="flex-1">
      <Header />
      <main id="top">
        {hero}
        {between}
        <Services layout={servicesLayout} />
        <Process />
        <Work />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
