const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const nav = document.getElementById('nav');
const backTop = document.getElementById('backTop');
const cursor = document.querySelector('.cursor-glow');

// Mobile menu
menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  menuBtn.textContent = navLinks.classList.contains('open') ? 'Close' : 'Menu';
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', event => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    navLinks.classList.remove('open');
    menuBtn.textContent = 'Menu';
  });
});

// Nav + back-to-top on scroll
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 30);
  backTop.classList.toggle('show', window.scrollY > 700);
});

// Cursor glow movement
window.addEventListener('pointermove', event => {
  cursor.style.left = event.clientX + 'px';
  cursor.style.top = event.clientY + 'px';
});

// Reveal animation
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

// Animated counters
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const element = entry.target;
    const target = Number(element.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 70));

    const updateCounter = () => {
      current += step;
      if (current >= target) {
        element.textContent = target;
        return;
      }
      element.textContent = current;
      requestAnimationFrame(updateCounter);
    };

    updateCounter();
    counterObserver.unobserve(element);
  });
}, { threshold: 0.7 });

document.querySelectorAll('[data-count]').forEach(counter => counterObserver.observe(counter));

// Magnetic button hover
const magneticButtons = document.querySelectorAll('.magnetic');
magneticButtons.forEach(button => {
  button.addEventListener('mousemove', event => {
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    button.style.transform = `translate(${x * 0.08}px, ${y * 0.12}px) translateY(-4px)`;
  });

  button.addEventListener('mouseleave', () => {
    button.style.transform = '';
  });
});

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  question.addEventListener('click', () => {
    item.classList.toggle('open');
  });
});
