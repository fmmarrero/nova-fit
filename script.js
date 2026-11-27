// =========================================
// CONSTANTES
// =========================================
const WHATSAPP_PHONE = '5354436879';
const STORAGE_KEY = 'novaCart';

// Mapa de colores -> código hex (para los puntitos del selector)
const COLOR_HEX = {
  'Amarillo': '#FFD700',
  'Blanco':   '#FFFFFF',
  'Morado':   '#800080',
  'Rosado':   '#FFC0CB',
  'Rosa':     '#FF69B4',
  'Negro':    '#000000',
  'Verde':    '#4CAF50',
  'Lila':     '#C8A2C8',
  'Azul':     '#2196F3',
  'Rojo':     '#F44336',
  'Gris':     '#9E9E9E',
  'Naranja':  '#FF9800'
};

function getColorHex(name) {
  return COLOR_HEX[name] || '#888888';
}

// =========================================
// BASE DE DATOS DE PRODUCTOS
// =========================================
const PRODUCTS = {
  // --- PROTEÍNAS ---
  proteina_fresa: {
    title: 'Proteína Sixstar', price: 38, category: 'proteinas',
    image: 'img/proteina_fresa.jpg', alt: 'Proteína Sixstar Strawberry Smoothie',
    desc: '30g de proteína por scoop. 6.6g de BCAAs. Sabor: Smoothie de Fresa.',
    features: 'Proteína de suero de alta calidad con 30g por scoop. Contiene 6.6g de BCAAs para recuperación muscular. Sabor Smoothie de Fresa, Helado de Vainilla, Triple Chocolate.',
    pros: ['Alta absorción', 'Mejora recuperación', 'Sabor agradable'],
    badge: 'new',
    variants: {
  sabor: ['Chocolate', 'Fresa', 'Vainilla']
},

variantImages: {
  sabor: {
    Chocolate: 'img/whey_protein.jpg',
    Fresa: 'img/proteina_fresa.jpg',
    Vainilla: 'img/vainilla.jpg'
  }
},

agotados: {
  sabor: ['Chocolate']
}
  },
  creatina: {
    title: 'Creatina Monohidratada Nutrex', price: 28, category: 'proteinas',
    image: 'img/creatina.jpg', alt: 'Creatina Monohidratada Nutrex',
    desc: '5g de creatina por scoop. 60 servicios. Sin sabor.',
    features: 'Creatina monohidratada micronizada pura. 5g por scoop. 60 servicios. Sin sabor.',
    pros: ['Aumenta fuerza', 'Mejora rendimiento', 'Sin sabor (fácil mezclar)'],
  },

  // --- VITAMINAS ---
  colageno: {
    title: 'Colágeno Hidrolizado', price: 18, category: 'vitaminas',
    image: 'img/colageno.jpg', alt: 'Colágeno Hidrolizado en polvo',
    desc: '6.6 g por servicio. Peso neto: 7oz.',
    features: 'Colágeno hidrolizado en polvo. 6.6g por servicio. Peso neto 7oz.',
    pros: ['Mejora piel y articulaciones', 'Fácil de digerir']
  },
  melatonina: {
    title: 'Melatonina', price: 15, category: 'vitaminas',
    image: 'img/melatonina.jpg', alt: 'Melatonina 5mg 120 tabletas',
    desc: '5 mg. 120 tabletas.',
    features: '5 mg por tableta. 120 tabletas. Ayuda a regular el sueño.',
    pros: ['Mejora calidad del sueño', 'No genera dependencia'],
    badge: 'hot'
  },
  citrato: {
    title: 'Citrato de Magnesio', price: 12, category: 'vitaminas',
    image: 'img/magnesio.jpg', alt: 'Citrato de Magnesio 133mg 60 tabletas',
    desc: '133 mg. 60 tabletas.',
    features: '133 mg por tableta. 60 tabletas. Mejora la relajación muscular.',
    pros: ['Reduce calambres', 'Mejora digestión']
  },
  complejoB: {
    title: 'Complejo B + Vitamina C', price: 15, category: 'vitaminas',
    image: 'img/complejo_b.jpg', alt: 'Complejo B con Vitamina C 100 tabletas',
    desc: '100 tabletas.',
    features: '100 tabletas. Vitaminas esenciales para energía y sistema inmune.',
    pros: ['Aumenta energía', 'Fortalece defensas']
  },
  espirulina: {
    title: 'Alga Espirulina', price: 12, category: 'vitaminas',
    image: 'img/espirulina.jpg', alt: 'Alga Espirulina 500mg 100 tabletas',
    desc: '500 mg. 100 tabletas.',
    features: '500 mg. 100 tabletas. Superalimento rico en proteínas y hierro.',
    pros: ['Desintoxicante', 'Alta en nutrientes']
  },
  calcio: {
    title: 'Calcio, Magnesio, Zinc + D3', price: 12, category: 'vitaminas',
    image: 'img/calcio_magnesio_zinc.jpg', alt: 'Calcio Magnesio Zinc con Vitamina D3',
    desc: '90 tabletas.',
    features: '90 tabletas. Fórmula para salud ósea.',
    pros: ['Fortalece huesos', 'Mejora absorción']
  },
  omega3: {
    title: 'Omega 3', price: 15, category: 'vitaminas',
    image: 'img/omega3.jpg', alt: 'Omega 3 1000mg 100 tabletas',
    desc: '1000 mg. 100 tabletas.',
    features: '1000 mg. 100 tabletas. Ácidos grasos esenciales.',
    pros: ['Salud cardiovascular', 'Antiinflamatorio']
  },
  centrumM: {
    title: 'Centrum de Mujer', price: 20, category: 'vitaminas',
    image: 'img/centrum_mujer.jpg', alt: 'Centrum de Mujer 120 tabletas',
    desc: '120 tabletas.',
    features: '120 tabletas. Multivitamínico adaptado a la mujer.',
    pros: ['Cobertura nutricional completa', 'Fácil dosificación']
  },
  centrumH: {
    title: 'Centrum de Hombre', price: 20, category: 'vitaminas',
    image: 'img/centrum_hombre.jpg', alt: 'Centrum de Hombre 120 tabletas',
    desc: '120 tabletas.',
    features: '120 tabletas. Multivitamínico adaptado al hombre.',
    pros: ['Cobertura nutricional completa', 'Fácil dosificación']
  },

  // --- FAJAS ---
  faja: {
    title: 'Faja de Mujer (Cierre)', price: 12, category: 'fajas',
    image: 'img/faja_mujer_cierre.jpg', alt: 'Faja de Mujer con cierre',
    desc: 'Tallas: S, M. Compresión abdominal con cierre.',
    features: 'Tallas S, M. Compresión abdominal con cierre.',
    pros: ['Soporte lumbar', 'Figura estilizada'],
    variants: { talla: ['S', 'M'] },
    agotado: true
  },
  faja_velcro: {
    title: 'Faja de Mujer (Velcro)', price: 12, category: 'fajas',
    image: 'img/faja_velcro.jpg', alt: 'Faja de Mujer con velcro',
    desc: 'Tallas: S, M, L, XL. Ajuste personalizado.',
    features: 'Faja de neopreno con cierre de velcro y cremallera. Diseñada para maximizar la sudoración y moldear la cintura.',
    pros: ['Ajuste personalizado', 'Fácil de poner', 'Mayor sudoración'],
    variants: { talla: ['S', 'M', 'L', 'XL'] },
    agotado: true
  },
  faja_nueva: {
    title: 'Faja de Mujer (Ajustable)', price: 12, category: 'fajas',
    image: 'img/faja_nueva.jpg', alt: 'Faja ajustable con ganchos y cremallera',
    desc: 'Tallas: S, M, L, XL. Ganchos y cremallera.',
    features: 'Faja de neopreno con ganchos internos y cremallera externa. Ajuste seguro y moldeador.',
    pros: ['Ajuste seguro con ganchos', 'Fácil de poner', 'Ideal para uso post-parto'],
    variants: { talla: ['S', 'M', 'L', 'XL'] }
  },

  // --- ACCESORIOS ---
  guantesM: {
    title: 'Guantillas Mujer', price: 10, category: 'accesorios',
    image: 'img/guantes_mujer.jpg', alt: 'Guantillas Mujer',
    desc: 'Tallas: S, M. Protección para las manos.',
    features: 'Tallas S, M. Colores Rosa y Negro. Protección para las manos.',
    pros: ['Mejor agarre', 'Protege callos'],
    variants: { talla: ['S', 'M'] }
  },
  guantesH: {
    title: 'Guantillas Hombre', price: 10, category: 'accesorios',
    image: 'img/guantes_hombre.jpg', alt: 'Guantillas Hombre',
    desc: 'Talla: M. Protección para las manos.',
    features: 'Talla M. Protección para las manos.',
    pros: ['Mejor agarre', 'Protege callos'],
    variants: { talla: ['M'] }
  },
  straps: {
    title: 'Par Straps', price: 10, category: 'accesorios',
    image: 'img/straps.jpg', alt: 'Par Straps para levantamiento pesado',
    desc: 'Para levantamiento pesado.',
    features: 'Correas de levantamiento para muñeca.',
    pros: ['Aumenta agarre en peso muerto', 'Reduce fatiga en antebrazo']
  },
  rodillera: {
    title: 'Rodillera', price: 10, category: 'accesorios',
    image: 'img/rodillera.jpg', alt: 'Rodillera de soporte y compresión',
    desc: 'Soporte y compresión.',
    features: 'Soporte de compresión para rodilla.',
    pros: ['Estabiliza la articulación', 'Alivia dolor']
  },
  corrector: {
    title: 'Corrector de Postura (Mujer)', price: 10, category: 'accesorios',
    image: 'img/corrector_mujer.jpg', alt: 'Corrector de Postura Mujer',
    desc: 'Tallas: S, M.',
    features: 'Tallas S, M. Ayuda a mantener espalda recta.',
    pros: ['Corrige postura', 'Alivia dolor de espalda'],
    variants: { talla: ['S', 'M'] }
  },
  correctorH: {
    title: 'Corrector de Postura (Hombre)', price: 12, category: 'accesorios',
    image: 'img/corrector_hombre.jpg', alt: 'Corrector de Postura Hombre',
    desc: 'Tallas: M, L.',
    features: 'Tallas M, L. Ayuda a mantener espalda recta.',
    pros: ['Corrige postura', 'Alivia dolor de espalda'],
    variants: { talla: ['M', 'L'] }
  },
  brazalete: {
    title: 'Brazalete para Móvil', price: 6, category: 'accesorios',
    image: 'img/brazalete.jpg', alt: 'Brazalete para móvil ideal para correr',
    desc: 'Ideal para correr.',
    features: 'Soporte para brazo para teléfonos.',
    pros: ['Libera las manos', 'Útil para correr']
  },
  rinonera: {
    title: 'Riñonera Running', price: 6, category: 'accesorios',
    image: 'img/rinonera.jpg', alt: 'Riñonera Running porta objetos',
    desc: 'Porta objetos esenciales.',
    features: 'Cinturón con bolsillos.',
    pros: ['Lleva objetos personales', 'Cómodo'],
    agotado: true
  },
  rinonera_nueva: {
    title: 'Riñonera Deportiva', price: 10, category: 'accesorios',
    image: 'img/rinonera_nueva.jpg', alt: 'Riñonera Deportiva ergonómica',
    desc: 'Diseño ergonómico con múltiples bolsillos.',
    features: 'Riñonera deportiva de alta calidad, diseñada para llevar tus pertenencias esenciales durante el entrenamiento.',
    pros: ['Múltiples compartimentos', 'Material duradero y resistente al agua', 'Diseño ergonómico']
  },
  cinturon_skdk: {
    title: 'Cinturón SKDK', price: 20, category: 'accesorios',
    image: 'img/cinturon_skdk.jpg', alt: 'Cinturón SKDK talla M',
    desc: 'Talla: M. Soporte lumbar para levantamiento.',
    features: 'Cinturón de levantamiento SKDK con soporte lumbar y estabilidad.',
    pros: ['Excelente soporte lumbar', 'Mejora la postura', 'Materiales duraderos'],
    badge: 'new'
  },
  tobillera: {
    title: 'Par Tobillera Polea', price: 10, category: 'accesorios',
    image: 'img/tobillera.jpg', alt: 'Par Tobillera Polea',
    desc: 'Para entrenamiento de glúteo.',
    features: 'Correas para poleas.',
    pros: ['Aísla glúteo', 'Versátil']
  },
  muñequera: {
    title: 'Muñequera para entrenamiento', price: 6, category: 'accesorios',
    image: 'img/muñequera.jpg', alt: 'Muñequera para entrenamiento',
    desc: 'Para entrenamiento de brazos.',
    features: 'Soporte para muñeca durante levantamiento de pesas.',
    pros: ['Aísla brazos', 'Protege articulaciones'],
    badge: 'new'
  },
  bandas: {
    title: 'Set de Bandas', price: 10, category: 'accesorios',
    image: 'img/bandas.jpg', alt: 'Set de Bandas 5 niveles',
    desc: '5 niveles de resistencia.',
    features: '5 niveles de resistencia. Colores variados.',
    pros: ['Portátiles', 'Versátiles'],
    variants: { color: ['Azul', 'Rosa'] },
    variantImages: {
      color: {
        'Azul': 'img/bandas_azul.jpg',
        'Rosa': 'img/bandas_rosa.jpg'
      }
    }
  },
  suiza: {
    title: 'Suiza', price: 8, category: 'accesorios',
    image: 'img/suiza.jpg', alt: 'Cuerda Suiza para saltar',
    desc: 'Cuerda para saltar.',
    features: 'Cuerda para saltar ajustable.',
    pros: ['Cardio eficiente', 'Mejora coordinación']
  },
  llavero: {
    title: 'Llavero', price: 4, category: 'accesorios',
    image: 'img/llavero.jpg', alt: 'Llavero Fitness',
    desc: 'Diseño Fitness. Colores variados.',
    features: 'Llavero con diseño de pesa.',
    pros: ['Accesorio decorativo', 'Económico'],
    variants: { color: ['Amarillo', 'Blanco', 'Morado', 'Rosado', 'Negro'] },
    variantImages: {
      color: {
        'Amarillo': 'img/llavero_amarillo.jpg',
        'Blanco':   'img/llavero_blanco.jpg',
        'Morado':   'img/llavero_morado.jpg',
        'Rosado':   'img/llavero_rosado.jpg',
        'Negro':    'img/llavero.jpg'
      }
    }
  },
  pushup: {
    title: 'Push Ups', price: 14, category: 'accesorios',
    image: 'img/push_ups.jpg', alt: 'Push Ups barras para flexiones',
    desc: 'Barras para flexiones.',
    features: 'Barras para flexiones.',
    pros: ['Mayor rango de movimiento', 'Protege muñecas'],
    variants: { color: ['Rojo', 'Azul'] },
    variantImages: {
      color: {
        'Azul':  'img/pushup_azul.jpg',
        'Rojo': 'img/push_ups.jpg'
      }
    }
  },
  toalla: {
    title: 'Toalla Deportiva', price: 10, category: 'accesorios',
    image: 'img/toalla.jpg', alt: 'Toalla Deportiva de microfibra',
    desc: 'Microfibra de secado rápido.',
    features: 'Toalla de microfibra.',
    pros: ['Secado rápido', 'Compacta'],
    variants: { color: ['Gris', 'Negro'] },
    variantImages: {
      color: {
        'Negro':  'img/toalla.jpg',
        'Gris': 'img/toalla_gris.jpg'
      }
    }

  },
  shaker: {
    title: 'Shaker', price: 10, category: 'accesorios',
    image: 'img/shaker.jpg', alt: 'Shaker 500ml con mezclador',
    desc: 'Capacidad: 500ml. Colores variados.',
    features: 'Capacidad 500ml. Incluye mezclador de rejilla.',
    pros: ['Mezcla perfecta', 'Portátil', 'Fácil de limpiar'],
    variants: { color: ['Negro', 'Blanco', 'Rosa', 'Verde', 'Azul', 'Morado'] },
    variantImages: {
      color: {
        'Negro':  'img/shaker.jpg',
        'Blanco': 'img/shaker_blanco.jpg',
        'Rosa':   'img/shaker_rosa.jpg',
        'Verde':  'img/shaker_verde.jpg',
        'Azul':  'img/shaker_azul.jpg',
        'Morado': 'img/shaker_morado.jpg'
      }
    }
  },
  shaker_pastillero: {
    title: 'Shaker con Pastillero', price: 12, category: 'accesorios',
    image: 'img/shaker_pastillero.jpg', alt: 'Shaker 500ml con pastillero inferior',
    desc: 'Capacidad: 500ml. Incluye compartimento.',
    features: 'Capacidad 500ml. Incluye compartimento inferior para pastillas.',
    pros: ['Dos en uno', 'Práctico para viajes', 'Ahorra espacio'],
    variants: { color: ['Azul', 'Morado', 'Negro'] },
    variantImages: {
      color: {
        'Azul': 'img/shaker_pastillero_azul.jpg',
        'Morado': 'img/shaker_pastillero_morado.jpg',
        'Negro': 'img/shaker_pastillero.jpg'
      }
    }
  },

  // --- BOLSOS ---
  bolso2: {
    title: 'Bolso Deportivo LOOK', price: 15, category: 'bolsos',
    image: 'img/bolso_LOOK.jpg', alt: 'Bolso Deportivo LOOK lila y rosa',
    desc: 'Colores: Lila, Rosa.',
    features: 'Bolso cilíndrico con asas.',
    pros: ['Diseño moderno', 'Buena capacidad'],
    variants: { color: ['Lila', 'Rosa', 'Negro'] },
    variantImages: {
      color: {
        'Lila': 'img/bolso2_lila.jpg',
        'Rosa': 'img/bolso2_rosa.jpg',
        'Negro': 'img/bolso_LOOK.jpg'
      }
    }
  },
  bolso3: {
    title: 'Bolso Deportivo GYM (Cilindrico)', price: 12, category: 'bolsos',
    image: 'img/bolso_gym.jpg', alt: 'Bolso Deportivo GYM negro',
    desc: 'Negro, diseño GYM.',
    features: 'Bolso negro con logo GYM. Correa ajustable y compartimentos.',
    pros: ['Resistente', 'Capacidad media', 'Diseño deportivo'],
    agotado: true
  },
  bolso5: {
    title: 'Bolso Deportivo GYM', price: 12, category: 'bolsos',
    image: 'img/bolso_gym2.jpg', alt: 'Bolso Deportivo GYM negro con compartimentos',
    desc: 'Negro, diseño GYM. Compartimentos.',
    features: 'Bolso negro con logo GYM. Correa ajustable y compartimentos.',
    pros: ['Resistente', 'Capacidad media', 'Diseño deportivo'],
    badge: 'hot'
  },
  bolso4: {
    title: 'Bolso de Hombro', price: 20, category: 'bolsos',
    image: 'img/bolso_verde.jpg', alt: 'Bolso de Hombro colores rosa, negro y verde',
    desc: 'Colores: Rosa, Negro, Verde.',
    features: 'Bolso tipo hobo. Ideal para el día a día o el gimnasio.',
    pros: ['Elegante', 'Cómodo de llevar', 'Material de alta calidad'],
    variants: { color: ['Rosa', 'Negro', 'Verde'] },
    variantImages: {
      color: {
        'Rosa':  'img/bolso4_rosa.jpg',
        'Negro': 'img/bolso4_negro.jpg',
        'Verde': 'img/bolso_verde.jpg'
      }
    }
  }
};

