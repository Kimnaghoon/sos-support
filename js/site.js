/* =========================================================================
   서폿 공통 스크립트 v2 (모든 페이지에서 사용)
   - 상담 채널 주소는 아래 SUPPOT_CHANNELS 에서 한 번만 바꾸면 사이트 전체에 반영됩니다.
   - 주소가 비어 있는('') 채널은 버튼이 자동으로 숨겨집니다.
   ========================================================================= */
window.SUPPOT_CHANNELS = {
  // 1순위: 카카오톡 채널 (예: 'https://pf.kakao.com/_xxxxxx/chat')
  kakao: '',
  // 2순위: 네이버 예약
  naver: 'https://map.naver.com/p/search/%EC%95%88%EC%82%B0%20%EC%84%9C%ED%8F%BF/place/1297992851?placePath=/ticket?bk_query=%EC%95%88%EC%82%B0%20%EC%84%9C%ED%8F%BF&from=map&fromPanelNum=2&timestamp=202606231609&locale=ko&svcName=map_pcv5&searchText=%EC%95%88%EC%82%B0%20%EC%84%9C%ED%8F%BF&entry=pll&fromNxList=true&filterType=%EC%97%85%EC%B2%B4&bk_query=%EC%95%88%EC%82%B0%20%EC%84%9C%ED%8F%BF&searchType=place&c=13.53,0,0,0,dh',
  // 3순위: 인스타그램 DM
  instagram: 'https://ig.me/m/sos_support'
};

