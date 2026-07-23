// ================= NAV: scroll spy + smooth scroll =================
const navPills = document.querySelectorAll('.nav-pill');
const navLinks = document.querySelector('.nav-links');
const burger = document.getElementById('burger');

navPills.forEach(pill => {
  pill.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = pill.dataset.target;
    document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    navLinks.classList.remove('open');
  });
});

burger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

const sections = [...navPills].map(p => document.getElementById(p.dataset.target)).filter(Boolean);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navPills.forEach(p => p.classList.remove('active'));
      const active = [...navPills].find(p => p.dataset.target === entry.target.id);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => observer.observe(s));

// ================= CV: print to PDF =================
document.getElementById('btnPrint').addEventListener('click', () => {
  window.print();
});

// ================= Confetti burst on "Lihat Proyek" click =================
const colors = ['#ff3d81', '#2fb8ff', '#ffd23f', '#3ee08c', '#9b6bff'];

function burstConfetti(x, y) {
  for (let i = 0; i < 18; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.left = x + 'px';
    piece.style.top = y + 'px';
    document.body.appendChild(piece);

    const angle = Math.random() * Math.PI * 2;
    const distance = 60 + Math.random() * 90;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance;
    const rotate = Math.random() * 360;

    piece.animate([
      { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
      { transform: `translate(${dx}px, ${dy}px) rotate(${rotate}deg)`, opacity: 0 }
    ], {
      duration: 700 + Math.random() * 400,
      easing: 'cubic-bezier(.2,.7,.3,1)'
    }).onfinish = () => piece.remove();
  }
}

document.getElementById('btnProjects').addEventListener('click', (e) => {
  burstConfetti(e.clientX, e.clientY);
});