// =========================================
// ESTADO GLOBAL
// =========================================
let cart = loadCart();
let activeCategory = 'all';
let currentProductId = '';
let currentVariants = {};
let currentModalQty = 1;
let previouslyFocusedElement = null;

// =========================================
// UTILIDADES
// =========================================
function formatPrice(n) {
  return `$ ${n}`;
}

function getSection(category) {
  return (category === 'proteinas' || category === 'vitaminas') ? 'suplementos' : 'accesorios';
}

function itemKey(id, variants) {
  if (!variants || !Object.keys(variants).length) return id;
  const parts = Object.keys(variants).sort().map(k => `${k}:${variants[k]}`);
  return `${id}::${parts.join('|')}`;
}

function displayName(id, variants) {
  const p = PRODUCTS[id];
  if (!p) return '';
  if (!variants || !Object.keys(variants).length) return p.title;
  const parts = Object.entries(variants).map(([k, v]) => `${k}: ${v}`);
  return `${p.title} (${parts.join(', ')})`;
}

// Devuelve la imagen que corresponde a la variante elegida
function getItemImage(item) {
  const p = PRODUCTS[item.id];
  if (!p) return '';
  if (item.variants && p.variantImages) {
    for (const group of Object.keys(item.variants)) {
      const map = p.variantImages[group];
      if (map && map[item.variants[group]]) return map[item.variants[group]];
    }
  }
  return p.image;
}

