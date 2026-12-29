import { useState } from "react";
import { supabaseConfigured } from "../../../lib/supabase.js";
import { insertSubscriber } from "../services/newsletterService.js";

// Call this from a component that stays mounted across pages, so typed values are kept.
export default function useNewsletterForm() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);

  function changeNewsletterEmail(value) {
    setNewsletterEmail(value);
    if (newsletterStatus) setNewsletterStatus("");
  }

  function changeNewsletterConsent(checked) {
    setNewsletterConsent(checked);
    if (newsletterStatus) setNewsletterStatus("");
  }

  async function handleNewsletterSubscribe(event) {
    event.preventDefault();

    const email = newsletterEmail.trim().toLowerCase();

    if (!email) {
      setNewsletterStatus("Please enter your email address.");
      return;
    }

    if (!newsletterConsent) {
      setNewsletterStatus("Please agree to receive Flenzo updates.");
      return;
    }

    if (!supabaseConfigured) {
      setNewsletterStatus("Subscriptions are temporarily unavailable. Please try again later.");
      return;
    }

    setNewsletterSubmitting(true);
    setNewsletterStatus("");

    try {
      const { error } = await insertSubscriber(email);

      if (error) {
        if (error.code === "23505") {
          setNewsletterStatus("You're already on the Flenzo list.");
        } else {
          console.error("Newsletter subscription failed:", error);
          setNewsletterStatus("We couldn't subscribe you right now. Please try again.");
        }
      } else {
        setNewsletterStatus("You're in! Watch your inbox for Flenzo updates.");
        setNewsletterEmail("");
        setNewsletterConsent(false);
      }
    } catch (error) {
      console.error("Newsletter subscription failed:", error);
      setNewsletterStatus("We couldn't subscribe you right now. Please try again.");
    } finally {
      setNewsletterSubmitting(false);
    }
  }

  return {
    newsletterEmail,
    newsletterConsent,
    newsletterStatus,
    newsletterSubmitting,
    changeNewsletterEmail,
    changeNewsletterConsent,
    handleNewsletterSubscribe,
  };
}
