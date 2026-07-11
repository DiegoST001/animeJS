/**
 * ============================================================================
 * ANIME.JS V4 — MASTERCLASS ACADEMY APP CONTROLLER
 * Controlador del Portal Central del Curso, Filtros de Niveles y Demo Hero
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeroDemo();
  initModuleFiltering();
  initSearch();
});

/**
 * Inicializa el Playground interactivo del Hero superior
 */
function initHeroDemo() {
  const shape = document.getElementById('demo-shape');
  const btnPlay = document.getElementById('btn-hero-play');
  const btnMorph = document.getElementById('btn-hero-morph');
  const btnReset = document.getElementById('btn-hero-reset');

  if (!shape) return;

  let isCircle = false;

  // Si Anime.js v4 global o CDN está cargado, lo usamos, o aplicamos transformaciones visuales dinámicas
  btnPlay?.addEventListener('click', () => {
    if (window.anime) {
      window.anime({
        targets: shape,
        translateX: [0, 180, -180, 0],
        rotate: [0, 360],
        scale: [1, 1.25, 0.9, 1],
        duration: 2000,
        easing: 'spring(1, 80, 10, 0)'
      });
    } else {
      // Fallback CSS Transition animado si CDN está cargando
      shape.style.transition = 'all 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)';
      shape.style.transform = 'translateX(140px) rotate(360deg) scale(1.2)';
      setTimeout(() => {
        shape.style.transform = 'translateX(0px) rotate(0deg) scale(1)';
      }, 1300);
    }
  });

  btnMorph?.addEventListener('click', () => {
    isCircle = !isCircle;
    shape.classList.toggle('circle', isCircle);
    shape.style.transition = 'border-radius 0.6s cubic-bezier(0.25, 1, 0.5, 1), background 0.6s ease';
  });

  btnReset?.addEventListener('click', () => {
    shape.style.transform = 'none';
    shape.classList.remove('circle');
    isCircle = false;
  });
}

/**
 * Inicializa el filtrado interactivo por niveles pedagógicos (Nivel 1 al 5)
 */
function initModuleFiltering() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const moduleCards = document.querySelectorAll('.module-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetLevel = btn.getAttribute('data-level');

      moduleCards.forEach(card => {
        const cardLevel = card.getAttribute('data-level');
        if (targetLevel === 'all' || cardLevel === targetLevel) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/**
 * Inicializa el buscador instantáneo para filtrar temas por título y etiquetas
 */
function initSearch() {
  const searchInput = document.getElementById('search-modules');
  const moduleCards = document.querySelectorAll('.module-card');

  searchInput?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    moduleCards.forEach(card => {
      const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
      const desc = card.querySelector('p')?.textContent.toLowerCase() || '';
      const tags = Array.from(card.querySelectorAll('.tag')).map(t => t.textContent.toLowerCase()).join(' ');

      if (title.includes(query) || desc.includes(query) || tags.includes(query)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
}
