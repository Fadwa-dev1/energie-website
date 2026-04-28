const btn = document.getElementById('menu-btn');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });
}

let slides = document.querySelectorAll('.slide');
let dots = document.querySelectorAll('.dot');
let index = 0;

function showSlide(i) {
  if (!slides.length || !dots.length) return;

  slides.forEach((s) => s.classList.remove('active'));
  dots.forEach((d) => d.classList.remove('active'));

  slides[i].classList.add('active');
  dots[i].classList.add('active');

  index = i;
}

function nextSlide() {
  if (!slides.length) return;
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  if (!slides.length) return;
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

window.nextSlide = nextSlide;
window.prevSlide = prevSlide;
window.showSlide = showSlide;

function formatStatValue(value, decimals) {
  if (decimals > 0) {
    return value.toFixed(decimals).replace('.', ',');
  }
  return Math.round(value).toString();
}

function animateStats() {
  const stats = document.querySelectorAll('.stat-value');
  stats.forEach((stat) => {
    if (stat.dataset.animated === 'true') return;

    const target = parseFloat(stat.dataset.target);
    if (Number.isNaN(target)) return;

    const decimals = parseInt(stat.dataset.decimals || '0', 10);
    const suffix = stat.dataset.suffix || '';
    const duration = 1400;
    const startTime = performance.now();

    function update(currentTime) {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const value = target * progress;
      stat.textContent = formatStatValue(value, decimals) + suffix;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        stat.dataset.animated = 'true';
      }
    }

    requestAnimationFrame(update);
  });
}

function observeScrollAnimations() {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      if (entry.target.closest('.stats-grid')) {
        animateStats();
      }
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    observer.observe(el);
  });
}

observeScrollAnimations();
showSlide(0);
setInterval(nextSlide, 5000);
