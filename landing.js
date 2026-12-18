const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');

function toggleMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
  nav.classList.toggle('is-open', open);
}

if (menu && nav) {
  document.body.classList.add('js');
  menu.hidden = false;
  menu.addEventListener('click', () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => { if (event.target.closest('a')) toggleMenu(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      toggleMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target) && !menu.contains(event.target)) toggleMenu(false);
  });
}

const gallery = document.getElementById('gallery-dialog');
const photos = Array.from(document.querySelectorAll('.gallery-link'));
if (gallery && photos.length && typeof gallery.showModal === 'function') {
  const full = document.getElementById('gallery-image');
  const caption = document.getElementById('gallery-caption');
  const count = document.getElementById('gallery-count');
  let active = 0;
  let opener = null;
  function showPhoto(n) {
    active = (n + photos.length) % photos.length;
    const link = photos[active];
    full.src = link.href;
    full.alt = link.querySelector('img').alt;
    caption.textContent = full.alt;
    count.textContent = `${active + 1} из ${photos.length}`;
  }
  photos.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    opener = link;
    showPhoto(index);
    gallery.showModal();
  }));
  document.getElementById('gallery-close').addEventListener('click', () => gallery.close());
  document.getElementById('gallery-prev').addEventListener('click', () => showPhoto(active - 1));
  document.getElementById('gallery-next').addEventListener('click', () => showPhoto(active + 1));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(active + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  gallery.addEventListener('close', () => opener?.focus());
}

document.querySelectorAll('.review-slider').forEach(slider => {
  const track=slider.querySelector('.review-grid');
  function move(direction){const card=track.querySelector('.review');if(card)track.scrollBy({left:direction*(card.getBoundingClientRect().width+16),behavior:'smooth'});}
  slider.querySelector('.review-prev').addEventListener('click',()=>move(-1));
  slider.querySelector('.review-next').addEventListener('click',()=>move(1));
});

const callback = document.getElementById('callback-demo');
if (callback) {
  const read = id => document.getElementById('callback-' + id).value.trim();
  const status = document.getElementById('callback-status');
  callback.addEventListener('submit', event => {
    event.preventDefault();
    const optional = [['Имя', 'name'], ['Автомобиль', 'car'], ['Комментарий', 'comment']]
      .filter(([, id]) => read(id)).map(([label, id]) => label + ': ' + read(id));
    status.textContent = ['Демо: заявка не отправлена.', '', 'Здравствуйте! Хочу заказать звонок.',
      'Телефон: ' + read('phone'), 'Интересует: ' + read('service'), ...optional].join('\n');
    status.hidden = false;
  });
}
