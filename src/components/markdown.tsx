import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { localePath, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import { getSite } from "@/lib/content/load";
import { Photo } from "@/components/bits";

type HastNode = {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function textOf(node: HastNode | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(textOf).join("");
}

/**
 * Lets a heading carry a fixed id: `## En autobús {#by-bus}`.
 * The id then stays the same in every language, so links to it keep working.
 */
function rehypeHeadingIds() {
  const isHeading = (node: HastNode) => /^h[1-6]$/.test(node.tagName ?? "");
  const walk = (node: HastNode) => {
    if (node.type === "element" && isHeading(node)) {
      const last = node.children?.at(-1);
      const match = last?.type === "text" ? /\s*\{#([a-z0-9-]+)\}\s*$/.exec(last.value ?? "") : null;
      if (last && match) {
        last.value = (last.value ?? "").slice(0, match.index);
        node.properties = { ...node.properties, id: match[1] };
      }
    }
    node.children?.forEach(walk);
  };
  return (tree: HastNode) => walk(tree);
}

function components(locale: Locale): Components {
  const site = getSite();
  const m = getMessages(locale);

  return {
    a({ href = "", children }) {
      // A link to another page on this site: keep the visitor in their language.
      if (href.startsWith("/")) {
        return <Link href={localePath(locale, href)}>{children}</Link>;
      }
      return <a href={href}>{children}</a>;
    },

    // A photo: `![What the photo shows](/images/name.jpg "Caption")`.
    // The words in the square brackets are read aloud to people who cannot
    // see the photo, so describe what is in it. The caption is optional.
    img({ src, alt = "", title }) {
      if (typeof src !== "string") return null;
      return <Photo src={src} alt={alt} caption={title} />;
    },

    // A photo on a line of its own must not sit inside a paragraph.
    p({ node, children }) {
      const kids = (node as HastNode | undefined)?.children ?? [];
      const onlyPhoto = kids.length === 1 && kids[0].tagName === "img";
      return onlyPhoto ? <>{children}</> : <p>{children}</p>;
    },

    // Wide tables scroll sideways inside their own box on small screens.
    table({ children }) {
      return (
        <div className="table-wrap" tabIndex={0} role="region" aria-label={m.common.table}>
          <table>{children}</table>
        </div>
      );
    },

    // A quote that starts with "TODO:" is a note to editors. It is shown
    // only while the site is a draft, and never to the public after launch.
    blockquote({ node, children }) {
      const isTodo = textOf(node as HastNode).trimStart().startsWith("TODO:");
      if (!isTodo) return <blockquote>{children}</blockquote>;
      if (!site.draft) return null;
      return (
        <aside className="todo-note" aria-label={m.common.todoLabel}>
          {children}
        </aside>
      );
    },
  };
}

export function Markdown({
  children,
  locale,
  className = "",
}: {
  children: string;
  locale: Locale;
  className?: string;
}) {
  return (
    <div className={`prose ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHeadingIds, rehypeSlug]}
        components={components(locale)}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

/** One line of Markdown (links, bold) with no wrapping paragraph. */
export function InlineMarkdown({ children, locale }: { children: string; locale: Locale }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      allowedElements={["a", "strong", "em"]}
      unwrapDisallowed
      components={components(locale)}
    >
      {children}
    </ReactMarkdown>
  );
}