function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(raw)) return [];
    return raw.filter(it => it && it.id && PRODUCTS[it.id] && typeof it.quantity === 'number');
  } catch { return []; }
}

function saveCart() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch {}
}

// =========================================
// RENDER DEL CATÁLOGO
// =========================================
function renderCatalog() {
  const gridSupl = document.getElementById('gridSuplementos');
  const gridAcc = document.getElementById('gridAccesorios');
  gridSupl.innerHTML = '';
  gridAcc.innerHTML = '';

  Object.entries(PRODUCTS).forEach(([id, p]) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.dataset.product = id;
    card.dataset.category = p.category;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Ver detalles de ${p.title}, ${formatPrice(p.price)}`);

    let badges = '';
    if (p.agotado) badges += '<span class="stock-badge">AGOTADO</span>';
    if (p.badge === 'hot') badges += '<span class="badge-hot">¡MÁS VENDIDO!</span>';
    if (p.badge === 'new') badges += '<span class="badge-new">NUEVO</span>';

    card.innerHTML = `
      <div class="product-image">
        <img src="${p.image}" alt="${p.alt}" width="600" height="600" loading="lazy" onerror="this.onerror=null;this.src='img/placeholder.jpg'">
        ${badges}
      </div>
      <div class="product-info">
        <h3>${p.title}</h3>
        <p class="product-desc">${p.desc}</p>
        <span class="price">${formatPrice(p.price)}</span>
      </div>
    `;

    card.addEventListener('click', () => openModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(id);
      }
    });

    const section = getSection(p.category);
    (section === 'suplementos' ? gridSupl : gridAcc).appendChild(card);
  });
}

// =========================================
// FILTROS
// =========================================
function applyFilters() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
  const cards = document.querySelectorAll('.product-card');
  let suplCount = 0, accCount = 0;

  cards.forEach(card => {
    const id = card.dataset.product;
    const p = PRODUCTS[id];
    if (!p) return;

    const matchesSearch = !searchTerm
      || p.title.toLowerCase().includes(searchTerm)
      || p.desc.toLowerCase().includes(searchTerm)
      || p.category.toLowerCase().includes(searchTerm);

    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;

    if (matchesSearch && matchesCategory) {
      card.classList.remove('hidden');
      if (getSection(p.category) === 'suplementos') suplCount++;
      else accCount++;
    } else {
      card.classList.add('hidden');
    }
  });

  document.getElementById('countSuplementos').textContent = suplCount || '';
  document.getElementById('countAccesorios').textContent = accCount || '';

  const secSupl = document.getElementById('suplementos');
  const secAcc = document.getElementById('accesorios');
  secSupl.hidden = suplCount === 0;
  secAcc.hidden = accCount === 0;

  document.getElementById('globalEmpty').hidden = (suplCount + accCount) > 0;

  const searchInput = document.getElementById('searchInput');
  document.getElementById('searchClearBtn').hidden = !searchInput.value;

  updateActiveFiltersChips();
}

function updateActiveFiltersChips() {
  const container = document.getElementById('activeFilters');
  container.innerHTML = '';

  if (activeCategory !== 'all') {
    const labels = {
      proteinas: 'Proteínas', vitaminas: 'Vitaminas',
      fajas: 'Fajas', bolsos: 'Bolsos', accesorios: 'Accesorios'
    };
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'filter-chip';
    chip.innerHTML = `<i class="fas fa-filter" aria-hidden="true"></i> ${labels[activeCategory] || activeCategory} <i class="fas fa-times" aria-hidden="true"></i>`;
    chip.setAttribute('aria-label', `Quitar filtro de categoría ${labels[activeCategory]}`);
    chip.addEventListener('click', () => setCategory('all'));
    container.appendChild(chip);
  }

  const searchTerm = document.getElementById('searchInput').value.trim();
  if (searchTerm) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'filter-chip';
    chip.innerHTML = `<i class="fas fa-search" aria-hidden="true"></i> "${searchTerm}" <i class="fas fa-times" aria-hidden="true"></i>`;
    chip.setAttribute('aria-label', 'Limpiar búsqueda');
    chip.addEventListener('click', clearSearch);
    container.appendChild(chip);
  }
}

function setCategory(category) {
  activeCategory = category;
  document.querySelectorAll('.category-card').forEach(btn => {
    const isActive = btn.dataset.category === category;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });
  applyFilters();

  const targetId = category === 'all' ? 'catalogo'
    : (category === 'proteinas' || category === 'vitaminas') ? 'suplementos' : 'accesorios';
  const target = document.getElementById(targetId);
  if (target) {
    const offset = target.getBoundingClientRect().top + window.scrollY - 140;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  }
}

function clearSearch() {
  document.getElementById('searchInput').value = '';
  applyFilters();
}

function clearAllFilters() {
  document.getElementById('searchInput').value = '';
  setCategory('all');
}

// =========================================
// IMAGEN DEL MODAL
// =========================================
function changeModalImage(src, alt) {
  const img = document.getElementById('modalImage');
  img.dataset.attempt = '0';
  img.onerror = function() {
    if (this.dataset.attempt === '0') {
      this.dataset.attempt = '1';
      this.src = this.dataset.base;
    } else {
      this.onerror = null;
      this.src = 'img/placeholder.jpg';
    }
  };
  img.src = src;
  if (alt) img.alt = alt;
}

// Comprueba si una combinación concreta está agotada.
// Configura cada producto con agotados: { sabor: ['Vainilla'] }.
function isVariantOutOfStock(product, variants = currentVariants) {
  if (!product) return true;
  if (product.agotado) return true;
  return Object.entries(variants).some(([group, value]) => {
    const unavailable = product.agotados && product.agotados[group];
    return Array.isArray(unavailable) && unavailable.includes(value);
  });
}


function updateVariantStockUI() {
  const p = PRODUCTS[currentProductId];
  if (!p) return;

  const unavailable = isVariantOutOfStock(p);
  const whatsappBtn = document.getElementById('whatsappBtn');
  const addBtn = document.getElementById('addToCartBtn');
  const stockMessage = document.getElementById('stockMessage');
  const qtyRow = document.getElementById('modalQtyRow');
  const shareBtn = document.getElementById('shareProductBtn');

  // Mostrar u ocultar el cartel principal
  stockMessage.hidden = !unavailable;

  if (unavailable) {
    // Ocultar los botones de reserva y carrito
    whatsappBtn.style.display = 'none';
    addBtn.style.display = 'none';

    // Ocultar cantidad y compartir
    qtyRow.style.display = 'none';
    shareBtn.style.display = 'none';

  } else {
    // Mostrar los botones cuando la variante está disponible
    whatsappBtn.style.display = 'flex';
    addBtn.style.display = 'flex';

    qtyRow.style.display = 'flex';
    shareBtn.style.display = 'flex';

    // Restaurar botón de WhatsApp
    const selected = Object.entries(currentVariants)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');

    const message = `Hola, estoy interesado en reservar: ${p.title}${selected ? ` (${selected})` : ''} (${formatPrice(p.price)}). ¿Está disponible?`;

    whatsappBtn.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> Reservar por WhatsApp';
    whatsappBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
    whatsappBtn.classList.remove('out-of-stock-button');
    whatsappBtn.removeAttribute('aria-disabled');

    // Restaurar botón del carrito
    addBtn.disabled = false;
    addBtn.innerHTML = '<i class="fas fa-cart-plus" aria-hidden="true"></i> Añadir al Carrito';
    addBtn.classList.remove('out-of-stock-button');
  }
}


// =========================================
// MODAL PRODUCTO
// =========================================
function openModal(id) {
  const p = PRODUCTS[id];
  if (!p) return;

  previouslyFocusedElement = document.activeElement;
  currentProductId = id;
  currentVariants = {};
  currentModalQty = 1;

  // Imagen base + fallback
  const modalImg = document.getElementById('modalImage');
  modalImg.dataset.base = p.image;
  modalImg.dataset.attempt = '0';
  modalImg.onerror = function() {
    this.onerror = null;
    this.src = 'img/placeholder.jpg';
  };
  modalImg.src = p.image;
  modalImg.alt = p.alt;

  document.getElementById('modalTitle').textContent = p.title;
  document.getElementById('modalPrice').textContent = formatPrice(p.price);
  document.getElementById('modalFeatures').textContent = p.features;

  // Título dinámico
  const titleEl = document.getElementById('modalProsTitle');
  if (p.category === 'accesorios' || p.category === 'bolsos') {
    titleEl.textContent = 'Detalles del producto:';
  } else {
    titleEl.textContent = 'Beneficios:';
  }

  const prosList = document.getElementById('modalPros');
  prosList.innerHTML = '';
  p.pros.forEach(pro => {
    const li = document.createElement('li');
    li.textContent = pro;
    prosList.appendChild(li);
  });

  renderVariants(p);

  document.getElementById('modalQty').value = '1';

  updateVariantStockUI();

  openModalElement('productModal');
  history.pushState({ modal: 'product', key: id }, '', `?p=${id}`);
}

function renderVariants(p) {
  const container = document.getElementById('modalVariants');
  container.innerHTML = '';
  if (!p.variants) return;

  Object.entries(p.variants).forEach(([group, options]) => {
    const groupDiv = document.createElement('div');
    groupDiv.className = 'variant-group';

    const label = document.createElement('label');
    label.textContent = group.charAt(0).toUpperCase() + group.slice(1);
    groupDiv.appendChild(label);

    const optionsDiv = document.createElement('div');
    optionsDiv.className = 'variant-options';

    const isColor = group === 'color';

    options.forEach(option => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'variant-btn' + (isColor ? ' color-btn' : '');
      btn.dataset.group = group;
      btn.dataset.value = option;
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('aria-label', `${isColor ? 'Color' : group} ${option}`);

      // Puntito de color (solo para grupo "color")
      if (isColor) {
        const dot = document.createElement('span');
        dot.className = 'color-dot';
        dot.style.background = getColorHex(option);
        dot.setAttribute('aria-hidden', 'true');
        btn.appendChild(dot);
      }

      const text = document.createElement('span');
      text.textContent = option;
      btn.appendChild(text);

      btn.addEventListener('click', () => {
        // Deseleccionar los del mismo grupo
        optionsDiv.querySelectorAll('.variant-btn').forEach(b => {
          b.classList.remove('selected');
          b.setAttribute('aria-pressed', 'false');
        });

        btn.classList.add('selected');
        btn.setAttribute('aria-pressed', 'true');
        currentVariants[group] = option;

        updateVariantStockUI();

        // Si es color o sabor, cambiar la imagen del modal
        if (isColor || group === 'sabor') {
          const imgMap = p.variantImages && p.variantImages[group];

          if (imgMap && imgMap[option]) {
            changeModalImage(imgMap[option], `${p.alt} - ${option}`);
          } else if (isColor) {
            changeModalImage(p.image, p.alt);
          }
        }
      });

      optionsDiv.appendChild(btn);
    });

    groupDiv.appendChild(optionsDiv);
    container.appendChild(groupDiv);
  });
}

function changeModalQty(delta) {
  currentModalQty = Math.max(1, Math.min(99, currentModalQty + delta));
  document.getElementById('modalQty').value = currentModalQty;
}

function closeModal() {
  closeModalElement('productModal');
  if (history.state && history.state.modal === 'product') {
    history.back();
  }
  restoreFocus();
}

// =========================================
// CARRITO
// =========================================
function addToCart() {
  const p = PRODUCTS[currentProductId];

  if (!p || isVariantOutOfStock(p)) {
    showToast('Esta variante está agotada y no se puede reservar.');
    return;
  }

  if (p.variants) {
    for (const group of Object.keys(p.variants)) {
      if (!currentVariants[group]) {
        showToast(`Por favor selecciona ${group}`);
        return;
      }
    }
  }

  const variants = { ...currentVariants };
  const key = itemKey(currentProductId, variants);
  const existing = cart.find(it => itemKey(it.id, it.variants) === key);

  if (existing) {
    existing.quantity += currentModalQty;
  } else {
    cart.push({ id: currentProductId, quantity: currentModalQty, variants });
  }

  saveCart();
  updateCartUI();
  closeModal();
  showToast(`✓ ${displayName(currentProductId, variants)} añadido (x${currentModalQty})`);
}

function updateCartUI() {
  const totalItems = cart.reduce((s, it) => s + it.quantity, 0);
  document.getElementById('cartCount').textContent = totalItems;
}

function openCartModal() {
  document.getElementById('productModal').classList.remove('open');
  document.getElementById('productModal').hidden = true;
  document.body.classList.remove('modal-open');

  previouslyFocusedElement = document.activeElement;
  renderCart();
  openModalElement('cartModal');

  if (!(history.state && history.state.modal === 'cart')) {
    history.pushState({ modal: 'cart' }, '', '#carrito');
  }
}

function renderCart() {
  const list = document.getElementById('cartItemsList');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const clearBtn = document.getElementById('clearCartBtn');
  list.innerHTML = '';

  if (cart.length === 0) {
    list.innerHTML = '<p class="cart-empty">Tu carrito está vacío. ¡Explora nuestros productos!</p>';
    // Notificar al backend (Sheets + Telegram) antes de abrir WhatsApp
const itemsPayload = cart.map(item => {
  const p = PRODUCTS[item.id];
  const variants = item.variants && Object.keys(item.variants).length
    ? ` (${Object.entries(item.variants).map(([k, v]) => `${k}:${v}`).join(', ')})`
    : '';
  return { name: `${p.title}${variants}`, qty: item.quantity };
});

const totalValue = cart.reduce((s, it) => s + (PRODUCTS[it.id]?.price || 0) * it.quantity, 0);

const checkoutBtn = document.getElementById('checkoutBtn');
checkoutBtn.addEventListener('click', () => {
  fetch('https://script.google.com/macros/s/AKfycbw1mnetKXoPdaQgTAvCWdmZ2Y2IOROmNMK1Cgu7GSOhIOF1IqqrF84StJAjJdn33B6r/exec', {
    method: 'POST',
    mode: 'no-cors',
    body: JSON.stringify({
      items: itemsPayload,
      total: totalValue,
      whatsapp: 'el-cliente-por-whatsapp'
    })
  }).catch(() => {});
}, { once: true });
    checkoutBtn.style.display = 'none';
    clearBtn.style.display = 'none';
    document.getElementById('cartTotalPrice').textContent = formatPrice(0);
    document.getElementById('cartItemsCount').textContent = '0';
    return;
  }

  checkoutBtn.style.display = 'flex';
  clearBtn.style.display = 'flex';

  let total = 0;
  let count = 0;

  cart.forEach((item, index) => {
    const p = PRODUCTS[item.id];
    if (!p) return;

    const subtotal = p.price * item.quantity;
    total += subtotal;
    count += item.quantity;

    const variantsText = item.variants && Object.keys(item.variants).length
      ? Object.entries(item.variants).map(([k, v]) => `${k}: ${v}`).join(', ')
      : '';

    const thumbSrc = getItemImage(item);

    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="cart-item-thumb">
        <img src="${thumbSrc}" alt="" width="56" height="56" loading="lazy"
             onerror="if(this.dataset.fb){this.onerror=null;this.src='img/placeholder.jpg';}else{this.dataset.fb='1';this.src='${p.image}';}">
      </div>
      <div class="cart-item-info">
        <h4>${p.title}</h4>
        ${variantsText ? `<div class="cart-item-variants">${variantsText}</div>` : ''}
        <div class="cart-item-price">${formatPrice(p.price)} c/u</div>
      </div>
      <div class="cart-item-controls">
        <button type="button" class="qty-btn" data-action="dec" data-index="${index}" aria-label="Reducir cantidad">−</button>
        <span class="qty-num">${item.quantity}</span>
        <button type="button" class="qty-btn" data-action="inc" data-index="${index}" aria-label="Aumentar cantidad">+</button>
        <button type="button" class="cart-item-remove" data-action="remove" data-index="${index}" aria-label="Eliminar ${p.title}">
          <i class="fas fa-trash" aria-hidden="true"></i>
        </button>
      </div>
    `;

    list.appendChild(div);
  });

  list.querySelectorAll('[data-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = parseInt(btn.dataset.index, 10);
      const action = btn.dataset.action;

      if (action === 'inc') changeQty(i, 1);
      else if (action === 'dec') changeQty(i, -1);
      else if (action === 'remove') removeFromCart(i);
    });
  });

  document.getElementById('cartTotalPrice').textContent = formatPrice(total);
  document.getElementById('cartItemsCount').textContent = count;

  let message = '¡Hola NOVA Fit Shop! Quiero hacer el siguiente pedido:\n\n';

  cart.forEach(item => {
    const p = PRODUCTS[item.id];
    if (!p) return;

    const variantsText = item.variants && Object.keys(item.variants).length
      ? ` (${Object.entries(item.variants).map(([k, v]) => `${k}: ${v}`).join(', ')})`
      : '';

    message += `- ${p.title}${variantsText} (x${item.quantity}): ${formatPrice(p.price * item.quantity)}\n`;
  });

  message += `\nTotal a pagar: ${formatPrice(total)}`;
  checkoutBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

