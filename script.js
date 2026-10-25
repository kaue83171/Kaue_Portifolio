// ===== PORTFOLIO KAUE - SCRIPT =====

// ===== DATA =====
const projects = [
  {
    id: 'barbearia-bom-jesus',
    name: 'Barbearia Bom Jesus',
    description: 'Site institucional para barbearia com agendamento online, galeria de cortes, equipe de barbeiros e sistema de fidelidade. Design moderno e responsivo.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Firebase'],
    icon: 'web',
    link: 'https://github.com/kaue83171/Projeto_barbearia_bom_jesus',
    demo: 'https://barbearia-bom-jesus.vercel.app',
    featured: true
  },
  {
    id: 'caverna-escalada',
    name: 'Caverna Escalada',
    description: 'Site para academia de escalada com sistema de planos, aulas, instrutores, galeria de vias e blog. Foco em conversão e experiência mobile.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
    icon: 'web',
    link: 'https://github.com/kaue83171/caverna-escalada',
    demo: 'https://cavernaescalada.vercel.app/',
    featured: true
  },
  {
    id: 'fisio-luz',
    name: 'Fisio Luz',
    description: 'Site para clínica de fisioterapia com agendamento de consultas, equipe especializada, tratamentos, depoimentos e integração WhatsApp.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React', 'EmailJS'],
    icon: 'web',
    link: 'https://github.com/kaue83171/fisio-luz',
    demo: 'https://fisio-luz.vercel.app',
    featured: true
  },
  {
    id: 'marcao-pet-shop',
    name: 'Marcão Pet Shop',
    description: 'Sistema de gestão completo para pet shop: agendamento banho/tosa, cadastro pets/clientes, controle de estoque, vendas e relatórios gerenciais.',
    tech: ['Python', 'Django', 'SQLite', 'Bootstrap', 'Chart.js'],
    icon: 'tool',
    link: 'https://marcao-pet-shop.vercel.app/',
    demo: 'https://marcao-pet-shop.vercel.app/',
    featured: false
  },
  {
    id: 'truco-online',
    name: 'Truco Online',
    description: 'Versão web do clássico jogo de Truco Paulista. Partidas em tempo real, sistema de convites, chat e ranking de jogadores.',
    tech: ['JavaScript', 'Node.js', 'Socket.io', 'Express'],
    icon: 'game',
    link: 'https://github.com/kaue83171/Truco-Online',
    demo: null,
    featured: false
  },
  {
    id: 'aulas-web',
    name: 'Aulas de Desenvolvimento Web',
    description: 'Coleção de exercícios e projetos práticos das aulas de Laboratório de Desenvolvimento Web. Fundamentos de HTML, CSS, JavaScript e frameworks modernos.',
    tech: ['HTML', 'CSS', 'JavaScript', 'React'],
    icon: 'web',
    link: 'https://github.com/kaue83171/Aulas-de-Desenvolvimento-Web',
    demo: null,
    featured: false
  }
];

