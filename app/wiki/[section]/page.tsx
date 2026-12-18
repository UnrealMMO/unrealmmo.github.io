import { notFound } from "next/navigation";
import { PageIntro } from "@/components/ui";
import { GuideCards } from "@/components/guide-cards";
import { wikiCategories } from "@/content/wiki";

const sections = wikiCategories.filter(
  (c) => c.id === "getting-started" || c.id === "combat",
);
type Route = { params: Promise<{ section: string }> };
export function generateStaticParams() {
  return sections.map((c) => ({ section: c.id }));
}
async function sectionFor({ params }: Route) {
  const { section } = await params;
  return sections.find((c) => c.id === section) ?? notFound();
}
export async function generateMetadata(route: Route) {
  const c = await sectionFor(route);
  return {
    title: c.name + " — Wiki",
    description: c.description,
    alternates: { canonical: "/wiki/" + c.id + "/" },
  };
}
export default async function Section(route: Route) {
  const c = await sectionFor(route);
  return (
    <div className="parchment page-body">
      <PageIntro title={c.name} description={c.description} />
      <div className="wrap">
        <GuideCards category={c.id} />
      </div>
    </div>
  );
}
