"use client";

import React from "react";
import CultureSection from "../../components/culture/CultureSection.jsx";
import CommunitySection from "../../components/culture/CommunitySection.jsx";
import ImpactSection from "../../components/culture/ImpactSection.jsx";
import NewsletterSection from "../newsletter/components/NewsletterSection.jsx";
import useNewsletterForm from "../newsletter/hooks/useNewsletterForm.js";
import useSiteContent from "./hooks/useSiteContent.js";
import { useStore } from "../store/StoreShell.jsx";
import { cultureStories, communityStories, oceanImage } from "../../data/stories.js";
import { resolveHomeContent, mapStoryRows } from "../../services/siteContent.js";

export default function CultureStack() {
  const { scrollTo } = useStore();
  const { storyRows, storyState, homeRows } = useSiteContent();
  const newsletter = useNewsletterForm();
  const home = resolveHomeContent(homeRows);
  const storiesFor = (type, fallback) =>
    storyState === "fallback" ? fallback : storyState === "ready" ? mapStoryRows(storyRows, type) : [];
  const storiesEmpty = storyState === "ready";

  return (
    <>
      <CultureSection content={home.culture} stories={storiesFor("culture", cultureStories)} storiesEmpty={storiesEmpty} onScroll={scrollTo} />
      <CommunitySection content={home.community} stories={storiesFor("community", communityStories)} storiesEmpty={storiesEmpty} onScroll={scrollTo} />
      <ImpactSection content={home.impact} image={oceanImage} />
      <NewsletterSection {...newsletter} />
    </>
  );
}
