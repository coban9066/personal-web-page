const revealElements = document.querySelectorAll('.section, .card, .project, .hero__panel');
const progress = document.querySelector('.progress');
const cursorGlow = document.querySelector('.cursor-glow');
const tiltCards = document.querySelectorAll('.tilt');
const parallaxOrbs = document.querySelectorAll('.bg__orb');
const typeLines = document.querySelectorAll('.type-line');

revealElements.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.18 }
);

revealElements.forEach((el) => observer.observe(el));

const updateProgress = () => {
  if (!progress) return;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const value = total > 0 ? (window.scrollY / total) * 100 : 0;
  progress.style.width = `${value}%`;
};

const handleTilt = (event, card) => {
  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const rotateX = ((y / rect.height) - 0.5) * -4;
  const rotateY = ((x / rect.width) - 0.5) * 4;
  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  const shineX = (x / rect.width) * 100;
  const shineY = (y / rect.height) * 100;
  card.style.setProperty('--x', `${shineX}%`);
  card.style.setProperty('--y', `${shineY}%`);
};

tiltCards.forEach((card) => {
  let tiltFrame = null;
  const onMove = (event) => {
    if (tiltFrame) return;
    tiltFrame = requestAnimationFrame(() => {
      handleTilt(event, card);
      tiltFrame = null;
    });
  };
  card.addEventListener('mousemove', onMove);
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

let scrollTicking = false;
const onScroll = () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    updateProgress();
    parallaxOrbs.forEach((orb, index) => {
      const offset = window.scrollY * (0.04 + index * 0.02);
      orb.style.transform = `translateY(${offset}px)`;
    });
    scrollTicking = false;
  });
};

const onMouseMove = (event) => {
  if (!cursorGlow) return;
  cursorGlow.style.opacity = '1';
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
};

window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll, { passive: true });
window.addEventListener('mousemove', onMouseMove);

updateProgress();

const typeLine = (el, delay) => {
  const text = el.dataset.text || '';
  let index = 0;
  const tick = () => {
    el.textContent = text.slice(0, index);
    if (index < text.length) {
      index += 1;
      setTimeout(tick, 40);
    } else {
      el.classList.add('is-done');
    }
  };
  setTimeout(tick, delay);
};

typeLines.forEach((line, i) => {
  typeLine(line, 600 + i * 700);
});
