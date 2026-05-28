/* register.html – page-specific scripts */
    document.addEventListener('DOMContentLoaded', function () {

      /* ── Multi-step navigation ── */
      function goToStep(step) {
        document.querySelectorAll('.form-panel').forEach((p, i) => {
          p.classList.toggle('active', i + 1 === step);
        });
        document.querySelectorAll('.form-step').forEach((s, i) => {
          s.classList.remove('active', 'done');
          if (i + 1 < step)  s.classList.add('done');
          if (i + 1 === step) s.classList.add('active');
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      document.getElementById('next-to-step2')?.addEventListener('click', function () {
        // Validate panel 1 fields
        let ok = true;
        ['reg-firstname','reg-lastname','reg-email','reg-dob','reg-gender','reg-university'].forEach(id => {
          const el = document.getElementById(id);
          if (!el?.value.trim()) {
            el.style.borderColor = '#ff6b6b';
            ok = false;
          } else {
            el.style.borderColor = '';
          }
        });
        // Password match
        const pw  = document.getElementById('reg-password');
        const cpw = document.getElementById('reg-confirm-password');
        if (pw.value.length < 8) { pw.style.borderColor = '#ff6b6b'; ok = false; }
        if (pw.value !== cpw.value) {
          cpw.style.borderColor = '#ff6b6b';
          document.getElementById('pw-match-error').classList.add('visible');
          ok = false;
        } else {
          document.getElementById('pw-match-error').classList.remove('visible');
        }
        if (ok) goToStep(2);
      });

      document.getElementById('next-to-step3')?.addEventListener('click', function () {
        const sports = document.querySelectorAll('input[name="sports"]:checked');
        const sErr   = document.getElementById('sports-error');
        if (!sports.length) {
          sErr.classList.add('visible');
          return;
        }
        sErr.classList.remove('visible');
        goToStep(3);
      });

      document.getElementById('back-to-step1')?.addEventListener('click', () => goToStep(1));
      document.getElementById('back-to-step2')?.addEventListener('click', () => goToStep(2));

      /* ── Password strength indicator ── */
      document.getElementById('reg-password')?.addEventListener('input', function () {
        const val   = this.value;
        const fill  = document.getElementById('pw-fill');
        const label = document.getElementById('pw-label');
        if (!val) { fill.className = 'password-strength-fill'; label.textContent = ''; return; }
        const strong = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/.test(val);
        const medium = /^(?=.*[a-zA-Z])(?=.*\d).{8,}$/.test(val);
        if (strong) {
          fill.className = 'password-strength-fill strength-strong';
          label.textContent = '✅ Strong password'; label.style.color = '#00c864';
        } else if (medium) {
          fill.className = 'password-strength-fill strength-medium';
          label.textContent = '⚠️ Medium – add symbols'; label.style.color = 'var(--color-accent)';
        } else {
          fill.className = 'password-strength-fill strength-weak';
          label.textContent = '❌ Weak – too short or simple'; label.style.color = '#ff6b6b';
        }
      });

    });
