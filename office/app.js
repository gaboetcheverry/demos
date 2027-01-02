// Deep Core Tech — Public Interactive 3D AI Agent Office (LinkedIn Showcase)
const SIMULATORS_URL = 'https://gemini.google.com/share/300099af0029?skid=6edef762-f871-4094-a4b6-d38bb975ea3b';

const ESTRATEGIA_360_URL = 'https://estrategia-ia-360-deepcore.etcheverryglezgabo.workers.dev';

const ROOMS = [
  {
    id: 'eduia360',
    name: 'Ecosistema EduIA 360',
    sub: 'Diagnóstico · CRM · Labs 3D',
    img: 'assets/areas/ecosistema-eduia-360.png',
    accent: '#2563eb',
    badge: 'SOLUCIÓN IA',
    badgeCls: 'sol',
    desc: 'Plataforma integral para educación e instituciones: diagnóstico inteligente de competencias en IA, laboratorios interactivos y gestión comercial.',
    features: [
      'Diagnóstico inteligente de adopción de IA para equipos y docentes',
      'Laboratorios virtuales 3D y experiencias de aprendizaje interactivo',
      'Automatización de seguimiento y atención a interesados',
      'Alineado a estándares de gobernanza y uso ético de IA',
    ],
    liveLinks: [
      { label: 'Probar Simuladores IA →', href: SIMULATORS_URL },
    ],
  },
  {
    id: 'jarvis',
    name: 'JARVIS & AIOS 360',
    sub: 'Orquestación multi-agente',
    img: 'assets/areas/jarvis-aios-360.png',
    accent: '#8b5cf6',
    badge: 'SOLUCIÓN IA',
    badgeCls: 'sol',
    desc: 'Arquitectura empresarial multi-agente que coordina modelos, conocimiento institucional, flujos automatizados y control humano.',
    features: [
      'Enrutamiento inteligente de modelos según costo, calidad y velocidad',
      'Integración segura con herramientas de negocio y flujos automatizados',
      'Observabilidad, trazabilidad y supervisión humana (HITL)',
      'Base de conocimiento centralizada con privacidad de datos',
    ],
    liveLinks: [
      { label: 'Ver Simuladores IA →', href: SIMULATORS_URL },
    ],
  },
  {
    id: 'prospector',
    name: 'CRM Prospector Plus',
    sub: 'Prospección · Calificación IA',
    img: 'assets/areas/crm-prospector-plus.png',
    accent: '#f97316',
    badge: 'SOLUCIÓN IA',
    badgeCls: 'sol',
    desc: 'Sistema comercial automatizado que capta prospectos, califica intención en tiempo real y organiza cada oportunidad en un embudo visual.',
    features: [
      'Bandeja centralizada para seguimiento rápido de oportunidades',
      'Calificación automática de leads con criterios por sector',
      'Embudo visual Kanban y recordatorios inteligentes',
      'Escalamiento instantáneo al equipo humano cuando el prospecto avanza',
    ],
    liveLinks: [
      { label: 'Probar demo WhatsApp IA →', href: '../instituto-desafio/' },
    ],
  },
  {
    id: 'mipyme',
    name: 'Demo MiPyME & Studio',
    sub: 'Constructor en vivo · 8 apps MX',
    img: 'assets/areas/demo-mipyme-studio.png',
    accent: '#06b6d4',
    badge: '● EN VIVO',
    badgeCls: 'live',
    url: '../studio/',
    desc: 'Experiencia interactiva donde cualquier negocio describe su idea y visualiza su sistema web conectado a WhatsApp, pagos, agenda y facturación.',
    liveLinks: [
      { label: 'Abrir Studio 3D en vivo →', href: '../studio/' },
    ],
  },
  {
    id: 'avatar3d',
    name: 'Avatar Bot 3D Lab',
    sub: 'Experiencia 3D reactiva al cursor',
    img: 'assets/areas/avatar-bot-3d-lab.png',
    accent: '#ec4899',
    badge: '● EN VIVO · 3D',
    badgeCls: 'live',
    url: '../3d-hero/',
    desc: 'Presentación visual interactiva de Deep Core Tech con animación 3D de alta definición que reacciona en tiempo real al movimiento del usuario.',
    liveLinks: [
      { label: 'Abrir Avatar Bot 3D →', href: '../3d-hero/' },
    ],
  },
  {
    id: 'identity',
    name: 'Digital Identity 360',
    sub: 'Tarjeta e identidad digital IA',
    img: 'assets/areas/digital-identity-360.png',
    accent: '#14b8a6',
    badge: 'SOLUCIÓN IA',
    badgeCls: 'sol',
    desc: 'Presencia e identidad digital profesional con tarjeta interactiva, enlaces inteligentes y captura directa de contactos.',
    features: [
      'Tarjeta digital profesional optimizada para móvil y LinkedIn',
      'Acceso inmediato a demos, agenda y contacto directo',
      'Estructura escalable con autenticación y almacenamiento en la nube',
      'Diseño sobrio enfocado en conversión y confianza',
    ],
    liveLinks: [
      { label: 'Ver Demo MiPyME →', href: '../' },
    ],
  },
  {
    id: 'desafio',
    name: 'Admisiones IA (Vocero)',
    sub: 'WhatsApp IA · Kanban 5 etapas',
    img: 'assets/areas/instituto-desafio-vocero.png',
    accent: '#22c55e',
    badge: '● EN VIVO',
    badgeCls: 'live',
    url: '../instituto-desafio/',
    desc: 'Sistema de admisiones por WhatsApp con asistente humanista, calificación de aspirantes, embudo de 5 etapas y control humano total.',
    liveLinks: [
      { label: 'Abrir simulador WhatsApp →', href: '../instituto-desafio/' },
    ],
  },
  {
    id: 'metaads',
    name: 'Fábrica Meta Ads',
    sub: 'Creativos A/B · Dashboard',
    img: 'assets/areas/fabrica-meta-ads.png',
    accent: '#f59e0b',
    badge: '● EN VIVO',
    badgeCls: 'live',
    url: '../meta-ads-factory/',
    desc: 'Producción ágil de lotes de anuncios en formatos 16:9 y 9:16 con pruebas A/B y tablero visual de rendimiento con semáforo.',
    liveLinks: [
      { label: 'Abrir Fábrica Meta Ads →', href: '../meta-ads-factory/' },
    ],
  },
  {
    id: 'lounge',
    name: 'Ebook Pro & Lounge',
    sub: 'Guías · Talleres · Diseño',
    img: 'assets/areas/ebook-pro-lounge.png',
    accent: '#a855f7',
    badge: 'SOLUCIÓN IA',
    badgeCls: 'sol',
    desc: 'Colección de guías ejecutivas, talleres prácticos sobre inteligencia artificial aplicada y zona creativa para prototipado visual.',
    features: [
      'Material ejecutivo listo para capacitación y adopción de IA',
      'Talleres aplicados enfocados en productividad y resultados medibles',
      'Prototipado rápido de piezas visuales y contenido multimedia',
      'Acceso a simuladores interactivos de apoyo al aprendizaje',
    ],
    liveLinks: [
      { label: 'Abrir Simuladores IA →', href: SIMULATORS_URL },
    ],
  },
  {
    id: 'estrategia360',
    name: 'Estrategia IA 360°',
    sub: 'Diagnóstico · Leyes MX/LATAM · ROI',
    img: 'assets/areas/jarvis-aios-360.png',
    accent: '#06b6d4',
    badge: '● EN VIVO · IA',
    badgeCls: 'live',
    url: ESTRATEGIA_360_URL,
    desc: 'App multiagentes independiente para evaluar rentabilidad, cumplimiento normativo (MX y LATAM), anonimización automática de datos sensibles (PII) y hoja de ruta de 12 meses con NVIDIA Nemotron + RAG.',
    features: [
      'Diagnóstico con semáforo e ingesta de archivos (.txt, .csv, .json, .md, .xml)',
      'Anonimización automática PII (correo, RFC, CURP, CLABE, tarjetas, teléfono)',
      'RAG normativo MX/LATAM (LFPDPPP, CNBV, CONDUSEF, LGPD, Ley 1581, NIF S1/S2)',
      'ROI en 3 escenarios, cola de aprobación humana (HITL) y exportación MD/PDF',
    ],
    liveLinks: [
      { label: 'Abrir Estrategia IA 360° →', href: ESTRATEGIA_360_URL },
    ],
  },
];

