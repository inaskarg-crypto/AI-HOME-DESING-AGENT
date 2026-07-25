/* ============================================================
   HOMEAI DESIGN — MAIN SCRIPT
   IBM watsonx Orchestrate Agent + UI interactions
   ============================================================ */

/* ─── 1. IBM WATSONX ORCHESTRATE AGENT ─────────────────── */
window.wxOConfiguration = {
  orchestrationID: "cbb53f13d8d04069baefb4570bd2b05b_cc0636bc-8f72-47de-9500-53257eaeffbe",
  hostURL: "https://au-syd.watson-orchestrate.cloud.ibm.com",
  rootElementID: "root",
  deploymentPlatform: "ibmcloud",
  crn: "crn:v1:bluemix:public:watsonx-orchestrate:au-syd:a/cbb53f13d8d04069baefb4570bd2b05b:cc0636bc-8f72-47de-9500-53257eaeffbe::",
  chatOptions: {
    agentId: "a332b5f3-71f9-4d76-9543-1f64f4137d14"
  }
};

setTimeout(function () {
  var script = document.createElement('script');
  script.src = window.wxOConfiguration.hostURL + '/wxochat/wxoLoader.js?embed=true';
  script.addEventListener('load', function () {
    wxoLoader.init();
  });
  document.head.appendChild(script);
}, 0);

/* ─── 2. MOBILE HAMBURGER MENU ──────────────────────────── */
(function () {
  var hamburger  = document.getElementById('hamburger');
  var mobileMenu = document.getElementById('mobileMenu');

  if (!hamburger || !mobileMenu) return;

  hamburger.addEventListener('click', function () {
    var isOpen = mobileMenu.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);

    // Animate the three bars into an X when open
    var bars = hamburger.querySelectorAll('span');
    if (isOpen) {
      bars[0].style.transform = 'translateY(7px) rotate(45deg)';
      bars[1].style.opacity   = '0';
      bars[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      bars[0].style.transform = '';
      bars[1].style.opacity   = '';
      bars[2].style.transform = '';
    }
  });

  // Close menu when any mobile link is clicked
  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      var bars = hamburger.querySelectorAll('span');
      bars[0].style.transform = '';
      bars[1].style.opacity   = '';
      bars[2].style.transform = '';
    });
  });
})();

/* ─── 3. ACTIVE NAV LINK HIGHLIGHT ON SCROLL ────────────── */
(function () {
  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');

  function onScroll() {
    var scrollY = window.pageYOffset;

    sections.forEach(function (section) {
      var top    = section.offsetTop - 100;
      var bottom = top + section.offsetHeight;
      var id     = section.getAttribute('id');

      if (scrollY >= top && scrollY < bottom) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
})();

/* ─── 4. SCROLL-IN ANIMATIONS (Intersection Observer) ──── */
(function () {
  var targets = document.querySelectorAll(
    '.feature-card, .step, .style-card, .section-label, .section-title, .agent-subtitle'
  );

  // Set initial hidden state
  targets.forEach(function (el) {
    el.style.opacity  = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  if (!('IntersectionObserver' in window)) {
    // Fallback: show everything immediately
    targets.forEach(function (el) {
      el.style.opacity  = '1';
      el.style.transform = 'none';
    });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  // Stagger cards within the same parent
  document.querySelectorAll('.features-grid, .steps-row, .styles-grid').forEach(function (grid) {
    Array.from(grid.children).forEach(function (child, i) {
      child.style.transitionDelay = (i * 0.07) + 's';
    });
  });

  targets.forEach(function (el) { observer.observe(el); });
})();

/* ─── 5. STYLE CARD CLICK → SCROLL TO AGENT ────────────── */
(function () {
  document.querySelectorAll('.style-card').forEach(function (card) {
    card.addEventListener('click', function () {
      var styleName = card.querySelector('span') ? card.querySelector('span').textContent.trim() : '';
      var agentSection = document.getElementById('agent');
      if (agentSection) {
        agentSection.scrollIntoView({ behavior: 'smooth' });
      }
      // Attempt to pre-fill agent chat if the widget exposes an API
      if (styleName) {
        setTimeout(function () {
          var chatInput = document.querySelector(
            '#root input[type="text"], #root textarea, #root [contenteditable="true"]'
          );
          if (chatInput) {
            chatInput.focus();
            var nativeInput = Object.getOwnPropertyDescriptor(
              window.HTMLInputElement.prototype, 'value'
            );
            if (nativeInput && nativeInput.set) {
              nativeInput.set.call(chatInput, 'I want a ' + styleName + ' style design for my home.');
              chatInput.dispatchEvent(new Event('input', { bubbles: true }));
            }
          }
        }, 800);
      }
    });
  });
})();

/* ─── 6. SMOOTH SCROLL POLYFILL FOR OLDER BROWSERS ─────── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();
