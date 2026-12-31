(() => {
  const PROGRAMS = Array.isArray(window.JAVA_PROGRAMS) ? window.JAVA_PROGRAMS : [];
  const DONE_KEY = 'java_guide_reviewed_v1';
  const THEME_KEY = 'java_guide_theme_v1';

  const ASSETS = [
    { label: 'White King', src: './java/java gui/Chess pieces/White King.png' },
    { label: 'White Queen', src: './java/java gui/Chess pieces/White Queen.png' },
    { label: 'White Rook', src: './java/java gui/Chess pieces/White Rook.png' },
    { label: 'White Bishop', src: './java/java gui/Chess pieces/White Bishop.png' },
    { label: 'White Knight', src: './java/java gui/Chess pieces/White Knight.png' },
    { label: 'White Pawn', src: './java/java gui/Chess pieces/White Pawn.png' },
    { label: 'Black King', src: './java/java gui/Chess pieces/Black King.png' },
    { label: 'Black Queen', src: './java/java gui/Chess pieces/Black Queen.png' },
    { label: 'Black Rook', src: './java/java gui/Chess pieces/Black Rook.png' },
    { label: 'Black Bishop', src: './java/java gui/Chess pieces/Black Bishop.png' },
    { label: 'Black Knight', src: './java/java gui/Chess pieces/Black Knight.png' },
    { label: 'Black Pawn', src: './java/java gui/Chess pieces/Black Pawn.png' },
    { label: 'Fruit Icon', src: './java/java gui/Fruit.png' }
  ];

  let selectedId = PROGRAMS[0] ? PROGRAMS[0].id : null;
  let activeCategory = 'All';
  let reviewed = loadReviewed();

  const els = {
    headerStats: document.getElementById('headerStats'),
    reviewedPill: document.getElementById('reviewedPill'),
    themeBtn: document.getElementById('themeBtn'),
    searchBox: document.getElementById('searchBox'),
    categoryChips: document.getElementById('categoryChips'),
    onlyMainChk: document.getElementById('onlyMainChk'),
    programList: document.getElementById('programList'),
    detailBadges: document.getElementById('detailBadges'),
    detailTitle: document.getElementById('detailTitle'),
    detailSummary: document.getElementById('detailSummary'),
    markDoneBtn: document.getElementById('markDoneBtn'),
    copyCodeBtn: document.getElementById('copyCodeBtn'),
    compileCmd: document.getElementById('compileCmd'),
    copyCmdBtn: document.getElementById('copyCmdBtn'),
    assetNotice: document.getElementById('assetNotice'),
    detailPath: document.getElementById('detailPath'),
    detailLines: document.getElementById('detailLines'),
    codeDisplay: document.getElementById('codeDisplay'),
    pieceGrid: document.getElementById('pieceGrid'),
    copyToast: document.getElementById('copyToast')
  };

  function loadReviewed() {
    try {
      const raw = JSON.parse(localStorage.getItem(DONE_KEY) || '[]');
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveReviewed() {
    try { localStorage.setItem(DONE_KEY, JSON.stringify([...reviewed])); } catch (_) {}
  }

  function toast(msg) {
    els.copyToast.textContent = msg;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { els.copyToast.textContent = ''; }, 2400);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    els.themeBtn.textContent = theme === 'dark' ? 'Light' : 'Dark';
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  const categories = ['All', ...new Set(PROGRAMS.map((p) => p.category))];

  function renderChips() {
    els.categoryChips.innerHTML = '';
    categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `chip${activeCategory === cat ? ' active' : ''}`;
      btn.textContent = cat;
      btn.addEventListener('click', () => {
        activeCategory = cat;
        renderChips();
        renderList();
      });
      els.categoryChips.appendChild(btn);
    });
  }

  function filteredPrograms() {
    const q = els.searchBox.value.trim().toLowerCase();
    const onlyMain = els.onlyMainChk.checked;
    return PROGRAMS.filter((p) => {
      if (activeCategory !== 'All' && p.category !== activeCategory) return false;
      if (onlyMain && !p.hasMain) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.path.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q)
      );
    });
  }

  function updateHeader() {
    const mainCount = PROGRAMS.filter((p) => p.hasMain).length;
    els.headerStats.textContent = `${PROGRAMS.length} Java files · ${mainCount} with main() · offline notebook`;
    els.reviewedPill.textContent = `${reviewed.size}/${PROGRAMS.length} reviewed`;
  }

  function renderList() {
    const items = filteredPrograms();
    els.programList.innerHTML = '';
    if (!items.length) {
      const li = document.createElement('li');
      li.style.padding = '12px';
      li.style.color = 'var(--muted)';
      li.style.fontSize = '0.84rem';
      li.textContent = 'No programs match your current filter.';
      els.programList.appendChild(li);
      return;
    }

    items.forEach((p) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `prog-item${p.id === selectedId ? ' active' : ''}`;
      const info = document.createElement('span');
      const title = document.createElement('span');
      title.className = 'prog-title';
      title.textContent = p.name;
      const sub = document.createElement('span');
      sub.className = 'prog-sub';
      sub.textContent = `${p.category} · ${p.lines} lines`;
      info.appendChild(title);
      info.appendChild(sub);
      btn.appendChild(info);
      if (reviewed.has(p.id)) {
        const dot = document.createElement('span');
        dot.className = 'done-dot';
        dot.title = 'Reviewed';
        btn.appendChild(dot);
      }
      btn.addEventListener('click', () => {
        selectedId = p.id;
        renderList();
        renderDetail(p);
      });
      li.appendChild(btn);
      els.programList.appendChild(li);
    });
  }

  function renderDetail(p) {
    if (!p) return;
    els.detailTitle.textContent = p.name;
    els.detailSummary.textContent = p.summary;
    els.detailPath.textContent = p.path;
    els.detailLines.textContent = `${p.lines} lines`;
    els.codeDisplay.textContent = p.code;

    els.detailBadges.innerHTML = '';
    const addBadge = (text, cls = '') => {
      const b = document.createElement('span');
      b.className = `badge ${cls}`.trim();
      b.textContent = text;
      els.detailBadges.appendChild(b);
    };
    addBadge(p.category);
    addBadge(p.hasMain ? 'Has main()' : 'Helper class', p.hasMain ? 'ok' : 'neutral');
    addBadge(`Class: ${p.entryClass}`, 'neutral');

    const dir = p.path.includes('/') ? p.path.slice(0, p.path.lastIndexOf('/')) : '.';
    const cmd = p.hasMain
      ? `javac "${p.path}" && java -cp "${dir}" ${p.entryClass}`
      : `javac "${p.path}"`;
    els.compileCmd.textContent = cmd;

    els.markDoneBtn.textContent = reviewed.has(p.id) ? 'Reviewed' : 'Mark reviewed';

    if (p.category === 'JDBC & Database') {
      els.assetNotice.textContent = 'Note: DbConnection.java was updated to read DB_URL, DB_USER, and DB_PASSWORD from environment variables instead of a hardcoded password literal. Run with MySQL Connector/J on the classpath.';
      els.assetNotice.classList.remove('hidden');
    } else if (p.usesAssets) {
      els.assetNotice.textContent = 'Note: This GUI demo references image files in the repository. Run it from its directory or adjust hardcoded Windows paths if any.';
      els.assetNotice.classList.remove('hidden');
    } else if (p.name === 'JFrame.java') {
      els.assetNotice.textContent = 'Heads-up: Naming a file JFrame.java can shadow javax.swing.JFrame during compilation inside the same folder. Compile individually.';
      els.assetNotice.classList.remove('hidden');
    } else {
      els.assetNotice.classList.add('hidden');
    }
  }

  function renderAssets() {
    els.pieceGrid.innerHTML = ASSETS.map((a) => `
      <div class="piece-card">
        <img src="${encodeURI(a.src)}" alt="${a.label}" loading="lazy" />
        <span>${a.label}</span>
      </div>
    `).join('');
  }

  els.searchBox.addEventListener('input', renderList);
  els.onlyMainChk.addEventListener('change', renderList);
  els.themeBtn.addEventListener('click', () => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });

  els.markDoneBtn.addEventListener('click', () => {
    if (!selectedId) return;
    if (reviewed.has(selectedId)) reviewed.delete(selectedId);
    else reviewed.add(selectedId);
    saveReviewed();
    updateHeader();
    renderList();
    renderDetail(PROGRAMS.find((p) => p.id === selectedId));
  });

  els.copyCodeBtn.addEventListener('click', () => {
    const p = PROGRAMS.find((x) => x.id === selectedId);
    if (!p) return;
    navigator.clipboard?.writeText(p.code).then(
      () => toast(`Copied ${p.name}`),
      () => toast('Clipboard unavailable')
    );
  });

  els.copyCmdBtn.addEventListener('click', () => {
    navigator.clipboard?.writeText(els.compileCmd.textContent).then(
      () => toast('Compile command copied'),
      () => toast('Clipboard unavailable')
    );
  });

  const savedTheme = (() => {
    try { return localStorage.getItem(THEME_KEY); } catch (_) { return null; }
  })();
  if (savedTheme === 'dark' || savedTheme === 'light') setTheme(savedTheme);
  else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) setTheme('dark');

  updateHeader();
  renderChips();
  renderList();
  renderAssets();
  if (PROGRAMS[0]) renderDetail(PROGRAMS[0]);
})();
