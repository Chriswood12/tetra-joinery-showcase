import './styles/tokens.css';
import './styles/main.css';
import { PROJECT } from './data/project.js';
import { MEDIA } from './data/media.js';
import { createLightbox } from './components/lightbox.js';
import { initQrCode } from './components/qrCode.js';

const app = document.querySelector('#app');

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildGalleryItems() {
  const mediaSrcs = new Set(MEDIA.map((m) => m.src));
  const finishedItems = PROJECT.finished.images
    .filter((img) => Boolean(img.src) && !mediaSrcs.has(img.src))
    .map((img, i) => ({
      id: `faerdig-${i + 1}`,
      type: 'image',
      src: img.src,
      alt: img.alt || 'Det færdige sofabord',
      caption: img.caption || 'Det færdige bord',
    }));

  return [...finishedItems, ...MEDIA];
}

const ALL_GALLERY_ITEMS = buildGalleryItems();
const MEDIA_BY_ID = new Map(MEDIA.map((item) => [item.id, item]));

function findGalleryIndexBySrc(src) {
  return ALL_GALLERY_ITEMS.findIndex((item) => item.src === src);
}

function renderChapterMediaItem(media, title) {
  if (media.type === 'video') {
    return `
      <button
        type="button"
        class="media-trigger chapter-frame chapter-frame--video"
        data-open-src="${escapeHtml(media.src)}"
        aria-label="Afspil video: ${escapeHtml(media.caption || title)}"
      >
        <video src="${escapeHtml(media.src)}#t=0.1" muted playsinline preload="metadata"></video>
        <span class="video-play-badge" aria-hidden="true">&#9654;</span>
        <span class="video-tag">Video</span>
      </button>
    `;
  }

  return `
    <button
      type="button"
      class="media-trigger chapter-frame"
      data-open-src="${escapeHtml(media.src)}"
      aria-label="Åbn billede: ${escapeHtml(media.caption || title)}"
    >
      <img src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt)}" loading="lazy" />
    </button>
  `;
}

