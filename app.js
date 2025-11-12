(function(){
  const btn = document.getElementById('hambtn');
  const nav = document.querySelector('.top-nav');
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    // simple show/hide for small screens
    if (!expanded){
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.position = 'absolute';
      nav.style.right = '1rem';
      nav.style.top = '64px';
      nav.style.background = 'var(--card)';
      nav.style.padding = '0.75rem';
      nav.style.borderRadius = '10px';
      nav.style.boxShadow = 'var(--shadow)';
    } else {
      nav.removeAttribute("style")
    }
  });
})();

(function () {
  const header = document.getElementById('siteHeader');
  const rootStyle = document.documentElement.style;
  function updateAsideTop() {
    if (!header) return;
    const extraGap = 16;
    const headerHeight = Math.ceil(header.getBoundingClientRect().height);
    rootStyle.setProperty('--aside-top', `${headerHeight + extraGap}px`);
  }
  window.addEventListener('load', updateAsideTop);
  window.addEventListener('resize', () => {
    clearTimeout(window.__asideTopResizeTimer);
    window.__asideTopResizeTimer = setTimeout(updateAsideTop, 80);
  });
  if (window.MutationObserver && header) {
    const mo = new MutationObserver(updateAsideTop);
    mo.observe(header, { childList: true, subtree: true, attributes: true });
  }
})();
