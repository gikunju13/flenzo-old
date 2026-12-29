"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Icon from "../components/ui/Icon.jsx";

export default function Home() {
  const router = useRouter();
  const navigate = (href) => router.push(href);

  return (
    <>
          <section className="home-hero" id="home">
            <div className="home-hero-copy">
              <p className="eyebrow">FLENZO CULTURE / DIANI, KENYA</p>
              <h1>MORE THAN<br />A BRAND.<br /><em>A WAY OF LIFE.</em></h1>
              <p>Rooted in the coast. Driven by movement. Built around people.</p>
              <div className="home-hero-actions">
                <button onClick={() => navigate("/culture")}>BE PART OF THE CULTURE <Icon name="arrow" size={16} /></button>
                <button onClick={() => navigate("/shop")}>EXPLORE THE COLLECTION <Icon name="arrow" size={16} /></button>
              </div>
            </div>
            <div className="home-hero-stamp">MOVE<br />PLAY<br />CREATE<br />PROTECT</div>
          </section>

          <section className="home-pathways">
            <div className="home-pathways-heading">
              <p className="eyebrow">THIS IS WHAT WE ARE ABOUT</p>
              <h2>FIND YOUR<br /><em>PLACE IN IT.</em></h2>
              <p>From the beach to the streets, from sport to creative expression. There's room for everyone in this culture.</p>
            </div>
            <div className="home-pathways-grid">
              <button className="pathway-card" style={{ backgroundImage: "linear-gradient(180deg,rgba(0,0,0,.08) 15%,rgba(0,0,0,.78) 100%),url('/flenzo/culture/dressed-in-place.jpeg')" }} onClick={() => navigate("/culture")}>
                <span>01 / LIFESTYLE</span><strong>LIVE THE COAST.</strong><small>Ocean, freedom and everyday coastal living.</small><b>EXPLORE CULTURE ↗</b>
              </button>
              <button className="pathway-card" style={{ backgroundImage: "linear-gradient(180deg,rgba(0,0,0,.08) 15%,rgba(0,0,0,.78) 100%),url('/flenzo/community/cup-of-Altinha.jpeg')" }} onClick={() => navigate("/culture")}>
                <span>02 / SPORT</span><strong>FIND YOUR MOVE.</strong><small>Altinha, skate, surf, martial arts and more.</small><b>EXPLORE CULTURE ↗</b>
              </button>
              <button className="pathway-card" style={{ backgroundImage: "linear-gradient(180deg,rgba(0,0,0,.08) 15%,rgba(0,0,0,.78) 100%),url('/flenzo/community/coastal-heritage.jpeg')" }} onClick={() => navigate("/journal")}>
                <span>03 / CREATIVITY</span><strong>MAKE YOUR MARK.</strong><small>Art, music, ideas and local expression.</small><b>READ THE JOURNAL ↗</b>
              </button>
              <button className="pathway-card" style={{ backgroundImage: "linear-gradient(180deg,rgba(0,0,0,.08) 15%,rgba(0,0,0,.78) 100%),url('/flenzo/community/skateForTheOcean.jpeg')" }} onClick={() => navigate("/events")}>
                <span>04 / COMMUNITY</span><strong>SHOW UP TOGETHER.</strong><small>Meet people, take part and build connections.</small><b>FIND YOUR PEOPLE ↗</b>
              </button>
              <button className="pathway-card" style={{ backgroundImage: "linear-gradient(180deg,rgba(0,0,0,.08) 15%,rgba(0,0,0,.78) 100%),url('/flenzo/community/beach-cleanup.jpeg')" }} onClick={() => navigate("/culture")}>
                <span>05 / ENVIRONMENT</span><strong>PROTECT OUR PLAYGROUND.</strong><small>Care for the ocean and the places we share.</small><b>EXPLORE CULTURE ↗</b>
              </button>
            </div>
          </section>
    </>
  );
}
