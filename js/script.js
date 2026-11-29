// =========================================================================
// 1. DATOS REALES DE TERRENO (PLAZA SOTOMAYOR Y PLAZA DE MAYO)
// Fieles a los registros oficiales de las encuestas en Google Sheets
// Opciones: estudiante, trabajador, turista, jubilado, desempleado
// =========================================================================
const researchData = {
  valparaiso: {
    name: "Plaza Sotomayor · Valparaíso",
    surveys: 96,
    traces: 49,
    archetypes: [
      {
        id: 'estudiante',
        label: 'Estudiante',
        pct: 18,
        count: 17,
        color: '#e24a5b', // Rojo suave
        speed: 'Rápido',
        comfort: 'Incómodo',
        obs: 'Refleja una relación autónoma y funcional con la plaza, donde las fricciones del entorno se sienten con mayor peso cuando interrumpen sus traslados o tiempos de espera. Se mueven alrededor de la plaza, con presencia marcada de grupos grandes de estudiantes.',
        topDiff: 'Dificultad para cruzar las calles',
        desc: 'En ambas plazas es un perfil con presencia constante en los alrededores, ligado a desplazamientos frecuentes. La gran diferencia está en cómo se hace visible esa experiencia, mientras que en Plaza Sotomayor aparecen respuestas más variadas respecto a los traslados, en Plaza de Mayo destaca por su alta participación y por señalar con claridad los puntos de cruce y esquinas con dificultades recurrentes.',
        motives: [
          { name: 'Tránsito de paso/conexión', count: 6, pct: 35 },
          { name: 'Espera', count: 6, pct: 35 },
          { name: 'Turismo', count: 4, pct: 24 },
          { name: 'Trámites', count: 1, pct: 6 },
          { name: 'Comercio', count: 0, pct: 0 }
        ]
      },
      {
        id: 'trabajador',
        label: 'Trabajador',
        pct: 66,
        count: 63,
        color: '#f28e4b', // Naranja suave
        speed: 'Rápido',
        comfort: 'Cómodo a regular',
        obs: 'Se hace visible cómo la exigencia de cumplir horarios o gestiones cotidianas vuelve más evidentes los obstáculos de circulación o incomodidad en el espacio público. Fueron quienes cruzaron la plaza más rápido y con menor tiempo de contemplación, marcados por la urgencia de llegar a tiempo.',
        topDiff: 'Tránsito de vehículos',
        desc: 'Concentra una parte importante de los registros, con respuestas repartidas entre varios motivos de recorrido y una marcada presencia de traslados en micro y auto particular.',
        motives: [
          { name: 'Trámites', count: 22, pct: 35 },
          { name: 'Turismo', count: 18, pct: 29 },
          { name: 'Tránsito de paso/conexión', count: 9, pct: 14 },
          { name: 'Espera', count: 8, pct: 13 },
          { name: 'Comercio', count: 6, pct: 9 }
        ]
      },
      {
        id: 'turista',
        label: 'Turista',
        pct: 25,
        count: 24,
        color: '#62b07c', // Verde suave
        speed: 'Lento',
        comfort: 'Muy cómodo',
        obs: 'Este grupo experimenta la plaza desde el descubrimiento y el recorrido visual, por lo que los problemas del entorno impactan directamente en cómo perciben y disfrutan el lugar. Eran quienes más tiempo dedicaban a contemplar y permanecer en el sector.',
        topDiff: 'Falta de señalización u orientación',
        desc: 'Quienes recorren por Turismo, llegan tanto en auto como a pie, reportando fricciones ligadas a la orientación y señalización del sector.',
        motives: [
          { name: 'Turismo', count: 24, pct: 100 },
          { name: 'Tránsito de paso/conexión', count: 0, pct: 0 },
          { name: 'Espera', count: 0, pct: 0 },
          { name: 'Trámites', count: 0, pct: 0 },
          { name: 'Comercio', count: 0, pct: 0 }
        ]
      },
      {
        id: 'jubilado',
        label: 'Jubilado',
        pct: 11,
        count: 11,
        color: '#9f82c4', // Lila suave
        speed: 'Medio',
        comfort: 'Incómodo',
        obs: 'Este perfil pone en primer plano las condiciones físicas y de accesibilidad de la plaza, mostrando qué tan difícil resulta recorrer el espacio para un ritmo más pausado. En el levantamiento destacaron por caminar con mayor precaución y estar atentos a dónde pisaban.',
        topDiff: 'Cantidad de personas en las veredas',
        desc: 'Las personas mayores o jubiladas aparecen con motivos ligados a trámites y paseo, con evaluaciones de desplazamiento exigentes y sensibilidad ante las condiciones de las veredas y cruces.',
        motives: [
          { name: 'Tránsito de paso/conexión', count: 4, pct: 36 },
          { name: 'Espera', count: 3, pct: 27 },
          { name: 'Turismo', count: 2, pct: 18 },
          { name: 'Trámites', count: 2, pct: 18 },
          { name: 'Comercio', count: 0, pct: 0 }
        ]
      },
      {
        id: 'desempleado',
        label: 'Desempleado',
        pct: 5,
        count: 5,
        color: '#f0c652', // Amarillo suave
        speed: 'Lento',
        comfort: 'Cómodo',
        obs: 'Este grupo permite ampliar la comprensión de quienes ocupan la plaza fuera de una rutina laboral formal. Aunque varía según cada persona, en general su presencia se acercó más a la calma que se percibía en el sector.',
        topDiff: 'Falta de espacio para caminar',
        desc: 'Están asociados a tránsito de paso y trámites, con percepciones variadas sobre la comodidad para moverse y orientarse en el sector.',
        motives: [
          { name: 'Tránsito de paso/conexión', count: 4, pct: 80 },
          { name: 'Trámites', count: 1, pct: 20 },
          { name: 'Espera', count: 0, pct: 0 },
          { name: 'Turismo', count: 0, pct: 0 },
          { name: 'Comercio', count: 0, pct: 0 }
        ]
      }
    ]
  },
  buenosaires: {
    name: "Plaza de Mayo · Buenos Aires",
    surveys: 40,
    traces: 47,
    archetypes: [
      {
        id: 'estudiante',
        label: 'Estudiante',
        pct: 30,
        count: 12,
        color: '#e24a5b',
        speed: 'Rápido',
        comfort: 'Regular',
        obs: 'Aparece como el perfil más participativo y el que más dificultades marca. Al moverse a diario entre centros educativos cercanos y la plaza, acumula fricciones repetidas que se vuelven desgastantes.',
        topDiff: 'Dificultad para cruzar las calles',
        desc: 'Destaca por una presencia muy activa en respuestas vinculadas a trámites y paseo a pie, señalando con frecuencia las esquinas y los cruces como puntos sensibles.',
        motives: [
          { name: 'Trámites', count: 7, pct: 58 },
          { name: 'Turismo', count: 4, pct: 33 },
          { name: 'Tránsito de paso/conexión', count: 1, pct: 9 },
          { name: 'Espera', count: 0, pct: 0 },
          { name: 'Comercio', count: 0, pct: 0 }
        ]
      },
      {
        id: 'trabajador',
        label: 'Trabajador',
        pct: 38,
        count: 15,
        color: '#f28e4b',
        speed: 'Rápido',
        comfort: 'Cómodo',
        obs: 'Se muestra marcado por el apuro constante al entrar, salir o ir a colación hacia sus centros de trabajo. En las encuestas, 15 personas se desempeñan como trabajadores dependientes, con calificaciones de cruce que varían según el punto exacto de la plaza.',
        topDiff: 'Tránsito de vehículos',
        desc: 'Mantiene el foco en el desplazamiento diario y los motivos prácticos, con calificaciones de cruce que van desde lo crítico hasta lo favorable según el punto exacto de la plaza.',
        motives: [
          { name: 'Turismo', count: 10, pct: 67 },
          { name: 'Trámites', count: 3, pct: 20 },
          { name: 'Espera', count: 1, pct: 7 },
          { name: 'Tránsito de paso/conexión', count: 1, pct: 6 },
          { name: 'Comercio', count: 0, pct: 0 }
        ]
      },
      {
        id: 'turista',
        label: 'Turista',
        pct: 50,
        count: 20,
        color: '#62b07c',
        speed: 'Lento',
        comfort: 'Muy cómodo',
        obs: 'Destaca por ser el motivo mayoritario en Plaza de Mayo (20 personas encuestadas, equivalente al 50%). Combina recorridos a pie y en transporte público con el motivo de paseo, haciendo visible cómo la circulación peatonal y los cruces vehiculares condicionan su estadía.',
        topDiff: 'Tiempos de espera para cruzar',
        desc: 'Combina recorridos a pie y en transporte público con el motivo de paseo, haciendo visible cómo la circulación peatonal y los cruces vehiculares condicionan su recorrido.',
        motives: [
          { name: 'Turismo', count: 20, pct: 100 },
          { name: 'Tránsito de paso/conexión', count: 0, pct: 0 },
          { name: 'Espera', count: 0, pct: 0 },
          { name: 'Trámites', count: 0, pct: 0 },
          { name: 'Comercio', count: 0, pct: 0 }
        ]
      },
      {
        id: 'jubilado',
        label: 'Jubilado',
        pct: 13,
        count: 5,
        color: '#9f82c4',
        speed: 'Medio',
        comfort: 'Cómodo',
        obs: 'A diferencia de Plaza Sotomayor, aquí apenas aparecen quejas por veredas o calzadas gracias a una infraestructura mejor mantenida, pero sí cobra peso la atención puesta en la dinámica del entorno.',
        topDiff: 'Cantidad de personas en las esquinas',
        desc: 'Muestra un contraste interesante entre evaluaciones favorables de comodidad para transitar por el sector y la atención puesta en el entorno.',
        motives: [
          { name: 'Turismo', count: 2, pct: 40 },
          { name: 'Tránsito de paso/conexión', count: 1, pct: 20 },
          { name: 'Espera', count: 1, pct: 20 },
          { name: 'Trámites', count: 1, pct: 20 },
          { name: 'Comercio', count: 0, pct: 0 }
        ]
      },
      {
        id: 'desempleado',
        label: 'Desempleado',
        pct: 7,
        count: 3,
        color: '#f0c652',
        speed: 'Lento',
        comfort: 'Cómodo',
        obs: 'Es un perfil de baja presencia numérica en las encuestas, pero relevante como contrapunto frente a los desplazamientos apurados, aportando una lectura distinta al no responder a una rutina fija.',
        topDiff: 'Espacio para caminar',
        desc: 'Es un perfil de baja presencia numérica en las encuestas, pero relevante como contrapunto frente a los desplazamientos apurados.',
        motives: [
          { name: 'Comercio', count: 2, pct: 67 },
          { name: 'Espera', count: 1, pct: 33 },
          { name: 'Tránsito de paso/conexión', count: 0, pct: 0 },
          { name: 'Trámites', count: 0, pct: 0 },
          { name: 'Turismo', count: 0, pct: 0 }
        ]
      }
    ]
  }
};

