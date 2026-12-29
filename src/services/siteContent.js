import { resolveImageSrc } from "../lib/productImages.js";

/* Editable site content (stories and homepage text).
   The admin saves these to Supabase. Every value falls back to the built-in
   copy below when the database value is missing, empty or invalid, so the
   site looks exactly as designed until content is actually edited. */
export function cleanText(value) {
  return typeof value === "string" ? value.trim() : "";
}

export function pickText(value, fallback) {
  return cleanText(value) || fallback;
}

export function pickList(value, fallback) {
  const items = Array.isArray(value) ? value.map(cleanText).filter(Boolean) : [];
  return items.length ? items : fallback;
}

export function pickItems(value, fields, fallback) {
  const items = Array.isArray(value)
    ? value
        .filter((item) => item && typeof item === "object")
        .map((item) => Object.fromEntries(fields.map((field) => [field, cleanText(item[field])])))
        .filter((item) => fields.some((field) => item[field]))
    : [];
  return items.length ? items : fallback;
}

export function resolveHomeContent(rows) {
  const section = (key) => {
    const content = rows?.[key];
    return content && typeof content === "object" && !Array.isArray(content) ? content : {};
  };
  const hero = section("hero");
  const culture = section("culture");
  const community = section("community");
  const impact = section("impact");
  const cta = culture.cta && typeof culture.cta === "object" ? culture.cta : {};

  return {
    hero: {
      location: pickText(hero.location, "DIANI • SOUTH COAST"),
      titleLines: pickList(hero.titleLines, ["WEAR THE"]),
      titleHighlight: pickText(hero.titleHighlight, "CULTURE."),
      buttonLabel: pickText(hero.buttonLabel, "SHOP THE DROP"),
    },
    culture: {
      sectionHeading: pickText(culture.sectionHeading, "THE CULTURE"),
      eyebrow: pickText(culture.eyebrow, "FLENZO / SOUTH COAST / KENYA"),
      titleLines: pickList(culture.titleLines, ["WHAT YOU WEAR", "CAN CONNECT YOU"]),
      titleHighlight: pickText(culture.titleHighlight, "TO WHERE YOU LIVE."),
      paragraphs: pickList(culture.paragraphs, [
        "Flenzo was born on Kenya's South Coast, surrounded by movement, creativity, community and the Indian Ocean.",
        "We make clothing inspired by that energy, bringing a piece of the coast into everyday life. From the streets of Diani to the beach and beyond, every piece is part of a culture shaped by people, place and movement.",
      ]),
      values: pickItems(culture.values, ["label", "text"], [
        { label: "01 / PEOPLE", text: "The community that gives the coast its energy." },
        { label: "02 / MOVEMENT", text: "Skate. Play. Explore. Keep moving." },
        { label: "03 / COAST", text: "The ocean and places that inspire us." },
      ]),
      cta: {
        title: pickText(cta.title, "WEAR THE PLACE. LIVE THE CULTURE."),
        text: pickText(cta.text, "Every Flenzo purchase helps support community activities, creative spaces and coastal initiatives that keep the culture moving."),
        buttonLabel: pickText(cta.buttonLabel, "EXPLORE THE COMMUNITY"),
      },
    },
    community: {
      sectionHeading: pickText(community.sectionHeading, "COMMUNITY"),
      eyebrow: pickText(community.eyebrow, "PEOPLE • PLAY • COAST"),
      titleLines: pickList(community.titleLines, ["THE CULTURE"]),
      titleHighlight: pickText(community.titleHighlight, "IS SHARED."),
      text: pickText(community.text, "Flenzo is built around more than clothing. It is about the people, movement and spaces that make the South Coast feel alive. From the beach to the streets, these are the moments and communities that inspire the culture."),
      cardButtonLabel: pickText(community.cardButtonLabel, "SEE THE CONNECTION"),
    },
    impact: {
      eyebrow: pickText(impact.eyebrow, "FLENZO IMPACT / SOUTH COAST"),
      titleLines: pickList(impact.titleLines, ["WEAR SOMETHING"]),
      titleHighlight: pickText(impact.titleHighlight, "THAT MEANS MORE."),
      paragraphs: pickList(impact.paragraphs, [
        "A Flenzo piece is more than something you put on. It carries the energy of the coast, the people around it, and the moments that bring us together.",
        "When you choose Flenzo, you become part of that story. Your support helps us keep creating moments for people to move, play, connect and give back to the places we call home.",
      ]),
      lines: pickItems(impact.lines, ["number", "word", "text"], [
        { number: "01", word: "MOVE.", text: "Skate. Play. Explore." },
        { number: "02", word: "CONNECT.", text: "People. Community. Culture." },
        { number: "03", word: "GIVE BACK.", text: "Our coast. Our home." },
      ]),
      note: pickText(impact.note, "The culture is alive because people show up for it."),
      noteBold: pickText(impact.noteBold, "Thank you for being part of it."),
    },
  };
}

// Published stories of one type from the database, in the shape the cards use.
export function mapStoryRows(rows, type) {
  if (!Array.isArray(rows)) return [];
  return rows
    .filter((row) => row && String(row.type).toLowerCase() === type && cleanText(row.title))
    .map((row) => ({
      id: String(row.id),
      label: cleanText(row.label),
      title: cleanText(row.title),
      text: typeof row.text === "string" ? row.text : "",
      image: resolveImageSrc(row.image_url),
    }));
}
