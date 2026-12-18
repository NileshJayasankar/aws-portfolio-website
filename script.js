const menu = document.getElementById('menu');
const menuBtn = document.getElementById('menuBtn');

// Mobile menu: open, close on link click or Escape
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => { if (e.target.tagName === 'A') setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Highlight the current section and show the back-to-top button
const sections = document.querySelectorAll('main section');
function onScroll() {
  let current = 'home';
  sections.forEach(s => { if (s.getBoundingClientRect().top < window.innerHeight / 3) current = s.id; });
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) current = 'contact';
  menu.querySelectorAll('a').forEach(a => a.classList.toggle('active', a.hash === '#' + current));
  document.getElementById('top').classList.toggle('show', window.scrollY > 500);
}
window.addEventListener('scroll', onScroll);
onScroll();

// Scroll reveal
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); observer.unobserve(en.target); } });
  });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// Contact form: validate, then open the visitor's email app
const form = document.getElementById('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  const status = document.getElementById('status');
  const fields = [...form.querySelectorAll('input, textarea')];
  fields.forEach(f => f.setAttribute('aria-invalid', !f.value.trim() || !f.checkValidity()));
  const bad = fields.find(f => f.getAttribute('aria-invalid') === 'true');
  if (bad) {
    status.textContent = bad.type === 'email' ? 'Enter a valid email address.' : 'Fill in the ' + bad.id + ' field.';
    bad.focus();
    return;
  }
  const v = id => document.getElementById(id).value.trim();
  const body = `${v('message')}\n\nFrom: ${v('name')} (${v('email')})`;
  window.location.href = `mailto:itsmenilesh39@gmail.com?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(body)}`;
  status.textContent = 'Press send in your email app to deliver the message.';
});

document.getElementById('year').textContent = new Date().getFullYear();
