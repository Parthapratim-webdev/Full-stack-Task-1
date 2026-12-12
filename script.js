/**
 * MainCrafts Landing Page — Interactive Behaviors
 * Clean, dependency-free Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ========================================================================
     1. STICKY HEADER & BACK-TO-TOP BUTTON
     ======================================================================== */
  const header = document.getElementById('site-header');
  const backToTopBtn = document.getElementById('back-to-top');

  const handleScrollState = () => {
    const scrollY = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', scrollY > 24);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 480);
    }
  };

  window.addEventListener('scroll', handleScrollState, { passive: true });
  handleScrollState();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  /* ========================================================================
     2. SERVICES DROPDOWN (Desktop)
     ======================================================================== */
  const dropdown = document.getElementById('services-dropdown');
  const dropdownTrigger = dropdown ? dropdown.querySelector('.dropdown-trigger') : null;
  const dropdownItems = dropdown ? dropdown.querySelectorAll('.dropdown-item') : [];
  let dropdownCloseTimer = null;

  const setDropdownOpen = (isOpen) => {
    if (!dropdown || !dropdownTrigger) return;
    dropdown.classList.toggle('open', isOpen);
    dropdownTrigger.setAttribute('aria-expanded', String(isOpen));
  };

  if (dropdown && dropdownTrigger) {
    // Open/close on hover with small grace delay for pointer travel
    dropdown.addEventListener('mouseenter', () => {
      clearTimeout(dropdownCloseTimer);
      setDropdownOpen(true);
    });

    dropdown.addEventListener('mouseleave', () => {
      dropdownCloseTimer = setTimeout(() => setDropdownOpen(false), 140);
    });

    // Click toggle for touch laptops and keyboard users
    dropdownTrigger.addEventListener('click', (event) => {
      event.stopPropagation();
      const isCurrentlyOpen = dropdown.classList.contains('open');
      setDropdownOpen(!isCurrentlyOpen);
    });

    // Close on outside click
    document.addEventListener('click', (event) => {
      if (!dropdown.contains(event.target)) {
        setDropdownOpen(false);
      }
    });
  }

  // Highlight targeted service card when selected from dropdown
  const highlightTarget = (targetId) => {
    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    document.querySelectorAll('.is-highlighted').forEach((el) => {
      el.classList.remove('is-highlighted');
    });

    targetEl.classList.add('is-highlighted');
    setTimeout(() => {
      targetEl.classList.remove('is-highlighted');
    }, 1800);
  };

  dropdownItems.forEach((item) => {
    item.addEventListener('click', () => {
      setDropdownOpen(false);
      const targetId = item.getAttribute('data-service-target');
      if (targetId) {
        highlightTarget(targetId);
      }
    });
  });

  /* ========================================================================
     3. MOBILE HAMBURGER MENU & ACCORDION
     ======================================================================== */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileAccordionTrigger = document.querySelector('.mobile-accordion-trigger');
  const mobileSubmenu = document.getElementById('mobile-services-list');

  const setMobileNavOpen = (isOpen) => {
    if (!mobileToggle || !mobileNav) return;
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    mobileNav.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.contains('open');
      setMobileNavOpen(!isOpen);
    });

    // Close drawer when clicking any navigation link inside it
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMobileNavOpen(false);
      });
    });

    // Close drawer on desktop resize
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 992 && mobileNav.classList.contains('open')) {
        setMobileNavOpen(false);
      }
    });
  }

  if (mobileAccordionTrigger && mobileSubmenu) {
    mobileAccordionTrigger.addEventListener('click', () => {
      const isExpanded = mobileAccordionTrigger.getAttribute('aria-expanded') === 'true';
      mobileAccordionTrigger.setAttribute('aria-expanded', String(!isExpanded));
      mobileSubmenu.classList.toggle('open', !isExpanded);
    });
  }

  /* ========================================================================
     4. ACTIVE NAVIGATION INDICATOR (Scroll Spy)
     ======================================================================== */
  const trackedSections = document.querySelectorAll('main section[id]');
  const navSectionLinks = document.querySelectorAll('[data-section]');

  const updateActiveNav = (activeId) => {
    navSectionLinks.forEach((link) => {
      const matches = link.getAttribute('data-section') === activeId;
      link.classList.toggle('active', matches);
    });
  };

  if ('IntersectionObserver' in window && trackedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id === 'cta') {
              updateActiveNav('contact');
            } else if (id) {
              updateActiveNav(id);
            }
          }
        });
      },
      {
        rootMargin: '-35% 0px -50% 0px',
        threshold: 0.01,
      }
    );

    trackedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ========================================================================
     5. SCROLL REVEAL ANIMATIONS
     ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    // Subtle stagger within card grids
    document.querySelectorAll('.features-grid .reveal, .services-grid .reveal').forEach((card, index) => {
      card.style.transitionDelay = `${(index % 4) * 80}ms`;
    });

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ========================================================================
     6. FEATURE CARD SPOTLIGHT & HERO SUBTLE PARALLAX
     ======================================================================== */
  if (!prefersReducedMotion) {
    const spotlightCards = document.querySelectorAll('[data-spotlight]');
    spotlightCards.forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });

    const parallaxCard = document.getElementById('hero-parallax-card');
    const heroSection = document.getElementById('home');

    if (parallaxCard && heroSection && window.matchMedia('(pointer: fine)').matches) {
      heroSection.addEventListener('pointermove', (event) => {
        const rect = heroSection.getBoundingClientRect();
        const relX = (event.clientX - rect.left) / rect.width - 0.5;
        const relY = (event.clientY - rect.top) / rect.height - 0.5;
        parallaxCard.style.transform = `perspective(1000px) rotateY(${relX * 4}deg) rotateX(${-relY * 4}deg)`;
      });

      heroSection.addEventListener('pointerleave', () => {
        parallaxCard.style.transform = '';
      });
    }
  }

  /* ========================================================================
     7. SERVICE PRESELECTION & CTA SMOOTH FOCUS
     ======================================================================== */
  const serviceSelect = document.getElementById('client-service');
  const clientNameInput = document.getElementById('client-name');

  document.querySelectorAll('[data-preselect-service]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const chosenService = trigger.getAttribute('data-preselect-service');
      if (serviceSelect && chosenService) {
        serviceSelect.value = chosenService;
      }
      setTimeout(() => {
        if (clientNameInput) clientNameInput.focus({ preventScroll: true });
      }, 450);
    });
  });

  ['hero-get-started', 'cta-get-started', 'mobile-get-started'].forEach((btnId) => {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener('click', () => {
        setTimeout(() => {
          if (clientNameInput) clientNameInput.focus({ preventScroll: true });
        }, 450);
      });
    }
  });

  /* ========================================================================
     8. CONTACT FORM VALIDATION & INTERACTIVE FEEDBACK
     ======================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  const showFeedback = (message, type) => {
    if (!formFeedback) return;
    formFeedback.textContent = message;
    formFeedback.className = `form-feedback ${type}`;
  };

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const service = contactForm.service.value;
      const message = contactForm.message.value.trim();

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (name.length < 2) {
        showFeedback('Please enter your full name so we know who to reach out to.', 'error');
        contactForm.name.focus();
        return;
      }

      if (!emailPattern.test(email)) {
        showFeedback('Please provide a valid work email address.', 'error');
        contactForm.email.focus();
        return;
      }

      if (message.length < 10) {
        showFeedback('Please share a brief note (at least 10 characters) about your project.', 'error');
        contactForm.message.focus();
        return;
      }

      showFeedback(
        `Thanks, ${name}! Your ${service} inquiry has been received. Our team will respond to ${email} within 24 hours.`,
        'success'
      );
      contactForm.reset();
    });
  }

  /* ========================================================================
     9. ACCESSIBLE LEGAL INFO MODAL (Privacy Policy & Terms)
     ======================================================================== */
  const legalModal = document.getElementById('legal-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close');
  const modalAcceptBtn = document.getElementById('modal-accept');
  let lastFocusedTrigger = null;

  const legalContent = {
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'At MainCrafts, we respect your privacy and collect only the information you voluntarily provide when submitting a project inquiry.',
        'Your name, email address, and project details are used exclusively to respond to your request and deliver requested consulting or engineering services. We never sell or share your personal data with third parties.',
        'For privacy inquiries or data removal requests, please contact hello@maincrafts.tech.',
      ],
    },
    terms: {
      title: 'Terms & Conditions',
      paragraphs: [
        'By accessing the MainCrafts website, you agree to use its content and interactive features for lawful, informational, and business inquiry purposes.',
        'All brand assets, visual designs, and source architecture showcased on this site belong to MainCrafts unless otherwise stated.',
        'Project timelines, deliverables, and intellectual property terms for client engagements are governed by mutually executed statements of work.',
      ],
    },
  };

  const openLegalModal = (type, triggerEl) => {
    const content = legalContent[type];
    if (!legalModal || !content || !modalTitle || !modalBody) return;

    lastFocusedTrigger = triggerEl || null;
    modalTitle.textContent = content.title;
    modalBody.innerHTML = '';
    content.paragraphs.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      modalBody.appendChild(p);
    });

    legalModal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  const closeLegalModal = () => {
    if (!legalModal || legalModal.hidden) return;
    legalModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  };

  document.querySelectorAll('[data-legal-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-legal-modal');
      openLegalModal(type, btn);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeLegalModal);
  if (modalAcceptBtn) modalAcceptBtn.addEventListener('click', closeLegalModal);

  if (legalModal) {
    legalModal.addEventListener('click', (event) => {
      if (event.target === legalModal) {
        closeLegalModal();
      }
    });
  }

  // Global Escape key handler for dropdown, mobile drawer, and modal
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    setDropdownOpen(false);
    setMobileNavOpen(false);
    closeLegalModal();
  });
});
