/* 모바일 헤더: 햄버거 메뉴 열기/닫기, 다크 모드 버튼 */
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
