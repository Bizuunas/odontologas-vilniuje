// Language switching functionality
let currentLang = 'lt'; // Default language

// Helper function to get nested translation value
function getTranslation(lang, key) {
  const keys = key.split('.');
  let value = translations[lang];
  for (const k of keys) {
    if (value && value[k]) {
      value = value[k];
    } else {
      return null;
    }
  }
  return value;
}

// Helper function to translate elements with data-translate attribute
function translateElements(lang) {
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.getAttribute('data-translate');
    const translation = getTranslation(lang, key);
    if (!translation) return;

    // If translation contains HTML tags (<strong>, <br>, etc.), render as HTML
    if (typeof translation === 'string' && translation.includes('<')) {
      element.innerHTML = translation;
      return;
    }

    // Plain text: use textContent for safety
    if (element.children.length === 0) {
      element.textContent = translation;
      return;
    }

    const hasOnlyTextChildren = Array.from(element.children).every(child =>
      child.tagName === 'STRONG' || child.tagName === 'SPAN'
    );
    if (hasOnlyTextChildren) {
      element.textContent = translation;
      return;
    }

    const textNodes = Array.from(element.childNodes).filter(node => node.nodeType === Node.TEXT_NODE);
    if (textNodes.length > 0) {
      textNodes[0].textContent = translation;
    }
  });
}

// Helper to translate common attributes like placeholder
function translateAttributes(lang) {
  // Placeholder text (e.g., form inputs)
  document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
    const key = element.getAttribute('data-translate-placeholder');
    const translation = getTranslation(lang, key);
    if (translation) {
      element.placeholder = translation;
    }
  });
}