// Textos específicos solicitados para el filtro "Todos los datos juntos"
const combinedTexts = {
  estudiante: 'En ambos lugares es un perfil clave en el movimiento cotidiano alrededor de la plaza. En la Plaza Sotomayor hay respuestas más variadas, por lo que el perfil queda fuera de un encasillamiento, mientras que en la Plaza de Mayo las respuestas se asocian con mayor fuerza a trámites y dificultades en puntos de cruce específicos.',
  trabajador: 'En ambas plazas es uno de los grupos más visibles y con mayor diversidad de medios de transporte y motivos de recorrido, reflejando una rutina global.',
  turista: 'En ambos casos el motivo de paseo convive con el tránsito cotidiano de la ciudad y con dudas al cruzar o circular. En la Plaza Sotomayor resalta más el cruce con la falta de señalización y el contexto del entorno, mientras que en Plaza de Mayo destaca el peso del flujo peatonal y vehicular en las calles.',
  jubilado: 'En Plaza Sotomayor el estado de veredas, calles y cruces pesa de forma más directa sobre la comodidad y la seguridad percibida, mientras que en Plaza de Mayo la infraestructura interior más cuidada suaviza esa fricción, dejando el foco en la dinámica del entorno.',
  desempleado: 'En ambos contextos tiene un peso numérico menor frente a los perfiles activos, pero aporta una lectura distinta al no responder a una rutina fija.'
};

