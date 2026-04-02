// ============================================
// Arcade Atlas — Global JavaScript
// Navigation, Theme, Accessibility, Chatbot
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  const iconMarkup = {
    soundOn: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 14h3l4 4V6L8 10H5z"></path>
        <path d="M16 9a5 5 0 0 1 0 6"></path>
        <path d="M18.5 6.5a8.5 8.5 0 0 1 0 11"></path>
      </svg>
    `,
    soundOff: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 14h3l4 4V6L8 10H5z"></path>
        <path class="nav__icon-accent" d="M6 6l12 12"></path>
      </svg>
    `,
    sun: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v3"></path>
        <path d="M12 19v3"></path>
        <path d="M4.93 4.93l2.12 2.12"></path>
        <path d="M16.95 16.95l2.12 2.12"></path>
        <path d="M2 12h3"></path>
        <path d="M19 12h3"></path>
        <path d="M4.93 19.07l2.12-2.12"></path>
        <path d="M16.95 7.05l2.12-2.12"></path>
      </svg>
    `,
    moon: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"></path>
      </svg>
    `,
    accessibility: `
      <svg class="nav__icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="5" r="2.5"></circle>
        <path d="M5 9.5h14"></path>
        <path d="M12 9.5v5"></path>
        <path d="M9 22l3-7 3 7"></path>
      </svg>
    `
  };
  // ---- Theme ----
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('ch_theme') || 'dark';
  const savedFont = localStorage.getItem('ch_font_size') || 'normal';
  const savedContrast = localStorage.getItem('ch_contrast') || 'normal';
  const savedMotion = localStorage.getItem('ch_reduce_motion') || 'false';
  const savedDyslexia = localStorage.getItem('ch_dyslexia') || 'false';

  root.setAttribute('data-theme', savedTheme);
  if (savedFont !== 'normal') root.setAttribute('data-font-size', savedFont);
  if (savedContrast === 'high') root.setAttribute('data-contrast', 'high');
  if (savedMotion === 'true') root.setAttribute('data-reduce-motion', 'true');
  if (savedDyslexia === 'true') root.setAttribute('data-dyslexia', 'true');

  // Theme toggle
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    updateThemeIcon(savedTheme);
    themeBtn.addEventListener('click', () => {
      SoundManager.click();
      const current = root.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('ch_theme', next);
      updateThemeIcon(next);
    });
  }
  function updateThemeIcon(theme) {
    if (!themeBtn) return;
    themeBtn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.innerHTML = theme === 'dark' ? iconMarkup.sun : iconMarkup.moon;
  }

  // ---- Sound Toggle ----
  const soundBtn = document.getElementById('sound-toggle');
  if (soundBtn) {
    updateSoundIcon();
    soundBtn.addEventListener('click', () => {
      SoundManager.toggle();
      updateSoundIcon();
      if (!SoundManager.muted) SoundManager.click();
    });
  }
  function updateSoundIcon() {
    if (!soundBtn) return;
    soundBtn.innerHTML = SoundManager.muted ? '🔇' : '🔊';
    soundBtn.setAttribute('aria-label', SoundManager.muted ? 'Unmute sounds' : 'Mute sounds');
    soundBtn.classList.toggle('muted', SoundManager.muted);
    soundBtn.innerHTML = SoundManager.muted ? iconMarkup.soundOff : iconMarkup.soundOn;
  }

  // ---- Hamburger Nav ----
  const hamburger = document.getElementById('nav-hamburger');
  const mobileNav = document.getElementById('nav-mobile');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      SoundManager.click();
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      const expanded = hamburger.classList.contains('active');
      hamburger.setAttribute('aria-expanded', expanded);
      document.body.style.overflow = expanded ? 'hidden' : '';
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Accessibility Panel ----
  const a11yBtn = document.getElementById('a11y-toggle');
  const a11yPanel = document.getElementById('a11y-panel');
  if (a11yBtn && a11yPanel) {
    a11yBtn.innerHTML = iconMarkup.accessibility;
    a11yBtn.addEventListener('click', () => {
      SoundManager.click();
      a11yPanel.classList.toggle('active');
      a11yBtn.setAttribute('aria-expanded', a11yPanel.classList.contains('active'));
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!a11yPanel.contains(e.target) && e.target !== a11yBtn && !a11yBtn.contains(e.target)) {
        a11yPanel.classList.remove('active');
      }
    });

    // Font size buttons
    document.querySelectorAll('.a11y-font-btn').forEach(btn => {
      if (btn.dataset.size === savedFont || (btn.dataset.size === 'normal' && savedFont === 'normal')) {
        btn.classList.add('active');
      }
      btn.addEventListener('click', () => {
        SoundManager.click();
        document.querySelectorAll('.a11y-font-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const size = btn.dataset.size;
        if (size === 'normal') {
          root.removeAttribute('data-font-size');
        } else {
          root.setAttribute('data-font-size', size);
        }
        localStorage.setItem('ch_font_size', size);
      });
    });

    // High contrast toggle
    const contrastToggle = document.getElementById('contrast-toggle');
    if (contrastToggle) {
      contrastToggle.checked = savedContrast === 'high';
      contrastToggle.addEventListener('change', () => {
        SoundManager.click();
        const val = contrastToggle.checked ? 'high' : 'normal';
        if (val === 'high') root.setAttribute('data-contrast', 'high');
        else root.removeAttribute('data-contrast');
        localStorage.setItem('ch_contrast', val);
      });
    }

    // Reduce motion toggle
    const motionToggle = document.getElementById('motion-toggle');
    if (motionToggle) {
      motionToggle.checked = savedMotion === 'true';
      motionToggle.addEventListener('change', () => {
        SoundManager.click();
        const val = motionToggle.checked ? 'true' : 'false';
        if (val === 'true') root.setAttribute('data-reduce-motion', 'true');
        else root.removeAttribute('data-reduce-motion');
        localStorage.setItem('ch_reduce_motion', val);
      });
    }

    // Dyslexia font toggle
    const dyslexiaToggle = document.getElementById('dyslexia-toggle');
    if (dyslexiaToggle) {
      dyslexiaToggle.checked = savedDyslexia === 'true';
      dyslexiaToggle.addEventListener('change', () => {
        SoundManager.click();
        const val = dyslexiaToggle.checked ? 'true' : 'false';
        if (val === 'true') root.setAttribute('data-dyslexia', 'true');
        else root.removeAttribute('data-dyslexia');
        localStorage.setItem('ch_dyslexia', val);
      });
    }
  }

  // ---- Scroll Reveal ----
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => observer.observe(el));
  }

  // ---- Chatbot ----
  initChatbot();

  // ---- Cookie Banner ----
  const cookieBanner = document.getElementById('cookie-banner');
  const cookieAccept = document.getElementById('cookie-accept');
  if (cookieBanner && !localStorage.getItem('ch_cookie_accepted')) {
    setTimeout(() => cookieBanner.classList.add('active'), 1500);
  }
  if (cookieAccept) {
    cookieAccept.addEventListener('click', () => {
      SoundManager.click();
      localStorage.setItem('ch_cookie_accepted', 'true');
      cookieBanner.classList.remove('active');
    });
  }

  // Sound on interactive elements
  document.querySelectorAll('.btn, .nav__link, .card').forEach(el => {
    el.addEventListener('mouseenter', () => SoundManager.hover());
  });
});

