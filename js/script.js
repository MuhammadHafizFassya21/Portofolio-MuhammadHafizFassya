// ===== Sidebar Logic =====
const sidebar = document.getElementById('sidebar');
const mobileOverlay = document.getElementById('mobile-overlay');

// ===== CV Dropdown Logic =====
const cvDropdownBtn = document.getElementById('cv-dropdown-btn');
const cvDropdownMenu = document.getElementById('cv-dropdown-menu');

if (cvDropdownBtn && cvDropdownMenu) {
  const toggleDropdown = (show) => {
    const isExpanded = show ?? (cvDropdownBtn.getAttribute('aria-expanded') === 'true');
    const nextState = !isExpanded;

    cvDropdownBtn.setAttribute('aria-expanded', nextState);
    cvDropdownMenu.classList.toggle('show', nextState);
  };

  cvDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleDropdown();
  });

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (!cvDropdownBtn.contains(e.target) && !cvDropdownMenu.contains(e.target)) {
      cvDropdownBtn.setAttribute('aria-expanded', 'false');
      cvDropdownMenu.classList.remove('show');
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cvDropdownBtn.setAttribute('aria-expanded', 'false');
      cvDropdownMenu.classList.remove('show');
    }
  });

  // Close after clicking an item
  cvDropdownMenu.querySelectorAll('a').forEach(item => {
    item.addEventListener('click', () => {
      cvDropdownBtn.setAttribute('aria-expanded', 'false');
      cvDropdownMenu.classList.remove('show');
    });
  });
}

// Global toggle function
window.toggleSidebar = function () {
  if (sidebar && mobileOverlay) {
    const isClosed = sidebar.classList.contains('-translate-x-full');

    if (isClosed) {
      // Open
      sidebar.classList.remove('-translate-x-full');
      mobileOverlay.classList.remove('hidden');
      setTimeout(() => {
        mobileOverlay.classList.remove('opacity-0');
      }, 10);
    } else {
      // Close
      sidebar.classList.add('-translate-x-full');
      mobileOverlay.classList.add('opacity-0');
      setTimeout(() => {
        mobileOverlay.classList.add('hidden');
      }, 300);
    }
  }
};

// Close sidebar when clicking a link on mobile
const navLinks = document.querySelectorAll('.nav-item');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth < 1024) { // Close on mobile and tablet
      // Manual close call to ensure correct state
      sidebar.classList.add('-translate-x-full');
      mobileOverlay.classList.add('opacity-0');
      setTimeout(() => {
        mobileOverlay.classList.add('hidden');
      }, 300);
    }
  });
});

// ===== Smooth Scrolling =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    if (window.smoothScroll) {
      window.smoothScroll.scrollTo(target);
      return;
    }
    target.scrollIntoView({ behavior: 'smooth', block: 'start', inline: 'nearest' });
  });
});

// ===== Active Navigation on Scroll =====
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
  let current = '';
  const offset = 150; // Increased offset for better trigger timing

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (window.scrollY >= (sectionTop - offset) && window.scrollY < (sectionTop + sectionHeight - offset)) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    // Basic state reset
    link.classList.remove('active-nav', 'bg-[#1a1f2e]', 'text-[#00ff88]');
    link.classList.add('text-[#94a3b8]');

    // Icon scale reset
    const icon = link.querySelector('i');
    if (icon) icon.classList.remove('scale-110');

    // Indicator reset (the green bar)
    const indicator = link.querySelector('div.absolute');
    if (indicator) indicator.classList.remove('opacity-100');

    const href = link.getAttribute('href');
    if (current && href === `#${current}`) {
      // Active state
      link.classList.add('active-nav', 'bg-[#1a1f2e]', 'text-[#00ff88]');
      link.classList.remove('text-[#94a3b8]');
      if (icon) icon.classList.add('scale-110');
      if (indicator) indicator.classList.add('opacity-100');
    }
  });
});

// ===== Scroll Reveal Animation =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.opacity = '1';
    entry.target.style.transform = 'translateY(0)';
  });
}, { threshold: 0.1, rootMargin: '0px 0px -100px 0px' });

document.querySelectorAll('.skill-card, .portfolio-card, .about-content, .edu-card')
  .forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
  });

// ===== Typing Effect for Hero Title =====
const highlight = document.querySelector('.highlight');
if (highlight) {
  const text = highlight.textContent;
  highlight.textContent = '';
  let i = 0;

  function typeWriter() {
    if (i >= text.length) return;
    highlight.textContent += text.charAt(i);
    i += 1;
    setTimeout(typeWriter, 100);
  }

  setTimeout(typeWriter, 500);
}

// ===== Contact Form (Formspree) =====
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const errorMessage = document.getElementById('errorMessage');

if (contactForm && successMessage && errorMessage) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    successMessage.style.display = 'none';
    errorMessage.style.display = 'none';

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const btnText = submitBtn?.querySelector('.btn-text');
    const originalText = btnText ? btnText.textContent : '';

    if (btnText) btnText.textContent = 'Mengirim...';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.style.opacity = '0.6';
      submitBtn.style.cursor = 'not-allowed';
    }

    try {
      const formData = new FormData(contactForm);
      const res = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      if (res.ok) {
        successMessage.style.display = 'flex';
        contactForm.reset();
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(() => { successMessage.style.display = 'none'; }, 8000);
      } else {
        errorMessage.style.display = 'flex';
        errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        setTimeout(() => { errorMessage.style.display = 'none'; }, 8000);
      }
    } catch (err) {
      errorMessage.style.display = 'flex';
      errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      console.error('Error:', err);
      setTimeout(() => { errorMessage.style.display = 'none'; }, 8000);
    } finally {
      if (btnText) btnText.textContent = originalText;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
      }
    }
  });
}

// ===== Modal Preview Certificates =====
const certModal = document.getElementById('certModal');
if (certModal) {
  const modalImg = certModal.querySelector('.cert-modal-img');
  const modalTitle = certModal.querySelector('.cert-modal-title');
  const modalClose = certModal.querySelector('.cert-modal-close');
  const modalBackdrop = certModal.querySelector('.cert-modal-backdrop');

  const openModal = (title, imgSrc) => {
    if (!modalImg || !modalTitle) return;
    modalTitle.textContent = title;
    modalImg.src = imgSrc;
    modalImg.alt = title;
    certModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    certModal.classList.remove('open');
    document.body.style.overflow = '';
  };

  // Delegated: cards are added after this script runs.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-cert-modal]');
    if (!btn) return;
    const title = btn.getAttribute('data-cert-title') || 'Certificate';
    const img = btn.getAttribute('data-cert-img') || '';
    openModal(title, img);
  });

  [modalClose, modalBackdrop].forEach(el => el?.addEventListener('click', closeModal));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && certModal.classList.contains('open')) closeModal();
  });
}

// ===== Modern Certificates Slider =====
const certSlider = document.getElementById('cert-slider');
const certNextMobile = document.getElementById('cert-next-mobile');
const certNextDesktop = document.getElementById('cert-next-desktop');
const certPrevDesktop = document.getElementById('cert-prev-desktop');

if (certSlider) {
  const scrollAmount = 320; // Scroll increment

  const scrollSlider = (direction) => {
    certSlider.scrollBy({
      left: direction * scrollAmount,
      behavior: 'smooth'
    });
  };

  certNextMobile?.addEventListener('click', () => scrollSlider(1));
  certNextDesktop?.addEventListener('click', () => scrollSlider(1));
  certPrevDesktop?.addEventListener('click', () => scrollSlider(-1));

  // Optional: Auto-hide mobile next button when reaching end
  certSlider.addEventListener('scroll', () => {
    if (certSlider.scrollLeft + certSlider.clientWidth >= certSlider.scrollWidth - 10) {
      certNextMobile?.classList.add('opacity-0', 'pointer-events-none');
    } else {
      certNextMobile?.classList.remove('opacity-0', 'pointer-events-none');
    }
  });
}

// ===== Fade-in Certificates =====
const fadeSection = document.querySelector('.cert-section.fade-section');
const fadeItems = document.querySelectorAll('.cert-card.fade-item');

if (fadeSection) {
  const sectionObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.25 });

  sectionObserver.observe(fadeSection);
}

if (fadeItems.length) {
  const itemObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  fadeItems.forEach(item => itemObserver.observe(item));
}




// ===== Projects Filter (New Tailwind Design) =====
const filterBtns = document.querySelectorAll('.filter-btn');

if (filterBtns.length > 0) {
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      // Update active state
      filterBtns.forEach(b => {
        b.classList.remove('active');
        b.style.backgroundColor = '#1a1f2e';
        b.style.color = '#94a3b8';
        b.setAttribute('aria-pressed', 'false');
      });

      btn.classList.add('active');
      btn.style.backgroundColor = '#00ff88';
      btn.style.color = '#0b0f14';
      btn.setAttribute('aria-pressed', 'true');

      // Filter projects
      document.querySelectorAll('.project-card').forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('project-hidden');
          setTimeout(() => {
            card.style.opacity = '1';
          }, 10);
        } else {
          card.style.opacity = '0';
          setTimeout(() => {
            card.classList.add('project-hidden');
          }, 300);
        }
      });
    });
  });
}

