import React from "react";

const topics = [
  {
    number: "01",
    title: "COASTAL LIFE",
    text: "The places, people and everyday moments that make Kenya's South Coast what it is."
  },
  {
    number: "02",
    title: "SPORT & MOVEMENT",
    text: "Stories from skateboarding, beach culture, sport and the people who keep moving."
  },
  {
    number: "03",
    title: "CREATIVITY",
    text: "Local ideas, creative expression and the people shaping culture."
  },
  {
    number: "04",
    title: "COMMUNITY",
    text: "The connections, shared experiences and initiatives that bring people together."
  }
];

export default function Journal() {
  return (
    <div className="fl-page">
      <section className="fl-page-hero">
        <p className="eyebrow">FLENZO / JOURNAL</p>
        <h1>STORIES FROM<br />THE COAST.</h1>
        <p>
          A space for the people, ideas, movement and experiences
          shaping Flenzo Culture.
        </p>
      </section>

      <section className="fl-page-section">
        <p className="eyebrow">WHAT WE CARE ABOUT</p>
        <h2>THE STORIES BEHIND THE CULTURE.</h2>
        <div className="fl-page-grid">
          {topics.map((topic) => (
            <article key={topic.number}>
              <span>{topic.number}</span>
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
            </article>
          ))}
        </div>
        <p className="fl-page-note">
          Community stories and journal features will appear here as they are published.
        </p>
      </section>
    </div>
  );
}