function changeQty(index, delta) {
  if (!cart[index]) return;

  cart[index].quantity += delta;

  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
  updateCartUI();
  renderCart();
}

function removeFromCart(index) {
  if (!cart[index]) return;

  cart.splice(index, 1);
  saveCart();
  updateCartUI();
  renderCart();
}

function clearCart() {
  if (cart.length === 0) return;

  const backup = cart.slice();
  cart = [];

  saveCart();
  updateCartUI();
  renderCart();

  showToast('🗑️ Carrito vaciado', {
    undo: () => {
      cart = backup;
      saveCart();
      updateCartUI();
      renderCart();
      showToast('Carrito restaurado');
    }
  });
}

function closeCartModal() {
  closeModalElement('cartModal');

  if (history.state && history.state.modal === 'cart') {
    history.back();
  }

  restoreFocus();
}

// =========================================
// COMPARTIR
// =========================================
async function shareProduct() {
  const p = PRODUCTS[currentProductId];
  if (!p) return;

  const baseUrl = new URL(window.location.href);
  baseUrl.hash = '';
  baseUrl.searchParams.set('p', currentProductId);

  const shareUrl = baseUrl.toString();
  const message = `¡Mira este producto en NOVA Fit Shop! ${p.title} por solo ${formatPrice(p.price)}.`;

  if (navigator.share) {
    try {
      if (navigator.canShare) {
        try {
          const response = await fetch(p.image);
          const blob = await response.blob();
          const file = new File([blob], 'producto.jpg', {
            type: blob.type || 'image/jpeg'
          });

          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: p.title,
              text: message,
              url: shareUrl,
              files: [file]
            });
            return;
          }
        } catch (imgErr) {
          console.warn('No se pudo adjuntar imagen:', imgErr);
        }
      }

      await navigator.share({
        title: p.title,
        text: message,
        url: shareUrl
      });

      return;
    } catch (err) {
      if (err.name === 'AbortError') return;
    }
  }

  window.open(
    `https://wa.me/?text=${encodeURIComponent(message + ' ' + shareUrl)}`,
    '_blank'
  );
}

