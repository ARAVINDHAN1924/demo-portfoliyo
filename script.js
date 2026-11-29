// Scroll progress indicator
const progress = document.getElementById('progress');

function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;

  progress.style.width =
    (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
}

window.addEventListener('scroll', updateProgress, {
  passive: true
});

updateProgress();


// Reveal sections as they enter the viewport
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

document.querySelectorAll('.reveal').forEach(element => {
  revealObserver.observe(element);
});


// Mobile navigation
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');

  toggle.setAttribute('aria-expanded', open);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});


// Custom cursor on desktop
const dot = document.querySelector('.cursor-dot');

window.addEventListener('mousemove', event => {
  dot.style.left = event.clientX + 'px';
  dot.style.top = event.clientY + 'px';
});