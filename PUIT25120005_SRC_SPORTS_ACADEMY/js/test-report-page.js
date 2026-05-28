/* test-report.html – page-specific scripts */
    /* Highlight active report section in sidenav on scroll */
    document.addEventListener('DOMContentLoaded', function () {
      const sections = document.querySelectorAll('.report-section[id]');
      const navLinks = document.querySelectorAll('.report-sidenav-link');

      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            const active = document.querySelector(`.report-sidenav-link[href="#${entry.target.id}"]`);
            if (active) active.classList.add('active');
          }
        });
      }, { rootMargin: '-20% 0px -70% 0px' });

      sections.forEach(s => observer.observe(s));
    });
