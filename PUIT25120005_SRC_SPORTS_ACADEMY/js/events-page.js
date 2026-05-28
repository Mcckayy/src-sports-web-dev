/* events.html – page-specific scripts */
    // Event filter functionality
    document.addEventListener('DOMContentLoaded', function () {
      const buttons = document.querySelectorAll('[id^="filter-"]');
      const events = document.querySelectorAll('#events-list [data-type]');

      buttons.forEach(btn => {
        btn.addEventListener('click', function () {
          buttons.forEach(b => {
            b.classList.remove('btn-primary');
            b.classList.add('btn-secondary');
            b.setAttribute('aria-pressed', 'false');
          });
          this.classList.add('btn-primary');
          this.classList.remove('btn-secondary');
          this.setAttribute('aria-pressed', 'true');

          const filter = this.id.replace('filter-', '');
          events.forEach(ev => {
            if (filter === 'all' || ev.dataset.type === filter) {
              ev.style.display = '';
            } else {
              ev.style.display = 'none';
            }
          });
        });
      });
    });
