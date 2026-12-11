// Language switching functionality
let currentLang = 'lt'; // Default language

function updateLanguage(lang) {
  currentLang = lang;
  
  // Update navigation
  document.querySelectorAll('.navbar-links a').forEach((link, index) => {
    const navItems = ['home', 'about', 'gallery', 'map', 'contact'];
    if (translations[lang].nav[navItems[index]]) {
      link.textContent = translations[lang].nav[navItems[index]];
    }
  });
  
  // Update hero section
  const heroTitle = document.querySelector('.hero-content h1');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroCta = document.querySelector('.cta-button');
  if (heroTitle) heroTitle.textContent = translations[lang].hero.title;
  if (heroSubtitle) heroSubtitle.textContent = translations[lang].hero.subtitle;
  if (heroCta) heroCta.textContent = translations[lang].hero.cta;
  
  // Update how it works section
  const howItWorksTitle = document.querySelector('.how-it-works h2');
  const stepTitles = document.querySelectorAll('.step h3');
  if (howItWorksTitle) howItWorksTitle.textContent = translations[lang].howItWorks.title;
  
  stepTitles.forEach((title, index) => {
    const stepKeys = ['step1', 'step2', 'step3'];
    if (translations[lang].howItWorks[stepKeys[index]]) {
      title.textContent = translations[lang].howItWorks[stepKeys[index]].title;
    }
  });
  
  // Update about section
  const aboutTitle = document.querySelector('.about-text h2');
  const aboutDesc = document.querySelector('.about-text p');
  if (aboutTitle) aboutTitle.textContent = translations[lang].about.title;
  if (aboutDesc) aboutDesc.textContent = translations[lang].about.description;
  
  // Update services section
  const servicesTitle = document.querySelector('.services h2');
  if (servicesTitle) servicesTitle.textContent = translations[lang].services.title;
  
  // Update pricelist categories and services
  const categoryHeaders = document.querySelectorAll('.pricelist-category h3');
  const serviceItems = document.querySelectorAll('.pricelist-item .service');
  
  // Update category headers
  const categoryKeys = ['therapy', 'prosthetics'];
  categoryHeaders.forEach((header, index) => {
    if (translations[lang].services.categories[categoryKeys[index]]) {
      header.textContent = translations[lang].services.categories[categoryKeys[index]];
    }
  });
  
  // Update service names
  const serviceKeys = [
    'emergency', 'xray', 'extraction', // Other category
    'hygiene', 'filling', 'aesthetic', 'rootCanal', 'calcium', // Therapy category
    'zirconium', 'metalCeramic', 'castMetal', 'castMetalSimple', 'postCore', 'removablePlate', 'claspProsthesis' // Prosthetics category
  ];
  
  serviceItems.forEach((service, index) => {
    if (translations[lang].services.services[serviceKeys[index]]) {
      service.textContent = translations[lang].services.services[serviceKeys[index]];
    }
  });
  
  // Update gallery section
  const galleryTitle = document.querySelector('.gallery h2');
  if (galleryTitle) galleryTitle.textContent = translations[lang].gallery.title;
  
  // Update map section
  const mapTitle = document.querySelector('.map h2');
  if (mapTitle) mapTitle.textContent = translations[lang].map.title;
  
  // Update footer
  const footerLabels = document.querySelectorAll('.contact-item strong');
  const footerPhone = document.querySelector('.contact-item:first-child');
  const footerEmail = document.querySelector('.contact-item:nth-child(2)');
  const footerAddress = document.querySelector('.contact-item:last-child');
  const footerCopyright = document.querySelector('.footer-bottom p');
  
  if (footerLabels[0]) footerLabels[0].textContent = translations[lang].footer.phone;
  if (footerLabels[1]) footerLabels[1].textContent = translations[lang].footer.email;
  if (footerLabels[2]) footerLabels[2].textContent = translations[lang].footer.address;
  if (footerCopyright) footerCopyright.textContent = translations[lang].footer.copyright;
  
  // Update active language button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`[data-lang="${lang}"]`).classList.add('active');
  
  // Store language preference
  localStorage.setItem('preferredLanguage', lang);
}

// Initialize language switcher
document.addEventListener('DOMContentLoaded', function () {
  // Check for stored language preference
  const storedLang = localStorage.getItem('preferredLanguage');
  if (storedLang && translations[storedLang]) {
    updateLanguage(storedLang);
  }
  
  // Add event listeners to language buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const lang = this.getAttribute('data-lang');
      if (translations[lang]) {
        updateLanguage(lang);
      }
    });
  });
});

// Original navbar functionality
document.addEventListener('DOMContentLoaded', function () {
  const navbar = document.querySelector('.navbar');
  const scrollCue = document.getElementById('scroll-cue-fixed');
  let hasScrolled = false;

  function handleScroll() {
    if (window.scrollY > 10) {
      if (!hasScrolled) {
        navbar.classList.add('visible');
        if (scrollCue) scrollCue.classList.add('hidden');
        hasScrolled = true;
        window.removeEventListener('scroll', handleScroll);
      }
    } else {
      navbar.classList.remove('visible');
      if (scrollCue) scrollCue.classList.remove('hidden');
      hasScrolled = false;
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  // Initial state
  handleScroll();
});