const AGENTS = [
  {
    id: 'antigravity',
    name: 'Antigravity',
    role: 'Arquitectura · Skills IA',
    img: 'assets/agentes/antigravity.png',
    color: '#8b5cf6',
    homeRoom: 'mipyme',
    tasks: ['Optimizando experiencia web', 'Construyendo demos en vivo', 'Conectando integraciones'],
    taskIdx: 0,
  },
  {
    id: 'hermes',
    name: 'Hermes',
    role: 'Nemotron 3.5 · 24/7',
    img: 'assets/agentes/hermes.png',
    color: '#f59e0b',
    homeRoom: 'avatar3d',
    tasks: ['Sincronizando memoria', 'Coordinando agentes', 'Monitoreando operación'],
    taskIdx: 0,
  },
  {
    id: 'jarvis',
    name: 'JARVIS',
    role: 'AIOS 360 · Orquestación',
    img: 'assets/agentes/jarvis.png',
    color: '#a855f7',
    homeRoom: 'jarvis',
    tasks: ['Orquestando AIOS 360', 'Evaluando calidad IA', 'Aplicando gobernanza'],
    taskIdx: 0,
  },
  {
    id: 'prospector',
    name: 'Prospector',
    role: 'CRM Plus · Ventas',
    img: 'assets/agentes/prospector.png',
    color: '#f97316',
    homeRoom: 'prospector',
    tasks: ['Calificando oportunidades', 'Actualizando embudo', 'Preparando seguimientos'],
    taskIdx: 0,
  },
  {
    id: 'vocero',
    name: 'Vocero IA',
    role: 'Admisiones · WhatsApp',
    img: 'assets/agentes/vocero-ia.png',
    color: '#22c55e',
    homeRoom: 'desafio',
    tasks: ['Atendiendo aspirantes', 'Escalando dudas clave', 'Agendando sesiones'],
    taskIdx: 0,
  },
  {
    id: 'eduia',
    name: 'EduIA 360',
    role: 'Simuladores · Formación',
    img: 'assets/agentes/eduia-360.png',
    color: '#3b82f6',
    homeRoom: 'eduia360',
    tasks: ['Actualizando diagnósticos', 'Ejecutando simuladores', 'Diseñando talleres'],
    taskIdx: 0,
  },
];

