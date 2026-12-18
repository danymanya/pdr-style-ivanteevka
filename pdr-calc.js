(() => {
  'use strict';
  const form = document.getElementById('pdr-estimator');
  if (!form) return;
  const price = document.getElementById('calc-price');
  const caption = document.getElementById('calc-caption');
  const count = document.getElementById('calc-count');
  const progress = document.getElementById('calc-progress');
  const whatsapp = document.getElementById('calc-wa');
  const baseUrl = whatsapp.href;
  // Public PDR Style calculator, checked 18 Dec 2026. Amounts in roubles.
  const ranges = {s: [5000, 8000], m: [8000, 16000], l: [15000, 28000]};
  const factors = {
    qty: {'1': 1, '2': 1.7, '3': 2.4, '4': 3.2},
    type: {clean: 1, ribs: 1.3, deep: 1.5},
    zone: {flat: 1, edge: 1.35, hard: 1.4},
    metal: {steel: 1, alu: 1.3, double: 1.4, unknown: 1}
  };
  const names = [['qty','Вмятин'],['size','Размер'],['type','Форма'],['zone','Место'],['metal','Материал']];
  const fmt = new Intl.NumberFormat('ru-RU');
  const round = x => Math.round(x / 500) * 500;
  const render = () => {
    const checked = names.map(([key]) => form.querySelector('input[name="' + key + '"]:checked'));
    const n = checked.filter(Boolean).length;
    count.textContent = n + ' / 5';
    progress.style.width = n * 20 + '%';
    if (n !== names.length) {
      price.textContent = 'От 5 000 ₽';
      caption.textContent = n ? 'Осталось ответить: ' + (5 - n) + ' из 5.' : 'Выберите параметры, чтобы увидеть диапазон.';
      whatsapp.href = baseUrl;
      return;
    }
    const [qty, size, type, zone, metal] = checked.map(input => input.value);
    const k = factors.qty[qty] * factors.type[type] * factors.zone[zone] * factors.metal[metal];
    const rawHigh = round(ranges[size][1] * k);
    const high = Math.min(65000, rawHigh);
    const low = Math.min(high, Math.max(5000, round(ranges[size][0] * k)));
    const amount = fmt.format(low) + '–' + fmt.format(high) + ' ₽';
    price.textContent = low === high ? 'Около ' + fmt.format(high) + ' ₽' : amount;
    caption.textContent = [rawHigh > 65000 ? 'Сложный случай: итог может отличаться.' : '',
      qty === '4' ? 'Если вмятин много, уточните цену за весь объём.' : '',
      metal === 'unknown' ? 'Предварительно рассчитано для стали.' : '',
      'Точная цена после диагностики.'].filter(Boolean).join(' ');
    const rows = checked.map((input,i) => names[i][1] + ': ' + (input.value === 'unknown'
      ? 'не знаю (расчёт для стали)' : input.nextElementSibling.textContent));
    const draft = ['Здравствуйте! Хочу оценить ремонт вмятин.', ...rows,
      'Ориентир калькулятора: ' + price.textContent + '.', 'Могу приложить фото повреждения.'].join('\n');
    whatsapp.href = baseUrl + '?text=' + encodeURIComponent(draft);
  };
  form.addEventListener('change', render);
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', () => requestAnimationFrame(render));
  window.addEventListener('pageshow', render);
  render();
})();
