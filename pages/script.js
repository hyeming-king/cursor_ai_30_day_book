(function () {
  'use strict';

  var navLinks = document.querySelectorAll('.nav-link');
  var sections = document.querySelectorAll('.section, #hero');
  var header = document.querySelector('.header');

  function getSectionIdFromHref(href) {
    var match = href && href.match(/#(.+)/);
    return match ? match[1] : null;
  }

  function setActiveNav() {
    var scrollY = window.scrollY || window.pageYOffset;
    var headerHeight = header ? header.offsetHeight : 0;

    sections.forEach(function (section) {
      var id = section.id;
      if (!id) return;
      var top = section.offsetTop - headerHeight;
      var height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(function (link) {
          if (getSectionIdFromHref(link.getAttribute('href')) === id) {
            link.style.color = 'var(--accent)';
          } else {
            link.style.color = '';
          }
        });
      }
    });

    if (scrollY < (sections[0] && sections[0].offsetTop - headerHeight)) {
      navLinks.forEach(function (link) {
        link.style.color = '';
      });
    }
  }

  function onScroll() {
    if (header) {
      if (window.scrollY > 50) {
        header.style.borderBottomColor = 'var(--border)';
      } else {
        header.style.borderBottomColor = 'transparent';
      }
    }
    setActiveNav();
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = getSectionIdFromHref(link.getAttribute('href'));
      if (!id) return;
      var target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        var headerHeight = header ? header.offsetHeight : 0;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  window.addEventListener('scroll', function () {
    requestAnimationFrame(onScroll);
  });

  window.addEventListener('load', function () {
    setActiveNav();
  });

  var observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.section').forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });

  var style = document.createElement('style');
  style.textContent = '.section.in-view { opacity: 1 !important; transform: translateY(0) !important; }';
  document.head.appendChild(style);
})();