let selectedRoom = ROOMS[0];
let selectedAgentId = 'antigravity';
let coffeeMode = false;
let breakTimer = null;
let breakSecsLeft = 0;

const roomsGrid = document.getElementById('roomsGrid');
const agentList = document.getElementById('agentList');
const searchInput = document.getElementById('searchInput');
const statWorking = document.getElementById('statWorking');
const liveLog = document.getElementById('liveLog');
const insBotImg = document.getElementById('insBotImg');
const insTitle = document.getElementById('insTitle');
const insDesc = document.getElementById('insDesc');
const insLink = document.getElementById('insLink');

// Modal refs
const projModal = document.getElementById('projModal');
const pmBadge = document.getElementById('pmBadge');
const pmTitle = document.getElementById('pmTitle');
const pmDesc = document.getElementById('pmDesc');
const pmFeatures = document.getElementById('pmFeatures');
const pmLinks = document.getElementById('pmLinks');
const pmNote = document.getElementById('pmNote');

function openProjectModal(room) {
  pmBadge.textContent = room.badge || 'SOLUCIÓN IA';
  pmTitle.textContent = room.name;
  pmDesc.textContent = room.desc;
  pmFeatures.innerHTML = (room.features || [])
    .map((f) => `<li>${f}</li>`)
    .join('');
  pmFeatures.style.display = room.features && room.features.length ? 'flex' : 'none';
  pmLinks.innerHTML = (room.liveLinks || [])
    .map((l) => `<a href="${l.href}" target="_blank" rel="noopener" class="pm-open">${l.label}</a>`)
    .join('');
  pmNote.textContent = 'Implementación personalizada por Deep Core Tech · Arquitectura escalable con control humano y privacidad de datos.';
  projModal.hidden = false;
}

