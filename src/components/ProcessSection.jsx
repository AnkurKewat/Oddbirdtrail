import { useState, useEffect, useRef } from 'react';
import { PHASES } from '../data/content.js';

export default function ProcessSection() {
  const [phaseIdx, setPhaseIdx] = useState(0);
  const stepsRef = useRef([]);

  useEffect(() => {
    const so = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setPhaseIdx(Number(entry.target.dataset.i));
          }
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );

    stepsRef.current.forEach((el) => {
      if (el) so.observe(el);
    });

    return () => so.disconnect();
  }, []);

  const current = PHASES[phaseIdx];

  return (
    <section id="how">
      <div className="wrap">
        <div className="head rv">
          <h2>How a project runs</h2>
          <p className="hd">
            Four phases, always in this order. Scroll to move through them.
          </p>
        </div>

        <div className="dd">
          <aside className="dd-panel" id="ddp" aria-live="polite">
            <div className="dd-top">
              <b id="ddn">0{phaseIdx + 1}</b>
              <span>/ 04</span>
            </div>
            <h3 id="ddt">{current.title}</h3>
            <p className="mono" id="ddw">
              {current.when}
            </p>
            <ul id="ddl">
              {current.out.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="bars" id="ddb">
              {PHASES.map((_, i) => (
                <i key={i} className={i <= phaseIdx ? 'on' : undefined} />
              ))}
            </div>
          </aside>

          <div className="dd-steps" id="steps">
            {PHASES.map((p, i) => (
              <div
                key={p.title}
                ref={(el) => (stepsRef.current[i] = el)}
                className={`step${i === phaseIdx ? ' on' : ''}`}
                data-i={i}
              >
                <p className="mono">
                  Phase 0{i + 1} · {p.when}
                </p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
