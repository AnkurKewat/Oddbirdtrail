import { useState, useEffect, useRef, useCallback } from 'react';
import { SECTION_ASKS } from '../data/content.js';
import { chatClient } from '../utils/chatClient.js';
import { renderMarkdown } from '../utils/markdown.js';
import { store } from '../utils/storage.js';

const INTRO =
  'Hi, I\u2019m Odd. Ask me about Oddbird or almost anything else: code, writing, facts, ideas.';

export default function ChatWidget({
  isOpen,
  onOpen,
  onClose,
  activeSection,
  pendingAsk,
  onClearPendingAsk,
}) {
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(store.get('ob_chat')) || [];
    } catch (_) {
      return [];
    }
  });
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [typing, setTyping] = useState(false);
  const [streamText, setStreamText] = useState('');
  const [errorText, setErrorText] = useState('');
  const [size, setSize] = useState('normal');
  const [mode, setMode] = useState('demo');
  const [toastMsg, setToastMsg] = useState('');
  const [showJump, setShowJump] = useState(false);

  const msgsRef = useRef(null);
  const inpRef = useRef(null);
  const launchRef = useRef(null);
  const ctrlRef = useRef(null);
  const busyRef = useRef(false);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 1600);
  }, []);

  const isPinned = useCallback(() => {
    const el = msgsRef.current;
    if (!el) return true;
    return el.scrollHeight - el.scrollTop - el.clientHeight < 80;
  }, []);

  const toBottom = useCallback(() => {
    const el = msgsRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
    setShowJump(false);
  }, []);

  const saveHistory = useCallback((next) => {
    store.set('ob_chat', JSON.stringify(next.slice(-40)));
  }, []);

  const sendMessage = useCallback(
    async (rawText) => {
      const text = rawText.trim();
      if (!text || busyRef.current) return;

      const userMsg = { role: 'user', content: text };
      const nextHistory = [...history, userMsg];
      setHistory(nextHistory);
      saveHistory(nextHistory);
      setInput('');
      setErrorText('');
      if (inpRef.current) inpRef.current.style.height = 'auto';

      busyRef.current = true;
      setBusy(true);
      setTyping(true);
      setStreamText('');

      const ctrl = new AbortController();
      ctrlRef.current = ctrl;
      let acc = '';

      requestAnimationFrame(toBottom);

      try {
        await chatClient.sendMessage({
          messages: nextHistory.slice(-20),
          signal: ctrl.signal,
          onToken: (chunk) => {
            setTyping(false);
            acc += chunk;
            setStreamText(acc);
            if (isPinned()) {
              requestAnimationFrame(() => {
                if (msgsRef.current) {
                  msgsRef.current.scrollTop = msgsRef.current.scrollHeight;
                }
              });
            }
          },
        });
        const finalHistory = [...nextHistory, { role: 'assistant', content: acc }];
        setHistory(finalHistory);
        saveHistory(finalHistory);
      } catch (e) {
        setTyping(false);
        if (e.name === 'AbortError') {
          if (acc) {
            const stoppedHistory = [
              ...nextHistory,
              { role: 'assistant', content: acc, stopped: true },
            ];
            setHistory(stoppedHistory);
            saveHistory(stoppedHistory);
          }
        } else {
          setErrorText(e.message || 'Network error. Try again.');
        }
      } finally {
        setStreamText('');
        setTyping(false);
        busyRef.current = false;
        setBusy(false);
        inpRef.current?.focus();
      }
    },
    [history, isPinned, saveHistory, toBottom]
  );

  // Handle focus & scroll when chat opens/closes
  useEffect(() => {
    if (isOpen) {
      const t = setTimeout(() => {
        inpRef.current?.focus();
        toBottom();
      }, 300);
      return () => clearTimeout(t);
    } else {
      launchRef.current?.focus();
    }
  }, [isOpen, toBottom]);

  // Handle external ask triggers ("Ask Odd about this")
  useEffect(() => {
    if (pendingAsk && isOpen) {
      const t = setTimeout(() => {
        sendMessage(pendingAsk);
        onClearPendingAsk();
      }, 350);
      return () => clearTimeout(t);
    }
  }, [pendingAsk, isOpen, sendMessage, onClearPendingAsk]);

  // Keyboard shortcuts: / to open, Escape to close
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      } else if (
        e.key === '/' &&
        !e.metaKey &&
        !e.ctrlKey &&
        !/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')
      ) {
        e.preventDefault();
        onOpen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onOpen, onClose]);

  const handleCopyCode = (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const code = btn.closest('.cb')?.querySelector('code')?.textContent || '';
    const done = () => {
      btn.textContent = 'Copied';
      setTimeout(() => {
        btn.textContent = 'Copy';
      }, 1400);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(code).then(done, done);
    } else {
      const a = document.createElement('textarea');
      a.value = code;
      document.body.appendChild(a);
      a.select();
      try {
        document.execCommand('copy');
      } catch (_) {}
      a.remove();
      done();
    }
  };

  const handleCopyTranscript = () => {
    const t = history
      .map((h) => `${h.role === 'user' ? 'You' : 'Odd'}:\n${h.content}`)
      .join('\n\n');
    const ok = () =>
      showToast(history.length ? 'Transcript copied' : 'Nothing to copy yet');
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(t).then(ok, ok);
    } else {
      const a = document.createElement('textarea');
      a.value = t;
      document.body.appendChild(a);
      a.select();
      try {
        document.execCommand('copy');
      } catch (_) {}
      a.remove();
      ok();
    }
  };

  const handleNewChat = () => {
    if (ctrlRef.current && busyRef.current) ctrlRef.current.abort();
    setHistory([]);
    setErrorText('');
    saveHistory([]);
    inpRef.current?.focus();
  };

  const handleToggleMode = () => {
    const next = mode === 'demo' ? 'api' : 'demo';
    chatClient.mode = next;
    setMode(next);
    showToast(
      next === 'demo' ? 'Demo answers (local only)' : 'Calling POST /api/chat'
    );
  };

  const handleCycleSize = () => {
    const next = { normal: 'split', split: 'full', full: 'normal' };
    setSize((s) => next[s]);
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  };

  const chips = SECTION_ASKS[activeSection] || SECTION_ASKS.top;

  return (
    <div id="chat" className={isOpen ? 'open' : undefined} data-size={size}>
      <button
        ref={launchRef}
        type="button"
        className="launch"
        id="launch"
        aria-label="Open chat with Odd"
        aria-expanded={isOpen}
        onClick={onOpen}
      >
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
          <circle cx="13" cy="13" r="12" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M5 15c3-6 9-8 16-4-5 0-7 2-8 6-1 2-5 3-8-2z"
            fill="currentColor"
          />
        </svg>
        <span className="bdg" id="bdg" hidden={history.length > 0}>
          1
        </span>
      </button>

      <section className="panel" role="dialog" aria-label="Chat with Odd" aria-hidden={!isOpen}>
        <header className="ph">
          <b>Odd</b>
          <button
            type="button"
            className="md"
            id="modeBtn"
            title="Local-only switch: demo answers or POST /api/chat"
            onClick={handleToggleMode}
          >
            {mode === 'demo' ? 'Demo' : 'API'}
          </button>
          <button
            type="button"
            className="t"
            id="newBtn"
            aria-label="New chat"
            title="New chat"
            onClick={handleNewChat}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
          <button
            type="button"
            className="t"
            id="expBtn"
            aria-label="Resize chat"
            title="Resize"
            onClick={handleCycleSize}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6" />
            </svg>
          </button>
          <button
            type="button"
            className="t"
            id="cpBtn"
            aria-label="Copy transcript"
            title="Copy transcript"
            onClick={handleCopyTranscript}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h8" />
            </svg>
          </button>
          <button
            type="button"
            className="t"
            id="clsBtn"
            aria-label="Close chat"
            title="Close (Esc)"
            onClick={onClose}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </header>

        <div className={`toast${toastMsg ? ' show' : ''}`} id="toast" role="status">
          {toastMsg}
        </div>

        <div
          ref={msgsRef}
          className="msgs"
          id="msgs"
          aria-live="polite"
          onScroll={() => setShowJump(!isPinned())}
          onClick={handleCopyCode}
        >
          <div
            className="m bot"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(INTRO) }}
          />
          {history.map((h, i) =>
            h.role === 'user' ? (
              <div key={i} className="m user">
                {h.content}
              </div>
            ) : (
              <div
                key={i}
                className={`m bot${h.stopped ? ' stopped' : ''}`}
                dangerouslySetInnerHTML={{ __html: renderMarkdown(h.content) }}
              />
            )
          )}
          {typing && (
            <div className="m bot ty">
              <i />
              <i />
              <i />
            </div>
          )}
          {streamText && (
            <div
              className="m bot"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(streamText) }}
            />
          )}
          {errorText && (
            <div
              className="m bot err"
              dangerouslySetInnerHTML={{ __html: renderMarkdown(errorText) }}
            />
          )}
        </div>

        <button
          type="button"
          className="jump"
          id="jump"
          hidden={!showJump}
          onClick={toBottom}
        >
          Jump to latest ↓
        </button>

        <div className="chips" id="chips" hidden={history.length > 0}>
          {chips.map((c) => (
            <button key={c} type="button" onClick={() => sendMessage(c)}>
              {c}
            </button>
          ))}
        </div>

        <form
          className="pf"
          id="pf"
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            if (busy) ctrlRef.current?.abort();
            else sendMessage(input);
          }}
        >
          <textarea
            ref={inpRef}
            id="inp"
            rows={1}
            maxLength={4000}
            placeholder="Message Odd. Enter sends, Shift+Enter adds a line."
            aria-label="Message"
            value={input}
            onChange={handleInputChange}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                if (!busy) sendMessage(input);
              }
            }}
          />
          <button
            className="go"
            id="go"
            type="submit"
            aria-label={busy ? 'Stop generating' : 'Send'}
            disabled={!busy && !input.trim()}
          >
            {busy ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <rect x="5" y="5" width="14" height="14" rx="2" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4z" />
              </svg>
            )}
          </button>
        </form>
      </section>
    </div>
  );
}
