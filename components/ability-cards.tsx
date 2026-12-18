import Link from "next/link";
import type { Skill } from "@/content/game";
export function AbilityCards({ skill }: { skill: Skill }) {
  const staff = skill.id === "magic";
  return (
    <section id="abilities" className="trait-section">
      <h2>Abilities</h2>
      <p>
        These are your starting controls. Hold Shift for ⇧. Wait 1.5 seconds
        between abilities.{" "}
        {staff
          ? "Each spell also uses one Magic Rune."
          : "Fill all three diamonds to empower your next regular move."}{" "}
        <Link className="text-link" href="/wiki/combat/controls/">
          Change your controls ↗
        </Link>
      </p>
      {(staff ? ["Fire Staff", "Water Staff"] : ["Dual Wield"]).map((style) => (
        <div key={style} className="field-abilities">
          <h3>
            {style}{" "}
            <Link
              className="text-link"
              href={
                "/wiki/items/" +
                (staff
                  ? style === "Fire Staff"
                    ? "fire-staff"
                    : "water-staff"
                  : "iron-dagger") +
                "/"
              }
            >
              {staff ? "Craft this staff" : "Craft an Iron Dagger"} ↗
            </Link>
          </h3>
          <div className="trait-grid">
            {skill.traits.map(
              ({ ability: a, name, level, description }) =>
                a?.style === style && (
                  <article className="trait-card" key={name}>
                    <header>
                      <img
                        src={"/wiki/abilities/" + a.icon + ".png"}
                        alt=""
                        width={58}
                        height={58}
                      />
                      <div>
                        <span className="level-badge">LEVEL {level}</span>
                        <h3>{name}</h3>
                      </div>
                    </header>
                    <p>
                      <strong>{a.key}</strong> ·{" "}
                      {a.cost.toLocaleString("en-US")}{" "}
                      {staff ? "Mana" : "Stamina"} · {a.seconds}s
                    </p>
                    <p>{description}</p>
                  </article>
                ),
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
