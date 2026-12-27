import type { Review as ReviewData } from "@/lib/content";

/**
 * A review: the quote, then name, role, and the source with its date.
 * One phrase in the quote may be marked with **two stars** and is set in weight 500.
 */
export function Review({ review }: { review: ReviewData }) {
  const match = /^([\s\S]*?)\*\*([\s\S]+?)\*\*([\s\S]*)$/.exec(review.quote);
  const clean = (s: string) => s.replace(/\*\*/g, "");

  return (
    <figure className="card h-full">
      {/* The words of the client, as written: English on the Amharic pages too. */}
      <blockquote lang="en">
        <p>
          {match ? (
            <>
              {match[1]}
              <strong className="medium">{match[2]}</strong>
              {clean(match[3])}
            </>
          ) : (
            review.quote
          )}
        </p>
      </blockquote>
      <figcaption className="meta mt-4">
        <span className="block">{[review.name, review.role].filter(Boolean).join(", ")}</span>
        <span className="block">
          {review.source}, {review.date}
        </span>
      </figcaption>
    </figure>
  );
}
