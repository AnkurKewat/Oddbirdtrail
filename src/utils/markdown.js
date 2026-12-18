const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[c]));

function inl(s) {
  const t = [];
  s = s.replace(/`([^`\n]+)`/g, (_, c) => {
    t.push('<code>' + c + '</code>');
    return '\u0001' + (t.length - 1) + '\u0001';
  });
  s = s
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(
      /\[([^\]\n]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );
  return s.replace(/\u0001(\d+)\u0001/g, (_, i) => t[i]);
}

function hl(c) {
  const re =
    /(\/\/.*|\/\*[\s\S]*?\*\/|^\s*#.*$)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`)|\b(const|let|var|function|return|if|else|for|while|class|new|import|from|export|async|await|def|in|of|true|false|null|None|True|False|print|SELECT|FROM|WHERE)\b|\b(\d+\.?\d*)\b/gm;
  let o = '';
  let i = 0;
  let m;
  while ((m = re.exec(c))) {
    o += esc(c.slice(i, m.index));
    o +=
      '<span class="t-' +
      (m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'n') +
      '">' +
      esc(m[0]) +
      '</span>';
    i = re.lastIndex;
  }
  return o + esc(c.slice(i));
}

export function renderMarkdown(src) {
  const bl = [];
  src = src.replace(/```([\w+#-]*)[^\n]*\n([\s\S]*?)(```|$)/g, (_, l, c) => {
    bl.push({ l: l || 'code', c: c.replace(/\n$/, '') });
    return '\n\u0000' + (bl.length - 1) + '\u0000\n';
  });
  const L = esc(src).split('\n');
  let o = '';
  let list = null;
  let p = [];
  let m;

  const fp = () => {
    if (p.length) {
      o += '<p>' + inl(p.join('<br>')) + '</p>';
      p = [];
    }
  };
  const fl = () => {
    if (list) {
      o += '</' + list + '>';
      list = null;
    }
  };
  const cells = (r) =>
    r
      .trim()
      .replace(/^\||\|$/g, '')
      .split('|')
      .map((x) => inl(x.trim()));

  for (let i = 0; i < L.length; i++) {
    const ln = L[i].replace(/\s+$/, '');
    if ((m = ln.match(/^\u0000(\d+)\u0000$/))) {
      fp();
      fl();
      const b = bl[m[1]];
      o +=
        '<div class="cb"><div class="bar"><span>' +
        esc(b.l) +
        '</span><button type="button" data-copy>Copy</button></div><pre><code>' +
        hl(b.c) +
        '</code></pre></div>';
    } else if (/^\|.*\|$/.test(ln) && /^\|?\s*:?-{2,}/.test(L[i + 1] || '')) {
      fp();
      fl();
      const h = cells(ln);
      i += 2;
      let rows = '';
      for (; i < L.length && /^\|.*\|\s*$/.test(L[i]); i++) {
        rows +=
          '<tr>' +
          cells(L[i])
            .map((c) => '<td>' + c + '</td>')
            .join('') +
          '</tr>';
      }
      i--;
      o +=
        '<div class="tbl"><table><thead><tr>' +
        h.map((c) => '<th>' + c + '</th>').join('') +
        '</tr></thead><tbody>' +
        rows +
        '</tbody></table></div>';
    } else if (/^&gt;/.test(ln)) {
      fp();
      fl();
      const q = [];
      for (; i < L.length && /^&gt;/.test(L[i]); i++) {
        q.push(L[i].replace(/^&gt;\s?/, ''));
      }
      i--;
      const c = q[0].match(/^\[!(NOTE|TIP|WARN)\]$/);
      if (c) {
        o +=
          '<div class="co"><b>' +
          ({ NOTE: 'Note', TIP: 'Tip', WARN: 'Watch out' }[c[1]]) +
          '</b>' +
          inl(q.slice(1).join('<br>')) +
          '</div>';
      } else {
        o += '<div class="co">' + inl(q.join('<br>')) + '</div>';
      }
    } else if ((m = ln.match(/^#{1,3}\s+(.*)$/))) {
      fp();
      fl();
      o += '<h4>' + inl(m[1]) + '</h4>';
    } else if ((m = ln.match(/^\s*[-*]\s+(.*)$/))) {
      fp();
      if (list !== 'ul') {
        fl();
        o += '<ul>';
        list = 'ul';
      }
      o += '<li>' + inl(m[1]) + '</li>';
    } else if ((m = ln.match(/^\s*\d+[.)]\s+(.*)$/))) {
      fp();
      if (list !== 'ol') {
        fl();
        o += '<ol>';
        list = 'ol';
      }
      o += '<li>' + inl(m[1]) + '</li>';
    } else if (!ln.trim()) {
      fp();
      fl();
    } else {
      fl();
      p.push(ln);
    }
  }
  fp();
  fl();
  return o;
}
