import Image from "next/image";
import type { WorkItem } from "@/lib/work";

/**
 * The 16:10 image of a project on a card or in a list: one wide screenshot,
 * or up to three phone screenshots side by side in an image well.
 * Returns nothing when the project has no image.
 */
export function WorkImage({
  item,
  sizes,
  priority = false,
}: {
  item: Pick<WorkItem, "images" | "format" | "confidential">;
  /** The `sizes` value for one wide image. */
  sizes: string;
  priority?: boolean;
}) {
  const [first] = item.images;
  if (!first) return null;

  if (item.confidential) {
    return (
      <div className="shot aspect-[16/10] overflow-hidden">
        <Image
          src={first.src}
          alt="Blurred screenshot of a confidential project"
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
      <div className="well">
        {item.images.map((img, i) => (
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            width={img.width}
            height={img.height}
            sizes="(min-width: 48rem) 140px, 30vw"
            priority={priority && i === 0}
            className="shot"
          />
        ))}
      </div>
    );
  }

  return (
    <Image
      src={first.src}
      alt={first.alt}
      width={first.width}
      height={first.height}
      sizes={sizes}
      priority={priority}
      className="shot aspect-[16/10] h-auto w-full object-cover object-top"
    />
  );
}
