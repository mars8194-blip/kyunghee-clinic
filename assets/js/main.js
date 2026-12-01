/* =========================================================
   경산경희한의원 — main.js
   헤더 상태 · 모바일 메뉴 · 현재 섹션 표시 · 오늘 진료시간 · 주소 복사
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 1. 스크롤에 따른 헤더 그림자 ---------- */
  var header = document.getElementById('site-header');
  var onScroll = function () {
    if (!header) return;
    if (window.pageYOffset > 8) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 2. 모바일 메뉴 ---------- */
  var nav = document.getElementById('primary-nav');
  var toggle = document.querySelector('.nav-toggle');

  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('is-open')) return;
      if (nav.contains(event.target) || toggle.contains(event.target)) return;
      setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960) setMenu(false);
    });
  }

  /* ---------- 3. 현재 보고 있는 섹션 표시 ---------- */
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll('.nav-list a[href^="#"]')
  );
  var sections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute('href'));
    })
    .filter(Boolean);

  function markActive(id) {
    navLinks.forEach(function (link) {
      var isCurrent = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isCurrent);
      if (isCurrent) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    var visible = {};
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        for (var i = 0; i < sections.length; i += 1) {
          if (visible[sections[i].id]) {
            markActive(sections[i].id);
            return;
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    sections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ---------- 4. 오늘 요일 표시 ---------- */
  var todayRow = document.querySelector('.hours-table tr[data-day="' + new Date().getDay() + '"]');
  if (todayRow) todayRow.classList.add('is-today');

  /* ---------- 5. 주소 복사 ---------- */
  var copyButton = document.getElementById('copy-address');
  var copyStatus = document.getElementById('copy-status');

  function showStatus(message) {
    if (!copyStatus) return;
    copyStatus.textContent = message;
    window.clearTimeout(showStatus.timer);
    showStatus.timer = window.setTimeout(function () {
      copyStatus.textContent = '';
    }, 3200);
  }

  function legacyCopy(text) {
    var field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.top = '-1000px';
    field.style.opacity = '0';
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(field);
    return ok;
  }

  if (copyButton) {
    copyButton.addEventListener('click', function () {
      var address = copyButton.getAttribute('data-address') || '';

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(address).then(
          function () {
            showStatus('주소가 복사되었습니다.');
          },
          function () {
            showStatus(
              legacyCopy(address)
                ? '주소가 복사되었습니다.'
                : '복사가 어려우면 주소를 길게 눌러 선택해 주세요.'
            );
          }
        );
      } else {
        showStatus(
          legacyCopy(address)
            ? '주소가 복사되었습니다.'
            : '복사가 어려우면 주소를 길게 눌러 선택해 주세요.'
        );
      }
    });
  }

  /* ---------- 6. 연도 ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
