// ════════════════════════════════
//  SEARCH BAR — orange border on focus
// ════════════════════════════════
const searchBar = document.querySelector('.search-bar');
const searchInput = document.querySelector('.search-input');

if (searchBar && searchInput) {
  searchInput.addEventListener('focus', () => {
    searchBar.classList.add('focused');
  });

  searchInput.addEventListener('blur', () => {
    searchBar.classList.remove('focused');
  });
}

// ════════════════════════════════
//  DROPDOWNS — language & account
// ════════════════════════════════
const langItem = document.getElementById('langItem');
const langDropdown = document.getElementById('langDropdown');
const accountItem = document.getElementById('accountItem');
const accountDropdown = document.getElementById('accountDropdown');

let langTimer;
let accountTimer;

function closeAllDropdowns() {
  if (langDropdown) langDropdown.classList.remove('open');
  if (accountDropdown) accountDropdown.classList.remove('open');
}

// Language logic
if (langItem && langDropdown) {
  langItem.addEventListener('mouseenter', () => {
    clearTimeout(langTimer);
    closeAllDropdowns();
    langDropdown.classList.add('open');
  });

  langItem.addEventListener('mouseleave', () => {
    langTimer = setTimeout(() => {
      langDropdown.classList.remove('open');
    }, 200);
  });

  langDropdown.addEventListener('mouseenter', () => {
    clearTimeout(langTimer);
  });

  langDropdown.addEventListener('mouseleave', () => {
    langTimer = setTimeout(() => {
      langDropdown.classList.remove('open');
    }, 200);
  });
}

// Account logic
if (accountItem && accountDropdown) {
  accountItem.addEventListener('mouseenter', () => {
    clearTimeout(accountTimer);
    closeAllDropdowns();
    accountDropdown.classList.add('open');
  });

  accountItem.addEventListener('mouseleave', () => {
    accountTimer = setTimeout(() => {
      accountDropdown.classList.remove('open');
    }, 200);
  });

  accountDropdown.addEventListener('mouseenter', () => {
    clearTimeout(accountTimer);
  });

  accountDropdown.addEventListener('mouseleave', () => {
    accountTimer = setTimeout(() => {
      accountDropdown.classList.remove('open');
    }, 200);
  });
}

// Close on outside click
document.addEventListener('click', (e) => {
  const isLang = langItem && langItem.contains(e.target);
  const isAccount = accountItem && accountItem.contains(e.target);
  if (!isLang && !isAccount) {
    closeAllDropdowns();
  }
});

// ════════════════════════════════
//  HERO SLIDER — Auto-play config
// ════════════════════════════════
const heroCarousel = document.querySelector('#amazonHeroCarousel');

if (heroCarousel) {
  const carousel = new bootstrap.Carousel(heroCarousel, {
    interval: 5000, // Changes image every 5 seconds
    wrap: true,
    pause: 'hover' // Pauses when user hovers over a card
  });
}

// ════════════════════════════
//  HERO SLIDER
// ════════════════════════════
const slides     = document.querySelectorAll('.slide');
const prevBtn    = document.getElementById('sliderPrev');
const nextBtn    = document.getElementById('sliderNext');
let currentSlide = 0;
let autoSlide;

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

function startAutoSlide() {
  autoSlide = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

prevBtn.addEventListener('click', () => {
  goToSlide(currentSlide - 1);
  resetAutoSlide();
});

nextBtn.addEventListener('click', () => {
  goToSlide(currentSlide + 1);
  resetAutoSlide();
});

startAutoSlide();

// ══════════════════════════════════════
//  ALL CAROUSELS — works for multiple
// ══════════════════════════════════════
document.querySelectorAll('.carousel-wrap').forEach(wrap => {
  const track = wrap.querySelector('.carousel-track');
  const prev  = wrap.querySelector('.carousel-btn--prev');
  const next  = wrap.querySelector('.carousel-btn--next');
  const scrollAmount = 540;

  next.addEventListener('click', () => {
    track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  });

  prev.addEventListener('click', () => {
    track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
  });

  function updateArrows() {
    if (track.scrollLeft <= 0) {
      prev.classList.add('hidden');
    } else {
      prev.classList.remove('hidden');
    }
  }

  track.addEventListener('scroll', updateArrows);
  updateArrows();
});

// ══════════════════════════════════════
//  BACK TO TOP
// ══════════════════════════════════════
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ══════════════════════════════════════
//  FOOTER LANGUAGE DROPDOWN
// ══════════════════════════════════════
const footerLangBtn      = document.getElementById('footerLangBtn');
const footerLangDropdown = document.getElementById('footerLangDropdown');
const footerLangWrap     = document.getElementById('footerLangWrap');

footerLangBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  footerLangDropdown.classList.toggle('open');
});

document.addEventListener('click', (e) => {
  if (!footerLangWrap.contains(e.target)) {
    footerLangDropdown.classList.remove('open');
  }
});