// ---- Chatbot Logic ----
function initChatbot() {
  const toggle = document.getElementById('chatbot-toggle');
  const chatbot = document.getElementById('chatbot');
  if (!toggle || !chatbot) return;

  const messagesEl = chatbot.querySelector('.chatbot__messages');
  const inputEl = chatbot.querySelector('.chatbot__input');
  const sendBtn = chatbot.querySelector('.chatbot__send');
  const suggestionsEl = chatbot.querySelector('.chatbot__suggestions');
  const tabs = chatbot.querySelectorAll('.chatbot__tab');
  const chatView = chatbot.querySelector('.chatbot__chat-view');
  const contactForm = chatbot.querySelector('.chatbot__contact-form');

  let isOpen = false;
  let greeted = false;

  // Knowledge base
  const kb = {
    'circumference': 'The circumference of a circle is C = 2πr or C = πd, where r is the radius and d is the diameter. At GCSE level, you\'ll use π ≈ 3.14159.',
    'area': 'The area of a circle is A = πr², where r is the radius. Remember to square the radius first, then multiply by π.',
    'arc length': 'Arc length = (θ/360°) × 2πr, where θ is the central angle in degrees. It\'s a fraction of the circumference.',
    'sector area': 'Sector area = (θ/360°) × πr², where θ is the central angle. It\'s a fraction of the total area.',
    'tangent': 'A tangent to a circle is a line that touches the circle at exactly one point. Key theorem: The tangent is perpendicular (90°) to the radius at the point of contact.',
    'chord': 'A chord is a line segment connecting two points on a circle. The perpendicular from the centre to a chord bisects the chord.',
    'diameter': 'The diameter is a chord that passes through the centre. It\'s the longest chord and equals twice the radius (d = 2r).',
    'radius': 'The radius is the distance from the centre to any point on the circle. All radii of a circle are equal.',
    'angle at centre': 'The angle at the centre theorem states that the angle at the centre is twice the angle at the circumference when both are subtended by the same arc.',
    'angle in semicircle': 'The angle in a semicircle is always 90°. If one side of a triangle inscribed in a circle is the diameter, the opposite angle is a right angle.',
    'cyclic quadrilateral': 'In a cyclic quadrilateral (all vertices on the circle), opposite angles sum to 180°.',
    'alternate segment': 'The alternate segment theorem: The angle between a tangent and a chord equals the angle in the alternate segment.',
    'hello': 'Hello! 👋 I\'m Atlas Guide, your geometry game hall assistant. Ask me about circle topics or which game to try next.',
    'help': 'I can help with: circumference, area, arc length, sector area, tangent, chord, angle theorems, cyclic quadrilaterals, and more. What would you like to learn?',
    'game': 'Arcade Atlas includes two circle challenges: Cyber Vault for theorem logic and Angle Lab for faster visual practice.',
    'quiz': 'This standalone page focuses on games rather than quizzes, but I can still explain the circle idea you are practising.',
  };

  const suggestions = ['Circumference', 'Area', 'Tangent', 'Chord', 'Angle theorems', 'Help'];

  toggle.addEventListener('click', () => {
    SoundManager.click();
    isOpen = !isOpen;
    toggle.classList.toggle('active', isOpen);
    chatbot.classList.toggle('active', isOpen);
    toggle.innerHTML = isOpen ? '✕' : '💬';
    if (isOpen && !greeted) {
      greeted = true;
      setTimeout(() => {
        addBotMsg('Hello! 👋 I\'m Atlas Guide. Ask me about circle geometry, or use the quick topics below to warm up before playing.');
        showSuggestions();
      }, 500);
    }
    if (isOpen) inputEl?.focus();
  });

  // Tabs
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      SoundManager.click();
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const view = tab.dataset.tab;
      if (view === 'chat') {
        chatView.style.display = 'flex';
        contactForm.classList.remove('active');
      } else {
        chatView.style.display = 'none';
        contactForm.classList.add('active');
      }
    });
  });

  function addBotMsg(text) {
    SoundManager.notification();
    const div = document.createElement('div');
    div.className = 'chatbot__msg chatbot__msg--bot';
    div.setAttribute('role', 'log');
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function addUserMsg(text) {
    const div = document.createElement('div');
    div.className = 'chatbot__msg chatbot__msg--user';
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function showSuggestions() {
    if (!suggestionsEl) return;
    suggestionsEl.innerHTML = '';
    suggestions.forEach(s => {
      const btn = document.createElement('button');
      btn.className = 'chatbot__suggestion';
      btn.textContent = s;
      btn.addEventListener('click', () => {
        SoundManager.click();
        handleQuery(s);
      });
      suggestionsEl.appendChild(btn);
    });
  }

  function handleQuery(text) {
    addUserMsg(text);
    const lower = text.toLowerCase().trim();
    let response = null;
    for (const [key, val] of Object.entries(kb)) {
      if (lower.includes(key)) { response = val; break; }
    }
    if (!response) {
      if (lower.includes('hi') || lower.includes('hey')) response = kb['hello'];
      else response = "That's a great question. I can help with circle basics and point you toward the game that best matches the skill you want to practise: circumference, area, arc length, sector area, tangent, chord, or angle theorems.";
    }
    setTimeout(() => addBotMsg(response), 600);
  }

  if (sendBtn && inputEl) {
    const send = () => {
      const text = inputEl.value.trim();
      if (!text) return;
      handleQuery(text);
      inputEl.value = '';
    };
    sendBtn.addEventListener('click', send);
    inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') send(); });
  }

  // Contact form submission
  const contactSubmit = document.getElementById('contact-submit');
  if (contactSubmit) {
    contactSubmit.addEventListener('click', (e) => {
      e.preventDefault();
      SoundManager.success();
      const name = document.getElementById('contact-name')?.value;
      const email = document.getElementById('contact-email')?.value;
      const msg = document.getElementById('contact-message')?.value;
      if (name && email && msg) {
        contactSubmit.textContent = '✓ Sent!';
        contactSubmit.disabled = true;
        contactSubmit.style.background = 'var(--accent-green)';
        setTimeout(() => {
          contactSubmit.textContent = 'Send Message';
          contactSubmit.disabled = false;
          contactSubmit.style.background = '';
          document.getElementById('contact-name').value = '';
          document.getElementById('contact-email').value = '';
          document.getElementById('contact-message').value = '';
        }, 3000);
      }
    });
  }
}
