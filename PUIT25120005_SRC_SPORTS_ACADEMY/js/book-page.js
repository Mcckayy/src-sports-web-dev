/* book.html – page-specific scripts */
    document.addEventListener('DOMContentLoaded', function () {

      /* Slot selection */
      document.querySelectorAll('.slot-btn:not(.full)').forEach(btn => {
        btn.addEventListener('click', function () {
          document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
          this.classList.add('selected');
          // Sync with time select if possible
          const timeMap = {
            '8:00 AM': 'Morning – 8:00 AM to 10:00 AM',
            '12:00 PM': 'Afternoon – 12:00 PM to 2:00 PM',
            '2:00 PM': 'Afternoon – 2:00 PM to 4:00 PM',
            '4:00 PM': 'Evening – 4:00 PM to 6:00 PM',
          };
          const label = this.textContent.trim();
          const select = document.getElementById('book-time');
          if (select && timeMap[label]) {
            for (const opt of select.options) {
              if (opt.text === timeMap[label]) { select.value = opt.value; break; }
            }
          }
        });
      });

      /* Calendar day selection syncs with date input */
      document.querySelectorAll('.cal-day:not(.empty):not(.past)').forEach(day => {
        day.addEventListener('click', function () {
          document.querySelectorAll('.cal-day').forEach(d => d.classList.remove('selected'));
          this.classList.add('selected');
          const dayNum = this.textContent.trim().padStart(2, '0');
          const dateInput = document.getElementById('book-date');
          if (dateInput) dateInput.value = `2026-05-${dayNum}`;
        });
        day.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); }
        });
      });

      /* Set today's date as default */
      const dateInput = document.getElementById('book-date');
      if (dateInput && !dateInput.value) {
        const today = new Date();
        const y = today.getFullYear();
        const m = String(today.getMonth() + 1).padStart(2, '0');
        const d = String(today.getDate()).padStart(2, '0');
        dateInput.value = `${y}-${m}-${d}`;
        dateInput.setAttribute('min', `${y}-${m}-${d}`);
      }

    });
