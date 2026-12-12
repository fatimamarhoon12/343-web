/* =========================================================
   AWS Cloud Ops Study Hub — application logic
   - Hash router: #/  #/ch/3/learn  #/quizzes  #/quiz/3  #/final
   - Chapter rendering (Learn / Key Terms / Summary / Practice)
   - Quiz section: one quiz per chapter + final exam for all chapters
   - Quiz engine with instant feedback
   - English ⇄ Arabic interface switch
   - Full-text search across sections and key terms
   - Progress tracking saved in localStorage
   ========================================================= */
(function () {
  'use strict';

  var CH = window.CHAPTERS.slice().sort(function (a, b) { return a.id - b.id; });
  var PASS = 70;              // quiz % needed for it to count toward chapter progress
  var STORE_KEY = 'aco-progress-v1';
  var FINAL_COLOR = '#ec7211';
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var esc = H.esc;
  var ic = H.icon;
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------------- Language ---------------- */
  var LANG = document.documentElement.getAttribute('data-lang') === 'ar' ? 'ar' : 'en';
  /** Pick the English or Arabic version of a UI string. */
  function t(en, ar) { return LANG === 'ar' ? ar : en; }

  var STATIC = {
    progress: ['Overall progress', 'التقدم العام'],
    footer: ['Built from the AWS Academy Cloud Operations course slides (Modules 1–11) · Progress is saved in this browser.',
      'مبني على شرائح كورس AWS Academy Cloud Operations (الفصول 1–11) · تقدمك محفوظ في هذا المتصفح.']
  };
  function applyStaticLang() {
    document.documentElement.setAttribute('data-lang', LANG);
    document.documentElement.setAttribute('lang', LANG);
    $$('[data-i18n]').forEach(function (el) {
      var s = STATIC[el.getAttribute('data-i18n')];
      if (s) el.textContent = t(s[0], s[1]);
    });
    $('#searchInput').placeholder = t('Search topics, terms, services…  (press / )', 'ابحث عن موضوع، مصطلح، خدمة…  (اضغط / )');
    var lb = $('#langBtn');
    lb.textContent = LANG === 'ar' ? 'EN' : 'ع';
    lb.title = LANG === 'ar' ? 'Switch to English' : 'التبديل إلى العربية';
    $('#menuBtn').title = t('Show / hide menu', 'إظهار / إخفاء القائمة');
    $('#sideClose').title = t('Close menu', 'إغلاق القائمة');
    $('#themeBtn').title = t('Toggle dark mode', 'الوضع الليلي');
  }

  /* ---------------- Progress storage ---------------- */
  var P = loadProgress();

  function loadProgress() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY));
      if (raw && raw.ch) return raw;
    } catch (e) { /* ignore */ }
    return { ch: {}, finalBest: null, finalLast: null };
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(P)); } catch (e) { /* storage may be blocked */ }
  }
  function chState(id) {
    if (!P.ch[id]) P.ch[id] = { read: [], quizBest: null, quizLast: null, visited: false };
    return P.ch[id];
  }
  function chapterPct(ch) {
    var s = chState(ch.id);
    var read = s.read.filter(function (r) { return ch.sections.some(function (x) { return x.id === r; }); }).length;
    var quizDone = s.quizBest !== null && s.quizBest >= PASS ? 1 : 0;
    return Math.round(((read + quizDone) / (ch.sections.length + 1)) * 100);
  }
  function isDone(ch) { return chapterPct(ch) === 100; }
  function getCh(id) { return CH.filter(function (c) { return c.id === id; })[0]; }
  function qCount(ch) { return ch.mcq.length + ch.tf.length; }

  /* ---------------- Small UI helpers ---------------- */
  var toastTimer;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }
  function ring(pct, color, size) {
    size = size || 22;
    var r = (size - 4) / 2, c = 2 * Math.PI * r;
    return '<svg class="mini-ring" viewBox="0 0 ' + size + ' ' + size + '" style="--c:' + color + '">' +
      '<circle class="bg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '"/>' +
      '<circle class="fg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" stroke-dasharray="' + c +
      '" stroke-dashoffset="' + (c - (c * pct) / 100) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/></svg>';
  }
  function statusPill(ch) {
    var pct = chapterPct(ch);
    if (pct === 100) return '<span class="pill done">✓ ' + t('Completed', 'مكتمل') + '</span>';
    if (pct > 0 || chState(ch.id).visited) return '<span class="pill prog">' + t('In progress', 'قيد التقدم') + ' · ' + pct + '%</span>';
    return '<span class="pill">' + t('Not started', 'لم يبدأ') + '</span>';
  }
  function scorePill(best) {
    if (best === null) return '<span class="pill">' + t('Not taken', 'لم يُختبر') + '</span>';
    return '<span class="pill ' + (best >= PASS ? 'done' : 'prog') + '">' + t('Best', 'أفضل') + ' ' + best + '%</span>';
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function stripHtml(html) {
    var d = document.createElement('div');
    d.innerHTML = html;
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function addCopyButtons(root) {
    $$('pre', root).forEach(function (pre) {
      if ($('.copy-btn', pre)) return;
      var b = document.createElement('button');
      b.className = 'copy-btn';
      b.type = 'button';
      b.textContent = t('Copy', 'نسخ');
      b.addEventListener('click', function () {
        var txt = $('code', pre) ? $('code', pre).textContent : pre.textContent;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(txt).then(function () { toast(t('Copied to clipboard', 'تم النسخ')); }, function () { toast(t('Copy not allowed here', 'النسخ غير مسموح هنا')); });
        }
      });
      pre.appendChild(b);
    });
  }
  /** Arabic subtitle line — hidden by CSS in English mode. */
  function arLine(text, cls) {
    return '<div class="' + (cls || 'ar-title') + '" dir="rtl">' + esc(text) + '</div>';
  }

  /* ---------------- Slide pictures (js/data/figNN.js) ---------------- */
  var FIG = window.FIGURES || {};
  function figsFor(ch, secId) {
    return (FIG[ch.id] || []).filter(function (f) { return !secId || f.sec === secId; });
  }
  function figureHtml(f) {
    return '<figure class="fig">' +
      '<button type="button" class="fig-img" data-src="' + f.src + '" data-title="' + esc(f.title) + '" title="' + t('Click to enlarge', 'اضغط للتكبير') + '">' +
      '<img loading="lazy" src="' + f.src + '" alt="' + esc(f.title) + '"><span class="fig-zoom">' + ic('expand') + '</span></button>' +
      '<figcaption><div class="fig-head"><span class="fig-badge">' + t('Slide ', 'شريحة ') + f.slide + '</span><strong>' + esc(f.title) + '</strong></div>' +
      '<div class="fig-en"><span class="fig-lbl">' + t('What the picture shows', 'شرح الصورة') + '</span>' + f.en + '</div>' +
      H.ar(f.ar) + '</figcaption></figure>';
  }
  function openLightbox(src, title) {
    var lb = $('#lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'lightbox';
      lb.className = 'lightbox';
      lb.innerHTML = '<button type="button" class="lb-close" aria-label="Close">' + ic('x') + '</button><img alt=""><div class="lb-cap"></div>';
      document.body.appendChild(lb);
      lb.addEventListener('click', function (e) { if (e.target.tagName !== 'IMG') closeLightbox(); });
    }
    $('img', lb).src = src;
    $('img', lb).alt = title;
    $('.lb-cap', lb).textContent = title;
    lb.classList.add('show');
  }
  function closeLightbox() { var lb = $('#lightbox'); if (lb) lb.classList.remove('show'); }

  /* ---------------- Connect the Dots (js/data/connections.js) ---------------- */
  var CONN = window.CONNECTIONS || [];
  function secTitle(chId, secId) {
    var c = getCh(chId), s = c && c.sections.filter(function (x) { return x.id === secId; })[0];
    return s ? s.title : secId;
  }
  function chBadge(chId) {
    var c = getCh(chId);
    return '<span class="cn-ch" style="--c:' + c.color + '">' + t('Ch ', 'ف ') + chId + '</span>';
  }
  function threadsFor(chId, secId) {
    return CONN.filter(function (th) {
      return th.stops.some(function (st) { return st.ch === chId && (!secId || st.sec === secId); });
    });
  }
  /** "Connected to other chapters" box at the end of a lesson. */
  function lessonLinks(ch, secId) {
    var ths = threadsFor(ch.id, secId);
    if (!ths.length) return '';
    return '<div class="lesson-links"><h4>' + ic('link') + t('Connected to other chapters', 'مرتبط بفصول ثانية') + '</h4>' + ths.map(function (th) {
      var others = th.stops.filter(function (st) { return !(st.ch === ch.id && st.sec === secId); });
      return '<div class="ll-thread"><a class="ll-title" href="#/connections/' + th.id + '"><span class="ll-num" style="--tc:' + th.color + '">' + pad(CONN.indexOf(th) + 1) + '</span>' + esc(t(th.title, th.titleAr)) + ' →</a>' +
        '<div class="ll-stops">' + others.map(function (st) {
          return '<a class="ll-stop" href="#/ch/' + st.ch + '/learn/' + st.sec + '">' + chBadge(st.ch) + '<span>' + esc(secTitle(st.ch, st.sec)) + '</span></a>';
        }).join('') + '</div></div>';
    }).join('') + '</div>';
  }

  function renderConnections(focusId) {
    renderSidebar('connections');
    document.title = t('Connect the Dots — AWS Cloud Ops', 'ربط المعلومات — AWS Cloud Ops');
    document.documentElement.style.setProperty('--ch', '#0f766e');
    var filter = 0;
    var totalStops = CONN.reduce(function (n, th) { return n + th.stops.length; }, 0);

    var html = '<section class="ch-hero" data-mark="↔" style="--ch:#0f766e">' +
      '<div class="ch-kicker">' + t('New section', 'قسم جديد') + '</div>' +
      '<h1>' + t('Connect the Dots', 'ربط المعلومات') + '</h1>' + arLine('ربط المعلومات بين الفصول') +
      '<p class="hero-sub">' + t('Many ideas are taught in one chapter and used again in others. Each card below follows one idea across the course, in order, with a link to every lesson where it appears — so you can see the big picture instead of 11 separate chapters.',
        'أفكار كثيرة تنشرح في فصل وترجع تُستخدم في فصول ثانية. كل بطاقة تحت تتبع فكرة وحدة عبر الكورس بالترتيب، مع رابط لكل درس تظهر فيه — عشان تشوف الصورة الكاملة بدل 11 فصل منفصل.') + '</p>' +
      '<div class="ch-hero-bar"><span>' + ic('route') + CONN.length + ' ' + t('threads', 'خيط') + '</span><span>' + ic('pin') + totalStops + ' ' + t('linked lessons', 'درس مرتبط') + '</span></div></section>';

    html += '<div class="cn-tools"><span class="cn-tools-lbl">' + t('Show threads that pass through:', 'اعرض الخيوط اللي تمر على:') + '</span>' +
      '<div class="cn-filter"><button class="choice sel" data-f="0">' + t('All chapters', 'كل الفصول') + '</button>' +
      CH.map(function (c) { return '<button class="choice" data-f="' + c.id + '" style="--c:' + c.color + '">' + c.id + '</button>'; }).join('') +
      '</div><button class="btn ghost sm" id="cnExpand">' + t('Expand all', 'فتح الكل') + '</button></div>';

    html += '<div class="cn-list">' + CONN.map(function (th, i) {
      var chs = [];
      th.stops.forEach(function (st) { if (chs.indexOf(st.ch) < 0) chs.push(st.ch); });
      return '<article class="cn-card" id="cn-' + th.id + '" data-chs="' + chs.join(',') + '" style="--tc:' + th.color + '">' +
        '<button type="button" class="cn-head" aria-expanded="false"><span class="cn-icon">' + pad(i + 1) + '</span>' +
        '<span class="cn-titles"><strong>' + esc(th.title) + '</strong>' + arLine(th.titleAr, 'ar-title cn-ar') +
        '<span class="cn-chips">' + chs.map(chBadge).join('<span class="cn-arrow">→</span>') + '</span></span><span class="sec-chev">' + ic('chevron') + '</span></button>' +
        '<div class="cn-body"><div class="cn-inner"><p class="cn-idea">' + th.idea + '</p>' + H.ar(th.ideaAr) +
        '<h4>' + t('Follow the thread', 'تتبّع الخيط') + '</h4><ol class="cn-path">' + th.stops.map(function (st) {
          return '<li style="--c:' + getCh(st.ch).color + '"><a class="cn-stop-link" href="#/ch/' + st.ch + '/learn/' + st.sec + '">' + chBadge(st.ch) +
            '<span>' + esc(secTitle(st.ch, st.sec)) + '</span><span class="cn-go">' + t('Open →', 'افتح ←') + '</span></a>' +
            '<div class="cn-stop-en">' + st.en + '</div><div class="cn-stop-ar term-ar" dir="rtl">' + st.ar + '</div></li>';
        }).join('') + '</ol>' +
        '<div class="box tip"><span class="box-title">' + ic('star') + t('Exam link', 'للامتحان') + '</span>' + th.tip + '<div class="term-ar cn-tip-ar" dir="rtl">' + th.tipAr + '</div></div>' +
        '</div></div></article>';
    }).join('') + '</div><p class="cn-empty" style="display:none">' + t('No threads for this chapter.', 'لا توجد خيوط لهذا الفصل.') + '</p>';

    setView(html);
    var view = $('#view');
    function toggle(card, open) {
      card.classList.toggle('open', open);
      $('.cn-head', card).setAttribute('aria-expanded', open);
    }
    $$('.cn-head', view).forEach(function (h) {
      h.addEventListener('click', function () { var c = h.parentElement; toggle(c, !c.classList.contains('open')); });
    });
    $('#cnExpand').addEventListener('click', function () {
      var cards = $$('.cn-card', view).filter(function (c) { return c.style.display !== 'none'; });
      var allOpen = cards.every(function (c) { return c.classList.contains('open'); });
      cards.forEach(function (c) { toggle(c, !allOpen); });
      this.textContent = allOpen ? t('Expand all', 'فتح الكل') : t('Collapse all', 'إغلاق الكل');
    });
    $$('.cn-filter .choice', view).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.cn-filter .choice', view).forEach(function (x) { x.classList.remove('sel'); });
        b.classList.add('sel');
        filter = +b.getAttribute('data-f');
        var shown = 0;
        $$('.cn-card', view).forEach(function (c) {
          var ok = !filter || c.getAttribute('data-chs').split(',').indexOf(String(filter)) > -1;
          c.style.display = ok ? '' : 'none';
          if (ok) shown++;
        });
        $('.cn-empty', view).style.display = shown ? 'none' : '';
      });
    });
    if (focusId) {
      var card = $('#cn-' + CSS.escape(focusId));
      if (card) {
        toggle(card, true);
        setTimeout(function () {
          card.scrollIntoView({ behavior: 'smooth', block: 'start' });
          card.classList.add('flash');
          setTimeout(function () { card.classList.remove('flash'); }, 1800);
        }, 60);
      }
    }
  }

  /* ---------------- Sidebar ---------------- */
  var ACTIVE = 'home';
  var GROUPS = (function () {
    try { return JSON.parse(localStorage.getItem('aco-groups')) || { ch: true, quiz: true }; } catch (e) { return { ch: true, quiz: true }; }
  })();

  function group(key, icon, title, count, items) {
    var open = GROUPS[key] !== false;
    return '<div class="side-group' + (open ? ' open' : '') + '" data-g="' + key + '">' +
      '<button type="button" class="side-head" aria-expanded="' + open + '"><span>' + icon + ' ' + title + '</span>' +
      '<span class="side-head-r"><span class="side-count">' + count + '</span><span class="side-chev">' + ic('chevron') + '</span></span></button>' +
      '<div class="side-items">' + items + '</div></div>';
  }

  function renderSidebar(active) {
    ACTIVE = active || ACTIVE;
    var a = function (key) { return ACTIVE === key ? ' active' : ''; };

    var html = '<a href="#/" class="side-link' + a('home') + '">' +
      '<span class="side-num" style="--c:#414d5c">' + ic('home') + '</span><span class="side-title">' + t('Home & Progress', 'الرئيسية والتقدم') + '</span></a>';

    html += '<a href="#/connections" class="side-link conn-link' + a('connections') + '">' +
      '<span class="side-num" style="--c:#0f766e">' + ic('link') + '</span><span class="side-title">' + t('Connect the Dots', 'ربط المعلومات') +
      '<small>' + t('How the chapters link together', 'كيف ترتبط الفصول ببعض') + '</small></span><span class="side-score">' + CONN.length + '</span></a>';

    var chItems = '';
    CH.forEach(function (ch) {
      var pct = chapterPct(ch);
      chItems += '<a href="#/ch/' + ch.id + '" class="side-link' + a('ch-' + ch.id) + '">' +
        '<span class="side-num" style="--c:' + ch.color + '">' + ch.id + '</span>' +
        '<span class="side-title">' + esc(ch.short) + (LANG === 'ar' ? '<small dir="rtl">' + esc(ch.titleAr) + '</small>' : '') + '</span>' +
        '<span class="side-status' + (pct === 100 ? ' done' : '') + '">' + (pct === 100 ? '✓' : ring(pct, ch.color)) + '</span></a>';
    });
    var done = CH.filter(isDone).length;
    html += group('ch', ic('layers'), t('Chapters', 'الفصول'), done + '/' + CH.length, chItems);

    var qItems = '<a href="#/quizzes" class="side-link' + a('quizzes') + '">' +
      '<span class="side-num" style="--c:#414d5c">' + ic('grid') + '</span><span class="side-title">' + t('Quiz center', 'مركز الاختبارات') + '</span></a>';
    CH.forEach(function (ch) {
      var best = chState(ch.id).quizBest;
      qItems += '<a href="#/quiz/' + ch.id + '" class="side-link q-link' + a('quiz-' + ch.id) + '">' +
        '<span class="side-num" style="--c:' + ch.color + '">Q' + ch.id + '</span>' +
        '<span class="side-title">' + t('Quiz ', 'اختبار ') + ch.id + ' · ' + esc(ch.short) + '</span>' +
        '<span class="side-score' + (best === null ? '' : best >= PASS ? ' pass' : ' fail') + '">' + (best === null ? '—' : best + '%') + '</span></a>';
    });
    qItems += '<a href="#/final" class="side-link final-link' + a('final') + '">' +
      '<span class="side-num" style="--c:' + FINAL_COLOR + '">' + ic('trophy') + '</span>' +
      '<span class="side-title">' + t('Final exam', 'الاختبار النهائي') + '<small>' + t('All 11 chapters', 'كل الفصول الـ 11') + '</small></span>' +
      '<span class="side-score' + (P.finalBest === null ? '' : P.finalBest >= PASS ? ' pass' : ' fail') + '">' + (P.finalBest === null ? '—' : P.finalBest + '%') + '</span></a>';
    var taken = CH.filter(function (c) { return chState(c.id).quizBest !== null; }).length;
    html += group('quiz', ic('target'), t('Quizzes', 'الاختبارات'), taken + '/' + CH.length, qItems);

    $('#sideNav').innerHTML = html;

    var overall = Math.round(CH.reduce(function (s, c) { return s + chapterPct(c); }, 0) / CH.length);
    $('#overallPct').textContent = overall + '%';
    $('#overallBar').style.width = overall + '%';
    $('#overallText').textContent = t(done + ' of ' + CH.length + ' chapters completed', 'أكملت ' + done + ' من ' + CH.length + ' فصل');
  }

  /* ---------------- Router ---------------- */
  function parseHash() {
    var h = (location.hash || '#/').replace(/^#\/?/, '');
    return h.split('/').filter(Boolean).map(decodeURIComponent);
  }

  function route() {
    var parts = parseHash();
    closeMenu();
    closeSearch();
    if (parts[0] === 'ch' && getCh(+parts[1])) {
      if (parts[2] === 'quiz') { location.replace('#/quiz/' + parts[1]); return; } // old links
      renderChapter(getCh(+parts[1]), parts[2] || 'learn', parts[3]);
    } else if (parts[0] === 'quiz' && getCh(+parts[1])) {
      renderQuizPage(getCh(+parts[1]));
    } else if (parts[0] === 'connections') {
      renderConnections(parts[1]);
    } else if (parts[0] === 'quizzes') {
      renderQuizHub();
    } else if (parts[0] === 'final') {
      renderFinal();
    } else {
      renderHome();
    }
  }

  function setView(html, keepScroll) {
    var v = $('#view');
    v.innerHTML = html;
    v.classList.remove('enter');
    void v.offsetWidth; // restart the enter animation
    v.classList.add('enter');
    addCopyButtons(v);
    if (!keepScroll) window.scrollTo(0, 0);
  }

  /* ---------------- Home ---------------- */
  function renderHome() {
    renderSidebar('home');
    document.title = t('AWS Cloud Ops — Study Hub', 'AWS Cloud Ops — مركز المذاكرة');
    var totalQ = CH.reduce(function (s, c) { return s + qCount(c); }, 0);
    var totalSec = CH.reduce(function (s, c) { return s + c.sections.length; }, 0);
    var done = CH.filter(isDone).length;
    var overall = Math.round(CH.reduce(function (s, c) { return s + chapterPct(c); }, 0) / CH.length);
    var cont = CH.filter(function (c) { return !isDone(c); })[0];

    var html =
      '<section class="hero">' +
      '<h1>' + t('AWS Cloud Operations — Study Hub', 'AWS Cloud Operations — مركز المذاكرة') + '</h1>' +
      '<p>' + t('Everything from your 11 course modules — from IAM and the AWS CLI to CloudFormation and CI/CD — organized into short lessons, key terms, summaries, and quizzes with instant feedback.',
        'كل محتوى الـ 11 فصل — من IAM و AWS CLI إلى CloudFormation و CI/CD — مرتب في دروس قصيرة، مصطلحات، ملخصات، واختبارات تعطيك النتيجة فوراً.') + '</p>' +
      '<div class="hero-stats">' +
      '<div class="hero-stat"><strong>' + overall + '%</strong><span>' + t('Overall progress', 'التقدم العام') + '</span></div>' +
      '<div class="hero-stat"><strong>' + done + ' / ' + CH.length + '</strong><span>' + t('Chapters completed', 'فصول مكتملة') + '</span></div>' +
      '<div class="hero-stat"><strong>' + totalSec + '</strong><span>' + t('Lessons', 'درس') + '</span></div>' +
      '<div class="hero-stat"><strong>' + totalQ + '</strong><span>' + t('Quiz questions', 'سؤال') + '</span></div>' +
      '<div class="hero-stat"><strong>' + (P.finalBest === null ? '—' : P.finalBest + '%') + '</strong><span>' + t('Final exam best', 'أفضل نتيجة نهائي') + '</span></div>' +
      '</div>' +
      '<div class="btn-row" style="margin-top:20px">' +
      (cont ? '<a class="btn accent" href="#/ch/' + cont.id + '">' + ic('play') + t('Continue: Chapter ', 'أكمل: الفصل ') + cont.id + '</a>'
        : '<a class="btn accent" href="#/final">' + ic('trophy') + t('Take the final exam', 'ابدأ الاختبار النهائي') + '</a>') +
      '<a class="btn ghost-light" href="#/quizzes">' + ic('target') + t('Quizzes', 'الاختبارات') + '</a>' +
      '<a class="btn ghost-light" href="#/connections">' + ic('link') + t('Connect the Dots', 'ربط المعلومات') + '</a>' +
      '</div></section>';

    html += '<div class="section-title"><h2>' + t('Chapters', 'الفصول') + '</h2><span>' + done + ' ' + t('completed', 'مكتمل') + '</span></div><div class="ch-grid">';
    CH.forEach(function (ch) {
      var pct = chapterPct(ch);
      var s = chState(ch.id);
      html += '<a class="ch-card" href="#/ch/' + ch.id + '" style="--c:' + ch.color + '">' +
        '<div class="ch-card-top"><span class="ch-icon">' + pad(ch.id) + '</span>' + statusPill(ch) + '</div>' +
        '<div><div class="ch-card-kicker">' + t('MODULE ', 'الفصل ') + ch.id + '</div><h3>' + esc(ch.title) + '</h3></div>' +
        arLine(ch.titleAr) +
        '<div class="bar"><div class="bar-fill" style="width:' + pct + '%"></div></div>' +
        '<div class="ch-card-meta"><span>' + ch.sections.length + ' ' + t('lessons', 'دروس') + ' · ' + qCount(ch) + ' ' + t('questions', 'سؤال') + '</span>' +
        '<span>' + t('Quiz', 'الاختبار') + ': ' + (s.quizBest === null ? '—' : s.quizBest + '%') + '</span></div></a>';
    });
    html += '</div>';

    html += '<div class="btn-row" style="justify-content:center;margin-top:30px">' +
      '<button class="btn ghost sm" id="resetBtn">↺ ' + t('Reset all progress', 'مسح كل التقدم') + '</button></div>';

    setView(html);
    $('#resetBtn').addEventListener('click', function () {
      if (confirm(t('Reset all progress and quiz scores? This cannot be undone.', 'مسح كل التقدم ونتائج الاختبارات؟ لا يمكن التراجع.'))) {
        P = { ch: {}, finalBest: null, finalLast: null };
        save();
        renderHome();
        toast(t('Progress reset', 'تم مسح التقدم'));
      }
    });
  }

  /* ---------------- Chapter ---------------- */
  function tabs() {
    return [
      ['learn', ic('book') + t('Learn', 'الدروس')],
      ['terms', ic('key') + t('Key Terms', 'المصطلحات')],
      ['summary', ic('file') + t('Summary', 'الملخص')],
      ['practice', ic('pencil') + t('Practice', 'تمارين')],
      ['diagrams', ic('image') + t('Diagrams', 'الصور والرسوم')]
    ];
  }

  function renderChapter(ch, tab, sub) {
    var st = chState(ch.id);
    if (!st.visited) { st.visited = true; save(); }
    var TABS = tabs();
    if (!TABS.some(function (x) { return x[0] === tab; })) tab = 'learn';
    renderSidebar('ch-' + ch.id);
    document.title = 'Ch ' + ch.id + ': ' + ch.short + ' — AWS Cloud Ops';
    document.documentElement.style.setProperty('--ch', ch.color);

    var pct = chapterPct(ch);
    var html =
      '<section class="ch-hero" data-mark="' + pad(ch.id) + '">' +
      '<div class="ch-kicker">' + t('Module ' + ch.id + ' of ' + CH.length, 'الفصل ' + ch.id + ' من ' + CH.length) + '</div>' +
      '<h1>' + esc(ch.title) + '</h1>' + arLine(ch.titleAr) +
      '<div class="ch-hero-bar"><div class="bar"><div class="bar-fill" id="chBar" style="width:' + pct + '%"></div></div>' +
      '<span id="chPctText">' + pctText(pct) + '</span>' +
      '<a class="btn accent sm hero-quiz" href="#/quiz/' + ch.id + '">' + ic('target') + t('Take the quiz', 'ابدأ الاختبار') + '</a></div>' +
      '</section>' +
      '<nav class="tabs" role="tablist">' + TABS.map(function (x) {
        return '<a role="tab" class="tab' + (x[0] === tab ? ' active' : '') + '" href="#/ch/' + ch.id + '/' + x[0] + '">' + x[1] + '</a>';
      }).join('') + '<a class="tab tab-quiz" href="#/quiz/' + ch.id + '">' + ic('target') + t('Quiz', 'الاختبار') + '</a><span class="tab-ind"></span></nav>' +
      '<div id="tabBody"></div>' + pager(ch, 'ch');

    setView(html, !!sub);
    placeTabIndicator();
    var body = $('#tabBody');
    if (tab === 'learn') renderLearn(ch, body, sub);
    else if (tab === 'terms') renderTerms(ch, body, sub);
    else if (tab === 'summary') renderSummary(ch, body);
    else if (tab === 'practice') renderPractice(ch, body);
    else if (tab === 'diagrams') renderDiagrams(ch, body, sub);
    addCopyButtons(body);
  }

  /* Underline that slides from the previous tab to the active one. */
  var lastInd = null;
  function placeTabIndicator() {
    var ind = $('.tab-ind'), act = $('.tab.active');
    if (!ind || !act) return;
    var to = { x: act.offsetLeft, w: act.offsetWidth };
    if (lastInd) {
      ind.style.transition = 'none';
      ind.style.width = lastInd.w + 'px';
      ind.style.transform = 'translateX(' + lastInd.x + 'px)';
      void ind.offsetWidth;
      ind.style.transition = '';
    }
    ind.style.width = to.w + 'px';
    ind.style.transform = 'translateX(' + to.x + 'px)';
    lastInd = to;
  }
  window.addEventListener('resize', function () { lastInd = null; placeTabIndicator(); });

  function pctText(pct) { return pct + '% ' + t('complete', 'مكتمل') + (pct === 100 ? ' ✓' : ''); }

  function pager(ch, kind) {
    var prev = getCh(ch.id - 1), next = getCh(ch.id + 1);
    var base = kind === 'quiz' ? '#/quiz/' : '#/ch/';
    var label = function (c) { return (kind === 'quiz' ? t('Quiz ', 'اختبار ') : t('Ch ', 'الفصل ')) + c.id + ': ' + esc(c.short); };
    return '<div class="pager">' +
      (prev ? '<a href="' + base + prev.id + '"><small>← ' + t('Previous', 'السابق') + '</small>' + label(prev) + '</a>'
        : '<a href="' + (kind === 'quiz' ? '#/quizzes' : '#/') + '"><small>← ' + t('Back', 'رجوع') + '</small>' + (kind === 'quiz' ? t('Quiz center', 'مركز الاختبارات') : t('Home', 'الرئيسية')) + '</a>') +
      (next ? '<a class="next" href="' + base + next.id + '"><small>' + t('Next', 'التالي') + ' →</small>' + label(next) + '</a>'
        : '<a class="next" href="#/final"><small>' + t('Next', 'التالي') + ' →</small>' + t('Final exam', 'الاختبار النهائي') + '</a>') +
      '</div>';
  }

  function refreshChapterProgress(ch) {
    var pct = chapterPct(ch);
    var bar = $('#chBar'), txt = $('#chPctText');
    if (bar) bar.style.width = pct + '%';
    if (txt) txt.textContent = pctText(pct);
    renderSidebar();
  }

  /* ----- Learn tab ----- */
  function renderLearn(ch, body, openId) {
    var st = chState(ch.id);
    var html =
      '<div class="overview">' +
      '<div class="card"><h3>' + ic('target') + t('What you will learn', 'ماذا ستتعلم') + '</h3><ul class="objectives">' +
      ch.objectives.map(function (o) { return '<li>' + o + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h3>' + ic('compass') + t('Chapter overview', 'نظرة عامة على الفصل') + '</h3><p>' + ch.overview + '</p>' + H.ar(ch.overviewAr) + '</div>' +
      '</div>' + beginnerCard(ch);

    html += '<div class="toc" id="toc">' + ch.sections.map(function (s, i) {
      return '<a href="#/ch/' + ch.id + '/learn/' + s.id + '" data-sec="' + s.id + '" class="' + (st.read.indexOf(s.id) > -1 ? 'read' : '') + '">' + (i + 1) + '. ' + esc(s.title) + '</a>';
    }).join('') + '</div>';

    html += '<div class="learn-tools"><h2>' + t('Lessons', 'الدروس') + ' (' + ch.sections.length + ')</h2><div class="btn-row">' +
      '<button class="btn ghost sm" id="expandAll">' + t('Expand all', 'فتح الكل') + '</button>' +
      '<button class="btn ghost sm" id="markAll">✓ ' + t('Mark all as read', 'تحديد الكل كمقروء') + '</button></div></div>';

    ch.sections.forEach(function (s, i) {
      var read = st.read.indexOf(s.id) > -1;
      var open = openId ? openId === s.id : i === 0;
      html += '<article class="sec' + (open ? ' open' : '') + (read ? ' is-read' : '') + '" id="sec-' + s.id + '" data-id="' + s.id + '">' +
        '<button class="sec-head" type="button" aria-expanded="' + open + '">' +
        '<span class="sec-num">' + (read ? '✓' : i + 1) + '</span>' +
        '<span class="sec-title">' + esc(s.title) + '</span><span class="sec-chev">' + ic('chevron') + '</span></button>' +
        '<div class="sec-body"><div class="sec-inner">' + beginnerBox(ch, s.id) + s.body + lessonFigs(ch, s.id) + lessonLinks(ch, s.id) +
        '<div class="sec-foot"><button class="btn sm ' + (read ? 'good' : 'ghost') + ' mark-read" type="button">' +
        readLabel(read) + '</button></div></div></div></article>';
    });
    body.innerHTML = html;

    $$('.sec-head', body).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var sec = btn.parentElement;
        sec.classList.toggle('open');
        btn.setAttribute('aria-expanded', sec.classList.contains('open'));
      });
    });
    $$('.mark-read', body).forEach(function (btn) {
      btn.addEventListener('click', function () {
        toggleRead(ch, btn.closest('.sec').getAttribute('data-id'));
      });
    });
    $('#expandAll').addEventListener('click', function () {
      var secs = $$('.sec', body);
      var allOpen = secs.every(function (s) { return s.classList.contains('open'); });
      secs.forEach(function (s) { s.classList.toggle('open', !allOpen); });
      this.textContent = allOpen ? t('Expand all', 'فتح الكل') : t('Collapse all', 'إغلاق الكل');
    });
    $('#markAll').addEventListener('click', function () {
      st.read = ch.sections.map(function (s) { return s.id; });
      save();
      ch.sections.forEach(function (s) { paintRead(s.id, true); });
      refreshChapterProgress(ch);
      toast(t('All lessons marked as read', 'تم تحديد كل الدروس كمقروءة') +
        (st.quizBest !== null && st.quizBest >= PASS ? '' : t(' — now pass the quiz!', ' — الحين اجتز الاختبار!')));
    });

    if (openId) {
      var target = $('#sec-' + CSS.escape(openId));
      if (target) {
        setTimeout(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          target.classList.add('flash');
          setTimeout(function () { target.classList.remove('flash'); }, 1800);
        }, 60);
      }
    }
  }

  /* ----- Beginner layer (js/data/bg*.js) ----- */
  // Wrap Latin words inside Arabic text so they keep left-to-right order (same as <span class="en"> in the chapter files).
  function arText(s) {
    return String(s || '').split(/(<[^>]+>)/).map(function (part) {
      return part.charAt(0) === '<' ? part
        : part.replace(/[A-Za-z0-9(\/][A-Za-z0-9 .,:\/\-+*#=()'_&%$·^−–]*[A-Za-z0-9)%*$]|[A-Za-z]/g, function (m) { return '<span class="en" dir="ltr">' + m + '</span>'; });
    }).join('');
  }

  function beginnerCard(ch) {
    var b = BEGINNER[ch.id];
    if (!b) return '';
    return '<div class="card start-here"><h3>' + ic('compass') + t('Start here — the big picture for beginners', 'ابدأ من هنا — الصورة الكاملة للمبتدئين') + '</h3>' +
      b.story + H.ar(arText(b.storyAr)) +
      '<h4>' + ic('key') + t('Words to know before you start', 'كلمات لازم تعرفها قبل ما تبدأ') + '</h4>' +
      '<dl class="bwords">' + b.words.map(function (w) {
        return '<div><dt>' + w[0] + '</dt><dd>' + w[1] + '<span class="term-ar" dir="rtl" lang="ar">' + arText(w[2]) + '</span></dd></div>';
      }).join('') + '</dl>' +
      '<h4>' + ic('route') + t('How to study each lesson', 'كيف تذاكر كل درس') + '</h4>' +
      H.steps([
        t('Read the blue <b>“In simple words”</b> box first — it gives you the idea.', 'اقرأ أول شي مربع <b>«ببساطة»</b> الأزرق — يعطيك الفكرة.'),
        t('Then read the details under it (tables, commands, examples) — they are the exam material from the slides.', 'بعدين اقرأ التفاصيل تحته (الجداول والأوامر والأمثلة) — هذي مادة الامتحان من الشرائح.'),
        t('Look at the slide pictures in the lesson, then press <b>Mark as read</b>.', 'شوف صور الشرائح داخل الدرس، وبعدين اضغط <b>تم القراءة</b>.'),
        t('At the end, test yourself in the <b>Practice</b> and <b>Quiz</b> tabs.', 'في النهاية اختبر نفسك في تبويب <b>التمارين</b> و<b>الاختبار</b>.')
      ]) + '</div>';
  }

  function beginnerBox(ch, secId) {
    var b = BEGINNER[ch.id], x = b && b.lessons[secId];
    if (!x) return '';
    return '<div class="box simple"><span class="box-title">' + ic('bulb') + t('In simple words', 'ببساطة') + '</span>' +
      '<p>' + x.en + '</p>' +
      (x.like ? '<p class="b-like"><b>Think of it like:</b> ' + x.like + '</p>' : '') +
      (x.keep ? '<p class="b-keep"><b>Remember:</b> ' + x.keep + '</p>' : '') +
      H.ar(arText(x.ar) + (x.keepAr ? '<br><b>تذكّر:</b> ' + arText(x.keepAr) : '')) +
      '</div>';
  }

  function lessonFigs(ch, secId) {
    var fs = figsFor(ch, secId);
    if (!fs.length) return '';
    return '<div class="lesson-figs"><h4>' + ic('image') + t('From the slides', 'من شرائح المحاضرة') + ' (' + fs.length + ')</h4>' + fs.map(figureHtml).join('') + '</div>';
  }

  /* ----- Diagrams tab: every slide picture of the chapter ----- */
  function renderDiagrams(ch, body, focus) {
    var fs = figsFor(ch);
    if (!fs.length) { body.innerHTML = '<div class="card">' + t('No pictures for this chapter.', 'لا توجد صور لهذا الفصل.') + '</div>'; return; }
    var html = '<div class="card" style="padding:16px 20px"><strong>' + ic('image') + t(fs.length + ' diagrams from the chapter slides', fs.length + ' صورة ورسمة من شرائح الفصل') + '</strong>' +
      '<p style="margin:4px 0 0;color:var(--text-soft);font-size:.9rem">' +
      t('Each picture is explained step by step. Click a picture to see it full size.', 'كل صورة مشروحة خطوة بخطوة. اضغط على الصورة لتكبيرها.') + '</p></div>';
    ch.sections.forEach(function (s) {
      var list = figsFor(ch, s.id);
      if (!list.length) return;
      html += '<div class="section-title"><h2>' + esc(s.title) + '</h2><a href="#/ch/' + ch.id + '/learn/' + s.id + '">' + t('Open lesson →', 'افتح الدرس ←') + '</a></div>' +
        list.map(function (f) { return '<div id="fig-' + f.slide + '">' + figureHtml(f) + '</div>'; }).join('');
    });
    body.innerHTML = html;
    if (focus) {
      var el = $('#fig-' + (+focus));
      if (el) setTimeout(function () {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.firstChild.classList.add('flash');
        setTimeout(function () { el.firstChild.classList.remove('flash'); }, 1800);
      }, 60);
    }
  }

  function readLabel(read) { return read ? '✓ ' + t('Read', 'مقروء') : t('Mark as read', 'تحديد كمقروء'); }

  function paintRead(id, read) {
    var sec = $('#sec-' + CSS.escape(id));
    if (!sec) return;
    sec.classList.toggle('is-read', read);
    var idx = $$('.sec').indexOf(sec);
    $('.sec-num', sec).textContent = read ? '✓' : idx + 1;
    var b = $('.mark-read', sec);
    b.className = 'btn sm ' + (read ? 'good' : 'ghost') + ' mark-read';
    b.textContent = readLabel(read);
    var link = $('#toc a[data-sec="' + id + '"]');
    if (link) link.classList.toggle('read', read);
  }

  /* Scroll so the TOP of the next lesson sits just under the sticky top bar + tabs.
     Wait until the lesson above has finished collapsing — scrolling earlier aims at a
     position that moves up as it shrinks, so you would land in the middle/end of the next lesson. */
  function scrollToLessonStart(prev, next) {
    var done = false;
    function go() {
      if (done) return;
      done = true;
      var bar = $('.topbar'), tabs = $('.tabs');
      var offset = (bar ? bar.offsetHeight : 0) + (tabs ? tabs.offsetHeight : 0) + 12;
      var y = next.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
    var body = prev && $('.sec-body', prev);
    var animated = body && parseFloat(getComputedStyle(body).transitionDuration) > 0;
    if (!animated) { requestAnimationFrame(go); return; } // reduced motion: layout is already final
    body.addEventListener('transitionend', function onEnd(e) {
      if (e.target !== body) return;
      body.removeEventListener('transitionend', onEnd);
      go();
    });
    setTimeout(go, 1500); // safety net only, if transitionend never fires
  }

  function toggleRead(ch, id) {
    var st = chState(ch.id);
    var i = st.read.indexOf(id);
    var nowRead = i === -1;
    if (nowRead) st.read.push(id); else st.read.splice(i, 1);
    save();
    paintRead(id, nowRead);
    refreshChapterProgress(ch);
    if (nowRead) {
      // collapse this one and open the next lesson
      var sec = $('#sec-' + CSS.escape(id));
      var next = sec && sec.nextElementSibling;
      if (sec) sec.classList.remove('open');
      if (next && next.classList.contains('sec')) {
        next.classList.add('open');
        scrollToLessonStart(sec, next);
      } else {
        toast(isDone(ch) ? t('Chapter completed!', 'أكملت الفصل!') : t('All lessons done — try the quiz!', 'خلصت الدروس — جرّب الاختبار!'));
      }
    }
  }

  /* ----- Key terms tab ----- */
  function renderTerms(ch, body, focusIdx) {
    var html = '<div class="terms-filter"><input type="search" id="termFilter" placeholder="' +
      t('Filter ' + ch.terms.length + ' terms…', 'ابحث في ' + ch.terms.length + ' مصطلح…') + '"></div><div class="terms" id="termGrid">';
    ch.terms.forEach(function (x, i) {
      html += '<div class="term" id="term-' + i + '"><h4>' + esc(x[0]) + '</h4><p>' + x[1] + '</p><p class="term-ar" dir="rtl">' + x[2] + '</p></div>';
    });
    body.innerHTML = html + '</div>';
    $('#termFilter').addEventListener('input', function () {
      var q = this.value.trim().toLowerCase();
      $$('.term', body).forEach(function (el) {
        el.style.display = !q || el.textContent.toLowerCase().indexOf(q) > -1 ? '' : 'none';
      });
    });
    if (focusIdx !== undefined) {
      var el = $('#term-' + (+focusIdx));
      if (el) setTimeout(function () {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('flash');
        setTimeout(function () { el.classList.remove('flash'); }, 1800);
      }, 60);
    }
  }

  /* ----- Summary tab ----- */
  function renderSummary(ch, body) {
    body.innerHTML =
      '<div class="card"><h3>' + ic('file') + t('Chapter summary', 'ملخص الفصل') + '</h3><ul class="summary-list">' +
      ch.summary.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ul>' +
      H.ar(ch.summaryAr) + '</div>' +
      '<div class="card"><h3>' + ic('star') + t('Key takeaways to remember for the exam', 'أهم النقاط للامتحان') + '</h3><div class="keypoints">' +
      ch.keyPoints.map(function (k, i) { return '<div class="keypoint"><b>' + (i + 1) + '</b><span>' + k + '</span></div>'; }).join('') +
      '</div></div>' +
      '<div class="btn-row"><a class="btn" href="#/quiz/' + ch.id + '">' + ic('target') + t('Test yourself now', 'اختبر نفسك الآن') + '</a>' +
      '<a class="btn ghost" href="#/ch/' + ch.id + '/practice">' + ic('pencil') + t('Practice questions', 'أسئلة تمارين') + '</a></div>';
  }

  /* ----- Practice tab ----- */
  function renderPractice(ch, body) {
    var showTxt = t('Show answer', 'إظهار الإجابة'), hideTxt = t('Hide answer', 'إخفاء الإجابة');
    var html = '<div class="card" style="padding:16px 20px"><strong>' + ic('pencil') + t('Practice questions with answers', 'أسئلة تمارين مع الإجابات') + '</strong>' +
      '<p style="margin:4px 0 0;color:var(--text-soft);font-size:.9rem">' +
      t('Try to answer in your head (or on paper) first, then reveal the model answer.', 'حاول تجاوب بنفسك أولاً، وبعدين اضغط لإظهار الإجابة.') + '</p>' +
      '<div class="btn-row" style="margin-top:10px"><button class="btn ghost sm" id="revealAll" data-show="1">' + t('Show all answers', 'إظهار كل الإجابات') + '</button></div></div>';
    ch.practice.forEach(function (p, i) {
      html += '<div class="pq"><div class="pq-q"><span>Q' + (i + 1) + '.</span><div>' + p.q + '</div></div>' +
        '<div class="pq-a">' + p.a + '</div><button class="btn ghost sm reveal" type="button">' + showTxt + '</button></div>';
    });

    html += '<div class="section-title"><h2>' + t('True or False — quick check', 'صح أو خطأ — مراجعة سريعة') + '</h2><span>' + t('tap your answer', 'اختر إجابتك') + '</span></div><div class="tf-list">';
    ch.tf.forEach(function (x, i) {
      html += '<div class="pq tfq-wrap" data-i="' + i + '"><div class="tfq"><div class="tfq-text">' + (i + 1) + '. ' + x.q + '</div>' +
        '<div class="btn-row"><button class="btn ghost sm tfbtn" data-v="1">' + t('True', 'صح') + '</button><button class="btn ghost sm tfbtn" data-v="0">' + t('False', 'خطأ') + '</button></div></div>' +
        '<div class="pq-a"></div></div>';
    });
    html += '</div><div class="btn-row" style="margin-top:16px"><a class="btn" href="#/quiz/' + ch.id + '">' + ic('target') + t('Take the full chapter quiz', 'ابدأ اختبار الفصل الكامل') + '</a></div>';
    body.innerHTML = html;

    $$('.reveal', body).forEach(function (b) {
      b.addEventListener('click', function () {
        var pq = b.closest('.pq');
        pq.classList.toggle('show');
        b.textContent = pq.classList.contains('show') ? hideTxt : showTxt;
      });
    });
    $('#revealAll').addEventListener('click', function () {
      var show = this.getAttribute('data-show') === '1';
      $$('.reveal', body).forEach(function (b) {
        b.closest('.pq').classList.toggle('show', show);
        b.textContent = show ? hideTxt : showTxt;
      });
      this.setAttribute('data-show', show ? '0' : '1');
      this.textContent = show ? t('Hide all answers', 'إخفاء كل الإجابات') : t('Show all answers', 'إظهار كل الإجابات');
    });
    $$('.tfq-wrap', body).forEach(function (w) {
      var item = ch.tf[+w.getAttribute('data-i')];
      $$('.tfbtn', w).forEach(function (b) {
        b.addEventListener('click', function () {
          var picked = b.getAttribute('data-v') === '1';
          var ok = picked === item.a;
          $$('.tfbtn', w).forEach(function (x) { x.disabled = true; });
          b.className = 'btn sm ' + (ok ? 'good' : '') + ' tfbtn';
          if (!ok) b.style.background = 'var(--bad)';
          var a = $('.pq-a', w);
          a.style.borderLeftColor = ok ? 'var(--good)' : 'var(--bad)';
          a.style.background = ok ? 'var(--good-soft)' : 'var(--bad-soft)';
          a.innerHTML = '<strong>' + (ok ? ic('ok') + t('Correct!', 'صحيح!') : ic('no') + t('Not quite.', 'ليس تماماً.')) + '</strong> ' +
            t('The statement is ', 'العبارة ') + '<b>' + (item.a ? t('TRUE', 'صحيحة') : t('FALSE', 'خاطئة')) + '</b>. ' + item.e;
          w.classList.add('show');
        });
      });
    });
  }

  /* ---------------- Quiz engine ---------------- */
  function normalize(ch, kind) {
    var list = [];
    if (kind !== 'tf') ch.mcq.forEach(function (m) {
      list.push({ type: 'mcq', q: m.q, opts: m.o.slice(), ans: m.a, e: m.e, ch: ch.id });
    });
    if (kind !== 'mcq') ch.tf.forEach(function (x) {
      list.push({ type: 'tf', q: x.q, opts: [t('True', 'صح'), t('False', 'خطأ')], ans: x.a ? 0 : 1, e: x.e, ch: ch.id });
    });
    return list;
  }
  function shuffleOptions(q) {
    if (q.type !== 'mcq' || q.opts.some(function (o) { return /of the above|both/i.test(o); })) return q;
    var order = shuffle(q.opts.map(function (_, i) { return i; }));
    return {
      type: q.type, q: q.q, e: q.e, ch: q.ch,
      opts: order.map(function (i) { return q.opts[i]; }),
      ans: order.indexOf(q.ans)
    };
  }

  /**
   * Runs a quiz inside `root`.
   * opts: { questions, color, onFinish(result), showChapter, onRestart }
   */
  function runQuiz(root, opts) {
    var qs = opts.questions.map(shuffleOptions);
    var idx = 0, score = 0, answers = [];
    var keyHandler;

    function show() {
      var q = qs[idx];
      var letters = ['A', 'B', 'C', 'D', 'E', 'F'];
      var chap = getCh(q.ch);
      root.innerHTML =
        '<div class="quiz">' +
        '<div class="quiz-top"><span>' + t('Question', 'سؤال') + ' <b>' + (idx + 1) + '</b> ' + t('of', 'من') + ' ' + qs.length + '</span>' +
        '<span class="score-live">' + t('Score', 'النتيجة') + ': ' + score + ' / ' + idx + '</span></div>' +
        '<div class="quiz-progress"><div style="width:' + (idx / qs.length) * 100 + '%"></div></div>' +
        '<div class="q-card"><span class="q-type">' + (q.type === 'tf' ? t('True / False', 'صح / خطأ') : t('Multiple choice', 'اختيار من متعدد')) + '</span>' +
        (opts.showChapter ? '<span class="q-chapter">' + t('Chapter ', 'الفصل ') + chap.id + ' · ' + esc(chap.short) + '</span>' : '') +
        '<div class="q-text">' + q.q + '</div>' +
        '<div class="opts' + (q.type === 'tf' ? ' tf' : '') + '">' +
        q.opts.map(function (o, i) {
          return '<button class="opt" type="button" data-i="' + i + '"><span class="opt-key">' + (q.type === 'tf' ? (i === 0 ? '✓' : '✗') : letters[i]) + '</span><span>' + o + '</span></button>';
        }).join('') + '</div><div id="fb"></div>' +
        '<div class="quiz-nav"><button class="btn ghost sm" id="quitQuiz" type="button">' + ic('x') + t('Quit', 'إنهاء') + '</button>' +
        '<button class="btn" id="nextQ" type="button" style="display:none">' + (idx === qs.length - 1 ? t('See results →', 'عرض النتيجة ←') : t('Next →', 'التالي ←')) + '</button></div></div>' +
        '<p class="kbd-hint">' + t('Keyboard: press ', 'لوحة المفاتيح: اضغط ') + (q.type === 'tf' ? 'T / F' : 'A–' + letters[q.opts.length - 1]) +
        t(' to answer, Enter for next', ' للإجابة، و Enter للتالي') + '</p></div>';

      $$('.opt', root).forEach(function (b) {
        b.addEventListener('click', function () { answer(+b.getAttribute('data-i')); });
      });
      $('#nextQ', root).addEventListener('click', next);
      $('#quitQuiz', root).addEventListener('click', function () {
        if (confirm(t('Quit this quiz? Your answers so far will not be saved.', 'إنهاء الاختبار؟ إجاباتك لن تُحفظ.'))) { cleanup(); opts.onRestart(); }
      });
    }

    function answer(i) {
      var q = qs[idx];
      if (answers[idx] !== undefined) return;
      var ok = i === q.ans;
      answers[idx] = i;
      if (ok) score++;
      $$('.opt', root).forEach(function (b, j) {
        b.disabled = true;
        if (j === q.ans) b.classList.add('correct');
        else if (j === i) b.classList.add('wrong');
      });
      $('#fb', root).innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><strong>' +
        (ok ? ic('ok') + t('Correct!', 'إجابة صحيحة!') : ic('no') + t('Incorrect — the correct answer is: ', 'إجابة خاطئة — الصحيح هو: ') + q.opts[q.ans]) + '</strong>' + q.e + '</div>';
      $('.score-live', root).textContent = t('Score', 'النتيجة') + ': ' + score + ' / ' + (idx + 1);
      var n = $('#nextQ', root);
      n.style.display = '';
      n.focus({ preventScroll: true });
    }

    function next() {
      if (answers[idx] === undefined) return;
      if (idx < qs.length - 1) { idx++; show(); window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY - 140, behavior: 'smooth' }); }
      else finish();
    }

    function finish() {
      cleanup();
      var pct = Math.round((score / qs.length) * 100);
      opts.onFinish({ score: score, total: qs.length, pct: pct, qs: qs, answers: answers });
    }

    function cleanup() { document.removeEventListener('keydown', keyHandler); }

    keyHandler = function (e) {
      if (!document.body.contains(root) || !$('.q-card', root)) { cleanup(); return; }
      if (e.target.tagName === 'INPUT') return;
      var q = qs[idx];
      var k = e.key.toLowerCase();
      if (k === 'enter' && answers[idx] !== undefined) { e.preventDefault(); next(); return; }
      if (answers[idx] !== undefined) return;
      if (q.type === 'tf' && (k === 't' || k === 'f')) answer(k === 't' ? 0 : 1);
      else if (q.type === 'mcq') {
        var n = 'abcdef'.indexOf(k);
        if (n > -1 && n < q.opts.length) answer(n);
      }
    };
    document.addEventListener('keydown', keyHandler);
    show();
  }

  function resultHtml(res, color, msgExtra) {
    var r = 64, c = 2 * Math.PI * r;
    var msg = res.pct >= 90 ? t('Excellent!', 'ممتاز جداً!') :
      res.pct >= PASS ? t('Well done — you passed!', 'أحسنت — نجحت!') :
        res.pct >= 50 ? t('Good effort — review the explanations and try again.', 'قربت! راجع الشرح وحاول مرة ثانية.') :
          t('Keep studying — read the lessons again, then retry.', 'لا تستسلم — راجع الدروس ثم حاول مرة ثانية.');
    var html = '<div class="card result"><div class="result-ring"><svg width="150" height="150" viewBox="0 0 150 150">' +
      '<circle class="bg" cx="75" cy="75" r="' + r + '"/><circle class="fg" id="resFg" cx="75" cy="75" r="' + r + '" stroke="' + color + '" stroke-dasharray="' + c + '" stroke-dashoffset="' + c + '"/></svg>' +
      '<div class="val">' + res.pct + '%</div></div>' +
      '<h2>' + res.score + ' / ' + res.total + ' ' + t('correct', 'صحيحة') + '</h2><p class="msg">' + msg + '</p>' + (msgExtra || '');
    return { html: html, offset: c - (c * res.pct) / 100 };
  }

  function reviewHtml(res) {
    var wrong = [];
    res.qs.forEach(function (q, i) { if (res.answers[i] !== q.ans) wrong.push([q, i]); });
    if (!wrong.length) return '<p class="perfect">' + ic('ok') + t('Perfect — no mistakes to review!', 'ممتاز — ما فيه أخطاء!') + '</p>';
    return '<div class="review"><h3>' + t('Review your mistakes', 'راجع أخطاءك') + ' (' + wrong.length + ')</h3>' + wrong.map(function (w) {
      var q = w[0], i = w[1];
      return '<div class="review-item"><div class="ri-q">' + q.q + '</div>' +
        '<div class="ri-y">' + t('Your answer: ', 'إجابتك: ') + q.opts[res.answers[i]] + '</div>' +
        '<div class="ri-a">' + t('Correct answer: ', 'الإجابة الصحيحة: ') + q.opts[q.ans] + '</div>' +
        '<div class="ri-e">' + q.e + '</div></div>';
    }).join('') + '</div>';
  }

  function animateRing(offset) {
    requestAnimationFrame(function () { setTimeout(function () { var fg = $('#resFg'); if (fg) fg.style.strokeDashoffset = offset; }, 50); });
  }

  /* ---------------- Quiz section ---------------- */
  function renderQuizHub() {
    renderSidebar('quizzes');
    document.title = t('Quizzes — AWS Cloud Ops', 'الاختبارات — AWS Cloud Ops');
    document.documentElement.style.setProperty('--ch', FINAL_COLOR);
    var taken = CH.filter(function (c) { return chState(c.id).quizBest !== null; }).length;
    var passed = CH.filter(function (c) { var b = chState(c.id).quizBest; return b !== null && b >= PASS; }).length;
    var total = CH.reduce(function (s, c) { return s + qCount(c); }, 0);

    var html = '<section class="ch-hero" data-mark="Q" style="--ch:' + FINAL_COLOR + '">' +
      '<div class="ch-kicker">' + t('Quiz center', 'مركز الاختبارات') + '</div>' +
      '<h1>' + t('Test yourself', 'اختبر نفسك') + '</h1>' +
      '<p class="hero-sub">' + t('One quiz for every chapter, plus a final exam that mixes questions from all 11 chapters. Score ' + PASS + '% or more to pass a chapter quiz.',
        'اختبار لكل فصل، واختبار نهائي يجمع أسئلة من كل الفصول الـ 11. لازم ' + PASS + '% أو أكثر عشان تجتاز اختبار الفصل.') + '</p>' +
      '<div class="ch-hero-bar"><span>' + ic('ok') + passed + ' / ' + CH.length + ' ' + t('passed', 'ناجح') + '</span><span>' + ic('file') + taken + ' / ' + CH.length + ' ' + t('taken', 'تم اختباره') + '</span><span>' + ic('help') + total + ' ' + t('questions', 'سؤال') + '</span></div>' +
      '</section>';

    html += '<a class="final-card" href="#/final"><span class="final-ic">' + ic('trophy') + '</span><span class="final-txt"><strong>' + t('Final exam — all chapters', 'الاختبار النهائي — كل الفصول') + '</strong>' +
      '<small>' + t('Random questions from all 11 chapters, with a score for each chapter.', 'أسئلة عشوائية من كل الفصول، مع درجتك في كل فصل.') + '</small></span>' +
      scorePill(P.finalBest) + '<span class="btn accent sm">' + t('Start →', 'ابدأ ←') + '</span></a>';

    html += '<div class="section-title"><h2>' + t('Chapter quizzes', 'اختبارات الفصول') + '</h2><span>' + passed + ' ' + t('passed', 'ناجح') + '</span></div><div class="ch-grid">';
    CH.forEach(function (ch) {
      var best = chState(ch.id).quizBest;
      html += '<a class="ch-card" href="#/quiz/' + ch.id + '" style="--c:' + ch.color + '">' +
        '<div class="ch-card-top"><span class="ch-icon">' + pad(ch.id) + '</span>' + scorePill(best) + '</div>' +
        '<div><div class="ch-card-kicker">' + t('QUIZ ', 'اختبار ') + ch.id + '</div><h3>' + esc(ch.short) + '</h3></div>' +
        arLine(ch.titleAr) +
        '<div class="bar"><div class="bar-fill" style="width:' + (best || 0) + '%"></div></div>' +
        '<div class="ch-card-meta"><span>' + ch.mcq.length + ' ' + t('MCQ', 'اختيار') + ' · ' + ch.tf.length + ' ' + t('True/False', 'صح/خطأ') + '</span>' +
        '<span>' + t('Start →', 'ابدأ ←') + '</span></div></a>';
    });
    html += '</div>';
    setView(html);
  }

  function renderQuizPage(ch) {
    renderSidebar('quiz-' + ch.id);
    document.title = t('Quiz ', 'اختبار ') + ch.id + ': ' + ch.short + ' — AWS Cloud Ops';
    document.documentElement.style.setProperty('--ch', ch.color);
    var html = '<section class="ch-hero" data-mark="Q' + ch.id + '">' +
      '<div class="ch-kicker">' + t('Chapter quiz · ' + ch.id + ' of ' + CH.length, 'اختبار الفصل · ' + ch.id + ' من ' + CH.length) + '</div>' +
      '<h1>' + t('Quiz ', 'اختبار ') + ch.id + ': ' + esc(ch.title) + '</h1>' + arLine(ch.titleAr) +
      '<div class="ch-hero-bar"><a class="btn ghost-light sm" href="#/ch/' + ch.id + '">' + ic('book') + t('Study this chapter', 'ذاكر هذا الفصل') + '</a>' +
      '<a class="btn ghost-light sm" href="#/quizzes">' + ic('grid') + t('All quizzes', 'كل الاختبارات') + '</a></div>' +
      '</section><div id="tabBody" style="margin-top:20px"></div>' + pager(ch, 'quiz');
    setView(html);
    renderChapterQuiz(ch, $('#tabBody'));
  }

  function renderChapterQuiz(ch, body) {
    var st = chState(ch.id);
    var mode = 'all';
    function start() {
      var html = '<div class="quiz"><div class="card quiz-start"><div class="big">' + ic('target') + '</div>' +
        '<h2>' + t('Chapter ' + ch.id + ' Quiz', 'اختبار الفصل ' + ch.id) + '</h2>' +
        '<p style="color:var(--text-soft)">' + t(ch.mcq.length + ' multiple-choice + ' + ch.tf.length + ' true/false questions. You get instant feedback and an explanation after every answer.',
          ch.mcq.length + ' سؤال اختيار من متعدد + ' + ch.tf.length + ' سؤال صح/خطأ. بعد كل إجابة يظهر لك الصح والشرح فوراً.') + '</p>' +
        '<div class="choice-row">' +
        '<button class="choice sel" data-m="all">' + t('All', 'الكل') + ' (' + qCount(ch) + ')</button>' +
        '<button class="choice" data-m="mcq">' + t('MCQ only', 'اختيار فقط') + ' (' + ch.mcq.length + ')</button>' +
        '<button class="choice" data-m="tf">' + t('True/False only', 'صح/خطأ فقط') + ' (' + ch.tf.length + ')</button></div>' +
        '<p style="font-size:.88rem;color:var(--muted)">' + t('Best score: ', 'أفضل نتيجة: ') + '<b>' + (st.quizBest === null ? t('not taken yet', 'لم يُختبر بعد') : st.quizBest + '%') + '</b> · ' +
        t('Pass mark: ' + PASS + '% (counts toward chapter completion)', 'درجة النجاح: ' + PASS + '% (تُحسب في إكمال الفصل)') + '</p>' +
        '<button class="btn" id="startQuiz">' + t('Start quiz →', 'ابدأ الاختبار ←') + '</button></div></div>';
      body.innerHTML = html;
      $$('.choice', body).forEach(function (c) {
        c.addEventListener('click', function () {
          $$('.choice', body).forEach(function (x) { x.classList.remove('sel'); });
          c.classList.add('sel');
          mode = c.getAttribute('data-m');
        });
      });
      $('#startQuiz').addEventListener('click', function () {
        runQuiz(body, {
          questions: shuffle(normalize(ch, mode)),
          color: ch.color,
          onRestart: start,
          onFinish: function (res) {
            var counts = mode === 'all';
            var improved = false;
            if (counts) {
              improved = st.quizBest === null || res.pct > st.quizBest;
              st.quizLast = res.pct;
              if (improved) st.quizBest = res.pct;
              save();
              refreshChapterProgress(ch);
            }
            var extra = counts
              ? '<p style="font-size:.88rem;color:var(--muted)">' + (improved ? t('New best score saved! ', 'تم حفظ أفضل نتيجة جديدة! ') : t('Best score: ', 'أفضل نتيجة: ') + st.quizBest + '%. ') +
                (res.pct >= PASS ? t('Quiz requirement complete for this chapter.', 'اجتزت اختبار هذا الفصل.') : t('Score ' + PASS + '%+ to complete the chapter.', 'تحتاج ' + PASS + '% أو أكثر لإكمال الفصل.')) + '</p>'
              : '<p style="font-size:.88rem;color:var(--muted)">' + t('Practice mode — only the full quiz (All) is saved to your progress.', 'وضع تدريب — فقط الاختبار الكامل (الكل) يُحفظ في تقدمك.') + '</p>';
            var r = resultHtml(res, ch.color, extra);
            var nx = getCh(ch.id + 1);
            body.innerHTML = '<div class="quiz">' + r.html +
              '<div class="btn-row" style="justify-content:center;margin-top:14px">' +
              '<button class="btn" id="retry">↺ ' + t('Try again', 'حاول مرة ثانية') + '</button>' +
              '<a class="btn ghost" href="#/ch/' + ch.id + '">' + ic('book') + t('Review chapter', 'راجع الفصل') + '</a>' +
              (nx ? '<a class="btn ghost" href="#/quiz/' + nx.id + '">' + t('Next quiz →', 'الاختبار التالي ←') + '</a>' : '<a class="btn ghost" href="#/final">' + ic('trophy') + t('Final exam →', 'الاختبار النهائي ←') + '</a>') +
              '</div>' + reviewHtml(res) + '</div></div>';
            animateRing(r.offset);
            $('#retry').addEventListener('click', start);
            if (counts && isDone(ch)) toast(t('Chapter ' + ch.id + ' completed!', 'أكملت الفصل ' + ch.id + '!'));
          }
        });
      });
    }
    start();
  }

  /* ---------------- Final exam ---------------- */
  function renderFinal() {
    renderSidebar('final');
    document.title = t('Final Exam — AWS Cloud Ops', 'الاختبار النهائي — AWS Cloud Ops');
    document.documentElement.style.setProperty('--ch', FINAL_COLOR);
    var perCh = 3;
    var html =
      '<section class="ch-hero" data-mark="∑" style="--ch:' + FINAL_COLOR + '">' +
      '<div class="ch-kicker">' + t('Comprehensive exam', 'اختبار شامل') + '</div><h1>' + t('Final Exam — All 11 Chapters', 'الاختبار النهائي — كل الفصول الـ 11') + '</h1>' +
      '<div class="ch-hero-bar"><a class="btn ghost-light sm" href="#/quizzes">' + ic('grid') + t('All quizzes', 'كل الاختبارات') + '</a></div></section>' +
      '<div id="finalBody" style="margin-top:20px"></div>';
    setView(html);
    var body = $('#finalBody');

    function start() {
      var total = CH.reduce(function (s, c) { return s + qCount(c); }, 0);
      body.innerHTML = '<div class="quiz"><div class="card quiz-start"><div class="big">' + ic('trophy') + '</div><h2>' + t('Ready for the final exam?', 'جاهز للاختبار النهائي؟') + '</h2>' +
        '<p style="color:var(--text-soft)">' + t('Questions are picked at random from every chapter (bank of ' + total + ' questions), so each attempt is different. At the end you get a score for each chapter so you know what to review.',
          'الأسئلة تُختار عشوائياً من كل الفصول (من بنك فيه ' + total + ' سؤال)، فكل محاولة مختلفة. في النهاية تشوف درجتك في كل فصل عشان تعرف وين تحتاج مراجعة.') + '</p>' +
        '<p style="font-weight:600;margin-bottom:0">' + t('Questions per chapter:', 'عدد الأسئلة لكل فصل:') + '</p>' +
        '<div class="choice-row">' +
        [2, 3, 5, 8].map(function (n) {
          return '<button class="choice' + (n === perCh ? ' sel' : '') + '" data-n="' + n + '">' + n + ' × 11 = ' + n * 11 + '</button>';
        }).join('') + '</div>' +
        '<p style="font-size:.88rem;color:var(--muted)">' + t('Best score: ', 'أفضل نتيجة: ') + '<b>' + (P.finalBest === null ? t('not taken yet', 'لم يُختبر بعد') : P.finalBest + '%') + '</b></p>' +
        '<button class="btn" id="startFinal">' + t('Start final exam →', 'ابدأ الاختبار النهائي ←') + '</button></div></div>';
      $$('.choice', body).forEach(function (c) {
        c.addEventListener('click', function () {
          $$('.choice', body).forEach(function (x) { x.classList.remove('sel'); });
          c.classList.add('sel');
          perCh = +c.getAttribute('data-n');
        });
      });
      $('#startFinal').addEventListener('click', function () {
        var qs = [];
        CH.forEach(function (ch) {
          qs = qs.concat(shuffle(normalize(ch, 'all')).slice(0, perCh));
        });
        runQuiz(body, {
          questions: shuffle(qs),
          color: FINAL_COLOR,
          showChapter: true,
          onRestart: start,
          onFinish: function (res) {
            var improved = P.finalBest === null || res.pct > P.finalBest;
            P.finalLast = res.pct;
            if (improved) P.finalBest = res.pct;
            save();
            renderSidebar('final');
            // per-chapter breakdown
            var by = {};
            res.qs.forEach(function (q, i) {
              by[q.ch] = by[q.ch] || [0, 0];
              by[q.ch][1]++;
              if (res.answers[i] === q.ans) by[q.ch][0]++;
            });
            var bd = '<div class="breakdown"><h3>' + t('Score by chapter', 'الدرجة حسب الفصل') + '</h3>' + CH.map(function (ch) {
              var b = by[ch.id] || [0, 0];
              var p = b[1] ? Math.round((b[0] / b[1]) * 100) : 0;
              return '<div class="bd-row" style="--c:' + ch.color + '"><a href="#/ch/' + ch.id + '">' + ch.id + '. ' + esc(ch.short) + '</a>' +
                '<div class="bar"><div class="bar-fill" style="width:' + p + '%;background:' + (p >= PASS ? 'var(--good)' : p >= 50 ? 'var(--accent)' : 'var(--bad)') + '"></div></div>' +
                '<b>' + b[0] + '/' + b[1] + '</b></div>';
            }).join('') + '</div>';
            var weak = CH.filter(function (ch) { var b = by[ch.id]; return b && b[0] / b[1] < 0.6; });
            var extra = '<p style="font-size:.88rem;color:var(--muted)">' + (improved ? t('New best score saved!', 'تم حفظ أفضل نتيجة جديدة!') : t('Best score: ', 'أفضل نتيجة: ') + P.finalBest + '%') + '</p>' +
              (weak.length ? '<p class="weak">' + ic('pin') + t('Review these chapters: ', 'راجع هذه الفصول: ') + weak.map(function (c) { return '<a href="#/ch/' + c.id + '">' + t('Ch ', 'الفصل ') + c.id + '</a>'; }).join(', ') + '</p>' : '');
            var r = resultHtml(res, FINAL_COLOR, extra);
            body.innerHTML = '<div class="quiz">' + r.html + bd +
              '<div class="btn-row" style="justify-content:center;margin-top:16px"><button class="btn" id="retryFinal">↺ ' + t('New random exam', 'اختبار عشوائي جديد') + '</button>' +
              '<a class="btn ghost" href="#/quizzes">' + ic('grid') + t('All quizzes', 'كل الاختبارات') + '</a></div>' + reviewHtml(res) + '</div></div>';
            animateRing(r.offset);
            $('#retryFinal').addEventListener('click', start);
          }
        });
      });
    }
    start();
  }

  /* ---------------- Search ---------------- */
  var INDEX = [];
  function buildIndex() {
    CONN.forEach(function (th) {
      INDEX.push({ ch: getCh(th.stops[0].ch), kind: 'connection', title: th.title, text: stripHtml(th.idea + ' ' + th.ideaAr + ' ' + th.titleAr + ' ' + th.stops.map(function (x) { return x.en; }).join(' ')), href: '#/connections/' + th.id, badge: ic('link') });
    });
    CH.forEach(function (ch) {
      INDEX.push({ ch: ch, kind: 'chapter', title: ch.title, text: stripHtml(ch.overview + ' ' + ch.overviewAr + ' ' + ch.titleAr), href: '#/ch/' + ch.id });
      ch.sections.forEach(function (s) {
        var bl = BEGINNER[ch.id] && BEGINNER[ch.id].lessons[s.id];
        INDEX.push({ ch: ch, kind: 'lesson', title: s.title, text: stripHtml(s.body + (bl ? ' ' + bl.en + ' ' + (bl.like || '') + ' ' + bl.ar : '')), href: '#/ch/' + ch.id + '/learn/' + s.id });
      });
      figsFor(ch).forEach(function (f) {
        INDEX.push({ ch: ch, kind: 'diagram', title: f.title, text: stripHtml(f.en + ' ' + f.ar), href: '#/ch/' + ch.id + '/diagrams/' + f.slide });
      });
      ch.terms.forEach(function (x, i) {
        INDEX.push({ ch: ch, kind: 'term', title: x[0], text: stripHtml(x[1] + ' ' + x[2]), href: '#/ch/' + ch.id + '/terms/' + i });
      });
    });
    INDEX.forEach(function (it) { it.lt = it.title.toLowerCase(); it.lx = it.text.toLowerCase(); });
  }
  function kindLabel(k) {
    return k === 'chapter' ? t('Chapter', 'فصل') : k === 'lesson' ? t('Lesson', 'درس') : k === 'diagram' ? t('Diagram', 'صورة') : k === 'connection' ? t('Connection', 'ربط') : t('Term', 'مصطلح');
  }

  function search(q) {
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    var res = [];
    INDEX.forEach(function (it) {
      var score = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i];
        var inT = it.lt.indexOf(w) > -1, inX = it.lx.indexOf(w) > -1;
        if (!inT && !inX) return;
        score += inT ? 10 : 1;
        if (inX) score += Math.min(it.lx.split(w).length - 1, 5) * 0.3;
      }
      if (it.lt === q.toLowerCase()) score += 30;
      if (it.kind === 'term') score += 2;
      res.push({ it: it, score: score });
    });
    return res.sort(function (a, b) { return b.score - a.score; }).slice(0, 14).map(function (r) { return r.it; });
  }

  function highlight(text, words) {
    var safe = esc(text);
    words.forEach(function (w) {
      if (w.length < 2) return;
      var re = new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      safe = safe.replace(re, '<mark>$1</mark>');
    });
    return safe;
  }
  function snippet(text, word) {
    var i = text.toLowerCase().indexOf(word);
    if (i < 0) return text.slice(0, 150);
    var s = Math.max(0, i - 60);
    return (s > 0 ? '… ' : '') + text.slice(s, s + 170) + '…';
  }

  var selIdx = -1;
  function renderSearch() {
    var q = $('#searchInput').value.trim();
    var box = $('#searchResults');
    if (q.length < 2) { box.classList.remove('open'); return; }
    var words = q.toLowerCase().split(/\s+/).filter(Boolean);
    var res = search(q);
    selIdx = -1;
    if (!res.length) {
      box.innerHTML = '<div class="sr-empty">' + t('No results for “' + esc(q) + '”. Try another word (e.g. “NAT”, “snapshot”, “IAM role”).',
        'لا توجد نتائج لـ “' + esc(q) + '”. جرّب كلمة ثانية (مثل “NAT” أو “snapshot”).') + '</div>';
    } else {
      box.innerHTML = res.map(function (it) {
        return '<a class="sr-item" href="' + it.href + '"><div class="sr-top"><span class="sr-badge" style="--c:' + (it.badge ? '#0f766e' : it.ch.color) + '">' + (it.badge || t('Ch ', 'ف ') + it.ch.id) + '</span>' +
          '<span>' + highlight(it.title, words) + '</span><span class="sr-kind">' + kindLabel(it.kind) + '</span></div>' +
          '<div class="sr-snip">' + highlight(snippet(it.text, words[0]), words) + '</div></a>';
      }).join('');
    }
    box.classList.add('open');
  }
  function closeSearch() {
    $('#searchResults').classList.remove('open');
  }

  /* ---------------- Menu / theme / language ---------------- */
  function isDesktop() { return window.matchMedia('(min-width: 1025px)').matches; }
  function closeMenu() {
    $('#sidebar').classList.remove('open');
    $('#scrim').classList.remove('show');
  }
  function setCollapsed(on) {
    document.body.classList.toggle('side-collapsed', on);
    try { localStorage.setItem('aco-side', on ? 'closed' : 'open'); } catch (e) { /* ignore */ }
  }
  function toggleMenu() {
    if (isDesktop()) {
      setCollapsed(!document.body.classList.contains('side-collapsed'));
    } else if ($('#sidebar').classList.contains('open')) {
      closeMenu();
    } else {
      $('#sidebar').classList.add('open');
      $('#scrim').classList.add('show');
    }
  }
  function setThemeIcon() {
    $('#themeBtn').innerHTML = ic(document.documentElement.getAttribute('data-theme') === 'dark' ? 'sun' : 'moon');
  }
  function quizRunning() { return !!$('#view .q-card'); }
  function switchLang() {
    if (quizRunning() && !confirm(t('Switching language will restart the current quiz. Continue?', 'تغيير اللغة سيعيد الاختبار الحالي من البداية. متابعة؟'))) return;
    LANG = LANG === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('aco-lang', LANG); } catch (e) { /* ignore */ }
    applyStaticLang();
    var y = window.scrollY;
    route();
    window.scrollTo(0, y);
    toast(LANG === 'ar' ? 'تم التبديل إلى العربية' : 'Switched to English');
  }

  /* ---------------- Init ---------------- */
  function init() {
    buildIndex();
    applyStaticLang();

    var input = $('#searchInput');
    input.addEventListener('input', renderSearch);
    input.addEventListener('focus', renderSearch);
    input.addEventListener('keydown', function (e) {
      var items = $$('.sr-item');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        selIdx = (selIdx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach(function (x, i) { x.classList.toggle('sel', i === selIdx); });
        items[selIdx].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        var target = items[selIdx > -1 ? selIdx : 0];
        if (target) { location.hash = target.getAttribute('href'); input.blur(); }
      } else if (e.key === 'Escape') {
        closeSearch(); input.blur();
      }
    });
    $('#searchResults').addEventListener('click', function (e) {
      var a = e.target.closest('.sr-item');
      if (a) {
        // Same hash → force re-route so the section still opens/flashes
        if (a.getAttribute('href') === location.hash) { e.preventDefault(); route(); }
        input.value = '';
        closeSearch();
      }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.search')) closeSearch();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT') { e.preventDefault(); input.focus(); }
    });

    // Sidebar: open/close + collapsible groups
    try { if (localStorage.getItem('aco-side') === 'closed') document.body.classList.add('side-collapsed'); } catch (e) { /* ignore */ }
    $('#menuBtn').addEventListener('click', toggleMenu);
    $('#sideClose').addEventListener('click', function () {
      if (isDesktop()) setCollapsed(true); else closeMenu();
    });
    $('#scrim').addEventListener('click', closeMenu);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && $('#sidebar').classList.contains('open')) closeMenu();
    });
    $('#sideNav').addEventListener('click', function (e) {
      var head = e.target.closest('.side-head');
      if (!head) return;
      var g = head.parentElement;
      var open = !g.classList.contains('open');
      g.classList.toggle('open', open);
      head.setAttribute('aria-expanded', open);
      GROUPS[g.getAttribute('data-g')] = open;
      try { localStorage.setItem('aco-groups', JSON.stringify(GROUPS)); } catch (err) { /* ignore */ }
    });

    $('#langBtn').addEventListener('click', switchLang);

    // Click a slide picture to enlarge it
    $('#view').addEventListener('click', function (e) {
      var b = e.target.closest('.fig-img');
      if (b) openLightbox(b.getAttribute('data-src'), b.getAttribute('data-title'));
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLightbox(); });

    $('#themeBtn').addEventListener('click', function () {
      var dark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (dark) document.documentElement.removeAttribute('data-theme');
      else document.documentElement.setAttribute('data-theme', 'dark');
      try { localStorage.setItem('aco-theme', dark ? 'light' : 'dark'); } catch (e) { /* ignore */ }
      setThemeIcon();
    });
    setThemeIcon();

    window.addEventListener('hashchange', route);
    route();
  }

  init();
})();
