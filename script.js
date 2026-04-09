// Initialize Lucide Icons
lucide.createIcons();

// GSAP Scroll Animations
gsap.registerPlugin(ScrollTrigger);

// Animate Feature Cards on Scroll
gsap.from(".feature-card", {
  scrollTrigger: {
    trigger: ".features-grid",
    start: "top 80%",
  },
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: "power2.out"
});

// Stat Counters
const counters = document.querySelectorAll('.counter');
const speed = 200;

const startCounters = () => {
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText.replace('+', '').replace('k', '000');
      
      const inc = target / speed;

      if (count < target) {
        const nextVal = Math.ceil(count + inc);
        counter.innerText = nextVal >= 1000 ? (nextVal / 1000).toFixed(0) + 'k+' : nextVal + '+';
        setTimeout(updateCount, 1);
      } else {
        counter.innerText = target >= 1000 ? (target / 1000).toFixed(0) + 'k+' : target + '+';
      }
    };
    updateCount();
  });
};

// Trigger counters when in view
ScrollTrigger.create({
  trigger: ".stats",
  start: "top 80%",
  onEnter: startCounters
});

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    if (this.getAttribute('href') === '#') return;
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Navbar change on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 50) {
    nav.style.top = '0';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.borderRadius = '0';
    nav.style.border = 'none';
    nav.style.borderBottom = '1px solid var(--glass-border)';
  } else {
    nav.style.top = '20px';
    nav.style.left = '10%';
    nav.style.right = '10%';
    nav.style.borderRadius = '20px';
    nav.style.border = '1px solid var(--glass-border)';
  }
});
