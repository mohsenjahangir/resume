import { education } from "../data/experience";

export default function Education() {
  return (
    <section className="education-section">
      <div className="section-wrap education-grid">
        <div>
          <span className="section-kicker">05 / EDUCATION</span>
          <h2>
            Always
            <br />
            <em>learning.</em>
          </h2>
        </div>
        <div className="education-list">
          {education.map((item) => (
            <article key={item.period}>
              <span>{item.period}</span>
              <div>
                {item.lines.map((line) => (
                  <h3 key={line}>{line}</h3>
                ))}
                {item.detail && <p>{item.detail}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
