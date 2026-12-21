(function () {
  // 1. Theme initialization & toggle
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('hu-theme'); } catch (e) {}
  if (saved === 'dark' || saved === 'light') {
    root.setAttribute('data-theme', saved);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  function updateToggleIcon() {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    var isDark = root.getAttribute('data-theme') === 'dark';
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    btn.innerHTML = isDark
      ? '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    updateToggleIcon();
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('hu-theme', next); } catch (e) {}
        updateToggleIcon();
      });
    }

    // 2. Publication category filters
    var filterButtons = document.querySelectorAll('[data-pub-filter]');
    if (filterButtons.length > 0) {
      filterButtons.forEach(function (b) {
        b.addEventListener('click', function () {
          var target = b.getAttribute('data-pub-filter');
          filterButtons.forEach(function (x) { x.classList.remove('active'); });
          b.classList.add('active');

          var items = document.querySelectorAll('[data-pub-cat]');
          items.forEach(function (el) {
            if (target === 'all' || el.getAttribute('data-pub-cat') === target) {
              el.classList.remove('hidden-by-filter');
            } else {
              el.classList.add('hidden-by-filter');
            }
          });

          var groups = document.querySelectorAll('[data-pub-group]');
          groups.forEach(function (g) {
            if (target === 'all' || g.getAttribute('data-pub-group') === target) {
              g.classList.remove('hidden-by-filter');
            } else {
              g.classList.add('hidden-by-filter');
            }
          });
        });
      });
    }

    // 3. News show-more / show-less toggle
    var newsBtn = document.getElementById('news-toggle-btn');
    if (newsBtn) {
      var extraItems = document.querySelectorAll('.news-extra');
      var expanded = false;
      newsBtn.addEventListener('click', function () {
        expanded = !expanded;
        extraItems.forEach(function (item) {
          if (expanded) {
            item.classList.remove('news-hidden');
          } else {
            item.classList.add('news-hidden');
          }
        });
        newsBtn.textContent = expanded ? 'Show fewer news items' : 'Show earlier milestones (2022–2025)';
      });
    }
  });
})();
