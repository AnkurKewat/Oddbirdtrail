import { STORIES, NOTES } from '../data/content.js';

export default function NotesSection() {
  return (
    <section id="notes">
      <div className="wrap">
        <div className="head rv">
          <h2>Stories and field notes</h2>
        </div>

        <div className="st" id="stories">
          {STORIES.map((x, idx) =>
            x.type === 'quote' ? (
              <figure key={idx} className={`sq ${x.cls} rv`}>
                <blockquote>“{x.text}”</blockquote>
                <figcaption>{x.who}</figcaption>
              </figure>
            ) : (
              <article key={idx} className="sc rv">
                <p className="mono">{x.tag}</p>
                <h3>{x.title}</h3>
                <div className="ba">
                  <div>
                    <span className="mono">Before</span>
                    <b>{x.before}</b>
                  </div>
                  <div>
                    <span className="mono">After</span>
                    <b>{x.after}</b>
                  </div>
                </div>
                <p>{x.text}</p>
              </article>
            )
          )}
        </div>

        <h3 className="sub-h rv">Latest notes</h3>
        <div id="notelist">
          {NOTES.map((n) => (
            <details key={n.h} className="note">
              <summary>
                <time dateTime={n.d}>
                  {new Date(`${n.d}T00:00:00`).toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </time>
                <span className="tg">{n.t}</span>
                <span className="nt">{n.h}</span>
              </summary>
              <p>{n.p}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
