/**
 * ==========================================================================
 * MAIN.JS - Lógica Global del Portafolio
 * Portafolio Profesional de Carolina Robles (Tema Cinematográfico)
 * 1. Control del Menú Móvil (Hamburguesa)
 * 2. Resaltado automático del enlace activo en la Navegación Superior
 * 3. Actualización dinámica del año en el Footer
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar funciones globales
  initMobileMenu();
  setActiveNavLink();
  setCurrentYear();
  initThorMascot();
});

/**
 * 1. Control del Menú Móvil
 * Abre y cierra la navegación en dispositivos móviles al hacer clic en el botón hamburguesa.
 */
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (!menuToggle || !navMenu) return;

  // Alternar apertura y cierre del menú
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen.toString());
  });

  // Cerrar el menú al hacer clic en cualquiera de los enlaces de navegación
  const navLinks = navMenu.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Cerrar el menú al hacer clic fuera del header
  document.addEventListener('click', (event) => {
    const isClickInside = menuToggle.contains(event.target) || navMenu.contains(event.target);
    if (!isClickInside && navMenu.classList.contains('open')) {
      navMenu.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/**
 * 2. Enlace Activo Automático
 * Detecta la página actual y asigna .active a los botones de navegación superior (.nav-link).
 */
function setActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav-link');
  if (!navLinks.length) return;

  // Obtener el nombre del archivo actual
  let currentPath = window.location.pathname.split(/[/\\]/).pop();

  // Si la ruta está vacía o es la raíz, corresponde a index.html
  if (!currentPath || currentPath === 'index') {
    currentPath = 'index.html';
  }

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

/**
 * 3. Año Dinámico del Footer
 * Inserta automáticamente el año en curso en el elemento con id="current-year".
 */
function setCurrentYear() {
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

/**
 * 4. Mascota Animada Thor-Bot
 * Inserta el robot inspirado en Thor en la esquina inferior derecha con los tonos
 * grises, morados y celestes del portafolio, además de mensajes interactivos.
 */
function initThorMascot() {
  if (document.querySelector('.thor-mascot')) return;

  const messages = [
    '⚡ ¡Hola! Soy Thor-Bot, guardián del portafolio de Carolina.',
    '🔨 Poder analítico: Power BI, DAX, SQL y mejora de procesos.',
    '☁️ Soluciones Cloud & Preventa TI con Microsoft Azure y M365.',
    '✨ ¡Haz clic en mí cuando quieras recargar energía asgardiana!'
  ];
  let messageIndex = 0;

  const mascot = document.createElement('aside');
  mascot.className = 'thor-mascot';
  mascot.setAttribute('aria-label', 'Mascota interactiva Thor-Bot');

  mascot.innerHTML = `
    <div class="thor-speech-bubble" role="status" aria-live="polite">
      <span class="thor-bubble-text">${messages[0]}</span>
      <button type="button" class="thor-bubble-close" aria-label="Cerrar mensaje">&times;</button>
    </div>
    <button type="button" class="thor-bot-trigger" aria-label="Interactuar con Thor-Bot">
      <svg class="thor-bot-svg" viewBox="0 0 140 150" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <!-- Gradientes grises titanio y metálicos del sitio -->
          <linearGradient id="thorArmorGray" x1="25" y1="25" x2="110" y2="125" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="55%" stop-color="#e2e8f0"/>
            <stop offset="100%" stop-color="#94a3b8"/>
          </linearGradient>
          <linearGradient id="thorArmorDark" x1="35" y1="50" x2="100" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#475569"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
          <!-- Capa Asgardiana en degradado morado -->
          <linearGradient id="thorCapeGrad" x1="40" y1="62" x2="95" y2="138" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#8b5cf6"/>
            <stop offset="60%" stop-color="#6d28d9"/>
            <stop offset="100%" stop-color="#4c1d95"/>
          </linearGradient>
          <!-- Energía degradada morado a celeste -->
          <linearGradient id="thorEnergyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#8b5cf6"/>
            <stop offset="55%" stop-color="#06b6d4"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
          <!-- Cabeza metálica de Mjölnir -->
          <linearGradient id="mjolnirHead" x1="92" y1="36" x2="132" y2="66" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="45%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#64748b"/>
          </linearGradient>
          <radialGradient id="thorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.7"/>
            <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0"/>
          </radialGradient>
        </defs>

        <!-- Sombra en el suelo -->
        <ellipse class="thor-shadow" cx="70" cy="138" rx="32" ry="6" fill="#0f172a" opacity="0.28"/>

        <!-- Grupo flotante del Robot Thor -->
        <g class="thor-float-group">
          <!-- Capa Asgardiana ondeante -->
          <g class="thor-cape">
            <path d="M44 68 C30 90 25 114 34 128 C48 124 58 128 70 128 C82 128 94 123 102 126 C108 110 102 88 92 68 Z"
                  fill="url(#thorCapeGrad)" stroke="#a855f7" stroke-width="1.4"/>
            <path d="M46 72 C36 92 33 111 39 122" stroke="#38bdf8" stroke-width="1.2" stroke-opacity="0.55" stroke-linecap="round"/>
          </g>

          <!-- Propulsores / Piernas del robot -->
          <rect x="52" y="110" width="13" height="16" rx="6" fill="url(#thorArmorDark)" stroke="#cbd5e1" stroke-width="1.4"/>
          <rect x="75" y="110" width="13" height="16" rx="6" fill="url(#thorArmorDark)" stroke="#cbd5e1" stroke-width="1.4"/>
          <ellipse cx="58.5" cy="127" rx="4.5" ry="2.2" fill="#38bdf8"/>
          <ellipse cx="81.5" cy="127" rx="4.5" ry="2.2" fill="#8b5cf6"/>

          <!-- Brazo Izquierdo -->
          <g>
            <rect x="31" y="75" width="14" height="26" rx="7" transform="rotate(14 38 75)"
                  fill="url(#thorArmorGray)" stroke="#94a3b8" stroke-width="1.4"/>
            <rect x="30" y="90" width="12" height="5" rx="2.5" transform="rotate(14 36 92)" fill="url(#thorEnergyGrad)"/>
            <circle cx="33" cy="102" r="5.5" fill="url(#thorArmorDark)" stroke="#cbd5e1" stroke-width="1.2"/>
          </g>

          <!-- Torso con Armadura Asgardiana de Thor -->
          <rect x="44" y="68" width="52" height="46" rx="14" fill="url(#thorArmorDark)" stroke="#e2e8f0" stroke-width="1.8"/>
          <!-- Pechera metálica gris -->
          <path d="M48 72 H92 L87 98 H53 Z" fill="url(#thorArmorGray)" stroke="#cbd5e1" stroke-width="1.2"/>
          <!-- Broches circulares de la capa en los hombros -->
          <circle cx="46" cy="72" r="5.5" fill="url(#thorEnergyGrad)" stroke="#ffffff" stroke-width="1.3"/>
          <circle cx="94" cy="72" r="5.5" fill="url(#thorEnergyGrad)" stroke="#ffffff" stroke-width="1.3"/>
          <!-- Los 6 discos metálicos icónicos del traje de Thor -->
          <circle cx="57" cy="79" r="3.6" fill="#334155" stroke="#ffffff" stroke-width="1"/>
          <circle cx="57" cy="79" r="1.8" fill="#38bdf8"/>
          <circle cx="83" cy="79" r="3.6" fill="#334155" stroke="#ffffff" stroke-width="1"/>
          <circle cx="83" cy="79" r="1.8" fill="#38bdf8"/>

          <circle cx="58" cy="88" r="3.6" fill="#334155" stroke="#ffffff" stroke-width="1"/>
          <circle cx="58" cy="88" r="1.8" fill="#8b5cf6"/>
          <circle cx="82" cy="88" r="3.6" fill="#334155" stroke="#ffffff" stroke-width="1"/>
          <circle cx="82" cy="88" r="1.8" fill="#8b5cf6"/>

          <circle cx="60" cy="96" r="3.2" fill="#334155" stroke="#ffffff" stroke-width="1"/>
          <circle cx="60" cy="96" r="1.5" fill="#06b6d4"/>
          <circle cx="80" cy="96" r="3.2" fill="#334155" stroke="#ffffff" stroke-width="1"/>
          <circle cx="80" cy="96" r="1.5" fill="#06b6d4"/>

          <!-- Núcleo de rayo central en el pecho -->
          <polygon points="71,78 66,87 70,87 68,96 75,85 71,85" fill="url(#thorEnergyGrad)" stroke="#ffffff" stroke-width="0.7"/>

          <!-- Cinturón metálico -->
          <rect x="47" y="102" width="46" height="7" rx="3.5" fill="#334155" stroke="#94a3b8" stroke-width="1"/>
          <rect x="65" y="101" width="10" height="9" rx="2.5" fill="url(#thorEnergyGrad)" stroke="#ffffff" stroke-width="1"/>

          <!-- Cabeza y Casco Alado de Thor -->
          <g>
            <!-- Alas del casco (Izquierda y Derecha) -->
            <path d="M40 42 C24 38 19 25 23 16 C28 24 34 26 42 29 Z" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M39 36 C28 33 25 27 25 22" stroke="#8b5cf6" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M100 42 C116 38 121 25 117 16 C112 24 106 26 98 29 Z" fill="#ffffff" stroke="#38bdf8" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M101 36 C112 33 115 27 115 22" stroke="#8b5cf6" stroke-width="1.4" stroke-linecap="round"/>

            <!-- Casco principal -->
            <rect x="41" y="24" width="58" height="44" rx="18" fill="url(#thorArmorGray)" stroke="#ffffff" stroke-width="1.8"/>
            <!-- Cresta / detalle central del casco -->
            <path d="M65 24 H75 L73 35 H67 Z" fill="url(#thorEnergyGrad)"/>
            <!-- Visor oscuro estilo robot -->
            <rect x="48" y="37" width="44" height="22" rx="10" fill="#0f172a" stroke="#334155" stroke-width="1.5"/>
            <!-- Reflejo de cristal líquido en el visor -->
            <path d="M53 40 H72" stroke="#ffffff" stroke-opacity="0.28" stroke-width="2" stroke-linecap="round"/>

            <!-- Ojos luminosos que parpadean -->
            <rect class="thor-eye" x="56" y="44" width="9" height="8" rx="4" fill="#38bdf8"/>
            <rect class="thor-eye" x="75" y="44" width="9" height="8" rx="4" fill="#a855f7"/>
            <circle cx="59" cy="46.5" r="1.4" fill="#ffffff"/>
            <circle cx="78" cy="46.5" r="1.4" fill="#ffffff"/>
          </g>

          <!-- Brazo Derecho sosteniendo el Martillo de Thor (Mjölnir) -->
          <g class="thor-hammer-arm">
            <!-- Halo eléctrico sutil alrededor del martillo -->
            <circle cx="114" cy="48" r="21" fill="url(#thorGlow)"/>
            <!-- Brazo robot -->
            <rect x="92" y="72" width="13" height="24" rx="6.5" transform="rotate(-32 94 74)"
                  fill="url(#thorArmorGray)" stroke="#94a3b8" stroke-width="1.4"/>
            <!-- Mango de Mjölnir -->
            <rect x="108" y="54" width="6" height="32" rx="3" transform="rotate(14 111 70)"
                  fill="#334155" stroke="#94a3b8" stroke-width="1.2"/>
            <!-- Correa del pomo -->
            <path d="M106 85 C103 91 108 94 110 88" stroke="#8b5cf6" stroke-width="1.8" stroke-linecap="round" fill="none"/>
            <!-- Mano robótica sujetando el mango -->
            <circle cx="108" cy="76" r="5.8" fill="url(#thorArmorDark)" stroke="#e2e8f0" stroke-width="1.3"/>
            <!-- Cabeza del Martillo Mjölnir -->
            <g transform="rotate(14 114 48)">
              <rect x="97" y="37" width="34" height="22" rx="5" fill="url(#mjolnirHead)" stroke="#ffffff" stroke-width="1.6"/>
              <path d="M102 37 V59 M126 37 V59" stroke="#64748b" stroke-width="1.4"/>
              <!-- Runa / Rayo brillante en el martillo -->
              <polygon points="115,41 111,48 114,48 112,55 118,47 115,47" fill="url(#thorEnergyGrad)"/>
            </g>

            <!-- Chispas y rayos eléctricos animados -->
            <path class="thor-bolt" d="M95 32 L99 36 L96 38 L101 42" stroke="#38bdf8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path class="thor-spark-1" d="M132 34 L136 31 M134 38 L138 39" stroke="#a855f7" stroke-width="1.8" stroke-linecap="round"/>
            <circle class="thor-spark-2" cx="98" cy="60" r="2.2" fill="#38bdf8"/>
            <circle class="thor-spark-1" cx="132" cy="57" r="2" fill="#8b5cf6"/>
          </g>
        </g>
      </svg>
    </button>
  `;

  document.body.appendChild(mascot);

  const trigger = mascot.querySelector('.thor-bot-trigger');
  const bubbleText = mascot.querySelector('.thor-bubble-text');
  const closeBtn = mascot.querySelector('.thor-bubble-close');

  // Mostrar saludo brevemente al cargar en desktop sin estorbar
  if (window.innerWidth > 768) {
    setTimeout(() => {
      mascot.classList.add('is-open');
    }, 900);
  }

  // Al hacer clic en el robot, levanta el martillo y cambia el mensaje
  trigger.addEventListener('click', () => {
    messageIndex = (messageIndex + 1) % messages.length;
    bubbleText.textContent = messages[messageIndex];
    mascot.classList.add('is-open', 'is-charging');
    setTimeout(() => {
      mascot.classList.remove('is-charging');
    }, 800);
  });

  // Cerrar burbuja manualmente
  closeBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    mascot.classList.remove('is-open');
  });
}
