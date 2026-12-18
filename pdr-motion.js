(() => {
  const section = document.getElementById('calc');
  const price = document.getElementById('calc-price');
  const form = document.getElementById('pdr-estimator');
  if (!section || !price || !form) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      if (!reduced.matches) section.classList.add('calc-in');
      observer.disconnect();
    }, {rootMargin:'0px 0px -15% 0px'});
    observer.observe(section);
  }
  let last = price.textContent, animation;
  form.addEventListener('change', () => {
    const next = price.textContent;
    const complete = form.querySelectorAll('input:checked').length === 5;
    if (complete && next !== last && !reduced.matches && price.animate) {
      animation?.cancel();
      animation = price.animate([{transform:'translateY(5px)',opacity:.58},{transform:'translateY(0)',opacity:1}],
        {duration:280,easing:'cubic-bezier(.2,.7,.2,1)'});
    }
    last = next;
  });
  form.addEventListener('reset', () => {
    animation?.cancel();
    requestAnimationFrame(() => {last = price.textContent;});
  });
})();