function renderPriceSection() {
  const { prices } = PROJECT;
  const cols = prices.columns;

  return `
    <section id="pris" class="section section--bordered">
      <div class="container">
        <div class="section-head reveal">
          <span class="section-label">05</span>
          <h2 class="section-heading">${escapeHtml(prices.heading)}</h2>
          <p class="section-intro">${escapeHtml(prices.intro)}</p>
        </div>

        <div class="price-summary reveal">
          ${prices.groups
            .map(
              (group) => `
            <div class="price-summary-card">
              <span class="price-summary-label">${escapeHtml(group.title)}</span>
              <span class="price-summary-value">${escapeHtml(group.subtotal)}</span>
            </div>
          `
            )
            .join('')}
          <div class="price-summary-card price-summary-card--total">
            <span class="price-summary-label">I alt</span>
            <span class="price-summary-value">${escapeHtml(prices.total)}</span>
          </div>
        </div>

        <div class="price-table-wrap reveal">
          <table class="price-table">
            <caption class="price-table-caption">Opdateret prisoversigt</caption>
            <thead>
              <tr>
                <th scope="col">${escapeHtml(cols[0])}</th>
                <th scope="col">${escapeHtml(cols[1])}</th>
                <th scope="col">${escapeHtml(cols[2])}</th>
                <th scope="col">${escapeHtml(cols[3])}</th>
                <th scope="col" class="price-col">${escapeHtml(cols[4])}</th>
              </tr>
            </thead>
            ${prices.groups
              .map(
                (group) => `
              <tbody>
                <tr class="price-group-row">
                  <th colspan="5" scope="colgroup">${escapeHtml(group.title)}</th>
                </tr>
                ${group.rows
                  .map(
                    (row) => `
                  <tr class="price-data-row">
                    <td data-label="${escapeHtml(cols[0])}" class="price-part">${escapeHtml(row.part)}</td>
                    <td data-label="${escapeHtml(cols[1])}" class="price-cut">${escapeHtml(row.cut)}</td>
                    <td data-label="${escapeHtml(cols[2])}">${escapeHtml(row.material)}</td>
                    <td data-label="${escapeHtml(cols[3])}">${escapeHtml(row.qty)}</td>
                    <td data-label="${escapeHtml(cols[4])}" class="price-cell">${escapeHtml(row.price)}</td>
                  </tr>
                `
                  )
                  .join('')}
                <tr class="price-subtotal-row">
                  <td colspan="4" class="price-subtotal-label">${escapeHtml(group.subtotalLabel)}</td>
                  <td class="price-cell">${escapeHtml(group.subtotal)}</td>
                </tr>
              </tbody>
            `
              )
              .join('')}
            <tfoot>
              <tr class="price-total-row">
                <td colspan="4" class="price-total-label">${escapeHtml(prices.totalLabel)}</td>
                <td class="price-cell">${escapeHtml(prices.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderApp() {
  const heroSrc = PROJECT.hero.image.src || PROJECT.hero.image.fallbackSrc;
  const heroAlt = PROJECT.hero.image.alt;
  const makerMedia = MEDIA_BY_ID.get(PROJECT.credits.mediaId);

  const imageCount = ALL_GALLERY_ITEMS.filter((item) => item.type === 'image').length;
  const videoCount = ALL_GALLERY_ITEMS.filter((item) => item.type === 'video').length;

  app.innerHTML = `
    <header id="site-header" class="site-header">
      <div class="container header-inner">
        <a href="#top" class="brand-lockup">
          <span class="brand-mark">${escapeHtml(PROJECT.title)}</span>
          <span class="brand-maker">${escapeHtml(PROJECT.maker)}</span>
        </a>

        <nav class="site-nav" aria-label="Hovednavigation">
          <ul class="nav-links">
            <li><a href="#projektet">Projektet</a></li>
            <li><a href="#modellen">Modellen</a></li>
            <li><a href="#processen">Processen</a></li>
            <li><a href="#resultatet">Resultatet</a></li>
            <li><a href="#pris">Pris</a></li>
            <li><a href="#galleri">Galleri</a></li>
          </ul>
        </nav>

        <button type="button" id="slideshow-trigger" class="slideshow-btn">
          Slideshow <span aria-hidden="true">&#9654;</span>
        </button>
      </div>
    </header>

    <main id="main-content">
      <!-- HERO -->
      <section id="top" class="hero">
        <div class="container hero-grid">
          <div class="hero-copy">
            <span class="section-label">${escapeHtml(PROJECT.hero.eyebrow)}</span>
            <h1 class="hero-title">${escapeHtml(PROJECT.title)}</h1>
            <p class="hero-subtitle">${escapeHtml(PROJECT.subtitle)}</p>
            <p class="hero-lead">${escapeHtml(PROJECT.hero.lead)}</p>
            <a href="#projektet" class="quiet-link">
              Se projektet <span aria-hidden="true">&#8595;</span>
            </a>

            <button type="button" id="hero-qr-card" class="hero-qr-card" aria-label="Vis stor QR-kode til telefon">
              <span id="hero-qr-svg" class="hero-qr-box" aria-hidden="true"></span>
              <span class="hero-qr-copy">
                <span class="hero-qr-label">Kig med på telefonen</span>
                <span class="hero-qr-hint">Scan QR-koden · klik for stor visning</span>
                <span id="hero-qr-url" class="hero-qr-url"></span>
              </span>
            </button>
          </div>

          <figure class="hero-media">
            <button
              type="button"
              class="media-trigger hero-frame"
              data-open-src="${escapeHtml(heroSrc)}"
              data-open-alt="${escapeHtml(heroAlt)}"
              aria-label="Åbn billede i fuld skærm: ${escapeHtml(heroAlt)}"
            >
              <img src="${escapeHtml(heroSrc)}" alt="${escapeHtml(heroAlt)}" fetchpriority="high" />
            </button>
          </figure>
        </div>
      </section>

      <!-- 01 PROJEKTET -->
      <section id="projektet" class="section section--bordered">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-label">01</span>
            <h2 class="section-heading">${escapeHtml(PROJECT.about.heading)}</h2>
          </div>

          <div class="about-grid reveal">
            <div class="about-prose">
              ${PROJECT.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
              <p class="inspiration-line">
                Inspiration:
                <a
                  href="${escapeHtml(PROJECT.inspiration.url)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ${escapeHtml(PROJECT.inspiration.designer)} · ${escapeHtml(PROJECT.inspiration.brand)} &#8599;
                </a>
              </p>
            </div>

            <dl class="facts-list">
              ${PROJECT.about.facts
                .map(
                  (fact) => `
                <div class="fact-row">
                  <dt>${escapeHtml(fact.label)}</dt>
                  <dd>${escapeHtml(fact.value)}</dd>
                </div>
              `
                )
                .join('')}
            </dl>
          </div>
        </div>
      </section>

      <!-- 02 INTERAKTIV MODEL -->
      <section id="modellen" class="section section--bordered">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-label">02</span>
            <h2 class="section-heading">${escapeHtml(PROJECT.model.heading)}</h2>
            <p class="section-intro">${escapeHtml(PROJECT.model.intro)}</p>
          </div>

          <div id="model-root" class="reveal"></div>
        </div>
      </section>

      <!-- 03 PROCESSEN -->
      <section id="processen" class="section section--bordered">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-label">03</span>
            <h2 class="section-heading">${escapeHtml(PROJECT.process.heading)}</h2>
            ${
              PROJECT.process.intro
                ? `<p class="section-intro">${escapeHtml(PROJECT.process.intro)}</p>`
                : ''
            }
          </div>

          <div class="chapters-list">
            ${PROJECT.process.chapters
              .map((chapter, idx) => {
                const ids = chapter.mediaIds || [chapter.mediaId];
                const items = ids.map((id) => MEDIA_BY_ID.get(id)).filter(Boolean);
                if (!items.length) return '';
                const num = String(idx + 1).padStart(2, '0');
                const isReversed = idx % 2 === 1;
                return `
                  <article class="chapter-row ${isReversed ? 'chapter-row--reversed' : ''} reveal">
                    <div class="chapter-media ${items.length > 1 ? 'chapter-media--pair' : ''}">
                      ${items.map((media) => renderChapterMediaItem(media, chapter.title)).join('')}
                    </div>
                    <div class="chapter-copy">
                      <span class="chapter-num">${num}</span>
                      <h3 class="chapter-title">${escapeHtml(chapter.title)}</h3>
                      <p class="chapter-text">${escapeHtml(chapter.text)}</p>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>

      <!-- 04 RESULTATET -->
      <section id="resultatet" class="section section--bordered">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-label">04</span>
            <h2 class="section-heading">${escapeHtml(PROJECT.finished.heading)}</h2>
            <p class="section-intro">${escapeHtml(PROJECT.finished.text)}</p>
          </div>

          <div class="finished-grid reveal">
            ${PROJECT.finished.images
              .map((img, idx) => {
                if (img.src) {
                  return `
                    <figure class="finished-card">
                      <button
                        type="button"
                        class="media-trigger finished-frame"
                        data-open-src="${escapeHtml(img.src)}"
                        aria-label="Åbn billede: ${escapeHtml(img.alt || 'Det færdige bord')}"
                      >
                        <img
                          src="${escapeHtml(img.src)}"
                          alt="${escapeHtml(img.alt || 'Det færdige sofabord')}"
                          loading="lazy"
                        />
                      </button>
                      ${
                        img.caption
                          ? `<figcaption class="finished-caption">${escapeHtml(img.caption)}</figcaption>`
                          : ''
                      }
                    </figure>
                  `;
                }
                return `
                  <div class="finished-placeholder" aria-label="Plads ${idx + 1} til foto af det færdige bord">
                    <span>Foto af det færdige bord følger</span>
                  </div>
                `;
              })
              .join('')}
          </div>
        </div>
      </section>

      <!-- 05 MATERIALER OG PRIS -->
      ${renderPriceSection()}

      <!-- 06 BAG PROJEKTET -->
      <section id="bag-projektet" class="section section--bordered">
        <div class="container">
          <div class="section-head reveal">
            <span class="section-label">06</span>
            <h2 class="section-heading">${escapeHtml(PROJECT.credits.heading)}</h2>
          </div>

          <div class="maker-grid reveal">
            ${
              makerMedia
                ? `
              <button
                type="button"
                class="media-trigger maker-frame"
                data-open-src="${escapeHtml(makerMedia.src)}"
                aria-label="Åbn billede: ${escapeHtml(makerMedia.caption)}"
              >
                <img src="${escapeHtml(makerMedia.src)}" alt="${escapeHtml(makerMedia.alt)}" loading="lazy" />
              </button>
            `
                : ''
            }
            <div class="maker-copy">
              <p>${escapeHtml(PROJECT.credits.text)}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- 07 GALLERI -->
      <section id="galleri" class="section section--bordered">
        <div class="container">
          <div class="gallery-head reveal">
            <div>
              <span class="section-label">07</span>
              <h2 class="section-heading">Galleri</h2>
            </div>

            <div class="gallery-filters" role="group" aria-label="Filtrér galleri">
              <button type="button" class="filter-btn is-active" data-filter="all" aria-pressed="true">
                Alle (${ALL_GALLERY_ITEMS.length})
              </button>
              <button type="button" class="filter-btn" data-filter="image" aria-pressed="false">
                Billeder (${imageCount})
              </button>
              <button type="button" class="filter-btn" data-filter="video" aria-pressed="false">
                Video (${videoCount})
              </button>
            </div>
          </div>

          <div id="gallery-grid" class="gallery-masonry reveal">
            ${ALL_GALLERY_ITEMS.map((item, idx) => {
              if (item.type === 'video') {
                return `
                  <button
                    type="button"
                    class="gallery-item gallery-item--video"
                    data-index="${idx}"
                    data-type="video"
                    aria-label="Afspil ${escapeHtml(item.caption)}"
                  >
                    <div class="gallery-media-box">
                      <video
                        src="${escapeHtml(item.src)}#t=0.1"
                        muted
                        playsinline
                        preload="metadata"
                      ></video>
                      <span class="video-play-badge" aria-hidden="true">&#9654;</span>
                      <span class="video-tag">Video</span>
                    </div>
                    <span class="gallery-caption">${escapeHtml(item.caption)}</span>
                  </button>
                `;
              }

              return `
                <button
                  type="button"
                  class="gallery-item"
                  data-index="${idx}"
                  data-type="image"
                  aria-label="Åbn ${escapeHtml(item.caption)}"
                >
                  <div class="gallery-media-box">
                    <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" />
                  </div>
                  <span class="gallery-caption">${escapeHtml(item.caption)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <p>${escapeHtml(PROJECT.title)} · ${escapeHtml(PROJECT.projectName)} · ${escapeHtml(PROJECT.maker)} · ${escapeHtml(PROJECT.year)}</p>
        <p>
          Inspireret af ${escapeHtml(PROJECT.inspiration.designer)} ·
          <a
            href="${escapeHtml(PROJECT.inspiration.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >${escapeHtml(PROJECT.inspiration.brand)}</a>
        </p>
      </div>
    </footer>
  `;
}

function initInteractions(lightbox) {
  const slideshowBtn = document.querySelector('#slideshow-trigger');
  if (slideshowBtn) {
    slideshowBtn.addEventListener('click', () => {
      try {
        const req = document.documentElement.requestFullscreen;
        if (typeof req === 'function') {
          const res = req.call(document.documentElement);
          if (res && typeof res.catch === 'function') res.catch(() => {});
        }
      } catch {
        // Ignorér hvis fuld skærm ikke er tilladt
      }
      lightbox.open(ALL_GALLERY_ITEMS, 0, slideshowBtn);
    });
  }

  document.querySelectorAll('[data-open-src]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.openSrc;
      const idx = findGalleryIndexBySrc(src);
      if (idx !== -1) {
        lightbox.open(ALL_GALLERY_ITEMS, idx, btn);
      } else {
        lightbox.open(
          [
            {
              type: 'image',
              src,
              alt: btn.dataset.openAlt || '',
              caption: btn.dataset.openAlt || '',
            },
          ],
          0,
          btn
        );
      }
    });
  });

  const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
  const galleryTiles = Array.from(document.querySelectorAll('.gallery-item'));

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });

      galleryTiles.forEach((tile) => {
        const matches = filter === 'all' || tile.dataset.type === filter;
        tile.hidden = !matches;
      });
    });
  });

  galleryTiles.forEach((tile) => {
    tile.addEventListener('click', () => {
      const visibleTiles = galleryTiles.filter((t) => !t.hidden);
      const visibleItems = visibleTiles.map((t) => ALL_GALLERY_ITEMS[Number(t.dataset.index)]);
      const visibleIndex = visibleTiles.indexOf(tile);
      lightbox.open(visibleItems, Math.max(0, visibleIndex), tile);
    });
  });
}

function initLazyTableModel() {
  const el = document.querySelector('#model-root');
  if (!el) return;

  let mounted = false;
  const load = () => {
    if (mounted) return;
    mounted = true;
    import('./components/tableModel.js').then((m) => m.mountTableModel(el));
  };

  if (!('IntersectionObserver' in window)) {
    load();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        load();
      }
    },
    { rootMargin: '300px 0px' }
  );
  observer.observe(el);
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  els.forEach((el) => observer.observe(el));
}

function initNavScrollState() {
  const header = document.querySelector('#site-header');
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

renderApp();
const qrUrl =
  PROJECT.liveUrl || (window.location.origin + window.location.pathname).replace(/index\.html$/, '');
initQrCode(document.querySelector('#hero-qr-card'), qrUrl);
const lightbox = createLightbox();
initInteractions(lightbox);
initLazyTableModel();
initScrollReveal();
initNavScrollState();
