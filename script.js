/**
 * LUSH SALON LOFTS — INTERACTIVE SCRIPT
 * Production-Quality Pure Vanilla JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. Dynamic Copyright Year
     ========================================================================== */
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  /* ==========================================================================
     2. Mobile Navigation Hamburger Menu
     ========================================================================== */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      mobileDrawer.classList.toggle('open');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        mobileDrawer.classList.remove('open');
      });
    });
  }

  /* ==========================================================================
     3. Sticky Navigation & Back-To-Top Button Visibility
     ========================================================================== */
  const header = document.getElementById('header');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    if (header) {
      if (scrollPos > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    if (backToTopBtn) {
      if (scrollPos > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     4. Scroll Reveal Animations (IntersectionObserver)
     ========================================================================== */
  const revealElements = document.querySelectorAll('[data-reveal]');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || 0;
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, delay);
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -50px 0px',
      threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  /* ==========================================================================
     5. Active Navigation Link Highlighting on Scroll
     ========================================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  window.addEventListener('scroll', () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  /* ==========================================================================
     6. Available Suites Filtering Logic
     ========================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const suiteCards = document.querySelectorAll('.suite-card');

  let activeLoc = 'all';
  let activeSpec = 'all';

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filterType = btn.getAttribute('data-filter-type');
      const filterVal = btn.getAttribute('data-value');

      // Toggle active class inside the specific filter group
      const parentGroup = btn.closest('.filter-group');
      if (parentGroup) {
        parentGroup.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      }
      btn.classList.add('active');

      if (filterType === 'loc') {
        activeLoc = filterVal;
      } else if (filterType === 'spec') {
        activeSpec = filterVal;
      }

      // Filter cards
      suiteCards.forEach(card => {
        const cardLoc = card.getAttribute('data-loc');
        const cardSpec = card.getAttribute('data-spec');

        const locMatch = (activeLoc === 'all' || cardLoc === activeLoc);
        const specMatch = (activeSpec === 'all' || cardSpec === activeSpec);

        if (locMatch && specMatch) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  /* ==========================================================================
     7. Interactive Profit Calculator Logic
     ========================================================================== */
  const weeklySalesRange = document.getElementById('weeklySalesRange');
  const retailSalesRange = document.getElementById('retailSalesRange');
  const weeklySalesVal = document.getElementById('weeklySalesVal');
  const retailSalesVal = document.getElementById('retailSalesVal');
  const tradTakeHome = document.getElementById('tradTakeHome');
  const lushTakeHome = document.getElementById('lushTakeHome');
  const extraGain = document.getElementById('extraGain');

  function calculateProfits() {
    if (!weeklySalesRange || !retailSalesRange) return;

    const weeklySales = parseFloat(weeklySalesRange.value);
    const monthlyRetail = parseFloat(retailSalesRange.value);

    // Format displays
    weeklySalesVal.textContent = `$${weeklySales.toLocaleString()}`;
    retailSalesVal.textContent = `$${monthlyRetail.toLocaleString()}`;

    // Calculation formulas
    const monthlyServices = weeklySales * 4.33; // average weeks in month
    const totalGross = monthlyServices + monthlyRetail;

    // Traditional Commission: 50% on services, 15% on retail
    const traditionalEarning = (monthlyServices * 0.50) + (monthlyRetail * 0.15);

    // Lush Salon Lofts: Keep 100% services & retail, minus weekly rent (~$285/wk = ~$1,234/mo)
    const monthlyRent = 285 * 4.33;
    const lushEarning = Math.max(0, totalGross - monthlyRent);

    const difference = lushEarning - traditionalEarning;

    tradTakeHome.textContent = `$${Math.round(traditionalEarning).toLocaleString()}/mo`;
    lushTakeHome.textContent = `$${Math.round(lushEarning).toLocaleString()}/mo`;
    
    if (difference > 0) {
      extraGain.textContent = `$${Math.round(difference).toLocaleString()}/mo`;
    } else {
      extraGain.textContent = `$0/mo`;
    }
  }

  if (weeklySalesRange && retailSalesRange) {
    weeklySalesRange.addEventListener('input', calculateProfits);
    retailSalesRange.addEventListener('input', calculateProfits);
    calculateProfits(); // Initial run
  }

  /* ==========================================================================
     8. Gallery Filter & Lightbox Modal
     ========================================================================== */
  const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  galleryFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      galleryFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterCat = btn.getAttribute('data-gfilter');

      galleryItems.forEach(item => {
        const itemCat = item.getAttribute('data-gcat');
        if (filterCat === 'all' || itemCat === filterCat) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox click
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.gallery-img');
      const caption = item.querySelector('.gallery-caption');

      if (img && lightboxModal && lightboxImg) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt || 'Lush Gallery Image';
        if (lightboxCaption && caption) {
          lightboxCaption.textContent = caption.textContent;
        }
        lightboxModal.classList.add('active');
      }
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('active');
    });

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('active');
      }
    });
  }

  /* ==========================================================================
     9. Suite Details Modal Logic
     ========================================================================== */
  const suiteModal = document.getElementById('suiteModal');
  const suiteModalClose = document.getElementById('suiteModalClose');
  const openSuiteBtns = document.querySelectorAll('.open-suite-modal');

  const modalImg = document.getElementById('modalImg');
  const modalSqft = document.getElementById('modalSqft');
  const modalType = document.getElementById('modalType');
  const modalTitle = document.getElementById('modalTitle');
  const modalLoc = document.getElementById('modalLoc');
  const modalPrice = document.getElementById('modalPrice');
  const modalDesc = document.getElementById('modalDesc');
  const modalBookBtn = document.getElementById('modalBookBtn');

  openSuiteBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const title = btn.getAttribute('data-suite-title');
      const loc = btn.getAttribute('data-suite-loc');
      const sqft = btn.getAttribute('data-suite-sqft');
      const price = btn.getAttribute('data-suite-price');
      const img = btn.getAttribute('data-suite-img');
      const type = btn.getAttribute('data-suite-type');
      const details = btn.getAttribute('data-suite-details');

      if (modalTitle) modalTitle.textContent = title;
      if (modalLoc) modalLoc.textContent = `📍 ${loc}`;
      if (modalSqft) modalSqft.textContent = sqft;
      if (modalPrice) modalPrice.textContent = price;
      if (modalImg) { modalImg.src = img; modalImg.alt = title; }
      if (modalType) modalType.textContent = type;
      if (modalDesc) modalDesc.textContent = details;

      if (suiteModal) {
        suiteModal.classList.add('active');
      }
    });
  });

  if (suiteModalClose && suiteModal) {
    suiteModalClose.addEventListener('click', () => {
      suiteModal.classList.remove('active');
    });

    suiteModal.addEventListener('click', (e) => {
      if (e.target === suiteModal) {
        suiteModal.classList.remove('active');
      }
    });
  }

  if (modalBookBtn && suiteModal) {
    modalBookBtn.addEventListener('click', () => {
      suiteModal.classList.remove('active');
      const contactSec = document.getElementById('contact');
      if (contactSec) {
        contactSec.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ==========================================================================
     10. Set Location Preset Buttons
     ========================================================================== */
  const setLocBtns = document.querySelectorAll('.set-location-btn');
  const preferredLocSelect = document.getElementById('preferredLoc');

  setLocBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const presetLoc = btn.getAttribute('data-preset-loc');
      if (preferredLocSelect && presetLoc) {
        preferredLocSelect.value = presetLoc;
      }
    });
  });

  /* ==========================================================================
     11. Tour Booking Form Handling
     ========================================================================== */
  const tourForm = document.getElementById('tourForm');
  const submitTourBtn = document.getElementById('submitTourBtn');

  if (tourForm) {
    tourForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('fullName').value;
      const phone = document.getElementById('phoneNum').value;
      const email = document.getElementById('emailAddr').value;
      const loc = document.getElementById('preferredLoc').value;

      if (submitTourBtn) {
        const originalText = submitTourBtn.innerHTML;
        submitTourBtn.disabled = true;
        submitTourBtn.innerHTML = '✨ Reserving Your Private Tour...';

        setTimeout(() => {
          // Generate a custom random confirmation code
          const refCode = 'LUSH-' + Math.floor(100000 + Math.random() * 900000);

          // Create alert/modal summary
          alert(
            `✨ TOUR REQUEST CONFIRMED!\n\n` +
            `Thank you, ${name}.\n\n` +
            `We have received your private tour request for our ${loc} location.\n` +
            `Confirmation Reference: ${refCode}\n\n` +
            `A Lush Salon Lofts Leasing Manager will contact you at ${phone} or ${email} within 2 hours to confirm your appointment date and time.`
          );

          tourForm.reset();
          submitTourBtn.disabled = false;
          submitTourBtn.innerHTML = originalText;
        }, 1200);
      }
    });
  }

  /* ==========================================================================
     12. Button Ripple Effect Micro-Interaction
     ========================================================================== */
  const rippleButtons = document.querySelectorAll('.btn');

  rippleButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      const circle = document.createElement('span');
      const diameter = Math.max(btn.clientWidth, btn.clientHeight);
      const radius = diameter / 2;

      const rect = btn.getBoundingClientRect();
      circle.style.width = circle.style.height = `${diameter}px`;
      circle.style.left = `${e.clientX - rect.left - radius}px`;
      circle.style.top = `${e.clientY - rect.top - radius}px`;
      circle.classList.add('ripple');

      const existingRipple = btn.querySelector('.ripple');
      if (existingRipple) {
        existingRipple.remove();
      }

      btn.appendChild(circle);
    });
  });

  // Global Escape Key Listener for Modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal) lightboxModal.classList.remove('active');
      if (suiteModal) suiteModal.classList.remove('active');
      if (mobileDrawer) mobileDrawer.classList.remove('open');
      if (mobileToggle) mobileToggle.classList.remove('active');
    }
  });

});