// ===== Project Modal =====
// index: position in portfolio.projects (js/portfolio.js)
function openProjectModal(index) {
  const { esc, asset, text } = window.portfolio;
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const project = window.portfolio.projects[index];

  if (!project) return;

  // Get current language and texts
  const currentLang = localStorage.getItem('siteLang') || 'default';
  const t = translations[currentLang === 'default' ? 'en' : currentLang] || translations['en'];

  // Helper for safe translation
  const getText = (key, defaultText) => {
    // Traverse object: 'modal.tabs.overview' -> t['modal']['tabs']['overview']
    return key.split('.').reduce((obj, k) => (obj || {})[k], t) || defaultText;
  };

  const lang = currentLang === 'default' ? 'en' : currentLang;
  const finalTitle = esc(text(project, 'title', lang));
  const finalDesc = esc(project.detail || text(project, 'description', lang));

  const textOverview = getText('cert.tabs.overview', 'Overview');
  const textArch = getText('cert.tabs.architecture', 'Architecture');

  // Status Badge Logic
  const status = project.status;
  let badgeHtml = '';
  if (status) {
    const badgeText = t.cert && t.cert.badge && t.cert.badge[status] ? t.cert.badge[status] : status;
    badgeHtml = `<span class="health-badge-modal health-badge-${esc(status)}">${esc(badgeText)}</span>`;
  }

  // Build Architecture HTML from whichever parts are filled in
  const arch = project.architecture || {};
  const diagramHtml = (arch.diagram || []).map(node => `
      <div class="arch-node">
        <i class="${esc(node.icon || 'fas fa-cube')} arch-node-icon"></i>
        <span class="arch-node-title">${esc(node.name)}</span>
        <span class="arch-node-tech">${esc(node.tech)}</span>
      </div>
    `).join('<div class="arch-arrow"><i class="fas fa-arrow-down"></i></div>');
  const dataFlowHtml = (arch.data_flow || []).map(step => `<li class="arch-list-item">${esc(step)}</li>`).join('');
  const whyHtml = (arch.why || []).map(reason => `<p>• ${esc(reason)}</p>`).join('');
  const decisionHtml = `
      ${whyHtml ? `<div class="decision-card">
        <h5><i class="fas fa-check-circle"></i> Why this stack?</h5>
        <div class="space-y-1">${whyHtml}</div>
      </div>` : ''}
      ${arch.trade_off ? `<div class="decision-card tradeoff">
        <h5><i class="fas fa-exclamation-triangle"></i> Trade-offs</h5>
        <p>${esc(arch.trade_off)}</p>
      </div>` : ''}
      ${arch.next ? `<div class="decision-card">
        <h5><i class="fas fa-rocket"></i> ${getText('cert.arch.nextSteps', 'Next Steps')}</h5>
        <p>${esc(arch.next)}</p>
      </div>` : ''}`.trim();

  const archHtml = diagramHtml || dataFlowHtml || decisionHtml ? `
      <div class="arch-grid">
        ${diagramHtml ? `<div class="arch-diagram-container">
           <h4 class="arch-section-title"><i class="fas fa-sitemap"></i> High-Level Architecture</h4>
           ${diagramHtml}
        </div>` : ''}
        <div class="arch-details">
          ${dataFlowHtml ? `<div>
            <h4 class="arch-section-title"><i class="fas fa-stream"></i> ${getText('cert.arch.dataFlow', 'Data Flow')}</h4>
            <ul class="arch-list">${dataFlowHtml}</ul>
          </div>` : ''}
          ${decisionHtml ? `<div>
             <h4 class="arch-section-title"><i class="fas fa-lightbulb"></i> ${getText('cert.arch.keyDecisions', 'Key Decisions')}</h4>
             ${decisionHtml}
          </div>` : ''}
        </div>
      </div>
    ` : '<div class="text-center text-slate-400 py-10">Architecture details not available for this project.</div>';

  // Simulators are coded by hand; the admin panel only picks one by name.
  const simulator = {
    fraud: { open: 'openSimulator()', icon: 'fa-bolt', color: '#00ff88' },
    crud: { open: 'openCrudSimulator()', icon: 'fa-users-cog', color: '#38bdf8' },
    umkm: { open: 'openUmkmDemo()', icon: 'fa-play', color: '#00ff88' }
  }[project.simulator];

  const features = project.features || [];
  const techStack = project.tech && project.tech.length ? project.tech : project.tags || [];

  // Build Modal Content (Tabs + Views)
  let html = `
    <h3 class="text-2xl sm:text-3xl font-bold mb-2 flex items-center gap-2" style="color: #f8fafc;">
      ${finalTitle}
      ${badgeHtml}
    </h3>
    
    <!-- Tabs -->
    <div class="tab-container">
      <button class="tab-btn active" onclick="switchModalTab('overview')">${textOverview}</button>
      <button class="tab-btn" onclick="switchModalTab('architecture')">${textArch}</button>
    </div>

    <!-- Overview Content -->
    <div id="modal-tab-overview" class="tab-content block animate-fade-in">
      <p class="text-base mb-6" style="color: #94a3b8;">${finalDesc}</p>
      
      ${project.screenshots && project.screenshots.length ? `
      <div class="mb-6">
        <h4 class="text-lg font-semibold mb-3" style="color: #f8fafc;">Project Screenshots</h4>
        <div class="flex gap-4 overflow-x-auto pb-4 custom-scrollbar snap-x">
          ${project.screenshots.map(src => `
            <div class="flex-shrink-0 w-full sm:w-[400px] aspect-video rounded-lg overflow-hidden border border-[#334155] snap-center hover:border-[#00ff88] transition-colors duration-300">
              <img src="${asset(src)}" class="w-full h-full object-cover" alt="Project Screenshot" loading="lazy">
            </div>
          `).join('')}
        </div>
        <p class="text-xs text-slate-500 mt-2 flex items-center gap-1">
          <i class="fas fa-info-circle"></i> Scroll horizontally to view all screenshots
        </p>
      </div>
      ` : ''}
      
      ${features.length ? `
      <div class="mb-6">
        <h4 class="text-lg font-semibold mb-3" style="color: #f8fafc;">Key Features</h4>
        <ul class="space-y-2">
          ${features.map(feature => `
            <li class="flex items-start gap-2">
              <svg class="w-5 h-5 mt-0.5 flex-shrink-0" style="color: #00ff88;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
              </svg>
              <span style="color: #94a3b8;">${esc(feature)}</span>
            </li>
          `).join('')}
        </ul>
      </div>
      ` : ''}
      
      ${techStack.length ? `
      <div class="mb-6">
        <h4 class="text-lg font-semibold mb-3" style="color: #f8fafc;">Tech Stack</h4>
        <div class="flex flex-wrap gap-2">
          ${techStack.map(tech => `
            <span class="px-3 py-1 rounded-full text-sm font-medium" style="background-color: #0b0f14; color: #94a3b8; border: 1px solid #334155;">
              ${esc(tech)}
            </span>
          `).join('')}
        </div>
      </div>
      
      ` : ''}
      
      <div class="flex gap-3">
        ${project.github ? `
        <a 
          href="${esc(project.github)}" 
          target="_blank"
          rel="noopener noreferrer"
          class="flex-1 px-6 py-3 rounded-lg text-center font-medium transition-colors duration-200 focus:outline-none focus:ring-2"
          style="background-color: #00ff88; color: #0b0f14;">
          <i class="fab fa-github mr-2"></i>View on GitHub
        </a>
        ` : ''}
        ${simulator ? `
          <button 
            onclick="${simulator.open}" 
            class="flex-1 px-6 py-3 rounded-lg text-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 hover:bg-[${simulator.color}] hover:text-[#0b0f14] group"
            style="background-color: transparent; color: ${simulator.color}; border: 1px solid ${simulator.color};">
            <i class="fas ${simulator.icon} mr-2 group-hover:animate-pulse"></i>Live Demo
          </button>
        ` : project.demo ? `
          <a 
            href="${esc(project.demo)}" 
            target="_blank"
            rel="noopener noreferrer"
            class="flex-1 px-6 py-3 rounded-lg text-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 hover:bg-[#00ff88] hover:text-[#0b0f14] group"
            style="background-color: transparent; color: #00ff88; border: 1px solid #00ff88;">
            <i class="fas fa-play mr-2 group-hover:animate-pulse"></i>Live Demo
          </a>
        ` : ''}
      </div>
    </div>

    <!-- Architecture Content -->
    <div id="modal-tab-architecture" class="tab-content hidden animate-fade-in">
       ${archHtml}
    </div>
  `;

  modalContent.innerHTML = html;
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

// Tab Switching Logic
window.switchModalTab = function (tabName) {
  // 1. Update Buttons
  const btns = document.querySelectorAll('.tab-btn');
  btns.forEach(btn => {
    if (btn.getAttribute('onclick').includes(tabName)) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  // 2. Update Content
  const contents = document.querySelectorAll('.tab-content');
  contents.forEach(content => {
    if (content.id === `modal-tab-${tabName}`) {
      content.classList.remove('hidden');
      content.classList.add('block');
    } else {
      content.classList.remove('block');
      content.classList.add('hidden');
    }
  });
};

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

// Close modal on ESC key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeProjectModal();
  }
});

// Close modal on backdrop click
const projectModal = document.getElementById('projectModal');
if (projectModal) {
  projectModal.addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') {
      closeProjectModal();
    }
  });
}

