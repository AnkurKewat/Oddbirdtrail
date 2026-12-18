import { useState } from 'react';
import { FAQ } from '../data/content.js';

const CATEGORIES = ['All', ...new Set(FAQ.map((f) => f.cat))];

function HighlightedText({ text, query }) {
  const q = query.trim();
  if (!q) return text;
  const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'ig');
  return text.split(re).map((part, i) =>
    i % 2 ? <mark key={i}>{part}</mark> : part
  );
}

export default function FaqSection({ onAsk }) {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');

  const ql = query.trim().toLowerCase();
  const list = FAQ.filter(
    (f) =>
      (cat === 'All' || f.cat === cat) &&
      (!ql || `${f.q} ${f.a}`.toLowerCase().includes(ql))
  );

  return (
    <section id="faq">
      <div className="wrap">
        <div className="head rv">
          <h2>Questions</h2>
        </div>

        <div className="faq-tools">
          <label className="sr" htmlFor="fq">
            Search the questions
          </label>
          <input
            id="fq"
            type="search"
            placeholder="Search the questions"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div
            className="tabs"
            id="fcats"
            role="group"
            aria-label="Question categories"
          >
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className="tab"
                aria-pressed={cat === c}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="sr" role="status" id="fcount">
          {list.length}
          {list.length === 1 ? ' question shown' : ' questions shown'}
        </p>

        <div id="faql">
          {list.map((f) => (
            <details key={f.q} className="fi">
              <summary>
                <HighlightedText text={f.q} query={query} />
              </summary>
              <div className="ans">
                <p>
                  <HighlightedText text={f.a} query={query} />
                </p>
                <button
                  type="button"
                  className="btn ln sm"
                  onClick={() => onAsk(f.q)}
                >
                  Ask Odd about this
                </button>
              </div>
            </details>
          ))}
        </div>

        <p id="fempty" hidden={list.length > 0} style={{ marginTop: '1rem' }}>
          Nothing matches that.{' '}
          <button
            type="button"
            className="lnk"
            onClick={() =>
              onAsk(query.trim() || 'I have a question about Oddbird')
            }
          >
            Ask Odd instead
          </button>
        </p>
      </div>
    </section>
  );
}
