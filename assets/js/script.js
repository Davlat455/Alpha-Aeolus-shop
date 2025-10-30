  const cursor = document.querySelector('.cursor');
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('button, .toggle-btn span').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Monthly/Yearly toggle
    const monthly = document.getElementById('monthly');
    const yearly = document.getElementById('yearly');
    const prices = document.querySelectorAll('.price');

    monthly.addEventListener('click', () => {
      monthly.classList.add('active');
      yearly.classList.remove('active');
      prices.forEach(p => p.textContent = p.dataset.monthly);
    });

    yearly.addEventListener('click', () => {
      yearly.classList.add('active');
      monthly.classList.remove('active');
      prices.forEach(p => p.textContent = p.dataset.yearly);
    });

    // Simple tilt effect
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;

const rotateY = (centerX - x) / 20;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'rotateX(0) rotateY(0) scale(1)';
      });
    });