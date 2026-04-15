// AMS Forms Website — shared nav + footer
(function() {
  const path = window.location.pathname;

  const NAV = `
  <nav>
    <div class="nav-brand">
      <div class="nav-brand-top">AMS Forms</div>
      <div class="nav-brand-name">AI Forms & Surveys <span>Publisher</span></div>
    </div>
    <div class="nav-links">
      <a href="/how-it-works.html" ${path.includes('how-it-works') ? 'class="active"' : ''}>How it works</a>
      <a href="/features.html" ${path.includes('features') ? 'class="active"' : ''}>Features</a>
      <a href="/pricing.html" ${path.includes('pricing') ? 'class="active"' : ''}>Pricing</a>
      <a href="/faq.html" ${path.includes('faq') ? 'class="active"' : ''}>FAQ</a>
      <a href="/blog/" ${path.includes('blog') ? 'class="active"' : ''}>Blog</a>
      <a href="/pricing.html#free-trial" class="nav-cta">Start free</a>
    </div>
  </nav>`;

  const FOOTER = `
  <footer>
    <div class="footer-brand">AMS <span>AI Forms & Surveys Publisher</span></div>
    <div>
      by SalesPower &nbsp;·&nbsp;
      <a href="/privacy.html">Privacy</a> &nbsp;·&nbsp;
      <a href="/terms.html">Terms</a> &nbsp;·&nbsp;
      <a href="mailto:hello@amsforms.com">Contact</a>
    </div>
    <div>© 2026 SalesPower. All rights reserved.</div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', NAV);
  document.body.insertAdjacentHTML('beforeend', FOOTER);

  // Mark active nav link for home
  if (path === '/' || path.endsWith('index.html')) {
    document.querySelector('.nav-brand').style.cursor = 'pointer';
  }
})();
