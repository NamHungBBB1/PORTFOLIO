import { SKILLS } from '../data.js';

export default function Skills() {
  return (
    <section className="section skills" id="ky-nang">
      <div className="container">
        <div className="section__head">
          <span className="section__index">002</span>
          <h2 className="section__title">Kỹ năng</h2>
          <span className="section__note mono">{SKILLS.length} mục</span>
        </div>
        <div className="skills__list">
          {SKILLS.map((s, i) => (
            <div className="skill-row" data-reveal key={s.name}>
              <span className="skill-row__idx">{String(i + 1).padStart(2, '0')}</span>
              <span className="skill-row__name">{s.name}</span>
              <span className="skill-row__note">{s.note}</span>
              <span className="skill-row__group">{s.group}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
