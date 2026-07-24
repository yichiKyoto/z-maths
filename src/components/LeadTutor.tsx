import ethanPhoto from "../assets/ethan-photo.png";
import MarkTick from "./MarkTick";

const SUBJECTS = [
  "Maths Standard",
  "Maths Advanced",
  "Maths Extension 1",
  "Maths Extension 2",
  "Year 7-10 Maths",
];

export default function LeadTutor() {
  return (
    <section id="lead-tutor" className="section lead-tutor">
      <h2 className="section__heading"></h2>

      <div className="lead-tutor__card">
        <div className="lead-tutor__photo-wrap">
          <img src={ethanPhoto} alt="Ethan Zhang" className="lead-tutor__photo" />
        </div>

        <h3 className="lead-tutor__name">Ethan Zhang</h3>

        <ul className="lead-tutor__stats">
          <li>
            <MarkTick size={20} />
            <span>Maths Extension 1 — E4</span>
          </li>
          <li>
            <MarkTick size={20} />
            <span>Maths Extension 2 — E4</span>
          </li>
          <li>
            <MarkTick size={20} />
            <span>Teaching Ext 1 &amp; Ext 2 — 1 yr+</span>
          </li>
        </ul>
      </div>

<div className="lead-tutor__subjects">
        <div className="lead-tutor__subjects-header">
          <h4>All subjects $50/hr</h4>
        </div>
        <div className="lead-tutor__subject-pills">
          {SUBJECTS.map((subject) => (
            <span key={subject} className="pill">
              {subject}
            </span>
          ))}
        </div>
        <p className="lead-tutor__duration">*typical duration 1.5 hours</p>
      </div>
    </section>
  );
}
