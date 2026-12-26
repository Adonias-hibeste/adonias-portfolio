import Image from "next/image";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { imageSize } from "@/lib/image-size";

/** A screenshot from the markdown. It may be wider than the text column. */
function Media({ src, alt }: { src: string; alt: string }) {
  const size = imageSize(src);
  // No file or no alt text: the slot is left out.
  if (!size || !alt) return null;
  return (
    <Image
      src={src}
      alt={alt}
      width={size.width}
      height={size.height}
      sizes="(min-width: 73rem) 1120px, 100vw"
      className="shot h-auto w-full"
    />
  );
}

const components: Components = {
  // The page has its one h1, and the case study template writes the h2 of each section.
  h1: ({ children }) => <h3 className="card-title">{children}</h3>,
  h2: ({ children }) => <h3 className="card-title">{children}</h3>,
  h3: ({ children }) => <h3 className="card-title">{children}</h3>,
  h4: ({ children }) => <h4 className="card-title">{children}</h4>,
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

/** Renders markdown from a case study. Text stays in the 66ch column; images may be wider. */
export function Markdown({ children, className = "" }: { children: string; className?: string }) {
  if (!children.trim()) return null;
  return (
    <div className={`prose ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