// ===== Language Switcher Logic =====
const translations = {
  en: {
    role: "Data Engineer Enthusiast",
    nav: {
      home: "Home",
      about: "About",
      education: "Education",
      projects: "Projects",
      certificates: "Certificates",
      content: "Content & Media",
      ambassador: "Campus Ambassador Content",
      contact: "Contact",
      experience: "Experience",
      dashboard: "Dashboard Activity",
      hiring: "Technical Summary"
    },
    hero: {
      greeting: "Hello Everyone",
      intro: "I am",
      subtitle: "Informatics Student · Data Engineering & Data Science",
      connect: "Let's connect"
    },
    heading: {
      skills: "Tech and Stack",
      about: "About",
      education: "Education",
      projects: "Projects",
      certificates: "Certificates",
      content: "Content & Personal Branding",
      ambassador: "Campus Ambassador",
      experience: "Experience",
      contact: "Contact Me"
    },
    text: {
      skills: "Tools I use for data, engineering, and ML projects.",
      experience: "My career path and work experiences.",
      about1: "I am an Informatics student specializing in Data Science and Data Engineering. My main interest is building efficient, structured data processing systems that provide measurable insights.",
      about2: "I have worked on various projects involving machine learning, data classification, and web/mobile application development. I am accustomed to working with Python, SQL, and data analysis tools to turn raw data into implementable solutions.",
      about3: "My current focus is deepening my skills in data engineering, model optimization, and building scalable, production-ready systems.",
      projects: "Selected projects in ML, AI, and Data Engineering"
    },
    btn: {
      cv: "CV",
      viewCV: "View CV",
      downloadCv: "Download CV",
      downloadCV: "Download CV",
      viewDashboard: "View Dashboard Traffic",
      details: "Details",
      send: "Send Message"
    },
    contact: {
      introTitle: "Let's Build Something Meaningful",
      introText: "I am enthusiastic about building scalable data solutions and continuously improving my skills in Data Engineering and Machine Learning. If you have a project, job opportunity, or internship offer, feel free to contact me. I'd love to connect and discuss further.",
      gmail: {
        title: "Stay in Touch",
        desc: "Reach out via email for any inquiries or collaborations.",
        btn: "Go to Gmail"
      },
      instagram: {
        title: "Follow My Journey",
        desc: "Stay updated with my latest posts and stories.",
        btn: "Go to Instagram"
      },
      linkedin: {
        title: "Let's Connect",
        desc: "Connect for collaboration or explore my professional experience.",
        btn: "Go to LinkedIn"
      },
      whatsapp: {
        title: "Quick Chat",
        desc: "Chat directly with me on WhatsApp for fast responses.",
        btn: "Chat on WhatsApp"
      },
      github: {
        title: "Explore the Code",
        desc: "Explore the source code for all my projects on GitHub.",
        btn: "Go to GitHub"
      }
    },
    hiring: {
      title: "Technical Summary",
      subtitle: "A concise summary of my qualifications, focus, and value proposition.",
      summaryTitle: "Professional Summary",
      summaryText: "Data Science & Engineering undergraduate with a strong foundation in building scalable data pipelines, ETL processes, and machine learning models. Proficient in Python, SQL, and cloud technologies, with hands-on experience in real-world projects ranging from fraud detection to agricultural AI solutions. Passionate about transforming raw data into actionable insights and optimizing infrastructure for performance and reliability.",
      competenciesTitle: "Core Competencies",
      quickFacts: "Quick Facts",
      ctaTitle: "Ready to hire?",
      ctaText: "Download my CV or schedule a chat.",
      topProjects: "Top Relevant Projects"
    },
    edu: {
      status: {
        now: "Now"
      },
      labels: {
        focus: "Focus Areas",
        coursework: "Relevant Coursework",
        projects: "Key Projects",
        stack: "Technical Stack"
      },
      ubharajaya: {
        name: "Universitas Bhayangkara Jakarta Raya",
        shortName: "Universitas Bhayangkara",
        degree: "S1 Informatika",
        duration: "2023 – Present",
        focus: "Data Engineering fundamentals, ETL pipelines, Database design, & Scalable system architecture.",
        coursework: "Data Structures & Algorithms, Database Systems, Artificial Intelligence, Machine Learning.",
        projects: "Tomato Leaf Classification (MobileNetV2), CRUD App with Auth, & Personal Portfolio.",
        stack: "Python (Pandas, NumPy), SQL (MySQL/PostgreSQL), TensorFlow, Git/GitHub, & Deployment."
      },
      journey: {
        title: "Academic Journey"
      },
      history: {
        sma: "High School (SMA)",
        smp: "Junior High School",
        sd: "Elementary School"
      }
    },
    cert: {
      tabs: {
        overview: "Overview",
        architecture: "Architecture"
      },
      arch: {
        dataFlow: "Data Flow",
        keyDecisions: "Key Decisions",
        tradeOffs: "Trade-offs",
        nextSteps: "Next Improvements"
      },
      badge: {
        active: "Active",
        maintained: "Maintained",
        experimental: "Experimental",
        archived: "Archived"
      },
    },
    pipeline: {
      title: "Data Pipeline Simulation",
      desc: "Experience an end-to-end data engineering pipeline simulation. Watch as data flows from ingestion to serving with real-time logs and metrics.",
      infoPanel: {
        title: "About this demo",
        item1: "Simulates a real-time data ingestion & processing flow.",
        item2: "Demonstrates observability with live logs & metrics.",
        item3: "Includes automated quality checks and error handling.",
        item4: "Try 'Simulate Failure' to see self-healing/retry logic."
      },
      node: {
        ingest: "Ingest",
        transform: "Transform",
        validate: "Validate",
        load: "Load",
        serve: "Serve"
      },
      controls: "Controls",
      simulateFail: "Simulate Failure",
      btn: {
        run: "Run Pipeline",
        retry: "Retry"
      },
      metric: {
        rows: "Rows Processed",
        latency: "Latency",
        rejected: "Rejected Rows",
        quality: "Quality Score"
      },
      logs: {
        start: "Starting pipeline execution...",
        ingest: "Connecting to Kafka source 'events-topic'...",
        ingestSuccess: "Ingested {val} raw events.",
        transform: "Running transformations (dedup, normalize)...",
        transformWarn: "Detected {val} duplicate keys. Dropping...",
        transformSuccess: "Transformation complete. {val} rows ready.",
        validate: "Running quality checks (schema, nulls, types)...",
        validateTest1: "TEST: not_null(user_id) PASS (null_rate=0.0%)",
        validateTest2: "TEST: foreign_key(product_id) PASS",
        validateSuccess: "All quality checks passed. Score: {val}",
        validateFail: "Quality Check Failed: null_rate > 5% on 'transaction_amount'.",
        load: "Loading data to Snowflake warehouse...",
        loadSuccess: "Upserted {val} rows to 'FACT_TRANSACTIONS'.",
        loadFail: "Connection timeout: Warehouse unreachable.",
        serve: "Refreshing Looker dashboard cache...",
        serveSuccess: "Dashboard updated. Latency: {val}ms",
        done: "Pipeline run completed successfully."
      },
      summary: {
        success: "Pipeline Success",
        failed: "Pipeline Failed",
        reason: "Failure at step: {step}",
        stat: "{rows} rows loaded · {latency}ms latency"
      }
    },
    // Placeholders
    ph: {
      name: "Your Name",
      email: "Your Email",
      message: "Your Message"
    },
    // Hiring / Technical Summary Extended
    hiring: {
      title: "Technical Summary",
      subtitle: "A concise summary of my qualifications, focus, and value proposition.",
      summaryTitle: "Professional Summary",
      summaryText: "Data Science & Engineering undergraduate with a strong foundation in building scalable data pipelines, ETL processes, and machine learning models. Proficient in Python, SQL, and cloud technologies, with hands-on experience in real-world projects ranging from fraud detection to agricultural AI solutions. Passionate about transforming raw data into actionable insights and optimizing infrastructure for performance and reliability.",
      competenciesTitle: "Core Competencies",
      quickFacts: "Quick Facts",
      ctaTitle: "Ready to hire?",
      ctaText: "Download my CV or schedule a chat.",
      topProjects: "Top Relevant Projects",
      comp: {
        de: "Data Engineering",
        etl: "ETL Pipeline Development",
        sql: "SQL & Database Management",
        dw: "Data Warehousing Concepts",
        ds: "Data Science & ML",
        ml: "Machine Learning (XGBoost)",
        viz: "Data Visualization & Analytics",
        deploy: "Model Deployment"
      },
      facts: {
        role: "Role",
        roleVal: "Data Engineering Student",
        loc: "Location",
        locVal: "Indonesia (Remote OK)",
        avail: "Availability",
        availVal: "Open for Opportunities"
      },
      btn: {
        github: "GitHub",
        linkedin: "LinkedIn",
        download: "Download CV",
        whatsapp: "WhatsApp"
      }
    },

    target: {
      title: "Target Companies",
      subtitle: "Companies I’m aiming for after graduation (Data Engineer track).",
      role: "Data Engineer",
      google: {
        reason: "Build large-scale data platforms and learn best-in-class engineering practices."
      },
      dana: {
        reason: "Work on high-traffic fintech systems and real-time data pipelines."
      },
      bi: {
        reason: "Contribute to national-scale data initiatives and financial stability analytics."
      }
    }
  }, // Close en
  id: {
    role: "Data Engineer Enthusiast",
    nav: {
      home: "Beranda",
      about: "Tentang",
      education: "Pendidikan",
      projects: "Proyek",
      certificates: "Sertifikat",
      content: "Konten & Media",
      ambassador: "Campus Ambassador Content",
      contact: "Kontak",
      experience: "Pengalaman",
      dashboard: "Dashboard Activity",
      hiring: "Ringkasan Teknis"
    },
    hero: {
      greeting: "Halo Semuanya",
      intro: "Saya",
      subtitle: "Mahasiswa Informatika · Data Engineering & Data Science",
      connect: "Mari terhubung"
    },
    heading: {
      skills: "Teknologi & Stack",
      about: "Tentang",
      education: "Pendidikan",
      projects: "Proyek",
      certificates: "Sertifikat",
      content: "Konten & Personal Branding",
      ambassador: "Campus Ambassador",
      experience: "Pengalaman",
      contact: "Hubungi Saya"
    },
    text: {
      skills: "Alat yang saya gunakan untuk proyek data, engineering, dan ML.",
      experience: "Perjalanan karir dan pengalaman kerja yang telah saya jalani.",
      about1: "Saya merupakan mahasiswa Informatika dengan spesialisasi pada Data Science dan Data Engineering. Minat utama saya adalah membangun sistem pengolahan data yang efisien, terstruktur, dan dapat memberikan insight yang terukur.",
      about2: "Saya telah mengerjakan berbagai proyek yang melibatkan machine learning, klasifikasi data, serta pengembangan aplikasi berbasis web dan mobile. Saya terbiasa bekerja dengan Python, SQL, serta tools analisis data untuk mengubah raw data menjadi solusi yang dapat diimplementasikan.",
      about3: "Fokus saya saat ini adalah memperdalam kemampuan dalam data engineering, optimasi model, serta membangun sistem yang scalable dan production-ready.",
      projects: "Proyek pilihan dalam ML, AI, dan Data Engineering"
    },
    btn: {
      cv: "CV",
      viewCV: "Lihat CV",
      downloadCv: "Unduh CV",
      downloadCV: "Unduh CV",
      viewDashboard: "Lihat Trafik Dasbor",
      details: "Detail",
      send: "Kirim Pesan"
    },
    contact: {
      introTitle: "Mari Membangun Sesuatu yang Bermakna",
      introText: "Saya sangat antusias dalam membangun solusi data yang dapat diskala dan terus meningkatkan keterampilan saya dalam Rekayasa Data dan Pembelajaran Mesin. Jika Anda memiliki proyek, peluang kerja, atau tawaran magang, jangan ragu untuk menghubungi saya. Saya senang dapat terhubung dan berdiskusi lebih lanjut.",
      gmail: {
        title: "Tetap Terhubung",
        desc: "Hubungi via email untuk pertanyaan atau kolaborasi.",
        btn: "Buka Gmail"
      },
      instagram: {
        title: "Ikuti Perjalanan Saya",
        desc: "Dapatkan update terbaru tentang postingan dan cerita saya.",
        btn: "Buka Instagram"
      },
      linkedin: {
        title: "Mari Terhubung",
        desc: "Terhubung untuk kolaborasi atau melihat pengalaman profesional saya.",
        btn: "Buka LinkedIn"
      },
      whatsapp: {
        title: "Obrolan Cepat",
        desc: "Chat langsung dengan saya di WhatsApp untuk respons cepat.",
        btn: "Chat di WhatsApp"
      },
      github: {
        title: "Jelajahi Kode",
        desc: "Jelajahi kode sumber untuk semua proyek saya di GitHub.",
        btn: "Buka GitHub"
      }
    },
    hiring: {
      title: "Ringkasan Teknis",
      subtitle: "Ringkasan kualifikasi, fokus, dan nilai tambah saya secara singkat.",
      summaryTitle: "Ringkasan Profesional",
      summaryText: "Mahasiswa Data Science & Engineering dengan fondasi kuat dalam membangun pipeline data yang scalable, proses ETL, dan model machine learning. Mahir dalam Python, SQL, dan teknologi cloud, dengan pengalaman langsung dalam proyek nyata mulai dari deteksi penipuan hingga solusi AI pertanian. Bersemangat mengubah data mentah menjadi wawasan yang dapat ditindaklanjuti dan mengoptimalkan infrastruktur untuk performa dan keandalan.",
      competenciesTitle: "Kompetensi Inti",
      quickFacts: "Fakta Singkat",
      ctaTitle: "Siap merekrut?",
      ctaText: "Unduh CV saya atau jadwalkan obrolan.",
      topProjects: "Proyek Relevan Teratas",
      comp: {
        de: "Data Engineering",
        etl: "Pengembangan Pipeline ETL",
        sql: "SQL & Manajemen Database",
        dw: "Konsep Data Warehousing",
        ds: "Data Science & ML",
        ml: "Machine Learning (XGBoost)",
        viz: "Visualisasi Data & Analitik",
        deploy: "Deployment Model"
      },
      facts: {
        role: "Peran",
        roleVal: "Mahasiswa Data Engineering",
        loc: "Lokasi",
        locVal: "Indonesia (Remote OK)",
        avail: "Ketersediaan",
        availVal: "Terbuka untuk Peluang"
      },
      btn: {
        github: "GitHub",
        linkedin: "LinkedIn",
        download: "Unduh CV",
        whatsapp: "WhatsApp"
      }
    },
    cert: {
      tabs: {
        overview: "Ringkasan",
        architecture: "Arsitektur"
      },
      arch: {
        dataFlow: "Alur Data",
        keyDecisions: "Keputusan Utama",
        tradeOffs: "Kompromi (Trade-offs)",
        nextSteps: "Pengembangan Selanjutnya"
      },
      badge: {
        active: "Aktif",
        maintained: "Dirawat",
        experimental: "Eksperimental",
        archived: "Diarsipkan"
      },
    }, // Close cert
    pipeline: {
      title: "Simulasi Data Pipeline",
      desc: "Rasakan simulasi data engineering pipeline dari ujung ke ujung. Lihat bagaimana data mengalir dari ingestion hingga serving dengan log dan metrik realtime.",
      infoPanel: {
        title: "Tentang demo ini",
        item1: "Simulasi alur ingestion & pemrosesan data realtime.",
        item2: "Menunjukkan observabilitas dengan log & metrik live.",
        item3: "Termasuk quality checks otomatis dan penanganan error.",
        item4: "Coba 'Simulasi Error' untuk melihat logika retry."
      },
      node: {
        ingest: "Ingest",
        transform: "Transformasi",
        validate: "Validasi",
        load: "Load",
        serve: "Serve"
      },
      controls: "Kontrol",
      simulateFail: "Simulasi Error",
      btn: {
        run: "Jalankan Pipeline",
        retry: "Coba Lagi"
      },
      metric: {
        rows: "Baris Data",
        latency: "Latensi",
        rejected: "Data Ditolak",
        quality: "Skor Kualitas"
      },
      logs: {
        start: "Memulai eksekusi pipeline...",
        ingest: "Menghubungkan ke source Kafka 'events-topic'...",
        ingestSuccess: "Berhasil ingest {val} event mentah.",
        transform: "Menjalankan transformasi (dedup, normalisasi)...",
        transformWarn: "Terdeteksi {val} kunci duplikat. Menghapus...",
        transformSuccess: "Transformasi selesai. {val} data siap.",
        validate: "Menjalankan quality checks (skema, nulls, tipe)...",
        validateTest1: "TEST: not_null(user_id) PASS (null_rate=0.0%)",
        validateTest2: "TEST: foreign_key(product_id) PASS",
        validateSuccess: "Semua cek kualitas lulus. Skor: {val}",
        validateFail: "Quality Check Gagal: null_rate > 5% pada 'transaction_amount'.",
        load: "Memuat data ke warehouse Snowflake...",
        loadSuccess: "Upsert {val} baris ke 'FACT_TRANSACTIONS'.",
        loadFail: "Koneksi timeout: Warehouse tidak dapat dijangkau.",
        serve: "Refresh cache dashboard Looker...",
        serveSuccess: "Dashboard diperbarui. Latensi: {val}ms",
        done: "Pipeline selesai dengan sukses."
      },
      summary: {
        success: "Pipeline Sukses",
        failed: "Pipeline Gagal",
        reason: "Gagal pada tahap: {step}",
        stat: "{rows} baris dimuat · latensi {latency}ms"
      }
    },
    ph: {
      name: "Nama Anda",
      email: "Email Anda",
      message: "Pesan Anda"
    },
    hiring: {
      title: "Ringkasan Teknis",
      subtitle: "Ringkasan kualifikasi, fokus, dan nilai tambah saya secara singkat.",
      summaryTitle: "Ringkasan Profesional",
      summaryText: "Mahasiswa Data Science & Engineering dengan fondasi kuat dalam membangun pipeline data yang scalable, proses ETL, dan model machine learning. Mahir dalam Python, SQL, dan teknologi cloud, dengan pengalaman langsung dalam proyek nyata mulai dari deteksi penipuan hingga solusi AI pertanian. Bersemangat mengubah data mentah menjadi wawasan yang dapat ditindaklanjuti dan mengoptimalkan infrastruktur untuk performa dan keandalan.",
      competenciesTitle: "Kompetensi Inti",
      quickFacts: "Fakta Singkat",
      ctaTitle: "Siap merekrut?",
      ctaText: "Unduh CV saya atau jadwalkan obrolan.",
      topProjects: "Proyek Relevan Teratas",
      comp: {
        de: "Data Engineering",
        etl: "Pengembangan Pipeline ETL",
        sql: "SQL & Manajemen Database",
        dw: "Konsep Data Warehousing",
        ds: "Data Science & ML",
        ml: "Machine Learning (XGBoost)",
        viz: "Visualisasi Data & Analitik",
        deploy: "Deployment Model"
      },
      facts: {
        role: "Peran",
        roleVal: "Mahasiswa Data Engineering",
        loc: "Lokasi",
        locVal: "Indonesia (Remote OK)",
        avail: "Ketersediaan",
        availVal: "Terbuka untuk Peluang"
      },
      btn: {
        github: "GitHub",
        linkedin: "LinkedIn",
        download: "Unduh CV",
        whatsapp: "WhatsApp"
      }
    },
    edu: {
      status: {
        now: "Sekarang"
      },
      labels: {
        focus: "Area Fokus",
        coursework: "Mata Kuliah Relevan",
        projects: "Proyek Utama",
        stack: "Stack Teknis"
      },
      ubharajaya: {
        name: "Universitas Bhayangkara Jakarta Raya",
        shortName: "Universitas Bhayangkara",
        degree: "S1 Informatika",
        duration: "2023 – Sekarang",
        focus: "Dasar-dasar Data Engineering, pipeline ETL, desain Database, & arsitektur sistem yang Scalable.",
        coursework: "Struktur Data & Algoritma, Sistem Database, Kecerdasan Buatan, Machine Learning.",
        projects: "Klasifikasi Daun Tomat (MobileNetV2), Aplikasi CRUD dengan Auth, & Portofolio Pribadi.",
        stack: "Python (Pandas, NumPy), SQL (MySQL/PostgreSQL), TensorFlow, Git/GitHub, & Deployment."
      },
      journey: {
        title: "Perjalanan Akademik"
      },
      history: {
        sma: "Sekolah Menengah Atas (SMA)",
        smp: "Sekolah Menengah Pertama (SMP)",
        sd: "Sekolah Dasar (SD)"
      }
    },

    target: {
      title: "Perusahaan Target",
      subtitle: "Perusahaan yang saya tuju setelah lulus (Jalur Data Engineer).",
      role: "Data Engineer",
      google: {
        reason: "Membangun platform data skala besar dan mempelajari praktik engineering terbaik."
      },
      dana: {
        reason: "Bekerja pada sistem fintech dengan trafik tinggi dan pipeline data real-time."
      },
      bi: {
        reason: "Berkontribusi pada inisiatif data skala nasional dan analitik stabilitas keuangan."
      }
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const langToggle = document.getElementById('langToggle');
  const langMenu = document.getElementById('langMenu');
  const langOptions = document.querySelectorAll('.lang-option');


  if (!langToggle) return;

  // Store original text content for "Default" mode
  const defaultTextMap = new Map();

  // Initialize default map
  document.querySelectorAll('[data-i18n]').forEach(el => {
    defaultTextMap.set(el, el.textContent.trim());
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    defaultTextMap.set(el, el.getAttribute('placeholder'));
  });

  // Load saved language
  // Load saved language
  const savedLang = localStorage.getItem('siteLang') || 'default';
  updateDropdownUI(savedLang);
  applyLanguage(savedLang);

  // Cards arrive after this; the language may have changed by then.
  window.portfolio.ready.then(() => applyPortfolioLanguage(localStorage.getItem('siteLang') || 'default'));

  // Toggle Menu
  langToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    langMenu.classList.toggle('scale-0');
    langMenu.classList.toggle('opacity-0');
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!langToggle.contains(e.target) && !langMenu.contains(e.target)) {
      langMenu.classList.add('scale-0');
      langMenu.classList.add('opacity-0');
    }
  });

  // Handle Selection
  langOptions.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-value');
      localStorage.setItem('siteLang', lang);
      updateDropdownUI(lang);
      applyLanguage(lang);
      applyPortfolioLanguage(lang);

      // Close menu
      langMenu.classList.add('scale-0');
      langMenu.classList.add('opacity-0');
    });
  });

  function updateDropdownUI(lang) {


    // Update active state in dropdown
    langOptions.forEach(btn => {
      const value = btn.getAttribute('data-value');
      const icon = btn.querySelector('.fa-circle');
      const img = btn.querySelector('img');

      if (value === lang) {
        btn.classList.add('text-[#00ff88]', 'bg-[#0b0f14]');
        btn.classList.remove('text-[#94a3b8]');
        if (icon) icon.classList.remove('opacity-0');
        if (img) img.classList.remove('opacity-80');
      } else {
        btn.classList.remove('text-[#00ff88]', 'bg-[#0b0f14]');
        btn.classList.add('text-[#94a3b8]');
        if (icon) icon.classList.add('opacity-0');
        if (img) img.classList.add('opacity-80');
      }
    });
  }

  function applyPortfolioLanguage(lang) {
    const { projects, certificates, text } = window.portfolio;
    const details = translations[lang]?.btn?.details || 'Details';
    const translate = (selector, items) => document.querySelectorAll(selector).forEach((card, i) => {
      card.querySelectorAll('[data-field]').forEach(el => {
        el.textContent = text(items[i], el.dataset.field, lang);
      });
    });
    translate('.project-card', projects);
    translate('.cert-card', certificates);
    document.querySelectorAll('[data-project-details]').forEach(btn => { btn.textContent = details; });
  }

  function applyLanguage(lang) {
    if (lang === 'default') {
      // Restore defaults
      document.querySelectorAll('[data-i18n]').forEach(el => {
        if (defaultTextMap.has(el)) {
          el.textContent = defaultTextMap.get(el);
        }
      });
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        if (defaultTextMap.has(el)) {
          el.setAttribute('placeholder', defaultTextMap.get(el));
        }
      });
      return;
    }

    const t = translations[lang];
    if (!t) return;

    // Update text
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = key.split('.').reduce((obj, k) => obj && obj[k], t);
      if (val) el.textContent = val;
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = key.split('.').reduce((obj, k) => obj && obj[k], t);
      if (val) el.setAttribute('placeholder', val);
    });
  }


});

