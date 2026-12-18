import { useEffect, useRef } from 'react';
import { LEGAL } from '../data/content.js';

export default function DetailDialog({ item, onClose, onAsk }) {
  const dlgRef = useRef(null);

  useEffect(() => {
    const dlg = dlgRef.current;
    if (!dlg) return;
    if (item) {
      if (!dlg.open) dlg.showModal();
      dlg.scrollTop = 0;
    } else if (dlg.open) {
      dlg.close();
    }
  }, [item]);

  const handleBackdropClick = (e) => {
    if (e.target === dlgRef.current) onClose();
  };

  return (
    <dialog
      ref={dlgRef}
      id="dlg"
      aria-labelledby="dt"
      onCancel={onClose}
      onClick={handleBackdropClick}
    >
      <div className="dwrap">
        <button
          type="button"
          className="ib dx"
          id="dclose"
          aria-label="Close details"
          onClick={onClose}
        >
          ×
        </button>
        <div id="dbody">
          {item?.kind === 'project' && (
            <>
              <p className="mono">
                {item.data.tag} · {item.data.year}
              </p>
              <h2 id="dt">{item.data.title}</h2>
              <p className="lead">{item.data.blurb}</p>
              <h3>Role</h3>
              <p>{item.data.role}</p>
              <h3>Specs</h3>
              <ul>
                {item.data.specs.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <h3>Outcomes</h3>
              <ul>
                {item.data.outcomes.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
              <button
                type="button"
                className="btn pri"
                onClick={() => {
                  onClose();
                  onAsk(
                    `Tell me about the ${item.data.title} project and how long it took`
                  );
                }}
              >
                Ask Odd about this
              </button>
            </>
          )}

          {item?.kind === 'legal' && (
            <>
              <h2 id="dt">{LEGAL[item.key][0]}</h2>
              <p className="lead">{LEGAL[item.key][1]}</p>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
