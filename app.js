(function () {
  'use strict';

  const DATA = window.QUIETREAD_DATA;
  const STORAGE_KEY = 'quietread_app_state_v1';
  const FONT_STEPS = [14, 15, 16, 18, 20];

  function cloneInitialState() {
    return {
      view: 'home',
      prevView: 'home',
      activeBookId: 'karamazov',
      chapterId: 1,
      progress: 12,
      theme: 'white',
      brightness: 72,
      followSystem: false,
      fontSize: 16,
      lineHeight: 1.5,
      fontFamily: 'serif',
      tocAsc: true,
      commentSort: 'hot',
      hideSpoilers: true,
      spoilerGuard: true,
      autoScroll: false,
      shelfTab: 'all',
      shelfSearch: '',
      homeSearch: '',
      bmFilter: 'all',
      bmSort: 'added',
      bmBatchMode: false,
      bmSelectedIds: [],
      highlights: {},
      bookmarks: JSON.parse(JSON.stringify(DATA.initialBookmarks)),
      comments: JSON.parse(JSON.stringify(DATA.initialComments)),
      overlay: null
    };
  }

  function loadState() {
    const base = cloneInitialState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const saved = JSON.parse(raw);
      return Object.assign(base, saved, {
        overlay: null,
        bmBatchMode: false,
        bmSelectedIds: [],
        autoScroll: false
      });
    } catch (_err) {
      return base;
    }
  }

  let state = loadState();
  let toastTimer = null;
  let autoScrollTimer = null;

  function saveState() {
    try {
      const { overlay, bmBatchMode, bmSelectedIds, autoScroll, ...persistable } = state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch (_err) {
      // Ignore storage quota errors in restricted environments
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getActiveBook() {
    return DATA.books.find((b) => b.id === state.activeBookId) || DATA.books[0];
  }

  function getActiveChapter() {
    return DATA.chapters.find((c) => c.id === state.chapterId) || DATA.chapters[0];
  }

  function getCharacterById(id) {
    return DATA.characters.find((c) => c.id === id) || DATA.characters[0];
  }

  function showToast(msg, duration = 2200) {
    const root = document.getElementById('toastRoot');
    if (!root) return;
    root.innerHTML = `<div class="toast-pill"><span>${escapeHtml(msg)}</span></div>`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      root.innerHTML = '';
    }, duration);
  }

  function applyBrightness() {
    const el = document.getElementById('brightnessFilter');
    if (!el) return;
    if (state.followSystem) {
      el.style.filter = 'brightness(1)';
      return;
    }
    const factor = 0.42 + (state.brightness / 100) * 0.62;
    el.style.filter = `brightness(${factor.toFixed(3)})`;
  }

  function stopAutoScroll() {
    if (autoScrollTimer) {
      clearInterval(autoScrollTimer);
      autoScrollTimer = null;
    }
    state.autoScroll = false;
  }

  function toggleAutoScroll() {
    if (state.autoScroll) {
      stopAutoScroll();
      showToast('已暂停自动滚动阅读');
      return;
    }
    state.autoScroll = true;
    showToast('已开启自动滚动阅读');
    autoScrollTimer = setInterval(() => {
      const scroller = document.getElementById('readerScroll');
      if (!scroller || state.view !== 'reader' || state.overlay) return;
      scroller.scrollTop += 1;
      if (scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2) {
        stopAutoScroll();
        showToast('已到达本章末尾');
      }
    }, 45);
  }

  // SVG Icons matching Figma crisp line aesthetic
  const ICONS = {
    search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
    back: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>`,
    home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 001 1h12a1 1 0 001-1V9.5"/></svg>`,
    shelf: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>`,
    bookmark: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12a1 1 0 011 1v17l-7-4-7 4V4a1 1 0 011-1z"/></svg>`,
    user: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.8-4 14.2-4 16 0"/></svg>`,
    roster: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/></svg>`,
    share: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 002 2h12a2 2 0 002-2v-7"/><path d="M16 6l-4-4-4 4"/><path d="M12 2v13"/></svg>`,
    more: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>`,
    toc: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h11"/></svg>`,
    comment: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5.5-5.5 2 2-5.5 5.5-2z"/></svg>`,
    position: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="6"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/></svg>`,
    sun: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`,
    font: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 19L12 5l6 14"/><path d="M8.5 14h7"/></svg>`,
    sort: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M7 12h10M10 17h4"/></svg>`,
    trash: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>`
  };

  function renderStatusBar() {
    return `
      <div class="ios-status">
        <span>10:44</span>
        <div class="status-icons">
          <svg width="15" height="11" viewBox="0 0 18 12" fill="currentColor">
            <rect x="0" y="8" width="3" height="4" rx="1"/>
            <rect x="5" y="5.5" width="3" height="6.5" rx="1"/>
            <rect x="10" y="3" width="3" height="9" rx="1"/>
            <rect x="15" y="0" width="3" height="12" rx="1"/>
          </svg>
          <svg width="15" height="11" viewBox="0 0 16 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">
            <path d="M1.5 4.2a9.5 9.5 0 0113 0"/><path d="M4 7a6 6 0 018 0"/><circle cx="8" cy="10" r="1" fill="currentColor" stroke="none"/>
          </svg>
          <span class="battery-pill">66</span>
        </div>
      </div>
    `;
  }

  function renderTabBar(active) {
    const tabs = [
      { id: 'home', label: '首页', icon: ICONS.home },
      { id: 'shelf', label: '全部书籍', icon: ICONS.shelf },
      { id: 'bookmarks', label: '书签笔记', icon: ICONS.bookmark },
      { id: 'profile', label: '个人中心', icon: ICONS.user }
    ];
    return `
      <nav class="app-tabbar" aria-label="主导航">
        ${tabs
          .map(
            (t) => `
          <button class="tab-item ${active === t.id ? 'active' : ''}" data-action="nav" data-view="${t.id}" type="button">
            ${t.icon}
            <span>${t.label}</span>
          </button>`
          )
          .join('')}
      </nav>
    `;
  }

  function openReader(bookId, chapterId) {
    if (bookId) state.activeBookId = bookId;
    if (chapterId) {
      state.chapterId = chapterId;
      const ch = DATA.chapters.find((c) => c.id === chapterId);
      if (ch) state.progress = ch.progress;
    }
    if (state.view !== 'reader') {
      state.prevView = state.view;
    }
    state.view = 'reader';
    state.overlay = null;
    saveState();
    render();
    if (bookId && bookId !== 'karamazov') {
      const b = getActiveBook();
      showToast(`已打开《${b.title}》（正文精读示例展示《卡拉马佐夫兄弟》章节）`);
    }
  }

  // Linkify character names longest-first without overlap
  function linkifyParagraphText(text) {
    const matches = [];
    const occupied = new Array(text.length).fill(false);

    for (const rule of DATA.nameRules) {
      const kw = rule.kw;
      let idx = 0;
      while ((idx = text.indexOf(kw, idx)) !== -1) {
        let overlap = false;
        for (let k = idx; k < idx + kw.length; k++) {
          if (occupied[k]) {
            overlap = true;
            break;
          }
        }
        if (!overlap) {
          for (let k = idx; k < idx + kw.length; k++) occupied[k] = true;
          matches.push({ start: idx, end: idx + kw.length, id: rule.id, text: kw });
        }
        idx += kw.length;
      }
    }

    matches.sort((a, b) => a.start - b.start);
    let out = '';
    let cursor = 0;
    for (const m of matches) {
      if (m.start > cursor) {
        out += escapeHtml(text.slice(cursor, m.start));
      }
      out += `<span class="char-link" role="button" tabindex="0" data-action="open-char" data-char-id="${m.id}">${escapeHtml(m.text)}</span>`;
      cursor = m.end;
    }
    if (cursor < text.length) {
      out += escapeHtml(text.slice(cursor));
    }
    return out;
  }

  function renderHomeView() {
    const karamazov = DATA.books[0];
    const query = state.homeSearch.trim().toLowerCase();
    const filteredBooks = DATA.books.filter(
      (b) => !query || b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query)
    );
    const otherReading = DATA.books.slice(1, 5);
    const dailyQuote = '“不过尽管如此，他仍旧一辈子都可以说是我们全县中一个最头脑不清的狂人。我还要重复一句：他并不愚蠢。”';

    return `
      ${renderStatusBar()}
      <header class="app-header">
        <div class="brand-row">
          <div class="brand-badge">Q</div>
          <div>
            <div class="brand-title">QuietRead <span class="brand-sub">静读</span></div>
          </div>
        </div>
        <div class="header-actions">
          <button class="streak-pill" data-action="nav" data-view="profile" type="button">连续 ${DATA.user.streakDays} 天</button>
          <button class="avatar-btn" data-action="nav" data-view="profile" type="button" aria-label="个人中心">${DATA.user.name[0]}</button>
        </div>
      </header>

      <div class="scroll-body">
        <div class="search-box">
          ${ICONS.search}
          <input id="homeSearchInput" type="search" placeholder="搜索书名、人物或摘录笔记..." value="${escapeHtml(state.homeSearch)}" />
        </div>

        ${
          !query
            ? `
          <div class="home-hero-card" data-action="open-reader" data-book-id="karamazov" data-chapter-id="${state.chapterId}">
            <img class="hero-cover" src="${karamazov.cover}" alt="${escapeHtml(karamazov.title)}" />
            <div class="hero-info">
              <div>
                <span class="hero-pill">继续上次阅读 · ${escapeHtml(getActiveChapter().shortTitle || getActiveChapter().title)}</span>
                <div class="hero-book-title">${escapeHtml(karamazov.title)}</div>
                <div class="hero-meta">${escapeHtml(karamazov.author)} · 第 ${karamazov.page} 页 · ${karamazov.bookmarkCount} 书签</div>
              </div>
              <div class="hero-bottom">
                <div class="hero-prog-wrap">
                  <div class="prog-track"><div class="prog-fill" style="width:${state.progress}%"></div></div>
                  <div class="hero-pct">已读 ${state.progress}% · 防剧透已开启</div>
                </div>
                <button class="hero-cta" data-action="open-reader" data-book-id="karamazov" data-chapter-id="${state.chapterId}" type="button">继续阅读 →</button>
              </div>
            </div>
          </div>

          <div class="quick-grid">
            <button class="quick-tile" data-action="nav" data-view="profile" type="button">
              <div class="quick-label">本周阅读时长</div>
              <div class="quick-val-row">
                <span class="quick-val">${DATA.user.weeklyHours} 小时</span>
                <span class="delta-tag">${DATA.user.weeklyDelta}</span>
              </div>
              <div class="quick-link">查看统计报告 →</div>
            </button>
            <button class="quick-tile" data-action="nav" data-view="bookmarks" type="button">
              <div class="quick-label">书签与划线笔记</div>
              <div class="quick-val-row">
                <span class="quick-val">${state.bookmarks.length} 条</span>
              </div>
              <div class="quick-link">进入书签管理 →</div>
            </button>
          </div>

          <div class="section-hdr">
            <h2>最近在读</h2>
            <button class="text-action-btn" data-action="nav" data-view="shelf" type="button">全部书籍 ›</button>
          </div>
          <div class="horiz-shelf">
            ${otherReading
              .map(
                (b) => `
              <div class="mini-book" data-action="open-reader" data-book-id="${b.id}" data-chapter-id="1">
                <img src="${b.cover}" alt="${escapeHtml(b.title)}" />
                <div class="mini-book-title">${escapeHtml(b.title)}</div>
                <div class="mini-book-prog">${b.progress}% · ${b.status === 'finished' ? '已读完' : '在读'}</div>
              </div>`
              )
              .join('')}
          </div>

          <div class="section-hdr"><h2>每日摘录</h2></div>
          <div class="quote-card" data-action="open-reader" data-book-id="karamazov" data-chapter-id="1">
            <div class="quote-bar"></div>
            <p class="quote-text">${dailyQuote}</p>
            <div class="quote-footer">
              <span class="quote-src">《卡拉马佐夫兄弟》· 第一卷 第一章</span>
              <button class="pill-btn" data-action="open-char" data-char-id="fyodor" type="button">人物卡片 · 老费多尔</button>
            </div>
          </div>
        `
            : `
          <div class="section-hdr"><h2>搜索结果（${filteredBooks.length} 本）</h2></div>
          ${filteredBooks.map((b) => renderBookCard(b)).join('') || '<div class="scope-banner">未找到匹配的书籍</div>'}
        `
        }
      </div>

      ${renderTabBar('home')}
    `;
  }

  function renderBookCard(b) {
    const isDone = b.status === 'finished';
    const isCurrent = b.id === 'karamazov';
    const prog = isCurrent ? state.progress : b.progress;
    return `
      <div class="book-card ${isCurrent ? 'featured' : ''}" data-action="open-reader" data-book-id="${b.id}" data-chapter-id="${isCurrent ? state.chapterId : 1}">
        <img class="book-card-cover" src="${b.cover}" alt="${escapeHtml(b.title)}" />
        <div class="book-card-body">
          <div>
            <div class="book-card-top">
              <span class="book-card-title">${escapeHtml(b.title)}</span>
              <span class="status-chip ${isDone ? 'done' : ''}">${isCurrent ? '当前在读' : isDone ? '已读完' : '正在读'}</span>
            </div>
            <div class="book-card-meta">${escapeHtml(b.author)} · ${escapeHtml(b.chapterLabel)} · 第 ${b.page}/${b.totalPages} 页</div>
          </div>
          <div>
            <div class="book-prog-row">
              <div class="book-prog-track"><div class="book-prog-fill ${isDone ? 'done' : ''}" style="width:${prog}%"></div></div>
              <span class="book-prog-pct ${isDone ? 'done' : ''}">${prog}%</span>
            </div>
            <div class="book-card-foot">
              <div class="mini-chips">
                <span class="mini-chip">${b.bookmarkCount} 书签</span>
                <span class="mini-chip">${b.noteCount} 笔记</span>
              </div>
              <span style="font-size:11.5px;color:var(--primary);font-weight:600">${isDone ? '重温' : '阅读'} →</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderShelfView() {
    const q = state.shelfSearch.trim().toLowerCase();
    const list = DATA.books.filter((b) => {
      if (state.shelfTab === 'reading' && b.status !== 'reading') return false;
      if (state.shelfTab === 'finished' && b.status !== 'finished') return false;
      if (q && !b.title.toLowerCase().includes(q) && !b.author.toLowerCase().includes(q)) return false;
      return true;
    });

    const readingCount = DATA.books.filter((b) => b.status === 'reading').length;
    const finishedCount = DATA.books.filter((b) => b.status === 'finished').length;

    return `
      ${renderStatusBar()}
      <header class="subpage-header">
        <button class="icon-btn" data-action="nav" data-view="home" type="button" aria-label="返回首页">${ICONS.back}</button>
        <span class="subpage-title">全部书籍（${DATA.books.length}）</span>
        <button class="avatar-btn" data-action="nav" data-view="profile" type="button" aria-label="个人中心">${DATA.user.name[0]}</button>
      </header>

      <div class="scroll-body">
        <div class="search-box muted">
          ${ICONS.search}
          <input id="shelfSearchInput" type="search" placeholder="搜索书名或作者..." value="${escapeHtml(state.shelfSearch)}" />
        </div>

        <div class="filter-bar">
          <div class="filter-pills">
            <button class="filter-pill ${state.shelfTab === 'all' ? 'active' : ''}" data-action="shelf-tab" data-tab="all" type="button">全部 (${DATA.books.length})</button>
            <button class="filter-pill ${state.shelfTab === 'reading' ? 'active' : ''}" data-action="shelf-tab" data-tab="reading" type="button">在读 (${readingCount})</button>
            <button class="filter-pill ${state.shelfTab === 'finished' ? 'active' : ''}" data-action="shelf-tab" data-tab="finished" type="button">已读完 (${finishedCount})</button>
          </div>
        </div>

        ${list.map((b) => renderBookCard(b)).join('') || '<div class="scope-banner">没有符合条件的书籍</div>'}
      </div>

      ${renderTabBar('shelf')}
    `;
  }

  function getSortedBookmarks() {
    let list = state.bookmarks.slice();
    if (state.bmFilter === 'bookmark') list = list.filter((x) => x.type === 'bookmark');
    if (state.bmFilter === 'note') list = list.filter((x) => x.type === 'note');

    list.sort((a, b) => {
      if (state.bmSort === 'read') return (b.readTs || 0) - (a.readTs || 0);
      if (state.bmSort === 'fav') return (b.favTs || 0) - (a.favTs || 0);
      if (state.bmSort === 'updated') return (b.updatedTs || b.addedTs || 0) - (a.updatedTs || a.addedTs || 0);
      return (b.addedTs || 0) - (a.addedTs || 0);
    });
    return list;
  }

  function renderBookmarksView() {
    const list = getSortedBookmarks();
    const sortLabels = {
      added: '最近添加',
      read: '最近阅读',
      fav: '最近收藏',
      updated: '最近更新'
    };

    return `
      ${renderStatusBar()}
      <header class="subpage-header">
        <button class="icon-btn" data-action="nav" data-view="home" type="button" aria-label="返回">${ICONS.back}</button>
        <span class="subpage-title">书签与划线笔记</span>
        <div style="display:flex;gap:4px">
          <button class="icon-btn" data-action="open-overlay" data-type="sortDropdown" type="button" aria-label="排序">${ICONS.sort}</button>
          <button class="text-action-btn" data-action="toggle-bm-batch" type="button">${state.bmBatchMode ? '完成' : '编辑'}</button>
        </div>
      </header>

      <div class="scroll-body">
        <div class="filter-bar">
          <div class="filter-pills">
            <button class="filter-pill ${state.bmFilter === 'all' ? 'active' : ''}" data-action="bm-filter" data-filter="all" type="button">全部 (${state.bookmarks.length})</button>
            <button class="filter-pill ${state.bmFilter === 'bookmark' ? 'active' : ''}" data-action="bm-filter" data-filter="bookmark" type="button">书签</button>
            <button class="filter-pill ${state.bmFilter === 'note' ? 'active' : ''}" data-action="bm-filter" data-filter="note" type="button">划线与笔记</button>
          </div>
          <span style="font-size:11.5px;color:var(--ink-3)">${sortLabels[state.bmSort] || '最近添加'}</span>
        </div>

        ${
          state.bmBatchMode
            ? `<div class="toggle-row" style="margin-bottom:12px">
                <span style="font-size:12.5px">已选 ${state.bmSelectedIds.length} 项</span>
                <div style="display:flex;gap:8px">
                  <button class="btn-secondary" data-action="bm-export" type="button">导出</button>
                  <button class="btn-primary" style="background:#dc2626" data-action="bm-delete-selected" type="button">删除所选</button>
                </div>
              </div>`
            : ''
        }

        ${
          list
            .map((bm) => {
              const isSelected = state.bmSelectedIds.includes(bm.id);
              return `
            <div class="bm-card ${isSelected ? 'selected' : ''}" data-action="bm-click" data-bm-id="${bm.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px">
                <span style="font-size:12px;font-weight:700;color:var(--ink)">${escapeHtml(bm.chapterTitle)} · ${escapeHtml(bm.pageLabel)}</span>
                <span class="nick-badge">${escapeHtml(bm.tag)}</span>
              </div>
              <div style="font-family:var(--font-serif);font-size:13px;line-height:1.55;color:var(--ink-2);margin-bottom:6px">${escapeHtml(bm.excerpt)}</div>
              ${
                bm.note
                  ? `<div style="padding:7px 10px;border-radius:8px;background:var(--primary-soft);color:var(--primary);font-size:12px;margin-bottom:6px">${escapeHtml(bm.note)}</div>`
                  : ''
              }
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--ink-3)">
                <span>${escapeHtml(bm.timeLabel)} · 进度 ${bm.progress}%</span>
                <span style="color:var(--primary);font-weight:600">${state.bmBatchMode ? (isSelected ? '✓ 已选中' : '点击选择') : '跳转阅读 →'}</span>
              </div>
            </div>`;
            })
            .join('') || '<div class="scope-banner">暂无书签记录，进入阅读页点击文字即可划线或添加书签</div>'
        }
      </div>

      ${renderTabBar('bookmarks')}
    `;
  }

  function renderProfileView() {
    const u = DATA.user;
    const maxMin = Math.max(...u.weeklyBars.map((d) => d.min));
    const maxWave = Math.max(...u.hourlyWaveform);

    return `
      ${renderStatusBar()}
      <header class="subpage-header">
        <button class="icon-btn" data-action="nav" data-view="home" type="button" aria-label="返回">${ICONS.back}</button>
        <span class="subpage-title">个人中心</span>
        <span style="width:34px"></span>
      </header>

      <div class="scroll-body">
        <div class="profile-card">
          <div style="display:flex;align-items:center;gap:12px">
            <div class="avatar-btn" style="width:46px;height:46px;font-size:18px;display:grid;place-items:center">${u.name[0]}</div>
            <div style="flex:1">
              <div style="display:flex;align-items:center;gap:8px">
                <span style="font-size:17px;font-weight:700">${escapeHtml(u.name)}</span>
                <span class="nick-badge">${escapeHtml(u.badge)}</span>
              </div>
              <div style="font-size:12px;color:var(--ink-3);margin-top:3px">最长连续 ${u.longestStreak} 天 · 专注经典文学精读</div>
            </div>
          </div>
          <div class="stats-3">
            <div><div style="font-size:17px;font-weight:700">${u.streakDays} 天</div><div style="font-size:11px;color:var(--ink-3)">连续阅读</div></div>
            <div><div style="font-size:17px;font-weight:700">${u.finishedCount} 本</div><div style="font-size:11px;color:var(--ink-3)">已读完</div></div>
            <div><div style="font-size:17px;font-weight:700">${u.totalHours} h</div><div style="font-size:11px;color:var(--ink-3)">累计时长</div></div>
          </div>
        </div>

        <div class="viz-split">
          <div class="profile-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:12.5px;font-weight:700">本周阅读时长</span>
              <span class="delta-tag">${u.weeklyDelta}</span>
            </div>
            <div style="font-size:18px;font-weight:700;margin-top:4px">${u.weeklyHours} 小时</div>
            <div style="font-size:10.5px;color:var(--ink-3)">日均 ${u.dailyAvgMin} 分钟</div>
            <div class="bars-7">
              ${u.weeklyBars
                .map((d) => {
                  const h = Math.max(8, Math.round((d.min / maxMin) * 44));
                  return `<div class="bar-col"><div class="bar-fill ${d.today ? 'today' : ''}" style="height:${h}px" title="${d.min} 分钟"></div><span>${d.day}</span></div>`;
                })
                .join('')}
            </div>
          </div>

          <div class="profile-card">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span style="font-size:12.5px;font-weight:700">本月打卡</span>
              <span style="font-size:11px;color:var(--primary);font-weight:700">${u.monthCheckins}/${u.monthTotal}</span>
            </div>
            <div style="font-size:10.5px;color:var(--ink-3);margin-top:4px">打卡热力图 · 12月</div>
            <div class="heatmap-grid">
              ${u.heatmap
                .map((lvl) => `<div class="heat-cell ${lvl ? 'l' + lvl : ''}"></div>`)
                .join('')}
            </div>
          </div>
        </div>

        <div class="profile-card">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="font-size:13px;font-weight:700">24 小时阅读偏好时段</span>
            <span style="font-size:11px;color:var(--primary);font-weight:600">夜间峰值 20:00–22:00</span>
          </div>
          <div class="wave-bars">
            ${u.hourlyWaveform
              .map((v, i) => {
                const h = Math.max(4, Math.round((v / maxWave) * 26));
                const peak = i >= 19 && i <= 22;
                return `<div class="wave-bar ${peak ? 'peak' : ''}" style="height:${h}px" title="${i}:00"></div>`;
              })
              .join('')}
          </div>
        </div>

        <div class="profile-card" style="padding:4px 14px">
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid var(--border);cursor:pointer" data-action="open-reader-font">
            <span style="font-size:13.5px;font-weight:600">阅读主题与字号</span>
            <span style="font-size:12.5px;color:var(--ink-3)">${themeName(state.theme)} · ${state.fontSize}pt ›</span>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:12px 0">
            <div>
              <div style="font-size:13.5px;font-weight:600">人物回顾防剧透</div>
              <div style="font-size:11px;color:var(--ink-3);margin-top:2px">仅展示当前阅读进度前的人物事件</div>
            </div>
            <button class="switch ${state.spoilerGuard ? 'on' : ''}" data-action="toggle-spoiler-guard" type="button" aria-label="人物回顾防剧透开关"></button>
          </div>
        </div>
      </div>

      ${renderTabBar('profile')}
    `;
  }

  function themeName(key) {
    return { white: '护眼纯白', gray: '柔和浅灰', green: '淡雅护眼', dark: '夜间深色' }[key] || '护眼纯白';
  }

  function fontFamilyCss(key) {
    if (key === 'sans') return '-apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", sans-serif';
    if (key === 'round') return '"SF Pro Rounded", "Hiragino Maru Gothic ProN", "PingFang SC", sans-serif';
    return '"Noto Serif SC", "Songti SC", "STSong", Georgia, serif';
  }

  function renderReaderView() {
    const ch = getActiveChapter();
    const isTool = (tab) => state.overlay && state.overlay.type === 'tool' && state.overlay.tab === tab;
    const isCurrentBookmarked = state.bookmarks.some(
      (b) => b.chapterId === state.chapterId && Math.abs((b.progress || 0) - state.progress) <= 4
    );

    const nextChapter = DATA.chapters.find((c) => c.id === state.chapterId + 1);

    return `
      <div class="reader-screen theme-${state.theme}">
        ${renderStatusBar()}
        <header class="reader-topbar">
          <button class="icon-btn" data-action="reader-back" type="button" aria-label="返回">${ICONS.back}</button>
          <span style="font-size:12.5px;font-weight:600;color:var(--reader-ink);max-width:140px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(getActiveBook().title)}</span>
          <div class="reader-topbar-right">
            <button class="icon-btn" data-action="open-overlay" data-type="roster" type="button" title="人物图鉴">${ICONS.roster}</button>
            <button class="icon-btn ${isCurrentBookmarked ? 'active' : ''}" data-action="quick-bookmark" type="button" title="添加/查看书签">${ICONS.bookmark}</button>
            <button class="icon-btn" data-action="nav" data-view="profile" type="button" title="个人中心">${ICONS.user}</button>
            <button class="icon-btn" data-action="open-overlay" data-type="share" type="button" title="分享">${ICONS.share}</button>
            <button class="icon-btn" data-action="open-overlay" data-type="more" type="button" title="更多">${ICONS.more}</button>
          </div>
        </header>

        <div id="readerScroll" class="reader-scroll" style="font-size:${state.fontSize}px;line-height:${state.lineHeight};font-family:${fontFamilyCss(state.fontFamily)}">
          <h1 class="chapter-heading">${escapeHtml(ch.title)}</h1>
          ${ch.paragraphs
            .map((p, idx) => {
              const key = `${ch.id}-${idx}`;
              const inner = linkifyParagraphText(p);
              const wrapped = state.highlights[key] ? `<span class="hl-mark">${inner}</span>` : inner;
              return `<p class="novel-para" data-action="para-tap" data-para-idx="${idx}">${wrapped}</p>`;
            })
            .join('')}

          <div class="chapter-end-card">
            <div>
              <div class="chapter-end-label">${nextChapter ? '下一章' : '已是最后一章示例'}</div>
              <div class="chapter-end-title">${escapeHtml(nextChapter ? nextChapter.title : ch.title)}</div>
            </div>
            ${
              nextChapter
                ? `<button class="btn-primary" data-action="jump-chapter" data-chapter-id="${nextChapter.id}" type="button">继续阅读 →</button>`
                : `<button class="btn-secondary" data-action="jump-chapter" data-chapter-id="1" type="button">回到第一章</button>`
            }
          </div>
        </div>

        <footer class="reader-bottombar" aria-label="阅读器工具栏">
          <button class="icon-btn ${isTool('toc') ? 'active' : ''}" data-action="toggle-tool" data-tab="toc" type="button" title="目录">${ICONS.toc}</button>
          <button class="icon-btn ${isTool('comments') ? 'active' : ''}" data-action="toggle-tool" data-tab="comments" type="button" title="书评与讨论">${ICONS.comment}</button>
          <button class="icon-btn ${isTool('position') ? 'active' : ''}" data-action="toggle-tool" data-tab="position" type="button" title="阅读位置">${ICONS.position}</button>
          <button class="icon-btn ${isTool('brightness') ? 'active' : ''}" data-action="toggle-tool" data-tab="brightness" type="button" title="屏幕亮度与背景">${ICONS.sun}</button>
          <button class="icon-btn ${isTool('font') ? 'active' : ''}" data-action="toggle-tool" data-tab="font" type="button" title="字号与排版">${ICONS.font}</button>
        </footer>
      </div>
    `;
  }

  function renderOverlays() {
    const root = document.getElementById('overlayRoot');
    if (!root) return;
    const ov = state.overlay;
    if (!ov) {
      root.className = 'overlay-root';
      root.setAttribute('aria-hidden', 'true');
      root.innerHTML = '';
      return;
    }

    root.className = 'overlay-root open';
    root.setAttribute('aria-hidden', 'false');
    const isDark = state.theme === 'dark';

    if (ov.type === 'char') {
      const char = getCharacterById(ov.charId);
      const isCh1Guard = state.spoilerGuard && state.chapterId === 1;
      const visibleEvents = isCh1Guard
        ? char.events.filter((e) => !e.isSpoilerBeyondCh1 && e.chapter <= 1)
        : char.events;
      const hiddenCount = char.events.length - visibleEvents.length;

      root.innerHTML = `
        <div class="scrim" data-action="close-overlay"></div>
        <div class="char-modal" role="dialog" aria-label="人物防剧透名片">
          <div class="modal-top-row">
            <span class="modal-pill">${state.spoilerGuard ? '防剧透保护 · 安全' : '剧透保护已关闭'}</span>
            <button class="close-circle" data-action="close-overlay" type="button" aria-label="关闭">✕</button>
          </div>
          <h2 class="char-name">${escapeHtml(char.fullName)}</h2>
          <div class="char-subrow">
            <span class="nick-badge">${escapeHtml(char.nick)}</span>
            <span class="role-txt">${escapeHtml(char.role)}</span>
          </div>

          <div class="section-bar"><span class="section-bar-title">人物概述（无剧透）</span></div>
          <div class="bio-card">${escapeHtml(char.bio)}</div>

          <div class="section-bar"><span class="section-bar-title">已发生剧情事件（至第 ${state.chapterId} 章）</span></div>
          ${
            visibleEvents
              .map(
                (ev) => `
              <div class="event-card">
                <div>
                  <div class="event-ch">${escapeHtml(ev.title)}</div>
                  <div class="event-desc">${escapeHtml(ev.desc)}</div>
                </div>
                <button class="pill-btn" data-action="jump-chapter" data-chapter-id="${ev.quoteTargetChapter}" type="button">跳转原文</button>
              </div>`
              )
              .join('') || '<div class="scope-banner">该人物核心事件将在后续章节正式登场，当前已为你隐藏。</div>'
          }

          <div class="scope-banner">
            ${
              hiddenCount > 0
                ? `已屏蔽后续第 2 章及以后的 ${hiddenCount} 条剧情事件（可在个人中心关闭防剧透）`
                : escapeHtml(char.spoilerFreeScope)
            }
          </div>
        </div>
      `;
      return;
    }

    if (ov.type === 'roster') {
      root.innerHTML = `
        <div class="scrim" data-action="close-overlay"></div>
        <div class="bottom-sheet ${isDark ? 'dark' : ''}">
          <div class="sheet-handle"></div>
          <div class="sheet-hdr">
            <span class="sheet-title">本卷出场人物图鉴（10 位）</span>
            <button class="close-circle" data-action="close-overlay" type="button">✕</button>
          </div>
          <div style="overflow-y:auto;display:flex;flex-direction:column;gap:8px;padding-bottom:8px">
            ${DATA.characters
              .map(
                (c) => `
              <div class="event-card" style="cursor:pointer;background:var(--surface-muted);border-color:var(--border)" data-action="open-char" data-char-id="${c.id}">
                <div style="min-width:0">
                  <div style="font-size:13.5px;font-weight:700;color:var(--ink)">${escapeHtml(c.fullName)}</div>
                  <div style="font-size:11.5px;color:var(--ink-3);margin-top:2px">${escapeHtml(c.nick)} · ${escapeHtml(c.role)}</div>
                </div>
                <span class="pill-btn">查看名片</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
      `;
      return;
    }

    if (ov.type === 'selection') {
      const ch = getActiveChapter();
      const key = `${ch.id}-${ov.paraIdx}`;
      const isMarked = !!state.highlights[key];
      root.innerHTML = `
        <div class="scrim light" data-action="close-overlay"></div>
        <div class="selection-bar" role="toolbar" aria-label="段落操作">
          <button data-action="toggle-highlight" data-para-idx="${ov.paraIdx}" type="button">${isMarked ? '取消划线' : '划线'}</button>
          <button data-action="open-note-modal" data-para-idx="${ov.paraIdx}" type="button">写笔记</button>
          <button data-action="open-overlay" data-type="roster" type="button">人物回顾</button>
          <button data-action="close-overlay" type="button">取消</button>
        </div>
      `;
      return;
    }

    if (ov.type === 'noteModal') {
      root.innerHTML = `
        <div class="scrim" data-action="close-overlay"></div>
        <div class="bottom-sheet ${isDark ? 'dark' : ''}">
          <div class="sheet-handle"></div>
          <div class="sheet-hdr">
            <span class="sheet-title">添加阅读笔记</span>
            <button class="close-circle" data-action="close-overlay" type="button">✕</button>
          </div>
          <div class="bio-card" style="margin-bottom:10px;max-height:76px;overflow:hidden">${escapeHtml(ov.snippet)}</div>
          <textarea id="noteInput" class="note-textarea" placeholder="写下你的想法、人物对比或阅读批注..."></textarea>
          <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:12px">
            <button class="btn-secondary" data-action="close-overlay" type="button">取消</button>
            <button class="btn-primary" data-action="save-note" data-para-idx="${ov.paraIdx}" type="button">保存笔记</button>
          </div>
        </div>
      `;
      return;
    }

    if (ov.type === 'share') {
      root.innerHTML = `
        <div class="scrim" data-action="close-overlay"></div>
        <div class="bottom-sheet ${isDark ? 'dark' : ''}">
          <div class="sheet-handle"></div>
          <div class="sheet-hdr">
            <span class="sheet-title">分享当前章句</span>
            <button class="close-circle" data-action="close-overlay" type="button">✕</button>
          </div>
          <div class="bio-card" style="font-family:var(--font-serif)">“阿历克赛·费多罗维奇·卡拉马佐夫是我县地主费多尔·巴夫洛维奇·卡拉马佐夫的第三个儿子。”<div style="margin-top:6px;font-size:11px;color:var(--ink-3)">——《卡拉马佐夫兄弟》· QuietRead 静读</div></div>
          <div class="share-grid">
            <button class="share-ch" data-action="do-share" data-channel="微信好友" type="button"><div class="share-badge" style="background:#e7f8ed;color:#16a34a">微</div>微信好友</button>
            <button class="share-ch" data-action="do-share" data-channel="朋友圈" type="button"><div class="share-badge" style="background:#eef2ff;color:#3b5bdb">圈</div>朋友圈</button>
            <button class="share-ch" data-action="do-share" data-channel="微博" type="button"><div class="share-badge" style="background:#fef2f2;color:#dc2626">博</div>微博</button>
            <button class="share-ch" data-action="do-share" data-channel="卡片图片" type="button"><div class="share-badge" style="background:#f3f4f6;color:#374151">图</div>保存卡片</button>
          </div>
        </div>
      `;
      return;
    }

    if (ov.type === 'more') {
      root.innerHTML = `
        <div class="scrim light" data-action="close-overlay"></div>
        <div class="more-popover">
          <button class="more-item" data-action="quick-bookmark" type="button">添加本章书签</button>
          <button class="more-item" data-action="nav" data-view="bookmarks" type="button">查看书签与划线</button>
          <button class="more-item" data-action="toggle-auto-scroll" type="button">${state.autoScroll ? '停止自动阅读' : '开启自动阅读'}</button>
          <button class="more-item" data-action="nav" data-view="shelf" type="button">返回全部书籍</button>
        </div>
      `;
      return;
    }

    if (ov.type === 'sortDropdown') {
      const opts = [
        { id: 'added', label: '最近添加' },
        { id: 'read', label: '最近阅读' },
        { id: 'fav', label: '最近收藏' },
        { id: 'updated', label: '最近更新' }
      ];
      root.innerHTML = `
        <div class="scrim light" data-action="close-overlay"></div>
        <div class="sort-dropdown">
          ${opts
            .map(
              (o) => `
            <button class="sort-opt ${state.bmSort === o.id ? 'active' : ''}" data-action="set-bm-sort" data-sort="${o.id}" type="button">
              <span>${o.label}</span>
              <span>${state.bmSort === o.id ? '✓' : ''}</span>
            </button>`
            )
            .join('')}
        </div>
      `;
      return;
    }

    if (ov.type === 'tool') {
      root.innerHTML = `
        <div class="scrim light" data-action="close-overlay"></div>
        <div class="bottom-sheet above-toolbar ${isDark ? 'dark' : ''}">
          <div class="sheet-handle"></div>
          ${renderToolSheetBody(ov.tab)}
        </div>
      `;
      bindSliderLiveListeners();
    }
  }

  function renderToolSheetBody(tab) {
    if (tab === 'toc') {
      const list = state.tocAsc ? DATA.chapters : DATA.chapters.slice().reverse();
      return `
        <div class="sheet-hdr">
          <span class="sheet-title">目录（${DATA.chapters.length} 章）</span>
          <button class="pill-btn" data-action="toggle-toc-order" type="button">${state.tocAsc ? '正序 ↓' : '倒序 ↑'}</button>
        </div>
        <div style="overflow-y:auto;display:flex;flex-direction:column;gap:6px">
          ${list
            .map(
              (c) => `
            <button class="event-card" style="width:100%;text-align:left;cursor:pointer;background:${c.id === state.chapterId ? 'var(--primary-soft)' : 'transparent'};border-color:${c.id === state.chapterId ? 'var(--primary)' : 'var(--border)'}" data-action="jump-chapter" data-chapter-id="${c.id}" type="button">
              <div>
                <div style="font-size:11px;color:var(--ink-3)">${escapeHtml(c.vol)}</div>
                <div style="font-size:13.5px;font-weight:${c.id === state.chapterId ? '700' : '500'};color:${c.id === state.chapterId ? 'var(--primary)' : 'inherit'};margin-top:2px">${escapeHtml(c.title)}</div>
              </div>
              <span style="font-size:11px;color:var(--ink-3);white-space:nowrap">${escapeHtml(c.pages)}</span>
            </button>`
            )
            .join('')}
        </div>
      `;
    }

    if (tab === 'comments') {
      const visible = state.comments
        .filter((c) => !state.hideSpoilers || !c.spoiler)
        .slice()
        .sort((a, b) => (state.commentSort === 'hot' ? b.likes - a.likes : 0));

      return `
        <div class="sheet-hdr">
          <span class="sheet-title">章节书评 (${visible.length})</span>
          <div style="display:flex;gap:6px;align-items:center">
            <button class="pill-btn" data-action="toggle-comment-sort" type="button">${state.commentSort === 'hot' ? '按热门' : '按最新'}</button>
            <button class="pill-btn" data-action="toggle-comment-spoiler" type="button">${state.hideSpoilers ? '已屏蔽剧透' : '显示剧透'}</button>
          </div>
        </div>
        <div style="overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
          ${visible
            .map(
              (c) => `
            <div style="padding:10px 12px;border-radius:12px;border:1px solid var(--border)">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px">
                <div style="display:flex;align-items:center;gap:7px">
                  <span style="width:22px;height:22px;border-radius:50%;background:var(--primary-soft);color:var(--primary);font-size:11px;font-weight:700;display:grid;place-items:center">${escapeHtml(c.avatar)}</span>
                  <span style="font-size:12.5px;font-weight:600">${escapeHtml(c.author)}</span>
                  ${c.spoiler ? '<span class="nick-badge" style="background:#fee2e2;color:#dc2626">含剧透</span>' : ''}
                </div>
                <span style="font-size:11px;color:var(--ink-3)">${escapeHtml(c.time)}</span>
              </div>
              <div style="font-size:12.5px;line-height:1.5;margin-bottom:6px">${escapeHtml(c.body)}</div>
              ${(c.replies || []).map((r) => `<div style="padding:5px 8px;border-radius:6px;background:var(--surface-muted);font-size:11.5px;margin-bottom:5px">回复：${escapeHtml(r)}</div>`).join('')}
              <div style="display:flex;gap:12px;font-size:11.5px">
                <button class="text-action-btn" style="padding:0;font-size:11.5px;color:${c.liked ? 'var(--primary)' : 'var(--ink-3)'}" data-action="like-comment" data-comment-id="${c.id}" type="button">👍 ${c.likes}</button>
              </div>
            </div>`
            )
            .join('')}
        </div>
        <div style="display:flex;gap:8px;align-items:center">
          <input id="commentInput" type="text" placeholder="发表你的阅读感想..." style="flex:1;height:36px;padding:0 12px;border-radius:18px;border:1px solid var(--border);background:var(--surface-muted);color:var(--ink);font-size:12.5px;outline:none" />
          <button class="btn-primary" data-action="post-comment" type="button">发布</button>
        </div>
      `;
    }

    if (tab === 'position') {
      const ch = getActiveChapter();
      return `
        <div class="sheet-hdr">
          <span class="sheet-title">阅读位置与进度</span>
          <span id="posPctLabel" style="font-size:13px;font-weight:700;color:var(--primary)">${state.progress}% · ${escapeHtml(ch.pages)}</span>
        </div>
        <div style="padding:6px 10px 14px">
          <input id="positionSlider" class="gradient-slider" type="range" min="0" max="100" value="${state.progress}" aria-label="阅读进度" />
        </div>
        <div class="seg-row cols-3" style="margin-bottom:6px">
          <button class="chip-btn" data-action="step-chapter" data-dir="-1" type="button">← 上一章</button>
          <button class="chip-btn" data-action="quick-bookmark" type="button">标记此页</button>
          <button class="chip-btn" data-action="step-chapter" data-dir="1" type="button">下一章 →</button>
        </div>
      `;
    }

    if (tab === 'brightness') {
      const themes = [
        { id: 'white', label: '护眼纯白', bg: '#ffffff', color: '#23262e' },
        { id: 'gray', label: '柔和浅灰', bg: '#f1f3f6', color: '#23262e' },
        { id: 'green', label: '淡雅护眼', bg: '#e8f0e6', color: '#222c24' },
        { id: 'dark', label: '夜间深色', bg: '#161922', color: '#e2e8f0' }
      ];
      return `
        <div class="sheet-hdr">
          <span class="sheet-title">屏幕亮度与阅读背景</span>
          <span id="brightPctLabel" style="font-size:13px;font-weight:700;color:var(--primary)">${state.followSystem ? '自动' : state.brightness + '%'}</span>
        </div>
        <div style="display:flex;align-items:center;gap:12px;padding:4px 8px 14px">
          <span style="opacity:0.55">${ICONS.sun}</span>
          <input id="brightnessSlider" class="gradient-slider" type="range" min="15" max="100" value="${state.brightness}" aria-label="屏幕亮度" />
          <span>${ICONS.sun}</span>
        </div>
        <div class="toggle-row">
          <span style="font-size:13px;font-weight:500">跟随系统亮度</span>
          <button class="switch ${state.followSystem ? 'on' : ''}" data-action="toggle-follow-system" type="button" aria-label="跟随系统亮度"></button>
        </div>
        <div class="seg-row cols-4" style="margin-bottom:4px">
          ${themes
            .map(
              (t) => `
            <button class="theme-swatch-btn ${state.theme === t.id ? 'active' : ''}" style="background:${t.bg};color:${t.color}" data-action="set-theme" data-theme="${t.id}" type="button">${t.label}</button>`
            )
            .join('')}
        </div>
      `;
    }

    if (tab === 'font') {
      const dots = FONT_STEPS.map(
        (s) =>
          `<span style="display:inline-block;width:5px;height:5px;border-radius:50%;margin:0 2px;background:${s === state.fontSize ? '#3b5bdb' : '#cbd5e1'}"></span>`
      ).join('');

      return `
        <div class="sheet-hdr">
          <span class="sheet-title">字号与排版设置</span>
          <button class="text-action-btn" style="font-size:12.5px" data-action="reset-typography" type="button">恢复默认</button>
        </div>
        <div class="seg-row cols-3" style="align-items:center">
          <button class="chip-btn" data-action="step-font" data-dir="-1" type="button">A-</button>
          <div style="text-align:center">
            <div style="font-size:14px;font-weight:700;color:var(--primary)">${state.fontSize} pt</div>
            <div style="line-height:8px">${dots}</div>
          </div>
          <button class="chip-btn" data-action="step-font" data-dir="1" type="button">A+</button>
        </div>
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
          <span style="font-size:12px;color:var(--ink-3);width:32px">行距</span>
          <div class="seg-row cols-3" style="flex:1;margin:0">
            <button class="chip-btn ${state.lineHeight === 1.3 ? 'active' : ''}" data-action="set-lh" data-lh="1.3" type="button">紧凑 1.3×</button>
            <button class="chip-btn ${state.lineHeight === 1.5 ? 'active' : ''}" data-action="set-lh" data-lh="1.5" type="button">舒适 1.5×</button>
            <button class="chip-btn ${state.lineHeight === 1.8 ? 'active' : ''}" data-action="set-lh" data-lh="1.8" type="button">宽松 1.8×</button>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <span style="font-size:12px;color:var(--ink-3);width:32px">字体</span>
          <div class="seg-row cols-3" style="flex:1;margin:0">
            <button class="chip-btn ${state.fontFamily === 'serif' ? 'active' : ''}" data-action="set-ff" data-ff="serif" type="button">思源宋体</button>
            <button class="chip-btn ${state.fontFamily === 'sans' ? 'active' : ''}" data-action="set-ff" data-ff="sans" type="button">思源黑体</button>
            <button class="chip-btn ${state.fontFamily === 'round' ? 'active' : ''}" data-action="set-ff" data-ff="round" type="button">系统圆体</button>
          </div>
        </div>
      `;
    }
    return '';
  }

  function bindSliderLiveListeners() {
    const posSlider = document.getElementById('positionSlider');
    if (posSlider) {
      posSlider.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        state.progress = val;
        const lbl = document.getElementById('posPctLabel');
        if (lbl) lbl.textContent = `${val}% · ${getActiveChapter().pages}`;
        const scroller = document.getElementById('readerScroll');
        if (scroller) {
          const maxScroll = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
          scroller.scrollTop = (val / 100) * maxScroll;
        }
      });
      posSlider.addEventListener('change', () => saveState());
    }

    const brightSlider = document.getElementById('brightnessSlider');
    if (brightSlider) {
      brightSlider.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        state.followSystem = false;
        state.brightness = val;
        const lbl = document.getElementById('brightPctLabel');
        if (lbl) lbl.textContent = `${val}%`;
        applyBrightness();
      });
      brightSlider.addEventListener('change', () => {
        saveState();
        renderOverlays();
      });
    }
  }

  function bindSearchListeners() {
    const homeInput = document.getElementById('homeSearchInput');
    if (homeInput) {
      homeInput.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.homeSearch = e.target.value;
        render();
        const next = document.getElementById('homeSearchInput');
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }

    const shelfInput = document.getElementById('shelfSearchInput');
    if (shelfInput) {
      shelfInput.addEventListener('input', (e) => {
        const pos = e.target.selectionStart;
        state.shelfSearch = e.target.value;
        render();
        const next = document.getElementById('shelfSearchInput');
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });
    }
  }

  function render() {
    applyBrightness();
    const vc = document.getElementById('viewContainer');
    if (!vc) return;

    if (state.view === 'home') vc.innerHTML = renderHomeView();
    else if (state.view === 'shelf') vc.innerHTML = renderShelfView();
    else if (state.view === 'bookmarks') vc.innerHTML = renderBookmarksView();
    else if (state.view === 'profile') vc.innerHTML = renderProfileView();
    else if (state.view === 'reader') vc.innerHTML = renderReaderView();

    renderOverlays();
    bindSearchListeners();
  }

  // Unified delegated click handler
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    const action = target.dataset.action;

    if (action === 'nav') {
      e.stopPropagation();
      stopAutoScroll();
      state.view = target.dataset.view;
      state.overlay = null;
      saveState();
      render();
      return;
    }

    if (action === 'open-reader') {
      e.stopPropagation();
      openReader(target.dataset.bookId, Number(target.dataset.chapterId) || 1);
      return;
    }

    if (action === 'reader-back') {
      stopAutoScroll();
      state.view = state.prevView || 'home';
      state.overlay = null;
      saveState();
      render();
      return;
    }

    if (action === 'open-char') {
      e.stopPropagation();
      state.overlay = { type: 'char', charId: target.dataset.charId };
      renderOverlays();
      return;
    }

    if (action === 'para-tap') {
      const idx = Number(target.dataset.paraIdx);
      const ch = getActiveChapter();
      const snippet = (ch.paragraphs[idx] || '').slice(0, 86) + '……';
      state.overlay = { type: 'selection', paraIdx: idx, snippet };
      renderOverlays();
      return;
    }

    if (action === 'toggle-highlight') {
      const idx = Number(target.dataset.paraIdx);
      const ch = getActiveChapter();
      const key = `${ch.id}-${idx}`;
      if (state.highlights[key]) {
        delete state.highlights[key];
        showToast('已取消该段划线');
      } else {
        const excerpt = `“${(ch.paragraphs[idx] || '').slice(0, 68)}……”`;
        state.highlights[key] = { text: excerpt };
        state.bookmarks.unshift({
          id: 'bm-' + Date.now(),
          bookId: state.activeBookId,
          type: 'note',
          chapterId: ch.id,
          chapterTitle: ch.shortTitle || ch.title,
          pageLabel: `第 ${idx + 1} 段`,
          timeLabel: '刚刚',
          excerpt,
          note: '',
          tag: '划线笔记',
          progress: state.progress,
          addedTs: Date.now(),
          readTs: Date.now(),
          favTs: Date.now(),
          updatedTs: Date.now()
        });
        showToast('已划线并同步至书签笔记');
      }
      state.overlay = null;
      saveState();
      render();
      return;
    }

    if (action === 'open-note-modal') {
      const idx = Number(target.dataset.paraIdx);
      const ch = getActiveChapter();
      const snippet = (ch.paragraphs[idx] || '').slice(0, 88) + '……';
      state.overlay = { type: 'noteModal', paraIdx: idx, snippet };
      renderOverlays();
      return;
    }

    if (action === 'save-note') {
      const idx = Number(target.dataset.paraIdx);
      const ch = getActiveChapter();
      const input = document.getElementById('noteInput');
      const noteText = input ? input.value.trim() : '';
      if (!noteText) {
        showToast('请输入笔记内容');
        return;
      }
      const key = `${ch.id}-${idx}`;
      const excerpt = `“${(ch.paragraphs[idx] || '').slice(0, 64)}……”`;
      state.highlights[key] = { text: excerpt };
      state.bookmarks.unshift({
        id: 'bm-' + Date.now(),
        bookId: state.activeBookId,
        type: 'note',
        chapterId: ch.id,
        chapterTitle: ch.shortTitle || ch.title,
        pageLabel: `第 ${idx + 1} 段`,
        timeLabel: '刚刚',
        excerpt,
        note: `备注：${noteText}`,
        tag: '带备注书签',
        progress: state.progress,
        addedTs: Date.now(),
        readTs: Date.now(),
        favTs: Date.now(),
        updatedTs: Date.now()
      });
      state.overlay = null;
      saveState();
      render();
      showToast('已保存阅读笔记');
      return;
    }

    if (action === 'quick-bookmark') {
      const ch = getActiveChapter();
      const excerpt = `“${(ch.paragraphs[0] || '').slice(0, 64)}……”`;
      state.bookmarks.unshift({
        id: 'bm-' + Date.now(),
        bookId: state.activeBookId,
        type: 'bookmark',
        chapterId: ch.id,
        chapterTitle: ch.shortTitle || ch.title,
        pageLabel: ((ch.pages || '').split('–')[0].replace(/页/g, '').trim() || '第 1') + ' 页',
        timeLabel: '刚刚',
        excerpt,
        note: '',
        tag: '阅读书签',
        progress: state.progress,
        addedTs: Date.now(),
        readTs: Date.now(),
        favTs: Date.now(),
        updatedTs: Date.now()
      });
      state.overlay = null;
      saveState();
      render();
      showToast('已在本页添加书签');
      return;
    }

    if (action === 'open-overlay') {
      state.overlay = { type: target.dataset.type };
      renderOverlays();
      return;
    }

    if (action === 'close-overlay') {
      state.overlay = null;
      renderOverlays();
      return;
    }

    if (action === 'toggle-tool') {
      const tab = target.dataset.tab;
      if (state.overlay && state.overlay.type === 'tool' && state.overlay.tab === tab) {
        state.overlay = null;
      } else {
        state.overlay = { type: 'tool', tab };
      }
      render();
      return;
    }

    if (action === 'jump-chapter') {
      const cid = Number(target.dataset.chapterId);
      const ch = DATA.chapters.find((c) => c.id === cid);
      if (ch) {
        state.chapterId = ch.id;
        state.progress = ch.progress;
        state.overlay = null;
        saveState();
        render();
        const scroller = document.getElementById('readerScroll');
        if (scroller) scroller.scrollTop = 0;
        showToast(`已跳转至 ${ch.title}`);
      }
      return;
    }

    if (action === 'step-chapter') {
      const dir = Number(target.dataset.dir);
      const nextId = Math.max(1, Math.min(DATA.chapters.length, state.chapterId + dir));
      if (nextId === state.chapterId) {
        showToast(dir < 0 ? '已经是第一章' : '已经是最后一章示例');
        return;
      }
      const ch = DATA.chapters.find((c) => c.id === nextId);
      if (ch) {
        state.chapterId = ch.id;
        state.progress = ch.progress;
        saveState();
        render();
      }
      return;
    }

    if (action === 'toggle-toc-order') {
      state.tocAsc = !state.tocAsc;
      renderOverlays();
      return;
    }

    if (action === 'toggle-comment-sort') {
      state.commentSort = state.commentSort === 'hot' ? 'new' : 'hot';
      renderOverlays();
      return;
    }

    if (action === 'toggle-comment-spoiler') {
      state.hideSpoilers = !state.hideSpoilers;
      saveState();
      renderOverlays();
      return;
    }

    if (action === 'like-comment') {
      const cid = target.dataset.commentId;
      const cm = state.comments.find((c) => c.id === cid);
      if (cm) {
        cm.liked = !cm.liked;
        cm.likes += cm.liked ? 1 : -1;
        saveState();
        renderOverlays();
      }
      return;
    }

    if (action === 'post-comment') {
      const inp = document.getElementById('commentInput');
      const val = inp ? inp.value.trim() : '';
      if (!val) {
        showToast('请先输入书评内容');
        return;
      }
      state.comments.unshift({
        id: 'c-' + Date.now(),
        author: DATA.user.name,
        avatar: DATA.user.name[0],
        time: '刚刚',
        body: val,
        likes: 1,
        liked: true,
        replies: [],
        spoiler: false
      });
      state.commentSort = 'new';
      saveState();
      renderOverlays();
      showToast('书评发布成功');
      return;
    }

    if (action === 'toggle-follow-system') {
      state.followSystem = !state.followSystem;
      applyBrightness();
      saveState();
      renderOverlays();
      return;
    }

    if (action === 'set-theme') {
      state.theme = target.dataset.theme;
      saveState();
      render();
      return;
    }

    if (action === 'step-font') {
      const dir = Number(target.dataset.dir);
      const idx = FONT_STEPS.indexOf(state.fontSize);
      const nextIdx = Math.max(0, Math.min(FONT_STEPS.length - 1, (idx === -1 ? 2 : idx) + dir));
      state.fontSize = FONT_STEPS[nextIdx];
      saveState();
      render();
      return;
    }

    if (action === 'set-lh') {
      state.lineHeight = Number(target.dataset.lh);
      saveState();
      render();
      return;
    }

    if (action === 'set-ff') {
      state.fontFamily = target.dataset.ff;
      saveState();
      render();
      return;
    }

    if (action === 'reset-typography') {
      state.fontSize = 16;
      state.lineHeight = 1.5;
      state.fontFamily = 'serif';
      saveState();
      render();
      showToast('已恢复默认排版设置');
      return;
    }

    if (action === 'do-share') {
      const chName = target.dataset.channel;
      state.overlay = null;
      renderOverlays();
      showToast(`已生成《卡拉马佐夫兄弟》书摘卡片，准备分享至${chName}`);
      return;
    }

    if (action === 'toggle-auto-scroll') {
      state.overlay = null;
      renderOverlays();
      toggleAutoScroll();
      return;
    }

    if (action === 'shelf-tab') {
      state.shelfTab = target.dataset.tab;
      render();
      return;
    }

    if (action === 'bm-filter') {
      state.bmFilter = target.dataset.filter;
      render();
      return;
    }

    if (action === 'set-bm-sort') {
      state.bmSort = target.dataset.sort;
      state.overlay = null;
      saveState();
      render();
      return;
    }

    if (action === 'toggle-bm-batch') {
      state.bmBatchMode = !state.bmBatchMode;
      state.bmSelectedIds = [];
      render();
      return;
    }

    if (action === 'bm-click') {
      const bmId = target.dataset.bmId;
      if (state.bmBatchMode) {
        const pos = state.bmSelectedIds.indexOf(bmId);
        if (pos === -1) state.bmSelectedIds.push(bmId);
        else state.bmSelectedIds.splice(pos, 1);
        render();
        return;
      }
      const bm = state.bookmarks.find((x) => x.id === bmId);
      if (bm) {
        bm.readTs = Date.now();
        openReader(bm.bookId || 'karamazov', bm.chapterId || 1);
      }
      return;
    }

    if (action === 'bm-delete-selected') {
      if (!state.bmSelectedIds.length) {
        showToast('请先选择需要删除的书签');
        return;
      }
      const delSet = new Set(state.bmSelectedIds);
      state.bookmarks = state.bookmarks.filter((b) => !delSet.has(b.id));
      state.bmSelectedIds = [];
      state.bmBatchMode = false;
      saveState();
      render();
      showToast('已删除所选书签');
      return;
    }

    if (action === 'bm-export') {
      const count = state.bmSelectedIds.length || state.bookmarks.length;
      state.bmBatchMode = false;
      state.bmSelectedIds = [];
      render();
      showToast(`已汇总导出 ${count} 条书签笔记`);
      return;
    }

    if (action === 'toggle-spoiler-guard') {
      state.spoilerGuard = !state.spoilerGuard;
      saveState();
      render();
      showToast(state.spoilerGuard ? '已开启人物回顾防剧透' : '已关闭防剧透限制（展示全事件）');
      return;
    }

    if (action === 'open-reader-font') {
      state.prevView = 'profile';
      state.view = 'reader';
      state.overlay = { type: 'tool', tab: 'font' };
      render();
      return;
    }
  });

  // Reset demo data button on desktop aside
  const resetBtn = document.getElementById('resetDemoBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      stopAutoScroll();
      state = cloneInitialState();
      saveState();
      render();
      showToast('已恢复默认演示状态');
    });
  }

  // Register PWA Service Worker when served via http/https
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  render();
})();
