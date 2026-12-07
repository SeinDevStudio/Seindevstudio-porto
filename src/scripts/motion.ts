import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { DICT } from '../data/i18n';
import { EXPERTISE_LIST, PROJECTS } from '../data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export function initPortfolio() {
  const root = document.documentElement;
  const hero = document.getElementById('hero');
  const brandOpening = document.getElementById('brandOpening');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer =
    window.matchMedia('(pointer: fine)').matches || window.matchMedia('(any-pointer: fine)').matches;

  // 1. SEINDEVSTUDIO 3000ms Consistent Signature Brand Opening
  let openingCompleted = false;
  function completeOpening() {
    if (openingCompleted) return;
    openingCompleted = true;
    brandOpening?.classList.add('done');
    hero?.classList.add('is-visible');
  }

  if (prefersReduced) {
    completeOpening();
  } else {
    setTimeout(completeOpening, 2600);
    window.addEventListener(
      'pageshow',
      () => {
        if (!openingCompleted) setTimeout(completeOpening, 3050);
      },
      { once: true }
    );
  }

  // 2. Lenis Smooth Scroll + GSAP Ticker Sync
  let lenis: Lenis | null = null;
  if (!prefersReduced) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis?.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // 3. Dot-Primary Editorial Custom Cursor & Magnetic Pull (rAF-driven, Native Fallback Safe)
  const ring = document.getElementById('cursorRing');
  root.classList.remove('has-custom-cursor');

  if (!prefersReduced && isFinePointer && ring) {
    try {
      let cursorActive = false;
      let ptrX = -100;
      let ptrY = -100;
      let cursorRaf: number | null = null;

      const renderCursor = () => {
        const halfW = ring.offsetWidth * 0.5 || 12;
        const halfH = ring.offsetHeight * 0.5 || 12;
        ring.style.transform = `translate3d(${ptrX - halfW}px, ${ptrY - halfH}px, 0)`;
        cursorRaf = null;
      };

      const onPointerTrack = (e: PointerEvent) => {
        if (e.pointerType === 'touch') {
          cursorActive = false;
          root.classList.remove('has-custom-cursor');
          ring.classList.remove('is-visible');
          return;
        }
        ptrX = e.clientX;
        ptrY = e.clientY;
        if (!cursorActive) {
          cursorActive = true;
          root.classList.add('has-custom-cursor');
        }
        ring.classList.add('is-visible');
        if (cursorRaf === null) cursorRaf = requestAnimationFrame(renderCursor);
        if (hero) {
          hero.style.setProperty('--mx', `${(ptrX / window.innerWidth) * 100}%`);
          hero.style.setProperty('--my', `${(ptrY / window.innerHeight) * 100}%`);
        }
      };

      window.addEventListener('pointermove', onPointerTrack, { passive: true });
      document.documentElement.addEventListener('mouseleave', () => ring.classList.remove('is-visible'));
      document.documentElement.addEventListener('mouseenter', () => {
        if (cursorActive) ring.classList.add('is-visible');
      });

      const interactiveSelector = 'a, button, [role="button"], .about-portrait';
      document.querySelectorAll<HTMLElement>(interactiveSelector).forEach((el) => {
        el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
      });

      document.querySelectorAll<HTMLElement>('.magnetic').forEach((btn) => {
        btn.addEventListener('mousemove', (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
          btn.style.transform = `translate(${dx}px, ${dy}px) scale(1.02)`;
        });
        btn.addEventListener('mouseleave', () => {
          btn.style.transform = '';
        });
      });
    } catch (_) {
      root.classList.remove('has-custom-cursor');
    }
  }

  // 3b. Targeted Context Menu Deterrent on Visual Portfolio Media (Preserves forms, copyable text, links)
  const protectedVisualSelector = '.hero-subject, .about-portrait, .exp-canvas, .prj-visual, .archive-visual, .plinth-frame, .hud-signature';
  document.addEventListener('contextmenu', (e) => {
    const target = e.target as HTMLElement | null;
    if (!target) return;
    if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (target.closest(protectedVisualSelector) || target.tagName === 'IMG') {
      e.preventDefault();
    }
  });

  // 4. Personal Story Localized Mask Reveal (mask.png)
  const aboutPortrait = document.getElementById('aboutPortrait');
  const aboutMask = document.getElementById('aboutMaskLayer');
  if (aboutPortrait && aboutMask && !prefersReduced) {
    let curX = 50;
    let curY = 50;
    let tgtX = 50;
    let tgtY = 50;
    let curR = 0;
    let tgtR = 0;
    let rafId: number | null = null;

    const tickMask = () => {
      curX += (tgtX - curX) * 0.18;
      curY += (tgtY - curY) * 0.18;
      curR += (tgtR - curR) * 0.16;

      aboutMask.style.setProperty('--mx', `${curX.toFixed(2)}%`);
      aboutMask.style.setProperty('--my', `${curY.toFixed(2)}%`);
      aboutMask.style.setProperty('--mr', `${curR.toFixed(1)}px`);

      if (Math.abs(tgtR - curR) > 0.35 || Math.abs(tgtX - curX) > 0.2 || Math.abs(tgtY - curY) > 0.2) {
        rafId = requestAnimationFrame(tickMask);
      } else {
        rafId = null;
      }
    };

    const startMaskLoop = () => {
      if (rafId === null) rafId = requestAnimationFrame(tickMask);
    };

    if (isFinePointer) {
      aboutPortrait.addEventListener(
        'pointermove',
        (e) => {
          const rect = aboutPortrait.getBoundingClientRect();
          tgtX = ((e.clientX - rect.left) / rect.width) * 100;
          tgtY = ((e.clientY - rect.top) / rect.height) * 100;
          tgtR = 115;
          startMaskLoop();
        },
        { passive: true }
      );

      aboutPortrait.addEventListener('pointerleave', () => {
        tgtR = 0;
        startMaskLoop();
      });
    } else {
      // Touch fallback: tap portrait to toggle a localized spotlight reveal
      let touchOpen = false;
      aboutPortrait.addEventListener('click', (e) => {
        const rect = aboutPortrait.getBoundingClientRect();
        touchOpen = !touchOpen;
        if (touchOpen) {
          tgtX = ((e.clientX - rect.left) / rect.width) * 100 || 50;
          tgtY = ((e.clientY - rect.top) / rect.height) * 100 || 42;
          tgtR = 95;
        } else {
          tgtR = 0;
        }
        startMaskLoop();
      });
    }
  }

  // 5. Theme Switcher (Balanced / Light / Dark)
  const themes = ['balanced', 'light', 'dark'] as const;
  const themeBtn = document.getElementById('themeBtn');
  const savedTheme = root.getAttribute('data-theme') || 'balanced';
  let tIdx = Math.max(0, themes.indexOf(savedTheme as (typeof themes)[number]));
  if (themeBtn) themeBtn.textContent = themes[tIdx].toUpperCase();

  themeBtn?.addEventListener('click', () => {
    tIdx = (tIdx + 1) % themes.length;
    const next = themes[tIdx];
    root.setAttribute('data-theme', next);
    themeBtn.textContent = next.toUpperCase();
    try {
      localStorage.setItem('seindev_theme', next);
    } catch (_) {}
  });

  // 6. Bilingual Toggle (EN / ID)
  let lang: 'en' | 'id' = root.getAttribute('lang') === 'id' ? 'id' : 'en';
  let activeExpKey = 'game';

  function applyLanguage(targetLang: 'en' | 'id') {
    root.setAttribute('lang', targetLang);
    document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n') as keyof (typeof DICT)['en'] | null;
      if (k && DICT[targetLang][k]) {
        el.textContent = DICT[targetLang][k];
      }
    });
    document.querySelectorAll<HTMLElement>('.prj-desc').forEach((el) => {
      const txt = el.getAttribute(`data-${targetLang}`);
      if (txt) el.textContent = txt;
    });
    updateExpertiseCopy(activeExpKey);
  }

  if (lang === 'id') applyLanguage('id');

  document.getElementById('langBtn')?.addEventListener('click', () => {
    lang = lang === 'en' ? 'id' : 'en';
    applyLanguage(lang);
    try {
      localStorage.setItem('seindev_lang', lang);
    } catch (_) {}
  });

  // 7. Fullscreen Navigation Menu & Smooth Same-Page Anchor Scroll
  const menu = document.getElementById('menuOverlay');
  document.getElementById('menuOpen')?.addEventListener('click', () => menu?.classList.add('open'));
  document.getElementById('menuClose')?.addEventListener('click', () => menu?.classList.remove('open'));
  const isHomePath = window.location.pathname === '/' || window.location.pathname === '/index.html';
  const handleSamePageAnchor = (a: HTMLAnchorElement, closeMenu: boolean) => {
    a.addEventListener('click', (e) => {
      if (closeMenu) menu?.classList.remove('open');
      const href = a.getAttribute('href');
      if (!href) return;
      const hash = href.startsWith('/#') ? href.slice(1) : href.startsWith('#') ? href : null;
      if (hash && (isHomePath || href.startsWith('#'))) {
        const target = document.querySelector(hash) as HTMLElement | null;
        if (target) {
          e.preventDefault();
          if (lenis) lenis.scrollTo(target);
          else target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        }
      }
    });
  };
  menu?.querySelectorAll<HTMLAnchorElement>('a').forEach((a) => handleSamePageAnchor(a, true));
  const sigLink = document.getElementById('hudSignature') as HTMLAnchorElement | null;
  if (sigLink) handleSamePageAnchor(sigLink, false);

  // 8. Interactive Expertise Stage
  function updateExpertiseCopy(key: string) {
    const item = EXPERTISE_LIST.find((x) => x.key === key);
    if (!item) return;
    const metaEl = document.getElementById('expMeta');
    const descEl = document.getElementById('expDesc');
    const tagsEl = document.getElementById('expTags');
    if (metaEl) metaEl.textContent = lang === 'en' ? item.metaEn : item.metaId;
    if (descEl) descEl.textContent = lang === 'en' ? item.descEn : item.descId;
    if (tagsEl) tagsEl.innerHTML = item.tags.map((t) => `<span class="tag">${t}</span>`).join('');
  }

  document.querySelectorAll<HTMLElement>('.exp-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.getAttribute('data-exp') || 'game';
      activeExpKey = k;
      document.querySelectorAll('.exp-trigger').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.exp-layer').forEach((l) => l.classList.remove('active'));
      document.getElementById(`exp-${k}`)?.classList.add('active');
      updateExpertiseCopy(k);
    });
  });

  // 9. Bidirectional Replayable Scroll Reveals
  const replayObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add('is-visible');
        else entry.target.classList.remove('is-visible');
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll('.replay-sec').forEach((sec) => replayObserver.observe(sec));

  // 10. GSAP ScrollTrigger: Hero Parallax + Pinned Horizontal Projects (Desktop)
  const progressBar = document.getElementById('progressBar');
  const hudSignature = document.getElementById('hudSignature');
  window.addEventListener(
    'scroll',
    () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      if (maxScroll > 0) {
        const ratio = Math.min(1, Math.max(0, doc.scrollTop / maxScroll));
        if (progressBar) progressBar.style.width = `${ratio * 100}%`;
        if (hudSignature) hudSignature.style.setProperty('--sig-progress', `${(0.35 + ratio * 0.65).toFixed(3)}`);
      }
    },
    { passive: true }
  );

  const mm = gsap.matchMedia();
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    const heroSubject = document.getElementById('heroSubject');
    const heroGiant = document.getElementById('heroGiant');

    if (hero && heroSubject && heroGiant) {
      gsap.to(heroSubject, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.to(heroGiant, {
        yPercent: 28,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
      });
    }

    const prjOuter = document.getElementById('projects');
    const prjRail = document.getElementById('prjRail');
    const railFill = document.getElementById('railFill');
    const railCounter = document.getElementById('railCounter');
    const totalProjects = Number(prjRail?.getAttribute('data-count')) || PROJECTS.filter((p) => p.featured).length;
    const totalStr = String(totalProjects).padStart(2, '0');

    if (prjOuter && prjRail) {
      const getMaxShift = () => Math.max(0, prjRail.scrollWidth - window.innerWidth + 140);
      gsap.to(prjRail, {
        x: () => -getMaxShift(),
        ease: 'none',
        scrollTrigger: {
          trigger: prjOuter,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: () => `+=${Math.max(1200, getMaxShift())}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            if (railFill) railFill.style.width = `${p * 100}%`;
            if (railCounter) {
              const idx = Math.min(totalProjects, Math.max(1, Math.floor(p * (totalProjects - 0.01)) + 1));
              railCounter.textContent = `${String(idx).padStart(2, '0')} of ${totalStr}`;
            }
          },
        },
      });
    }
  });

  // 11. Certificate Modal Viewer
  const modal = document.getElementById('certModal');
  const mFrame = document.getElementById('certModalFrame') as HTMLIFrameElement | null;
  const mTitle = document.getElementById('certModalTitle');
  const mPdfLink = document.getElementById('certModalPdfLink') as HTMLAnchorElement | null;

  document.querySelectorAll<HTMLElement>('[data-cert]').forEach((b) => {
    b.addEventListener('click', () => {
      const src = b.getAttribute('data-src') ?? '';
      if (mTitle) mTitle.textContent = b.getAttribute('data-cert') ?? 'Certificate';
      if (mFrame) mFrame.src = src;
      if (mPdfLink) mPdfLink.href = src || '#';
      modal?.classList.add('open');
    });
  });

  const closeModal = () => {
    modal?.classList.remove('open');
    if (mFrame) mFrame.src = '';
    if (mPdfLink) mPdfLink.href = '#';
  };
  document.getElementById('certModalClose')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      menu?.classList.remove('open');
    }
  });

  // 12. Archive Page Category Filters (/projects)
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('.archive-filter');
  const archiveCards = document.querySelectorAll<HTMLElement>('.archive-card');
  if (filterBtns.length && archiveCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.getAttribute('data-filter') || 'all';
        filterBtns.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        archiveCards.forEach((card) => {
          const matches = group === 'all' || card.getAttribute('data-group') === group;
          card.classList.toggle('is-hidden', !matches);
        });
        ScrollTrigger.refresh();
      });
    });
  }
}
