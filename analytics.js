(() => {
  if (typeof window.gtag !== 'function') return;
  if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') return;

  const track = (eventName, params) => {
    window.gtag('event', eventName, {
      page_path: location.pathname,
      ...params,
    });
  };

  const paperHosts = [
    'arxiv.org',
    'doi.org',
    'dx.doi.org',
    'mathscinet.ams.org',
    'zbmath.org',
    'openreview.net',
    'semanticscholar.org',
    'scholar.google.com',
  ];

  // Track PDF / CV downloads, paper links, and contact links
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;

    const rawHref = link.getAttribute('href') || '';
    const text = (link.textContent || '').trim().slice(0, 120);

    if (rawHref.startsWith('mailto:')) {
      track('contact_click', { contact_type: 'email', link_text: text });
      return;
    }

    let url;
    try {
      url = new URL(link.href, location.origin);
    } catch {
      return;
    }

    const lowerPath = url.pathname.toLowerCase();
    const lowerText = text.toLowerCase();

    if (lowerPath.endsWith('.pdf')) {
      const fileName = url.pathname.split('/').pop() || 'file.pdf';
      const isCv =
        lowerPath.includes('cv') ||
        lowerPath.includes('resume') ||
        lowerText.includes('cv') ||
        lowerText.includes('resume');
      track(isCv ? 'cv_download' : 'pdf_download', {
        file_name: fileName,
        link_text: text,
        link_url: url.href,
      });
      return;
    }

    const isPaper =
      link.dataset.track === 'paper' ||
      paperHosts.some((host) => url.hostname === host || url.hostname.endsWith('.' + host));

    if (isPaper) {
      track('paper_click', {
        paper_title: link.dataset.title || text,
        link_domain: url.hostname,
        link_url: url.href,
      });
      return;
    }

    if (url.origin !== location.origin) {
      track('outbound_click', {
        link_domain: url.hostname,
        link_text: text,
        link_url: url.href,
      });
    }
  });

  // Track expanding abstracts, proofs, and custom collapsible blocks
  document.addEventListener(
    'toggle',
    (e) => {
      const details = e.target;
      if (!(details instanceof HTMLDetailsElement) || !details.open) return;
      if (
        details.classList.contains('mobile-menu') ||
        details.classList.contains('mobile-nav') ||
        details.classList.contains('book-nav__chapter')
      ) {
        return;
      }

      const summary = details.querySelector('summary');
      const label = (summary ? summary.textContent : details.dataset.title || 'details').trim().slice(0, 120);
      const isAbstract =
        details.dataset.track === 'abstract' ||
        details.classList.contains('abstract') ||
        label.toLowerCase().includes('abstract') ||
        label.includes('초록');

      track(isAbstract ? 'abstract_toggle' : 'details_expand', {
        item_label: label,
      });
    },
    true
  );
})();
