/* ============================================================
   SRC SPORTS ACADEMY – SHARED NAVIGATION PARTIAL
   nav.js — Injected into every page via <script src="../js/nav.js">
   This implements the "HTML include pattern" using JavaScript
   so the nav is defined once and maintained in a single file.
   ============================================================ */

(function () {
  /* ── 1. Build the full nav HTML ── */
  function buildNav(activePage) {

  /* Detect if we are in root or in html/ subfolder */
  function getPagePath(page) {
    var inSub = window.location.pathname.indexOf('/html/') !== -1;
    if (page === 'index.html') return inSub ? '../index.html' : 'index.html';
    return inSub ? page : 'html/' + page;
  }

    const pages = [
      { href: getPagePath('index.html'),          label: 'Home',       id: 'home' },
      { href: getPagePath('about.html'),          label: 'About',      id: 'about' },
      { href: getPagePath('new-activities.html'), label: 'New Sports', id: 'new-activities' },
      { href: getPagePath('events.html'),         label: 'Events',     id: 'events' },
      { href: getPagePath('blog.html'),           label: 'Blog',       id: 'blog' },
      { href: getPagePath('register.html'),       label: 'Register',   id: 'register' },
    ];

    const desktopLinks = pages.map(p => `
      <li role="none">
        <a href="${p.href}"
           class="nav-link${activePage === p.id ? ' active' : ''}"
           role="menuitem"
           ${activePage === p.id ? 'aria-current="page"' : ''}>
          ${p.label}
        </a>
      </li>`).join('');

    const mobileLinks = pages.map(p => `
      <a href="${p.href}"
         class="nav-link${activePage === p.id ? ' active' : ''}"
         ${activePage === p.id ? 'aria-current="page"' : ''}>
        ${p.label}
      </a>`).join('');

    return `
      <!-- ===== SHARED NAVBAR (injected by nav.js) ===== -->
      <nav class="navbar" id="navbar" role="navigation" aria-label="Main Navigation">

        <a href="${getPagePath('index.html')}" class="nav-logo" aria-label="SRC Sports Academy – Home">
          <div class="nav-logo-icon" aria-hidden="true">🏆</div>
          <div class="nav-logo-text">
            <span class="logo-main">SRC SPORTS</span>
            <span class="logo-sub">Academy · Pentecost University</span>
          </div>
        </a>

        <!-- Desktop Search -->
        <div class="nav-search" role="search">
          <input
            type="search"
            id="nav-search-input"
            class="nav-search-input"
            placeholder="Search sports, events…"
            aria-label="Search the site"
            autocomplete="off"
          />
          <button class="nav-search-btn" aria-label="Submit search">
            <i class="fas fa-search" aria-hidden="true"></i>
          </button>
        </div>

        <!-- Search results dropdown -->
        <div id="search-results" role="listbox" aria-label="Search results" aria-live="polite"></div>

        <!-- Desktop menu -->
        <ul class="nav-menu" role="menubar" aria-label="Primary navigation">
          ${desktopLinks}
          <li role="none">
            <a href="${getPagePath('book.html')}"
               class="nav-link nav-cta${activePage === 'book' ? ' active' : ''}"
               role="menuitem"
               ${activePage === 'book' ? 'aria-current="page"' : ''}>
              Book Now
            </a>
          </li>
        </ul>

        <!-- Hamburger button -->
        <button
          class="hamburger"
          id="hamburger"
          aria-label="Toggle mobile menu"
          aria-expanded="false"
          aria-controls="mobile-menu"
        >
          <span></span><span></span><span></span>
        </button>
      </nav>

      <!-- ===== MOBILE MENU (injected by nav.js) ===== -->
      <nav class="mobile-menu" id="mobile-menu" aria-label="Mobile Navigation">
        ${mobileLinks}
        <a href="${getPagePath('book.html')}"
           class="nav-link nav-cta${activePage === 'book' ? ' active' : ''}"
           style="text-align:center;margin-top:8px;"
           ${activePage === 'book' ? 'aria-current="page"' : ''}>
          📅 Book Now
        </a>
      </nav>
    `;
  }

  /* ── 2. Shared footer HTML ── */
  function buildFooter() {
    return `
      <!-- ===== SHARED FOOTER (injected by nav.js) ===== -->
      <footer class="footer" role="contentinfo">
        <div class="footer-grid">

          <!-- Brand column -->
          <div>
            <a href="${getPagePath('index.html')}" class="nav-logo" style="display:inline-flex;margin-bottom:14px;" aria-label="SRC Sports Academy Home">
              <div class="nav-logo-icon" aria-hidden="true">🏆</div>
              <div class="nav-logo-text">
                <span class="logo-main">SRC SPORTS</span>
                <span class="logo-sub">Academy · Pentecost University</span>
              </div>
            </a>
            <p class="footer-brand-desc">
              A Student Representative Council initiative at Pentecost University,
              empowering athletes and building a vibrant sports culture across the
              university and the greater Accra community.
            </p>
            <div class="footer-social" aria-label="Social media links">
              <a href="#" class="footer-social-link" aria-label="Facebook"><i class="fab fa-facebook-f" aria-hidden="true"></i></a>
              <a href="#" class="footer-social-link" aria-label="Twitter / X"><i class="fab fa-x-twitter" aria-hidden="true"></i></a>
              <a href="#" class="footer-social-link" aria-label="Instagram"><i class="fab fa-instagram" aria-hidden="true"></i></a>
              <a href="#" class="footer-social-link" aria-label="YouTube"><i class="fab fa-youtube" aria-hidden="true"></i></a>
              <a href="#" class="footer-social-link" aria-label="TikTok"><i class="fab fa-tiktok" aria-hidden="true"></i></a>
            </div>
          </div>

          <!-- Pages column -->
          <div>
            <h3 class="footer-col-title">Pages</h3>
            <ul class="footer-links" role="list">
              <li><a href="${getPagePath('index.html')}" class="footer-link">Home</a></li>
              <li><a href="about.html"           class="footer-link">About</a></li>
              <li><a href="new-activities.html"  class="footer-link">New Activities</a></li>
              <li><a href="events.html"          class="footer-link">Events</a></li>
              <li><a href="blog.html"            class="footer-link">Blog</a></li>
            </ul>
          </div>

          <!-- Get involved column -->
          <div>
            <h3 class="footer-col-title">Get Involved</h3>
            <ul class="footer-links" role="list">
              <li><a href="register.html"        class="footer-link">Register</a></li>
              <li><a href="${getPagePath('book.html')}"            class="footer-link">Book a Session</a></li>
              <li><a href="blog.html"            class="footer-link">Community Blog</a></li>
              <li><a href="new-activities.html"  class="footer-link">New Sports</a></li>
            </ul>
          </div>

          <!-- Contact + newsletter column -->
          <div>
            <h3 class="footer-col-title">Contact</h3>
            <ul class="footer-links" role="list" style="margin-bottom:20px;">
              <li><span class="footer-link"><i class="fas fa-map-marker-alt" aria-hidden="true"></i>&nbsp; Sowutuom, Accra, Ghana</span></li>
              <li><span class="footer-link"><i class="fas fa-envelope" aria-hidden="true"></i>&nbsp; sports@pentvars.edu.gh</span></li>
              <li><span class="footer-link"><i class="fas fa-phone" aria-hidden="true"></i>&nbsp; +233 30 396 4000</span></li>
            </ul>

            <!-- Newsletter mini-form -->
            <form id="footer-newsletter-form" novalidate aria-label="Newsletter subscription">
              <label for="footer-email" class="form-label">Newsletter</label>
              <input
                type="email"
                id="footer-email"
                name="footer-email"
                class="form-input"
                placeholder="your@email.com"
                required
                aria-required="true"
                style="margin-bottom:8px;"
              />
              <button type="submit" class="btn btn-primary btn-sm" style="width:100%;justify-content:center;">
                <i class="fas fa-paper-plane" aria-hidden="true"></i> Subscribe
              </button>
            </form>
          </div>

        </div>

        <div class="footer-bottom">
          <span>© 2026 SRC Sports Academy, Pentecost University. All rights reserved.</span>
          <span>
            Images sourced from
            <a href="https://commons.wikimedia.org" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>
            (Creative Commons Licensed)
          </span>
        </div>
      </footer>
    `;
  }

  /* ── 3. Detect which page is active from the filename ── */
  function getActivePage() {
    const file = window.location.pathname.split('/').pop().replace('.html', '') || 'index';
    // Normalise: new-activities -> new-activities, index -> home
    if (file === 'index' || file === '') return 'home';
    return file;
  }

  /* ── 4. Inject nav into <body> before all content ── */
  function injectNav() {
    const placeholder = document.getElementById('nav-placeholder');
    if (placeholder) {
      placeholder.outerHTML = buildNav(getActivePage());
    }
  }

  /* ── 5. Inject footer ── */
  function injectFooter() {
    const placeholder = document.getElementById('footer-placeholder');
    if (placeholder) {
      placeholder.outerHTML = buildFooter();
    }
  }

  /* ── 6. Footer newsletter handler ── */
  function initFooterNewsletter() {
    const form = document.getElementById('footer-newsletter-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!input.value || !re.test(input.value)) {
        input.style.borderColor = '#ff6b6b';
        input.setAttribute('aria-invalid', 'true');
        return;
      }
      form.innerHTML = `
        <p style="color:#00c864;font-family:var(--font-condensed);font-size:0.88rem;letter-spacing:1px;">
          ✅ Subscribed! Thank you for joining our mailing list.
        </p>`;
    });
  }

  /* ── 7. Run everything on DOMContentLoaded ── */
  document.addEventListener('DOMContentLoaded', function () {
    injectNav();
    injectFooter();

    // Re-run main.js behaviours that depend on the injected nav
    // (navbar scroll, hamburger, active link, visitor counter, captcha, search)
    if (typeof window.__srcInitMain === 'function') {
      window.__srcInitMain();
    }

    initFooterNewsletter();
  });

})();
