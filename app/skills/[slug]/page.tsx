import { AbilityCards } from "@/components/ability-cards";
import { notFound } from "next/navigation";
import Link from "next/link";
import { skills, traitsFor } from "@/content/game";
import { Icon } from "@/components/ui";
import { SkillExplorer } from "@/components/skill-explorer";
export function generateStaticParams() {
  return skills.map((s) => ({ slug: s.id }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = skills.find((s) => s.id === slug);
  return { title: s?.name, description: s?.description };
}
export default async function SkillPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = skills.find((s) => s.id === slug);
  if (!s) notFound();
  const combat = s.id === "magic" || s.id === "dual-wield";
  return (
    <div className="parchment page-body">
      <header
        className="skill-hero wrap"
        style={{ "--accent": s.color } as React.CSSProperties}
      >
        <Link className="breadcrumb" href="/skills/">
          ← All skills
        </Link>
        <div>
          <div>
            <h1>{s.name}</h1>
            <h2>{s.tagline}</h2>
            <p>{s.description}</p>
          </div>
          <div className="skill-seal">
            <Icon name={s.icon} size={128} />
          </div>
        </div>
        <nav className="anchor-nav" aria-label="On this skill page">
          <a href="#training">How to train</a>
          {combat && <a href="#abilities">Abilities</a>}
          <a href="#traits">Signature traits</a>
          <a href="#progression">Unlocks & bonuses</a>
          <a href="#rules">Know before you go</a>
        </nav>
      </header>
      <div className="wrap">
        <section className="guide-split" id="training">
          <div>
            <h2>How to train</h2>
            <ul className="guide-list">
              {s.training.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <aside className="command-panel">
            <h3>Make it yours</h3>
            <p>
              {combat
                ? "Open Abilities in the Skill Journal to arrange your four regular moves. Use the Hearthstone Core to move or hide the bar."
                : s.id === "sneak"
                  ? "Sneak abilities activate automatically when their conditions are met. Check your progress with /skills."
                  : s.id === "construction"
                    ? "Right-click a Magic Rune for spells. Check progress with /skills and choose titles and colors in Hearthstone."
                    : "Turn on collection and mastery abilities in /skills or the Hearthstone Skills menu. They start switched off."}
            </p>
            {combat && (
              <img
                className="field-journal"
                src={
                  s.id === "magic"
                    ? "/wiki/guides/staff.webp"
                    : "/wiki/guides/traits.webp"
                }
                loading="lazy"
                alt={s.name + " unlocks in the Skill Journal"}
              />
            )}{" "}
            {s.id === "construction" && (
              <p>
                <Link href="/wiki/items/gathering-stone/">
                  Gathering Stone recipe & collection guide →
                </Link>
              </p>
            )}
            {s.commands.map((c) => (
              <code key={c}>{c}</code>
            ))}
          </aside>
        </section>
        {combat && <AbilityCards skill={s} />}
        <section className="trait-section" id="traits">
          <h2>New ways to play</h2>
          <div className="trait-grid">
            {traitsFor(s)
              .filter((t) => t.level > 1 && !t.ability)
              .map((t) => (
                <article key={`${t.level}-${t.name}`} className="trait-card">
                  <span className="level-badge">LEVEL {t.level}</span>
                  <h3>{t.name}</h3>
                  <p>{t.description}</p>
                  {t.block && (
                    <Link href={"/wiki/blocks/" + t.block + "/"}>
                      View the recipe ↗
                    </Link>
                  )}
                  {t.structure && (
                    <Link href={`/wiki/structures/${t.structure}/`}>
                      View the build guide ↗
                    </Link>
                  )}
                </article>
              ))}
          </div>
        </section>
        <SkillExplorer key={s.id} skill={s} />
        <section id="rules" className="rules-panel">
          <h2>Know before you go</h2>
          <ul className="guide-list">
            {s.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