function shareCatalog() {
  const baseUrl = window.location.origin + window.location.pathname;

  const message = `¡Mira el catálogo de NOVA Fit Shop! Suplementos y accesorios fitness de la más alta calidad: ${baseUrl}`;

  if (navigator.share) {
    navigator.share({
      title: 'NOVA Fit Shop',
      text: message,
      url: baseUrl
    }).catch(() => {});
  } else {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      '_blank'
    );
  }
}

// =========================================
// MODAL HELPERS (accesibilidad)
// =========================================
function openModalElement(id) {
  const modal = document.getElementById(id);

  modal.hidden = false;
  modal.classList.add('open');
  document.body.classList.add('modal-open');

  const focusable = modal.querySelector(
    'button, [href], input, select, textarea'
  );

  if (focusable) {
    setTimeout(() => focusable.focus(), 50);
  }
}

function closeModalElement(id) {
  const modal = document.getElementById(id);

  modal.hidden = true;
  modal.classList.remove('open');
  document.body.classList.remove('modal-open');
}

function restoreFocus() {
  if (
    previouslyFocusedElement &&
    document.body.contains(previouslyFocusedElement)
  ) {
    previouslyFocusedElement.focus();
    previouslyFocusedElement = null;
  }
}

function setupFocusTrap(modalId) {
  const modal = document.getElementById(modalId);

  modal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;

    const focusable = modal.querySelectorAll(
      'button:not([disabled]), [href], input:not([disabled]):not([readonly]), select, textarea, [tabindex]:not([tabindex="-1"])'
    );

    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
}

