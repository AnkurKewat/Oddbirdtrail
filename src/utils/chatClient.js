const F = '```';

const sleep = (ms, signal) =>
  new Promise((res, rej) => {
    const t = setTimeout(res, ms);
    if (signal) {
      signal.addEventListener(
        'abort',
        () => {
          clearTimeout(t);
          rej(new DOMException('Aborted', 'AbortError'));
        },
        { once: true }
      );
    }
  });

const DEMO = [
  {
    re: /sprint|studio|retainer|ways? to work|cost|how much|pricing/i,
    a: `There are three ways to work with Oddbird:\n\n| | Sprint | Studio | Retainer |\n|---|---|---|---|\n| Timeline | 2 weeks | 8 to 12 weeks | Month to month |\n| Best for | One focused problem | Identity plus website | Ongoing design and motion |\n| From | $6,000 | $24,000 | $4,000 / month |\n\n> [!NOTE]\n> These are sample figures. Final quotes depend on scope.`,
  },
  {
    re: /how long|phase|process|listen|sketch|hand ?over|step by step|first call/i,
    a: `A project runs in four phases:\n\n1. **Listen** (week 1): a two-hour call and a homework sheet.\n2. **Sketch** (weeks 2 to 3): three rough directions on paper, with our pick.\n3. **Build** (weeks 4 to 8): design and code move together.\n4. **Hand over** (week 9 on): source files, a short guide and a check-in six weeks later.\n\n> [!TIP]\n> Before the first call, collect five things customers have said about you in their own words.`,
  },
  {
    re: /who owns|own the|template|not about oddbird|chat saved|accessib|payment/i,
    a: `Short answers:\n\n- **Files:** you own everything in full once the final payment is made.\n- **Templates:** none. Sites are written by hand in HTML, CSS and JavaScript.\n- **Accessibility:** we test against WCAG 2.2 AA.\n- **This assistant:** it is built to answer general questions too, and in this demo it uses sample replies. Your chat is saved only in your own browser.`,
  },
  {
    re: /hash ?map|dictionary/i,
    a: `A **hash map** stores key-value pairs and finds a value by turning the key into a number.\n\n1. A hash function converts the key into an index.\n2. The value is stored in the bucket at that index.\n3. Two keys can land in the same bucket (a *collision*), so each bucket keeps a small list or probes for a free slot.\n\n${F}js\nconst ages = new Map();\nages.set('ada', 36);        // hash('ada') -> bucket\nconsole.log(ages.get('ada')); // 36\n${F}\n\n| Operation | Average | Worst case |\n|---|---|---|\n| Lookup | O(1) | O(n) |\n| Insert | O(1) | O(n) |\n| Delete | O(1) | O(n) |\n\n> [!NOTE]\n> The worst case happens when many keys collide. Good hash functions and resizing keep it rare.`,
  },
  {
    re: /email|follow.?up/i,
    a: `Here is a short draft you can adapt:\n\n> **Subject:** Following up on our conversation\n\nHi [Name],\n\nThanks again for your time on [day]. I wanted to follow up on [topic] and see whether you had a chance to think it over. If it helps, I can send a one-page summary.\n\nBest,\n[Your name]\n\n> [!TIP]\n> Mention one specific detail from your last conversation. It makes the email easy to place and easy to answer.`,
  },
  {
    re: /name|brainstorm|ideas/i,
    a: `Some directions for a coffee cart name:\n\n- **Place-based:** *Corner Cup*, *Platform Nine*, *Pier Pressure*\n- **Playful:** *Small Hours*, *Bean There*, *Grounds for Concern*\n- **Plain and warm:** *Mina's*, *The Morning Cart*\n\n> [!TIP]\n> Say each name out loud as if answering a phone. If it feels awkward, drop it.\n\nTell me the neighbourhood and the mood, and I can narrow these down.`,
  },
  {
    re: /launch|checklist|website/i,
    a: `A short pre-launch check:\n\n| Area | Check |\n|---|---|\n| Content | Proofread, no placeholder text, working links |\n| Mobile | Test at 375px on a real phone |\n| Speed | Compress images, test on a slow connection |\n| SEO | Page titles, descriptions, sitemap |\n| Forms | Send a real test submission |\n| Safety | HTTPS, backups, analytics consent |\n\n> [!WARN]\n> Test the contact form end to end. It is the most common thing that silently breaks.`,
  },
];

export const chatClient = {
  mode: 'demo',
  endpoint: '/api/chat',

  sendMessage(opts) {
    return this.mode === 'demo' ? this._demo(opts) : this._api(opts);
  },

  async _demo({ messages, signal, onToken }) {
    const q = messages[messages.length - 1].content;
    const hit = DEMO.find((d) => d.re.test(q));
    const text = hit
      ? hit.a
      : `**Demo mode.** I only have a few canned answers until a model is connected. You asked: *${q.replace(/[*_`]/g, '').slice(0, 160)}*\n\nOnce \`/api/chat\` is live, this widget streams real replies. Try a starter chip to see tables, callouts and code.`;
    await sleep(650, signal);
    let out = '';
    for (const part of text.match(/\S+\s*|\s+/g) || []) {
      if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
      out += part;
      onToken(part);
      await sleep(18, signal);
    }
    return out;
  },

  async _api({ messages, signal, onToken }) {
    const r = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, stream: true }),
      signal,
    });
    const ct = r.headers.get('content-type') || '';
    if (!r.ok) {
      let err = `Request failed (${r.status}).`;
      try {
        err = (await r.json()).error || err;
      } catch (_) {}
      throw new Error(err);
    }
    if (ct.includes('json')) {
      const j = await r.json();
      onToken(j.reply);
      return j.reply;
    }
    const rd = r.body.getReader();
    const dec = new TextDecoder();
    let out = '';
    let buf = '';
    for (;;) {
      const { done, value } = await rd.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      if (ct.includes('event-stream')) {
        const ls = buf.split('\n');
        buf = ls.pop();
        for (const l of ls) {
          if (!l.startsWith('data:')) continue;
          const d = l.slice(5).trim();
          if (d === '[DONE]') continue;
          let t = d;
          try {
            t = JSON.parse(d).token || '';
          } catch (_) {}
          out += t;
          onToken(t);
        }
      } else {
        out += buf;
        onToken(buf);
        buf = '';
      }
    }
    return out;
  },
};
