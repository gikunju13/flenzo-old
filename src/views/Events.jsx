"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { supabase, supabaseConfigured } from "../lib/supabase.js";
import { eventImageUrl } from "../admin/events/eventImages.js";
import { EVENT_STATUS_LABELS, formatEventDate } from "./eventFormat.js";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState(supabaseConfigured ? "loading" : "error");
  const [error, setError] = useState(
    supabaseConfigured ? "" : "Events are temporarily unavailable."
  );

  useEffect(() => {
    if (!supabaseConfigured) return undefined;
    let cancelled = false;

    async function loadEvents() {
      setStatus("loading");
      setError("");
      const { data, error: queryError } = await supabase
        .from("events")
        .select("id, title, description, location, starts_at, status, image_url")
        .eq("published", true)
        .order("starts_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false });

      if (cancelled) return;
      if (queryError) {
        console.error("Could not load events:", queryError);
        setError("We couldn't load events right now. Please try again shortly.");
        setStatus("error");
        return;
      }
      setEvents(data || []);
      setStatus("ready");
    }

    loadEvents();
    return () => { cancelled = true; };
  }, []);

  return (
    <div className="fl-page">
      <section className="fl-page-hero">
        <p className="eyebrow">FLENZO / PEOPLE / MOVEMENT</p>
        <h1>MORE THAN<br />JUST A BRAND.</h1>
        <p>
          The best culture happens when people show up.
          We&apos;re building spaces for movement, creativity and community
          along Kenya&apos;s South Coast.
        </p>
      </section>

      <section className="fl-page-section">
        <p className="eyebrow">EVENTS</p>
        <h2>WHERE THE CULTURE MEETS.</h2>

        {status === "loading" && <p role="status">Loading events...</p>}

        {status === "error" && (
          <p className="fl-page-empty" role="alert">{error}</p>
        )}

        {status === "ready" && events.length === 0 && (
          <p className="fl-page-empty">No events announced yet. Check back soon.</p>
        )}

        {status === "ready" && events.length > 0 && (
          <div className="fl-page-grid">
            {events.map((event) => {
              const image = eventImageUrl(event.image_url);
              const statusLabel = EVENT_STATUS_LABELS[event.status] || "Planned";
              return (
                <article key={event.id} className="fl-event-card">
                  <Link href={`/events/${event.id}`} className="fl-event-card-link">
                    {image && (
                      <div className="fl-event-image-wrap">
                        <Image
                          className="fl-event-image"
                          src={image}
                          alt={event.title || "Event"}
                          fill
                          sizes="(max-width: 900px) 100vw, 33vw"
                        />
                      </div>
                    )}
                    <p className="eyebrow">{statusLabel}</p>
                    <h3>{event.title}</h3>
                    <p>{formatEventDate(event.starts_at)}{event.location ? ` · ${event.location}` : ""}</p>
                    {event.description && <p className="fl-event-excerpt">{event.description}</p>}
                    <span className="fl-event-more">VIEW DETAILS &rarr;</span>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="fl-page-cta">
        <p className="eyebrow">BE PART OF IT</p>
        <h2>THE CULTURE IS<br />BETTER TOGETHER.</h2>
        <p>Follow Flenzo for community activities and event announcements.</p>
        <a href="https://www.instagram.com/flenzoculture" target="_blank" rel="noreferrer">
          FOLLOW THE CULTURE
        </a>
      </section>
    </div>
  );
}
