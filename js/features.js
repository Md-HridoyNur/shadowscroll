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
    'the-sky-is-an-ocean': { genres: ['Fantasy', 'Adventure', 'Comedy'], status: 'Completed', updated: '2026-12-28' }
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
    var sec = document.createElement('div'); sec.innerHTML = html;
    tools.parentNode.insertBefore(sec, tools);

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
      '" oninput="ssZoom(this.value)"></label>' + favBtn(s) +
      '<button class="btn small secondary" onclick="ssShare(\'' + esc(s.title).replace(/'/g, '') + ' Ep. ' + ep + '\')">Share</button>';
    var head = wrap.querySelector('.readerHead');
    head.parentNode.insertBefore(bar, head.nextSibling);
    window.ssZoom(zoom);
    setMeta('Episode ' + ep + ' — ' + s.title + ' | SHADOWSCROLL',
      'Read ' + s.title + ' Episode ' + ep + ' on SHADOWSCROLL.',
      'https://shadowscroll.vercel.app/' + s.cover);
  }

  function enhance() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    enhanceLibrary(); enhanceSeries(); enhanceReader();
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
