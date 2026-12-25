import Image from "next/image";
import { getPhoto } from "@/lib/content";
import { opening, site } from "@/lib/site";
import { ProfileLinks } from "./ProfileLinks";

/**
 * Statement sentences on the left. A real photo on the right from 900 px up,
 * and above the text at 96 px wide on smaller screens. No photo file, no photo slot.
 */
export function Opening() {
  const photo = getPhoto();
  const [first, ...rest] = opening.statements;

  return (
    <section aria-label="Introduction" className="page pt-12 md:pt-18 lg:pt-28">
      <div
        className={
          photo
            ? "grid gap-8 min-[56.25rem]:grid-cols-[minmax(0,1fr)_17.5rem] min-[56.25rem]:items-start min-[56.25rem]:gap-18"
            : undefined
        }
      >
        {photo && (
          <Image
            src={photo.src}
            alt={`Portrait of ${site.name}`}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 56.25rem) 280px, 96px"
            priority
            className="shot aspect-[4/5] w-24 object-cover min-[56.25rem]:order-2 min-[56.25rem]:w-full"
          />
        )}
        <div className="flex max-w-[48rem] flex-col gap-4 md:gap-6">
          <h1 className="statement">{first}</h1>
          {rest.map((sentence) => (
            <p key={sentence} className="statement secondary">
              {sentence}
            </p>
          ))}
          <p className="statement secondary">
            <span aria-hidden="true" className="availability-mark" />
            {opening.availability}
          </p>
        </div>
      </div>
      <ProfileLinks className="mt-8 md:mt-12" />
    </section>
  );
}
