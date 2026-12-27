import Image from "next/image";
import type { Img } from "@/lib/content";

/**
 * Reviews from Upwork in matching frames, made from the screenshots by scripts/frame-reviews.mjs. No caption, no link.
 * Two in a row, and the first takes the whole row when their number is odd.
 * The words of each review are its alt text, in English as the client wrote them.
 */
export function ReviewShots({ shots }: { shots: Img[] }) {
  const wideFirst = shots.length % 2 === 1;
  return (
    <ul className="mt-6 grid items-start gap-4 md:grid-cols-2 md:gap-6">
      {shots.map((s, i) => (
        <li key={s.src} lang="en" className={wideFirst && i === 0 ? "md:col-span-2" : undefined}>
          <Image
            src={s.src}
            alt={s.alt}
            width={s.width}
            height={s.height}
            sizes={
              wideFirst && i === 0
                ? "(min-width: 73rem) 1120px, 100vw"
                : "(min-width: 73rem) 548px, (min-width: 48rem) 50vw, 100vw"
            }
            className="shot review-shot h-auto w-full"
          />
        </li>
      ))}
    </ul>
  );
}
