/* =========================================================================
   서폿 공통 스크립트 (모든 페이지에서 사용)
   - 상담 채널 주소는 아래 CHANNELS 에서 한 번만 바꾸면 사이트 전체에 반영됩니다.
   - 주소가 비어 있는('') 채널은 버튼이 자동으로 숨겨집니다.
   ========================================================================= */
window.SUPPOT_CHANNELS = {
  // 1순위: 카카오톡 채널 (예: 'https://pf.kakao.com/_xxxxxx/chat')
  kakao: '',
  // 2순위: 네이버 예약
  naver: 'https://map.naver.com/p/search/%EC%95%88%EC%82%B0%20%EC%84%9C%ED%8F%BF/place/1297992851?placePath=/ticket?bk_query=%EC%95%88%EC%82%B0%20%EC%84%9C%ED%8F%BF&from=map&fromPanelNum=2&timestamp=202606231609&locale=ko&svcName=map_pcv5&searchText=%EC%95%88%EC%82%B0%20%EC%84%9C%ED%8F%BF&entry=pll&fromNxList=true&filterType=%EC%97%85%EC%B2%B4&bk_query=%EC%95%88%EC%82%B0%20%EC%84%9C%ED%8F%BF&searchType=place&c=13.53,0,0,0,dh',
  // 3순위: 인스타그램 DM (예: 'https://ig.me/m/계정아이디')
  instagram: 'https://ig.me/m/sos_hoon.coach'
};

(function () {
  var C = window.SUPPOT_CHANNELS;

  /* 1) 모바일 메뉴 열기/닫기 */
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('main-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('active', open);
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('active')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  /* 2) 확대 팝업은 ESC 로도 닫기 */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.image-modal.show, .pricing-modal.show').forEach(function (m) { m.classList.remove('show'); });
  });

  /* 3) data-channel 버튼에 주소 연결 (비어 있으면 숨김) */
  document.querySelectorAll('[data-channel]').forEach(function (a) {
    var url = C[a.getAttribute('data-channel')];
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.hidden = true; }
  });

  /* 4) 모바일 하단 고정 상담 바 (카카오 > 네이버 > 인스타 순, 최대 2개) */
  if (!document.body.hasAttribute('data-no-cta-bar')) {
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
      document.body.appendChild(bar);
      document.body.classList.add('has-cta-bar');
    }
  }
})();
