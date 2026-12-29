import React from "react";

export default function Events() {
  return (
    <div className="fl-page">
      <section className="fl-page-hero">
        <p className="eyebrow">FLENZO / PEOPLE / MOVEMENT</p>
        <h1>MORE THAN<br />JUST A BRAND.</h1>
        <p>
          The best culture happens when people show up.
          We're building spaces for movement, creativity and community
          along Kenya's South Coast.
        </p>
      </section>

      <section className="fl-page-section">
        <p className="eyebrow">WHAT BRINGS US TOGETHER</p>
        <h2>MOVE. PLAY. CONNECT.</h2>
        <div className="fl-page-grid">
          <article>
            <span>01</span>
            <h3>SPORT & MOVEMENT</h3>
            <p>Skateboarding, beach sports, martial arts and the freedom to move.</p>
          </article>
          <article>
            <span>02</span>
            <h3>CREATIVE CULTURE</h3>
            <p>Music, art, photography and the people shaping coastal creativity.</p>
          </article>
          <article>
            <span>03</span>
            <h3>COMMUNITY & COAST</h3>
            <p>Shared experiences and practical ways to care for the places we call home.</p>
          </article>
        </div>
      </section>

      <section className="fl-page-cta">
        <p className="eyebrow">BE PART OF IT</p>
        <h2>THE CULTURE IS<br />BETTER TOGETHER.</h2>
        <p>Follow Flenzo for community activities and event announcements.</p>
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
          FOLLOW THE CULTURE
        </a>
      </section>
    </div>
  );
}
