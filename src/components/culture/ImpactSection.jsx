import React from "react";

export default function ImpactSection({ content, image }) {
  return (
    <section className="impact-section" id="impact">
      <div className="impact-image" style={{ backgroundImage: `url('${image}')` }}></div>
      <div className="impact-overlay"></div>
      <div className="impact-copy">
        <p className="eyebrow">{content.eyebrow}</p>

        <h2>
          {content.titleLines.map((line, index) => <React.Fragment key={index}>{line}<br /></React.Fragment>)}
          <em>{content.titleHighlight}</em>
        </h2>

        {content.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}

        {content.lines.map((item, index) => (
          <div className="impact-line" key={index}>
            <span>{item.number}</span>
            <strong>{item.word}</strong>
            <span>{item.text}</span>
          </div>
        ))}

        <p className="impact-note">
          {content.note}
          <br />
          <strong>{content.noteBold}</strong>
        </p>
      </div>
    </section>
  );
}
