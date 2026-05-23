(function() {
  const body = document.body;
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const yearSpan = document.getElementById('year');

  // --- Menú móvil ---
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
      });
    });
  }

  // --- Botón de tema (lo creamos dinámicamente para no tocar tu HTML) ---
  const themeToggle = document.createElement('button');
  themeToggle.className = 'theme-toggle';
  themeToggle.setAttribute('aria-label', 'Cambiar tema visual');
  const header = document.querySelector('.header');
  if (header) {
    // Lo insertamos antes del menú toggle para que quede junto a la navegación
    header.insertBefore(themeToggle, toggle);
  }

  const STORAGE_KEY = 'web-theme-preference';
  const LIGHT_CLASS = 'light-mode';

  function applyTheme(light) {
    if (light) {
      body.classList.add(LIGHT_CLASS);
      themeToggle.textContent = 'Tema: claro';
    } else {
      body.classList.remove(LIGHT_CLASS);
      themeToggle.textContent = 'Tema: oscuro';
    }
  }

  // Al cargar: mira localStorage, si no existe -> oscuro (false)
  const stored = localStorage.getItem(STORAGE_KEY);
  const isLight = stored === 'true';
  applyTheme(isLight);

  themeToggle.addEventListener('click', () => {
    const ahoraLight = body.classList.contains(LIGHT_CLASS);
    const nuevoEstado = !ahoraLight;
    applyTheme(nuevoEstado);
    localStorage.setItem(STORAGE_KEY, nuevoEstado ? 'true' : 'false');
  });

  // --- Año en footer ---
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
})();
