import { getReviews, getUpwork } from "@/lib/content";
import type { Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";
import { Review } from "./Review";
import { ReviewShots } from "./ReviewShots";
import { Section } from "./Section";

/**
 * Proof: one line of Upwork facts, the reviews, then a link to the Upwork profile.
 * A review with a screenshot is shown as that screenshot. The others are cards.
 * Each part needs its file in content/. With neither file, the section is left out.
 */
export function Proof({ lang = "en" }: { lang?: Lang }) {
  const t = getText(lang);
  const upwork = getUpwork();
  const all = getReviews();
  const shots = all.flatMap((r) => (r.image ? [r.image] : []));
  const reviews = all.filter((r) => !r.image).slice(0, 3);
  if (!upwork && all.length === 0) return null;

  return (
    <Section id="proof" heading={t.ui.proof}>
      {upwork && upwork.facts.length > 0 && <p className="lead measure">Upwork: {upwork.facts.join(" · ")}</p>}
      {shots.length > 0 && <ReviewShots shots={shots} />}
      {reviews.length > 0 && (
        <ul className={`mt-6 grid gap-6 ${reviews.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3"}`}>
          {reviews.map((r) => (
            <li key={`${r.name}-${r.date}`}>
              <Review review={r} />
            </li>
          ))}
        </ul>
      )}
      {upwork?.profile && (
        <p className="mt-6">
          <a href={upwork.profile} rel="noopener noreferrer" className="inline-block py-2">
            {t.ui.upworkProfile}
          </a>
        </p>
      )}
    </Section>
  );
}