// ===== Fraud Simulator Logic =====
function openSimulator() {
  const modal = document.getElementById('fraudSimModal');
  const content = document.getElementById('fraudSimContent');
  if (modal && content) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    // Animate in
    setTimeout(() => {
      content.classList.remove('scale-95', 'opacity-0');
      content.classList.add('scale-100', 'opacity-100');
    }, 10);
  }
}

function closeSimulator() {
  const modal = document.getElementById('fraudSimModal');
  const content = document.getElementById('fraudSimContent');
  if (modal && content) {
    content.classList.remove('scale-100', 'opacity-100');
    content.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      resetSimulator(); // Reset state on close
    }, 300);
  }
}

function predictFraud() {
  const amount = parseFloat(document.getElementById('fraudAmount').value);
  const type = document.getElementById('fraudTransType').value;
  const time = document.getElementById('fraudTime').value;

  // UI Elements
  const btn = document.getElementById('btnPredict');
  const defaultView = document.getElementById('fraudResultDefault');
  const loadingView = document.getElementById('fraudLoading');
  const resultView = document.getElementById('fraudResultContent');

  if (isNaN(amount)) {
    alert("Please enter a valid transaction amount");
    return;
  }

  // Loading State
  btn.disabled = true;
  btn.style.opacity = '0.7';
  btn.style.cursor = 'not-allowed';

  defaultView.classList.add('hidden');
  resultView.classList.add('hidden');
  loadingView.classList.remove('hidden');
  loadingView.classList.add('flex');

  // Simulate API Delay
  setTimeout(() => {
    loadingView.classList.add('hidden');
    loadingView.classList.remove('flex');
    resultView.classList.remove('hidden');

    // Logic: Rule-based Simulation
    let isFraud = false;
    let confidence = 0;
    let desc = "";

    // Rule: Amount > 5000 AND Transfer AND Night = Fraud
    if (amount > 5000 && type === 'Transfer' && time === 'Night') {
      isFraud = true;
      // Random confidence between 75-95%
      confidence = Math.floor(Math.random() * (95 - 75 + 1)) + 75;
      desc = "Transaction pattern matches known fraud rules (High Amount + Night Time + Transfer Type).";
    } else {
      isFraud = false;
      // Random confidence between 60-85% (Safe score)
      confidence = Math.floor(Math.random() * (85 - 60 + 1)) + 60;
      desc = "Transaction appears normal based on historical patterns and user behavior.";
    }

    // Update UI
    const badge = document.getElementById('fraudBadge');
    const circle = document.getElementById('confidenceCircle');
    const confVal = document.getElementById('confidenceVal');
    const title = document.getElementById('resultTitle');
    const descEl = document.getElementById('resultDesc');

    if (isFraud) {
      badge.className = "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider mb-6 bg-red-500/20 text-red-500 border border-red-500/30";
      badge.innerHTML = '<i class="fas fa-exclamation-triangle"></i> HIGH RISK DETECTED';

      // Update circle color (red)
      circle.style.stroke = '#ef4444';
      circle.classList.remove('text-green-500');
      circle.classList.add('text-red-500');

      title.textContent = "Potential Fraud Detected";
      title.className = "text-white font-semibold mb-2";
    } else {
      badge.className = "inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold tracking-wider mb-6 bg-green-500/20 text-green-500 border border-green-500/30";
      badge.innerHTML = '<i class="fas fa-shield-alt"></i> TRANSACTION SAFE';

      // Update circle color (green)
      circle.style.stroke = '#00ff88';
      circle.classList.remove('text-red-500');
      circle.classList.add('text-green-500');

      title.textContent = "Transaction Safe";
      title.className = "text-white font-semibold mb-2";
    }

    descEl.textContent = desc;
    confVal.textContent = confidence + "%";

    // Animate Circle
    // Circumference = 2 * PI * 70 ≈ 440
    // Dashoffset = 440 - (440 * percentage / 100)
    // We want to fill the circle proportional to confidence
    const offset = 440 - (440 * confidence / 100);

    // Reset first
    circle.style.strokeDashoffset = 440;

    // Small delay to trigger animation
    setTimeout(() => {
      circle.style.strokeDashoffset = offset;
    }, 50);

    // Reset Button
    btn.disabled = false;
    btn.style.opacity = '1';
    btn.style.cursor = 'pointer';

  }, 1000);
}