// =========================================
// TOAST
// =========================================
function showToast(message, options = {}) {
  const { undo = null, duration = 3500 } = options;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');

  const text = document.createElement('span');
  text.textContent = message;
  toast.appendChild(text);

  if (undo) {
    const undoBtn = document.createElement('button');
    undoBtn.type = 'button';
    undoBtn.className = 'toast-undo';
    undoBtn.textContent = 'Deshacer';

    undoBtn.addEventListener('click', () => {
      undo();
      dismiss();
    });

    toast.appendChild(undoBtn);
  }

  document.body.appendChild(toast);

  const timer = setTimeout(dismiss, duration);

  function dismiss() {
    clearTimeout(timer);
    toast.classList.add('toast-hide');
    setTimeout(() => toast.remove(), 300);
  }
}

// =========================================
// SEO: JSON-LD DE PRODUCTOS
// =========================================
function injectProductJsonLd() {
  const items = Object.entries(PRODUCTS).map(([id, p], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Product',
      name: p.title,
      description: p.desc,
      image: new URL(p.image, location.origin).href,
      offers: {
        '@type': 'Offer',
        price: p.price,
        priceCurrency: 'USD',
        availability: p.agotado
          ? 'https://schema.org/OutOfStock'
          : 'https://schema.org/InStock',
        url: `${location.origin}${location.pathname}?p=${id}`
      }
    }
  }));

  const script = document.createElement('script');
  script.type = 'application/ld+json';

  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items
  });

  document.head.appendChild(script);
}

