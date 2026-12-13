/* 모바일 헤더 (스크롤하면 합치기)
   - 본문 위 프로필 줄이 헤더 밑으로 지나가면 .masthead에 is-profile-docked를 붙인다.
   - 햄버거 메뉴 열기/닫기, 다크 모드 버튼 */
(function () {
  var masthead = document.querySelector('.masthead');
  if (!masthead) return;

  function setDocked(docked) {
    masthead.classList.toggle('is-profile-docked', docked);
  }

  var profile = document.querySelector('.sidebar .author__profile');
  if (!profile || !('IntersectionObserver' in window)) {
    // 프로필 줄이 없는 페이지(또는 구형 브라우저)는 처음부터 헤더에 보여 준다
    setDocked(true);
    return;
  }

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
})();

/* 햄버거 메뉴 열기/닫기, 다크 모드 버튼 */
(function () {
  var btn = document.querySelector('.masthead__nav-btn');
  var panel = document.getElementById('masthead-nav-panel');
  if (btn && panel) {
    var setOpen = function (open) {
      panel.classList.toggle('is-open', open);
      btn.classList.toggle('close', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      setOpen(!panel.classList.contains('is-open'));
    });

    document.addEventListener('click', function (e) {
      if (panel.classList.contains('is-open') && !panel.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('is-open')) {
        setOpen(false);
        btn.focus();
      }
    });
  }

  // 테마 전환 로직은 main.min.js에 있으므로 내비게이션의 #theme-toggle을 대신 누른다.
  // 아이콘은 html[data-theme]를 보고 CSS가 바꾼다.
  var themeBtn = document.querySelector('.masthead__theme-btn');
  var themeToggle = document.getElementById('theme-toggle');
  if (themeBtn && themeToggle) {
    themeBtn.addEventListener('click', function () {
      themeToggle.click();
    });
  }
})();
