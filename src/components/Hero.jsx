import { useState, useEffect, useRef } from 'react';
import { STATS } from '../data/content.js';

export default function Hero({ accent, onWashAccent, onOpenChat, motion }) {
  const [wordmark, setWordmark] = useState('Marrow & Co.');
  const [styleMode, setStyleMode] = useState('serif');
  const discRef = useRef(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    if (!fine) return;

    const onMove = (e) => {
      if (!motion || !discRef.current) return;
      const r = discRef.current.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = (Math.min(d, 320) / 320) * 16;
      discRef.current.style.setProperty('--dx', `${(dx / d) * k}px`);
      discRef.current.style.setProperty('--dy', `${(dy / d) * k}px`);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [motion]);

  const nextAccent = accent === 'ember' ? 'lime' : 'ember';
  const inkName = accent[0].toUpperCase() + accent.slice(1);

  return (
    <section className="hero" id="hero" style={{ paddingBlock: '96px 4rem' }}>
      <div className="layers">
        <div className="lyr big" data-speed="-.14" aria-hidden="true">
          Oddbird
        </div>
        <button
          ref={discRef}
          type="button"
          className="lyr disc"
          id="disc"
          data-speed=".16"
          aria-label="Switch ink color"
          onClick={(e) => onWashAccent(nextAccent, e.currentTarget)}
        >
          <span className="lbl">
            <b id="inkName">{inkName}</b>
            <small id="inkHint">tap for {nextAccent}</small>
          </span>
        </button>
        <div className="lyr ringl" data-speed=".08" aria-hidden="true">
          <svg viewBox="0 0 200 200">
            <defs>
              <path
                id="rp"
                d="M100,100 m-72,0 a72,72 0 1,1 144,0 a72,72 0 1,1 -144,0"
              />
            </defs>
            <text>
              <textPath href="#rp">
                identity · websites · motion · type · identity · websites · motion ·
              </textPath>
            </text>
          </svg>
        </div>
      </div>

      <div className="wrap">
        <h1 className="kin" aria-label="Brands, sites and motion made by hand.">
          <span className="ln-" aria-hidden="true">
            <span className="w" style={{ '--i': 0 }}>
              Brands,
            </span>{' '}
            <span className="w" style={{ '--i': 1 }}>
              sites
            </span>
          </span>
          <span className="ln-" aria-hidden="true">
            <span className="w" style={{ '--i': 2 }}>
              and
            </span>{' '}
            <span className="w em" style={{ '--i': 3 }}>
              motion
            </span>
          </span>
          <span className="ln-" aria-hidden="true">
            <span className="w" style={{ '--i': 4 }}>
              made
            </span>{' '}
            <span className="w" style={{ '--i': 5 }}>
              by
            </span>{' '}
            <span className="w" style={{ '--i': 6 }}>
              hand.
            </span>
          </span>
        </h1>

        <div className="sub">
          <p>
            Oddbird is an independent studio for small teams who want to look
            like themselves, not like a template.
          </p>
          <div className="cta">
            <a className="btn pri" href="#work" data-mag>
              See the work
            </a>
            <button
              type="button"
              className="btn ln"
              data-mag
              onClick={onOpenChat}
            >
              Ask the assistant
            </button>
          </div>
        </div>

        <div className="proof">
          <div className="stats" id="stats">
            {STATS.map(([val, label]) => (
              <div key={label}>
                <b>{val}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>

          <form
            className="tester"
            id="tester"
            onSubmit={(e) => e.preventDefault()}
          >
            <label htmlFor="tin">Try a wordmark. It updates live.</label>
            <div className="row">
              <input
                id="tin"
                value={wordmark}
                maxLength={28}
                autoComplete="off"
                onChange={(e) => setWordmark(e.target.value)}
              />
              <div className="seg" role="group" aria-label="Wordmark style">
                <button
                  type="button"
                  data-s="serif"
                  aria-pressed={styleMode === 'serif'}
                  onClick={() => setStyleMode('serif')}
                >
                  Serif
                </button>
                <button
                  type="button"
                  data-s="italic"
                  aria-pressed={styleMode === 'italic'}
                  onClick={() => setStyleMode('italic')}
                >
                  <i>Italic</i>
                </button>
                <button
                  type="button"
                  data-s="mono"
                  aria-pressed={styleMode === 'mono'}
                  onClick={() => setStyleMode('mono')}
                >
                  Mono
                </button>
              </div>
            </div>
            <div className="pv" id="tpv" data-s={styleMode} aria-live="polite">
              {wordmark.trim() || 'Your name here'}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
