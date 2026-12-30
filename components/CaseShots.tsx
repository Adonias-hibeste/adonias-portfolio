import Image from "next/image";
import type { Img } from "@/lib/content";

/**
 * The screenshots of a case study. Phone screenshots stand side by side.
 * Wide ones stand two in a row, and the first takes the whole row when their number is odd.
 * They are cropped to 16:10, and one that is wider than that is shown whole.
 */
export function CaseShots({
  shots,
  format,
  label,
  priority = false,
  className = "",
}: {
  shots: Img[];
  format: "desktop" | "phone";
  label: string;
  priority?: boolean;
  className?: string;
}) {
  if (shots.length === 0) return null;
  const phone = format === "phone";
  const wideFirst = !phone && shots.length % 2 === 1;

  return (
    <ul
      aria-label={label}
      className={`grid items-start gap-4 md:gap-6 ${phone ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5" : "md:grid-cols-2"} ${className}`}
    >
      {shots.map((s, i) => (
        <li key={s.src} className={wideFirst && i === 0 ? "md:col-span-2" : undefined}>
          <Image
            src={s.src}
            alt={s.alt}
            width={s.width}
            height={s.height}
            sizes={
              phone
                ? "(min-width: 73rem) 205px, (min-width: 64rem) 20vw, (min-width: 30rem) 33vw, 50vw"
                : wideFirst && i === 0
                  ? "(min-width: 73rem) 1120px, 100vw"
                  : "(min-width: 73rem) 548px, (min-width: 48rem) 50vw, 100vw"
            }
            priority={priority && i === 0}
            style={!phone && s.width / s.height > 1.6 ? { aspectRatio: `${s.width} / ${s.height}` } : undefined}
            className={phone ? "shot h-auto w-full" : "shot aspect-[16/10] h-auto w-full object-cover object-top"}
          />
        </li>
      ))}
    </ul>
  );
}
