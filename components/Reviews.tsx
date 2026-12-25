import { getReviews } from "@/lib/content";
import { site } from "@/lib/site";
import { Section } from "./Section";

/**
 * Two or three real quotes as text, from content/reviews.json.
 * With no file, the section is left out. Quotes are never invented.
 */
export function Reviews() {
  const reviews = getReviews().slice(0, 3);
  if (reviews.length === 0) return null;

  return (
    <Section id="reviews" label="Reviews">
      <ul className="rows measure">
        {reviews.map((r) => (
          <li key={r.quote}>
            <figure>
              <blockquote>
                <p>{r.quote}</p>
              </blockquote>
              <figcaption className="meta mt-2">
                {r.who} · {r.when}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {site.links.upwork && (
        <p className="mt-6">
          <a href={site.links.upwork} rel="noopener noreferrer" className="inline-block py-2">
            All reviews on my Upwork profile
          </a>
        </p>
      )}
    </Section>
  );
}
