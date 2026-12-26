import Image from "next/image";
import Link from "next/link";
import { getPhoto } from "@/lib/content";
import { localHref, type Lang } from "@/lib/i18n";
import { site } from "@/lib/site";
import { getText } from "@/lib/text";

/**
 * The opening: headline, one lead paragraph and two buttons.
 * The photo is the right column from 900 px up. Without the photo file the opening is one column.
 */
export function Opening({ lang = "en" }: { lang?: Lang }) {
  const photo = getPhoto();
  const t = getText(lang);
  const { opening } = t;

  return (
    <section aria-label={t.ui.introduction} className={`page py-12 md:py-18${photo ? " opening-photo" : ""}`}>
      <div>
        <h1 className="headline max-w-[20ch]">{opening.headline}</h1>
        <p className="lead measure mt-6">{opening.lead}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={localHref(lang, opening.primary.href)} className="button button-primary">
            {opening.primary.label}
          </Link>
          <Link href={localHref(lang, opening.secondary.href)} className="button button-secondary">
            {opening.secondary.label}
          </Link>
        </div>
      </div>
      {photo && (
        <Image
          src={photo.src}
          alt={site.name}
          width={photo.width}
          height={photo.height}
          sizes="(min-width: 56.25rem) 416px, 352px"
          priority
          className="shot portrait"
        />
      )}
    </section>
  );
}