// =========================================
// FUNCIONES GLOBALES
// =========================================
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// =========================================
// INICIALIZACIÓN
// =========================================
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('currentYear').textContent = new Date().getFullYear();

  renderCatalog();
  applyFilters();
  updateCartUI();
  injectProductJsonLd();

  document.querySelectorAll('.category-card').forEach(btn => {
    btn.addEventListener('click', () => setCategory(btn.dataset.category));
  });

  const searchInput = document.getElementById('searchInput');
  let searchTimeout;

  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(applyFilters, 150);
  });

  document.getElementById('searchClearBtn').addEventListener('click', clearSearch);
  document.getElementById('headerCartBtn').addEventListener('click', openCartModal);

  setupFocusTrap('productModal');
  setupFocusTrap('cartModal');

  const params = new URLSearchParams(location.search);
  const pParam = params.get('p');

  if (pParam && PRODUCTS[pParam]) {
    setTimeout(() => openModal(pParam), 200);
  }

  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      cart = loadCart();
      updateCartUI();

      const cartModal = document.getElementById('cartModal');

      if (!cartModal.hidden) {
        renderCart();
      }
    }
  });

  window.addEventListener('scroll', () => {
    const btn = document.getElementById('backToTopBtn');

    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  }, { passive: true });

  document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target.id === 'productModal') {
      closeModal();
    }
  });

  document.getElementById('cartModal').addEventListener('click', (e) => {
    if (e.target.id === 'cartModal') {
      closeCartModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const productModal = document.getElementById('productModal');
      const cartModal = document.getElementById('cartModal');

      if (!productModal.hidden) {
        closeModal();
      }

      if (!cartModal.hidden) {
        closeCartModal();
      }
    }
  });

  window.addEventListener('popstate', () => {
    closeModalElement('productModal');
    closeModalElement('cartModal');
    document.body.classList.remove('modal-open');
  });
});