function resetSimulator() {
  document.getElementById('fraudAmount').value = '';
  document.getElementById('fraudTransType').value = 'Payment';

  const defaultView = document.getElementById('fraudResultDefault');
  const resultView = document.getElementById('fraudResultContent');
  const loadingView = document.getElementById('fraudLoading');

  if (defaultView) defaultView.classList.remove('hidden');
  if (resultView) resultView.classList.add('hidden');
  if (loadingView) {
    loadingView.classList.add('hidden');
    loadingView.classList.remove('flex');
  }

  // Reset circle animation
  const circle = document.getElementById('confidenceCircle');
  if (circle) circle.style.strokeDashoffset = 440;
}

// ===== Student CRUD Simulator Logic =====
let students = [
  { id: 1, name: "Kevin Chandra Manafe", nim: "202310715315", major: "Teknik Industri" },
  { id: 2, name: "Muhammad Hafiz", nim: "202310715190", major: "Informatika" },
  { id: 3, name: "Hera Abila", nim: "202310717171", major: "Informatika" },
  { id: 4, name: "Budi Santoso", nim: "202310715123", major: "Sistem Informasi" },
  { id: 5, name: "Siti Aminah", nim: "202310715456", major: "Akuntansi" }
];

function openCrudSimulator() {
  const modal = document.getElementById('crudModal');
  const content = document.getElementById('crudContent');
  if (modal && content) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    renderStudents();
    // Animate in
    setTimeout(() => {
      content.classList.remove('scale-95', 'opacity-0');
      content.classList.add('scale-100', 'opacity-100');
    }, 10);
  }
}

