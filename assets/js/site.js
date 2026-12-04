/* Роман Воробьев — сайт-визитка. Без зависимостей. */
(() => {
  'use strict';

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Год в подвале ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Шапка при скролле ---------- */
  const topbar = $('#topbar');
  const setTopbar = () => {
    if (topbar) topbar.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  setTopbar();

  /* ---------- Мобильное меню ---------- */
  const burger = $('#burger');
  const nav = $('#nav');

  const menuLabel = (open) => {
    const en = root.dataset.lang === 'en';
    if (open) return en ? 'Close menu' : 'Закрыть меню';
    return en ? 'Menu' : 'Меню';
  };

  const closeNav = () => {
    if (!document.body.classList.contains('nav-open')) return;
    document.body.classList.remove('nav-open');
    if (burger) {
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', menuLabel(false));
    }
  };

  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', menuLabel(open));
    });

    nav.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeNav();
    });

    document.addEventListener('click', (e) => {
      if (!document.body.classList.contains('nav-open')) return;
      if (!e.target.closest('.topbar')) closeNav();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeNav();
    });
  }

  /* ---------- Переключение RU / EN ---------- */
  const LANG_KEY = 'rv-lang';
  const META = {
    ru: {
      title: 'Роман Воробьев — фулстек-разработчик',
      desc: 'Роман Воробьев — фулстек-разработчик с 10+ годами опыта. JavaScript, TypeScript, PHP, Node.js, Vue, React, Angular. Корпоративные системы, CRM и веб-приложения.',
      label: 'Меню'
    },
    en: {
      title: 'Roman Vorobiev — Full-stack developer',
      desc: 'Roman Vorobiev — full-stack developer with 10+ years of experience. JavaScript, TypeScript, PHP, Node.js, Vue, React, Angular. Enterprise systems, CRM and web apps.',
      label: 'Menu'
    }
  };

  const setLang = (lang, save) => {
    if (!META[lang]) lang = 'ru';
    root.dataset.lang = lang;
    root.lang = lang;

    document.title = META[lang].title;
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', META[lang].desc);

    $$('[data-lang-set]').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.langSet === lang));
    });

    $$('[data-aria-ru]').forEach((el) => {
      const key = 'aria' + lang.charAt(0).toUpperCase() + lang.slice(1);
      if (el.dataset[key]) el.setAttribute('aria-label', el.dataset[key]);
    });

    if (burger) {
      burger.setAttribute('aria-label', menuLabel(document.body.classList.contains('nav-open')));
    }

    if (save) {
      try { localStorage.setItem(LANG_KEY, lang); } catch (err) { /* приватный режим */ }
    }

  };

  $$('[data-lang-set]').forEach((btn) => {
    btn.addEventListener('click', () => setLang(btn.dataset.langSet, true));
  });

  setLang(root.dataset.lang === 'en' ? 'en' : 'ru', false);


  /* ---------- Появление блоков ---------- */
  const revealEls = $$('.reveal');

  if (!prefersReduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.06 }
    );

    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- «Показать ещё» в проектах ---------- */
  const moreBtn = $('#moreBtn');
  const moreWrap = $('#moreWrap');
  const hiddenCards = $$('[data-more]');

  if (moreBtn && hiddenCards.length) {
    moreBtn.addEventListener('click', () => {
      hiddenCards.forEach((card, i) => {
        card.classList.remove('is-hidden');
        if (prefersReduced) {
          card.classList.add('in');
        } else {
          window.setTimeout(() => card.classList.add('in'), 60 * i);
        }
      });
      moreBtn.setAttribute('aria-expanded', 'true');
      if (moreWrap) moreWrap.hidden = true;
    });
  }

  /* ---------- Копирование почты ---------- */
  const copyBtn = $('#copyMail');
  if (copyBtn) {
    const mail = copyBtn.dataset.mail || '';
    const ruLabel = $('.ru', copyBtn);
    const enLabel = $('.en', copyBtn);

    copyBtn.addEventListener('click', async () => {
      let ok = false;

      try {
        await navigator.clipboard.writeText(mail);
        ok = true;
      } catch (err) {
        const ta = document.createElement('textarea');
        ta.value = mail;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
        ta.remove();
      }

      if (!ok || !ruLabel || !enLabel) return;

      const tmpRu = ruLabel.textContent;
      const tmpEn = enLabel.textContent;
      ruLabel.textContent = 'Скопировано';
      enLabel.textContent = 'Copied';
      copyBtn.classList.add('is-done');

      window.setTimeout(() => {
        ruLabel.textContent = tmpRu;
        enLabel.textContent = tmpEn;
        copyBtn.classList.remove('is-done');
      }, 2000);
    });
  }

  /* ---------- Подсветка раздела в меню ---------- */
  const navLinks = $$('.nav a');
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (sections.length) {
    let ticking = false;

    const spy = () => {
      const probe = window.scrollY + window.innerHeight * 0.32;
      let active = -1;

      sections.forEach((section, i) => {
        if (section.offsetTop <= probe) active = i;
      });

      const atBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 4;
      if (atBottom) active = sections.length - 1;

      navLinks.forEach((link, i) => link.classList.toggle('is-active', i === active));
      ticking = false;
    };

    const onScroll = () => {
      setTopbar();
      if (!ticking) {
        window.requestAnimationFrame(spy);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', spy);
    spy();
  } else {
    window.addEventListener('scroll', setTopbar, { passive: true });
  }
})();
