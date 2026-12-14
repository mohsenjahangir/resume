import { roles } from "../data/experience";

export default function Experience() {
  return (
    <section className="section-wrap experience-section" id="experience">
      <div className="section-heading">
        <div>
          <span className="section-kicker">02 / EXPERIENCE</span>
          <h2>
            Where I&apos;ve made
            <br />
            <em>an impact.</em>
          </h2>
        </div>
        <p>Building products with teams, improving existing systems, and making the web work better for people.</p>
      </div>
      <div className="timeline">
        {roles.map((role) => (
          <article className="timeline-item" key={role.period}>
            <div className="timeline-date">{role.period}</div>
            <div className="timeline-main">
              <h3>{role.title}</h3>
              <div className="company">
                {role.company} <span>·</span> Professional experience
              </div>
              <ul>
                {role.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="tag-row">
                {role.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
