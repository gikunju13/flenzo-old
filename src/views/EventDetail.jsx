"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase, supabaseConfigured } from "../lib/supabase.js";
import { eventImageUrl } from "../admin/events/eventImages.js";
import { EVENT_STATUS_LABELS, formatEventDate } from "./eventFormat.js";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export default function EventDetail({ id }) {
  const [event, setEvent] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!supabaseConfigured || !UUID_PATTERN.test(id || "")) {
      setEvent(null);
      setStatus("notFound");
      return undefined;
    }

    let cancelled = false;

    async function loadEvent() {
      setStatus("loading");
      setError("");
      const { data, error: queryError } = await supabase
        .from("events")
        .select("id, title, description, location, starts_at, status, image_url")
        .eq("id", id)
        .eq("published", true)
        .maybeSingle();

      if (cancelled) return;
      if (queryError) {
        console.error("Could not load event:", queryError);
        setError("We couldn't load this event right now. Please try again shortly.");
        setStatus("error");
        return;
      }
      if (!data) {
        setEvent(null);
        setStatus("notFound");
        return;
      }
      setEvent(data);
      setStatus("ready");
    }

    loadEvent();
    return () => { cancelled = true; };
  }, [id, retryCount]);

  if (status !== "ready") {
    return (
      <div className="fl-page">
        <section className="fl-page-section">
          <Link href="/events" className="fl-event-back-inline">&larr; All events</Link>
          {status === "loading" && <p role="status">Loading event...</p>}
          {status === "error" && (
            <div className="fl-event-detail-state">
              <h2>We couldn&apos;t load this event.</h2>
              <p className="fl-page-empty" role="alert">{error}</p>
              <div className="fl-event-detail-actions">
                <button type="button" className="fl-event-button" onClick={() => setRetryCount((n) => n + 1)}>Try again</button>
                <Link href="/events" className="fl-event-button">Back to events</Link>
              </div>
            </div>
          )}
          {status === "notFound" && (
            <div className="fl-event-detail-state">
              <h2>Event not available.</h2>
              <p className="fl-page-empty">This event may no longer be published or the link is incorrect.</p>
              <div className="fl-event-detail-actions">
                <Link href="/events" className="fl-event-button">Back to all events</Link>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  const image = eventImageUrl(event.image_url);
  const statusLabel = EVENT_STATUS_LABELS[event.status] || "Planned";

  return (
    <div className="fl-page">
      <section className="fl-page-hero fl-event-detail-hero">
        <Link href="/events" className="fl-event-back-link">&larr; All events</Link>
        <p className="eyebrow">{statusLabel}</p>
        <h1>{event.title}</h1>
        <div className="fl-event-meta">
          <span>{formatEventDate(event.starts_at)}</span>
          {event.location && <span>{event.location}</span>}
        </div>
      </section>

      <section className="fl-page-section">
        <div className="fl-event-detail-layout">
          <div className="fl-event-detail-main">
            {image && (
              <div className="fl-event-detail-image-wrap">
                <Image
                  className="fl-event-detail-image"
                  src={image}
                  alt={event.title || "Event"}
                  fill
                  sizes="(max-width: 900px) 100vw, 66vw"
                  priority
                />
              </div>
            )}
            {event.description ? (
              <div className="fl-event-detail-description">{event.description}</div>
            ) : (
              <p className="fl-event-detail-description">More details about this event will be announced soon.</p>
            )}
          </div>

          <aside className="fl-event-detail-info">
            <p className="eyebrow">EVENT DETAILS</p>
            <dl>
              <dt>Status</dt>
              <dd>{statusLabel}</dd>
              <dt>Date &amp; time</dt>
              <dd>{formatEventDate(event.starts_at)}</dd>
              <dt>Location</dt>
              <dd>{event.location || "To be announced"}</dd>
            </dl>
            <Link href="/events" className="fl-event-button">View all events</Link>
          </aside>
        </div>
      </section>
    </div>
  );
}
