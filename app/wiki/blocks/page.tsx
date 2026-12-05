import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/ui";
import { blockHref, blockImage, wikiBlocks } from "@/content/wiki-blocks";

export const metadata = {
  title: "Blocks — Wiki",
  description:
    "Recipes and operating guides for UnrealMMO’s custom machines, settlement blocks and displays.",
  alternates: { canonical: "/wiki/blocks/" },
};

export default function BlocksPage() {
  return (
    <div className="parchment page-body">
      <PageIntro
        title="Blocks"
        description="Craft and connect machines, build moving platforms, or put up a board for your settlement."
      />
      <div className="wrap">
        {Array.from(new Set(wikiBlocks.map((block) => block.group))).map(
          (group) => (
            <section className="wiki-item-group" key={group}>
              <h2>{group}</h2>
              <div className="wiki-item-grid">
                {wikiBlocks
                  .filter((block) => block.group === group)
                  .map((block) => (
                    <Link
                      key={block.id}
                      href={blockHref(block.id)}
                      className="wiki-item-card"
                    >
                      <div className="wiki-item-art">
                        <img
                          src={blockImage(block)}
                          alt=""
                          width={100}
                          height={100}
                        />
                      </div>
                      <div>
                        <h3>{block.name}</h3>
                        <p>{block.description}</p>
                      </div>
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  ))}
              </div>
            </section>
          ),
        )}
      </div>
    </div>
  );
}
