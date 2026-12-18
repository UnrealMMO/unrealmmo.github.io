import Link from "next/link";
import { notFound } from "next/navigation";
import { guides, guideHref } from "@/content/guides";
import { wikiCategories } from "@/content/wiki";
type Route = { params: Promise<{ section: string; slug: string }> };
export function generateStaticParams() {
  return guides.map((g) => ({
    section: guideHref(g).split("/")[2],
    slug: g.id,
  }));
}
async function guideFor({ params }: Route) {
  const { section, slug } = await params;
  return (
    guides.find(
      (g) => guideHref(g) === "/wiki/" + section + "/" + slug + "/",
    ) ?? notFound()
  );
}
export async function generateMetadata(route: Route) {
  const g = await guideFor(route);
  return {
    title: g.name + " — Wiki",
    description: g.description,
    alternates: { canonical: guideHref(g) },
  };
}
export default async function Article(route: Route) {
  const g = await guideFor(route);
  const cat = wikiCategories.find((c) => c.id === g.category)!;
  const build = g.category === "blocks";
  return (
    <div className="parchment page-body">
      <article className="wrap wiki-article field-guide">
        <Link
          className="breadcrumb"
          href={"/wiki/" + cat.id + "/" + (build ? "#ideas" : "")}
        >
          ← {build ? "Build ideas" : cat.name}
        </Link>
        <header className="wiki-block-intro">
          <div>
            <h1>{g.name}</h1>
            <p>{g.description}</p>
          </div>
          {g.image.endsWith(".png") && (
            <img src={g.image} width={100} height={100} alt="" />
          )}
        </header>
        {g.parts.map((p) => {
          const body = (
            <div className="field-part">
              <div>
                {!p.spoiler && <h2>{p.title}</h2>}
                <p>{p.text}</p>
                {p.steps && (
                  <ol>
                    {p.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                )}
              </div>
              {p.photo && (
                <img
                  loading="lazy"
                  src={"/wiki/guides/" + p.photo[0] + ".webp"}
                  alt={p.photo[1]}
                />
              )}
            </div>
          );
          return p.spoiler ? (
            <details key={p.title}>
              <summary>{p.title}</summary>
              {body}
            </details>
          ) : (
            <section key={p.title}>{body}</section>
          );
        })}
        <h2>{build ? "Block guides" : "Keep exploring"}</h2>
        <div className="wiki-related">
          {g.related.map(([url, label]) => (
            <Link className="text-link" href={url} key={url}>
              {label} ↗
            </Link>
          ))}
        </div>
      </article>
    </div>
  );
}
