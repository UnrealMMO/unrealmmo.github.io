import Link from "next/link";
import { notFound } from "next/navigation";
import { blockHref, blockImage, wikiBlocks } from "@/content/wiki-blocks";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return wikiBlocks.map((block) => ({ slug: block.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const block = wikiBlocks.find((entry) => entry.id === slug);
  return {
    title: block?.name,
    description: block?.description,
    alternates: { canonical: blockHref(slug) },
  };
}

export default async function BlockPage({ params }: Props) {
  const { slug } = await params;
  const block = wikiBlocks.find((entry) => entry.id === slug);
  if (!block) notFound();

  return (
    <div className="parchment page-body">
      <article className="wrap wiki-article">
        <Link href="/wiki/blocks/" className="text-link">
          ← All blocks
        </Link>
        <div className="wiki-block-intro">
          <div>
            <h1>{block.name}</h1>
            <p>{block.description}</p>
            {block.requirement && (
              <p className="wiki-requirement">{block.requirement}</p>
            )}
          </div>
          <img
            src={blockImage(block)}
            alt={block.name}
            width={180}
            height={180}
          />
        </div>
        {block.recipe && (
          <section className="wiki-item-group">
            <h2>Recipe</h2>
            <p>Craft at a crafting table to make {block.recipe.output}.</p>
            <table className="wiki-block-recipe">
              <caption className="sr-only">
                Crafting grid, read from top to bottom
              </caption>
              <tbody>
                {["Top", "Middle", "Bottom"].map((row, index) => (
                  <tr key={row}>
                    <th scope="row">{row}</th>
                    {block
                      .recipe!.cells.slice(index * 3, index * 3 + 3)
                      .map((item, column) => (
                        <td key={column}>{item}</td>
                      ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
        <section className="wiki-item-group wiki-block-usage">
          <h2>How to use it</h2>
          <ol>
            {block.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>
        {block.related && (
          <section className="wiki-item-group">
            <h2>Related guides</h2>
            <ul className="wiki-block-related">
              {block.related.map((guide) => (
                <li key={guide.href}>
                  <Link href={guide.href} className="text-link">
                    {guide.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
