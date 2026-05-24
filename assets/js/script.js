(() => {
  'use strict';

  // Theme toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (stored === 'dark' || (!stored && prefersDark)) root.classList.add('dark');
  else if (stored === 'light') root.classList.remove('dark');
  else root.classList.add('dark'); // default

  themeToggle?.addEventListener('click', () => {
    root.classList.toggle('dark');
    localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
    initParticles();
  });

  // Mobile nav
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  navToggle?.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
  mobileMenu?.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => mobileMenu.classList.add('hidden'))
  );

  // Navbar shadow on scroll
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) navbar.classList.add('shadow-lg');
    else navbar.classList.remove('shadow-lg');
  });

  // Year + back to top
  document.getElementById('year').textContent = new Date().getFullYear();
  document.getElementById('toTop')?.addEventListener('click', () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  );

  // Typewriter effect
  const roles = [
    'Data Scientist',
    'Student Entrepreneur',
    'ML Engineer',
    'Co-Founder · Sargo Cafe',
    'Python Developer',
    'Founder · Chick N\' Dip',
    'Data Analyst',
    'Corporate Director',
    'Lifelong Learner',
  ];
  const tw = document.getElementById('typewriter');
  if (tw) {
    let rIdx = 0, cIdx = 0, deleting = false;
    const tick = () => {
      const current = roles[rIdx];
      tw.textContent = current.slice(0, cIdx);
      if (!deleting && cIdx < current.length) {
        cIdx++; setTimeout(tick, 80);
      } else if (deleting && cIdx > 0) {
        cIdx--; setTimeout(tick, 40);
      } else if (!deleting && cIdx === current.length) {
        deleting = true; setTimeout(tick, 1500);
      } else {
        deleting = false; rIdx = (rIdx + 1) % roles.length;
        setTimeout(tick, 400);
      }
    };
    tick();
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('[data-reveal]');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('revealed');
        revealObs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => revealObs.observe(el));

  // Count-up stats
  const counters = document.querySelectorAll('[data-count]');
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        const el = en.target;
        const target = +el.dataset.count;
        const suffix = el.dataset.suffix || '';
        const dur = 1500;
        const start = performance.now();
        const step = (t) => {
          const p = Math.min((t - start) / dur, 1);
          const val = Math.floor(p * target);
          el.textContent = val + (p === 1 ? suffix : '');
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        countObs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => countObs.observe(c));

  // Skill bar animation
  const barRows = document.querySelectorAll('.skill-row');
  const barObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('in-view');
        barObs.unobserve(en.target);
      }
    });
  }, { threshold: 0.4 });
  barRows.forEach((r) => barObs.observe(r));

  // Skill tabs
  document.querySelectorAll('.skill-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.skill-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.tab;
      document.querySelectorAll('.skill-panel').forEach(p => {
        p.classList.toggle('active', p.dataset.panel === target);
      });
      // Re-trigger bar animation
      document.querySelectorAll(`.skill-panel[data-panel="${target}"] .skill-row`)
        .forEach((row) => {
          row.classList.remove('in-view');
          // force reflow then re-add
          void row.offsetWidth;
          row.classList.add('in-view');
        });
    });
  });

  // Project filters
  document.querySelectorAll('.proj-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.proj-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document.querySelectorAll('.project-card').forEach(card => {
        const cats = (card.dataset.cat || '').split(' ');
        const show = f === 'all' || cats.includes(f);
        card.classList.toggle('project-hidden', !show);
      });
    });
  });

  // Certificate filters and view toggle
  document.querySelectorAll('.cert-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cert-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.cf;
      document.querySelectorAll('.cert-card').forEach(c => {
        const cat = c.dataset.cc;
        c.classList.toggle('cert-hidden', !(f === 'all' || cat === f));
      });
    });
  });

  const certWrap = document.getElementById('certWrap');
  document.getElementById('viewGrid')?.addEventListener('click', () => {
    certWrap.classList.remove('carousel');
    document.getElementById('viewGrid').classList.add('active');
    document.getElementById('viewCarousel').classList.remove('active');
  });
  document.getElementById('viewCarousel')?.addEventListener('click', () => {
    certWrap.classList.add('carousel');
    document.getElementById('viewCarousel').classList.add('active');
    document.getElementById('viewGrid').classList.remove('active');
  });

  // Project modal
  const modal = document.getElementById('projectModal');
  document.querySelectorAll('[data-action="open"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.project-card');
      const title = card.querySelector('h3')?.textContent || '';
      const body = card.querySelector('p')?.textContent || '';
      const tags = [...card.querySelectorAll('.project-tags span')].map(s => s.textContent);
      const codeLink = card.querySelector('a[href*="github"]')?.href || '#';
      const demoLink = [...card.querySelectorAll('a')].find(a => a.textContent.includes('Demo'))?.href || '#';

      document.getElementById('modalTitle').textContent = title;
      document.getElementById('modalBody').textContent = body;
      document.getElementById('modalTags').innerHTML = tags.map(t => `<span>${t}</span>`).join('');
      document.getElementById('modalCode').href = codeLink;
      document.getElementById('modalDemo').href = demoLink;
      modal.classList.remove('hidden');
      modal.classList.add('open', 'flex');
    });
  });
  modal?.querySelectorAll('[data-close]').forEach((el) =>
    el.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('open', 'flex');
    })
  );

  // GitHub API live star/fork badges
  const ghCards = document.querySelectorAll('.project-card[data-repo]');
  ghCards.forEach(async (card) => {
    const repo = card.dataset.repo;
    if (!repo || !repo.includes('/')) return;
    try {
      const r = await fetch(`https://api.github.com/repos/${repo}`);
      if (!r.ok) return;
      const data = await r.json();
      const star = card.querySelector('[data-stars]');
      const fork = card.querySelector('[data-forks]');
      if (star) star.textContent = data.stargazers_count ?? 0;
      if (fork) fork.textContent = data.forks_count ?? 0;
    } catch (_) {}
  });

  // Resume button
  const resumeBtn = document.getElementById('resumeBtn');
  if (resumeBtn) {
    resumeBtn.addEventListener('click', async (e) => {
      try {
        const res = await fetch('assets/resume.pdf', { method: 'HEAD' });
        if (!res.ok) {
          e.preventDefault();
          const old = resumeBtn.innerHTML;
          resumeBtn.innerHTML = '<i class="bx bx-time"></i> Resume coming soon';
          resumeBtn.style.opacity = '0.6';
          resumeBtn.style.pointerEvents = 'none';
          setTimeout(() => {
            resumeBtn.innerHTML = old;
            resumeBtn.style.opacity = '';
            resumeBtn.style.pointerEvents = '';
          }, 2500);
        }
      } catch (_) {
        e.preventDefault();
      }
    });
  }

  // Contact form
  const form = document.getElementById('contactForm');
  const note = document.getElementById('formNote');
  form?.addEventListener('submit', async (e) => {
    if (form.action.includes('formspree.io/f/your-id-here') || form.action === '') {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const old = btn.innerHTML;
      btn.innerHTML = '<i class="bx bx-envelope"></i> Message sent!';
      btn.disabled = true;
      setTimeout(() => { btn.innerHTML = old; btn.disabled = false; }, 3000);
    }
  });

  // Particles background
  function initParticles() {
    if (!window.tsParticles) return;
    const dark = root.classList.contains('dark');
    const colors = dark
      ? ['#00d9ff', '#a855f7', '#ec4899']
      : ['#0ea5e9', '#a855f7', '#ec4899'];

    tsParticles.load('tsparticles', {
      fullScreen: { enable: false },
      background: { color: 'transparent' },
      fpsLimit: 60,
      detectRetina: true,
      particles: {
        number: { value: 55, density: { enable: true, area: 900 } },
        color: { value: colors },
        shape: { type: 'circle' },
        opacity: { value: dark ? 0.5 : 0.35 },
        size: { value: { min: 1, max: 3 } },
        links: {
          enable: true,
          distance: 130,
          color: dark ? '#334155' : '#94a3b8',
          opacity: dark ? 0.35 : 0.25,
          width: 1,
        },
        move: {
          enable: true,
          speed: 0.8,
          outModes: { default: 'bounce' },
        },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'grab' },
          resize: true,
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.6 } },
        },
      },
    });
  }
  initParticles();

  // Radar chart
  const radarEl = document.getElementById('skillRadar');
  if (radarEl && window.Chart) {
    const drawRadar = () => {
      const dark = root.classList.contains('dark');
      const grid = dark ? 'rgba(148,163,184,0.2)' : 'rgba(100,116,139,0.2)';
      const ticks = dark ? '#94a3b8' : '#475569';
      const pointLabels = dark ? '#cbd5e1' : '#334155';

      if (radarEl._chart) radarEl._chart.destroy();
      radarEl._chart = new Chart(radarEl, {
        type: 'radar',
        data: {
          labels: ['Python', 'ML', 'SQL', 'Data Viz', 'Statistics', 'Deep Learning', 'Cloud'],
          datasets: [{
            label: 'Skill level',
            data: [92, 80, 78, 85, 72, 60, 55],
            backgroundColor: 'rgba(0, 217, 255, 0.2)',
            borderColor: '#00d9ff',
            borderWidth: 2,
            pointBackgroundColor: '#a855f7',
            pointBorderColor: '#fff',
            pointHoverRadius: 6,
            pointRadius: 4,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            r: {
              suggestedMin: 0,
              suggestedMax: 100,
              angleLines: { color: grid },
              grid: { color: grid },
              pointLabels: { color: pointLabels, font: { family: 'DM Sans', size: 12 } },
              ticks: {
                color: ticks, backdropColor: 'transparent',
                stepSize: 25, font: { family: 'Fira Code', size: 10 },
              },
            },
          },
          animation: { duration: 1200, easing: 'easeOutQuart' },
        },
      });
    };

    const chartObs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { drawRadar(); chartObs.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    chartObs.observe(radarEl);

    // Redraw when theme changes
    const mo = new MutationObserver(() => { if (radarEl._chart) drawRadar(); });
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
  }
})();
