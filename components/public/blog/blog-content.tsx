import { Lightbulb } from "lucide-react";

import { BlogPromo } from "@/components/public/blog/blog-offer";
import { RichText } from "@/components/public/blog/rich-text";
import type { BlogBlock } from "@/types/blog/blog.type";

export const headingId = (index: number) => `part-${index}`;

/** The body of a post. */
export function BlogContent({ blocks }: { blocks: BlogBlock[] }) {
  return blocks.map((block, index) => {
    switch (block.type) {
      case "heading":
        return (
          <h2
            className="mt-12 scroll-mt-28 text-2xl font-bold leading-[1.4] text-[#12240A] sm:text-3xl"
            id={headingId(index)}
            key={index}
          >
            {block.text}
          </h2>
        );
      case "paragraph":
        return (
          <p className="mt-5 text-lg leading-[1.85] text-[#34422C]" key={index}>
            <RichText text={block.text} />
          </p>
        );
      case "list": {
        const List = block.ordered ? "ol" : "ul";

        return (
          <List className="mt-5 grid gap-3.5" key={index}>
            {block.items.map((item, position) => (
              <li
                className="flex gap-4 text-lg leading-[1.75] text-[#34422C]"
                key={item}
              >
                {block.ordered ? (
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-[#276302] text-base font-bold text-white"
                  >
                    {(position + 1).toLocaleString("bn-BD")}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    className="ml-1 mt-[0.8rem] size-2 shrink-0 rounded-full bg-[#276302]"
                  />
                )}
                <span className="min-w-0">
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </List>
        );
      }
      case "table":
        return (
          <div
            className="mt-6 overflow-x-auto rounded-2xl border border-[#E4E8E1]"
            key={index}
          >
            <table className="w-full text-left text-base leading-7 sm:text-lg">
              <thead className="bg-[#F3F5F1] text-[#12240A]">
                <tr>
                  {block.head.map((cell, column) => (
                    <th
                      className="px-4 py-3 align-top font-bold sm:px-5"
                      key={column}
                      scope="col"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, line) => (
                  <tr className="border-t border-[#E4E8E1]" key={line}>
                    {row.map((cell, column) => (
                      <td
                        className={`px-4 py-3 align-top sm:px-5 ${
                          column === 0
                            ? "font-bold text-[#12240A]"
                            : "text-[#34422C]"
                        }`}
                        key={column}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "promo":
        return <BlogPromo key={index} offer={block.offer} />;
      case "note":
        return (
          <aside
            className="mt-8 flex gap-4 rounded-2xl bg-[#FEF4D6] p-5 sm:p-6"
            key={index}
          >
            <Lightbulb
              aria-hidden="true"
              className="mt-1 shrink-0 text-[#12240A]"
              size={24}
            />
            <div className="min-w-0">
              <p className="text-lg font-bold text-[#12240A]">{block.title}</p>
              <p className="mt-1.5 text-lg leading-[1.75] text-[#34422C]">
                <RichText text={block.text} />
              </p>
            </div>
          </aside>
        );
    }
  });
}
