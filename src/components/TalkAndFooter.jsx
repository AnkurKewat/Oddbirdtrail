import { useState, useRef } from 'react';

export default function TalkAndFooter({
  motion,
  onToggleMotion,
  onOpenChat,
  onOpenLegal,
}) {
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState({ text: '', kind: '' });
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = email.trim();
    if (!v) {
      setMsg({ text: 'Enter your email address.', kind: 'err' });
      inputRef.current?.focus();
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      setMsg({
        text: 'That email looks incomplete. Try name@example.com.',
        kind: 'err',
      });
      inputRef.current?.focus();
      return;
    }
    setMsg({
      text: 'You are on the list. This is a demo, so nothing was sent.',
      kind: 'ok',
    });
    setEmail('');
  };

  return (
    <>
      <section id="talk">
        <div className="wrap">
          <div className="band rv">
            <div>
              <h2>Not sure where to start?</h2>
              <div className="cta">
                <button
                  type="button"
                  className="btn pri"
                  data-mag
                  onClick={onOpenChat}
                >
                  Open the assistant
                </button>
                <a
                  className="btn ln"
                  href="mailto:hello@oddbird.example"
                  data-mag
                >
                  hello@oddbird.example
                </a>
              </div>
            </div>

            <form className="nl" id="nl" noValidate onSubmit={handleSubmit}>
              <label htmlFor="nlm">
                Field notes, once a month. No tracking, no filler.
              </label>
              <div className="row">
                <input
                  ref={inputRef}
                  id="nlm"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  aria-describedby="nlmsg"
                  aria-invalid={msg.kind === 'err' ? 'true' : undefined}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="btn pri" type="submit">
                  Subscribe
                </button>
              </div>
              <p
                className={`msg${msg.kind ? ` ${msg.kind}` : ''}`}
                id="nlmsg"
                role="status"
              >
                {msg.text}
              </p>
            </form>
          </div>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <div className="fgrid">
            <div>
              <a className="brand" href="#top">
                Oddbird
              </a>
              <p>
                An independent studio for identity, web and motion. Three
                people, working remotely.
              </p>
            </div>
            <div>
              <h4>Studio</h4>
              <a href="#work">Work</a>
              <a href="#how">Process</a>
              <a href="#compare">Ways to work</a>
            </div>
            <div>
              <h4>Read</h4>
              <a href="#notes">Stories</a>
              <a href="#notes">Field notes</a>
              <a href="#faq">Questions</a>
            </div>
            <div>
              <h4>Contact</h4>
              <a href="mailto:hello@oddbird.example">hello@oddbird.example</a>
              <a href="#talk">Book a call</a>
              <button type="button" onClick={onOpenChat}>
                Ask the assistant
              </button>
            </div>
            <div>
              <h4>Legal</h4>
              <button type="button" onClick={() => onOpenLegal('privacy')}>
                Privacy
              </button>
              <button type="button" onClick={() => onOpenLegal('terms')}>
                Terms
              </button>
              <button type="button" onClick={() => onOpenLegal('a11y')}>
                Accessibility
              </button>
            </div>
          </div>

          <div className="fbar">
            <span>
              © 2026 Oddbird. Press <kbd>/</kbd> to chat.
            </span>
            <button
              type="button"
              className="sw-m"
              id="motionBtn"
              aria-pressed={!motion}
              onClick={onToggleMotion}
            >
              <i />
              Reduce motion
            </button>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
