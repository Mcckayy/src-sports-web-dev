/* blog.html – page-specific scripts */
    /* Blog-specific: category filter */
    document.addEventListener('DOMContentLoaded', function () {
      const filterBtns = document.querySelectorAll('[data-filter]');
      const posts = document.querySelectorAll('#blog-posts-grid [data-category]');

      filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
          filterBtns.forEach(b => {
            b.style.background = '';
            b.style.color = '';
            b.style.borderColor = '';
          });
          this.style.background  = 'rgba(200,16,46,0.15)';
          this.style.color       = 'var(--color-primary)';
          this.style.borderColor = 'rgba(200,16,46,0.4)';

          const filter = this.dataset.filter;
          posts.forEach(post => {
            post.style.display = (filter === 'all' || post.dataset.category === filter) ? '' : 'none';
          });
        });
      });

      /* Load more stub */
      document.getElementById('load-more-btn')?.addEventListener('click', function () {
        this.textContent = 'No more posts to load';
        this.disabled = true;
        this.style.opacity = '0.5';
      });
    });
