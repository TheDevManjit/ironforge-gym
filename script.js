// ===== PRELOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 800);
});

// ===== CUSTOM CURSOR =====
const cursorDot = document.getElementById('cursorDot');
const cursorRing = document.getElementById('cursorRing');

document.addEventListener('mousemove', (e) => {
  cursorDot.style.left = e.clientX - 4 + 'px';
  cursorDot.style.top = e.clientY - 4 + 'px';
  cursorRing.style.left = e.clientX - 20 + 'px';
  cursorRing.style.top = e.clientY - 20 + 'px';
});

document.querySelectorAll('a, button, .program-card, .feature-card, .trainer-card, .pricing-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursorDot.style.transform = 'scale(2.5)';
    cursorRing.style.transform = 'translate(-16px, -16px) scale(1.6)';
    cursorRing.style.borderColor = 'rgba(255,77,0,0.5)';
  });
  el.addEventListener('mouseleave', () => {
    cursorDot.style.transform = 'scale(1)';
    cursorRing.style.transform = 'translate(-16px, -16px) scale(1)';
    cursorRing.style.borderColor = 'var(--accent)';
  });
});

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
  lastScroll = scrollY;
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  hamburger.classList.toggle('active');
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
  });
});

// ===== HERO PARTICLES =====
const particlesContainer = document.getElementById('particles');

function createParticles() {
  for (let i = 0; i < 40; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 6 + 's';
    particle.style.animationDuration = (4 + Math.random() * 4) + 's';
    particle.style.width = (2 + Math.random() * 4) + 'px';
    particle.style.height = particle.style.width;
    particlesContainer.appendChild(particle);
  }
}
createParticles();

// ===== COUNTER ANIMATION =====
function animateCounter(elementId, target, suffix = '+') {
  const element = document.getElementById(elementId);
  if (!element) return;
  let current = 0;
  const increment = target / 60;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current) + suffix;
  }, 25);
}

// Start counters when hero section is visible
let countersStarted = false;
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !countersStarted) {
      countersStarted = true;
      setTimeout(() => {
        animateCounter('counterMembers', 5000);
        animateCounter('counterTrainers', 35);
        animateCounter('counterYears', 12);
      }, 1200);
    }
  });
}, { threshold: 0.3 });
heroObserver.observe(document.getElementById('hero'));

// ===== SCROLL REVEAL =====
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger siblings
      const siblings = entry.target.parentElement.querySelectorAll('.reveal');
      let delay = 0;
      siblings.forEach((sibling, i) => {
        if (sibling === entry.target) delay = i * 100;
      });
      setTimeout(() => {
        entry.target.classList.add('active');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== PARALLAX ON HERO =====
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroImg = document.querySelector('.hero-bg img');
  if (heroImg && scrolled < window.innerHeight) {
    heroImg.style.transform = `scale(1.1) translateY(${scrolled * 0.3}px)`;
  }
});

// ===== TILT EFFECT ON CARDS =====
document.querySelectorAll('.feature-card, .trainer-card, .pricing-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== MAGNETIC BUTTONS =====
document.querySelectorAll('.btn-primary, .btn-outline, .nav-cta').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ===== NAVBAR ACTIVE LINK HIGHLIGHT =====
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 150;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < top + height) {
        link.style.color = '#ff4d00';
      } else {
        link.style.color = '';
      }
    }
  });
});

// ===== TESTIMONIAL AUTO-SCROLL =====
const testimonialsWrapper = document.querySelector('.testimonials-wrapper');
if (testimonialsWrapper) {
  let scrollAmount = 0;
  let scrollDirection = 1;

  setInterval(() => {
    if (!testimonialsWrapper.matches(':hover')) {
      scrollAmount += scrollDirection;
      const maxScroll = testimonialsWrapper.scrollWidth - testimonialsWrapper.clientWidth;
      if (scrollAmount >= maxScroll) scrollDirection = -1;
      if (scrollAmount <= 0) scrollDirection = 1;
      testimonialsWrapper.scrollLeft = scrollAmount;
    }
  }, 30);
}

// ===== GLOWING BORDER ON FEATURED PRICING =====
const featuredCard = document.querySelector('.pricing-card.featured');
if (featuredCard) {
  featuredCard.addEventListener('mousemove', (e) => {
    const rect = featuredCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    featuredCard.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,77,0,0.12) 0%, rgba(255,255,255,0.04) 50%)`;
  });
}

console.log('🔥 IRONFORGE GYM — Forge Your Legacy');

// ===== BMI CALCULATOR =====
const bmiCalculate = document.getElementById('bmiCalculate');
if (bmiCalculate) {
  bmiCalculate.addEventListener('click', () => {
    const weight = parseFloat(document.getElementById('bmiWeight').value);
    const height = parseFloat(document.getElementById('bmiHeight').value);
    
    if (!weight || !height || weight <= 0 || height <= 0) {
      document.getElementById('bmiCategory').textContent = 'Please enter valid values';
      return;
    }
    
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    const bmiRounded = bmi.toFixed(1);
    
    document.getElementById('bmiValue').textContent = bmiRounded;
    
    let category = '';
    let gaugeWidth = 0;
    
    if (bmi < 18.5) {
      category = '💙 Underweight — Consider a muscle-building program!';
      gaugeWidth = (bmi / 40) * 100;
    } else if (bmi < 25) {
      category = '💚 Normal — Great shape! Keep it up!';
      gaugeWidth = (bmi / 40) * 100;
    } else if (bmi < 30) {
      category = '💛 Overweight — Our HIIT programs can help!';
      gaugeWidth = (bmi / 40) * 100;
    } else {
      category = '❤️ Obese — Start your transformation today!';
      gaugeWidth = Math.min((bmi / 40) * 100, 100);
    }
    
    document.getElementById('bmiCategory').textContent = category;
    document.getElementById('bmiGaugeFill').style.width = gaugeWidth + '%';
  });
}

// ===== BACK TO TOP =====
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });
  
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== SCHEDULE TABLE HOVER =====
document.querySelectorAll('.schedule-table td:not(.time-cell)').forEach(cell => {
  cell.addEventListener('mouseenter', () => {
    cell.style.background = 'rgba(255,77,0,0.08)';
    cell.style.color = '#fff';
  });
  cell.addEventListener('mouseleave', () => {
    cell.style.background = '';
    cell.style.color = '';
  });
});
