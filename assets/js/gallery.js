/* ============================================
   TRIMIVI — gallery.js (Gallery Filter + Lightbox)
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const galleryContainer = document.querySelector('.gallery-container');
  if (!galleryContainer) return;

  let galleryData = [];

  async function loadGallery() {
    try {
      const resp = await fetch('assets/data/gallery.json');
      if (!resp.ok) return;
      const data = await resp.json();
      galleryData = data.items;
      renderGallery(galleryData);
      initGLightbox();
    } catch (e) {
      console.warn('Failed to load gallery:', e);
    }
  }

  function renderGallery(items) {
    galleryContainer.innerHTML = items.map(item => `
      <div class="gallery-item" data-category="${item.category}">
        <a href="${item.image}" class="glightbox" data-gallery="trimivi-gallery">
          <img src="${item.thumb}" alt="${item.title}" loading="lazy">
          <div class="gallery-overlay">
            <i class="fas fa-search-plus"></i>
          </div>
        </a>
      </div>
    `).join('');
  }

  function initGLightbox() {
    if (typeof GLightbox !== 'undefined') {
      GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true,
        autoplayVideos: true
      });
    }
  }

  loadGallery();
});
