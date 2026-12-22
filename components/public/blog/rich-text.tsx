import Link from "next/link";
import { Fragment } from "react";

const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/;

/** Shows **bold** and [label](href) inside a line of post text. */
export function RichText({ text }: { text: string }) {
  return text.split(TOKEN).map((part, index) => {
    if (part.startsWith("**")) {
      return (
        <strong className="font-bold text-[#12240A]" key={index}>
          {part.slice(2, -2)}
        </strong>
      );
    }

    const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);

    if (link) {
      return (
        <Link
          className="font-bold !text-[#276302] underline decoration-[#276302]/35 decoration-2 underline-offset-4 transition hover:decoration-[#276302]"
          href={link[2]}
          key={index}
          {...(link[2].startsWith("http") && {
            rel: "noopener noreferrer",
            target: "_blank",
          })}
        >
          {link[1]}
        </Link>
      );
    }

    return <Fragment key={index}>{part}</Fragment>;
  });
}