function closeCrudSimulator() {
  const modal = document.getElementById('crudModal');
  const content = document.getElementById('crudContent');
  if (modal && content) {
    content.classList.remove('scale-100', 'opacity-100');
    content.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }, 300);
  }
}

// --- Security Utility: HTML Escaping to prevent XSS ---
function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function renderStudents(filterText = "") {
  const list = document.getElementById('studentList');
  const countSpan = document.getElementById('studentCount');
  if (!list) return;

  list.innerHTML = "";

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(filterText.toLowerCase()) ||
    s.nim.includes(filterText)
  );

  countSpan.textContent = `Total Data: ${filtered.length}`;

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="text-center py-10 text-[#94a3b8]">
        <i class="fas fa-search text-3xl mb-3 opacity-50"></i>
        <p>Data mahasiswa tidak ditemukan.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(s => {
    const safeName = escapeHtml(s.name);
    const safeNim = escapeHtml(s.nim);
    const safeMajor = escapeHtml(s.major);
    const initial = safeName.charAt(0).toUpperCase() || '?';
    const safeId = parseInt(s.id, 10);
    const item = document.createElement('div');
    item.className = "bg-[#0b0f14] p-4 rounded-xl border border-[#334155] flex items-center justify-between hover:border-[#38bdf8] transition-colors group";
    item.innerHTML = `
      <div class="flex items-center gap-4">
        <div class="w-10 h-10 rounded-full bg-[#38bdf8]/20 text-[#38bdf8] flex items-center justify-center font-bold text-lg border border-[#38bdf8]/30">
          ${initial}
        </div>
        <div>
          <h4 class="text-white font-medium group-hover:text-[#38bdf8] transition-colors">${safeName}</h4>
          <div class="flex flex-col sm:flex-row sm:gap-4 text-xs text-[#94a3b8] mt-0.5">
            <span class="flex items-center gap-1"><i class="fas fa-id-card"></i> ${safeNim}</span>
            <span class="flex items-center gap-1"><i class="fas fa-graduation-cap"></i> ${safeMajor}</span>
          </div>
        </div>
      </div>
      <div class="relative">
        <button onclick="toggleMenu(${safeId})" class="text-[#94a3b8] hover:text-white p-2 rounded-lg hover:bg-[#334155]/50 transition-colors">
          <i class="fas fa-ellipsis-v"></i>
        </button>
        <div id="menu-${safeId}" class="hidden absolute right-0 top-full mt-2 w-32 bg-[#1e293b] border border-[#334155] rounded-lg shadow-xl z-10 overflow-hidden">
          <button onclick="editStudent(${safeId})" class="w-full text-left px-4 py-2 text-sm text-[#94a3b8] hover:bg-[#334155]/50 hover:text-[#38bdf8] transition-colors border-b border-[#334155]">
            <i class="fas fa-edit mr-2"></i> Edit
          </button>
          <button onclick="deleteStudent(${safeId})" class="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-500/10 transition-colors">
            <i class="fas fa-trash-alt mr-2"></i> Hapus
          </button>
        </div>
      </div>
    `;
    list.appendChild(item);
  });
}

function filterStudents() {
  const query = document.getElementById('crudSearch').value;
  renderStudents(query);
}

function toggleMenu(id) {
  // Close all other menus
  document.querySelectorAll('[id^="menu-"]').forEach(el => {
    if (el.id !== `menu-${id}`) el.classList.add('hidden');
  });
  const menu = document.getElementById(`menu-${id}`);
  menu.classList.toggle('hidden');
}

// Close menus when clicking outside
document.addEventListener('click', function (e) {
  if (!e.target.closest('[id^="menu-"]') && !e.target.closest('button[onclick^="toggleMenu"]')) {
    document.querySelectorAll('[id^="menu-"]').forEach(el => el.classList.add('hidden'));
  }
});

// --- Form Handling ---

function openStudentForm(id = null) {
  const modal = document.getElementById('studentFormModal');
  const content = document.getElementById('studentFormContent');
  const title = document.getElementById('formTitle');
  const form = document.getElementById('studentForm');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  setTimeout(() => {
    content.classList.remove('scale-95', 'opacity-0');
    content.classList.add('scale-100', 'opacity-100');
  }, 10);

  if (id) {
    const student = students.find(s => s.id === id);
    if (student) {
      title.textContent = "Edit Mahasiswa";
      document.getElementById('studentId').value = student.id;
      document.getElementById('studentName').value = student.name;
      document.getElementById('studentNim').value = student.nim;
      document.getElementById('studentMajor').value = student.major;
    }
  } else {
    title.textContent = "Tambah Mahasiswa";
    form.reset();
    document.getElementById('studentId').value = "";
  }
}

function closeStudentForm() {
  const modal = document.getElementById('studentFormModal');
  const content = document.getElementById('studentFormContent');

  content.classList.remove('scale-100', 'opacity-100');
  content.classList.add('scale-95', 'opacity-0');
  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }, 300);
}

function saveStudent(e) {
  e.preventDefault();
  const idStr = document.getElementById('studentId').value;
  const rawName = document.getElementById('studentName').value.trim();
  const rawNim = document.getElementById('studentNim').value.trim();
  const rawMajor = document.getElementById('studentMajor').value.trim();

  // Sanitize user inputs to prevent XSS
  const name = escapeHtml(rawName);
  const nim = escapeHtml(rawNim);
  const major = escapeHtml(rawMajor);

  if (idStr) {
    // Edit
    const id = parseInt(idStr, 10);
    const index = students.findIndex(s => s.id === id);
    if (index !== -1) {
      students[index] = { id, name, nim, major };
    }
  } else {
    // Add
    const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    students.push({ id: newId, name, nim, major });
  }

  closeStudentForm();
  renderStudents(document.getElementById('crudSearch').value);
}

function editStudent(id) {
  openStudentForm(id);
  // hide menu
  document.getElementById(`menu-${id}`).classList.add('hidden');
}

function deleteStudent(id) {
  if (confirm("Apakah Anda yakin ingin menghapus data mahasiswa ini?")) {
    students = students.filter(s => s.id !== id);
    renderStudents(document.getElementById('crudSearch').value);
  }
}

