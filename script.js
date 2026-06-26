const revealElements = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

revealElements.forEach((el) => observer.observe(el));

const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;

    galleryItems.forEach((item) => {
      const shouldShow = filter === 'all' || item.dataset.category === filter;
      item.classList.toggle('hide', !shouldShow);
      if (shouldShow) {
        item.animate([
          { transform: 'scale(.92)', opacity: 0 },
          { transform: 'scale(1)', opacity: 1 }
        ], { duration: 420, easing: 'ease-out' });
      }
    });
  });
});

const testimonials = document.querySelectorAll('.testimonial');
let testimonialIndex = 0;
setInterval(() => {
  testimonials[testimonialIndex].classList.remove('active');
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  testimonials[testimonialIndex].classList.add('active');
}, 3600);

const tiltCards = document.querySelectorAll('.tilt-card');
tiltCards.forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 10;
    const rotateX = ((0.5 - (y / rect.height)) * 10);
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

const sprinkleColors = ['#ff67b3', '#ff2e93', '#ffc75f', '#ded7ff', '#ffffff', '#ff9dcc'];
const sprinkleRain = document.getElementById('sprinkleRain');

function createSprinkle() {
  const sprinkle = document.createElement('span');
  sprinkle.className = 'sprinkle';
  sprinkle.style.left = `${Math.random() * 100}vw`;
  sprinkle.style.background = sprinkleColors[Math.floor(Math.random() * sprinkleColors.length)];
  sprinkle.style.animationDuration = `${4 + Math.random() * 5}s`;
  sprinkle.style.transform = `rotate(${Math.random() * 180}deg)`;
  sprinkleRain.appendChild(sprinkle);
  setTimeout(() => sprinkle.remove(), 9500);
}

setInterval(createSprinkle, 180);

let sparkleThrottle = false;
document.addEventListener('mousemove', (event) => {
  if (sparkleThrottle) return;
  sparkleThrottle = true;
  setTimeout(() => sparkleThrottle = false, 45);

  const sparkle = document.createElement('span');
  sparkle.className = 'sparkle';
  sparkle.style.left = `${event.clientX}px`;
  sparkle.style.top = `${event.clientY}px`;
  sparkle.style.setProperty('--x', `${(Math.random() - 0.5) * 80}px`);
  sparkle.style.setProperty('--y', `${(Math.random() - 0.5) * 80}px`);
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 800);
});

function launchConfetti() {
  for (let i = 0; i < 90; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = sprinkleColors[Math.floor(Math.random() * sprinkleColors.length)];
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.animationDuration = `${1.2 + Math.random() * 1.2}s`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 2600);
  }
}

const cakeForm = document.getElementById('cakeForm');
const toast = document.getElementById('toast');

cakeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  launchConfetti();
  toast.classList.add('show');
  cakeForm.reset();
  setTimeout(() => toast.classList.remove('show'), 4200);
});

const orderButtons = document.querySelectorAll('a[href="#order"], .btn.primary');
orderButtons.forEach((button) => {
  button.addEventListener('click', () => {
    setTimeout(launchConfetti, 420);
  });
});

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.documentElement.style.setProperty('--scroll-y', y);
  const heroCake = document.querySelector('.hero-cake');
  if (heroCake) {
    heroCake.style.translate = `0 ${Math.min(y * 0.035, 28)}px`;
  }
});
