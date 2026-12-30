import React from "react";
import Icon from "../ui/Icon.jsx";
import SafeImage from "../ui/SafeImage.jsx";

export default function CommunitySection({ content, stories, storiesEmpty, onScroll }) {
  return (
    <section className="community-section section" id="community">
      <div className="section-heading">
        <span></span><h2>{content.sectionHeading}</h2><span></span>
      </div>
      <div className="community-intro">
        <p className="eyebrow">{content.eyebrow}</p>
        <h2>
          {content.titleLines.map((line, index) => <React.Fragment key={index}>{line}<br /></React.Fragment>)}
          <em>{content.titleHighlight}</em>
        </h2>
        <p>{content.text}</p>
      </div>

      {storiesEmpty && stories.length === 0 && (
        <div className="empty story-empty" role="status">
          <h3>Stories coming soon.</h3>
          <p>Check back shortly.</p>
        </div>
      )}

      {stories.length > 0 && (
        <div className="community-grid">
          {stories.map((story, index) => (
            <article className={`community-card community-card-${index + 1}`} key={story.id}>
              <div className={`community-image ${story.id}`}>
                <SafeImage src={story.image} alt={story.title} width={1200} height={800} sizes="(max-width: 900px) 100vw, 33vw" />
              </div>
              <div className="community-copy">
                <p className="eyebrow">{story.label}</p>
                <h3>{story.title}</h3>
                <p>{story.text}</p>
                <button className="text-btn" onClick={() => onScroll("impact")}>
                  {content.cardButtonLabel} <Icon name="arrow" size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
