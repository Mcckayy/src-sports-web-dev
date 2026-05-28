/* ============================================================
   SRC SPORTS ACADEMY – MAIN JAVASCRIPT
   Pentecost University Web Design Project
   All DOM-dependent logic is wrapped inside window.__srcInitMain()
   so that nav.js can call it after injecting the shared nav partial.
   ============================================================ */

window.__srcInitMain = function () {

  /* ---------- Navbar scroll behaviour ---------- */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  /* ---------- Hamburger / Mobile menu ---------- */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Close mobile menu on outside click ---------- */
  document.addEventListener('click', (e) => {
    if (!hamburger || !mobileMenu) return;
    if (mobileMenu.classList.contains('open')) {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    }
  });

  /* ---------- jQuery-based On-page Search ---------- */
  if (typeof $ !== 'undefined') {
    const searchData = [
      { title: 'Football',       desc: 'Premier football training program',          url: 'index.html#sports',   icon: '⚽' },
      { title: 'Rugby',          desc: 'Full-contact team sport',                    url: 'index.html#sports',   icon: '🏉' },
      { title: 'Wrestling',      desc: 'New! Combat sport – strength & discipline',  url: 'new-activities.html', icon: '🤼' },
      { title: 'Taekwondo',      desc: 'New! Korean martial art – speed & kicks',    url: 'new-activities.html', icon: '🥋' },
      { title: 'Judo',           desc: 'New! Japanese grappling martial art',        url: 'new-activities.html', icon: '🥋' },
      { title: 'Volleyball',     desc: 'New! Indoor & beach volleyball',             url: 'new-activities.html', icon: '🏐' },
      { title: 'Ballet',         desc: 'Classical dance & body discipline',          url: 'index.html#sports',   icon: '🩰' },
      { title: 'Table Tennis',   desc: 'Fast-paced indoor racket sport',             url: 'index.html#sports',   icon: '🏓' },
      { title: 'Handball',       desc: 'Dynamic team ball sport',                    url: 'index.html#sports',   icon: '🤾' },
      { title: 'Gymnastics',     desc: 'Flexibility, strength & artistry',           url: 'index.html#sports',   icon: '🤸' },
      { title: 'Register',       desc: 'Sign up for the SRC Sports Academy',         url: 'register.html',       icon: '📝' },
      { title: 'Book a Session', desc: 'Book your training session online',          url: 'book.html',           icon: '📅' },
      { title: 'Events',         desc: 'Upcoming sports events and fixtures',        url: 'events.html',         icon: '🏆' },
      { title: 'Blog',           desc: 'Latest news and sports updates',             url: 'blog.html',           icon: '📰' },
      { title: 'About',          desc: 'Learn about the SRC Sports Academy',        url: 'about.html',          icon: 'ℹ️'  },
      { title: 'New Activities', desc: 'Discover our newest sports programs',        url: 'new-activities.html', icon: '🆕' },
      { title: 'Test Report',    desc: 'W3C & accessibility testing report',         url: 'test-report.html',    icon: '📋' },
    ];

    const $input   = $('#nav-search-input');
    const $results = $('#search-results');

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      if (!q) { $results.removeClass('visible'); return; }

      const matches = searchData.filter(item =>
        item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
      );

      if (!matches.length) {
        $results.html(`
          <div class="search-result-item">
            <div class="search-result-title" style="color:var(--color-muted)">No results found</div>
          </div>`).addClass('visible');
        return;
      }

      $results.html(
        matches.map(item => `
          <a href="${item.url}" class="search-result-item" style="text-decoration:none;">
            <div class="search-result-icon">${item.icon}</div>
            <div>
              <div class="search-result-title">${item.title}</div>
              <div class="search-result-desc">${item.desc}</div>
            </div>
          </a>`).join('')
      ).addClass('visible');
    }

    $input.off('input.src keydown.src')
      .on('input.src',   function () { renderResults($(this).val()); })
      .on('keydown.src', function (e) {
        if (e.key === 'Escape') { $results.removeClass('visible'); $input.val(''); }
      });

    $(document).off('click.srcSearch').on('click.srcSearch', function (e) {
      if (!$(e.target).closest('#nav-search-input, #search-results').length) {
        $results.removeClass('visible');
      }
    });
  }

  /* ---------- CAPTCHA Simulation ---------- */
  const captchaCheckbox = document.getElementById('captcha-check');
  const captchaLabel    = document.getElementById('captcha-label');
  if (captchaCheckbox && captchaLabel) {
    captchaCheckbox.addEventListener('change', function () {
      captchaLabel.textContent = this.checked ? "✅ Verified – You're human!" : "I'm not a robot";
      captchaLabel.style.color = this.checked ? '#00c864' : '';
    });
  }

}; // end __srcInitMain