const skills = [
  { category: 'Frontend', icon: 'layout', items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'] },
  { category: 'Backend', icon: 'server', items: ['Node.js', 'Express', 'Python', 'Django', 'REST APIs', 'WebSockets', 'Socket.io'] },
  { category: 'Banco de Dados', icon: 'database', items: ['PostgreSQL', 'MongoDB', 'SQLite', 'Firebase', 'Supabase', 'Prisma ORM'] },
  { category: 'Ferramentas & DevOps', icon: 'tool', items: ['Git', 'GitHub', 'Vercel', 'Docker', 'CI/CD', 'ESLint', 'Prettier', 'VS Code'] },
  { category: 'Testing & Quality', icon: 'checkCircle', items: ['Jest', 'React Testing Library', 'Cypress', 'TypeScript Strict Mode'] },
  { category: 'Outros', icon: 'zap', items: ['Figma', 'Responsive Design', 'Acessibilidade (WCAG)', 'Performance Web', 'SEO Técnico'] }
];

// ===== ICONS =====
const icons = {
  layout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect></svg>`,
  server: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>`,
  database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path></svg>`,
  tool: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`,
  checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
  zap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
  game: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>`,
  web: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>`,
  python: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>`
};

// ===== HIDE LOADER IMMEDIATELY =====
(function() {
  const loader = document.getElementById('pageLoader');
  if (loader) loader.classList.add('hidden');
})();

// ===== STATE =====
let currentTheme = localStorage.getItem('theme') || 'dark';
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
if (!localStorage.getItem('theme')) {
  currentTheme = prefersDark ? 'dark' : 'light';
}
document.documentElement.setAttribute('data-theme', currentTheme);

// ===== DOM ELEMENTS =====
const themeToggle = document.getElementById('themeToggle');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const projectsGrid = document.getElementById('projectsGrid');
const skillsGrid = document.getElementById('skillsGrid');
const heroVisual = document.querySelector('.hero-visual');
const scrollProgress = document.getElementById('scrollProgress');
const pageLoader = document.getElementById('pageLoader');

// Initialize theme icons after DOM elements are cached
updateThemeIcons();

// ===== THEME TOGGLE =====
themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  localStorage.setItem('theme', currentTheme);
  updateThemeIcons();
  createParticles();
});

function updateThemeIcons() {
  const sun = themeToggle.querySelector('.icon-sun');
  const moon = themeToggle.querySelector('.icon-moon');
  if (currentTheme === 'light') {
    sun.style.display = 'block';
    moon.style.display = 'none';
  } else {
    sun.style.display = 'none';
    moon.style.display = 'block';
  }
}

// ===== MOBILE MENU =====
mobileMenuBtn.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  mobileMenuBtn.setAttribute('aria-expanded', isOpen);
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// ===== ACTIVE NAV ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
const navItems = navLinks.querySelectorAll('a');
const observerOptions = { rootMargin: '-50% 0px -50% 0px', threshold: 0 };
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => {
        item.classList.toggle('active', item.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, observerOptions);
sections.forEach(section => sectionObserver.observe(section));

// ===== SCROLL PROGRESS =====
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollTop / docHeight;
  scrollProgress.style.transform = `scaleX(${progress})`;
}, { passive: true });

// ===== REVEAL ON SCROLL =====
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), index * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
revealElements.forEach(el => revealObserver.observe(el));

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.stat-value[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 2000;
    const start = performance.now();
    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      // Exibe os valores sem separador de milhar (ex.: 2025, não 2.025).
      el.textContent = Math.floor(target * eased).toString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const heroStats = document.querySelector('.hero-stats');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
if (heroStats) statsObserver.observe(heroStats);

// ===== RENDER PROJECTS =====
projects.forEach((project, index) => {
  const card = document.createElement('article');
  card.className = 'project-card reveal';
  card.style.transitionDelay = `${index * 80}ms`;
  card.innerHTML = `
    <div class="project-header">
      <div class="project-icon ${project.icon}">${icons[project.icon]}</div>
      <div class="project-links">
        <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="Ver código no GitHub">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
        </a>
        ${project.demo ? `<a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="project-link" aria-label="Ver demo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
        </a>` : ''}
      </div>
    </div>
    <h3 class="project-title">${project.name}</h3>
    <p class="project-desc">${project.description}</p>
    <div class="project-tech">
      ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
    </div>
    <div class="project-meta">
      <span>${project.featured ? '⭐ Destaque' : ''}</span>
    </div>
  `;
  projectsGrid.appendChild(card);
  revealObserver.observe(card);
});

// ===== RENDER SKILLS =====
skills.forEach((skill, index) => {
  const card = document.createElement('div');
  card.className = 'skill-category reveal';
  card.style.transitionDelay = `${index * 60}ms`;
  card.innerHTML = `
    <div class="skill-category-header">
      <div class="skill-category-icon">${icons[skill.icon]}</div>
      <h3>${skill.category}</h3>
    </div>
    <div class="skill-list">
      ${skill.items.map(item => `<span class="skill-item">${item}</span>`).join('')}
    </div>
  `;
  skillsGrid.appendChild(card);
  revealObserver.observe(card);
});

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  container.innerHTML = '';
  const count = window.innerWidth < 768 ? 15 : 30;
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 20}s`;
    particle.style.animationDuration = `${15 + Math.random() * 15}s`;
    particle.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
    container.appendChild(particle);
  }
}
createParticles();
window.addEventListener('resize', createParticles);

// ===== PARALLAX ON MOUSE MOVE =====
document.addEventListener('mousemove', (e) => {
  if (!heroVisual) return;
  const { innerWidth, innerHeight } = window;
  const x = (e.clientX / innerWidth - 0.5) * 20;
  const y = (e.clientY / innerHeight - 0.5) * 20;
  heroVisual.style.transform = `perspective(1000px) rotateY(${-5 + x * 0.3}deg) rotateX(${5 - y * 0.3}deg)`;
});

document.addEventListener('mouseleave', () => {
  if (heroVisual) {
    heroVisual.style.transform = 'perspective(1000px) rotateY(-5deg) rotateX(5deg)';
  }
});

// ===== SMOOTH SCROLL FOR ANCHORS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== CONSOLE EASTER EGG =====
console.log('%c👋 Olá, desenvolvedor!', 'font-size: 24px; font-weight: 600; color: #7170ff;');
console.log('%cPortfólio de Kauê da Rosa da Silva', 'font-size: 14px; color: #d0d6e0;');
console.log('%cGitHub: https://github.com/kaue83171', 'font-size: 12px; color: #8a8f98;');
console.log('%c---', 'color: #23252a;');
console.log('%cDica: Tente alternar o tema! ☀️🌙', 'font-size: 12px; color: #7170ff;');
