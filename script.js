/* ============================================
   YEFERSON CASTAÑEDA — CV WEBSITE
   Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ------------------------------------------
     NAVBAR — Scroll behavior
     ------------------------------------------ */
  const navbar = document.getElementById('navbar');

  const handleNavbarScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  /* ------------------------------------------
     NAVBAR — Active section highlighting
     ------------------------------------------ */
  const sections = document.querySelectorAll('.section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const updateActiveNavLink = () => {
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          const isActive = link.getAttribute('href') === `#${sectionId}`;
          link.classList.toggle('active', isActive);
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  /* ------------------------------------------
     HAMBURGER — Mobile menu toggle
     ------------------------------------------ */
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksContainer.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });

  /* Close menu when a nav link is clicked */
  navLinksContainer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinksContainer.classList.remove('active');
      document.body.classList.remove('menu-open');
    });
  });

  /* ------------------------------------------
     SCROLL ANIMATIONS — Intersection Observer
     ------------------------------------------ */
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          scrollObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  animatedElements.forEach(element => scrollObserver.observe(element));

  /* ------------------------------------------
     COUNTER ANIMATION — Hero stats
     ------------------------------------------ */
  const statNumbers = document.querySelectorAll('.stat-number');
  let countersTriggered = false;

  const animateCounters = () => {
    if (countersTriggered) return;
    countersTriggered = true;

    statNumbers.forEach(counter => {
      const targetValue = parseInt(counter.dataset.target, 10);
      const suffix = counter.dataset.suffix || '';
      const animationDuration = 2000;
      const startTimestamp = performance.now();

      const updateCounter = (currentTimestamp) => {
        const elapsed = currentTimestamp - startTimestamp;
        const progress = Math.min(elapsed / animationDuration, 1);
        /* easeOutCubic for smooth deceleration */
        const easedProgress = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.round(easedProgress * targetValue);

        counter.textContent = currentValue + suffix;

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };

      requestAnimationFrame(updateCounter);
    });
  };

  const heroStats = document.querySelector('.hero-stats');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counterObserver.observe(heroStats);

  /* ------------------------------------------
     SKILL BARS — Animate fill on scroll
     ------------------------------------------ */
  const skillFills = document.querySelectorAll('.skill-fill');

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targetWidth = entry.target.dataset.width;
          entry.target.style.width = targetWidth;
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillFills.forEach(fill => skillObserver.observe(fill));

  /* ------------------------------------------
     SMOOTH SCROLL — Anchor links
     ------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