// ===== Live Demo Feature =====
const demoData = [
  { id: 1, name: "Ayam Geprek Komplit", price: "20.000", img: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=150" },
  { id: 2, name: "Es Teh Manis Jumbo", price: "8.000", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=150" },
  { id: 3, name: "Nasi Goreng Spesial", price: "25.000", img: "https://images.unsplash.com/photo-1603133872878-684f5c9322f5?w=150" },
  { id: 4, name: "Dimsum Mentai", price: "18.000", img: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=150" },
  { id: 5, name: "Kopi Susu Gula Aren", price: "15.000", img: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=150" },
  { id: 6, name: "Roti Bakar Coklat", price: "12.000", img: "https://images.unsplash.com/photo-1588619461332-445105e19199?w=150" }
];

let currentDemoRef = [...demoData]; // Local state for demo manipulation

function openUmkmDemo() {
  document.getElementById('demoProjectTitle').textContent = "UMKM Management App Demo";
  renderDemoGrid(demoData);
  renderDemoList(currentDemoRef);
  document.getElementById('liveDemoModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLiveDemo() {
  const modal = document.getElementById('liveDemoModal');
  modal.classList.remove('open');
  document.body.style.overflow = '';
}

// Close on backdrop click
document.getElementById('liveDemoModal')?.addEventListener('click', (e) => {
  if (e.target.classList.contains('live-demo-modal')) closeLiveDemo();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && document.getElementById('liveDemoModal')?.classList.contains('open')) {
    closeLiveDemo();
  }
});

// Render Functions
function renderDemoGrid(items) {
  const container = document.getElementById('demoGridContent');
  if (!container) return;

  container.innerHTML = items.map(item => `
    <div class="app-card">
      <img src="${item.img}" class="app-card-img" alt="${item.name}">
      <div class="app-card-title">${item.name}</div>
      <div class="app-card-price">Rp ${item.price}</div>
    </div>
  `).join('');
}

function renderDemoList(items) {
  const container = document.getElementById('demoListContent');
  if (!container) return;

  if (items.length === 0) {
    container.innerHTML = '<div class="text-center text-gray-400 py-10">Belum ada item</div>';
    return;
  }

  container.innerHTML = items.map(item => `
    <div class="app-list-item">
      <img src="${item.img}" class="app-list-img" alt="${item.name}">
      <div class="app-list-info">
        <div class="font-bold text-sm text-gray-800">${item.name}</div>
        <div class="text-xs text-gray-500">Rp ${item.price}</div>
      </div>
      <div class="app-list-actions">
        <button class="action-btn btn-edit"><i class="fas fa-pen"></i></button>
        <button class="action-btn btn-delete" onclick="deleteDemoItem(${item.id})"><i class="fas fa-trash"></i></button>
      </div>
    </div>
  `).join('');
}

// Logic Interactions
function filterDemoItems(query) {
  const filtered = demoData.filter(item => item.name.toLowerCase().includes(query.toLowerCase()));
  renderDemoGrid(filtered);
}

function addDemoItem() {
  const newItem = {
    id: Date.now(),
    name: "Menu Baru " + (currentDemoRef.length + 1),
    price: "10.000",
    img: "https://via.placeholder.com/150/e2e8f0/94a3b8?text=New"
  };
  currentDemoRef.push(newItem);
  renderDemoList(currentDemoRef);

  // Scroll to bottom
  const container = document.getElementById('demoListContent');
  setTimeout(() => container.scrollTop = container.scrollHeight, 10);
}

function deleteDemoItem(id) {
  if (confirm('Hapus item ini dari demo?')) {
    currentDemoRef = currentDemoRef.filter(item => item.id !== id);
    renderDemoList(currentDemoRef);
  }
}

// Mobile Tab Switching
function switchDemoScreen(index) {
  const phones = [document.getElementById('phoneGrid'), document.getElementById('phoneList')];
  const tabs = document.querySelectorAll('.control-tab');

  phones.forEach((p, i) => {
    if (i === index) p.classList.add('active');
    else p.classList.remove('active');
  });

  tabs.forEach((t, i) => {
    if (i === index) t.classList.add('active');
    else t.classList.remove('active');
  });
}

// ===== Mini Data Pipeline Simulation Logic (Disabled) =====
/*
const pipelineState = {
  isRunning: false,
  nodes: ['ingest', 'transform', 'validate', 'load', 'serve'],
  currentRowCount: 0,
  currentLatency: 0,
  rejectedRows: 0,
  qualityScore: 0,
  timer: null
};
*/

// Global Safety Net
window.addEventListener("error", function (event) {
  console.error("Global pipeline error caught:", event.error);
  // Do not show to UI to keep it clean, just log
});

// ===== Pipeline Button State Machine =====
const btnConfig = {
  idle: {
    textKey: 'run',
    icon: 'fa-play',
    classAdd: ['bg-[#00ff88]', 'text-[#0b0f14]'],
    classRemove: ['bg-[#ef4444]', 'text-white', 'opacity-80', 'cursor-not-allowed'],
    disabled: false
  },
  running: {
    textKey: 'running', // Special handling for ID/EN
    icon: 'fa-spinner fa-spin',
    classAdd: ['bg-[#00ff88]', 'text-[#0b0f14]', 'opacity-80', 'cursor-not-allowed'],
    classRemove: ['bg-[#ef4444]', 'text-white'],
    disabled: true
  },
  success: {
    textKey: 'run',
    icon: 'fa-play',
    classAdd: ['bg-[#00ff88]', 'text-[#0b0f14]'],
    classRemove: ['bg-[#ef4444]', 'text-white', 'opacity-80', 'cursor-not-allowed'],
    disabled: false
  },
  failed: {
    textKey: 'retry',
    icon: 'fa-redo',
    classAdd: ['bg-[#ef4444]', 'text-white'],
    classRemove: ['bg-[#00ff88]', 'text-[#0b0f14]', 'opacity-80', 'cursor-not-allowed'],
    disabled: false
  }
};

function updateRunButton(status) {
  const btn = document.getElementById('btnRunPipeline');
  if (!btn) return;
  // ... rest of the logic can stay as it won't be called without the button
}

async function runPipeline() {
  const btn = document.getElementById('btnRunPipeline');
  if (!btn) return;

  if (typeof pipelineState === 'undefined' || pipelineState.isRunning) return;

  try {
    await internalRunPipeline(btn);
  } catch (err) {
    handleSystemError(err);
    // Force fail state on clean error
    endPipeline(false, localStorage.getItem('siteLang') || 'en', err.step || 'System');
  }
}

async function internalRunPipeline(btn) {
  const simulateFail = document.getElementById('simulateFailure')?.checked || false;
  const lang = localStorage.getItem('siteLang') || 'en';
  const t = (typeof translations !== 'undefined' && translations[lang === 'default' ? 'en' : lang])
    ? translations[lang === 'default' ? 'en' : lang]
    : (typeof translations !== 'undefined' ? translations['en'] : null);

  if (!t) throw new Error("Translations missing");

  // 1. Set State & UI -> RUNNING
  pipelineState.isRunning = true;
  updateRunButton('running');

  // Reset logs & metrics visual only (state reset happens in resetPipeline, but we want to keep current invocation context)
  resetPipeline(true);

  addLog(t.pipeline?.logs?.start || "Starting...", 'info');

  const rawRows = Math.floor(Math.random() * 45000) + 5000;
  const rejected = Math.floor(rawRows * (Math.random() * 0.05));
  const cleanRows = rawRows - rejected;

  pipelineState.rejectedRows = 0;

  // --- Step 1: Ingest ---
  const ingestMsg = t.pipeline?.logs?.ingest;
  const ingestSuccess = safeReplace(t.pipeline?.logs?.ingestSuccess, '{val}', rawRows.toLocaleString());

  if (!await executeStep('ingest', 800, ingestMsg, ingestSuccess)) {
    throw new Error("Pipeline stopped at Ingest"); // Should not happen in this logic normally
  }

  pipelineState.currentRowCount = rawRows;
  updateMetrics(pipelineState.currentRowCount, pipelineState.currentLatency, 0, '-');

  // --- Step 2: Transform ---
  const transformMsg = t.pipeline?.logs?.transform;
  const transformWarn = safeReplace(t.pipeline?.logs?.transformWarn, '{val}', rejected.toLocaleString());
  const transformSuccess = safeReplace(t.pipeline?.logs?.transformSuccess, '{val}', cleanRows.toLocaleString());

  setTimeout(() => addLog(transformWarn, 'warn'), 600);

  if (!await executeStep('transform', 1500, transformMsg, transformSuccess)) {
    throw new Error("Pipeline stopped at Transform");
  }

  pipelineState.currentRowCount = cleanRows;
  pipelineState.rejectedRows = rejected;
  updateMetrics(cleanRows, pipelineState.currentLatency, rejected, '-');

  // --- Step 3: Validate ---
  const validateMsg = t.pipeline?.logs?.validate;

  // DETERMINISTIC FAILURE
  if (simulateFail) {
    setTimeout(() => addLog("TEST: not_null(user_id) FAILED (null_rate=100%)", 'error'), 800);
    const validateFailMsg = t.pipeline?.logs?.validateFail || "Validation Failed";

    // Execute step but force fail
    await executeStep('validate', 1200, validateMsg, null, true, validateFailMsg);

    // Throw Domain Error
    const error = new Error(validateFailMsg);
    error.isDomainError = true;
    error.step = 'Validate';
    throw error;
  }

  // Normal Flow
  setTimeout(() => addLog(t.pipeline?.logs?.validateTest1, 'test'), 400);
  setTimeout(() => addLog(t.pipeline?.logs?.validateTest2, 'test'), 700);

  const qualityScore = Math.floor(Math.random() * (100 - 92 + 1) + 92);
  const validateSuccess = safeReplace(t.pipeline?.logs?.validateSuccess, '{val}', qualityScore + '%');

  if (!await executeStep('validate', 1500, validateMsg, validateSuccess)) {
    const error = new Error("Validation Failed Unknown");
    error.isDomainError = true;
    error.step = 'Validate';
    throw error;
  }

  pipelineState.qualityScore = qualityScore;
  updateMetrics(cleanRows, pipelineState.currentLatency, rejected, qualityScore + '%');

  // --- Step 4: Load ---
  const loadMsg = t.pipeline?.logs?.load;
  const loadSuccess = safeReplace(t.pipeline?.logs?.loadSuccess, '{val}', cleanRows.toLocaleString());

  if (!await executeStep('load', 1500, loadMsg, loadSuccess)) {
    // Could simulate load failure here if desired, but we focus on validate for now
    const error = new Error("Load Failed");
    error.isDomainError = true;
    error.step = 'Load';
    throw error;
  }

  // --- Step 5: Serve ---
  const serveMsg = t.pipeline?.logs?.serve;
  const serveSuccess = safeReplace(t.pipeline?.logs?.serveSuccess, '{val}', pipelineState.currentLatency);

  if (!await executeStep('serve', 800, serveMsg, serveSuccess)) {
    const error = new Error("Serve Failed");
    error.isDomainError = true;
    error.step = 'Serve';
    throw error;
  }

  addLog(t.pipeline?.logs?.done, 'success');
  // SUCCESS END
  endPipeline(true, lang, null);
}

function handleSystemError(err) {
  if (err.isDomainError) {
    // Controlled failure (Simulated)
    // Log is already handled in executeStep(forceFail=true) usually,
    // but if thrown manually, ensure it's logged.
    // In our logic, executeStep handles the UI update for failed node.
    // The endPipeline call in runPipeline's catch block will handle the final UI state.
    console.warn("Domain Error:", err.message, "at step:", err.step);
  } else {
    // Unexpected Bug
    console.error("System Error:", err);
    addLog("ERROR: Check console.", 'error'); // Keep UI clean
  }
}

// Helper for safe string replacement
function safeReplace(str, search, replacement) {
  if (typeof str !== 'string') return "";
  return str.replace(search, replacement);
}

async function executeStep(nodeId, duration, startMsg, successMsg, forceFail = false, failMsg = "") {
  const node = document.getElementById(`node-${nodeId}`);
  if (!node) return true;

  node.classList.add('active');
  if (startMsg) addLog(startMsg, 'info');

  const startTime = Date.now();

  return new Promise(resolve => {
    setTimeout(() => {
      const elapsed = Date.now() - startTime;
      pipelineState.currentLatency += elapsed;
      updateMetrics(pipelineState.currentRowCount, pipelineState.currentLatency, pipelineState.rejectedRows, pipelineState.qualityScore || '-');

      node.classList.remove('active');

      if (forceFail) {
        node.classList.add('failed');
        if (failMsg) addLog(failMsg, 'error');
        resolve(false);
      } else {
        node.classList.add('success');
        if (successMsg) addLog(successMsg, 'success');
        resolve(true);
      }
    }, duration);
  });
}

function endPipeline(success, lang, failedStep) {
  pipelineState.isRunning = false;

  // Update Button UI based on Result
  updateRunButton(success ? 'success' : 'failed');

  // Show Summary
  const t = translations[lang === 'default' ? 'en' : lang] || translations['en'];
  showRunSummary(success, t, lang, failedStep);
}

function showRunSummary(success, t, lang, failedStep) {
  const summary = document.getElementById('pipeline-summary');
  if (!summary) return;

  summary.classList.remove('hidden');

  const reasonText = safeReplace(t?.pipeline?.summary?.reason, '{step}', failedStep || 'Unknown');
  const statText = safeReplace(safeReplace(t?.pipeline?.summary?.stat, '{rows}', pipelineState.currentRowCount.toLocaleString()), '{latency}', pipelineState.currentLatency);

  summary.innerHTML = `
        <div class="flex items-center gap-3 mb-2">
            <div class="w-8 h-8 rounded-full ${success ? 'bg-[#00ff88]/20 text-[#00ff88]' : 'bg-[#ef4444]/20 text-[#ef4444]'} flex items-center justify-center">
                <i class="fas ${success ? 'fa-check' : 'fa-times'}"></i>
            </div>
            <div>
                <h4 class="text-sm font-bold text-white">${success ? t?.pipeline?.summary?.success : t?.pipeline?.summary?.failed}</h4>
                <p class="text-xs text-[#94a3b8]">${success ? statText : reasonText}</p>
            </div>
        </div>
    `;
}

function resetPipeline(internalRequest = false) {
  // If external click, check if running
  if (!internalRequest && pipelineState.isRunning) {
    console.warn("Cannot reset while running");
    return;
  }

  // 1. Reset State
  pipelineState.currentRowCount = 0;
  pipelineState.currentLatency = 0;
  pipelineState.rejectedRows = 0;
  pipelineState.qualityScore = 0;

  // 2. Reset Visuals
  document.querySelectorAll('.pipeline-node').forEach(n => {
    n.classList.remove('active', 'success', 'failed');
    const iconBox = n.querySelector('.w-16');
    if (iconBox) iconBox.style.borderColor = '';
  });

  document.getElementById('pipeline-logs').innerHTML = '<div class="opacity-50 text-center py-8">Waiting to start...</div>';
  updateMetrics(0, 0, 0, '-');

  const summary = document.getElementById('pipeline-summary');
  if (summary) summary.classList.add('hidden');

  // 3. Reset Button (Only if external click or Init)
  if (!internalRequest) {
    updateRunButton('idle');
  }
}

function addLog(msg, type = 'info') {
  if (!msg) return; // Guard empty messages
  const logPanel = document.getElementById('pipeline-logs');
  if (!logPanel) return;

  if (logPanel.children[0]?.classList.contains('text-center')) {
    logPanel.innerHTML = '';
  }

  const now = new Date().toLocaleTimeString('en-US', { hour12: false });
  const div = document.createElement('div');

  // Map types to classes
  let colorClass = 'text-[#94a3b8]'; // Default info
  if (type === 'success') colorClass = 'text-[#00ff88]';
  if (type === 'error') colorClass = 'text-[#ef4444]';
  if (type === 'warn') colorClass = 'text-[#f59e0b]';
  if (type === 'test') colorClass = 'text-[#38bdf8]';

  div.className = `log-entry mb-1 ${colorClass} text-[10px] sm:text-xs font-mono`;
  div.innerHTML = `<span class="opacity-40 mr-2">[${now}]</span><span class="${type === 'test' || type === 'warn' ? 'font-semibold' : ''}">${msg}</span>`;

  logPanel.appendChild(div);
  logPanel.scrollTop = logPanel.scrollHeight;
}

function updateMetrics(rows, latency, rejected = 0, quality = '-') {
  const rowEl = document.getElementById('metric-rows');
  if (rowEl) rowEl.textContent = rows.toLocaleString();

  const latEl = document.getElementById('metric-latency');
  if (latEl) latEl.textContent = latency + 'ms';

  const rejEl = document.getElementById('metric-rejected');
  if (rejEl) rejEl.textContent = rejected.toLocaleString();

  const qualEl = document.getElementById('metric-quality');
  if (qualEl) qualEl.textContent = quality;
}

// ===== Initialization =====
document.addEventListener('DOMContentLoaded', () => {
  // Pipeline Simulation Controls
  const btnRun = document.getElementById('btnRunPipeline');
  if (btnRun) {
    // Avoid duplicates if any
    btnRun.onclick = null;
    btnRun.addEventListener('click', (e) => {
      e.preventDefault();
      runPipeline();
    });
  }

  // 2. Attach Reset Listener
  const btnReset = document.getElementById('btnResetPipeline');
  if (btnReset) {
    btnReset.onclick = null;
    btnReset.addEventListener('click', (e) => {
      e.preventDefault();
      resetPipeline(); // external call
    });
  }

  // 3. Force Initial State (Idle)
  resetPipeline(false);
});

// Expose to Global Window
window.runPipeline = runPipeline;
window.resetPipeline = resetPipeline;
window.pipelineState = pipelineState;

// ===== Campus Ambassador Data & Interactive Filtering =====
const ambassadorData = {
  myskill: [
    { src: 'images/hafiz.jpg', alt: 'MySkill Ambassador Content 1' },
    { src: 'images/thehafz.jpeg', alt: 'MySkill Ambassador Content 2' },
    { src: 'images/fiz.jpg', alt: 'MySkill Ambassador Content 3' },
    { src: 'images/hafiz21.jpeg', alt: 'MySkill Ambassador Content 4' },
    { src: 'images/AIinsight.JPG', alt: 'MySkill Ambassador Content 5' },
    { src: 'images/data engineer study planner.PNG', alt: 'MySkill Ambassador Content 6' },
    { src: 'images/sertifikat1.jpeg', alt: 'MySkill Ambassador Content 7' },
    { src: 'images/sertifikat2.JPG', alt: 'MySkill Ambassador Content 8' }
  ],
  popsurvey: [
    { src: 'images/srimahi.PNG', alt: 'PopSurvey Ambassador Content 1' },
    { src: 'images/UMKM1.png', alt: 'PopSurvey Ambassador Content 2' },
    { src: 'images/catatan kuliah.PNG', alt: 'PopSurvey Ambassador Content 3' },
    { src: 'images/dashboardtraffic.JPG', alt: 'PopSurvey Ambassador Content 4' },
    { src: 'images/hafiz.jpg', alt: 'PopSurvey Ambassador Content 5' },
    { src: 'images/wanhanger.jpg', alt: 'PopSurvey Ambassador Content 6' },
    { src: 'images/gerd clasification.PNG', alt: 'PopSurvey Ambassador Content 7' },
    { src: 'images/hafiz21.jpeg', alt: 'PopSurvey Ambassador Content 8' }
  ],
  shopeepay: [
    { src: 'images/thehafz.jpeg', alt: 'ShopeePay Ambassador Content 1' },
    { src: 'images/DANA.jpg', alt: 'ShopeePay Ambassador Content 2' },
    { src: 'images/BI.jpg', alt: 'ShopeePay Ambassador Content 3' },
    { src: 'images/fiz.jpg', alt: 'ShopeePay Ambassador Content 4' },
    { src: 'images/hafiz.jpg', alt: 'ShopeePay Ambassador Content 5' },
    { src: 'images/aplikasidaun2.png', alt: 'ShopeePay Ambassador Content 6' },
    { src: 'images/wanhanger.jpg', alt: 'ShopeePay Ambassador Content 7' },
    { src: 'images/hafiz21.jpeg', alt: 'ShopeePay Ambassador Content 8' }
  ]
};

function selectAmbassadorBrand(brandKey) {
  // 1. Update brand buttons active state & indicator badges
  document.querySelectorAll('.ambassador-brand-btn').forEach(btn => {
    btn.classList.remove('active');
    const badge = btn.querySelector('.brand-indicator');
    if (badge) badge.classList.add('hidden');
  });

  const activeBtn = document.getElementById('btn-brand-' + brandKey);
  if (activeBtn) {
    activeBtn.classList.add('active');
    const activeBadge = activeBtn.querySelector('.brand-indicator');
    if (activeBadge) activeBadge.classList.remove('hidden');
  }

  // 2. Smoothly update 8 grid images
  const gridContainer = document.getElementById('ambassador-content-grid');
  if (!gridContainer || !ambassadorData[brandKey]) return;

  gridContainer.style.opacity = '0';
  gridContainer.style.transform = 'translateY(6px)';

  setTimeout(() => {
    const items = ambassadorData[brandKey];
    items.forEach((item, index) => {
      const img = document.getElementById('ambassador-img-' + index);
      if (img) {
        img.src = item.src;
        img.alt = item.alt;
      }
    });
    gridContainer.style.opacity = '1';
    gridContainer.style.transform = 'translateY(0)';
  }, 160);
}

window.selectAmbassadorBrand = selectAmbassadorBrand;
window.ambassadorData = ambassadorData;

// Pasang di website portofolio Anda:
fetch('https://dashboard-portofolio-ten.vercel.app/api/log-visitor', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ path: '/portfolio', referrer: document.referrer || 'Direct' })
}).catch(() => { });