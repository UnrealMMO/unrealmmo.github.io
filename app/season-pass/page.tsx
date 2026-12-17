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
    "Earn cosmetics and titles on UnrealMMO’s 40-tier Hollow Harvest track. The optional $15 USD pass unlocks premium rewards for the tiers you reach through January 31, 2027.",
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
            <p className="season-kicker">October 28, 2026 – January 31, 2027</p>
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
            Earn Season XP by training your skills, even at level 99. Each
            accepted server vote adds <strong>500 XP</strong>. Every 2,500
            Season XP unlocks the next tier.
          </p>
          <p>Check your progress in Hearthstone → Season Zero.</p>
          <p className="reward-preview-note">
            Ends at the start of February 1, 2027, New York time. Some rewards
            are still rolling out.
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
            <h2>Hollow Harvest Premium Pass</h2>
            <div className="season-price">
              $15 <span>USD · One-time purchase</span>
            </div>
            <p>
              Stripe shows applicable tax and the final price before you pay.
            </p>
            <p>
              Earn Regent outfits, Graveglass tool skins, companions and titles
              at 16 milestones. This digital pass covers Season Zero for one
              Minecraft account on UnrealMMO.
            </p>
            <ul>
              <li>Keep your current tier when you upgrade.</li>
              <li>
                Receive premium rewards for tiers you’ve reached. Keep playing
                to earn the rest before the season ends.
              </li>
            </ul>
            <p className="reward-preview-note">
              Full refunds are available for 48 hours after payment.{" "}
              <Link href="/store-terms/#refunds">
                Store terms and refund requests
              </Link>
            </p>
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
            <p className="reward-preview-note">
              New checkouts close at 11:29 p.m. on January 31, 2027, New York
              time. Finish payment and earn your last tiers before midnight.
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
          <p>
            For purchase or delivery help, email{" "}
            <a href="mailto:support@smartify.ai">support@smartify.ai</a>.
          </p>
          <Link href="/privacy-policy/">Purchase privacy information</Link>
          <Link href="/skills/">Explore the skills →</Link>
        </div>
      </section>
    </div>
  );
}
