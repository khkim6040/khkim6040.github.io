(function () {
  // 사진을 누르면 크게 보기: 화면에 맞춤 → 원본 크기 → 닫기, ←/→ 키로 이전/다음 사진
  var photos = Array.from(document.querySelectorAll('.page__content figure > img'));
  var current;
  var view = document.createElement('dialog');
  view.className = 'photo-view';
  var article = document.querySelector('article[lang]');
  var close = { ko: '닫기', ja: '閉じる' }[article && article.lang] || 'Close';
  view.innerHTML = '<button type="button" aria-label="' + close + '">&times;</button><img alt="">';
  document.body.appendChild(view);
  var big = view.querySelector('img');

  function open(img) {
    current = img;
    big.style.width = '';
    big.src = img.src;
    big.alt = img.alt;
    view.setAttribute('aria-label', img.alt);
    view.classList.remove('is-full');
    if (!view.open) view.showModal();
    view.scrollTo(0, 0);
  }

  // 원본이 본문에 보이는 크기보다 작으면 눌렀을 때 오히려 줄어들지 않게 한다
  big.addEventListener('load', function () {
    if (big.naturalWidth < current.clientWidth) big.style.width = current.clientWidth + 'px';
  });

  view.addEventListener('keydown', function (e) {
    var step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (!step || e.altKey || e.ctrlKey || e.metaKey) return; // 브라우저 뒤로/앞으로 단축키는 그대로 둔다
    e.preventDefault();
    var next = photos[photos.indexOf(current) + step];
    if (next) open(next);
  });

  view.addEventListener('click', function (e) {
    if (e.target === big && !view.classList.contains('is-full') && big.naturalWidth > big.clientWidth) {
      view.classList.add('is-full');
    } else {
      view.close();
    }
  });

  photos.forEach(function (img) {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', function () { open(img); });
    img.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      open(img);
    });
  });
})();
