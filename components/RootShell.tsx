import type { Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { getText } from "@/lib/text";

/**
 * Sets the theme before the page is drawn, so a visitor who chose the dark theme never sees a light flash.
 * The choice is kept in the browser. With no choice yet, the device setting is used.
 */
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){}})()`;

/** The <html> and <body> of every page. Each language has its own layout, which uses this. */
export function RootShell({
  lang,
  fontClass,
  children,
}: {
  lang: Lang;
  fontClass: string;
  children: React.ReactNode;
}) {
  const t = getText(lang);
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    url: site.url,
    image: `${site.url}${site.ogImage}`,
    address: { "@type": "PostalAddress", addressLocality: "Addis Ababa", addressCountry: "ET" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Arba Minch University" },
    sameAs: [site.links.linkedin, site.links.github],
    knowsLanguage: ["en", "am"],
    knowsAbout: ["AI agents", "Retrieval-augmented generation", "TypeScript", "Node.js", "Flutter", "React Native", "Firebase"],
  };

  return (
    <html lang={lang} className={fontClass} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">
          {t.ui.skip}
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      </body>
    </html>
  );
}
