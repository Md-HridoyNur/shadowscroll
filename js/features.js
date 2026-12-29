/* SHADOWSCROLL feature layer: search/filter, favorites, continue, recently
   updated, reader tools, random, recommendations, share/meta, PWA. */
(function () {
  var META = {
    'arcane-ascension': { genres: ['Fantasy', 'System', 'Academy'], status: 'Completed', updated: '2026-12-20' },
    'dont-report-that-bug': { genres: ['System', 'Comedy', 'Adventure'], status: 'Completed', updated: '2026-12-21' },
    'oriba': { genres: ['Martial Arts', 'Fantasy', 'Comedy'], status: 'Completed', updated: '2026-12-21' },
    'ash-of-the-fallen-sovereign': { genres: ['Regression', 'Empire', 'War'], status: 'Completed', updated: '2026-12-22' },
    'the-last-sanctuary': { genres: ['Post-Apocalyptic', 'Survival', 'Found Family'], status: 'Completed', updated: '2026-12-22' },
    'last-breath-reaper': { genres: ['Dark Fantasy', 'Demons', 'Action'], status: 'Completed', updated: '2026-12-23' },
    'cursed-monarch': { genres: ['Rebirth', 'Shadow Army', 'Revenge'], status: 'Completed', updated: '2026-12-23' },
    'the-last-monster-god': { genres: ['Dark Fantasy', 'Comedy', 'Found Family'], status: 'Completed', updated: '2026-12-24' },
    'level-up-on-credit': { genres: ['System', 'Comedy', 'Tower'], status: 'Completed', updated: '2026-12-24' },
    'golden-flash': { genres: ['Military', 'System', 'War'], status: 'Completed', updated: '2026-12-25' },
    'throw-the-spell-straight': { genres: ['Fantasy', 'Comedy', 'War'], status: 'Completed', updated: '2026-12-28' },
    'please-fight-me-fairly-god': { genres: ['System', 'Comedy', 'Action'], status: 'Completed', updated: '2026-12-28' },
    'the-sky-is-an-ocean': { genres: ['Fantasy', 'Adventure', 'Comedy'], status: 'Completed', updated: '2026-12-28' },
    'the-train-that-never-stops': { genres: ["Dark Fantasy", "Adventure", "Found Family"], status: 'Completed', updated: '2026-12-29' },
    'my-shadow-works-the-night-shift': { genres: ["Dark Fantasy", "Comedy", "Found Family"], status: 'Completed', updated: '2026-12-29' }
  };
  var FAV_KEY = 'shadowscroll-favorites';
  function meta(s) { return META[s.id] || { genres: ['Fantasy'], status: 'Completed', updated: '2026-12-28' }; }
  function favs() { try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); } catch (e) { return []; } }
  function isFav(id) { return favs().indexOf(id) >= 0; }
  window.ssToggleFav = function (id, btn) {
    var f = favs(), i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.push(id);
    localStorage.setItem(FAV_KEY, JSON.stringify(f));
    document.querySelectorAll('[data-fav="' + id + '"]').forEach(function (b) {
      b.textContent = isFav(id) ? '★ Favorited' : '☆ Favorite';
      b.classList.toggle('favOn', isFav(id));
    });
    applyFilter();
  };
  window.ssRandom = function () {
    var ids = Object.keys(SERIES);
    location.hash = '#/' + ids[Math.floor(Math.random() * ids.length)];
  };
  window.ssShare = function (title) {
    var data = { title: title + ' — SHADOWSCROLL', text: title + ' on SHADOWSCROLL. Every Shadow Has a Story.', url: location.href };
    if (navigator.share) { navigator.share(data).catch(function () {}); }
    else if (navigator.clipboard) {
      navigator.clipboard.writeText(data.url).then(function () { alert('Link copied!'); });
    }
  };
  function setMeta(title, desc, img) {
    document.title = title;
    var pairs = [['meta[name="description"]', desc], ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', desc], ['meta[property="og:image"]', img],
      ['meta[name="twitter:title"]', title], ['meta[name="twitter:description"]', desc],
      ['meta[name="twitter:image"]', img]];
    pairs.forEach(function (p) { var el = document.querySelector(p[0]); if (el && p[1]) el.setAttribute('content', p[1]); });
  }
  function favBtn(s) {
    return '<button class="btn small secondary' + (isFav(s.id) ? ' favOn' : '') + '" data-fav="' + s.id +
      '" onclick="event.preventDefault();ssToggleFav(\'' + s.id + '\',this)">' +
      (isFav(s.id) ? '★ Favorited' : '☆ Favorite') + '</button>';
  }
  function miniCard(s, note) {
    return '<a class="miniCard" href="#/' + s.id + '"><img loading="lazy" src="' + s.cover + '" alt="">' +
      '<span><strong>' + esc(s.title) + '</strong><small>' + esc(note || s.subtitle) + '</small></span></a>';
  }
  function applyFilter() {
    var q = (document.getElementById('ssSearch') || {}).value || '';
    var g = (document.getElementById('ssGenre') || {}).value || 'all';
    var st = (document.getElementById('ssStatus') || {}).value || 'all';
    var favOnly = document.getElementById('ssFavOnly') && document.getElementById('ssFavOnly').checked;
    q = q.trim().toLowerCase();
    var shown = 0;
    document.querySelectorAll('.seriesGrid .seriesCard').forEach(function (card) {
      var id = (card.getAttribute('href') || '').replace('#/', '');
      var s = SERIES[id]; if (!s) return;
      var m = meta(s);
      var hay = (s.title + ' ' + s.subtitle + ' ' + (s.badges || []).join(' ') + ' ' + m.genres.join(' ')).toLowerCase();
      var ok = (!q || hay.indexOf(q) >= 0) && (g === 'all' || m.genres.indexOf(g) >= 0) &&
        (st === 'all' || m.status === st) && (!favOnly || isFav(id));
      card.style.display = ok ? '' : 'none';
      if (ok) shown++;
    });
    var none = document.getElementById('ssNoResults');
    if (none) none.hidden = shown > 0;
  }
  window.ssApplyFilter = applyFilter;

  function enhanceLibrary() {
    var grid = document.querySelector('.seriesGrid');
    if (!grid || document.getElementById('ssTools')) return;
    var genres = {};
    Object.values(SERIES).forEach(function (s) { meta(s).genres.forEach(function (g) { genres[g] = 1; }); });
    var tools = document.createElement('div');
    tools.id = 'ssTools'; tools.className = 'ssTools';
    tools.innerHTML =
      '<input id="ssSearch" type="search" placeholder="Search series, genre, keyword…" oninput="ssApplyFilter()">' +
      '<select id="ssGenre" onchange="ssApplyFilter()"><option value="all">All genres</option>' +
      Object.keys(genres).sort().map(function (g) { return '<option>' + g + '</option>'; }).join('') + '</select>' +
      '<select id="ssStatus" onchange="ssApplyFilter()"><option value="all">All status</option><option>Completed</option><option>Ongoing</option></select>' +
      '<label class="ssCheck"><input type="checkbox" id="ssFavOnly" onchange="ssApplyFilter()"> ★ Favorites</label>' +
      '<button class="btn small" onclick="ssRandom()">🎲 Random Series</button>';
    grid.parentNode.insertBefore(tools, grid);
    var none = document.createElement('p');
    none.id = 'ssNoResults'; none.className = 'tagline'; none.hidden = true;
    none.textContent = 'No series matches. Try another search or clear the filters.';
    grid.parentNode.insertBefore(none, grid.nextSibling);

    /* Recently updated + Continue Reading + Favorites sections */
    var recent = Object.values(SERIES).slice().sort(function (a, b) {
      return meta(b).updated.localeCompare(meta(a).updated);
    }).slice(0, 6);
    var cont = Object.values(SERIES).map(function (s) { return { s: s, p: getProgress(s) }; })
      .filter(function (x) { return x.p && x.p.ep; });
    var favList = favs().map(function (id) { return SERIES[id]; }).filter(Boolean);
    var html = '<section class="ssSection"><h2>Recently Updated</h2><div class="miniGrid">' +
      recent.map(function (s) { return miniCard(s, s.total + ' episodes · ' + meta(s).status); }).join('') + '</div></section>';
    if (cont.length) {
      html += '<section class="ssSection"><h2>Continue Reading</h2><div class="miniGrid">' +
        cont.map(function (x) {
          return '<a class="miniCard" href="#/' + x.s.id + '/episode/' + x.p.ep + '"><img loading="lazy" src="' + x.s.cover +
            '" alt=""><span><strong>' + esc(x.s.title) + '</strong><small>Continue Ep. ' + x.p.ep + ' · Page ' + ((x.p.page || 0) + 1) + '</small></span></a>';
        }).join('') + '</div></section>';
    }
    if (favList.length) {
      html += '<section class="ssSection"><h2>★ Your Favorites</h2><div class="miniGrid">' +
        favList.map(function (s) { return miniCard(s); }).join('') + '</div></section>';
    }
    html += statsHTML(true);
    var sec = document.createElement('div'); sec.innerHTML = html;
    tools.parentNode.insertBefore(sec, tools);
    insertHero(tools);
    insertTopAndGenres(sec);

    /* Favorite button + genre/status line on each card */
    document.querySelectorAll('.seriesGrid .seriesCard').forEach(function (card) {
      var id = (card.getAttribute('href') || '').replace('#/', '');
      var s = SERIES[id]; if (!s) return;
      var m = meta(s);
      var metaEl = card.querySelector('.seriesMeta');
      if (metaEl && !metaEl.querySelector('.ssMeta')) {
        var d = document.createElement('div'); d.className = 'ssMeta';
        d.innerHTML = '<span>' + m.genres.join(' · ') + '</span><span class="ssStatus">' + m.status + ' · ' + s.total + ' eps</span>' + favBtn(s);
        metaEl.appendChild(d);
      }
    });
    setMeta('SHADOWSCROLL — Manhwa', 'SHADOWSCROLL: dark manhwa library. Every Shadow Has a Story.',
      'https://shadowscroll.vercel.app/assets/logo/shadowscroll-icon.webp');
  }

  function currentSeriesFromHash() {
    var m = location.hash.match(/^#\/([a-z0-9-]+)/);
    return m && SERIES[m[1]] ? SERIES[m[1]] : null;
  }
  function enhanceSeries() {
    var s = currentSeriesFromHash();
    if (!s || document.querySelector('.readerWrap') || document.getElementById('ssSeriesTools')) return;
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var bar = document.createElement('div');
    bar.id = 'ssSeriesTools'; bar.className = 'ssSeriesTools';
    bar.innerHTML = favBtn(s) +
      '<button class="btn small secondary" onclick="ssShare(\'' + esc(s.title).replace(/'/g, '') + '\')">Share</button>' +
      '<span class="ssMetaInline">' + meta(s).genres.join(' · ') + ' · ' + meta(s).status + '</span>';
    hero.parentNode.insertBefore(bar, hero.nextSibling);
    var like = Object.values(SERIES).filter(function (x) { return x.id !== s.id; })
      .sort(function (a, b) {
        var shared = function (x) { return meta(x).genres.filter(function (g) { return meta(s).genres.indexOf(g) >= 0; }).length; };
        return shared(b) - shared(a);
      }).slice(0, 4);
    var sec = document.createElement('section');
    sec.className = 'ssSection';
    sec.innerHTML = '<h2>You May Also Like</h2><div class="miniGrid">' +
      like.map(function (x) { return miniCard(x); }).join('') + '</div>';
    document.querySelector('.wrap').appendChild(sec);
    setMeta(s.title + ' — ' + s.subtitle + ' | SHADOWSCROLL', s.synopsis.slice(0, 180),
      'https://shadowscroll.vercel.app/' + s.cover);
  }

  var autoTimer = null;
  window.ssAutoScroll = function (btn) {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; btn.textContent = '▶ Auto-scroll'; return; }
    btn.textContent = '⏸ Auto-scroll';
    autoTimer = setInterval(function () {
      window.scrollBy(0, 2);
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        clearInterval(autoTimer); autoTimer = null;
        var b = document.getElementById('ssAutoBtn'); if (b) b.textContent = '▶ Auto-scroll';
      }
    }, 30);
  };
  window.ssZoom = function (v) {
    var pages = document.querySelector('.pages');
    if (pages) pages.style.maxWidth = v + '%';
    localStorage.setItem('shadowscroll-zoom', v);
  };
  function enhanceReader() {
    var wrap = document.querySelector('.readerWrap');
    if (!wrap || document.getElementById('ssReaderTools')) return;
    var s = currentSeriesFromHash();
    var m = location.hash.match(/episode\/(\d+)/);
    if (!s || !m) return;
    var ep = parseInt(m[1], 10);
    var opts = '';
    for (var i = 1; i <= s.total; i++) {
      opts += '<option value="' + i + '"' + (i === ep ? ' selected' : '') + '>Episode ' + i + '</option>';
    }
    var zoom = localStorage.getItem('shadowscroll-zoom') || '100';
    var bar = document.createElement('div');
    bar.id = 'ssReaderTools'; bar.className = 'ssReaderTools';
    bar.innerHTML =
      '<select aria-label="Jump to episode" onchange="location.hash=\'#/' + s.id + '/episode/\'+this.value">' + opts + '</select>' +
      '<button class="btn small secondary" id="ssAutoBtn" onclick="ssAutoScroll(this)">▶ Auto-scroll</button>' +
      '<label class="ssZoom">Zoom <input type="range" min="60" max="100" step="5" value="' + zoom +
      '" oninput="ssZoom(this.value)"></label>' +
      '<button class="btn small secondary" id="ssModeBtn" onclick="ssToggleMode()"></button>' +
      '<button class="btn small secondary" id="ssFsBtn" onclick="ssFullscreen()">⛶ Fullscreen</button>' +
      '<label class="ssZoom">Brightness <input type="range" min="50" max="120" step="5" value="' +
      (localStorage.getItem('shadowscroll-brightness') || '100') +
      '" oninput="ssBrightness(this.value)"></label>' + favBtn(s) +
      '<button class="btn small secondary" onclick="ssShare(\'' + esc(s.title).replace(/'/g, '') + ' Ep. ' + ep + '\')">Share</button>' +
      '<button class="btn small secondary" id="ssHideBtn" onclick="ssPanelHide()" title="Hide panel (tap page center to bring back)">Hide ▾</button>';
    var head = wrap.querySelector('.readerHead');
    head.parentNode.insertBefore(bar, head.nextSibling);
    setupPanelAutoHide(bar, wrap);
    window.ssZoom(zoom);
    setupReaderExtras(s, ep);
    setMeta('Episode ' + ep + ' — ' + s.title + ' | SHADOWSCROLL',
      'Read ' + s.title + ' Episode ' + ep + ' on SHADOWSCROLL.',
      'https://shadowscroll.vercel.app/' + s.cover);
  }


  /* Reader panel auto-hide: idle/scroll hides, center tap or ⚙ brings back */
  var panelTimer = null, panelLastY = 0;
  function panelEl() { return document.getElementById('ssReaderTools'); }
  function panelShowBtn() {
    var b = document.getElementById('ssPanelShow');
    if (!b) {
      b = document.createElement('button');
      b.id = 'ssPanelShow'; b.className = 'ssPanelShow'; b.textContent = '⚙';
      b.title = 'Show reader controls'; b.setAttribute('aria-label', 'Show reader controls');
      b.onclick = function () { window.ssPanelShow(); };
      document.body.appendChild(b);
    }
    return b;
  }
  window.ssPanelHide = function () {
    var bar = panelEl(); if (!bar) return;
    bar.classList.add('ssPanelHidden');
    panelShowBtn().classList.add('show');
    if (panelTimer) { clearTimeout(panelTimer); panelTimer = null; }
  };
  window.ssPanelShow = function () {
    var bar = panelEl(); if (!bar) return;
    bar.classList.remove('ssPanelHidden');
    var b = document.getElementById('ssPanelShow');
    if (b) b.classList.remove('show');
    panelArm();
  };
  function panelArm() {
    if (panelTimer) clearTimeout(panelTimer);
    panelTimer = setTimeout(function () {
      var bar = panelEl();
      if (bar && !bar.contains(document.activeElement)) window.ssPanelHide();
      else panelArm();
    }, 4000);
  }
  function setupPanelAutoHide(bar, wrap) {
    panelLastY = window.scrollY;
    panelArm();
    bar.addEventListener('mouseenter', function () { if (panelTimer) clearTimeout(panelTimer); });
    bar.addEventListener('mouseleave', panelArm);
    bar.addEventListener('focusin', function () { if (panelTimer) clearTimeout(panelTimer); });
    bar.addEventListener('focusout', panelArm);
    bar.addEventListener('touchstart', function () { if (panelTimer) clearTimeout(panelTimer); }, { passive: true });
    var pages = wrap.querySelector('.pages');
    if (pages && !pages.dataset.ssPanelTap) {
      pages.dataset.ssPanelTap = '1';
      pages.addEventListener('click', function (e) {
        if (e.target.classList && e.target.classList.contains('ssTapZone')) return;
        var r = pages.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        if (pages.classList.contains('pageMode') && (x < 0.28 || x > 0.72)) return;
        var bar2 = panelEl(); if (!bar2) return;
        if (bar2.classList.contains('ssPanelHidden')) window.ssPanelShow();
        else window.ssPanelHide();
      });
    }
  }
  window.addEventListener('scroll', function () {
    var bar = panelEl(); if (!bar) return;
    var y = window.scrollY;
    if (y > panelLastY + 60 && y > 300 && !bar.contains(document.activeElement)) window.ssPanelHide();
    if (Math.abs(y - panelLastY) > 60) panelLastY = y;
  }, { passive: true });
  window.addEventListener('hashchange', function () {
    var b = document.getElementById('ssPanelShow');
    if (b && !/episode\//.test(location.hash)) b.remove();
  });

  /* ===== Improvement pack: theme, hero, top, genres, reader modes ===== */
  function lsGet(k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* Dark/light theme */
  function applyThemeLabel() {
    var b = document.getElementById('ssThemeBtn');
    if (b) b.textContent = document.documentElement.dataset.theme === 'light' ? '🌙' : '☀';
  }
  window.ssToggleTheme = function () {
    var light = document.documentElement.dataset.theme !== 'light';
    document.documentElement.dataset.theme = light ? 'light' : 'dark';
    lsSet('shadowscroll-theme', light ? 'light' : 'dark');
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', light ? '#f4efe2' : '#0a0a0a');
    applyThemeLabel();
  };
  if (lsGet('shadowscroll-theme', 'dark') === 'light') document.documentElement.dataset.theme = 'light';
  applyThemeLabel();

  /* Lazy-load + blur placeholders */
  function lazyImgs() {
    document.querySelectorAll('img').forEach(function (img, i) {
      if (img.dataset.ssLazy) return;
      img.dataset.ssLazy = '1';
      img.decoding = 'async';
      if (!img.classList.contains('heroSlideImg') && i > 1 && !img.getAttribute('loading')) img.loading = 'lazy';
      if (!img.complete || !img.naturalWidth) {
        img.classList.add('ssBlur');
        img.addEventListener('load', function () { img.classList.remove('ssBlur'); }, { once: true });
        img.addEventListener('error', function () { img.classList.remove('ssBlur'); }, { once: true });
      }
    });
  }

  /* Hero banner slider */
  var heroTimer = null, heroIdx = 0;
  function insertHero(beforeEl) {
    if (document.getElementById('ssHero')) return;
    var featured = Object.values(SERIES).slice().sort(function (a, b) {
      return meta(b).updated.localeCompare(meta(a).updated);
    }).slice(0, 5);
    var hero = document.createElement('section');
    hero.id = 'ssHero'; hero.className = 'ssHero';
    hero.innerHTML = featured.map(function (s, i) {
      return '<div class="heroSlide' + (i === 0 ? ' active' : '') + '">' +
        '<img class="heroSlideImg" src="' + s.cover + '" alt="">' +
        '<div class="heroShade"></div><div class="heroText">' +
        '<div class="kicker">Featured · ' + meta(s).genres.join(' · ') + '</div>' +
        '<h2>' + esc(s.title) + '</h2><p>' + esc(s.tagline) + '</p>' +
        '<a class="btn" href="#/' + s.id + '">Read Now — ' + s.total + ' Episodes</a></div></div>';
    }).join('') +
      '<button class="heroArrow left" onclick="ssHeroGo(-1)" aria-label="Previous featured">‹</button>' +
      '<button class="heroArrow right" onclick="ssHeroGo(1)" aria-label="Next featured">›</button>' +
      '<div class="heroDots">' + featured.map(function (_, i) {
        return '<button class="' + (i === 0 ? 'active' : '') + '" onclick="ssHeroSet(' + i + ')" aria-label="Featured ' + (i + 1) + '"></button>';
      }).join('') + '</div>';
    beforeEl.parentNode.insertBefore(hero, beforeEl);
    heroIdx = 0;
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(function () {
      if (!document.getElementById('ssHero')) { clearInterval(heroTimer); heroTimer = null; return; }
      var h=document.getElementById('ssHero'); if (!document.hidden && !(h&&h.dataset.pause)) window.ssHeroGo(1);
    }, 5000);
    hero.addEventListener('mouseenter', function () { hero.dataset.pause = '1'; });
    hero.addEventListener('mouseleave', function () { delete hero.dataset.pause; });
  }
  window.ssHeroSet = function (i) {
    var slides = document.querySelectorAll('.heroSlide'), dots = document.querySelectorAll('.heroDots button');
    if (!slides.length) return;
    heroIdx = (i + slides.length) % slides.length;
    slides.forEach(function (el, j) { el.classList.toggle('active', j === heroIdx); });
    dots.forEach(function (el, j) { el.classList.toggle('active', j === heroIdx); });
  };
  window.ssHeroGo = function (d) { window.ssHeroSet(heroIdx + d); };


  /* ===== Reading statistics (this device only, localStorage) ===== */
  var STATS_KEY = 'shadowscroll-stats';
  function loadStats() {
    try {
      var st = JSON.parse(localStorage.getItem(STATS_KEY) || 'null');
      if (st && st.days) return st;
    } catch (e) {}
    return { days: {}, seconds: 0 };
  }
  function saveStats(st) { lsSet(STATS_KEY, JSON.stringify(st)); }
  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }
  function recordStatRead(s, ep) {
    var st = loadStats(), k = dayKey(), id = s.id + '/' + ep;
    st.days[k] = st.days[k] || [];
    if (st.days[k].indexOf(id) < 0) { st.days[k].push(id); saveStats(st); }
  }
  /* Active reader time: count 5s ticks only while an episode is open, the
     tab is visible, and there was activity in the last 60 seconds. */
  var lastActivity = Date.now(), statsTimer = null;
  ['scroll', 'click', 'keydown', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, function () { lastActivity = Date.now(); }, { passive: true });
  });
  function startStatsTimer() {
    if (statsTimer) return;
    statsTimer = setInterval(function () {
      if (!document.querySelector('.readerWrap') || document.hidden) return;
      if (Date.now() - lastActivity > 60000) return;
      var st = loadStats(); st.seconds = (st.seconds || 0) + 5; saveStats(st);
    }, 5000);
  }
  function computeStats() {
    var counts = readCounts(), st = loadStats();
    var total = 0, started = 0, finished = 0, best = null;
    Object.values(SERIES).forEach(function (s) {
      var read = (counts[s.id] || []).length;
      var p = null;
      try { p = getProgress(s); } catch (e) {}
      var reached = (p && p.ep) ? p.ep : 0;
      var n = Math.max(read, reached);
      if (n > 0) started++;
      if (reached >= s.total || (counts[s.id] || []).indexOf(s.total) >= 0) finished++;
      total += n;
      if (n > 0 && (!best || n > best.n)) best = { s: s, n: n };
    });
    var today = (st.days[dayKey()] || []).length, week = 0;
    for (var i = 0; i < 7; i++) {
      var d = new Date(); d.setDate(d.getDate() - i);
      week += (st.days[dayKey(d)] || []).length;
    }
    return { total: total, started: started, finished: finished, best: best,
             today: today, week: week, seconds: st.seconds || 0 };
  }
  function fmtTime(sec) {
    if (sec < 60) return sec + ' sec';
    var m = Math.round(sec / 60);
    if (m < 60) return m + ' min';
    return Math.floor(m / 60) + ' h ' + (m % 60) + ' min';
  }
  function statsHTML(compact) {
    var x = computeStats();
    var cards = [
      [x.total, 'Episodes read'],
      [x.started, 'Series started'],
      [x.finished, 'Series finished'],
      [x.today, 'Episodes today'],
      [x.week, 'Episodes this week'],
      [fmtTime(x.seconds), 'Reading time (approx.)']
    ];
    var html = '<section class="ssSection ssStats" id="ssStats"><h2>📊 Your Reading Stats</h2>' +
      '<p class="ssNote">Saved on this device only — no account, nothing leaves your browser. ' +
      'Past progress counts toward the totals; today/week and reading time are tracked from now on.</p>';
    if (x.total === 0) {
      html += '<p class="tagline">No reading yet on this device. Open any episode and your stats will start here.</p>';
    } else {
      html += '<div class="ssStatsGrid">' + cards.map(function (c) {
        return '<div class="ssStatCard"><strong>' + c[0] + '</strong><span>' + c[1] + '</span></div>';
      }).join('') + '</div>';
      if (x.best && !compact) {
        html += '<p class="ssNote" style="margin-top:14px">Most read: <a href="#/' + x.best.s.id + '">' +
          esc(x.best.s.title) + '</a> — ' + x.best.n + ' episodes</p>';
      }
    }
    return html + '</section>';
  }
  function enhanceContinue() {
    if (location.hash !== '#/continue') return;
    var grid = document.querySelector('.continueGrid');
    if (!grid || document.getElementById('ssStats')) return;
    var d = document.createElement('div'); d.innerHTML = statsHTML(false);
    grid.parentNode.insertBefore(d.firstChild, grid);
  }

  /* Most read (this device, honest local data) + genre chips */
  function readCounts() {
    try { return JSON.parse(localStorage.getItem('shadowscroll-reads') || '{}'); } catch (e) { return {}; }
  }
  function trackRead(s, ep) {
    var r = readCounts();
    r[s.id] = r[s.id] || [];
    if (r[s.id].indexOf(ep) < 0) {
      r[s.id].push(ep); lsSet('shadowscroll-reads', JSON.stringify(r));
      recordStatRead(s, ep);
    }
    startStatsTimer();
  }
  function allGenres() {
    var g = {};
    Object.values(SERIES).forEach(function (s) { meta(s).genres.forEach(function (x) { g[x] = 1; }); });
    return Object.keys(g).sort();
  }
  function genreChips(active) {
    return '<div class="genreChips">' + allGenres().map(function (g) {
      return '<a class="genreChip' + (g === active ? ' active' : '') + '" href="#/genre/' +
        encodeURIComponent(g) + '">' + esc(g) + '</a>';
    }).join('') + '</div>';
  }
  function insertTopAndGenres(sec) {
    if (document.getElementById('ssTop')) return;
    var counts = readCounts();
    var read = Object.values(SERIES).filter(function (s) { return (counts[s.id] || []).length; })
      .sort(function (a, b) { return counts[b.id].length - counts[a.id].length; });
    var html;
    if (read.length) {
      html = '<section class="ssSection" id="ssTop"><h2>Most Read</h2>' +
        '<p class="ssNote">Based on episodes you have read on this device.</p><div class="miniGrid">' +
        read.slice(0, 6).map(function (s) {
          return miniCard(s, counts[s.id].length + ' episodes read · ' + s.total + ' total');
        }).join('') + '</div></section>';
    } else {
      var picks = Object.values(SERIES).slice().sort(function (a, b) {
        return meta(b).updated.localeCompare(meta(a).updated);
      }).slice(0, 6);
      html = '<section class="ssSection" id="ssTop"><h2>Top Picks</h2>' +
        '<p class="ssNote">Start here — your most-read series will take this spot as you read.</p><div class="miniGrid">' +
        picks.map(function (s) { return miniCard(s, s.total + ' episodes · ' + meta(s).status); }).join('') +
        '</div></section>';
    }
    html += '<section class="ssSection"><h2>Browse by Genre</h2>' + genreChips(null) + '</section>';
    var d = document.createElement('div'); d.innerHTML = html;
    sec.parentNode.insertBefore(d, sec.nextSibling);
  }
  function renderGenre(name) {
    var appEl = document.getElementById('app');
    if (appEl.dataset.ssGenre === name && document.getElementById('ssGenreView')) return;
    appEl.dataset.ssGenre = name;
    var list = Object.values(SERIES).filter(function (s) { return meta(s).genres.indexOf(name) >= 0; });
    document.title = name + ' — SHADOWSCROLL';
    appEl.innerHTML = '<div class="wrap" id="ssGenreView"><div class="kicker">Genre</div>' +
      '<h1>' + esc(name) + '</h1><p class="tagline">' + list.length + ' series</p>' +
      genreChips(name) +
      '<div class="seriesGrid">' + list.map(function (s) {
        return '<a class="seriesCard" href="#/' + s.id + '"><img loading="lazy" src="' + s.cover +
          '" alt="' + esc(s.title) + ' cover"><div class="seriesMeta"><div class="kicker">SHADOWSCROLL</div>' +
          '<h2>' + esc(s.title) + '</h2><div class="tagline">' + esc(s.subtitle) + '</div>' +
          '<p class="tagline">' + esc(s.tagline) + '</p><span class="btn">Enter</span>' +
          '<div class="ssMeta"><span>' + meta(s).genres.join(' · ') + '</span>' +
          '<span class="ssStatus">' + meta(s).status + ' · ' + s.total + ' eps</span></div></div></a>';
      }).join('') + '</div><p style="margin-top:26px"><a class="btn secondary" href="#/library">← Library</a></p></div>';
    window.scrollTo(0, 0);
  }

  /* Reader: modes, tap zones, fullscreen, brightness, preload, auto-next */
  var readMode = lsGet('shadowscroll-readmode', 'scroll');
  var pageIdx = 0, autoNextTimer = null, autoNextKey = '', autoCancelledKey = '';
  var origSave = window.saveProgress;
  window.saveProgress = function () {
    if (readMode === 'page' && currentSeries && currentEpisode &&
        document.querySelector('.pages.pageMode')) {
      var data = { ep: currentEpisode, page: pageIdx, frac: 0, scrollY: 0, ts: Date.now() };
      localStorage.setItem(currentSeries.progressKey, JSON.stringify(data));
      localStorage.setItem(currentSeries.lastKey, String(currentEpisode));
    } else if (origSave) origSave();
  };
  window.ssBrightness = function (v) {
    var pages = document.querySelector('.pages');
    if (pages) pages.style.filter = 'brightness(' + v + '%)';
    lsSet('shadowscroll-brightness', v);
  };
  window.ssFullscreen = function () {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
    } catch (e) {}
  };
  document.addEventListener('fullscreenchange', function () {
    var b = document.getElementById('ssFsBtn');
    if (b) b.textContent = document.fullscreenElement ? '⛶ Exit Fullscreen' : '⛶ Fullscreen';
  });
  function modeBtnLabel() {
    var b = document.getElementById('ssModeBtn');
    if (b) b.textContent = readMode === 'page' ? '📜 Scroll Mode' : '📖 Page Mode';
  }
  window.ssToggleMode = function () {
    readMode = readMode === 'page' ? 'scroll' : 'page';
    lsSet('shadowscroll-readmode', readMode);
    modeBtnLabel();
    var s = currentSeriesFromHash(), m = location.hash.match(/episode\/(\d+)/);
    if (s && m) setupReaderExtras(s, parseInt(m[1], 10), true);
  };
  function preloadNext(s, ep) {
    if (ep >= s.total) return;
    var load = function () {
      for (var p = 0; p < 16; p++) { var im = new Image(); im.src = epPage(s, ep + 1, p); }
    };
    if (window.requestIdleCallback) requestIdleCallback(load, { timeout: 4000 });
    else setTimeout(load, 1500);
  }
  function hideAutoNext() {
    if (autoNextTimer) { clearInterval(autoNextTimer); autoNextTimer = null; }
    var el = document.getElementById('ssAutoNext');
    if (el) el.remove();
  }
  window.ssAutoCancel = function () { autoCancelledKey = autoNextKey; hideAutoNext(); };
  window.ssAutoGo = function () {
    var s = currentSeriesFromHash(), m = location.hash.match(/episode\/(\d+)/);
    hideAutoNext();
    if (s && m) location.hash = '#/' + s.id + '/episode/' + (parseInt(m[1], 10) + 1);
  };
  function maybeAutoNext(s, ep) {
    if (ep >= s.total) return;
    var key = s.id + '/' + ep;
    if (autoCancelledKey === key || document.getElementById('ssAutoNext')) return;
    autoNextKey = key;
    var left = 5;
    var el = document.createElement('div');
    el.id = 'ssAutoNext'; el.className = 'ssAutoNext';
    el.innerHTML = '<span>Next episode in <strong id="ssAutoCount">' + left + '</strong>…</span>' +
      '<button class="btn small" onclick="ssAutoGo()">Episode ' + (ep + 1) + ' →</button>' +
      '<button class="btn small secondary" onclick="ssAutoCancel()">Cancel</button>';
    document.body.appendChild(el);
    autoNextTimer = setInterval(function () {
      left--;
      var c = document.getElementById('ssAutoCount');
      if (c) c.textContent = left;
      if (left <= 0) window.ssAutoGo();
    }, 1000);
  }
  function showPage(i) {
    var imgs = document.querySelectorAll('.pages img');
    if (!imgs.length) return;
    pageIdx = Math.max(0, Math.min(imgs.length - 1, i));
    imgs.forEach(function (img, j) { img.classList.toggle('ssActive', j === pageIdx); });
    var counter = document.getElementById('ssPageCounter');
    if (counter) counter.textContent = 'Page ' + (pageIdx + 1) + ' / ' + imgs.length;
    var chip = document.getElementById('ssProgressChip');
    if (chip) chip.textContent = 'Page ' + (pageIdx + 1) + ' / ' + imgs.length;
    var bar = document.getElementById('progressBar');
    if (bar) bar.style.width = ((pageIdx + 1) / imgs.length * 100) + '%';
    window.saveProgress();
    var s = currentSeriesFromHash(), m = location.hash.match(/episode\/(\d+)/);
    if (pageIdx === imgs.length - 1 && s && m) maybeAutoNext(s, parseInt(m[1], 10));
    else hideAutoNext();
  }
  window.ssPageNav = function (d) {
    var imgs = document.querySelectorAll('.pages img');
    var s = currentSeriesFromHash(), m = location.hash.match(/episode\/(\d+)/);
    if (!s || !m) return;
    var ep = parseInt(m[1], 10);
    if (pageIdx + d >= imgs.length) { if (ep < s.total) location.hash = '#/' + s.id + '/episode/' + (ep + 1); return; }
    if (pageIdx + d < 0) { if (ep > 1) location.hash = '#/' + s.id + '/episode/' + (ep - 1); return; }
    showPage(pageIdx + d);
    window.scrollTo(0, 0);
  };
  function setupReaderExtras(s, ep, keepPage) {
    trackRead(s, ep);
    preloadNext(s, ep);
    modeBtnLabel();
    window.ssBrightness(lsGet('shadowscroll-brightness', '100'));
    var wrap = document.querySelector('.readerWrap');
    var pages = document.querySelector('.pages');
    if (!wrap || !pages) return;
    if (!document.getElementById('ssProgressChip')) {
      var chip = document.createElement('div');
      chip.id = 'ssProgressChip'; chip.className = 'ssProgressChip';
      chip.textContent = 'Page 1 / 16';
      document.body.appendChild(chip);
    }
    if (!document.getElementById('ssPageNav')) {
      var nav = document.createElement('div');
      nav.id = 'ssPageNav'; nav.className = 'ssPageNav';
      nav.innerHTML = '<button class="btn secondary" onclick="ssPageNav(-1)">‹ Prev Page</button>' +
        '<span id="ssPageCounter">Page 1 / 16</span>' +
        '<button class="btn" onclick="ssPageNav(1)">Next Page ›</button>' +
        '<div class="ssTapHint">Tap right side for next page · left side for previous</div>';
      pages.parentNode.insertBefore(nav, pages.nextSibling);
      var left = document.createElement('div'); left.className = 'ssTapZone left';
      left.onclick = function () { window.ssPageNav(-1); };
      var right = document.createElement('div'); right.className = 'ssTapZone right';
      right.onclick = function () { window.ssPageNav(1); };
      pages.appendChild(left); pages.appendChild(right);
    }
    if (readMode === 'page') {
      wrap.classList.add('ssPageMode'); pages.classList.add('pageMode');
      var p = getProgress(s);
      var start = keepPage ? pageIdx : ((p && p.ep === ep) ? (p.page || 0) : 0);
      showPage(start);
      window.scrollTo(0, 0);
    } else {
      wrap.classList.remove('ssPageMode'); pages.classList.remove('pageMode');
      document.querySelectorAll('.pages img').forEach(function (img) { img.classList.remove('ssActive'); });
      hideAutoNext();
    }
  }
  /* Scroll-mode progress chip + auto-next near bottom */
  var scrollTick = false;
  window.addEventListener('scroll', function () {
    if (scrollTick) return; scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      var chip = document.getElementById('ssProgressChip');
      var wrap = document.querySelector('.readerWrap');
      if (!wrap) { if (chip) chip.remove(); hideAutoNext(); return; }
      if (readMode !== 'scroll') return;
      var imgs = document.querySelectorAll('.pages img');
      var y = window.scrollY + window.innerHeight * 0.4, cur = 0;
      imgs.forEach(function (img, i) { if (y >= img.offsetTop) cur = i; });
      if (chip) chip.textContent = 'Page ' + (cur + 1) + ' / ' + imgs.length;
      var s = currentSeriesFromHash(), m = location.hash.match(/episode\/(\d+)/);
      if (s && m && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 500) {
        maybeAutoNext(s, parseInt(m[1], 10));
      }
    });
  }, { passive: true });
  /* Keyboard shortcuts */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;
    var s = currentSeriesFromHash(), m = location.hash.match(/episode\/(\d+)/);
    if (e.key === 'f' || e.key === 'F') { if (m) window.ssFullscreen(); return; }
    if (!s || !m) return;
    var ep = parseInt(m[1], 10);
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (readMode === 'page') window.ssPageNav(1);
      else if (ep < s.total) location.hash = '#/' + s.id + '/episode/' + (ep + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (readMode === 'page') window.ssPageNav(-1);
      else if (ep > 1) location.hash = '#/' + s.id + '/episode/' + (ep - 1);
    }
  });
  window.addEventListener('hashchange', function () {
    hideAutoNext();
    var appEl = document.getElementById('app');
    if (!/^#\/genre\//.test(location.hash)) delete appEl.dataset.ssGenre;
    var chip = document.getElementById('ssProgressChip');
    if (chip && !/episode\//.test(location.hash)) chip.remove();
  });


  function enhance() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    var gm = location.hash.match(/^#\/genre\/(.+)$/);
    if (gm) { renderGenre(decodeURIComponent(gm[1])); lazyImgs(); return; }
    enhanceLibrary(); enhanceSeries(); enhanceReader(); enhanceContinue(); lazyImgs();
  }
  var obs = new MutationObserver(function () { enhance(); });
  obs.observe(document.getElementById('app'), { childList: true });
  window.addEventListener('hashchange', function () { setTimeout(enhance, 50); });
  enhance();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
