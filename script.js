// small UI helpers for nav & contact form
document.addEventListener('DOMContentLoaded', function () {
  // set year
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;

  // mobile nav toggle
  const navToggle = document.getElementById('nav-toggle');
  const navUl = document.querySelector('#nav ul');

  navToggle.addEventListener('click', () => {
    navUl.classList.toggle('show');
  });

  // close nav when clicking a link (mobile)
  document.querySelectorAll('#nav a').forEach(a => {
    a.addEventListener('click', () => navUl.classList.remove('show'));
  });

  // contact form (local demo)
  const form = document.getElementById('contact-form');
  const msg = document.getElementById('form-msg');
  const clearBtn = document.getElementById('clear');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = data.get('name').trim();
    const email = data.get('email').trim();
    const message = data.get('message').trim();

    // basic validation
    if (!name || !email || !message) {
      msg.style.color = 'crimson';
      msg.textContent = 'Please fill all fields.';
      return;
    }

    // emulate sending -> show success
    msg.style.color = 'green';
    msg.textContent = 'Thanks! Message sent (demo). I will reply soon.';
    form.reset();
  });

  clearBtn.addEventListener('click', () => {
    form.reset();
    msg.textContent = '';
  });
});
