import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { guides, guideHref, type Guide } from "@/content/guides";

export function GuideCards({ category }: { category: Guide["category"] }) {
  return (
    <div className="wiki-item-grid">
      {guides
        .filter((g) => g.category === category)
        .map((g) => (
          <Link className="wiki-item-card" key={g.id} href={guideHref(g)}>
            <div className="wiki-item-art">
              <img
                src={g.image}
                alt=""
                width={100}
                height={100}
                className={g.image.endsWith(".webp") ? "field-thumb" : ""}
              />
            </div>
            <div>
              <h3>{g.name}</h3>
              <p>{g.description}</p>
            </div>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
    </div>
  );
}