function updateLanguage(lang) {
  currentLang = lang;

  // Update HTML lang attribute
  document.documentElement.lang = lang;

  // Translate all elements with data-translate attribute
  translateElements(lang);

  // Translate common attributes such as placeholders
  translateAttributes(lang);

  // Update navigation links (handle text content properly)
  document.querySelectorAll('.navbar-links a[data-translate]').forEach(link => {
    const key = link.getAttribute('data-translate');
    const translation = getTranslation(lang, key);
    if (translation) {
      link.textContent = translation;
    }
  });

  // Update active language button
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeBtn = document.querySelector(`[data-lang="${lang}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active');
  }

  // Store language preference
  localStorage.setItem('preferredLanguage', lang);

  // Re-translate visible form status messages
  document.querySelectorAll('.cs-form-status[data-status-key]').forEach(function (el) {
    const key = el.getAttribute('data-status-key');
    if (key) {
      const translation = getTranslation(lang, 'contactSection.' + key);
      if (translation) el.textContent = translation;
    }
  });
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
    btn.addEventListener('click', function () {
      const lang = this.getAttribute('data-lang');
      if (translations[lang]) {
        updateLanguage(lang);
      }
    });
  });
});

// Burger menu / mobile drawer
document.addEventListener('DOMContentLoaded', function () {
  const burger = document.querySelector('.navbar-burger');
  const overlay = document.querySelector('.nav-drawer-overlay');
  const drawer = document.querySelector('.nav-drawer');
  const drawerLinks = document.querySelectorAll('.nav-drawer-links a');

  function openDrawer() {
    if (!burger || !overlay || !drawer) return;
    burger.setAttribute('aria-expanded', 'true');
    overlay.classList.add('is-open');
    drawer.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!burger || !overlay || !drawer) return;
    burger.setAttribute('aria-expanded', 'false');
    overlay.classList.remove('is-open');
    drawer.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function toggleDrawer() {
    const isOpen = drawer && drawer.classList.contains('is-open');
    if (isOpen) closeDrawer();
    else openDrawer();
  }

  if (burger) burger.addEventListener('click', toggleDrawer);
  if (overlay) overlay.addEventListener('click', closeDrawer);
  if (drawer) drawer.addEventListener('click', function (e) {
    e.stopPropagation();
  });
  drawerLinks.forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });

  // Close drawer on escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  // Close drawer on resize to desktop
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024 && drawer && drawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });
});

// Original navbar functionality
document.addEventListener('DOMContentLoaded', function () {
  const navbar = document.querySelector('.navbar');
  let hasScrolled = false;

  function handleScroll() {
    if (window.scrollY > 10) {
      if (!hasScrolled) {
        navbar.classList.add('visible');
        hasScrolled = true;
        window.removeEventListener('scroll', handleScroll);
      }
    } else {
      navbar.classList.remove('visible');
      hasScrolled = false;
    }
  }

  if (navbar) {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }
});

// Contact form submission (FormSpree)
document.addEventListener('DOMContentLoaded', function () {
  const forms = document.querySelectorAll('.cs-form');
  if (!forms.length || typeof FORMS_CONFIG === 'undefined') return;

  const { formspreeFormId } = FORMS_CONFIG;
  const formAction = 'https://formspree.io/f/' + (formspreeFormId || '');

  if (!formspreeFormId || formspreeFormId === 'YOUR_FORMSPREE_FORM_ID') {
    return;
  }

  function initForms() {
    attachFormHandlers();
  }
  initForms();

  function getFormMessage(key) {
    return getTranslation(currentLang, `contactSection.${key}`) || key;
  }

  function setFormStatus(form, message, isError, messageKey, showFallback) {
    let statusEl = form.querySelector('.cs-form-status');
    if (!statusEl) {
      statusEl = document.createElement('div');
      statusEl.className = 'cs-form-status';
      statusEl.setAttribute('role', 'alert');
      const btn = form.querySelector('.cs-submit');
      btn ? btn.insertAdjacentElement('beforebegin', statusEl) : form.appendChild(statusEl);
    }
    var wrap = statusEl.querySelector('.cs-fallback-submit-wrap');
    if (wrap) wrap.remove();
    statusEl.textContent = message;
    statusEl.dataset.statusKey = messageKey || '';
    statusEl.classList.toggle('cs-form-status--error', isError);
    statusEl.classList.toggle('cs-form-status--success', !isError);
    statusEl.style.display = 'block';
    if (showFallback && isError) {
      var fallbackWrap = document.createElement('div');
      fallbackWrap.className = 'cs-fallback-submit-wrap';
      fallbackWrap.style.marginTop = '0.75rem';
      var fb = document.createElement('button');
      fb.type = 'submit';
      fb.className = 'cs-button-solid cs-fallback-submit';
      fb.textContent = getFormMessage('fallbackSubmitLabel');
      fallbackWrap.appendChild(fb);
      statusEl.appendChild(fallbackWrap);
    }
  }

  function hideFormStatus(form) {
    const statusEl = form.querySelector('.cs-form-status');
    if (statusEl) statusEl.style.display = 'none';
  }

  function attachFormHandlers() {
    forms.forEach(function (form) {
      form.setAttribute('action', formAction);
      form.setAttribute('method', 'POST');

      // Honeypot spam protection (hidden from users, bots fill it)
      if (!form.querySelector('input[name="_gotcha"]')) {
        const honeypot = document.createElement('input');
        honeypot.type = 'text';
        honeypot.name = '_gotcha';
        honeypot.tabIndex = -1;
        honeypot.autocomplete = 'off';
        honeypot.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;';
        honeypot.setAttribute('aria-hidden', 'true');
        form.insertBefore(honeypot, form.firstChild);
      }
      // Redirect back after traditional form submit (FormSpree _next)
      if (!form.querySelector('input[name="_next"]')) {
        var next = document.createElement('input');
        next.type = 'hidden';
        next.name = '_next';
        next.value = window.location.href.split('#')[0] + '#contact-2320';
        form.appendChild(next);
      }

      form.addEventListener('submit', async function (e) {
        if (e.submitter && e.submitter.classList.contains('cs-fallback-submit')) {
          return;
        }
        e.preventDefault();
        const submitBtn = form.querySelector('.cs-submit');
        const origBtnText = submitBtn ? submitBtn.textContent : '';

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = '...';
        }
        hideFormStatus(form);

        const data = new FormData(form);

        try {
          const response = await fetch(formAction, {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
          });

          if (response.ok) {
            setFormStatus(form, getFormMessage('successMessage'), false, 'successMessage');
            form.reset();
          } else {
            const json = await response.json().catch(function () { return {}; });
            console.warn('FormSpree error:', response.status, json);
            var msg = json.error || (json.errors && json.errors[0] && json.errors[0].message) || getFormMessage('errorMessage');
            setFormStatus(form, msg, true, 'errorMessage', true);
          }
        } catch (err) {
          console.warn('Form submission failed:', err);
          setFormStatus(form, getFormMessage('errorMessage'), true, 'errorMessage', true);
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = origBtnText;
          }
        }
      });
    });
  }
});