import { useState } from 'react';
import { PROJECTS } from '../data/content.js';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'identity', label: 'Identity' },
  { id: 'web', label: 'Web' },
  { id: 'motion', label: 'Motion' },
];

export default function WorkSection({ onSelectProject, motion }) {
  const [filter, setFilter] = useState('all');

  const handleTiltMove = (e) => {
    if (!motion) return;
    const t = e.currentTarget;
    const r = t.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    t.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
    t.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
    t.style.setProperty('--gx', `${x * 100}%`);
    t.style.setProperty('--gy', `${y * 100}%`);
  };

  const handleTiltLeave = (e) => {
    const t = e.currentTarget;
    t.style.setProperty('--rx', '0deg');
    t.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="work">
      <div className="wrap">
        <div className="head rv">
          <h2>Recent work</h2>
          <div className="tabs" role="tablist" aria-label="Filter work">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                className="tab"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bento" id="bento">
          {PROJECTS.map((p) => {
            const visible = filter === 'all' || p.cat.includes(filter);
            return (
              <article
                key={`${p.id}-${filter}`}
                className={`tile ${p.size} rv${visible ? ' pop' : ''}`}
                hidden={!visible}
                data-tilt
                onPointerMove={handleTiltMove}
                onPointerLeave={handleTiltLeave}
              >
                <button
                  type="button"
                  className="open-p"
                  aria-label={`Open details: ${p.title}`}
                  onClick={() => onSelectProject(p)}
                />
                <span className="tag">
                  {p.tag} · {p.year}
                </span>
                <h3>{p.title}</h3>
                <p>{p.blurb}</p>
                {p.glyph && (
                  <div className="spec" aria-hidden="true">
                    {p.glyph}
                  </div>
                )}
                {p.sw && (
                  <div className="sw" aria-hidden="true">
                    {p.sw.map((c) => (
                      <i key={c} style={{ background: c }} />
                    ))}
                  </div>
                )}
                <span className="more">View details</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
