import Image from "next/image";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { imageSize } from "@/lib/image-size";

const isClip = (src: string) => /\.(mp4|webm)$/i.test(src);

/** A screenshot or clip from the markdown. It may be wider than the text column. */
function Media({ src, alt }: { src: string; alt: string }) {
  if (isClip(src)) {
    return (
      <video controls preload="metadata" playsInline aria-label={alt} className="shot aspect-[16/10] w-full">
        <source src={src} />
      </video>
    );
  }
  const size = imageSize(src);
  // No file or no alt text: the slot is left out.
  if (!size || !alt) return null;
  return (
    <Image
      src={src}
      alt={alt}
      width={size.width}
      height={size.height}
      sizes="(min-width: 70rem) 1072px, 100vw"
      className="shot h-auto w-full"
    />
  );
}

const components: Components = {
  // The page already has its one h1.
  h1: ({ children }) => <h2 className="label">{children}</h2>,
  h2: ({ children }) => <h2 className="label">{children}</h2>,
  h3: ({ children }) => <h3 className="project-name">{children}</h3>,
  h4: ({ children }) => <h4 className="project-name">{children}</h4>,
  p: ({ node, children }) => {
    const only = node?.children.length === 1 ? node.children[0] : null;
    if (only && only.type === "element" && only.tagName === "img") {
      return <figure className="media">{children}</figure>;
    }
    return <p>{children}</p>;
  },
  img: ({ src, alt }) => (typeof src === "string" ? <Media src={src} alt={alt ?? ""} /> : null),
  a: ({ href = "", children }) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href}>{children}</Link>
    ) : (
      <a href={href} rel="noopener noreferrer">
        {children}
      </a>
    ),
  table: ({ children }) => (
    <div className="table-wrap">
      <table>{children}</table>
    </div>
  ),
};

/** Renders the body of a case study. Text stays in the 66ch column; images and clips may be wider. */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
