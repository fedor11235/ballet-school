// Мобильное меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => nav.classList.toggle('is-open'));
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') nav.classList.remove('is-open');
});

// Появление секций при скролле (отключаем при prefers-reduced-motion)
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.section, .hero__inner, .footer__grid').forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

// Отправка заявки
const form = document.getElementById('lead-form');
const status = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(form));
  if (!data.name.trim() || !data.phone.trim()) {
    status.textContent = 'Пожалуйста, заполните имя и телефон.';
    status.className = 'form-status err';
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  status.textContent = 'Отправляем заявку…';
  status.className = 'form-status';

  try {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok || !json.ok) throw new Error(json.error || 'Ошибка отправки');

    status.textContent = 'Спасибо! Мы свяжемся с вами в течение часа.';
    status.className = 'form-status ok';
    form.reset();
  } catch (err) {
    status.textContent = 'Не удалось отправить заявку. Позвоните нам: +7 (495) 000-00-00.';
    status.className = 'form-status err';
  } finally {
    button.disabled = false;
  }
});
