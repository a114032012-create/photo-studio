/* ==========================================================================
   拾光影像工作室 (Light & Frame Studio) — 全站共用互動腳本
   純原生 JavaScript (Vanilla JS)，全模組皆具備跨頁 if 防呆檢查
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNavigation();
  initPortfolioFilter();
  initPortfolioLightbox();
  initFaqAccordion();
  initBookingForm();
});

/**
 * 1. 手機版頂部導覽列漢堡選單開合（全站共用）
 */
function initMobileNavigation() {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navMenu.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    const navLinks = navMenu.querySelectorAll('a');
    if (navLinks.length > 0) {
      navLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
      });
    }

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }
}

/**
 * 2. 作品分類即時篩選（portfolio.html）
 */
function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const selectedCategory = button.dataset.filter || 'all';

        filterButtons.forEach((btn) => {
          btn.classList.remove('active');
          btn.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');

        portfolioItems.forEach((item) => {
          const itemCategory = item.dataset.category;
          const shouldShow =
            selectedCategory === 'all' || itemCategory === selectedCategory;
          item.classList.toggle('is-hidden', !shouldShow);
        });
      });
    });
  }
}

/**
 * 3. 作品燈箱 Lightbox 放大預覽（portfolio.html）
 */
function initPortfolioLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (
    lightbox &&
    lightboxImg &&
    lightboxTitle &&
    lightboxDesc &&
    lightboxClose &&
    portfolioItems.length > 0
  ) {
    let lastFocusedElement = null;

    const openLightbox = (item) => {
      const imgSrc = item.dataset.img || '';
      const title = item.dataset.title || '作品預覽';
      const desc = item.dataset.desc || '';

      if (!imgSrc) return;

      lastFocusedElement = document.activeElement;
      lightboxImg.src = imgSrc;
      lightboxImg.alt = title;
      lightboxTitle.textContent = title;
      lightboxDesc.textContent = desc;

      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };

    portfolioItems.forEach((item) => {
      item.addEventListener('click', () => openLightbox(item));
      item.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox(item);
        }
      });
    });

    lightboxClose.addEventListener('click', closeLightbox);

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }
}

/**
 * 4. 常見問題 FAQ 手風琴摺疊（portfolio.html）
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  if (faqItems.length > 0) {
    faqItems.forEach((item) => {
      const trigger = item.querySelector('.faq-question');
      if (!trigger) return;

      trigger.addEventListener('click', () => {
        const isCurrentlyOpen = item.classList.contains('is-open');

        faqItems.forEach((otherItem) => {
          otherItem.classList.remove('is-open');
          const otherTrigger = otherItem.querySelector('.faq-question');
          if (otherTrigger) {
            otherTrigger.setAttribute('aria-expanded', 'false');
          }
        });

        if (!isCurrentlyOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
}

/**
 * 5. 線上檔期預約表單驗證與送出提示（contact.html）
 */
function initBookingForm() {
  const bookingForm = document.getElementById('booking-form');
  const formFeedback = document.getElementById('form-feedback');

  if (bookingForm && formFeedback) {
    const nameInput = document.getElementById('booking-name');
    const contactInput = document.getElementById('booking-contact');
    const emailInput = document.getElementById('booking-email');
    const dateInput = document.getElementById('booking-date');
    const packageSelect = document.getElementById('booking-package');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const clearInvalidStates = () => {
      [nameInput, contactInput, emailInput].forEach((field) => {
        if (field) {
          field.classList.remove('is-invalid');
        }
      });
    };

    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      clearInvalidStates();

      const errors = [];
      let firstInvalidField = null;

      const nameVal = nameInput ? nameInput.value.trim() : '';
      const contactVal = contactInput ? contactInput.value.trim() : '';
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const dateVal = dateInput ? dateInput.value.trim() : '';
      const packageVal = packageSelect ? packageSelect.value : '個人寫真';

      if (!nameVal) {
        errors.push('請填寫您的姓名');
        if (nameInput) {
          nameInput.classList.add('is-invalid');
          firstInvalidField = firstInvalidField || nameInput;
        }
      }

      if (!contactVal) {
        errors.push('請填寫聯絡電話或 LINE ID');
        if (contactInput) {
          contactInput.classList.add('is-invalid');
          firstInvalidField = firstInvalidField || contactInput;
        }
      }

      if (!emailVal) {
        errors.push('請填寫您的 Email');
        if (emailInput) {
          emailInput.classList.add('is-invalid');
          firstInvalidField = firstInvalidField || emailInput;
        }
      } else if (!emailRegex.test(emailVal)) {
        errors.push('請輸入正確的 Email 格式（例如：name@example.com）');
        if (emailInput) {
          emailInput.classList.add('is-invalid');
          firstInvalidField = firstInvalidField || emailInput;
        }
      }

      if (errors.length > 0) {
        formFeedback.className = 'form-feedback is-visible form-feedback--error';
        formFeedback.textContent = `請確認以下欄位：${errors.join('、')}。`;
        if (firstInvalidField) {
          firstInvalidField.focus();
        }
        return;
      }

      const scheduleNote = dateVal ? `預計拍攝日期：${dateVal}` : '拍攝日期：待雙方討論';
      formFeedback.className = 'form-feedback is-visible form-feedback--success';
      formFeedback.textContent = `感謝 ${nameVal} 的預約詢問！我們已收到您對「${packageVal}」的檔期需求（${scheduleNote}），將於 24 小時內透過 ${contactVal} 或 Email 與您聯繫確認細節。`;

      bookingForm.reset();
    });
  }
}