document.getElementById('closeProjModal').addEventListener('click', () => { projModal.hidden = true; });
projModal.addEventListener('click', (e) => { if (e.target === projModal) projModal.hidden = true; });

document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const r = ROOMS.find((rm) => rm.id === btn.dataset.modal);
    if (r) openProjectModal(r);
  });
});

function selectRoom(room) {
  selectedRoom = room;
  const isLunch = room.id === 'lounge' && coffeeMode;
  insTitle.textContent = isLunch ? 'Lounge · Receso de Lunch ☕' : room.name;
  insDesc.textContent = isLunch
    ? 'Los 6 agentes están reunidos tomando café y loncheando juntos. Al terminar el receso regresan solos a sus oficinas.'
    : room.desc;
  insBotImg.src = isLunch
    ? 'assets/areas/lounge-lunch.png'
    : (room.id === 'avatar3d' ? '../3d-hero/assets/avatar-neutral.png' : room.img);
  if (room.liveLinks && room.liveLinks.length) {
    insLink.href = room.liveLinks[0].href;
    insLink.target = '_blank';
    insLink.rel = 'noopener';
    insLink.textContent = room.liveLinks[0].label;
  } else {
    insLink.href = SIMULATORS_URL;
    insLink.target = '_blank';
    insLink.rel = 'noopener';
    insLink.textContent = 'Probar Simuladores IA →';
  }
  renderRooms();
}

function renderRooms() {
  roomsGrid.innerHTML = ROOMS.map((r) => {
    const isLounge = r.id === 'lounge';
    const isLunchParty = coffeeMode && isLounge;
    const isOnBreak = coffeeMode && !isLounge;
    const here = AGENTS.filter((a) => (coffeeMode ? 'lounge' : a.homeRoom) === r.id);

    const imgSrc = isLunchParty ? 'assets/areas/lounge-lunch.png' : r.img;
    const imgCls = isLunchParty ? 'room-photo is-full' : 'room-photo';
    const badgeText = isLunchParty ? '☕ LUNCH · 6/6' : r.badge;
    const badgeCls = isLunchParty ? 'live' : r.badgeCls;

    const dockHtml = isLunchParty
      ? `<div class="dock-agent" style="--ag-color:#ec4899"><img src="assets/agentes/antigravity.png" alt="Equipo" /><span>6 agentes en receso</span></div>`
      : here
          .map(
            (a) => `
            <div class="dock-agent" style="--ag-color:${a.color}" title="${a.name}: ${a.tasks[a.taskIdx]}">
              <img src="${a.img}" alt="${a.name}" />
              <span>${a.tasks[a.taskIdx]}</span>
            </div>`
          )
          .join('');

    const breakHtml = isOnBreak
      ? `<div class="break-overlay"><span>☕ En el Lounge</span></div>`
      : '';

    return `
      <button type="button" class="room-card ${selectedRoom.id === r.id ? 'is-selected' : ''} ${isOnBreak ? 'is-on-break' : ''} ${isLunchParty ? 'is-lunch-party' : ''}" data-room="${r.id}" style="--room-accent:${r.accent}">
        <div class="room-media">
          <img src="${imgSrc}" alt="${r.name}" class="${imgCls}" loading="lazy" />
          <span class="room-badge ${badgeCls}">${badgeText}</span>
          ${breakHtml}
          <div class="room-agents-dock">${dockHtml}</div>
        </div>
        <div class="room-body">
          <div>
            <strong>${isLunchParty ? 'Lounge · ¡Hora del lunch! ☕' : r.name}</strong>
            <small>${isLunchParty ? 'Regresan a sus oficinas en ' + breakSecsLeft + ' s' : r.sub}</small>
          </div>
          <span class="room-arrow">→</span>
        </div>
      </button>`;
  }).join('');

  roomsGrid.querySelectorAll('.room-card').forEach((card) => {
    card.addEventListener('click', () => {
      const r = ROOMS.find((rm) => rm.id === card.dataset.room);
      if (!r) return;
      selectRoom(r);
      liveLog.textContent = `● Área activa: ${r.name}`;
      if (r.features) {
        openProjectModal(r);
      } else if (r.url) {
        window.open(r.url, '_blank', 'noopener');
      }
    });
  });
}

