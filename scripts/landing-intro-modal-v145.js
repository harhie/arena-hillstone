// scripts/landing-intro-modal-v145.js
// GreenLight v14.5 — 랜딩페이지 최초 진입 풀스크린 3장 인트로 모달 (데스크톱 16:9 · 모바일 4:5 반응형)

(function initGreenLightIntroModalV145() {
  'use strict';

  var STORAGE_HIDE_UNTIL_KEY = 'gl_intro_modal_hide_until_v145';
  var SESSION_DISMISSED_KEY = 'gl_intro_modal_dismissed_v145';
  var ONE_DAY_MS = 24 * 60 * 60 * 1000;

  var SLIDES = [
    {
      desktopSrc: '/images/intro-slides/intro_slide_01_red_signal.jpg',
      mobileSrc: '/images/intro-slides/intro_slide_mobile_01_red_signal.jpg',
      alt: 'GreenLight — 계약서에 도장 찍기 전, 먼저 빨간불부터 켜드립니다.',
    },
    {
      desktopSrc: '/images/intro-slides/intro_slide_02_reality_gap.png',
      mobileSrc: '/images/intro-slides/intro_slide_mobile_02_reality_gap.png',
      alt: 'GreenLight — 감이 아니라, 손익분기점으로 결정하세요.',
    },
    {
      desktopSrc: '/images/intro-slides/intro_slide_03_mbb_33p.png',
      mobileSrc: '/images/intro-slides/intro_slide_mobile_03_mbb_33p.png',
      alt: 'GreenLight — AI의 예쁜 위로 말고, 3대 컨설팅 방식의 냉정한 33페이지 보고서.',
    },
  ];

  function isForcePreviewMode() {
    try {
      var params = new URLSearchParams(window.location.search);
      return params.get('intro') === '1';
    } catch (e) {
      return false;
    }
  }

  function shouldShowModal() {
    if (isForcePreviewMode()) return true;
    try {
      var hideUntil = Number(window.localStorage.getItem(STORAGE_HIDE_UNTIL_KEY) || '0');
      if (hideUntil && Date.now() < hideUntil) return false;
    } catch (e) {
      // 무시
    }
    try {
      if (window.sessionStorage.getItem(SESSION_DISMISSED_KEY) === '1') return false;
    } catch (e) {
      // 무시
    }
    return true;
  }

  function persistDismiss(hideForOneDay) {
    try {
      window.sessionStorage.setItem(SESSION_DISMISSED_KEY, '1');
    } catch (e) {
      // 무시
    }
    if (hideForOneDay) {
      try {
        window.localStorage.setItem(STORAGE_HIDE_UNTIL_KEY, String(Date.now() + ONE_DAY_MS));
      } catch (e) {
        // 무시
      }
    }
  }

  function preloadSlides() {
    var isMobile = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
    for (var i = 0; i < SLIDES.length; i++) {
      var img = new Image();
      img.src = isMobile ? SLIDES[i].mobileSrc : SLIDES[i].desktopSrc;
    }
  }

  function mountModal() {
    if (document.getElementById('gl-intro-modal-v145')) return;

    var currentIndex = 0;
    var lastFocusedEl = document.activeElement;
    var touchStartX = 0;
    var touchStartY = 0;

    var overlay = document.createElement('div');
    overlay.id = 'gl-intro-modal-v145';
    overlay.className = 'gl-intro-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'GreenLight 서비스 핵심 안내');

    // 우측 상단 닫기 버튼
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'gl-intro-close';
    closeBtn.setAttribute('aria-label', '안내 창 닫기');
    var closeLabel = document.createElement('span');
    closeLabel.textContent = '닫기';
    var closeIcon = document.createElement('span');
    closeIcon.setAttribute('aria-hidden', 'true');
    closeIcon.textContent = '✕';
    closeBtn.appendChild(closeLabel);
    closeBtn.appendChild(closeIcon);
    overlay.appendChild(closeBtn);

    // 중앙 꽉 찬 슬라이드 뷰포트
    var viewport = document.createElement('div');
    viewport.className = 'gl-intro-viewport';

    var frame = document.createElement('div');
    frame.className = 'gl-intro-frame';

    var track = document.createElement('div');
    track.className = 'gl-intro-track';

    var slideEls = [];
    for (var i = 0; i < SLIDES.length; i++) {
      var fig = document.createElement('figure');
      fig.className = 'gl-intro-slide' + (i === 0 ? ' is-active' : '');
      fig.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');

      var pic = document.createElement('picture');
      var mobSource = document.createElement('source');
      mobSource.media = '(max-width: 768px)';
      mobSource.srcset = SLIDES[i].mobileSrc;
      pic.appendChild(mobSource);

      var img = document.createElement('img');
      img.src = SLIDES[i].desktopSrc;
      img.alt = SLIDES[i].alt;
      img.decoding = 'async';
      img.loading = i === 0 ? 'eager' : 'lazy';
      pic.appendChild(img);

      fig.appendChild(pic);
      track.appendChild(fig);
      slideEls.push(fig);
    }

    frame.appendChild(track);
    viewport.appendChild(frame);
    overlay.appendChild(viewport);

    // 하단 미니멀 컨트롤 바
    var bar = document.createElement('div');
    bar.className = 'gl-intro-bar';

    var optLabel = document.createElement('label');
    optLabel.className = 'gl-intro-opt';
    var hideChk = document.createElement('input');
    hideChk.type = 'checkbox';
    hideChk.id = 'gl-intro-hide-day';
    var optText = document.createElement('span');
    optText.textContent = '오늘 하루 보지 않기';
    optLabel.appendChild(hideChk);
    optLabel.appendChild(optText);

    var centerBox = document.createElement('div');
    centerBox.className = 'gl-intro-center';

    var countEl = document.createElement('span');
    countEl.className = 'gl-intro-count';
    countEl.setAttribute('aria-live', 'polite');

    var dotsBox = document.createElement('div');
    dotsBox.className = 'gl-intro-dots';
    dotsBox.setAttribute('role', 'tablist');
    dotsBox.setAttribute('aria-label', '슬라이드 선택');

    var dotBtns = [];
    for (var d = 0; d < SLIDES.length; d++) {
      (function createDot(idx) {
        var dotBtn = document.createElement('button');
        dotBtn.type = 'button';
        dotBtn.className = 'gl-intro-dot-btn';
        dotBtn.setAttribute('role', 'tab');
        dotBtn.setAttribute('aria-label', (idx + 1) + '번째 안내 보기');
        dotBtn.addEventListener('click', function () {
          goTo(idx);
        });
        dotsBox.appendChild(dotBtn);
        dotBtns.push(dotBtn);
      })(d);
    }

    centerBox.appendChild(countEl);
    centerBox.appendChild(dotsBox);

    var actionsBox = document.createElement('div');
    actionsBox.className = 'gl-intro-actions';

    var prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'gl-intro-btn-prev';
    prevBtn.textContent = '← 이전';

    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'gl-intro-btn-next';
    nextBtn.textContent = '다음 →';

    actionsBox.appendChild(prevBtn);
    actionsBox.appendChild(nextBtn);

    bar.appendChild(optLabel);
    bar.appendChild(centerBox);
    bar.appendChild(actionsBox);
    overlay.appendChild(bar);

    function syncUI() {
      for (var k = 0; k < slideEls.length; k++) {
        var active = k === currentIndex;
        slideEls[k].classList.toggle('is-active', active);
        slideEls[k].setAttribute('aria-hidden', active ? 'false' : 'true');
        dotBtns[k].classList.toggle('is-active', active);
        dotBtns[k].setAttribute('aria-selected', active ? 'true' : 'false');
      }
      var isFirst = currentIndex === 0;
      var isLast = currentIndex === SLIDES.length - 1;
      countEl.textContent = '0' + (currentIndex + 1) + ' / 0' + SLIDES.length;
      prevBtn.disabled = isFirst;
      nextBtn.textContent = isLast ? '랜딩페이지 보기' : '다음 →';
    }

    function goTo(index) {
      var clamped = Math.max(0, Math.min(SLIDES.length - 1, index));
      if (clamped === currentIndex) return;
      currentIndex = clamped;
      syncUI();
    }

    function closeModal() {
      persistDismiss(Boolean(hideChk.checked));
      overlay.classList.remove('is-open');
      document.body.classList.remove('gl-intro-lock');
      window.removeEventListener('keydown', onKeyDown);
      window.setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
          try {
            lastFocusedEl.focus();
          } catch (e) {
            // 무시
          }
        }
      }, 280);
    }

    function onKeyDown(ev) {
      if (ev.key === 'Escape') {
        ev.preventDefault();
        closeModal();
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        if (currentIndex < SLIDES.length - 1) goTo(currentIndex + 1);
      } else if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        if (currentIndex > 0) goTo(currentIndex - 1);
      }
    }

    closeBtn.addEventListener('click', closeModal);
    prevBtn.addEventListener('click', function () {
      goTo(currentIndex - 1);
    });
    nextBtn.addEventListener('click', function () {
      if (currentIndex < SLIDES.length - 1) {
        goTo(currentIndex + 1);
      } else {
        closeModal();
      }
    });

    frame.addEventListener(
      'touchstart',
      function (ev) {
        if (!ev.touches || ev.touches.length === 0) return;
        touchStartX = ev.touches[0].clientX;
        touchStartY = ev.touches[0].clientY;
      },
      { passive: true }
    );

    frame.addEventListener(
      'touchend',
      function (ev) {
        if (!ev.changedTouches || ev.changedTouches.length === 0) return;
        var dx = ev.changedTouches[0].clientX - touchStartX;
        var dy = ev.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          if (dx < 0 && currentIndex < SLIDES.length - 1) {
            goTo(currentIndex + 1);
          } else if (dx > 0 && currentIndex > 0) {
            goTo(currentIndex - 1);
          }
        }
      },
      { passive: true }
    );

    document.body.appendChild(overlay);
    document.body.classList.add('gl-intro-lock');
    syncUI();
    window.addEventListener('keydown', onKeyDown);

    window.requestAnimationFrame(function () {
      overlay.classList.add('is-open');
      nextBtn.focus();
    });
  }

  function boot() {
    if (!shouldShowModal()) return;
    preloadSlides();
    mountModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