/* ---------- Scroll-reveal animation (IntersectionObserver) ---------- */
function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

/* ---------- Visitor Counter (localStorage-backed) ---------- */
function initVisitorCounter() {
  const el = document.getElementById('visitor-count');
  if (!el) return;

  let count = parseInt(localStorage.getItem('src_visitor_count') || '1200', 10);
  if (!sessionStorage.getItem('src_visited')) {
    count++;
    localStorage.setItem('src_visitor_count', count);
    sessionStorage.setItem('src_visited', '1');
  }

  let display = Math.max(0, count - 60);
  const step  = Math.max(1, Math.floor((count - display) / 55));
  const timer = setInterval(() => {
    display = Math.min(display + step, count);
    el.textContent = display.toLocaleString();
    if (display >= count) clearInterval(timer);
  }, 22);
}

/* ---------- Generic Form Validation ---------- */
function validateForm(formId) {
  const form = document.getElementById(formId);
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Reset
    form.querySelectorAll('.form-error').forEach(el => el.classList.remove('visible'));
    form.querySelectorAll('.form-input, .form-select, .form-textarea').forEach(el => {
      el.style.borderColor = ''; el.removeAttribute('aria-invalid');
    });

    // Required
    form.querySelectorAll('[required]').forEach(field => {
      if (!field.value.trim()) {
        valid = false;
        field.style.borderColor = '#ff6b6b';
        field.setAttribute('aria-invalid', 'true');
        const err = field.parentElement.querySelector('.form-error');
        if (err) err.classList.add('visible');
      }
    });

    // Email format
    form.querySelectorAll('input[type="email"]').forEach(emailField => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailField.value && !re.test(emailField.value)) {
        valid = false;
        emailField.style.borderColor = '#ff6b6b';
        emailField.setAttribute('aria-invalid', 'true');
        const err = emailField.parentElement.querySelector('.form-error');
        if (err) { err.textContent = 'Please enter a valid email address.'; err.classList.add('visible'); }
      }
    });

    // CAPTCHA
    const captcha = form.querySelector('#captcha-check');
    if (captcha && !captcha.checked) {
      valid = false;
      const box = captcha.closest('.captcha-box');
      if (box) box.style.borderColor = '#ff6b6b';
      const capErr = form.querySelector('#captcha-error');
      if (capErr) capErr.classList.add('visible');
    }

    if (valid) showSuccessMessage(form);
  });
}

function showSuccessMessage(form) {
  const msg = document.createElement('div');
  msg.setAttribute('role', 'alert');
  msg.style.cssText = 'text-align:center;padding:48px 24px;';
  msg.innerHTML = `
    <div style="font-size:3.5rem;margin-bottom:18px;">✅</div>
    <h3 style="font-family:var(--font-display);font-size:2.2rem;color:var(--color-white);
               margin-bottom:10px;letter-spacing:1px;">Success!</h3>
    <p style="color:var(--color-muted);font-size:1rem;max-width:380px;margin:0 auto;">
      Your submission has been received. We'll be in touch via email shortly.
    </p>`;
  form.parentNode.replaceChild(msg, form);
}

