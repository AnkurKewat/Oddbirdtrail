import { useState, useEffect, useRef, useCallback } from 'react';
import { CAPS, INK } from './data/content.js';
import { store } from './utils/storage.js';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import WorkSection from './components/WorkSection.jsx';
import ProcessSection from './components/ProcessSection.jsx';
import CompareSection from './components/CompareSection.jsx';
import NotesSection from './components/NotesSection.jsx';
import FaqSection from './components/FaqSection.jsx';
import TalkAndFooter from './components/TalkAndFooter.jsx';
import DetailDialog from './components/DetailDialog.jsx';
import ChatWidget from './components/ChatWidget.jsx';

const SECTION_MAP = {
  hero: 'top',
  work: 'work',
  how: 'how',
  compare: 'compare',
  notes: 'notes',
  faq: 'faq',
  talk: 'talk',
};

export default function App() {
  const [theme, setTheme] = useState(
    () =>
      store.get('ob_theme') ||
      (window.matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')
  );
  const [accent, setAccent] = useState(() => {
    const saved = store.get('ob_acc');
    return INK[saved] ? saved : 'ember';
  });
  const [motion, setMotion] = useState(() => {
    const saved = store.get('ob_motion');
    return saved
      ? saved === 'on'
      : !window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  });

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [dialogItem, setDialogItem] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [pendingAsk, setPendingAsk] = useState('');

  const progRef = useRef(null);
  const spotRef = useRef(null);
  const washingRef = useRef(false);

  // Sync theme, accent, motion to <html> dataset and localStorage
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    store.set('ob_theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    store.set('ob_acc', accent);
  }, [accent]);

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off';
    store.set('ob_motion', motion ? 'on' : 'off');
  }, [motion]);

  // Ink wash transition
  const handleWashAccent = useCallback(
    (nextAccent, btn) => {
      if (washingRef.current || nextAccent === accent) return;
      if (!motion || !document.documentElement.animate || !btn) {
        setAccent(nextAccent);
        return;
      }
      washingRef.current = true;
      const r = btn.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const col = INK[nextAccent][theme === 'dark' ? 1 : 0];
      const o = document.createElement('div');
      o.setAttribute('aria-hidden', 'true');
      o.style.cssText = `position:fixed;inset:0;z-index:95;pointer-events:none;background:${col}`;
      document.body.appendChild(o);
      const R =
        Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) + 20;
      const at = ` at ${x}px ${y}px)`;
      o.animate(
        { clipPath: [`circle(0px${at}`, `circle(${R}px${at}`] },
        { duration: 620, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' }
      )
        .finished.then(() => {
          setAccent(nextAccent);
          return o.animate(
            { opacity: [1, 0] },
            { duration: 480, easing: 'ease-out', fill: 'forwards' }
          ).finished;
        })
        .catch(() => setAccent(nextAccent))
        .finally(() => {
          o.remove();
          washingRef.current = false;
        });
    },
    [accent, motion, theme]
  );

  // Scroll progress bar, navbar glass, and parallax layers
  useEffect(() => {
    let tick = false;
    const onScroll = () => {
      tick = false;
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progRef.current) {
        progRef.current.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      }
      setScrolled(y > 20);
      document.querySelectorAll('.lyr').forEach((l) => {
        l.style.transform = motion
          ? `translate3d(0,${y * Number(l.dataset.speed)}px,0)`
          : 'none';
      });
    };
    const handler = () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(onScroll);
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', handler);
  }, [motion]);

  // Staggered scroll reveals
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const sib = [...entry.target.parentNode.children].filter((c) =>
            c.classList.contains('rv')
          );
          entry.target.style.setProperty(
            '--d',
            `${(sib.indexOf(entry.target) % 6) * 90}ms`
          );
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.rv').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Section awareness
  useEffect(() => {
    const co = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && SECTION_MAP[entry.target.id]) {
            setActiveSection(SECTION_MAP[entry.target.id]);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    Object.keys(SECTION_MAP).forEach((id) => {
      const el = document.getElementById(id);
      if (el) co.observe(el);
    });
    return () => co.disconnect();
  }, []);

  // Pointer-only spotlight & magnetic buttons
  useEffect(() => {
    const fine = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    if (!fine) return;

    let sx = 0;
    let sy = 0;
    let sp = false;

    const onMove = (e) => {
      if (!motion || !spotRef.current) return;
      sx = e.clientX;
      sy = e.clientY;
      spotRef.current.classList.add('on');
      if (!sp) {
        sp = true;
        requestAnimationFrame(() => {
          sp = false;
          if (spotRef.current) {
            spotRef.current.style.transform = `translate3d(${sx - 260}px,${sy - 260}px,0)`;
          }
        });
      }
    };
    const onLeave = () => spotRef.current?.classList.remove('on');

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    const mags = [...document.querySelectorAll('[data-mag]')];
    const cleanups = mags.map((b) => {
      const enter = (e) => {
        if (!motion) return;
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      };
      const leave = () => {
        b.style.transform = '';
      };
      b.addEventListener('pointermove', enter);
      b.addEventListener('pointerleave', leave);
      return () => {
        b.removeEventListener('pointermove', enter);
        b.removeEventListener('pointerleave', leave);
      };
    });

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cleanups.forEach((fn) => fn());
    };
  }, [motion]);

  const handleAsk = useCallback((question) => {
    setChatOpen(true);
    setPendingAsk(question);
  }, []);

  return (
    <>
      <div className="prog" id="prog" ref={progRef} />
      <div className="aurora" aria-hidden="true">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
      <div className="spot" id="spot" ref={spotRef} aria-hidden="true" />
      <div className="grain" aria-hidden="true" />

      <Navbar
        scrolled={scrolled}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        accent={accent}
        onWashAccent={handleWashAccent}
        onOpenChat={() => setChatOpen(true)}
      />

      <main id="top">
        <Hero
          accent={accent}
          onWashAccent={handleWashAccent}
          onOpenChat={() => setChatOpen(true)}
          motion={motion}
        />

        <div
          className="marq"
          tabIndex={0}
          role="group"
          aria-label="Disciplines and tools: identity, websites, motion, type, packaging, print"
        >
          <div className="mt" id="mt" aria-hidden="true">
            {[...CAPS, ...CAPS].map((c, idx) => (
              <span key={idx}>{c}</span>
            ))}
          </div>
        </div>

        <WorkSection
          onSelectProject={(data) => setDialogItem({ kind: 'project', data })}
          motion={motion}
        />

        <ProcessSection />

        <CompareSection onAsk={handleAsk} />

        <NotesSection />

        <FaqSection onAsk={handleAsk} />

        <TalkAndFooter
          motion={motion}
          onToggleMotion={() => setMotion((m) => !m)}
          onOpenChat={() => setChatOpen(true)}
          onOpenLegal={(key) => setDialogItem({ kind: 'legal', key })}
        />
      </main>

      <DetailDialog
        item={dialogItem}
        onClose={() => setDialogItem(null)}
        onAsk={handleAsk}
      />

      <ChatWidget
        isOpen={chatOpen}
        onOpen={() => setChatOpen(true)}
        onClose={() => setChatOpen(false)}
        activeSection={activeSection}
        pendingAsk={pendingAsk}
        onClearPendingAsk={() => setPendingAsk('')}
      />
    </>
  );
}
