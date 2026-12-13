/* 헤더 프로필
 * 1) 본문 위 프로필 줄이 고정 헤더 밑으로 스크롤되어 지나가면 .masthead에
 *    is-profile-docked를 붙여 헤더 안에 작은 프로필을 보여 준다.
 * 2) 헤더 ··· 버튼으로 링크 목록 드롭다운을 열고 닫는다.
 */
(function () {
  var masthead = document.querySelector('.masthead');
  if (!masthead) return;

  var btn = document.querySelector('.masthead__profile-more-btn');
  var menu = document.getElementById('masthead-profile-urls');

  function setOpen(open) {
    if (!btn || !menu) return;
    menu.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function setDocked(docked) {
    masthead.classList.toggle('is-profile-docked', docked);
    if (!docked) setOpen(false);
  }

  // --- 스크롤 감지 ---
  var profile = document.querySelector('.sidebar .author__profile');
  if (!profile || !('IntersectionObserver' in window)) {
    // 프로필 줄이 없는 페이지(또는 구형 브라우저)는 처음부터 헤더에 보여 준다
    setDocked(true);
  } else {
    var observer = null;
    var observe = function () {
      if (observer) observer.disconnect();
      var top = masthead.offsetHeight;
      observer = new IntersectionObserver(function (entries) {
        var entry = entries[entries.length - 1];
        // 화면 위쪽(헤더 밑)으로 지나갔을 때만 합친다. 아래에 있을 때는 그대로 둔다.
        setDocked(!entry.isIntersecting && entry.boundingClientRect.top < top);
      }, { rootMargin: '-' + top + 'px 0px 0px 0px', threshold: 0 });
      observer.observe(profile);
    };
    observe();

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(observe, 150);
    });
  }

  // --- ··· 드롭다운 ---
  if (!btn || !menu) return;

  btn.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!menu.classList.contains('is-open'));
  });

  document.addEventListener('click', function (e) {
    if (menu.classList.contains('is-open') && !menu.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) {
      setOpen(false);
      btn.focus();
    }
  });
})();
