import React from "react";

export default function NewsletterSection({
  newsletterEmail,
  newsletterConsent,
  newsletterStatus,
  newsletterSubmitting,
  changeNewsletterEmail,
  changeNewsletterConsent,
  handleNewsletterSubscribe,
}) {
  return (
    <section className="newsletter">
      <p className="eyebrow">JOIN THE CULTURE</p>
      <h2>First access to new drops.</h2>

      <form className="newsletter-form" onSubmit={handleNewsletterSubscribe}>
        <input
          type="email"
          placeholder="Your email address"
          aria-label="Email address"
          autoComplete="email"
          maxLength={254}
          required
          value={newsletterEmail}
          onChange={(event) => changeNewsletterEmail(event.target.value)}
        />
        <button type="submit" disabled={newsletterSubmitting}>
          {newsletterSubmitting ? "JOINING..." : "JOIN"}
        </button>
      </form>

      <label className="newsletter-consent">
        <input
          type="checkbox"
          checked={newsletterConsent}
          onChange={(event) => changeNewsletterConsent(event.target.checked)}
          required
        />
        <span>I agree to receive Flenzo news, new drops and event updates by email.</span>
      </label>

      <p className="newsletter-status" role="status" aria-live="polite">
        {newsletterStatus}
      </p>

      <small>No spam. Just drops, events and Flenzo news.</small>
    </section>
  );
}
