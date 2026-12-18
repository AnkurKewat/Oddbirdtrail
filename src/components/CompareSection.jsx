import { MATRIX } from '../data/content.js';

export default function CompareSection({ onAsk }) {
  return (
    <section id="compare">
      <div className="wrap">
        <div className="head rv">
          <h2>Three ways to work with us</h2>
          <button
            type="button"
            className="btn ln"
            onClick={() =>
              onAsk('Sprint, Studio or Retainer: which should I pick?')
            }
          >
            Ask which fits
          </button>
        </div>

        <div
          className="mx rv"
          id="mx"
          tabIndex={0}
          role="region"
          aria-label="Comparison table. Scrolls sideways on small screens."
        >
          <table>
            <caption className="sr">How the three ways of working compare</caption>
            <thead>
              <tr>
                <td />
                {MATRIX.cols.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={i === MATRIX.rec ? 'rec' : undefined}
                  >
                    {c}
                    {i === MATRIX.rec && <em>Most chosen</em>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MATRIX.rows.map((r) => (
                <tr key={r[0]}>
                  <th scope="row">{r[0]}</th>
                  {r.slice(1).map((c, i) => (
                    <td
                      key={i}
                      className={i === MATRIX.rec ? 'rec' : undefined}
                    >
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="note-s">Sample figures. Final quotes depend on scope.</p>
      </div>
    </section>
  );
}
