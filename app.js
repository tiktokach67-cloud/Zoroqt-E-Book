/* ==========================================================================
   Zoroqt E-Book — Bilingual (EN / ខ្មែរ) Software Engineering & History Reader
   Zero-dependency vanilla JS with localStorage & offline PWA support
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'zoroqt_ebook_state_v1';

  const DEFAULT_STATE = {
    lang: 'en',
    siteTheme: 'light',
    styleMood: 'scholar',
    readerPrefs: {
      theme: 'light',
      fontSize: 19,
      fontFamily: 'serif',
      lineHeight: 1.75,
      width: 'standard',
      bookStyle: 'book'
    },
    progress: {},
    bookmarks: [],
    notes: {},
    customBooks: []
  };

  const COVER_GRADIENTS = [
    'linear-gradient(145deg, #1E3A8A 0%, #2563EB 55%, #38BDF8 100%)',
    'linear-gradient(145deg, #065F46 0%, #059669 55%, #34D399 100%)',
    'linear-gradient(145deg, #7C2D12 0%, #C2410C 55%, #FB923C 100%)',
    'linear-gradient(145deg, #581C87 0%, #7E22CE 55%, #A855F7 100%)',
    'linear-gradient(145deg, #831843 0%, #BE185D 55%, #F472B6 100%)',
    'linear-gradient(145deg, #0F766E 0%, #0D9488 55%, #2DD4BF 100%)'
  ];

  let state = loadState();
  let activeShelf = 'all';
  let activeSubject = 'All';
  let searchQuery = '';
  let currentBookId = null;
  let currentChapterIdx = 0;
  let toastTimer = null;
  let scrollSaveTimer = null;
  let noteSaveTimer = null;

  const el = {
    html: document.documentElement,
    libraryView: document.getElementById('library-view'),
    readerView: document.getElementById('reader-view'),
    brandHome: document.getElementById('brand-home'),
    searchInput: document.getElementById('search-input'),
    btnAddBook: document.getElementById('btn-add-book'),
    btnSiteTheme: document.getElementById('btn-site-theme'),
    siteHeader: document.querySelector('.site-header'),
    moodBtns: document.querySelectorAll('.mood-dot'),
    langBtns: document.querySelectorAll('.lang-btn'),
    heroSection: document.getElementById('hero-section'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    countProgress: document.getElementById('count-progress'),
    countBookmarks: document.getElementById('count-bookmarks'),
    subjectPills: document.getElementById('subject-pills'),
    catalogHeading: document.getElementById('catalog-heading'),
    resultsCount: document.getElementById('results-count'),
    bookGrid: document.getElementById('book-grid'),
    emptyState: document.getElementById('empty-state'),
    emptyTitle: document.getElementById('empty-title'),
    emptyDesc: document.getElementById('empty-desc'),
    btnResetFilters: document.getElementById('btn-reset-filters'),

    // Reader DOM
    readerProgressFill: document.getElementById('reader-progress-fill'),
    btnBackLibrary: document.getElementById('btn-back-library'),
    btnToggleToc: document.getElementById('btn-toggle-toc'),
    btnCloseToc: document.getElementById('btn-close-toc'),
    btnToggleNotes: document.getElementById('btn-toggle-notes'),
    btnCloseNotes: document.getElementById('btn-close-notes'),
    btnReaderBookmark: document.getElementById('btn-reader-bookmark'),
    btnAppearance: document.getElementById('btn-appearance'),
    appearancePopover: document.getElementById('appearance-popover'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    tocSidebar: document.getElementById('toc-sidebar'),
    notesSidebar: document.getElementById('notes-sidebar'),
    readerBookTitle: document.getElementById('reader-book-title'),
    readerChapterLabel: document.getElementById('reader-chapter-label'),
    readerPercentPill: document.getElementById('reader-percent-pill'),
    tocSubject: document.getElementById('toc-subject'),
    tocBookTitle: document.getElementById('toc-book-title'),
    tocCompletedText: document.getElementById('toc-completed-text'),
    tocPercentText: document.getElementById('toc-percent-text'),
    tocProgressFill: document.getElementById('toc-progress-fill'),
    tocList: document.getElementById('toc-list'),
    readerScrollArea: document.getElementById('reader-scroll-area'),
    readerArticle: document.getElementById('reader-article'),
    runningBookTitle: document.getElementById('running-book-title'),
    runningChapterNum: document.getElementById('running-chapter-num'),
    btnScrollTop: document.getElementById('btn-scroll-top'),
    articleChapterNum: document.getElementById('article-chapter-num'),
    articleReadTime: document.getElementById('article-read-time'),
    articleChapterTitle: document.getElementById('article-chapter-title'),
    articleChapterSummary: document.getElementById('article-chapter-summary'),
    bilingualBanner: document.getElementById('bilingual-banner'),
    articleBody: document.getElementById('article-body'),
    chapterQuiz: document.getElementById('chapter-quiz'),
    chkChapterComplete: document.getElementById('chk-chapter-complete'),
    btnPrevChapter: document.getElementById('btn-prev-chapter'),
    btnNextChapter: document.getElementById('btn-next-chapter'),
    prevChapterName: document.getElementById('prev-chapter-name'),
    nextChapterName: document.getElementById('next-chapter-name'),
    notesChapterHeading: document.getElementById('notes-chapter-heading'),
    chapterNotesTextarea: document.getElementById('chapter-notes-textarea'),
    notesStatus: document.getElementById('notes-status'),
    btnClearNote: document.getElementById('btn-clear-note'),

    // Appearance Controls
    themeSwatches: document.querySelectorAll('.theme-swatch'),
    fontSizeVal: document.getElementById('font-size-val'),
    fontSizeSlider: document.getElementById('font-size-slider'),
    btnFontDec: document.getElementById('btn-font-dec'),
    btnFontInc: document.getElementById('btn-font-inc'),
    fontFamilyBtns: document.querySelectorAll('#font-family-control .seg-btn'),
    lineHeightVal: document.getElementById('line-height-val'),
    lineHeightBtns: document.querySelectorAll('#line-height-control .seg-btn'),
    bookStyleBtns: document.querySelectorAll('#book-style-control .seg-btn'),
    pageWidthBtns: document.querySelectorAll('#page-width-control .seg-btn'),

    // Add Book Modal
    addBookModal: document.getElementById('add-book-modal'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    btnCancelModal: document.getElementById('btn-cancel-modal'),
    addBookForm: document.getElementById('add-book-form'),
    inputBookTitle: document.getElementById('input-book-title'),
    inputBookAuthor: document.getElementById('input-book-author'),
    inputBookSubject: document.getElementById('input-book-subject'),
    inputBookFile: document.getElementById('input-book-file'),
    inputBookContent: document.getElementById('input-book-content'),

    toast: document.getElementById('toast')
  };

  /* ========================================================================
     I18N HELPERS (ENGLISH & KHMER)
     ======================================================================== */

  function dict() {
    const all = window.I18N || {};
    return all[state.lang] || all.en || {};
  }

  function t(key, ...args) {
    const d = dict();
    const val = d[key];
    if (typeof val === 'function') return val(...args);
    if (typeof val === 'string') return val;
    const fallback = window.I18N && window.I18N.en && window.I18N.en[key];
    if (typeof fallback === 'function') return fallback(...args);
    return fallback || key;
  }

  function localizeSubject(subject) {
    if (subject === 'All') return t('subjAll');
    if (subject === 'Software Engineering') return t('subjSE');
    if (subject === 'History') return t('subjHistory');
    return subject;
  }

  function getLocalizedBook(book) {
    if (!book || state.lang !== 'km') return book;
    const km = window.KHMER_BOOKS && window.KHMER_BOOKS[book.id];
    if (!km) return book;

    const chapters = book.chapters.map((chap, idx) => {
      const kmChap = km.chapters && km.chapters[idx];
      if (kmChap) {
        return {
          ...chap,
          title: kmChap.title || chap.title,
          readTime: kmChap.readTime || chap.readTime,
          summary: kmChap.summary || chap.summary,
          content: kmChap.content || chap.content,
          quiz: kmChap.quiz || chap.quiz,
          hasFullKhmerBody: true
        };
      }
      return {
        ...chap,
        title: (km.chapterTitles && km.chapterTitles[idx]) || chap.title,
        hasFullKhmerBody: false
      };
    });

    return {
      ...book,
      title: km.title || book.title,
      author: km.author || book.author,
      level: km.level || book.level,
      synopsis: km.synopsis || book.synopsis,
      chapters
    };
  }

  function applyLanguage() {
    el.html.setAttribute('lang', state.lang);
    document.title = t('pageTitle');

    el.langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === state.lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.dataset.i18n;
      const value = t(key);
      if (typeof value === 'string') node.textContent = value;
    });

    el.searchInput.placeholder = t('searchPlaceholder');
    el.chapterNotesTextarea.placeholder = t('notesPlaceholder');

    renderLibrary();
    if (currentBookId && el.readerView.classList.contains('active')) {
      renderCurrentChapter(getCurrentScrollRatio());
    }
  }

  /* ========================================================================
     PERSISTENCE & DATA HELPERS
     ======================================================================== */

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredCloneSafe(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const validMoods = ['scholar', 'angkor', 'cyber', 'emerald'];
      return {
        lang: parsed.lang === 'km' ? 'km' : 'en',
        siteTheme: parsed.siteTheme === 'dark' ? 'dark' : 'light',
        styleMood: validMoods.includes(parsed.styleMood) ? parsed.styleMood : 'scholar',
        readerPrefs: {
          ...DEFAULT_STATE.readerPrefs,
          ...(parsed.readerPrefs || {})
        },
        progress: parsed.progress && typeof parsed.progress === 'object' ? parsed.progress : {},
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
        customBooks: Array.isArray(parsed.customBooks) ? parsed.customBooks : []
      };
    } catch {
      return structuredCloneSafe(DEFAULT_STATE);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Storage quota full.');
    }
  }

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getAllBooks() {
    return [...(window.DEFAULT_BOOKS || []), ...state.customBooks];
  }

  function getBookById(bookId) {
    return getAllBooks().find((b) => b.id === bookId) || null;
  }

  function getBookProgress(book) {
    const record = state.progress[book.id];
    const totalChapters = book.chapters.length || 1;
    if (!record) {
      return {
        started: false,
        chapterIndex: 0,
        scrollRatio: 0,
        completedChapters: [],
        percent: 0,
        lastReadAt: 0
      };
    }
    const completed = Array.isArray(record.completedChapters)
      ? record.completedChapters.filter((i) => i >= 0 && i < totalChapters)
      : [];
    const currentIdx = Math.min(Math.max(0, record.chapterIndex || 0), totalChapters - 1);
    const scrollRatio = Math.min(Math.max(0, record.scrollRatio || 0), 1);

    let units = completed.length;
    if (!completed.includes(currentIdx)) {
      units += scrollRatio * 0.85;
    }
    const percent = Math.min(100, Math.round((units / totalChapters) * 100));

    return {
      started: true,
      chapterIndex: currentIdx,
      scrollRatio,
      completedChapters: completed,
      percent,
      lastReadAt: record.lastReadAt || 0
    };
  }

  function isBookmarked(bookId) {
    return state.bookmarks.includes(bookId);
  }

  function toggleBookmark(bookId) {
    if (isBookmarked(bookId)) {
      state.bookmarks = state.bookmarks.filter((id) => id !== bookId);
      showToast(t('toastRemovedBook'));
    } else {
      state.bookmarks.push(bookId);
      showToast(t('toastSavedBook'));
    }
    saveState();
    updateReaderBookmarkBtn();
    renderLibrary();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.add('hidden');
    }, 2400);
  }

  /* ========================================================================
     SITE & READER APPEARANCE
     ======================================================================== */

  function applySiteTheme() {
    el.html.setAttribute('data-site-theme', state.siteTheme);
    el.html.setAttribute('data-style-mood', state.styleMood || 'scholar');
    el.moodBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mood === (state.styleMood || 'scholar'));
    });
  }

  function extractHexFromGradient(gradientStr) {
    const match = String(gradientStr || '').match(/#[0-9a-fA-F]{6}/);
    return match ? match[0] : null;
  }

  function bind3DCoverTilt(container) {
    if (!container) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

    container.querySelectorAll('.book-cover, .hero-cover-preview').forEach((cover) => {
      cover.addEventListener('mousemove', (e) => {
        const rect = cover.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rx = ((0.5 - y) * 14).toFixed(2);
        const ry = ((x - 0.5) * 16).toFixed(2);
        cover.style.setProperty('--rx', `${rx}deg`);
        cover.style.setProperty('--ry', `${ry}deg`);
        cover.style.setProperty('--mx', `${Math.round(x * 100)}%`);
        cover.style.setProperty('--my', `${Math.round(y * 100)}%`);
      });
      cover.addEventListener('mouseleave', () => {
        cover.style.setProperty('--rx', '0deg');
        cover.style.setProperty('--ry', '0deg');
      });
    });
  }

  function applyReaderPrefs() {
    const p = state.readerPrefs;
    const bStyle = ['book', 'clean', 'spread'].includes(p.bookStyle) ? p.bookStyle : 'book';
    el.readerView.setAttribute('data-reader-theme', p.theme);
    el.readerView.setAttribute('data-reader-font', p.fontFamily);
    el.readerView.setAttribute('data-reader-width', p.width);
    el.readerView.setAttribute('data-book-style', bStyle);
    el.readerView.style.setProperty('--r-font-size', `${p.fontSize}px`);
    el.readerView.style.setProperty('--r-line-height', String(p.lineHeight));

    el.fontSizeVal.textContent = `${p.fontSize}px`;
    el.fontSizeSlider.value = String(p.fontSize);
    el.lineHeightVal.textContent = String(p.lineHeight);

    el.themeSwatches.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === p.theme);
    });
    el.fontFamilyBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.font === p.fontFamily);
    });
    el.lineHeightBtns.forEach((btn) => {
      btn.classList.toggle('active', parseFloat(btn.dataset.lh) === p.lineHeight);
    });
    el.bookStyleBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.bstyle === bStyle);
    });
    el.pageWidthBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.width === p.width);
    });
  }

  function getBookEmblemSvg(bookId, subject) {
    const emblems = {
      'hist-khmer-empire':
        '<path d="M12 3l1.8 4.2h2.4L14.8 11h3.2l1.5 3.5H21v4.5H3v-4.5h1.5L6 11h3.2L7.8 7.2h2.4L12 3zm-6.5 8l1.2-3 1.2 3m10.6 0l-1.2-3-1.2 3M5 19h14v2H5z"/>',
      'hist-khmer-stories':
        '<path d="M12 4c2.4 3.2 3 6.2 0 10-3-3.8-2.4-6.8 0-10zm0 10c4-1 7 1.2 8 4.5-3.2 1.2-6 .2-8-1.8-2 2-4.8 3-8 1.8 1-3.3 4-5.5 8-4.5zm-4.5-6C5 9 3.6 11.5 4 14.5c2.2-.2 4-1.2 5-2.8m7.5-3.7C19 9 20.4 11.5 20 14.5c-2.2-.2-4-1.2-5-2.8"/>',
      'se-clean-architecture':
        '<polygon points="12 2 20 7 20 17 12 22 4 17 4 7"/><polygon points="12 7 16.5 9.8 16.5 14.2 12 17 7.5 14.2 7.5 9.8"/>',
      'se-algorithms':
        '<circle cx="12" cy="5" r="2.2"/><circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="12" r="2.2"/><circle cx="4" cy="19" r="2"/><circle cx="9.5" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M10.4 6.6 7.4 10.4m6.2-3.8 3 3.8M5.2 14l-.8 3m2.4-3 1.8 3m9.4-3v3"/>',
      'se-system-design':
        '<rect x="3" y="4" width="18" height="4.5" rx="1.5"/><rect x="3" y="10" width="18" height="4.5" rx="1.5"/><rect x="3" y="16" width="18" height="4.5" rx="1.5"/><circle cx="7" cy="6.2" r=".8"/><circle cx="7" cy="12.2" r=".8"/><circle cx="7" cy="18.2" r=".8"/>',
      'se-devops-testing':
        '<circle cx="6" cy="6" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="6" cy="18" r="2.2"/><path d="M6 8.2v7.6M18 8.2c0 4-3 4.8-12 4.8"/>',
      'se-web-apis':
        '<polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><line x1="14" y1="5" x2="10" y2="19"/>',
      'hist-ancient':
        '<path d="M4 20h16M5 17h14M6 7h12M4 5l8-2 8 2M7 7v10M12 7v10M17 7v10"/>',
      'hist-rome-silkroad':
        '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/>',
      'hist-medieval-renaissance':
        '<circle cx="12" cy="12" r="9"/><polygon points="12 5 14.5 12 12 19 9.5 12"/>',
      'hist-modern':
        '<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3m-2.9-7.1-2.1 2.1M7 17l-2.1 2.1m0-14.2L7 7m10 10 2.1 2.1"/>',
      'hist-computing':
        '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>'
    };

    const inner =
      emblems[bookId] ||
      (subject === 'History'
        ? '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>'
        : '<polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/>');

    return `<svg class="cover-emblem" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  /* ========================================================================
     LIBRARY RENDERING
     ======================================================================== */

  function renderLibrary() {
    const books = getAllBooks();
    renderCounts(books);
    renderHero(books);
    renderSubjectPills(books);
    renderBookGrid(books);
  }

  function renderCounts(books) {
    const startedCount = books.filter((b) => getBookProgress(b).started).length;
    const savedCount = books.filter((b) => isBookmarked(b.id)).length;
    el.countProgress.textContent = String(startedCount);
    el.countBookmarks.textContent = String(savedCount);
  }

  function renderHero(books) {
    const startedBooks = books
      .map((book) => ({ book, prog: getBookProgress(book) }))
      .filter((item) => item.prog.started)
      .sort((a, b) => b.prog.lastReadAt - a.prog.lastReadAt);

    const totalChaptersDone = books.reduce(
      (sum, b) => sum + getBookProgress(b).completedChapters.length,
      0
    );
    const savedCount = books.filter((b) => isBookmarked(b.id)).length;

    // Featured default: Khmer Empire when browsing in Khmer, or first SE book in English
    const defaultSpotlight =
      state.lang === 'km'
        ? books.find((b) => b.id === 'hist-khmer-empire') || books[0]
        : books[0];

    const spotlight =
      startedBooks.length > 0
        ? startedBooks[0]
        : { book: defaultSpotlight, prog: getBookProgress(defaultSpotlight) };

    if (!spotlight || !spotlight.book) {
      el.heroSection.innerHTML = '';
      return;
    }

    const rawBook = spotlight.book;
    const book = getLocalizedBook(rawBook);
    const prog = spotlight.prog;
    const currentChap = book.chapters[prog.chapterIndex] || book.chapters[0];
    const isResuming = startedBooks.length > 0;

    const heroAccentHex = extractHexFromGradient(book.coverGradient);
    const heroGlowStyle = heroAccentHex ? `style="--hero-glow: ${heroAccentHex}33;"` : '';

    el.heroSection.innerHTML = `
      <div class="hero-card" ${heroGlowStyle}>
        <div class="hero-content">
          <div class="hero-eyebrow">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            ${escapeHtml(isResuming ? t('heroContinue') : t('heroFeatured'))}
          </div>
          <h1 class="hero-title">${escapeHtml(book.title)}</h1>
          <p class="hero-desc">
            ${
              isResuming
                ? `${escapeHtml(t('chapterNum', prog.chapterIndex + 1))}: <strong>${escapeHtml(currentChap.title)}</strong> — ${escapeHtml(currentChap.summary || book.synopsis)}`
                : escapeHtml(book.synopsis)
            }
          </p>
          ${
            isResuming
              ? `
            <div class="hero-progress-wrap">
              <div class="hero-progress-meta">
                <span>${escapeHtml(t('chaptersCompletedOf', prog.completedChapters.length, book.chapters.length))}</span>
                <strong>${prog.percent}%</strong>
              </div>
              <div class="mini-progress-bar">
                <div class="mini-progress-fill" style="width: ${prog.percent}%"></div>
              </div>
            </div>
          `
              : ''
          }
          <div class="hero-actions">
            <button type="button" class="btn btn-primary" data-open-book="${escapeHtml(book.id)}">
              ${escapeHtml(isResuming ? t('resumeChapter', prog.chapterIndex + 1) : t('startReading'))}
            </button>
            <button type="button" class="btn btn-secondary" id="hero-btn-upload">
              ${escapeHtml(t('uploadNotes'))}
            </button>
          </div>
        </div>

        <div class="hero-stats">
          <div class="hero-cover-preview" style="background: ${book.coverGradient}" data-open-book="${escapeHtml(book.id)}" title="${escapeHtml(book.title)}">
            <span class="cover-spine-bands" aria-hidden="true"></span>
            <span class="cover-frame" aria-hidden="true"></span>
            <span class="cover-ribbon" aria-hidden="true"></span>
            <span class="cover-sheen" aria-hidden="true"></span>
            ${getBookEmblemSvg(rawBook.id, rawBook.subject)}
            <span class="cover-subject">${escapeHtml(localizeSubject(rawBook.subject))}</span>
            <span class="cover-title">${escapeHtml(book.title)}</span>
            <span class="cover-author">${escapeHtml(book.author)}</span>
          </div>

          <div class="stats-stack">
            <div class="stat-pill">
              <span class="stat-num">${books.length}</span>
              <span class="stat-label">${escapeHtml(t('statBooks'))}</span>
            </div>
            <div class="stat-pill">
              <span class="stat-num">${totalChaptersDone}</span>
              <span class="stat-label">${escapeHtml(t('statChaptersDone'))}</span>
            </div>
            <div class="stat-pill">
              <span class="stat-num">${savedCount}</span>
              <span class="stat-label">${escapeHtml(t('statSaved'))}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    el.heroSection.querySelectorAll('[data-open-book]').forEach((node) => {
      node.addEventListener('click', () => openBook(node.dataset.openBook));
    });
    const heroUpload = document.getElementById('hero-btn-upload');
    if (heroUpload) heroUpload.addEventListener('click', openAddBookModal);
    bind3DCoverTilt(el.heroSection);
  }

  function renderSubjectPills(books) {
    const subjects = ['All', ...Array.from(new Set(books.map((b) => b.subject)))];
    if (!subjects.includes(activeSubject)) activeSubject = 'All';

    el.subjectPills.innerHTML = subjects
      .map(
        (subj) => `
        <button type="button" class="pill-btn ${subj === activeSubject ? 'active' : ''}" data-subject="${escapeHtml(subj)}">
          ${escapeHtml(localizeSubject(subj))}
        </button>
      `
      )
      .join('');

    el.subjectPills.querySelectorAll('.pill-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSubject = btn.dataset.subject;
        renderLibrary();
      });
    });
  }

  function renderBookGrid(books) {
    const q = searchQuery.trim().toLowerCase();

    const filtered = books.filter((rawBook) => {
      const prog = getBookProgress(rawBook);
      if (activeShelf === 'in-progress' && !prog.started) return false;
      if (activeShelf === 'bookmarked' && !isBookmarked(rawBook.id)) return false;
      if (activeSubject !== 'All' && rawBook.subject !== activeSubject) return false;

      if (q) {
        const km = (window.KHMER_BOOKS && window.KHMER_BOOKS[rawBook.id]) || {};
        const haystack = [
          rawBook.title,
          rawBook.author,
          rawBook.subject,
          localizeSubject(rawBook.subject),
          rawBook.level,
          rawBook.synopsis,
          ...rawBook.chapters.map((c) => c.title),
          km.title || '',
          km.author || '',
          km.synopsis || '',
          ...(km.chapterTitles || []),
          ...((km.chapters || []).map((c) => c.title))
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const shelfHeading =
      activeShelf === 'in-progress'
        ? t('headingContinue')
        : activeShelf === 'bookmarked'
        ? t('headingSaved')
        : activeSubject === 'All'
        ? t('headingAll')
        : t('headingSubject', localizeSubject(activeSubject));

    el.catalogHeading.textContent = q ? t('headingSearch', searchQuery.trim()) : shelfHeading;
    el.resultsCount.textContent = t('booksCount', filtered.length);

    if (filtered.length === 0) {
      el.bookGrid.innerHTML = '';
      el.emptyState.classList.remove('hidden');
      if (activeShelf === 'in-progress' && !q) {
        el.emptyTitle.textContent = t('emptyStartedTitle');
        el.emptyDesc.textContent = t('emptyStartedDesc');
      } else if (activeShelf === 'bookmarked' && !q) {
        el.emptyTitle.textContent = t('emptySavedTitle');
        el.emptyDesc.textContent = t('emptySavedDesc');
      } else {
        el.emptyTitle.textContent = t('emptySearchTitle');
        el.emptyDesc.textContent = t('emptySearchDesc');
      }
      return;
    }

    el.emptyState.classList.add('hidden');
    el.bookGrid.innerHTML = filtered
      .map((rawBook, idx) => {
        const book = getLocalizedBook(rawBook);
        const prog = getBookProgress(rawBook);
        const saved = isBookmarked(rawBook.id);
        const btnLabel = prog.started
          ? prog.percent === 100
            ? t('btnReview')
            : t('btnContinue')
          : t('btnRead');

        return `
          <article class="book-card" style="--card-idx: ${Math.min(idx, 12)}">
            <div class="book-cover-stage" data-open-book="${escapeHtml(book.id)}">
              ${
                rawBook.isCustom
                  ? `
                <button type="button" class="book-delete-fab" data-delete-book="${escapeHtml(book.id)}" title="Delete custom book" aria-label="Delete ${escapeHtml(book.title)}">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              `
                  : ''
              }
              <button type="button" class="book-bookmark-fab ${saved ? 'bookmarked' : ''}" data-bookmark-book="${escapeHtml(book.id)}" aria-label="${escapeHtml(book.title)}">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>
                </svg>
              </button>
              <div class="book-cover" style="background: ${book.coverGradient}">
                <span class="cover-spine-bands" aria-hidden="true"></span>
                <span class="cover-frame" aria-hidden="true"></span>
                <span class="cover-ribbon" aria-hidden="true"></span>
                <span class="cover-sheen" aria-hidden="true"></span>
                ${getBookEmblemSvg(rawBook.id, rawBook.subject)}
                <span class="cover-subject">${escapeHtml(localizeSubject(rawBook.subject))}</span>
                <span class="cover-title">${escapeHtml(book.title)}</span>
                <span class="cover-author">${escapeHtml(book.author)}</span>
              </div>
            </div>

            <div class="book-card-body">
              <div class="book-meta-tags">
                <span class="subject-badge">${escapeHtml(localizeSubject(rawBook.subject))}</span>
                <span class="level-tag">${escapeHtml(book.level || '')}</span>
              </div>
              <h3 class="book-title" data-open-book="${escapeHtml(book.id)}">${escapeHtml(book.title)}</h3>
              <p class="book-author">${escapeHtml(t('byAuthor', book.author))}</p>
              <p class="book-synopsis">${escapeHtml(book.synopsis)}</p>

              <div class="book-card-footer">
                <div class="progress-row">
                  <div class="mini-progress-bar">
                    <div class="mini-progress-fill" style="width: ${prog.percent}%"></div>
                  </div>
                  <span>${prog.percent}%</span>
                </div>
                <div class="card-action-row">
                  <span class="chapter-count-meta">${escapeHtml(t('chaptersCount', book.chapters.length))}</span>
                  <button type="button" class="btn btn-primary btn-sm" data-open-book="${escapeHtml(book.id)}">${escapeHtml(btnLabel)}</button>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    el.bookGrid.querySelectorAll('[data-open-book]').forEach((node) => {
      node.addEventListener('click', (e) => {
        if (e.target.closest('[data-bookmark-book]') || e.target.closest('[data-delete-book]')) {
          return;
        }
        openBook(node.dataset.openBook);
      });
    });

    el.bookGrid.querySelectorAll('[data-bookmark-book]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleBookmark(btn.dataset.bookmarkBook);
      });
    });

    el.bookGrid.querySelectorAll('[data-delete-book]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteCustomBook(btn.dataset.deleteBook);
      });
    });

    bind3DCoverTilt(el.bookGrid);
  }

  /* ========================================================================
     READER VIEW & CHAPTER NAVIGATION
     ======================================================================== */

  function openBook(bookId, explicitChapterIdx = null) {
    const rawBook = getBookById(bookId);
    if (!rawBook) return;

    currentBookId = rawBook.id;
    const prog = getBookProgress(rawBook);
    currentChapterIdx =
      explicitChapterIdx !== null
        ? Math.min(Math.max(0, explicitChapterIdx), rawBook.chapters.length - 1)
        : prog.chapterIndex;

    if (!state.progress[rawBook.id]) {
      state.progress[rawBook.id] = {
        chapterIndex: currentChapterIdx,
        scrollRatio: 0,
        completedChapters: [],
        lastReadAt: Date.now()
      };
    } else {
      state.progress[rawBook.id].chapterIndex = currentChapterIdx;
      state.progress[rawBook.id].lastReadAt = Date.now();
    }
    saveState();

    el.libraryView.classList.remove('active');
    el.readerView.classList.add('active');
    window.scrollTo(0, 0);

    setTocOpen(window.innerWidth >= 1120);
    setNotesOpen(false);
    closeAppearancePopover();

    renderCurrentChapter(explicitChapterIdx === null ? prog.scrollRatio : 0);
    updateReaderBookmarkBtn();
  }

  function closeReader() {
    currentBookId = null;
    closeAppearancePopover();
    setTocOpen(false);
    setNotesOpen(false);
    el.readerView.classList.remove('active');
    el.libraryView.classList.add('active');
    renderLibrary();
  }

  function renderCurrentChapter(restoreScrollRatio = 0) {
    const rawBook = getBookById(currentBookId);
    if (!rawBook) return;
    const book = getLocalizedBook(rawBook);
    const chapter = book.chapters[currentChapterIdx];
    if (!chapter) return;

    const prog = getBookProgress(rawBook);
    const isCompleted = prog.completedChapters.includes(currentChapterIdx);

    el.readerBookTitle.textContent = book.title;
    el.readerChapterLabel.textContent = t(
      'chapterLabel',
      currentChapterIdx + 1,
      book.chapters.length,
      chapter.title
    );
    el.tocSubject.textContent = localizeSubject(rawBook.subject);
    el.tocBookTitle.textContent = book.title;

    el.articleChapterNum.textContent = t('chapterNum', currentChapterIdx + 1);
    if (el.runningBookTitle) el.runningBookTitle.textContent = book.title;
    if (el.runningChapterNum) el.runningChapterNum.textContent = t('chapterNum', currentChapterIdx + 1);
    el.articleReadTime.textContent = chapter.readTime || '5 min read';
    el.articleChapterTitle.textContent = chapter.title;
    el.articleChapterSummary.textContent = chapter.summary || '';
    el.articleChapterSummary.classList.toggle('hidden', !chapter.summary);

    // Show bilingual banner when reading an English-body textbook in Khmer UI mode
    const showNotice = state.lang === 'km' && !rawBook.isCustom && !chapter.hasFullKhmerBody;
    el.bilingualBanner.textContent = showNotice ? t('bilingualNotice') : '';
    el.bilingualBanner.classList.toggle('hidden', !showNotice);

    el.articleBody.innerHTML = chapter.content;
    renderChapterQuiz(chapter);

    // Trigger smooth chapter slide-in animation
    el.readerArticle.classList.remove('chapter-animate');
    void el.readerArticle.offsetWidth;
    el.readerArticle.classList.add('chapter-animate');

    el.chkChapterComplete.checked = isCompleted;

    const hasPrev = currentChapterIdx > 0;
    const hasNext = currentChapterIdx < book.chapters.length - 1;
    el.btnPrevChapter.disabled = !hasPrev;
    el.btnNextChapter.disabled = !hasNext;
    el.prevChapterName.textContent = hasPrev
      ? book.chapters[currentChapterIdx - 1].title
      : t('startOfBook');
    el.nextChapterName.textContent = hasNext
      ? book.chapters[currentChapterIdx + 1].title
      : t('endOfBook');

    const noteKey = `${rawBook.id}::${currentChapterIdx}`;
    el.notesChapterHeading.textContent = t('notesChapter', currentChapterIdx + 1);
    el.chapterNotesTextarea.value = state.notes[noteKey] || '';
    el.notesStatus.textContent = state.notes[noteKey] ? t('notesSaved') : t('notesEmpty');

    renderToc(rawBook, book);
    updateProgressIndicators(rawBook);

    requestAnimationFrame(() => {
      const maxScroll = Math.max(
        0,
        el.readerScrollArea.scrollHeight - el.readerScrollArea.clientHeight
      );
      el.readerScrollArea.scrollTop = Math.round(maxScroll * restoreScrollRatio);
      updateScrollBarVisual();
    });
  }

  function renderChapterQuiz(chapter) {
    if (!chapter.quiz) {
      el.chapterQuiz.classList.add('hidden');
      el.chapterQuiz.innerHTML = '';
      return;
    }

    const q = chapter.quiz;
    el.chapterQuiz.classList.remove('hidden');
    el.chapterQuiz.innerHTML = `
      <p class="quiz-eyebrow">${escapeHtml(t('quizEyebrow'))}</p>
      <p class="quiz-question">${escapeHtml(q.question)}</p>
      <div class="quiz-options">
        ${q.options
          .map(
            (opt, idx) => `
          <button type="button" class="quiz-opt" data-opt-idx="${idx}">
            ${String.fromCharCode(65 + idx)}. ${escapeHtml(opt)}
          </button>
        `
          )
          .join('')}
      </div>
      <div class="quiz-feedback hidden" id="quiz-feedback"></div>
    `;

    const feedbackEl = el.chapterQuiz.querySelector('#quiz-feedback');
    const optBtns = el.chapterQuiz.querySelectorAll('.quiz-opt');

    optBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.optIdx);
        optBtns.forEach((b, idx) => {
          b.disabled = true;
          if (idx === q.correctIndex) b.classList.add('correct');
          else if (idx === chosen) b.classList.add('wrong');
        });
        const prefix = chosen === q.correctIndex ? t('quizCorrect') : t('quizWrong');
        feedbackEl.textContent = prefix + q.explanation;
        feedbackEl.classList.remove('hidden');
      });
    });
  }

  function renderToc(rawBook, localizedBook) {
    const prog = getBookProgress(rawBook);
    el.tocList.innerHTML = localizedBook.chapters
      .map((chap, idx) => {
        const active = idx === currentChapterIdx;
        const done = prog.completedChapters.includes(idx);
        return `
          <button type="button" class="toc-item ${active ? 'active' : ''} ${done ? 'completed' : ''}" data-chapter-idx="${idx}">
            <span class="toc-status-dot" aria-hidden="true">${done ? '✓' : idx + 1}</span>
            <span class="toc-item-info">
              <span class="toc-item-title">${escapeHtml(chap.title)}</span>
              <span class="toc-item-meta">${escapeHtml(chap.readTime || '')}</span>
            </span>
          </button>
        `;
      })
      .join('');

    el.tocList.querySelectorAll('.toc-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToChapter(Number(btn.dataset.chapterIdx));
        if (window.innerWidth <= 960) setTocOpen(false);
      });
    });
  }

  function updateProgressIndicators(rawBook) {
    const prog = getBookProgress(rawBook);
    el.readerPercentPill.textContent = `${prog.percent}%`;
    el.tocCompletedText.textContent = t(
      'chaptersCompletedOf',
      prog.completedChapters.length,
      rawBook.chapters.length
    );
    el.tocPercentText.textContent = `${prog.percent}%`;
    el.tocProgressFill.style.width = `${prog.percent}%`;
  }

  function getCurrentScrollRatio() {
    const scroller = el.readerScrollArea;
    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll <= 0) return 0;
    return Math.min(1, Math.max(0, scroller.scrollTop / maxScroll));
  }

  function updateScrollBarVisual() {
    const scroller = el.readerScrollArea;
    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    const ratio = maxScroll <= 0 ? 1 : Math.min(1, Math.max(0, scroller.scrollTop / maxScroll));
    el.readerProgressFill.style.width = `${Math.round(ratio * 100)}%`;
    return ratio;
  }

  function goToChapter(newIdx, markCurrentDone = false) {
    const rawBook = getBookById(currentBookId);
    if (!rawBook) return;
    if (newIdx < 0 || newIdx >= rawBook.chapters.length) return;

    if (markCurrentDone) {
      setChapterCompleted(currentChapterIdx, true, false);
    }

    currentChapterIdx = newIdx;
    state.progress[rawBook.id] = {
      ...(state.progress[rawBook.id] || { completedChapters: [] }),
      chapterIndex: currentChapterIdx,
      scrollRatio: 0,
      lastReadAt: Date.now()
    };
    saveState();
    renderCurrentChapter(0);
  }

  function setChapterCompleted(chapterIdx, completed, announce = true) {
    const rawBook = getBookById(currentBookId);
    if (!rawBook) return;

    const rec = state.progress[rawBook.id] || {
      chapterIndex: currentChapterIdx,
      scrollRatio: 0,
      completedChapters: [],
      lastReadAt: Date.now()
    };
    const set = new Set(rec.completedChapters || []);
    if (completed) set.add(chapterIdx);
    else set.delete(chapterIdx);

    rec.completedChapters = Array.from(set).sort((a, b) => a - b);
    rec.lastReadAt = Date.now();
    state.progress[rawBook.id] = rec;
    saveState();

    renderToc(rawBook, getLocalizedBook(rawBook));
    updateProgressIndicators(rawBook);

    if (announce) {
      showToast(completed ? t('toastChapterDone', chapterIdx + 1) : t('toastChapterUnread'));
    }
  }

  function updateReaderBookmarkBtn() {
    if (!currentBookId) return;
    const saved = isBookmarked(currentBookId);
    el.btnReaderBookmark.classList.toggle('bookmarked', saved);
  }

  /* ========================================================================
     SIDEBARS & POPOVER TOGGLES
     ======================================================================== */

  function syncBackdrop() {
    const isMobile = window.innerWidth <= 960;
    const anyOpen =
      el.tocSidebar.classList.contains('open') || el.notesSidebar.classList.contains('open');
    el.drawerBackdrop.classList.toggle('hidden', !(isMobile && anyOpen));
  }

  function setTocOpen(open) {
    el.tocSidebar.classList.toggle('open', open);
    el.btnToggleToc.classList.toggle('active', open);
    el.btnToggleToc.setAttribute('aria-expanded', String(open));
    if (open && window.innerWidth <= 960) setNotesOpen(false);
    syncBackdrop();
  }

  function setNotesOpen(open) {
    el.notesSidebar.classList.toggle('open', open);
    el.btnToggleNotes.classList.toggle('active', open);
    el.btnToggleNotes.setAttribute('aria-expanded', String(open));
    if (open && window.innerWidth <= 960) setTocOpen(false);
    syncBackdrop();
  }

  function toggleAppearancePopover() {
    const willOpen = el.appearancePopover.classList.contains('hidden');
    el.appearancePopover.classList.toggle('hidden', !willOpen);
    el.btnAppearance.classList.toggle('active', willOpen);
    el.btnAppearance.setAttribute('aria-expanded', String(willOpen));
  }

  function closeAppearancePopover() {
    el.appearancePopover.classList.add('hidden');
    el.btnAppearance.classList.remove('active');
    el.btnAppearance.setAttribute('aria-expanded', 'false');
  }

  /* ========================================================================
     CUSTOM BOOK CREATION (.txt / .md / pasted text)
     ======================================================================== */

  function openAddBookModal() {
    el.addBookForm.reset();
    el.addBookModal.classList.remove('hidden');
    el.inputBookTitle.focus();
  }

  function closeAddBookModal() {
    el.addBookModal.classList.add('hidden');
  }

  function parsePlainTextToChapters(rawText) {
    const normalized = rawText.replace(/\r\n/g, '\n').trim();
    if (!normalized) return [];

    const lines = normalized.split('\n');
    const sections = [];
    let currentTitle = t('chapterNum', 1);
    let buffer = [];

    for (const line of lines) {
      const headingMatch = line.match(/^##\s+(.+)$/);
      if (headingMatch) {
        if (buffer.join('\n').trim().length > 0) {
          sections.push({ title: currentTitle, text: buffer.join('\n').trim() });
        }
        currentTitle = headingMatch[1].trim();
        buffer = [];
      } else {
        buffer.push(line);
      }
    }

    if (buffer.join('\n').trim().length > 0 || sections.length === 0) {
      sections.push({ title: currentTitle, text: buffer.join('\n').trim() });
    }

    return sections.map((sec, idx) => {
      const wordCount = sec.text.split(/\s+/).filter(Boolean).length;
      const minutes = Math.max(1, Math.round(wordCount / 200));
      const paragraphs = sec.text
        .split(/\n{2,}/)
        .map((block) => block.trim())
        .filter(Boolean)
        .map((block) => {
          if (block.startsWith('### ')) {
            return `<h2>${escapeHtml(block.slice(4).trim())}</h2>`;
          }
          if (block.startsWith('> ')) {
            return `<blockquote>${escapeHtml(block.slice(2).trim())}</blockquote>`;
          }
          return `<p>${escapeHtml(block).replace(/\n/g, '<br />')}</p>`;
        })
        .join('\n');

      return {
        title: sec.title || t('chapterNum', idx + 1),
        readTime: `${minutes} min`,
        summary: '',
        content: paragraphs || '<p>(Empty chapter)</p>'
      };
    });
  }

  function handleAddBookSubmit(e) {
    e.preventDefault();
    const title = el.inputBookTitle.value.trim();
    const author = el.inputBookAuthor.value.trim() || 'Student Author';
    const subject = el.inputBookSubject.value;
    const rawContent = el.inputBookContent.value.trim();

    if (!title || !rawContent) return;

    const chapters = parsePlainTextToChapters(rawContent);
    const gradient = COVER_GRADIENTS[state.customBooks.length % COVER_GRADIENTS.length];
    const firstSentence = rawContent.replace(/^##.*$/gm, '').trim().slice(0, 140);

    const newBook = {
      id: `custom-${Date.now()}`,
      title,
      author,
      subject,
      level: 'Custom Upload',
      coverGradient: gradient,
      synopsis: firstSentence + (firstSentence.length >= 140 ? '…' : ''),
      isCustom: true,
      chapters
    };

    state.customBooks.unshift(newBook);
    saveState();
    closeAddBookModal();
    renderLibrary();
    showToast(t('toastBookAdded', title, chapters.length));
  }

  function deleteCustomBook(bookId) {
    const book = getBookById(bookId);
    if (!book || !book.isCustom) return;
    if (!window.confirm(`Delete “${book.title}”?`)) return;

    state.customBooks = state.customBooks.filter((b) => b.id !== bookId);
    state.bookmarks = state.bookmarks.filter((id) => id !== bookId);
    delete state.progress[bookId];
    saveState();
    renderLibrary();
    showToast(t('toastBookDeleted', book.title));
  }

  /* ========================================================================
     EVENT LISTENERS
     ======================================================================== */

  function bindEvents() {
    el.brandHome.addEventListener('click', (e) => {
      e.preventDefault();
      activeShelf = 'all';
      activeSubject = 'All';
      searchQuery = '';
      el.searchInput.value = '';
      updateShelfTabsUI();
      renderLibrary();
    });

    // Bilingual EN / ខ្មែរ Switcher
    el.langBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.dataset.lang === 'km' ? 'km' : 'en';
        if (state.lang === nextLang) return;
        state.lang = nextLang;
        saveState();
        applyLanguage();
        showToast(t('toastLangSwitched'));
      });
    });

    el.btnSiteTheme.addEventListener('click', () => {
      state.siteTheme = state.siteTheme === 'dark' ? 'light' : 'dark';
      applySiteTheme();
      saveState();
    });

    // Dynamic Style Mood Switcher
    el.moodBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mood = btn.dataset.mood || 'scholar';
        if (state.styleMood === mood) return;
        state.styleMood = mood;
        applySiteTheme();
        saveState();
        const names = dict().moodNames || {};
        showToast(t('toastMoodSwitched', names[mood] || mood));
      });
    });

    // Sticky header elevation on scroll
    window.addEventListener('scroll', () => {
      if (el.siteHeader) {
        el.siteHeader.classList.toggle('scrolled', window.scrollY > 12);
      }
    }, { passive: true });

    // Reader floating Scroll-to-Top button
    if (el.btnScrollTop) {
      el.btnScrollTop.addEventListener('click', () => {
        el.readerScrollArea.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    el.searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderLibrary();
    });

    el.tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeShelf = btn.dataset.shelf;
        updateShelfTabsUI();
        renderLibrary();
      });
    });

    el.btnResetFilters.addEventListener('click', () => {
      activeShelf = 'all';
      activeSubject = 'All';
      searchQuery = '';
      el.searchInput.value = '';
      updateShelfTabsUI();
      renderLibrary();
    });

    el.btnAddBook.addEventListener('click', openAddBookModal);
    el.btnCloseModal.addEventListener('click', closeAddBookModal);
    el.btnCancelModal.addEventListener('click', closeAddBookModal);
    el.addBookModal.addEventListener('click', (e) => {
      if (e.target === el.addBookModal) closeAddBookModal();
    });
    el.addBookForm.addEventListener('submit', handleAddBookSubmit);

    el.inputBookFile.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        el.inputBookContent.value = String(reader.result || '');
        if (!el.inputBookTitle.value.trim()) {
          el.inputBookTitle.value = file.name.replace(/\.(txt|md)$/i, '').replace(/[-_]+/g, ' ');
        }
        showToast(file.name);
      };
      reader.readAsText(file);
    });

    el.btnBackLibrary.addEventListener('click', closeReader);
    el.btnToggleToc.addEventListener('click', () =>
      setTocOpen(!el.tocSidebar.classList.contains('open'))
    );
    el.btnCloseToc.addEventListener('click', () => setTocOpen(false));
    el.btnToggleNotes.addEventListener('click', () =>
      setNotesOpen(!el.notesSidebar.classList.contains('open'))
    );
    el.btnCloseNotes.addEventListener('click', () => setNotesOpen(false));
    el.drawerBackdrop.addEventListener('click', () => {
      setTocOpen(false);
      setNotesOpen(false);
    });

    el.btnReaderBookmark.addEventListener('click', () => {
      if (currentBookId) toggleBookmark(currentBookId);
    });

    el.btnPrevChapter.addEventListener('click', () => goToChapter(currentChapterIdx - 1));
    el.btnNextChapter.addEventListener('click', () => goToChapter(currentChapterIdx + 1, true));
    el.chkChapterComplete.addEventListener('change', (e) => {
      setChapterCompleted(currentChapterIdx, e.target.checked, true);
    });

    el.readerScrollArea.addEventListener('scroll', () => {
      const ratio = updateScrollBarVisual();
      if (el.btnScrollTop) {
        el.btnScrollTop.classList.toggle('hidden', el.readerScrollArea.scrollTop < 260);
      }
      if (!currentBookId) return;

      clearTimeout(scrollSaveTimer);
      scrollSaveTimer = setTimeout(() => {
        const rawBook = getBookById(currentBookId);
        if (!rawBook) return;
        const rec = state.progress[rawBook.id] || {
          chapterIndex: currentChapterIdx,
          scrollRatio: 0,
          completedChapters: [],
          lastReadAt: Date.now()
        };
        rec.chapterIndex = currentChapterIdx;
        rec.scrollRatio = Number(ratio.toFixed(3));
        rec.lastReadAt = Date.now();
        state.progress[rawBook.id] = rec;
        saveState();
        updateProgressIndicators(rawBook);
      }, 150);
    });

    el.chapterNotesTextarea.addEventListener('input', () => {
      if (!currentBookId) return;
      el.notesStatus.textContent = t('notesSaving');
      clearTimeout(noteSaveTimer);
      noteSaveTimer = setTimeout(() => {
        const key = `${currentBookId}::${currentChapterIdx}`;
        const val = el.chapterNotesTextarea.value;
        if (val.trim()) state.notes[key] = val;
        else delete state.notes[key];
        saveState();
        el.notesStatus.textContent = val.trim() ? t('notesSaved') : t('notesEmpty');
      }, 250);
    });

    el.btnClearNote.addEventListener('click', () => {
      if (!currentBookId) return;
      el.chapterNotesTextarea.value = '';
      delete state.notes[`${currentBookId}::${currentChapterIdx}`];
      saveState();
      el.notesStatus.textContent = t('notesCleared');
    });

    el.btnAppearance.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleAppearancePopover();
    });

    document.addEventListener('click', (e) => {
      if (
        !el.appearancePopover.classList.contains('hidden') &&
        !el.appearancePopover.contains(e.target) &&
        e.target !== el.btnAppearance
      ) {
        closeAppearancePopover();
      }
    });

    el.themeSwatches.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.readerPrefs.theme = btn.dataset.theme;
        applyReaderPrefs();
        saveState();
      });
    });

    el.fontSizeSlider.addEventListener('input', (e) => {
      state.readerPrefs.fontSize = Number(e.target.value);
      applyReaderPrefs();
      saveState();
    });

    el.btnFontDec.addEventListener('click', () => {
      state.readerPrefs.fontSize = Math.max(15, state.readerPrefs.fontSize - 1);
      applyReaderPrefs();
      saveState();
    });

    el.btnFontInc.addEventListener('click', () => {
      state.readerPrefs.fontSize = Math.min(26, state.readerPrefs.fontSize + 1);
      applyReaderPrefs();
      saveState();
    });

    el.fontFamilyBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.readerPrefs.fontFamily = btn.dataset.font;
        applyReaderPrefs();
        saveState();
      });
    });

    el.lineHeightBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.readerPrefs.lineHeight = parseFloat(btn.dataset.lh);
        applyReaderPrefs();
        saveState();
      });
    });

    el.bookStyleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.readerPrefs.bookStyle = btn.dataset.bstyle;
        applyReaderPrefs();
        saveState();
      });
    });

    el.pageWidthBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.readerPrefs.width = btn.dataset.width;
        applyReaderPrefs();
        saveState();
      });
    });

    window.addEventListener('resize', syncBackdrop);

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement && document.activeElement.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === '/' && !isTyping && el.libraryView.classList.contains('active')) {
        e.preventDefault();
        el.searchInput.focus();
        return;
      }

      if (e.key === 'Escape') {
        if (!el.addBookModal.classList.contains('hidden')) {
          closeAddBookModal();
        } else if (!el.appearancePopover.classList.contains('hidden')) {
          closeAppearancePopover();
        } else if (el.readerView.classList.contains('active')) {
          closeReader();
        }
        return;
      }

      if (el.readerView.classList.contains('active') && !isTyping) {
        if (e.key === 'ArrowLeft') {
          goToChapter(currentChapterIdx - 1);
        } else if (e.key === 'ArrowRight') {
          goToChapter(currentChapterIdx + 1, true);
        }
      }
    });
  }

  function updateShelfTabsUI() {
    el.tabBtns.forEach((btn) => {
      const isActive = btn.dataset.shelf === activeShelf;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', String(isActive));
    });
  }

  /* ========================================================================
     PWA SERVICE WORKER REGISTRATION (Wi-Fi, Cellular & Offline Support)
     ======================================================================== */

  function registerServiceWorker() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  /* ========================================================================
     BOOTSTRAP
     ======================================================================== */

  applySiteTheme();
  applyReaderPrefs();
  bindEvents();
  applyLanguage();
  registerServiceWorker();
})();
