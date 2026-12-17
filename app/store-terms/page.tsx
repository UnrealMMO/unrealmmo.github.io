import Link from "next/link";
import { PageIntro } from "@/components/ui";

export const metadata = {
  title: "Store terms and refunds",
  description:
    "How UnrealMMO delivers the Hollow Harvest Premium Pass and how to request a full refund within 48 hours.",
};

export default function StoreTerms() {
  return (
    <div className="parchment page-body">
      <PageIntro
        title="Store terms and refunds"
        description="For purchases from the UnrealMMO server store. Effective December 3, 2026."
      />
      <article className="wrap prose">
        <h2 id="refunds">48-hour refunds</h2>
        <p>
          You can request a full refund for any reason within 48 hours of
          successful payment, including after your pass unlocks. Email{" "}
          <a href="mailto:support@smartify.ai">support@smartify.ai</a> with your
          Minecraft username and the receipt or order reference. If you don’t
          have the reference, include the purchase email and approximate payment
          time. The time you send your request determines whether it is within
          the window.
        </p>
        <p>
          Once we match the payment, we arrange a full refund, including tax
          paid, to the original payment method. Your bank determines when the
          credit appears. Refunding the pass cancels its premium entitlement.
          The server team may remove rewards obtained through that purchase.
          Your earned Season XP and free-track rewards stay on your account.
        </p>
        <p>
          For duplicate charges, unauthorized payments or missing purchases,
          contact us even after 48 hours. This store policy is in addition to
          any rights or remedies you have under applicable consumer law.
        </p>
        <h2>What you’re buying</h2>
        <p>
          The Hollow Harvest Premium Pass has a one-time base price of $15 USD.
          Checkout shows the payment currency, applicable tax and final total
          before you pay. It covers Season Zero on one linked Minecraft account.
          The regular track is free. Both tracks use the same Season XP. Premium
          unlocks the cosmetics and titles at the milestones you reach,
          including milestones you reached before buying. Each tier takes 2,500
          Season XP.
        </p>
        <p>
          The season ends at midnight New York time at the start of February 1,
          2027. New checkouts close at 11:29 p.m. on January 31, 2027. Complete
          payment before the season ends. See the{" "}
          <Link href="/season-pass/">reward track</Link> for each milestone.
        </p>
        <h2>Linking, payment and delivery</h2>
        <p>
          On the UnrealMMO server, run <code>/season checkout</code> from the
          character that should receive the pass. Keep the code private and
          check the linked account before continuing to Stripe. Use a payment
          method you’re authorized to use. If you need a parent or guardian’s
          permission, ask them before purchasing.
        </p>
        <p>
          Stripe is the merchant of record through Managed Payments. Link by
          Stripe handles payment support through your receipt. After
          confirmation, the server credits the linked account and delivers its
          earned rewards in game. Run <code>/season checkout</code> again to
          view purchase history. If your payment is confirmed and your pass is
          missing, contact support with the order details before paying again.
          Keep card numbers, passwords and checkout codes out of support
          messages.
        </p>
        <h2>Who to contact</h2>
        <p>
          The UnrealMMO server team handles game delivery and accepts refund
          requests at{" "}
          <a href="mailto:support@smartify.ai">support@smartify.ai</a>. Our{" "}
          <Link href="/privacy-policy/">privacy policy</Link> explains how we
          use account and purchase information. UnrealMMO is an independent
          Minecraft server and has no affiliation with Mojang or Microsoft.
        </p>
      </article>
    </div>
  );
}