const allMotives = [
  'Tránsito de paso/conexión',
  'Trámites',
  'Turismo',
  'Espera',
  'Comercio'
];

// =========================================================================
// 2. ESTADO GLOBAL DE LA APLICACIÓN
// =========================================================================
const TOTAL_SCREENS = 3;
const MAIN_FONT = '"Plus Jakarta Sans", system-ui, sans-serif';

let currentScreen = 1;
let currentScreenPos = 1.0; // Interpolación continua: 1.0 -> 2.0 -> 3.0
let targetScreenPos = 1.0;

// Filtros de Pantalla 3: 'valparaiso', 'ambos', 'buenosaires'
let currentS3Mode = 'valparaiso';
let targetS3Blend = 0.0;
let currentS3Blend = 0.0;

let selectedArchetypeId = 'estudiante';
let timeTick = 0;

let hoveredCity = null;
let hoveredArchetypeId = null;
let s2HoveredParticle = null;
let s3HoveredClusterId = null;
let constellationHitTargets = [];

// =========================================================================
// 3. GENERACIÓN UNIFICADA DE PARTÍCULAS CONTINUAS (136 PARTÍCULAS REALES)
// Chile (96 encuestas) + Argentina (40 encuestas)
// Los mismos círculos vuelan y se reordenan en cada pantalla
// =========================================================================
const groupDirections = [
  { vx: 0, vy: -1 },       // Rojo (Estudiante): sube
  { vx: 1, vy: 0 },        // Naranja (Trabajador): va hacia la derecha
  { vx: 0, vy: 1 },        // Verde (Turista): baja
  { vx: -1, vy: 0 },       // Lila (Jubilado): va hacia la izquierda
  { vx: 0.72, vy: -0.72 }  // Amarillo (Desempleado): sube en diagonal
];

function buildMasterParticles() {
  const particles = [];

  // Distribución proporcional para Valparaíso (96 círculos exactos según encuestas)
  const valpoDistribution = [
    { archIndex: 1, count: 50 }, // Trabajador (mayoría destacada en Valparaíso)
    { archIndex: 2, count: 19 }, // Turista
    { archIndex: 0, count: 14 }, // Estudiante
    { archIndex: 3, count: 9 },  // Jubilado
    { archIndex: 4, count: 4 }   // Desempleado
  ];

  // Distribución proporcional para Buenos Aires (40 círculos exactos según encuestas)
  const baDistribution = [
    { archIndex: 2, count: 18 }, // Turista (mayoría destacada en Plaza de Mayo, 50%)
    { archIndex: 1, count: 11 }, // Trabajador (38%)
    { archIndex: 0, count: 7 },  // Estudiante (30%)
    { archIndex: 3, count: 3 },  // Jubilado (13%)
    { archIndex: 4, count: 1 }   // Desempleado (7%)
  ];

  let pId = 0;

  function addCityParticles(cityKey, distList, totalCount) {
    const archetypes = researchData[cityKey].archetypes;
    let localIdx = 0;

    distList.forEach((groupItem) => {
      const arch = archetypes[groupItem.archIndex];
      // La mayoría en Valparaíso es Trabajador (66%); la mayoría en Plaza de Mayo es Turista (50%)
      const isMajority = (cityKey === 'valparaiso' && arch.id === 'trabajador') ||
                         (cityKey === 'buenosaires' && arch.id === 'turista');
      const defaultAlpha = isMajority ? 1.0 : 0.38;

      for (let k = 0; k < groupItem.count; k++) {
        pId++;
        localIdx++;

        const seed1 = Math.sin(pId * 17.31 + 1.7) * 43758.5453;
        const r1 = seed1 - Math.floor(seed1);
        const seed2 = Math.sin(pId * 59.13 + 3.9) * 43758.5453;
        const r2 = seed2 - Math.floor(seed2);
        const seed3 = Math.sin(pId * 83.77 + 7.1) * 43758.5453;
        const r3 = seed3 - Math.floor(seed3);

        const freeSpeed = 0.00095 + r2 * 0.0013;
        const clusterAngle = r1 * Math.PI * 2;
        const clusterDist = Math.pow(r2, 0.62);

        const spiralAngle = localIdx * 2.39996 + groupItem.archIndex;
        const distRatio = Math.sqrt((k + 0.5) / groupItem.count);

        particles.push({
          id: `${cityKey}-${localIdx}`,
          cityKey,
          archetype: arch,
          groupIndex: groupItem.archIndex,

          // Parámetros Pantalla 1
          freeX: r1,
          freeY: r2,
          freeSpeed,
          swayAmp: 0.00014 + r1 * 0.00018,
          swayFreq: 0.009 + r3 * 0.012,
          phase: r1 * Math.PI * 2,
          fadePhase: r2 * Math.PI * 2,
          fadeSpeed: 0.015 + r3 * 0.015,
          freeRadius: 3.5 + r3 * 13,
          maxAlpha: 0.45 + r1 * 0.35,

          // Parámetros Pantalla 2
          normX: Math.cos(clusterAngle) * clusterDist,
          normY: Math.sin(clusterAngle) * clusterDist,
          baseRadius: 3.8 + r3 * 4.4,
          defaultAlpha,
          speedFloat: 0.018 + r2 * 0.022,

          // Parámetros Pantalla 3
          spiralAngle,
          distRatio,

          // Variables dinámicas
          currentScale: 1.0,
          currentAlpha: defaultAlpha,
          currentX: 0,
          currentY: 0,
          currentRadius: 4.0
        });
      }
    });
  }

  addCityParticles('valparaiso', valpoDistribution, 96);
  addCityParticles('buenosaires', baDistribution, 40);

  return particles;
}

