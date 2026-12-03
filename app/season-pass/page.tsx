import Link from "next/link";
import { ArrowDown, Crown, Sparkles } from "lucide-react";
import { SeasonRoad } from "@/components/season-road";

const checkoutOrigin = process.env.SEASON_CHECKOUT_ORIGIN;
const checkoutUrl = checkoutOrigin ? new URL(checkoutOrigin) : null;
if (
  checkoutUrl &&
  (checkoutUrl.protocol !== "https:" ||
    checkoutUrl.href !== `${checkoutUrl.origin}/`)
) {
  throw new Error("SEASON_CHECKOUT_ORIGIN must be an HTTPS origin");
}

export const metadata = {
  title: "Season Zero: Hollow Harvest · $15 Premium Pass",
  description:
    "Explore 40 tiers of Hollow Harvest rewards, from pets and outfits to Coins and EXP. The premium pass is a one-time $15 USD purchase.",
};
export default function SeasonPass() {
  return (
    <div className="season-page season-road-page">
      <section className="harvest-hero">
        <div className="harvest-hero-shade" />
        <div className="wrap harvest-hero-layout">
          <div className="harvest-hero-copy">
            <h1>
              Season Zero
              <br />
              <em>Hollow Harvest</em>
            </h1>
            <p className="season-kicker">October 28 – December 22, 2026</p>
            <p>Spooky companions. New outfits. Plenty to earn.</p>
            <span>Play your way through 40 reward tiers.</span>
            <a
              className="season-button"
              href="#reward-road"
              data-analytics-event="reward_road_opened"
            >
              Explore the rewards <ArrowDown size={18} />
            </a>
          </div>
          <div className="harvest-hero-models" aria-hidden="true">
            <img
              className="hero-regent"
              src="/season/rewards/regent-hero.webp"
              width={1000}
              height={1000}
              alt=""
              fetchPriority="high"
            />
            <img
              className="hero-raven"
              src="/season/rewards/nevermore_ghost-large.webp"
              width={800}
              height={800}
              alt=""
            />
            <img
              className="hero-lantern"
              src="/season/rewards/little_lantern-large.webp"
              width={800}
              height={800}
              alt=""
            />
          </div>
        </div>
      </section>
      <SeasonRoad />
      <section className="road-progress wrap">
        <Sparkles size={28} />
        <h2>Play. Earn XP. Unlock rewards.</h2>
        <div>
          <p>
            Earn Season XP by training your skills—even at level 99. Each server
            vote adds <strong>500 XP</strong>.
          </p>
          <p>Check your progress in Hearthstone → Season Zero.</p>
          <p className="reward-preview-note">
            Ends at the start of December 23, New York time. Some rewards are
            still rolling out.
          </p>
        </div>
      </section>
      <section className="road-purchase" id="premium">
        <div className="wrap road-purchase-grid">
          <div className="purchase-models">
            <img
              src="/season/rewards/hollow_regent_regalia-large.webp"
              width={800}
              height={800}
              alt="Hollow Regent armor with the Dread Lantern helmet"
              loading="lazy"
            />
            <img
              className="purchase-crown"
              src="/season/rewards/hollow_regent_crown-large.webp"
              width={800}
              height={800}
              alt="Hollow Regent Crown"
              loading="lazy"
            />
          </div>
          <div>
            <p className="season-kicker">
              <Crown size={18} /> PREMIUM PASS
            </p>
            <h2>More looks to collect.</h2>
            <div className="season-price">
              $15 <span>USD · One-time purchase</span>
            </div>
            <p>
              Add 16 cosmetic rewards, including Regent outfits, Graveglass
              tools, companions and titles.
            </p>
            <ul>
              <li>One XP track for both passes.</li>
              <li>
                Upgrade during the season to get the premium rewards you’ve
                already earned.
              </li>
            </ul>
            {checkoutUrl ? (
              <a className="season-button" href={checkoutUrl.href}>
                Buy Premium Pass
              </a>
            ) : (
              <a className="season-button" href="#checkout-status">
                Premium · Coming soon
              </a>
            )}
            <p className="reward-preview-note">
              The regular pass is free, with Coins, XP Scrolls, Repair Notes,
              supplies and cosmetics.
            </p>
          </div>
        </div>
        <div className="wrap road-checkout" id="checkout-status">
          {checkoutUrl ? (
            <>
              <p>
                Run <code>/season checkout</code> in Minecraft to get your
                checkout code.
              </p>
              <a className="season-text-link" href={checkoutUrl.href}>
                View purchase history
              </a>
            </>
          ) : (
            <p>Season pass checkout is unavailable.</p>
          )}
          <Link href="/skills/">Explore the skills →</Link>
        </div>
      </section>
    </div>
  );
}
