import { Undo2 } from "lucide-react";

export const metadata = {
  title: "Thank You | Lockliel",
  description: "Thank you for staying connected with the vision of Lockliel.",
};

export default function ThankYouPage() {
  const preview = process.env.CONTEXT === "deploy-preview";
  return (
    <main className="thank-you-page">
      <div className="thank-you-glow" aria-hidden="true" />
      <section className="thank-you-card">
        <a className="thank-you-brand" href="/" aria-label="Return to the Lockliel home page">
          <img src="/lockliel-mark.png" alt="" />
          <span>Lockliel</span>
        </a>
        <div className="thank-you-check" aria-hidden="true">{preview ? <Undo2 size={26}/> : "✓"}</div>
        <p className="section-kicker light">{preview ? "Checkout preview" : "You’re on the list"}</p>
        <h1>Thank you for standing with the vision.</h1>
        <p>
          {preview
            ? "You’re back at Lockliel. This preview does not confirm a gift or sign you up for updates."
            : "We’ve received your contact information for Lockliel updates. If you’d like to give, complete your gift at checkout on Square."}
        </p>
        <div className="thank-you-actions">
          <a className="button button-primary" href="/">Return to Lockliel</a>
          {preview ? <a className="button button-ghost" href="/#partner">Back to giving</a>
            : <a className="button button-ghost" href="/#videos">Watch the Vision</a>}
        </div>
        <small>{preview ? "Only a receipt from Square confirms payment." : "Your phone number is optional. We’ll use your contact details only for Lockliel updates."}</small>
      </section>
    </main>
  );
}
