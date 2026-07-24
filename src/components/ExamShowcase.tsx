export default function ExamShowcase() {
  return (
    <section id="exam-showcase" className="section exam-showcase">
      <h2 className="section__heading">The Difference, on Paper</h2>
      <p className="exam-showcase__note">
        Real before-and-after scripts coming soon.
      </p>

      <div className="exam-showcase__row">
        <figure className="exam-showcase__frame">
          <div className="exam-showcase__placeholder">Before</div>
          <figcaption>Term 1 assessment</figcaption>
        </figure>
        <figure className="exam-showcase__frame exam-showcase__frame--after">
          <div className="exam-showcase__placeholder">After</div>
          <figcaption>Term 3 assessment</figcaption>
        </figure>
      </div>
    </section>
  );
}