const masterParticles = buildMasterParticles();

// =========================================================================
// 4. NAVEGACIÓN Y SINCRONIZACIÓN ENTRE PANTALLAS
// =========================================================================
function goToScreen(num) {
  currentScreen = num;
  targetScreenPos = num;

  if (num !== 3) closeS3DetailModal();
  if (num !== 2) hideS2Tooltip();

  document.querySelectorAll('.slide-screen').forEach((sec, idx) => {
    const isTarget = idx + 1 === num;
    sec.classList.toggle('active', isTarget);
    if (isTarget) {
      sec.style.opacity = '0';
      sec.style.transform = 'scale(0.98) translateY(4px)';
      setTimeout(() => {
        sec.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)';
        sec.style.opacity = '1';
        sec.style.transform = 'scale(1) translateY(0)';
      }, 20);
    }
  });

  const header = document.getElementById('global-header');
  const sideNav = document.getElementById('side-nav');
  const footer = document.getElementById('global-footer');
  const arrowIcon = document.getElementById('footer-arrow-icon');
  const mainStage = document.getElementById('main-stage');

  if (num === 1) {
    if (header) header.classList.add('opacity-0', 'pointer-events-none');
    if (sideNav) sideNav.classList.add('opacity-0', 'pointer-events-none');
    if (footer) footer.classList.add('opacity-0');
  } else {
    if (header) header.classList.remove('opacity-0', 'pointer-events-none');
    if (sideNav) sideNav.classList.remove('opacity-0', 'pointer-events-none');
    if (footer) footer.classList.remove('opacity-0');
  }

  document.querySelectorAll('.side-nav-btn').forEach((btn) => {
    const s = parseInt(btn.dataset.screen, 10);
    const label = btn.querySelector('span:first-child');
    const badge = btn.querySelector('span:last-child');
    const hoverBase = 'bg-wire-panel/90 border border-wire-border px-2.5 py-0.5 rounded-full shadow-xs opacity-0 translate-x-1 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200';
    if (s === num) {
      if (label) label.className = `text-[11px] text-wire-ink font-semibold ${hoverBase}`;
      if (badge) badge.className = 'w-7 h-7 rounded-full border border-wire-ink bg-wire-ink text-white text-[11px] font-semibold flex items-center justify-center transition';
    } else {
      if (label) label.className = `text-[11px] text-wire-muted group-hover:text-wire-ink ${hoverBase}`;
      if (badge) badge.className = 'w-7 h-7 rounded-full border border-wire-border bg-wire-panel text-wire-muted group-hover:text-wire-ink group-hover:border-wire-ink text-[11px] flex items-center justify-center transition';
    }
  });

  if (arrowIcon) {
    arrowIcon.style.transform = num === TOTAL_SCREENS ? 'rotate(180deg)' : 'rotate(0deg)';
  }
}

function nextScreen() {
  const next = currentScreen >= TOTAL_SCREENS ? 1 : currentScreen + 1;
  goToScreen(next);
}

// =========================================================================
// 5. PANTALLA 3: FILTROS CLICKEABLES, MODAL DE DETALLE Y LÍNEAS REALES
// =========================================================================
function selectScreen3Territory(mode) {
  currentS3Mode = mode;
  let targetBlend = 0.0;
  if (mode === 'valparaiso') targetBlend = 0.0;
  else if (mode === 'ambos') targetBlend = 0.5;
  else if (mode === 'buenosaires') targetBlend = 1.0;
  targetS3Blend = targetBlend;

  const tabValpo = document.getElementById('s3-tab-valpo');
  const tabAmbos = document.getElementById('s3-tab-ambos');
  const tabBa = document.getElementById('s3-tab-ba');

  const activeClasses = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-[12.5px] font-bold transition-all duration-200 bg-wire-ink text-white shadow-xs cursor-pointer';
  const inactiveClasses = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-[12.5px] font-bold transition-all duration-200 text-wire-muted hover:text-wire-ink hover:bg-wire-card cursor-pointer';

  if (tabValpo) tabValpo.className = mode === 'valparaiso' ? activeClasses : inactiveClasses;
  if (tabAmbos) tabAmbos.className = mode === 'ambos' ? activeClasses : inactiveClasses;
  if (tabBa) tabBa.className = mode === 'buenosaires' ? activeClasses : inactiveClasses;

  // Actualiza inmediatamente la ventana abierta con los datos del nuevo territorio (sin quedarse pegada)
  updateScreen3ModalIfOpen(targetBlend);
}

function openS3DetailModal(arch) {
  const modal = document.getElementById('s3-detail-modal');
  if (!modal) return;

  selectedArchetypeId = arch.id;

  const dot = document.getElementById('s3-color-dot');
  if (dot) dot.style.backgroundColor = arch.color;

  const title = document.getElementById('s3-title');
  if (title) title.innerText = arch.label;
  
  // En General solo mostrar la suma final solicitada (sin desglose de texto extra)
  const countTag = document.getElementById('s3-count-tag');
  if (countTag) {
    countTag.innerText = `${arch.count} personas`;
  }

  const desc = document.getElementById('s3-desc');
  if (desc) desc.innerText = arch.desc;

  const topDiff = document.getElementById('s3-top-diff');
  if (topDiff) topDiff.innerText = arch.topDiff;

  const motivesList = document.getElementById('s3-motives-list');
  if (motivesList) {
    motivesList.innerHTML = '';
    arch.motives.forEach((m) => {
      // Genera la barra original de 25 puntitos (cada punto = 4%)
      const dotsCount = Math.max(1, Math.round(m.pct / 4));
      let dotsHtml = '';
      for (let i = 0; i < 25; i++) {
        const active = i < dotsCount;
        dotsHtml += `<span class="inline-block w-1.5 h-1.5 rounded-full ${active ? '' : 'opacity-20'}" style="background:${active ? arch.color : '#94a3b8'};"></span>`;
      }

      motivesList.innerHTML += `
        <div class="group bg-wire-card/85 hover:bg-white border border-wire-border/60 hover:border-wire-ink/20 px-2 py-1 rounded-lg cursor-pointer transition-all duration-150">
          <div class="flex items-center justify-between text-xs">
            <span class="text-wire-ink font-medium">${m.name}</span>
            <span class="text-xs font-bold text-wire-muted/80 group-hover:hidden transition select-none">›</span>
            <span class="hidden group-hover:inline font-bold text-[11px]" style="color:${arch.color}">${m.count} pers. (${m.pct}%)</span>
          </div>
          <div class="hidden group-hover:flex items-center justify-between gap-0.5 mt-0.5 pt-0.5 border-t border-wire-border/30">
            ${dotsHtml}
          </div>
        </div>
      `;
    });
  }

  modal.classList.remove('hidden');
}

