"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const links = [
  ["/wiki/", "All guides"],
  ["/wiki/getting-started/", "Getting Started"],
  ["/wiki/combat/", "Character & Combat"],
  ["/skills/", "Skills & Abilities"],
  ["/wiki/blocks/", "Blocks"],
  ["/wiki/structures/", "Structures"],
  ["/wiki/settlements/", "Settlements"],
  ["/wiki/items/", "Items & Crafting"],
  ["/wiki/cosmetics/", "Cosmetics"],
];
export function WikiNavigation() {
  const path = usePathname().replace(
    /^\/(structures|settlements)(?=\/|$)/,
    "/wiki/$1",
  );
  const menu = (
    <nav aria-label="Wiki categories">
      {links.map(([href, label]) => (
        <Link
          key={href}
          href={href}
          aria-current={
            (
              href === "/wiki/"
                ? path === href || path === "/wiki"
                : path.startsWith(href) ||
                  (href === "/wiki/blocks/" && path.startsWith("/wiki/builds/"))
            )
              ? "page"
              : undefined
          }
        >
          {label}
        </Link>
      ))}
    </nav>
  );
  return (
    <div className="wiki-bar">
      <div className="wrap wiki-bar-inner">
        <Link className="wiki-wordmark" href="/wiki/">
          Wiki
        </Link>
        <div className="wiki-desktop-links">{menu}</div>
        <details key={path} className="wiki-mobile-links">
          <summary>Browse guides</summary>
          {menu}
        </details>
      </div>
    </div>
  );
}
