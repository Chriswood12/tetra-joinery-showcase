import QRCode from 'qrcode';

/**
 * Genererer en skarp vektor-QR-kode på forsiden og åbner den i stor visning
 * ved klik, så publikum kan scanne den med telefonen under præsentationen.
 */
export async function initQrCode(cardEl, url) {
  if (!cardEl || !url) return;

  const svgSlot = cardEl.querySelector('#hero-qr-svg');
  const urlLabelEl = cardEl.querySelector('#hero-qr-url');

  const displayUrl = url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(url);

  if (urlLabelEl) {
    urlLabelEl.textContent = displayUrl;
  }

  let svgMarkup = '';
  try {
    svgMarkup = await QRCode.toString(url, {
      type: 'svg',
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#1F1C18',
        light: '#FFFFFF',
      },
    });
  } catch {
    cardEl.hidden = true;
    return;
  }

  if (svgSlot) {
    svgSlot.innerHTML = svgMarkup;
  }

  const modal = document.createElement('div');
  modal.id = 'qr-modal';
  modal.className = 'qr-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-hidden', 'true');
  modal.setAttribute('aria-label', 'QR-kode til telefon');

  modal.innerHTML = `
    <div class="lightbox-bar">
      <div class="lightbox-meta">
        <span class="lightbox-caption">Kig med på telefonen</span>
      </div>
      <button type="button" id="qr-modal-close" class="lightbox-close" aria-label="Luk">
        Luk · Esc
      </button>
    </div>

    <div class="qr-modal-stage">
      <div class="qr-modal-card">
        <div id="qr-modal-svg" class="qr-modal-svg">${svgMarkup}</div>
        <p id="qr-modal-url" class="qr-modal-url"></p>
        ${
          isLocal
            ? '<p class="qr-modal-note">Bruger automatisk sidens rigtige webadresse, når den åbnes online.</p>'
            : ''
        }
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeBtn = modal.querySelector('#qr-modal-close');
  const stageEl = modal.querySelector('.qr-modal-stage');
  const modalUrlEl = modal.querySelector('#qr-modal-url');
  if (modalUrlEl) {
    modalUrlEl.textContent = displayUrl;
  }

  let lastTrigger = null;

  function open() {
    lastTrigger = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function close() {
    if (!modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  cardEl.addEventListener('click', open);
  closeBtn.addEventListener('click', close);

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target === stageEl) {
      close();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      close();
    }
  });
}
