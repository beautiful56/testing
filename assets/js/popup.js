/* ============================================
   TRIMIVI — popup.js (WhatsApp + Instagram)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const WA_NUMBER = '628123456789';
  const WA_MESSAGE = encodeURIComponent("Hello Trimivi! I'm interested in your tour packages.");
  const IG_HANDLE = 'trimivi.travel';
  const IG_URL = `https://instagram.com/${IG_HANDLE}`;

  // ——— WhatsApp Popup ———
  const waFab = document.querySelector('.wa-fab');
  const waPopup = document.querySelector('.wa-popup');
  const waClose = document.querySelector('.wa-popup .wa-close');
  const waChatBtn = document.querySelector('.wa-popup .wa-chat-btn');

  if (waFab && waPopup) {
    // Auto open after 5 seconds (only if not previously closed)
    const waAutoOpen = sessionStorage.getItem('trimivi_wa_closed');
    if (!waAutoOpen) {
      setTimeout(() => {
        waPopup.classList.add('open');
      }, 5000);
    }

    waFab.addEventListener('click', () => {
      waPopup.classList.toggle('open');
      if (waPopup.classList.contains('open')) {
        // Close IG popup if open
        const igPopup = document.querySelector('.ig-popup');
        if (igPopup) igPopup.classList.remove('open');
      }
    });

    if (waClose) {
      waClose.addEventListener('click', () => {
        waPopup.classList.remove('open');
        sessionStorage.setItem('trimivi_wa_closed', 'true');
      });
    }

    if (waChatBtn) {
      waChatBtn.addEventListener('click', () => {
        window.open(`https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`, '_blank', 'noopener');
      });
    }
  }

  // ——— Instagram Popup ———
  const igFab = document.querySelector('.ig-fab');
  const igPopup = document.querySelector('.ig-popup');
  const igClose = document.querySelector('.ig-popup .ig-close');
  const igFollow = document.querySelector('.ig-popup .ig-follow');

  if (igFab && igPopup) {
    igFab.addEventListener('click', async () => {
      igPopup.classList.toggle('open');
      if (igPopup.classList.contains('open')) {
        // Close WA popup if open
        if (waPopup) waPopup.classList.remove('open');
        // Load gallery images into grid
        loadIgGrid();
      }
    });

    if (igClose) {
      igClose.addEventListener('click', () => {
        igPopup.classList.remove('open');
      });
    }

    if (igFollow) {
      igFollow.addEventListener('click', () => {
        window.open(IG_URL, '_blank', 'noopener');
      });
    }
  }

  async function loadIgGrid() {
    const grid = document.querySelector('.ig-popup .ig-grid');
    if (!grid || grid.children.length > 0) return;

    try {
      const resp = await fetch('assets/data/gallery.json');
      if (!resp.ok) return;
      const data = await resp.json();
      const images = data.items.slice(0, 6);

      grid.innerHTML = images.map(item =>
        `<img src="${item.thumb}" alt="${item.title}" loading="lazy">`
      ).join('');
    } catch (e) {
      console.warn('Failed to load Instagram grid:', e);
    }
  }

  // Close popups on outside click
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.wa-fab') && !e.target.closest('.wa-popup')) {
      if (waPopup) waPopup.classList.remove('open');
    }
    if (!e.target.closest('.ig-fab') && !e.target.closest('.ig-popup')) {
      if (igPopup) igPopup.classList.remove('open');
    }
  });
});
