// Core JavaScript for Premium Cricket Academy Website Template

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Management (Light / Dark Mode)
  initTheme();

  // 2. RTL Management (Language alignment)
  initRtl();

  // 3. Navbar Sticky Effect
  initNavbar();

  // 4. Scroll Reveal Animations
  initScrollReveal();

  // 5. Animated Number Counters
  initCounters();

  // 6. Back to Top Button
  initBackToTop();

  // 7. Client-Side Form Valdiations
  initForms();
  
  // 8. Add active state indicators in navigation
  highlightActiveNav();
});

// Theme Logic
function initTheme() {
  const currentTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);

  const themeToggle = document.getElementById('theme-toggle');
  if (!themeToggle) return;

  updateThemeIcon(themeToggle, currentTheme);

  themeToggle.addEventListener('click', (e) => {
    e.preventDefault();
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(themeToggle, newTheme);
    
    // Dispatch custom event to notify charts to redraw with new themes if necessary
    window.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: newTheme } }));
  });
}

function updateThemeIcon(btn, theme) {
  const icon = btn.querySelector('i');
  if (!icon) return;
  if (theme === 'dark') {
    icon.className = 'bi bi-sun-fill';
  } else {
    icon.className = 'bi bi-moon-stars-fill';
  }
}

// RTL Logic
function initRtl() {
  const savedDir = localStorage.getItem('dir') || 'ltr';
  setDirection(savedDir);

  const rtlToggle = document.getElementById('lang-toggle');
  if (!rtlToggle) return;

  rtlToggle.addEventListener('click', (e) => {
    e.preventDefault();
    const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
    const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
    
    setDirection(newDir);
    localStorage.setItem('dir', newDir);
  });
}

function setDirection(dir) {
  document.documentElement.setAttribute('dir', dir);
  const langToggle = document.getElementById('lang-toggle');
  const rtlCssLink = document.getElementById('rtl-css');
  
  if (langToggle) {
    langToggle.innerHTML = dir === 'rtl' ? 'LTR' : 'RTL';
  }
  
  if (dir === 'rtl') {
    if (!rtlCssLink) {
      const link = document.createElement('link');
      link.id = 'rtl-css';
      link.rel = 'stylesheet';
      // Search for css folder based on current document structure
      const isPageSubdir = window.location.pathname.includes('/pages/');
      link.href = isPageSubdir ? '../assets/css/rtl.css' : 'assets/css/rtl.css';
      document.head.appendChild(link);
    }
  } else {
    if (rtlCssLink) {
      rtlCssLink.remove();
    }
  }
}

// Sticky Navbar Scroll
function initNavbar() {
  const navbar = document.querySelector('.navbar-premium');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
    }
  });
}

// Scroll Reveal
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });
}

// Counters
function initCounters() {
  const counters = document.querySelectorAll('.counter-val');
  if (counters.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        const targetVal = parseInt(target.getAttribute('data-target'), 10);
        const speed = 200; // time in ms
        const step = targetVal / speed;
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current < targetVal) {
            target.innerText = Math.ceil(current);
            setTimeout(updateCounter, 1);
          } else {
            target.innerText = targetVal + (target.getAttribute('data-suffix') || '');
          }
        };

        updateCounter();
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => {
    observer.observe(counter);
  });
}

// Back to Top Button
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Forms client-side validation
function initForms() {
  const forms = document.querySelectorAll('.needs-validation-premium');
  
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;
      const inputs = form.querySelectorAll('.form-control-premium, select');
      
      inputs.forEach(input => {
        if (input.hasAttribute('required') && !input.value.trim()) {
          input.classList.add('is-invalid');
          isValid = false;
        } else if (input.type === 'email' && input.value.trim() && !validateEmail(input.value)) {
          input.classList.add('is-invalid');
          isValid = false;
        } else {
          input.classList.remove('is-invalid');
          input.classList.add('is-valid');
        }
      });
      
      if (isValid) {
        // Show loading spinner in button if present
        const submitBtn = form.querySelector('[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
        
        // Simulating form submission
        setTimeout(() => {
          form.reset();
          // Remove valid classes
          inputs.forEach(i => i.classList.remove('is-valid'));
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          
          // Redirect to success page or show alert
          const isPageSubdir = window.location.pathname.includes('/pages/');
          window.location.href = isPageSubdir ? 'coming-soon.html?status=success' : 'pages/coming-soon.html?status=success';
        }, 1500);
      }
    });
    
    // Clear validation state on input
    const inputs = form.querySelectorAll('.form-control-premium, select');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        input.classList.remove('is-invalid');
      });
      input.addEventListener('change', () => {
        input.classList.remove('is-invalid');
      });
    });
  });
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Highlight Active navigation element
function highlightActiveNav() {
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';
  
  // Highlight regular nav links
  const navLinks = document.querySelectorAll('.navbar-premium .nav-link');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    
    if (pageName === href) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Highlight dropdown items
  const dropdownItems = document.querySelectorAll('.navbar-premium .dropdown-item');
  let hasActiveDropdownItem = false;
  dropdownItems.forEach(item => {
    const href = item.getAttribute('href');
    if (!href) return;
    
    if (pageName === href || (pageName === 'index.html' && href === 'index.html') || (pageName === 'index.html' && href.endsWith('index.html'))) {
      item.classList.add('active');
      hasActiveDropdownItem = true;
    } else {
      item.classList.remove('active');
    }
  });

  // If a dropdown item is active, highlight the parent dropdown-toggle
  if (hasActiveDropdownItem) {
    const homeDropdown = document.getElementById('homeDropdown');
    if (homeDropdown) {
      homeDropdown.classList.add('active');
    }
  }
}
