import { skillGroups } from "../data/experience";

export default function Skills() {
  return (
    <section className="section-wrap skills-section" id="skills">
      <div className="section-heading">
        <div>
          <span className="section-kicker">04 / TOOLKIT</span>
          <h2>
            My frontend
            <br />
            <em>toolkit.</em>
          </h2>
        </div>
        <p>
          The tools I use to build reliable interfaces, manage application state, and collaborate effectively with product and
          engineering teams.
        </p>
      </div>
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <div className="skill-group" key={group.title}>
            <span className="skill-index">0{index + 1}</span>
            <h3>{group.title}</h3>
            <div className="skill-list">
              {group.items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
