import { site } from "@/lib/site";

/** The row of text links: Email, CV, LinkedIn, GitHub and Upwork. A link with no address is left out. */
export function ProfileLinks({ email = true, className = "" }: { email?: boolean; className?: string }) {
  const links = [
    email ? { label: "Email", href: `mailto:${site.email}`, external: false } : null,
    { label: "CV", href: site.cv, external: false },
    { label: "LinkedIn", href: site.links.linkedin, external: true },
    { label: "GitHub", href: site.links.github, external: true },
    site.links.upwork ? { label: "Upwork", href: site.links.upwork, external: true } : null,
  ].filter((l) => l !== null);

  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-1 ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href} className="inline-block py-2" {...(l.external ? { rel: "noopener noreferrer" } : {})}>
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
