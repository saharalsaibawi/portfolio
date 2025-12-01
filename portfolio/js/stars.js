// This file contains JavaScript code to create and manage randomly distributed stars as a background behind the HomeBar.

document.addEventListener('DOMContentLoaded', () => {
  // كل الحاويات التي نريد نجومًا بداخلها
  const containers = document.querySelectorAll('.HomeBar, .card-decor');
  if (!containers.length) return;

  containers.forEach(container => {
    // اختر عدد نجوم مختلف لكل حاوية
    const STAR_COUNT = container.classList.contains('HomeBar') ? 30 : 10;

    // تأكد أن الحاوية موضوعة بشكل يسمح بوضع نجوم مطلق
    if (getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }

    for (let i = 0; i < STAR_COUNT; i++) {
      const star = document.createElement('span');
      star.className = 'star';
      const size = (Math.random() * 6) + 2; // from 2px to ~8px
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.opacity = `${Math.random() * 0.6 + 0.3}`;
      star.style.animationDuration = `${Math.random() * 1.5 + 0.8}s`;
      star.style.transform = 'translate(-50%, -50%)';
      star.style.pointerEvents = 'none';
      container.appendChild(star);
    }
  });
});