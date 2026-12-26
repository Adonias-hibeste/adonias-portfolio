import Image from "next/image";
import type { Lang } from "@/lib/i18n";
import { getText } from "@/lib/text";
import type { WorkItem } from "@/lib/work";

/**
 * The image of a project on a card or in a list, in a well of the brand colour:
 * one wide screenshot, or up to three phone screenshots side by side.
 * Returns nothing when the project has no image.
 */
export function WorkImage({
  item,
  sizes,
  priority = false,
  large = false,
  lang = "en",
}: {
  item: Pick<WorkItem, "images" | "format" | "confidential">;
  /** The `sizes` value for one wide image. */
  sizes: string;
  priority?: boolean;
  /** The large 4:3 well in the list on /work. */
  large?: boolean;
  lang?: Lang;
}) {
  const [first] = item.images;
  if (!first) return null;

  if (item.confidential) {
    return (
      <div className={`shot overflow-hidden ${large ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
        <Image
          src={first.src}
          alt={getText(lang).ui.blurredAlt}
          width={first.width}
          height={first.height}
          sizes={sizes}
          className="confidential-image h-full w-full object-cover"
        />
      </div>
    );
  }

  if (item.format === "phone") {
    return (
      <div className={large ? "well well-large" : "well"}>
        {item.images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes={large ? "(min-width: 48rem) 160px, 30vw" : "(min-width: 48rem) 140px, 30vw"}
            priority={priority && i === 0}
            className="shot"
          />
        ))}
      </div>
    );
  }

  return (
    <div className={large ? "well well-wide well-large" : "well well-wide"}>
      <Image
        src={first.src}
        alt={first.alt}
        width={first.width}
        height={first.height}
        sizes={sizes}
        priority={priority}
        className="shot aspect-[16/10] object-cover object-top"
      />
    </div>
  );
}