function closeS3DetailModal() {
  const modal = document.getElementById('s3-detail-modal');
  if (modal) modal.classList.add('hidden');
}

function updateScreen3ModalIfOpen(blendValue) {
  const modal = document.getElementById('s3-detail-modal');
  if (!modal || modal.classList.contains('hidden')) return;

  const blendToUse = blendValue !== undefined ? blendValue : targetS3Blend;
  const blended = computeBlendedArchetypes(blendToUse);
  const activeArch = blended.find((a) => a.id === selectedArchetypeId) || blended[0];
  openS3DetailModal(activeArch);
}

function computeBlendedArchetypes(blend) {
  const valpo = researchData.valparaiso;
  const baires = researchData.buenosaires;

  return valpo.archetypes.map((archV, idx) => {
    const archB = baires.archetypes[idx];

    let interpPct, interpCount;
    if (blend === 0) {
      interpPct = archV.pct;
      interpCount = archV.count;
    } else if (blend === 1) {
      interpPct = archB.pct;
      interpCount = archB.count;
    } else {
      // General: Suma total de todas las respuestas reales juntas (136 encuestas)
      interpCount = archV.count + archB.count;
      interpPct = Math.round((interpCount / 136) * 100);
    }

    let currentDesc = '';
    if (blend === 0) {
      currentDesc = archV.desc;
    } else if (blend === 1) {
      currentDesc = archB.desc;
    } else {
      currentDesc = combinedTexts[archV.id] || archV.desc;
    }

    const blendedMotives = allMotives.map((mName) => {
      const mV = archV.motives.find((m) => m.name === mName) || { count: 0, pct: 0 };
      const mB = archB.motives.find((m) => m.name === mName) || { count: 0, pct: 0 };

      let count, pct;
      if (blend === 0) {
        count = mV.count;
        pct = mV.pct;
      } else if (blend === 1) {
        count = mB.count;
        pct = mB.pct;
      } else {
        // Suma exacta de respuestas por motivo en ambos lugares
        count = mV.count + mB.count;
        pct = interpCount > 0 ? Math.round((count / interpCount) * 100) : 0;
      }
      return { name: mName, count, pct };
    });

    return {
      id: archV.id,
      label: archV.label,
      baseLabel: archV.label,
      pct: interpPct,
      count: interpCount,
      countValpo: archV.count,
      countBa: archB.count,
      pctChile: archV.pct,
      pctArg: archB.pct,
      color: archV.color,
      speed: blend > 0.5 ? archB.speed : archV.speed,
      topDiff: blend > 0.5 ? archB.topDiff : archV.topDiff,
      desc: currentDesc,
      motives: blendedMotives
    };
  });
}

