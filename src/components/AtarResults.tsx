interface ResultRow {
  student: string;
  atar: string;
  ext1: string;
  ext2: string;
  advanced: string;
  standard: string;
}

// Placeholder rows — replace once 2026 HSC results are released.
const PLACEHOLDER_ROWS: ResultRow[] = [
  { student: "—", atar: "—", ext1: "—", ext2: "—", advanced: "—", standard: "—" },
  { student: "—", atar: "—", ext1: "—", ext2: "—", advanced: "—", standard: "—" },
];

export default function AtarResults() {
  return (
    <section id="results" className="section atar-results">
      <h2 className="section__heading">ATARs &amp; Results</h2>
      <p className="atar-results__note">2026 HSC results — coming soon</p>

      <div className="atar-results__table-wrap">
        <table className="atar-results__table">
          <thead>
            <tr>
              <th>Student</th>
              <th>ATAR</th>
              <th>Maths Ext 1</th>
              <th>Maths Ext 2</th>
              <th>Maths Adv</th>
              <th>Maths Std</th>
            </tr>
          </thead>
          <tbody>
            {PLACEHOLDER_ROWS.map((row, i) => (
              <tr key={i}>
                <td>{row.student}</td>
                <td>{row.atar}</td>
                <td>{row.ext1}</td>
                <td>{row.ext2}</td>
                <td>{row.advanced}</td>
                <td>{row.standard}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