(function () {
  var C = window.SUPPOT_CHANNELS;
  var root = document.documentElement;
  var body = document.body;
  var mqMobile = window.matchMedia('(max-width: 900px)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------
     1) 글로벌 내비: 데스크톱 메가메뉴 + 모바일 전체 화면 메뉴
     --------------------------------------------------------------- */
  var gnav = document.getElementById('gnav');
  var menu = document.getElementById('gnav-menu');
  var burger = document.getElementById('gnavBurger');
  var scrim = document.querySelector('.gnav-scrim');

  if (gnav && menu) {
    var items = Array.prototype.slice.call(menu.querySelectorAll('.gnav-item'));
    var openItem = null, openTimer = null, closeTimer = null;

    items.forEach(function (li, i) { li.style.setProperty('--i', i); });
    menu.querySelectorAll('.fly-col').forEach(function (col) {
      col.querySelectorAll('li').forEach(function (li, i) { li.style.setProperty('--i', i); });
    });

    var setFlyout = function (li) {
      if (openItem === li) return;
      if (openItem) {
        openItem.classList.remove('is-open');
        var t = openItem.querySelector('.gnav-link');
        if (t) t.setAttribute('aria-expanded', 'false');
      }
      openItem = li;
      if (li) {
        li.classList.add('is-open');
        var l = li.querySelector('.gnav-link');
        if (l) l.setAttribute('aria-expanded', 'true');
      }
      gnav.classList.toggle('is-flyout-open', !!li);
      if (scrim) scrim.classList.toggle('is-visible', !!li);
    };

    items.forEach(function (li) {
      var hasFly = !!li.querySelector('.gnav-flyout');
      li.addEventListener('mouseenter', function () {
        if (mqMobile.matches) return;
        clearTimeout(closeTimer); clearTimeout(openTimer);
        if (!hasFly) { closeTimer = setTimeout(function () { setFlyout(null); }, 120); return; }
        // 이미 열려 있으면 바로 바꾸고, 처음 열 때만 살짝 기다립니다(지나가는 마우스 무시)
        if (openItem) setFlyout(li);
        else openTimer = setTimeout(function () { setFlyout(li); }, 140);
      });
      li.addEventListener('focusin', function () { if (!mqMobile.matches && hasFly) setFlyout(li); });
    });
    gnav.addEventListener('mouseleave', function () {
      if (mqMobile.matches) return;
      clearTimeout(openTimer);
      closeTimer = setTimeout(function () { setFlyout(null); }, 220);
    });
    gnav.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
    gnav.addEventListener('focusout', function (e) {
      if (!mqMobile.matches && !gnav.contains(e.relatedTarget)) setFlyout(null);
    });
    if (scrim) scrim.addEventListener('click', function () { setFlyout(null); });

    /* 모바일 메뉴 */
    var subOpen = null;
    var setSub = function (li) {
      if (subOpen) subOpen.classList.remove('is-sub-active');
      subOpen = li;
      if (li) li.classList.add('is-sub-active');
      menu.classList.toggle('is-sub-open', !!li);
      if (li) {
        var back = li.querySelector('.gnav-back');
        if (back) setTimeout(function () { back.focus({ preventScroll: true }); }, 50);
      }
    };
    var setMenu = function (open) {
      body.classList.toggle('menu-open', open);
      if (burger) {
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      }
      if (open) root.classList.remove('nav-hidden');
      else setSub(null);
    };
    if (burger) burger.addEventListener('click', function () { setMenu(!body.classList.contains('menu-open')); });

    items.forEach(function (li) {
      var fly = li.querySelector('.gnav-flyout');
      if (!fly) return;
      var link = li.querySelector('.gnav-link');
      var toggle = li.querySelector('.gnav-sub-toggle');
      var back = li.querySelector('.gnav-back');
      // 모바일에서는 상위 메뉴를 누르면 하위 메뉴가 열립니다(첫 항목이 해당 페이지)
      link.addEventListener('click', function (e) {
        if (!mqMobile.matches) return;
        e.preventDefault(); setSub(li);
      });
      if (toggle) toggle.addEventListener('click', function () { setSub(li); });
      if (back) back.addEventListener('click', function () { setSub(null); if (link) link.focus({ preventScroll: true }); });
    });

    menu.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (!a || a.classList.contains('gnav-link') && mqMobile.matches && a.parentNode.querySelector('.gnav-flyout')) return;
      setMenu(false); setFlyout(null);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (subOpen) { setSub(null); return; }
      setMenu(false); setFlyout(null);
    });
    mqMobile.addEventListener('change', function () { setMenu(false); setFlyout(null); });
  }

  /* ---------------------------------------------------------------
     2) 스크롤: 아래로 내리면 글로벌 내비 숨김, 위로 올리면 다시 보임
     --------------------------------------------------------------- */
  var lastY = window.scrollY, ticking = false;
  var onScroll = function () {
    var y = window.scrollY;
    if (!body.classList.contains('menu-open') && !(gnav && gnav.classList.contains('is-flyout-open'))) {
      if (y > 320 && y > lastY + 4) root.classList.add('nav-hidden');
      else if (y < lastY - 4 || y < 80) root.classList.remove('nav-hidden');
    }
    lastY = y; ticking = false;
  };
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });

  /* ---------------------------------------------------------------
     3) 스크롤 리빌 + 숫자 올라가기
     --------------------------------------------------------------- */
  // 서브페이지의 카드·제목에도 자동 적용 (첫 화면 아래에 있는 것만, 깜빡임 방지)
  var autoSel = '.sub-page-hero ~ section .section-title, .landing-page section:not(.lp-hero) .section-title, .target-card, .reason-card, .step-list li, .trust-card, .lp-price-card, .faq-item, .facility-card, .scope-item-premium, .coach-image-card, .nv-card, .nv-photo, .price-click-card, .partner-card, .gallery-item, .about-intro > div';
  var vh = window.innerHeight;
  document.querySelectorAll(autoSel).forEach(function (el) {
    if (el.hasAttribute('data-reveal') || el.closest('[data-reveal]')) return;
    if (el.getBoundingClientRect().top < vh * 0.95) return;
    var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
    el.setAttribute('data-reveal', '');
    el.style.setProperty('--d', Math.min(sibs % 4, 3));
  });
  var revealEls = document.querySelectorAll('[data-reveal]');
  var counters = document.querySelectorAll('[data-count]');
  var runCount = function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduceMotion || !target) { el.textContent = target.toLocaleString('ko-KR'); return; }
    var start = null, dur = 1400, from = Math.max(0, target - (target > 1000 ? 60 : target));
    var step = function (ts) {
      if (!start) start = ts;
      var p = Math.min(1, (ts - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(from + (target - from) * eased).toLocaleString('ko-KR');
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        t.classList.add('is-in');
        // 등장이 끝나면 원래 hover 효과가 바로 반응하도록 리빌 속성 정리
        if (t.hasAttribute('data-reveal')) setTimeout(function () { t.removeAttribute('data-reveal'); t.classList.remove('is-in'); }, 1500);
        if (en.target.hasAttribute('data-count')) runCount(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
    counters.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
    counters.forEach(function (el) { el.textContent = el.getAttribute('data-count'); });
  }

  /* 4) 확대 팝업은 ESC 로도 닫기 */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.image-modal.show, .pricing-modal.show').forEach(function (m) { m.classList.remove('show'); });
  });

  /* 5) data-channel 버튼에 주소 연결 (비어 있으면 숨김) */
  document.querySelectorAll('[data-channel]').forEach(function (a) {
    var url = C[a.getAttribute('data-channel')];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.hidden = true; var li = a.closest('li'); if (li && li.children.length === 1) li.hidden = true; }
  });

  /* 6) 푸터: 데스크톱에서는 항상 펼침, 모바일에서는 접이식 */
  var footCols = document.querySelectorAll('.gfoot-col');
  var mqFoot = window.matchMedia('(max-width: 600px)');
  var syncFoot = function () { footCols.forEach(function (d) { if (mqFoot.matches) d.removeAttribute('open'); else d.setAttribute('open', ''); }); };
  syncFoot();
  mqFoot.addEventListener('change', syncFoot);
  footCols.forEach(function (d) {
    var s = d.querySelector('summary');
    if (s) s.addEventListener('click', function (e) { if (!mqFoot.matches) e.preventDefault(); });
  });

  /* 7) 모바일 하단 고정 상담 바 (카카오 > 네이버 > 인스타 순, 최대 2개) */
  if (!body.hasAttribute('data-no-cta-bar')) {
    var defs = [
      ['kakao', '카카오톡 상담', 'cta-kakao'],
      ['naver', '네이버 예약', 'cta-naver'],
      ['instagram', '인스타 DM', 'cta-insta']
    ].filter(function (d) { return C[d[0]]; }).slice(0, 2);
    if (defs.length) {
      var bar = document.createElement('div');
      bar.className = 'mobile-cta-bar';
      bar.setAttribute('role', 'navigation');
      bar.setAttribute('aria-label', '빠른 상담');
      defs.forEach(function (d) {
        var a = document.createElement('a');
        a.href = C[d[0]]; a.target = '_blank'; a.rel = 'noopener';
        a.className = 'cta-btn ' + d[2];
        a.textContent = d[1];
        bar.appendChild(a);
      });
      body.appendChild(bar);
      body.classList.add('has-cta-bar');
    }
  }
})();