// =========================================================================
// 6. TOOLTIP DE PANTALLA 02 (OBSERVACIONES DE CAMPO, EVALUACIÓN Y SOLO %)
// =========================================================================
function showS2ParticleTooltip(p, clientX, clientY) {
  const tip = document.getElementById('s2-hover-tooltip');
  const wrapper = document.getElementById('s2-masses-wrapper');
  if (!tip || !wrapper) return;

  const arch = p.archetype;

  // Solo porcentaje (sin cantidad de encuestados, según lo pedido)
  const badgeEl = document.getElementById('s2-tip-badge');
  badgeEl.innerText = `${arch.pct}%`;
  badgeEl.style.backgroundColor = arch.color;

  const cityEl = document.getElementById('s2-tip-city');
  cityEl.innerText = p.cityKey === 'valparaiso' ? 'Plaza Sotomayor' : 'Plaza de Mayo';

  document.getElementById('s2-tip-title').innerText = arch.label;
  document.getElementById('s2-tip-desc').innerText = arch.obs;
  document.getElementById('s2-tip-speed').innerText = arch.speed;
  document.getElementById('s2-tip-comfort').innerText = arch.comfort;

  tip.classList.remove('hidden');

  const rect = wrapper.getBoundingClientRect();
  const tipW = tip.offsetWidth || 300;
  const tipH = tip.offsetHeight || 180;

  let left = clientX - rect.left;
  let top = clientY - rect.top;

  left = left > rect.width * 0.55 ? left - tipW - 14 : left + 16;
  left = Math.max(12, Math.min(rect.width - tipW - 12, left));
  top = Math.max(12, Math.min(rect.height - tipH - 12, top - tipH * 0.4));

  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function hideS2Tooltip() {
  const tip = document.getElementById('s2-hover-tooltip');
  if (tip) tip.classList.add('hidden');
  s2HoveredParticle = null;
}

// =========================================================================
// 7. COREOGRAFÍA CONTINUA DE PARTÍCULAS EN EL LIENZO MAESTRO
// =========================================================================
function drawMasterCanvas(t) {
  const canvas = document.getElementById('ambient-circles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Interpolación entre pantallas (1.0 -> 2.0 -> 3.0) un poco más lenta y fluida
  currentScreenPos += (targetScreenPos - currentScreenPos) * 0.045;
  if (Math.abs(targetScreenPos - currentScreenPos) < 0.001) {
    currentScreenPos = targetScreenPos;
  }

  // Interpolación suave del filtro de territorio en Pantalla 3
  currentS3Blend += (targetS3Blend - currentS3Blend) * 0.09;
  if (Math.abs(targetS3Blend - currentS3Blend) < 0.001) {
    currentS3Blend = targetS3Blend;
  }

  // Anclas espaciales para Pantalla 2 (Masa comparativa)
  // Ubicadas MÁS ABAJO para no topar con el texto y manteniendo margen holgado con la flecha
  const leftCx = w * 0.28;
  const rightCx = w * 0.72;
  const s2CenterY = Math.max(h * 0.77, 460);
  const spreadValpoX = Math.min(w * 0.17, 195);
  const spreadValpoY = Math.min(h * 0.14, 84);
  const spreadBaX = Math.min(w * 0.14, 155);
  const spreadBaY = Math.min(h * 0.12, 72);

  // Anclas espaciales para Pantalla 3 (Constelaciones de 5 perfiles)
  // Bajadas para no chocar jamás con el texto superior y extendidas a lo ancho
  const s3Anchors = [
    { x: w * 0.12, y: h * 0.42 }, // 0: Estudiante
    { x: w * 0.38, y: h * 0.44 }, // 1: Trabajador
    { x: w * 0.14, y: h * 0.75 }, // 2: Turista
    { x: w * 0.41, y: h * 0.77 }, // 3: Jubilado
    { x: w * 0.26, y: h * 0.58 }  // 4: Desempleado
  ];

  // Nodos de motivos de recorrido extendidos a la derecha y bajados armónicamente
  const motiveAnchors = allMotives.map((mName, idx) => ({
    name: mName,
    x: w * 0.75,
    y: h * (0.38 + idx * 0.105)
  }));

  const blendedArchetypes = computeBlendedArchetypes(currentS3Blend);

  // -----------------------------------------------------------------------
  // A. ELEMENTOS DE FONDO DE PANTALLA 02 (Títulos comparativos bien abajo)
  // -----------------------------------------------------------------------
  const s2Alpha = Math.max(0, 1 - Math.abs(currentScreenPos - 2.0) * 1.6);
  if (s2Alpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = s2Alpha;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    const titleValpoY = s2CenterY - spreadValpoY - 24;
    ctx.fillStyle = '#0f172a';
    ctx.font = `700 13px ${MAIN_FONT}`;
    ctx.fillText('CHILE · PLAZA SOTOMAYOR', leftCx, titleValpoY);
    ctx.fillStyle = '#64748b';
    ctx.font = `500 11.5px ${MAIN_FONT}`;
    ctx.fillText('96 encuestas · 49 trazos', leftCx, titleValpoY + 16);

    const titleBaY = s2CenterY - spreadBaY - 24;
    ctx.fillStyle = '#0f172a';
    ctx.font = `700 13px ${MAIN_FONT}`;
    ctx.fillText('ARGENTINA · PLAZA DE MAYO', rightCx, titleBaY);
    ctx.fillStyle = '#64748b';
    ctx.font = `500 11.5px ${MAIN_FONT}`;
    ctx.fillText('40 encuestas · 47 trazos', rightCx, titleBaY + 16);

    ctx.restore();
  }

  // -----------------------------------------------------------------------
  // B. ELEMENTOS DE FONDO DE PANTALLA 03 (Líneas reales por persona y motivos)
  // -----------------------------------------------------------------------
  const s3Alpha = Math.max(0, (currentScreenPos - 2.0) * 1.25);
  if (s3Alpha > 0.02) {
    ctx.save();
    ctx.globalAlpha = Math.min(1, s3Alpha);

    const activeArch = blendedArchetypes.find((a) => a.id === selectedArchetypeId) || blendedArchetypes[0];
    const activeAnchor = s3Anchors[blendedArchetypes.findIndex((a) => a.id === activeArch.id)];
    const activeBaseRadius = 26 + activeArch.pct * 1.25;

    // CANTIDAD REAL DE LÍNEAS HACIA CADA MOTIVO
    // Naciendo JUSTO en el borde exterior del círculo (no por dentro)
    activeArch.motives.forEach((m) => {
      if (m.count > 0 && activeAnchor) {
        const target = motiveAnchors.find((ma) => ma.name === m.name);
        if (target) {
          const lineCount = m.count;

          for (let k = 0; k < lineCount; k++) {
            const spreadRatio = lineCount > 1 ? (k / (lineCount - 1) - 0.5) : 0;
            const baseAngle = Math.atan2(target.y - activeAnchor.y, target.x - activeAnchor.x);
            const angleFan = spreadRatio * 0.38;
            const startAngle = baseAngle + angleFan;

            // Nace exactamente en el borde del círculo (+ 8px para rebasar el anillo exterior)
            const startX = activeAnchor.x + Math.cos(startAngle) * (activeBaseRadius + 8);
            const startY = activeAnchor.y + Math.sin(startAngle) * (activeBaseRadius + 8);

            const targetSpread = spreadRatio * Math.min(24, lineCount * 1.5);
            const targetY = target.y + targetSpread;

            const cp1x = startX + (target.x - startX) * 0.4;
            const cp1y = startY + Math.sin(t * 0.025 + k * 0.4) * 3.5;
            const cp2x = startX + (target.x - startX) * 0.72;
            const cp2y = targetY + Math.cos(t * 0.02 + k * 0.4) * 2.5;

            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, target.x, targetY);

            ctx.strokeStyle = activeArch.color;
            const lineAlpha = Math.max(0.28, Math.min(0.8, 3.8 / Math.sqrt(lineCount))) * s3Alpha;
            ctx.globalAlpha = lineAlpha;
            ctx.lineWidth = 1.35;
            ctx.stroke();
          }
        }
      }
    });

    // Nodos y títulos de motivos a la derecha (centrados y despegados del menú)
    // En la parte principal SOLO aparece el motivo (sin porcentaje ni cantidad de personas)
    motiveAnchors.forEach((ma) => {
      const matchedMotive = activeArch.motives.find((m) => m.name === ma.name && m.count > 0);
      const isConnected = Boolean(matchedMotive);

      ctx.beginPath();
      ctx.arc(ma.x, ma.y, isConnected ? 6.5 : 4, 0, Math.PI * 2);
      ctx.fillStyle = isConnected ? activeArch.color : '#cbd5e1';
      ctx.fill();

      ctx.fillStyle = isConnected ? '#0f172a' : '#64748b';
      ctx.font = isConnected ? `700 12.5px ${MAIN_FONT}` : `500 12px ${MAIN_FONT}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      // Solo el nombre del motivo, sin conteo ni porcentaje
      ctx.fillText(ma.name, ma.x + 14, ma.y);
    });

    ctx.restore();
  }

  // -----------------------------------------------------------------------
  // C. DIBUJO Y REORDENAMIENTO DE LAS 136 PARTÍCULAS
  // -----------------------------------------------------------------------
  const isS2Interactive = Math.abs(currentScreenPos - 2.0) < 0.35;

  masterParticles.forEach((p) => {
    // 1. Posición en Pantalla 1 (flujo rápido continuo)
    const dir = groupDirections[p.groupIndex];
    const sway = Math.sin(t * p.swayFreq + p.phase) * p.swayAmp;
    p.freeX += dir.vx * p.freeSpeed + (-dir.vy) * sway;
    p.freeY += dir.vy * p.freeSpeed + dir.vx * sway;

    if (p.freeX > 1.05) p.freeX = -0.05;
    if (p.freeX < -0.05) p.freeX = 1.05;
    if (p.freeY > 1.05) p.freeY = -0.05;
    if (p.freeY < -0.05) p.freeY = 1.05;

    const pulseFade = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * p.fadeSpeed + p.fadePhase));
    const x1 = p.freeX * w;
    const y1 = p.freeY * h;
    const r1 = p.freeRadius * pulseFade;
    const a1 = p.maxAlpha * pulseFade;

    // 2. Posición en Pantalla 2 (Nubes comparativas bien abajo del texto)
    const isValpo = p.cityKey === 'valparaiso';
    const cx2 = isValpo ? leftCx : rightCx;
    const sx2 = isValpo ? spreadValpoX : spreadBaX;
    const sy2 = isValpo ? spreadValpoY : spreadBaY;
    const floatX = Math.cos(t * p.speedFloat + p.phase) * 2.4;
    const floatY = Math.sin(t * p.speedFloat + p.phase) * 2.4;
    const x2 = cx2 + p.normX * sx2 + floatX;
    const y2 = s2CenterY + p.normY * sy2 + floatY;

    // Interacción grupal al hacer hover en Pantalla 2
    let targetScale = 1.0;
    let targetAlpha = p.defaultAlpha;

    if (isS2Interactive && hoveredCity && hoveredArchetypeId) {
      if (p.cityKey === hoveredCity && p.archetype.id === hoveredArchetypeId) {
        targetScale = 2.25;
        targetAlpha = 1.0;
      } else if (p.cityKey === hoveredCity) {
        targetScale = 0.92;
        targetAlpha = Math.max(0.18, p.defaultAlpha * 0.45);
      }
    }
    p.currentScale += (targetScale - p.currentScale) * 0.2;
    p.currentAlpha += (targetAlpha - p.currentAlpha) * 0.2;

    const r2 = p.baseRadius * p.currentScale;
    const a2 = p.currentAlpha;

    // 3. Posición en Pantalla 3 (Constelaciones de perfiles sin bordes internos)
    const archBlend = blendedArchetypes[p.groupIndex];
    const anchor3 = s3Anchors[p.groupIndex];
    const baseClusterRadius = 26 + archBlend.pct * 1.25;
    const isS3Selected = archBlend.id === selectedArchetypeId;
    const wobble = Math.sin(p.spiralAngle * 3 + t * 0.04) * 3.5;
    const rSpiral = p.distRatio * baseClusterRadius + wobble;
    const x3 = anchor3.x + Math.cos(p.spiralAngle) * rSpiral;
    const y3 = anchor3.y + Math.sin(p.spiralAngle) * rSpiral;
    const r3 = (1 - p.distRatio * 0.52) * (isS3Selected ? 4.2 : 3.2);
    const a3 = isS3Selected ? (0.45 + (1 - p.distRatio) * 0.55) : 0.38;

    // 4. Interpolación suave de vuelo y zoom entre pantallas
    let px, py, pr, pa;

    if (currentScreenPos <= 2.0) {
      const prog = Math.max(0, Math.min(1, currentScreenPos - 1.0));
      const ease = prog * prog * (3 - 2 * prog);
      const arcLift = Math.sin(prog * Math.PI) * (isValpo ? -32 : 32);

      px = x1 * (1 - ease) + x2 * ease;
      py = y1 * (1 - ease) + y2 * ease + arcLift;
      pr = r1 * (1 - ease) + r2 * ease;
      pa = a1 * (1 - ease) + a2 * ease;
    } else {
      const prog = Math.max(0, Math.min(1, currentScreenPos - 2.0));
      const ease = prog * prog * (3 - 2 * prog);
      const arcShift = Math.sin(prog * Math.PI) * (p.groupIndex % 2 === 0 ? 30 : -30);

      px = x2 * (1 - ease) + x3 * ease + arcShift;
      py = y2 * (1 - ease) + y3 * ease;
      pr = r2 * (1 - ease) + r3 * ease;
      pa = a2 * (1 - ease) + a3 * ease;
    }

    p.currentX = px;
    p.currentY = py;
    p.currentRadius = pr;

    // CÍRCULOS SIMPLES: Se dibujan limpios como estaban antes (sin bordes)
    ctx.beginPath();
    ctx.arc(px, py, Math.max(1.6, pr), 0, Math.PI * 2);
    ctx.fillStyle = p.archetype.color;
    ctx.globalAlpha = Math.max(0, pa);
    ctx.fill();

    // Solo en Pantalla 2, cuando un grupo está seleccionado por hover, se añade el aro blanco exterior
    if (isS2Interactive && p.currentScale > 1.35) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, py, pr + 3, 0, Math.PI * 2);
      ctx.strokeStyle = p.archetype.color;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = 0.6;
      ctx.stroke();
    }
  });

  ctx.globalAlpha = 1;

  // -----------------------------------------------------------------------
  // D. NUBES LIMPIAS Y DESCUBRIMIENTO AL CLIC EN PANTALLA 03
  // -----------------------------------------------------------------------
  if (s3Alpha > 0.15) {
    constellationHitTargets = [];

    blendedArchetypes.forEach((arch, idx) => {
      const anchor = s3Anchors[idx];
      const isSelected = arch.id === selectedArchetypeId;
      const isHovered = arch.id === s3HoveredClusterId;
      const baseRadius = 26 + arch.pct * 1.25;

      constellationHitTargets.push({ id: arch.id, arch, x: anchor.x, y: anchor.y, r: baseRadius + 14 });

      ctx.save();
      ctx.globalAlpha = s3Alpha;

      // Anillo exterior de la constelación (sutil en reposo, encendido si está activo)
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(anchor.x, anchor.y, baseRadius + 7, 0, Math.PI * 2);
        ctx.strokeStyle = arch.color;
        ctx.lineWidth = 1.8;
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(anchor.x, anchor.y, baseRadius + 7, 0, Math.PI * 2);
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = isHovered ? 'rgba(15,23,42,0.35)' : 'rgba(15,23,42,0.14)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Momento de descubrimiento:
      // Al hacer clic (o al pasar el cursor) se revela la mini pastilla con nombre y porcentaje
      if (isSelected || isHovered) {
        const miniW = 112;
        const miniH = 26;

        ctx.fillStyle = isSelected ? arch.color : '#ffffff';
        ctx.beginPath();
        ctx.roundRect(anchor.x - miniW / 2, anchor.y - miniH / 2, miniW, miniH, 8);
        ctx.fill();

        ctx.strokeStyle = isSelected ? '#ffffff' : '#cbd5e1';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isSelected ? '#ffffff' : '#0f172a';
        ctx.font = `700 11px ${MAIN_FONT}`;
        ctx.fillText(`${arch.baseLabel} · ${arch.pct}%`, anchor.x, anchor.y);
      } else {
        // En reposo, texto sutil y diminuto sin tapar el círculo
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(15,23,42,0.45)';
        ctx.font = `600 10.5px ${MAIN_FONT}`;
        ctx.fillText(arch.baseLabel, anchor.x, anchor.y);
      }

      ctx.restore();
    });
  }
}

// =========================================================================
// 8. REDIMENSIONADO Y BUCLE DE ANIMACIÓN
// =========================================================================
function resizeMasterCanvas() {
  const canvas = document.getElementById('ambient-circles-canvas');
  if (canvas) {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
}

function animateLoop() {
  timeTick++;
  drawMasterCanvas(timeTick);
  requestAnimationFrame(animateLoop);
}

// =========================================================================
// 9. EVENTOS DE INTERACCIÓN (MOUSEMOVE, CLICKS, RESIZE)
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  resizeMasterCanvas();
  window.addEventListener('resize', resizeMasterCanvas);

  // Manejo de cursor e interacciones de Hover
  window.addEventListener('mousemove', (e) => {
    const mx = e.clientX;
    const my = e.clientY;

    if (Math.abs(currentScreenPos - 2.0) < 0.35) {
      // Pantalla 2: Detección para agrandar todos los círculos de ese color en esa plaza
      let closest = null;
      let minD = 24;

      for (const p of masterParticles) {
        const d = Math.hypot(mx - p.currentX, my - p.currentY);
        if (d < minD) {
          minD = d;
          closest = p;
        }
      }

      if (closest) {
        hoveredCity = closest.cityKey;
        hoveredArchetypeId = closest.archetype.id;
        s2HoveredParticle = closest;
        showS2ParticleTooltip(closest, mx, my);
        document.body.style.cursor = 'pointer';
      } else {
        hoveredCity = null;
        hoveredArchetypeId = null;
        hideS2Tooltip();
        document.body.style.cursor = 'default';
      }
    } else if (Math.abs(currentScreenPos - 3.0) < 0.35) {
      hoveredCity = null;
      hoveredArchetypeId = null;
      hideS2Tooltip();

      let overNodeId = null;
      for (const t of constellationHitTargets) {
        if (Math.hypot(mx - t.x, my - t.y) <= t.r) {
          overNodeId = t.id;
          break;
        }
      }
      s3HoveredClusterId = overNodeId;
      document.body.style.cursor = overNodeId ? 'pointer' : 'default';
    } else {
      hoveredCity = null;
      hoveredArchetypeId = null;
      s3HoveredClusterId = null;
      hideS2Tooltip();
      document.body.style.cursor = 'default';
    }
  });

  window.addEventListener('mouseleave', () => {
    hoveredCity = null;
    hoveredArchetypeId = null;
    s3HoveredClusterId = null;
    hideS2Tooltip();
    document.body.style.cursor = 'default';
  });

  // Clic en Pantalla 3 para seleccionar un círculo y abrir el desglose a la izquierda
  window.addEventListener('click', (e) => {
    if (e.target.closest('#s3-detail-modal, #global-footer, #side-nav, #global-header, #cover-next-btn, a, button')) {
      return;
    }

    const mx = e.clientX;
    const my = e.clientY;

    if (Math.abs(currentScreenPos - 3.0) < 0.35) {
      let hit = false;
      for (const target of constellationHitTargets) {
        if (Math.hypot(mx - target.x, my - target.y) <= target.r) {
          selectedArchetypeId = target.id;
          const freshArchetypes = computeBlendedArchetypes(targetS3Blend);
          const freshArch = freshArchetypes.find((a) => a.id === target.id) || target.arch;
          openS3DetailModal(freshArch);
          hit = true;
          break;
        }
      }
      if (!hit) {
        closeS3DetailModal();
      }
    }
  });

  // Estado inicial de Pantalla 3
  selectScreen3Territory('valparaiso');

  // Iniciar bucle de animación continua
  animateLoop();
});
