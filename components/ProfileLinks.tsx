import { getUpwork } from "@/lib/content";
import { site } from "@/lib/site";

/** The row of text links: CV, LinkedIn, GitHub and Upwork. The Upwork link needs content/upwork.json. */
export function ProfileLinks({ className = "" }: { className?: string }) {
  const upwork = getUpwork();
  const links = [
    { label: "CV", href: site.cv, external: false },
    { label: "LinkedIn", href: site.links.linkedin, external: true },
    { label: "GitHub", href: site.links.github, external: true },
    upwork?.profile ? { label: "Upwork", href: upwork.profile, external: true } : null,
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
