(function () {
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;
  const langToggle = document.getElementById('langToggle');
  const langEmoji = document.getElementById('langEmoji');
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  const yearSpan = document.getElementById('year');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalMensaje = document.getElementById('modalMensaje');
  const modalBotones = document.getElementById('modalBotones');

  const STORAGE_THEME = 'web-theme-preference';
  const LIGHT_CLASS = 'light-mode';
  const STORAGE_LANG = 'web-lang-preference';

  const translations = {
    es: {
      nav1: 'Qué hago',
      nav2: 'Sobre mí',
      nav3: 'Proyectos',
      nav4: 'Contacto',
      introH1: 'Hago webs rápidas, claras y fáciles de usar',
      introP1: 'Sin cosas innecesarias, sin webs lentas y sin complicarte la vida.',
      introP2: 'Dependiendo de lo que necesites, puedo hacer desde una web sencilla hasta una más interactiva con formularios, buscadores o funciones más avanzadas.',
      introP3: '<strong>No gestiono dominios ni hosting de serie</strong>, pero si no quieres líos puedo encargarme yo y sumarlo al presupuesto. Lo hablamos y ya está.',
      avisoTitulo: 'Esta web es estática',
      avisoTexto: 'Pronto la migraré a una versión dinámica para mostrar más funcionalidades.',
      serviciosTitulo: 'Tipos de web que hago',
      serv1Titulo: 'Web estática',
      serv1Desc: 'Página web sencilla y rápida, hecha a medida y sin complicaciones. Sin sistemas difíciles de usar, sin mantenimiento constante. Ideal para presencia online clara y profesional.',
      serv1Carga: 'Carga instantánea.',
      serv1Aloja: 'Se aloja en cualquier sitio. No hay nada que romper.',
      serv2Titulo: 'Web dinámica',
      serv2Desc: 'Aquí ya hablamos de una web más interactiva: filtros, buscadores, contenido que cambia al instante, formularios inteligentes y conexiones con APIs.',
      serv2Hace: 'Para cuando necesitas que la web <em>haga</em> algo más que mostrar información.',
      serv3Titulo: 'Web híbrida',
      serv3Desc: 'Una parte visible para clientes y otra privada para gestionar contenido. Formularios que guardan datos, paneles sencillos para editar textos o imágenes sin tocar código.',
      serv3Crecimiento: 'Todo pensado para que la web vaya rápida, sea segura y pueda crecer en el futuro si lo necesitas.',
      precioTitulo: 'Sobre precios:',
      precioTexto: 'Cada proyecto es distinto, así que los precios se hablan sin compromiso. Dependiendo de lo que necesites, ajustamos el presupuesto. No tengo problema en discutir cambios o rebajas si el trabajo lo permite.',
      sobreMiTitulo: 'Quién está detrás de esto',
      sobreMiP1: 'Me llamo <strong>Héctor Jarque</strong>. No vengo de agencia ni de bootcamp milagroso. Aprendí haciendo cosas, rompiéndolas y arreglándolas.',
      sobreMiP2: 'Empecé sin entender nada y poco a poco me fui formando hasta poder crear las webs y proyectos que hago hoy en día. Por eso intento trabajar de una forma cercana y sencilla, explicando las cosas sin tecnicismos y ayudando a personas o pequeños negocios que simplemente necesitan una web funcional, profesional y fácil de mantener.',
      sobreMiP3: 'No te voy a soltar jerga para impresionar. Si algo no se puede hacer, te lo digo. Si se puede, pero es mala idea, también.',
      sobreMiP4: 'Vivo en <strong>Valencia</strong>. Trabajo en remoto sin problema, y si estás cerca podemos tomar un café y vemos lo que necesitas en persona.',
      proyectosTitulo: 'Algunas cosas que he hecho',
      contactoTitulo: 'Hablamos',
      contactoP1: 'Lo mejor es que me escribas un correo contándome qué tienes en mente.',
      contactoP2: 'Si ya tienes una web, pásamela y le echo un vistazo. Si todavía no tienes nada, cuéntame más o menos qué te gustaría y puedo prepararte un diseño simple inicial para que te hagas una idea.',
      contactoP3: 'No hace falta saber de tecnología ni tenerlo todo claro. Le damos forma juntos.',
      footerTexto: 'Si necesitas una web sencilla, clara y bien hecha, escríbeme y vemos qué podemos montar.',
      proy1Titulo: 'Web de portfolio personal',
      proy1Desc: 'La web que estás viendo. Sin frameworks, con tema oscuro/claro, multilenguaje y cero dependencias.',
      proy2Titulo: 'Rastreador de logros de Steam',
      proy2Desc: 'Conecta tu cuenta de Steam y analiza tus logros: progreso, cómo conseguirlos, cuántos te faltan. Ordenación y filtros en tiempo real.',
      tagEstatica: 'Web estática',
      tagDinamica: 'Web dinámica',
      expTag: 'Experiencia laboral',
      expTitulo: '3 meses en equipo de desarrollo fintech',
      expDesc: 'Estuve colaborando con un equipo muy competente en el desarrollo y mantenimiento de su plataforma. Toqué frontend y backend, mejoré funcionalidades y aprendí cómo se trabaja en un entorno tecnológico real, con buenas prácticas y procesos de empresa.',
      modalMismaWeb: 'Ya estás viendo esta web.',
      modalContinuar: '¿Quieres continuar?',
      modalCerrar: 'Cerrar',
      modalSi: 'Sí',
      modalNo: 'No',
      contactoGitHub: 'Más proyectos en GitHub',
      contactoLinkedIn: 'LinkedIn',
    }, en: {
      nav1: 'What I do',
      nav2: 'About me',
      nav3: 'Projects',
      nav4: 'Contact',
      introH1: 'I build fast, clear and easy-to-use websites',
      introP1: 'No unnecessary stuff, no slow websites, no headaches.',
      introP2: 'Depending on your needs, I can do a simple site or something more interactive with forms, search features or advanced functions.',
      introP3: '<strong>I don’t usually manage domains or hosting</strong>, but if you don’t want any hassle I can take care of it and add it to the budget. We’ll talk.',
      avisoTitulo: 'This website is static',
      avisoTexto: 'Soon I will migrate it to a dynamic version to showcase more features.',
      serviciosTitulo: 'Types of websites I build',
      serv1Titulo: 'Static website',
      serv1Desc: 'A simple and fast custom-made page. No difficult systems, no constant maintenance. Perfect for a clear and professional online presence.',
      serv1Carga: 'Instant loading.',
      serv1Aloja: 'Host it anywhere. Nothing to break.',
      serv2Titulo: 'Dynamic website',
      serv2Desc: 'A more interactive website: filters, search, content that updates instantly, smart forms and API connections.',
      serv2Hace: 'For when you need the website to <em>do</em> something more than just display information.',
      serv3Titulo: 'Hybrid website',
      serv3Desc: 'A public-facing part and a private one to manage content. Forms that save data, simple panels to edit texts or images without touching code.',
      serv3Crecimiento: 'Everything designed to be fast, secure and ready to grow if you need it.',
      precioTitulo: 'About pricing:',
      precioTexto: 'Every project is different, so prices are discussed without obligation. Depending on what you need, we adjust the budget. I’m open to discussing changes or discounts if the work allows it.',
      sobreMiTitulo: 'Who’s behind this',
      sobreMiP1: 'My name is <strong>Héctor Jarque</strong>. I don’t come from an agency or a miracle bootcamp. I learned by doing, breaking and fixing things.',
      sobreMiP2: 'I started knowing nothing and gradually trained myself until I could create the websites and projects I build today. That’s why I try to work in a close and simple way, explaining things without jargon and helping people or small businesses that just need a functional, professional and easy-to-maintain website.',
      sobreMiP3: 'I won’t throw jargon at you to impress. If something can’t be done, I’ll tell you. If it can but it’s a bad idea, I’ll tell you too.',
      sobreMiP4: 'I live in <strong>Valencia, Spain</strong>. I work remotely without a problem, and if you’re nearby we can grab a coffee and talk about what you need in person.',
      proyectosTitulo: 'Some things I’ve built',
      contactoTitulo: 'Let’s talk',
      contactoP1: 'The best thing is to send me an email telling me what you have in mind.',
      contactoP2: 'If you already have a website, send me the link and I’ll take a look. If you don’t have anything yet, tell me more or less what you’d like and I can prepare a simple initial design so you get an idea.',
      contactoP3: 'You don’t need to know about tech or have everything figured out. We’ll shape it together.',
      footerTexto: 'If you need a simple, clear and well-made website, drop me a line and let’s see what we can build.',
      proy1Titulo: 'Personal portfolio website',
      proy1Desc: 'The website you\'re looking at. No frameworks, dark/light theme, multi-language and zero dependencies.',
      proy2Titulo: 'Steam Achievement Tracker',
      proy2Desc: 'Connect your Steam account and analyze your achievements: progress, how to unlock them, missing ones. Real-time sorting and filters.',
      tagEstatica: 'Static website',
      tagDinamica: 'Dynamic website',
      expTag: 'Work Experience',
      expTitulo: '3 months in a fintech development team',
      expDesc: 'I collaborated with a highly skilled team on the development and maintenance of their platform. I worked on both frontend and backend, improved features, and learned how things are done in a real tech environment, with solid practices and company processes.',
      modalMismaWeb: 'You are already viewing this website.',
      modalContinuar: 'Do you want to continue?',
      modalCerrar: 'Close',
      modalSi: 'Yes',
      modalNo: 'No',
      contactoGitHub: 'More projects on GitHub',
      contactoLinkedIn: 'LinkedIn',
    }
  };

  function applyTheme(light) {
    if (light) {
      body.classList.add(LIGHT_CLASS);
      if (themeIcon) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
      }
    } else {
      body.classList.remove(LIGHT_CLASS);
      if (themeIcon) {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
      }
    }
  }

  const storedTheme = localStorage.getItem(STORAGE_THEME);
  applyTheme(storedTheme === 'true');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLightNow = body.classList.contains(LIGHT_CLASS);
      const newState = !isLightNow;
      applyTheme(newState);
      localStorage.setItem(STORAGE_THEME, newState ? 'true' : 'false');
    });
  }

  function applyLang(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang] && translations[lang][key]) {
        if (key === 'introP3' || key === 'sobreMiP1' || key === 'sobreMiP4' || key === 'serv2Hace') {
          el.innerHTML = translations[lang][key];
        } else {
          el.textContent = translations[lang][key];
        }
      }
    });
    if (langEmoji) {
      langEmoji.textContent = lang === 'es' ? '🇪🇸' : '🇬🇧';
    }
    document.documentElement.lang = lang;
  }

  const storedLang = localStorage.getItem(STORAGE_LANG) || 'es';
  applyLang(storedLang);

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const currentLang = document.documentElement.lang;
      const newLang = currentLang === 'es' ? 'en' : 'es';
      applyLang(newLang);
      localStorage.setItem(STORAGE_LANG, newLang);
    });
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
      });
    });
  }

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  function mostrarModal(mensaje, botones) {
    modalMensaje.textContent = mensaje;
    modalBotones.innerHTML = '';
    botones.forEach(boton => {
      const btn = document.createElement('button');
      btn.textContent = boton.texto;
      btn.addEventListener('click', () => {
        if (boton.accion) boton.accion();
        modalOverlay.classList.remove('activo');
      });
      modalBotones.appendChild(btn);
    });
    modalOverlay.classList.add('activo');
  }

  function cerrarModal() {
    modalOverlay.classList.remove('activo');
  }

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) cerrarModal();
  });

  const proyectoPortfolio = document.getElementById('proyectoPortfolio');
  if (proyectoPortfolio) {
    proyectoPortfolio.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = document.documentElement.lang;
      const mensaje = translations[lang]?.modalMismaWeb || 'Ya estás viendo esta web.';
      mostrarModal(mensaje, [{
        texto: translations[lang]?.modalCerrar || 'Cerrar',
        accion: null
      }]);
    });
  }

  const proyectoIsaac = document.getElementById('proyectoIsaac');
  if (proyectoIsaac) {
    proyectoIsaac.addEventListener('click', (e) => {
      e.preventDefault();
      const lang = document.documentElement.lang;
      const mensaje = translations[lang]?.modalContinuar || '¿Quieres continuar?';
      const url = proyectoIsaac.getAttribute('href');
      mostrarModal(mensaje, [{
        texto: translations[lang]?.modalSi || 'Sí', accion: () => {
          window.open(url, '_blank');
        }
      }, {
        texto: translations[lang]?.modalNo || 'No', accion: null
      }]);
    });
  }
})();