// =========================================
// EXPOSICIÓN DE FUNCIONES GLOBALES (ONCLICK)
// =========================================
window.shareCatalog = shareCatalog;
window.shareProduct = shareProduct;
window.closeModal = closeModal;
window.closeCartModal = closeCartModal;
window.addToCart = addToCart;
window.changeModalQty = changeModalQty;
window.clearCart = clearCart;
window.clearAllFilters = clearAllFilters;
window.scrollToTop = scrollToTop;

const SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vQe-ak88TrSPHnaOp044FTAO9O8OrXZ8qX9D65wMo3zaljbut1Wt87Cpmsg6C5fqS8oNNu4djD0m1DS/pubhtml?gid=0&single=true';

async function loadProducts() {
  const res = await fetch(SHEET_CSV_URL);
  if (!res.ok) throw new Error('No se pudo cargar el Sheet');
  const csv = await res.text();

  const rows = Papa.parse(csv, { header: true, skipEmptyLines: true }).data;

  PRODUCTS = {};
  rows.forEach(r => {
    if (!r.id) return;
    PRODUCTS[r.id] = {
      title: r.title,
      price: Number(r.price) || 0,
      category: r.category,
      image: r.image,
      alt: r.title,
      desc: r.desc || '',
      features: r.features || '',
      pros: r.pros ? r.pros.split('|').map(s => s.trim()).filter(Boolean) : [],
      badge: r.badge || undefined,
      agotado: (r.agotado || '').toUpperCase() === 'SI',
      variants: r.variants ? JSON.parse(r.variants) : undefined,
      variantImages: r.variantImages ? JSON.parse(r.variantImages) : undefined,
      agotados: r.agotados ? JSON.parse(r.agotados) : undefined
    };
  });
}