function renderSidebar() {
  const q = searchInput.value.trim().toLowerCase();
  const filtered = AGENTS.filter((a) => {
    const room = ROOMS.find((r) => r.id === a.homeRoom);
    return !q || a.name.toLowerCase().includes(q) || a.role.toLowerCase().includes(q) || room.name.toLowerCase().includes(q);
  });

  agentList.innerHTML = filtered
    .map((a) => {
      const statusText = coffeeMode ? 'Pausa en Ebook & Lounge' : a.tasks[a.taskIdx];
      return `
        <button type="button" class="agent-card ${selectedAgentId === a.id ? 'is-selected' : ''}" data-ag="${a.id}">
          <img src="${a.img}" alt="${a.name}" class="ag-img" />
          <span class="ag-info">
            <strong>${a.name}</strong>
            <small>${statusText}</small>
          </span>
          <span class="ag-status ${coffeeMode ? 'idle' : ''}"></span>
        </button>`;
    })
    .join('');

  agentList.querySelectorAll('.agent-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ag = AGENTS.find((a) => a.id === btn.dataset.ag);
      if (!ag) return;
      selectedAgentId = ag.id;
      const room = ROOMS.find((r) => r.id === (coffeeMode ? 'lounge' : ag.homeRoom));
      if (room) selectRoom(room);
      renderSidebar();
    });
  });

  statWorking.textContent = coffeeMode ? '0' : String(AGENTS.length);
}

const workModeBtn = document.getElementById('workModeBtn');
const coffeeBtn = document.getElementById('coffeeBtn');

function returnToWork() {
  if (breakTimer) {
    clearInterval(breakTimer);
    breakTimer = null;
  }
  coffeeMode = false;
  breakSecsLeft = 0;
  workModeBtn.classList.add('is-active');
  coffeeBtn.classList.remove('is-active');
  liveLog.textContent = '● 6 agentes de vuelta en sus oficinas';
  renderSidebar();
  selectRoom(ROOMS[0]);
}

workModeBtn.addEventListener('click', returnToWork);

coffeeBtn.addEventListener('click', () => {
  if (breakTimer) clearInterval(breakTimer);
  coffeeMode = true;
  breakSecsLeft = 12;
  coffeeBtn.classList.add('is-active');
  workModeBtn.classList.remove('is-active');
  liveLog.textContent = `☕ Receso de lunch — regresan en ${breakSecsLeft}s`;
  renderSidebar();
  selectRoom(ROOMS.find((r) => r.id === 'lounge'));

  breakTimer = setInterval(() => {
    breakSecsLeft -= 1;
    if (breakSecsLeft <= 0) {
      returnToWork();
    } else {
      liveLog.textContent = `☕ Receso de lunch — regresan en ${breakSecsLeft}s`;
      renderRooms();
    }
  }, 1000);
});

searchInput.addEventListener('input', renderSidebar);

setInterval(() => {
  if (coffeeMode) return;
  AGENTS.forEach((a) => { a.taskIdx = (a.taskIdx + 1) % a.tasks.length; });
  renderSidebar();
  renderRooms();
}, 4800);

selectRoom(ROOMS[0]);
renderSidebar();