/* ---------- Forum / Q&A accordion ---------- */
function initForum() {
  document.querySelectorAll('.forum-thread-toggle').forEach(btn => {
    btn.addEventListener('click', function () {
      const body   = this.closest('.forum-thread').querySelector('.forum-thread-body');
      const isOpen = body.classList.toggle('open');
      this.textContent = isOpen ? '− Hide Answer' : '+ Show Answer';
      this.setAttribute('aria-expanded', String(isOpen));
    });
  });

  const forumForm = document.getElementById('forum-form');
  const forumList = document.getElementById('forum-list');
  if (forumForm && forumList) {
    forumForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const nameEl = document.getElementById('forum-name');
      const qEl    = document.getElementById('forum-question');
      if (!nameEl?.value.trim() || !qEl?.value.trim()) return;
      const now = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      const el  = document.createElement('div');
      el.className = 'forum-thread reveal visible';
      el.setAttribute('role', 'listitem');
      el.innerHTML = `
        <div class="forum-thread-header">
          <div class="forum-thread-q">❓ ${qEl.value.trim()}</div>
          <div class="forum-thread-meta">${nameEl.value.trim()} · ${now}</div>
        </div>
        <div class="forum-thread-body open" style="color:var(--color-accent);">
          Thank you for your question! A coach or admin will respond shortly.
        </div>`;
      forumList.prepend(el);
      forumForm.reset();
    });
  }
}

/* ---------- Smooth anchor scroll ---------- */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 82, behavior: 'smooth' });
      }
    });
  });
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Pages that use nav.js will have __srcInitMain called by nav.js after injection.
  // Pages with hard-coded nav (existing 4 pages) call it here directly.
  if (!document.getElementById('nav-placeholder')) {
    window.__srcInitMain();
  }

  initReveal();
  initVisitorCounter();
  validateForm('register-form');
  validateForm('booking-form');
  validateForm('footer-newsletter-form');
  validateForm('contact-form');
  initForum();
  initSmoothScroll();
});

/* ============================================================
   HERO VIDEO AUTOPLAY
   Runs on every page load; only acts if #hero-video exists.
   muted is mandatory for autoplay in all modern browsers.
   ============================================================ */
function initHeroVideo() {
  var wrap  = document.getElementById('hero-video-wrap');
  var video = document.getElementById('hero-video');
  if (!video) return;

  /* Force all required attributes programmatically */
  video.muted    = true;
  video.loop     = true;
  video.autoplay = true;

  function attemptPlay() {
    var p = video.play();
    if (p !== undefined) {
      p.then(function () {
        if (wrap) wrap.classList.add('playing');
      }).catch(function (err) {
        console.info('[SRC] Autoplay blocked – retrying on interaction.', err);
        function retryOnce() {
          video.muted = true;
          video.play().then(function () {
            if (wrap) wrap.classList.add('playing');
          }).catch(function () {});
          document.removeEventListener('click',      retryOnce);
          document.removeEventListener('touchstart', retryOnce);
          document.removeEventListener('keydown',    retryOnce);
        }
        document.addEventListener('click',      retryOnce, { once: true });
        document.addEventListener('touchstart', retryOnce, { once: true });
        document.addEventListener('keydown',    retryOnce, { once: true });
      });
    }
  }

  /* Start as soon as enough data is buffered */
  if (video.readyState >= 2) {
    attemptPlay();
  } else {
    video.addEventListener('canplay', attemptPlay, { once: true });
  }

  /* Belt-and-braces: also try after full page load */
  window.addEventListener('load', function () {
    if (video.paused) attemptPlay();
  });
}

/* Add initHeroVideo to the DOMContentLoaded boot sequence */
document.addEventListener('DOMContentLoaded', function () {
  initHeroVideo();
});
