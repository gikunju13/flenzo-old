import React from "react";
import Icon from "../ui/Icon.jsx";
import SafeImage from "../ui/SafeImage.jsx";

export default function CultureSection({ content, stories, storiesEmpty, onScroll }) {
  return (
    <section className="culture-section section" id="culture">
      <div className="section-heading">
        <span></span><h2>{content.sectionHeading}</h2><span></span>
      </div>
      <div className="culture-intro">
        <p className="eyebrow">{content.eyebrow}</p>

        <h2>
          {content.titleLines.map((line, index) => <React.Fragment key={index}>{line}<br /></React.Fragment>)}
          <em>{content.titleHighlight}</em>
        </h2>

        {content.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}

        <div className="culture-values">
          {content.values.map((item, index) => (
            <div key={index}>
              <span className="eyebrow">{item.label}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>

        <div className="culture-cta">
          <div>
            <strong>{content.cta.title}</strong>
            <p className="culture-support">{content.cta.text}</p>
          </div>

          <button className="text-btn" onClick={() => onScroll("community")}>
            {content.cta.buttonLabel} <Icon name="arrow" size={15} />
          </button>
        </div>

        {storiesEmpty && stories.length === 0 && (
          <div className="empty story-empty" role="status">
            <h3>Stories coming soon.</h3>
            <p>Check back shortly.</p>
          </div>
        )}

        {stories.length > 0 && (
          <div className="culture-grid">
            {stories.map((story, index) => (
              <article className={`culture-card culture-card-${index + 1}`} key={story.id}>
                <div className={`culture-image ${story.id}`}>
                  <SafeImage src={story.image} alt={story.title} width={1200} height={1500} sizes="(max-width: 900px) 100vw, 50vw" />
                </div>
                <div className="culture-card-copy">
                  <p className="eyebrow">{story.label}</p>
                  <h3>{story.title}</h3>
                  <p>{story.text}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
