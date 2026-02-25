(function () {
  const body = document.body;
  const lock = (v) => body.style.overflow = v ? 'hidden' : '';

  document.querySelectorAll('.lang-toggle').forEach(btn => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('open'));
  });

  document.addEventListener('click', (e) => {
    document.querySelectorAll('.lang').forEach(node => {
      if (!node.contains(e.target)) node.classList.remove('open');
    });
  });

  const drawer = document.querySelector('.drawer');
  const backdrop = document.querySelector('.drawer-backdrop');
  const burger = document.querySelector('.burger');
  const closeDrawer = document.querySelector('.close-drawer');
  let lastFocus = null;

  const focusable = () => drawer ? [...drawer.querySelectorAll('a, button, input')] : [];
  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('open'); backdrop.classList.add('open'); lock(true);
    focusable()[0]?.focus();
  }
  function shutDrawer() {
    if (!drawer) return;
    drawer.classList.remove('open'); backdrop.classList.remove('open'); lock(false);
    lastFocus?.focus();
  }

  burger?.addEventListener('click', openDrawer);
  closeDrawer?.addEventListener('click', shutDrawer);
  backdrop?.addEventListener('click', shutDrawer);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      shutDrawer();
      closeModal();
      document.querySelectorAll('.lang').forEach(node => node.classList.remove('open'));
    }
    if (e.key === 'Tab' && drawer?.classList.contains('open')) {
      const nodes = focusable(); if (!nodes.length) return;
      const first = nodes[0], last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  document.querySelectorAll('.faq-item').forEach(item => {
    const btn = item.querySelector('.faq-q');
    btn.addEventListener('click', () => {
      document.querySelectorAll('.faq-item').forEach(other => { if (other !== item) other.classList.remove('open'); });
      item.classList.toggle('open');
    });
  });

  const amountBtns = document.querySelectorAll('.seg-btn');
  const monthsInput = document.getElementById('monthsRange');
  const monthPill = document.getElementById('monthPill');
  const lowOut = document.getElementById('lowVal');
  const baseOut = document.getElementById('baseVal');
  const highOut = document.getElementById('highVal');
  const locale = document.documentElement.lang || 'en-US';
  let amount = 10000;

  function formatCurrency(v) {
    return new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);
  }
  function calc(rate, months) { return amount * Math.pow(1 + rate, months); }
  function updateCalc() {
    if (!monthsInput) return;
    const m = Number(monthsInput.value);
    monthPill.textContent = `${m} ${monthPill.dataset.unit || 'months'}`;
    lowOut.textContent = formatCurrency(calc(0.08, m));
    baseOut.textContent = formatCurrency(calc(0.115, m));
    highOut.textContent = formatCurrency(calc(0.15, m));
  }
  amountBtns.forEach(btn => btn.addEventListener('click', () => {
    amountBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    amount = Number(btn.dataset.amount);
    updateCalc();
  }));
  monthsInput?.addEventListener('input', updateCalc);
  updateCalc();

  const modal = document.getElementById('privacyModal');
  const modalLinks = document.querySelectorAll('[data-open-privacy]');
  const closeBtns = document.querySelectorAll('[data-close-privacy]');
  let modalFocus = null;

  function openModal() {
    if (!modal) return;
    modalFocus = document.activeElement;
    modal.classList.add('open');
    lock(true);
    modal.querySelector('button, a')?.focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    if (!drawer?.classList.contains('open')) lock(false);
    modalFocus?.focus();
  }

  modalLinks.forEach(l => l.addEventListener('click', (e) => { e.preventDefault(); openModal(); }));
  closeBtns.forEach(b => b.addEventListener('click', closeModal));
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('on'); });
  }, { threshold: .18 });
  document.querySelectorAll('.reveal').forEach(node => io.observe(node));
})();
