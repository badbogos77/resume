/* 웹 이력서 인터랙션 */


const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* 연도 */
$('#year').textContent = new Date().getFullYear();

/* 다크모드 */
$('#themeToggle').addEventListener('click', () => {
  const dark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', dark ? 'dark' : 'light');
});

/* 모바일 메뉴 */
const menuBtn = $('#menuToggle');
const mobileMenu = $('#mobileMenu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(open));
});
$$('a', mobileMenu).forEach((a) => a.addEventListener('click', () => {
  mobileMenu.classList.add('hidden');
  menuBtn.setAttribute('aria-expanded', 'false');
}));

/* 스크롤 리빌 + 스킬 바 */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-visible');
    $$('[data-level]', e.target).forEach((b) => { b.style.width = b.dataset.level + '%'; });
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
$$('.reveal').forEach((el) => io.observe(el));

/* 활성 메뉴 표시 */
const links = $$('.nav-link');
const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((l) => {
      const on = l.getAttribute('href') === '#' + e.target.id;
      l.classList.toggle('font-bold', on);
      l.classList.toggle('text-ink', on);
      if (on) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-40% 0px -55% 0px' });
$$('main section[id]').forEach((s) => sectionObs.observe(s));

/* 경력 필터 */
const filterBtns = $$('.filter-btn');
filterBtns.forEach((btn) => btn.addEventListener('click', () => {
  filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  const f = btn.dataset.filter;
  let shown = 0;
  $$('#expList .exp').forEach((li) => {
    const show = f === 'all' || li.dataset.tags.split(' ').includes(f);
    li.classList.toggle('hidden', !show);
    if (show) shown++;
  });
  $('#expEmpty').classList.toggle('hidden', shown > 0);
}));

/* 모달 */
$$('[data-dialog]').forEach((btn) => btn.addEventListener('click', () => {
  const dlg = document.getElementById(btn.dataset.dialog);
  dlg.showModal();
  dlg.addEventListener('close', () => btn.focus(), { once: true });
}));
$$('dialog').forEach((dlg) => {
  $('[data-close]', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
});

