import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'cls-v1',
  updatedAt: '2026-12-26T12:00:00.000Z',
  theme: {
    primaryColor: '#2F7F2E',
    primaryDarkColor: '#226122',
    accentColor: '#6DC940',
    lightGreenColor: '#4082C6',
    darkSurfaceColor: '#08172E',
    darkCardColor: '#0F2442',
  },
  business: {
    businessName: "Clint's Land Services",
    shortName: "Clint's Land Services",
    brandMonogram: 'CLS',
    ownerName: 'Clinton Crist',
    assistantName: 'Emma',
    primaryKeyword: {
      en: 'Land Clearing, Forestry Mulching & Tree Service',
      es: 'Limpieza de Terrenos, Trituración Forestal y Servicio de Árboles',
    },
    cityState: 'Hastings & St. Augustine, FL',
    serviceArea:
      'St. Johns County & Northeast Florida — Hastings, St. Augustine, St. Augustine Beach, Palatka, Elkton, Vilano Beach, Crescent Beach, Fruit Cove, Julington Creek, Nocatee, Fleming Island, Green Cove Springs & Jacksonville',
    serviceCities: [
      'St. Augustine, FL',
      'Hastings, FL',
      'Palatka, FL',
      'Nocatee, FL',
      'Elkton, FL',
      'Jacksonville, FL',
    ],
    phone: '(904) 669-3137',
    phoneHref: 'tel:+19046693137',
    email: 'clinton904@yahoo.com',
    operatingHours: {
      en: 'Mon – Sat 7:00 AM – 7:00 PM · Sun Closed',
      es: 'Lun – Sáb 7:00 AM – 7:00 PM · Dom Cerrado',
    },
    googleRating: 4.9,
    googleReviewCount: 35,
    googleRatingLabel: {
      en: '4.9★ · 35+ Google Reviews · Licensed & Insured',
      es: '4.9★ · 35+ Reseñas en Google · Con Licencia y Seguro',
    },
    logoUrl: '/assets/cls/logo.jpg',
    heroImageUrl: '/assets/cls/hero.jpg',
    assistantAvatarUrl: '/assets/cls/emma-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1200,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, yard clearing or storm cleanup',
        subtitleEs: 'Lote residencial, limpieza de patio o tormenta',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Forestry mulching, brush mowing or stump clearing',
        subtitleEs: 'Trituración forestal, corte de maleza o tocones',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre clearing, mulching or build-site prep',
        subtitleEs: 'Limpieza completa de 1 acre o preparación de lote',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homesite, pasture reclaiming or commercial parcel',
        subtitleEs: 'Terreno residencial, pastizal o parcela comercial',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Farms, developments & acreage',
        subtitleEs: 'Descuento multi-acre · Fincas y grandes terrenos',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush, Tall Grass & Overgrowth',
        labelEs: 'Maleza Ligera, Pasto Alto y Matorral Bajo',
        descriptionEn: 'Brush mowing, light undergrowth, weeds & clean acreage recovery',
        descriptionEs: 'Corte de maleza, pasto alto y recuperación ligera del terreno',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1350, 1650],
          '1.00': [1700, 2200],
          '2.00': [3100, 3950],
        },
        perAcreRange: [1450, 1900],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Scrub, Palmetto & Saplings',
        labelEs: 'Matorral Medio, Palma Enana y Brotes',
        descriptionEn: 'Dense Florida brush, saplings, vines & forestry mulching passes',
        descriptionEs: 'Vegetación densa de Florida, brotes y pasos de trituradora',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1600, 2000],
          '1.00': [2200, 2800],
          '2.00': [4100, 5200],
        },
        perAcreRange: [1900, 2450],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Large Oaks & Stumps',
        labelEs: 'Arboleda Pesada, Robles y Tocones Grandes',
        descriptionEn: 'Full lot clearing, tree & stump removal, root raking & heavy debris',
        descriptionEs: 'Desmonte completo, extracción de árboles, raíces y tocones',
        fixedRates: {
          '0.25': [1550, 1950],
          '0.50': [1950, 2550],
          '1.00': [2850, 3750],
          '2.00': [5300, 6800],
        },
        perAcreRange: [2550, 3350],
      },
    ],
    addons: [
      {
        id: 'stumps',
        icon: 'disc',
        price: 550,
        labelEn: 'Stump Pulling & Grinding',
        labelEs: 'Extracción y Triturado de Tocones',
        descriptionEn: 'Excavator root-ball removal or grinding below grade for clean grass or slab prep',
        descriptionEs: 'Extracción con excavadora o triturado bajo nivel para siembra o losa',
      },
      {
        id: 'tree-removal',
        icon: 'shovel',
        price: 750,
        labelEn: 'Targeted Tree Removal / Trimming',
        labelEs: 'Tala o Poda Selectiva de Árboles',
        descriptionEn: 'Safe dismantling, canopy raising, crown reduction or hazardous limb removal',
        descriptionEs: 'Desmontaje seguro, poda de copa o retiro de ramas peligrosas',
      },
      {
        id: 'debris-hauling',
        icon: 'truck',
        price: 600,
        labelEn: 'Storm Debris & Wood Hauling',
        labelEs: 'Retiro y Acarreo de Escombros y Madera',
        descriptionEn: 'Dump-trailer loading and disposal of cut timber, brush piles & storm waste',
        descriptionEs: 'Carga en remolque de volteo y retiro de troncos, ramas y escombros',
      },
      {
        id: 'grading',
        icon: 'wrench',
        price: 650,
        labelEn: 'Rough Grading & Leveling Finish',
        labelEs: 'Nivelación y Afinado del Terreno',
        descriptionEn: 'Skid steer grading and root raking to leave your cleared lot flat and usable',
        descriptionEs: 'Nivelación con cargador y rastrillado de raíces para un lote parejo',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Family-Owned & Operated Land Clearing & Tree Care in St. Johns County',
        es: 'Empresa Familiar de Limpieza de Terrenos y Árboles en St. Johns County',
      },
      licensedLabel: {
        en: 'Licensed & Insured · Family-Owned',
        es: 'Con Licencia y Seguro · Negocio Familiar',
      },
      spanishBadge: {
        en: 'St. Johns County & Northeast FL',
        es: 'St. Johns County y Noreste de FL',
      },
      subheadline: {
        en: "Clint's Land Services delivers professional, affordably priced land clearing, forestry mulching, brush mowing, tree removal, trimming, stump removal, demolition, and storm cleanup across Hastings, St. Augustine, Palatka & Jacksonville. Free on-site estimates.",
        es: "Clint's Land Services ofrece limpieza de terrenos, trituración forestal, corte de maleza, tala y poda de árboles, extracción de tocones, demolición y limpieza de tormentas en Hastings, St. Augustine, Palatka y Jacksonville. Estimados gratis en sitio.",
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (904) 669-3137',
        es: 'Llamar (904) 669-3137',
      },
      serviceAreaPrefix: {
        en: 'Proudly Serving',
        es: 'Atendiendo en',
      },
      formTitle: {
        en: 'Get Your Free Estimate',
        es: 'Solicita Tu Estimado Gratis',
      },
      formSubtitle: {
        en: "Share your property details with Clint's team in Hastings — or call (904) 669-3137 directly.",
        es: "Envía los detalles de tu terreno al equipo de Clint en Hastings — o llama al (904) 669-3137.",
      },
    },
    estimator: {
      kicker: {
        en: 'Preliminary Planning · Residential, Commercial & Rural',
        es: 'Planificación Preliminar · Residencial, Comercial y Rural',
      },
      title: {
        en: "Clint's Land Services Lot Estimator",
        es: 'Calculadora de Limpieza de Terrenos',
      },
      subtitle: {
        en: 'Get a quick ballpark range for forestry mulching, brush mowing, lot clearing, stump removal, tree care, or debris hauling across St. Johns County & Northeast Florida.',
        es: 'Obtén un rango preliminar para trituración forestal, corte de maleza, desmonte, tocones, árboles o acarreo en St. Johns County y el noreste de Florida.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Tree proximity to structures, crane needs, haul-off volume, and site access are confirmed during your free on-site estimate.',
        es: 'Cifras preliminares de referencia. La cercanía de árboles a estructuras, uso de grúa, volumen de escombros y acceso se confirman en la visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free On-Site Estimate',
        es: 'Solicita Tu Estimado Gratis en Sitio',
      },
      lockFormSubtitle: {
        en: "Send this ballpark range directly to Clint's Land Services to schedule a walk of your property.",
        es: "Envía este rango preliminar a Clint's Land Services para coordinar la visita a tu propiedad.",
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 7:00 AM – 7:00 PM · Hastings, FL Base',
        es: 'Lun – Sáb 7:00 AM – 7:00 PM · Base en Hastings, FL',
      },
      title: {
        en: 'Schedule a Free On-Site Estimate',
        es: 'Agenda Tu Evaluación Gratis en Sitio',
      },
      subtitle: {
        en: 'Pick a convenient window Monday through Saturday for Clint and our crew to inspect your trees, overgrown lot, mulching scope, or demolition project.',
        es: 'Elige un horario de lunes a sábado para que Clint y nuestro equipo evalúen tus árboles, lote con maleza, trituración o demolición.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Services · Licensed & Insured',
        es: '6 Servicios Principales · Con Licencia y Seguro',
      },
      title: {
        en: 'Land Clearing, Mulching & Complete Tree Care',
        es: 'Limpieza de Terrenos, Trituración y Cuidado de Árboles',
      },
      subtitle: {
        en: 'Equipped with John Deere 75G excavators, 329E/333D track loaders, heavy forestry mulching heads, root rakes, brush mowers, and dump trailers to handle jobs big or small.',
        es: 'Equipados con excavadoras John Deere 75G, cargadores 329E/333D, trituradoras forestales, rastrillos de raíces, desbrozadoras y remolques de volteo.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Real Job Photos · St. Augustine, Hastings & St. Johns County',
        es: 'Fotos Reales de Proyectos · St. Augustine y Hastings',
      },
      title: {
        en: "See Clint's Land Services at Work",
        es: 'Nuestro Equipo y Trabajos en Campo',
      },
      subtitle: {
        en: "Nine real field photographs from Clint's Land Services — massive oak stump extractions, Deere forestry mulching, brush mowing, structural demolition, debris hauling, and crane-assisted tree removal.",
        es: "Nueve fotografías reales de Clint's Land Services: extracción de tocones gigantes, trituración forestal Deere, corte de maleza, demolición, acarreo y tala con grúa.",
      },
    },
    reviews: {
      kicker: {
        en: '4.9★ Rated Local Contractor · Hastings & St. Augustine, FL',
        es: 'Contratista Local 4.9★ · Hastings y St. Augustine, FL',
      },
      title: {
        en: 'Trusted by Homeowners, Farmers & Builders',
        es: 'La Confianza de Propietarios, Agricultores y Constructores',
      },
      subtitle: {
        en: 'Known across St. Johns County for fair pricing tailored to your budget, dependable scheduling, licensed and insured crews, and clean job sites.',
        es: 'Reconocidos en St. Johns County por precios justos, puntualidad, personal con licencia y seguro, y sitios de trabajo impecables.',
      },
      leaveReviewNote: {
        en: "Worked with Clint's Land Services? Leave feedback on Google or connect with us on Facebook.",
        es: "¿Trabajaste con Clint's Land Services? Déjanos tu reseña en Google o visítanos en Facebook.",
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Clearing, Mulching & Tree Service FAQ',
        es: 'Preguntas Sobre Limpieza, Trituración y Árboles',
      },
      subtitle: {
        en: 'Clear answers about our St. Johns County coverage, permits, licensing & insurance, stump extraction, storm cleanup, and free estimate process.',
        es: 'Respuestas claras sobre nuestra cobertura en St. Johns County, permisos, licencia y seguro, tocones, tormentas y estimados gratis.',
      },
    },
    footer: {
      tagline: {
        en: "Clint's Land Services — Family-owned, licensed & insured land clearing and tree service based at 8655 D Beck Rd, Hastings, FL. Serving St. Augustine, Palatka, Jacksonville & all of St. Johns County.",
        es: "Clint's Land Services — Empresa familiar con licencia y seguro en 8655 D Beck Rd, Hastings, FL. Atendiendo St. Augustine, Palatka, Jacksonville y todo St. Johns County.",
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Emma with Clint's Land Services in Hastings & St. Augustine, FL. Ask me about forestry mulching, brush mowing, tree removal, stump extraction, ballpark pricing, or book a free on-site estimate with Clint!",
      welcomeEs:
        "¡Hola! Soy Emma de Clint's Land Services en Hastings y St. Augustine, FL. Pregúntame sobre trituración forestal, corte de maleza, tala de árboles, extracción de tocones, precios o agenda un estimado gratis con Clint.",
      extraInstructions:
        "You are Emma, the friendly bilingual virtual assistant for Clint's Land Services based at 8655 D Beck Rd, Hastings, FL 32145 (St. Johns County, Northeast Florida). Owner: Clinton Crist (Clint). Email: clinton904@yahoo.com. Phone: (904) 669-3137. Hours: Mon-Sat 7:00 AM - 7:00 PM (Sun Closed). Licensed & insured, family-owned and operated. Google rating: 4.9 stars (35+ reviews). Profiles: Google Business (https://share.google/4KWtdOU7dy3PQKz7i) and Facebook (https://www.facebook.com/clints.land.services/). Service Area: Hastings, St. Augustine, St. Augustine Beach, Palatka, Elkton, Vilano Beach, Crescent Beach, Fruit Cove, Julington Creek, Nocatee, Fleming Island, Green Cove Springs, Bostwick, Riverdale, Colee Cove, Mill Creek, San Mateo, Pomona Park, Vermont Heights, and Jacksonville. Core Services: Land Clearing & Lot Prep (residential, commercial, contractors, farmers), Forestry Mulching (Deere 329E/333D), Brush Mowing, Tree Removal (including crane-assisted removal near homes), Tree Trimming & Pruning (canopy raising, crown reduction), Stump Removal (excavator root-ball extraction & grinding), Structural Demolition, Lot Grading & Leveling, and Storm Damage & Debris Cleanup. Estimator ballpark figures: Minimum mobilization $1,200; 1/4 acre ~$1,200–$1,950, 1/2 acre ~$1,350–$2,550, 1 acre ~$1,700–$3,750, 2 acres ~$3,100–$6,800, 5+ acres get a 12% bulk discount ($1,450–$3,350/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.",
    },
  },
  services: [
    {
      id: 'land-clearing',
      number: '01',
      icon: 'trees',
      titleEn: 'Land Clearing & Lot Preparation',
      titleEs: 'Limpieza y Preparación de Terrenos',
      summaryEn:
        'Full lot clearing for homeowners, contractors, farmers, and commercial parcels using skid steers, mulching heads, root rakes, and excavators — with guidance on local St. Johns County clearing permits.',
      summaryEs:
        'Desmonte completo para propietarios, contratistas, fincas y parcelas comerciales con cargadores, rastrillos de raíces y excavadoras, incluyendo orientación sobre permisos locales.',
      highlightsEn: [
        'Residential, commercial, farm & industrial lots',
        'Root raking, grading & lot leveling',
        'Local code & clearing permit assistance',
      ],
      highlightsEs: [
        'Lotes residenciales, comerciales y agrícolas',
        'Rastrillado de raíces y nivelación de lotes',
        'Asesoría en permisos de St. Johns County',
      ],
    },
    {
      id: 'forestry-mulching',
      number: '02',
      icon: 'layers',
      titleEn: 'Forestry Mulching',
      titleEs: 'Trituración Forestal',
      summaryEn:
        'High-efficiency John Deere 329E and 333D forestry mulchers shred thick brush, vines, palmetto, and small trees directly into protective organic ground mulch in a single clean pass.',
      summaryEs:
        'Trituradoras forestales John Deere 329E y 333D que convierten maleza densa, palmas y árboles pequeños en abono orgánico protector en una sola pasada limpia.',
      highlightsEn: [
        'No burn piles or heavy soil erosion',
        'Leaves natural erosion-controlling mulch layer',
        'Ideal for hunting trails, fence lines & views',
      ],
      highlightsEs: [
        'Sin pilas de quema ni erosión excesiva',
        'Deja capa natural protectora en el suelo',
        'Ideal para cercas, senderos y vistas despejadas',
      ],
    },
    {
      id: 'brush-mowing',
      number: '03',
      icon: 'wheat',
      titleEn: 'Brush Mowing & Pasture Recovery',
      titleEs: 'Corte de Maleza y Recuperación de Pastos',
      summaryEn:
        'Heavy-duty rotary brush mowing clears overgrown fields, rural acreage, fence rows, and vacant lots quickly and cost-effectively without disturbing desired shade trees.',
      summaryEs:
        'Desbroce pesado para recuperar campos cubiertos de maleza, terrenos rurales, cercas y lotes vacíos de forma rápida y económica preservando los árboles deseados.',
      highlightsEn: [
        'Thick grass, weeds & woody scrub mowing',
        'Fast turnaround for multi-acre properties',
        'Preserves healthy oaks & desirable trees',
      ],
      highlightsEs: [
        'Corte de pasto alto, maleza y matorral leñoso',
        'Avance rápido en propiedades de varios acres',
        'Conserva robles sanos y árboles seleccionados',
      ],
    },
    {
      id: 'tree-removal',
      number: '04',
      icon: 'shield',
      titleEn: 'Tree Removal & Crane Work',
      titleEs: 'Tala de Árboles y Trabajo con Grúa',
      summaryEn:
        'Safe dismantling of small, large, dead, or storm-damaged trees near homes, garages, and power lines — utilizing rigging and crane support when tight urban lots require zero-impact lifting.',
      summaryEs:
        'Desmontaje seguro de árboles pequeños, grandes, secos o dañados cerca de casas y cables, con aparejos y apoyo de grúa para espacios reducidos.',
      highlightsEn: [
        'Safe lowering over roofs & valuable plantings',
        'Crane-assisted removals for massive live oaks',
        'Full wood, brush & yard debris cleanup',
      ],
      highlightsEs: [
        'Descenso seguro junto a techos y jardines',
        'Tala con grúa para robles de gran tamaño',
        'Limpieza total de madera, ramas y residuos',
      ],
    },
    {
      id: 'tree-trimming',
      number: '05',
      icon: 'disc',
      titleEn: 'Tree Trimming, Canopy Raising & Pruning',
      titleEs: 'Poda, Elevación de Copa y Mantenimiento',
      summaryEn:
        'Professional pruning, crown reduction, and canopy raising to improve tree health, protect roofs during Florida storms, open sunlight, and clear driveways and walkways.',
      summaryEs:
        'Poda profesional, reducción y elevación de copa para mejorar la salud del árbol, proteger techos ante tormentas y despejar accesos y entradas.',
      highlightsEn: [
        'Crown reduction & deadwood removal',
        'Canopy raising for roofs, yards & drives',
        'Fully insured for work near utilities',
      ],
      highlightsEs: [
        'Reducción de copa y retiro de ramas secas',
        'Elevación de copa sobre techos y entradas',
        'Seguro completo para trabajos cerca de líneas',
      ],
    },
    {
      id: 'stump-demolition',
      number: '06',
      icon: 'shovel',
      titleEn: 'Stump Removal, Demolition & Storm Cleanup',
      titleEs: 'Tocones, Demolición y Limpieza de Tormentas',
      summaryEn:
        'Complete Deere 75G excavator root-ball extraction, stump removal, light structural demolition, fallen tree emergency storm cleanup, and dump-trailer hauling across Northeast Florida.',
      summaryEs:
        'Extracción completa de raíces y tocones con excavadora Deere 75G, demolición estructural ligera, limpieza tras tormentas y retiro de escombros en remolque.',
      highlightsEn: [
        'Massive oak root-ball & stump extraction',
        'Old shed & small structure demolition',
        'Storm damage cleanup & debris hauling',
      ],
      highlightsEs: [
        'Extracción de tocones y raíces de gran tamaño',
        'Demolición de cobertizos y estructuras',
        'Limpieza de daños por tormenta y acarreo',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'cls-work-01',
      url: '/assets/cls/work-01.jpg',
      titleEn: 'Giant Oak Root-Ball Extraction',
      titleEs: 'Extracción de Tocón Gigante de Roble',
      locationEn: 'St. Johns County, FL · Excavator Work',
      locationEs: 'St. Johns County, FL · Excavación',
      captionEn:
        'John Deere 75G excavator hoisting a massive pulled oak stump and root ball on a sunny Northeast Florida property clearing job.',
      captionEs:
        'Excavadora John Deere 75G levantando un enorme tocón y cepellón de roble extraído en una obra en el noreste de Florida.',
    },
    {
      id: 'cls-work-02',
      url: '/assets/cls/work-02.jpg',
      titleEn: 'Waterfront Homesite Stump Removal',
      titleEs: 'Extracción de Tocón en Propiedad Costera',
      locationEn: 'St. Augustine Area · Residential Clearing',
      locationEs: 'Área de St. Augustine · Residencial',
      captionEn:
        'Crew operating safely next to a custom riverfront home, pulling an oversized trunk and deep root system with precision.',
      captionEs:
        'Equipo operando con seguridad junto a una residencia frente al río, extrayendo un tronco de gran diámetro y sus raíces.',
    },
    {
      id: 'cls-work-03',
      url: '/assets/cls/work-03.jpg',
      titleEn: 'Wooded Lot Clearing & Timber Removal',
      titleEs: 'Desmonte de Lote y Retiro de Troncos',
      locationEn: 'Hastings, FL · Lot Clearing',
      locationEs: 'Hastings, FL · Limpieza de Lote',
      captionEn:
        'Deere 75G grapple thumb gripping and uprooting standing timber trunks to open up overgrown rural acreage for construction.',
      captionEs:
        'Excavadora Deere 75G con pinza hidráulica arrancando troncos para despejar terreno rural destinado a construcción.',
    },
    {
      id: 'cls-work-04',
      url: '/assets/cls/work-04.jpg',
      titleEn: 'Brush Mowing & Field Recovery',
      titleEs: 'Corte de Maleza y Recuperación de Campo',
      locationEn: 'St. Johns County · Brush Mowing',
      locationEs: 'St. Johns County · Desbroce',
      captionEn:
        'Heavy rotary brush mower mounted on a tracked skid steer reclaiming dense overgrown pasture while preserving mature pines and oaks.',
      captionEs:
        'Desbrozadora pesada sobre cargador de orugas recuperando terreno cubierto de maleza mientras conserva pinos y robles maduros.',
    },
    {
      id: 'cls-work-05',
      url: '/assets/cls/work-05.jpg',
      titleEn: 'Commercial Forestry Mulching Head',
      titleEs: 'Trituradora Forestal Comercial',
      locationEn: 'Northeast FL · John Deere 333D',
      locationEs: 'Noreste de FL · John Deere 333D',
      captionEn:
        'Close-up of our carbide-tooth forestry mulching drum turning Florida scrub, palmettos, and saplings directly into clean ground mulch.',
      captionEs:
        'Detalle del tambor de trituración forestal con dientes de carburo que convierte maleza y arbustos en mantillo orgánico.',
    },
    {
      id: 'cls-work-06',
      url: '/assets/cls/work-06.jpg',
      titleEn: 'Cleared Parcel & Debris Hauling',
      titleEs: 'Parcela Despejada y Acarreo de Residuos',
      locationEn: 'Hastings / Elkton Area · Hauling',
      locationEs: 'Área de Hastings / Elkton · Acarreo',
      captionEn:
        'Deere 75G excavator loading uprooted stumps and clearing debris directly into our heavy dump trailer for clean site disposal.',
      captionEs:
        'Excavadora Deere 75G cargando tocones y residuos de limpieza en nuestro remolque de volteo para dejar el terreno impecable.',
    },
    {
      id: 'cls-work-07',
      url: '/assets/cls/work-07.jpg',
      titleEn: 'Structural Demolition & Site Tear-Down',
      titleEs: 'Demolición Estructural y Despeje',
      locationEn: 'St. Augustine, FL · Demolition',
      locationEs: 'St. Augustine, FL · Demolición',
      captionEn:
        'Careful excavation and tear-down of a fire-damaged residential structure surrounded by preserved Spanish moss live oaks.',
      captionEs:
        'Demolición cuidadosa de una estructura dañada rodeada de robles vivos preservados con total seguridad.',
    },
    {
      id: 'cls-work-08',
      url: '/assets/cls/work-08.jpg',
      titleEn: 'Debris Cleanup & Load-Out',
      titleEs: 'Limpieza de Escombros y Carga',
      locationEn: 'St. Johns County · Site Cleanup',
      locationEs: 'St. Johns County · Limpieza',
      captionEn:
        'Complete demolition sorting and debris pile consolidation preparing a clean, build-ready residential pad for new construction.',
      captionEs:
        'Consolidación y retiro completo de escombros de demolición preparando el terreno listo para nueva construcción.',
    },
    {
      id: 'cls-work-09',
      url: '/assets/cls/work-09.jpg',
      titleEn: 'Crane-Assisted Live Oak Removal',
      titleEs: 'Tala de Roble Asistida con Grúa',
      locationEn: 'St. Augustine, FL · Tree Removal',
      locationEs: 'St. Augustine, FL · Tala de Árboles',
      captionEn:
        'Precision crane lift hoisting heavy oak canopy sections safely away from surrounding property with our ground crew coordinating below.',
      captionEs:
        'Grúa de precisión izando secciones pesadas de roble con seguridad junto a nuestro equipo de tierra.',
    },
  ],
  reviews: [
    {
      id: 'rev-cls-01',
      author: 'Verified Google Review',
      location: 'St. Augustine, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Reasonably priced with top-notch work. The crew showed up when promised, tackled our overgrown trees and stumps safely, and left the property spotless.',
      textEs:
        'Precios razonables y un trabajo de primera. El equipo llegó a tiempo, retiró árboles y tocones con total seguridad y dejó la propiedad impecable.',
    },
    {
      id: 'rev-cls-02',
      author: 'Verified Google Review',
      location: 'Hastings, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Great family-owned local company. Fair quote with zero pressure for services we did not need, fast communication, and impressive heavy equipment.',
      textEs:
        'Excelente empresa familiar local. Cotización justa sin presionar por servicios innecesarios, comunicación rápida y maquinaria impecable.',
    },
    {
      id: 'rev-cls-03',
      author: 'Verified Google Review',
      location: 'St. Johns County, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Hired them for forestry mulching and lot clearing before building. They cleared thick brush and palmettos efficiently while saving every oak we wanted kept.',
      textEs:
        'Los contratamos para trituración forestal y limpieza antes de construir. Despejaron toda la maleza y palmas cuidando cada roble que quisimos conservar.',
    },
    {
      id: 'rev-cls-04',
      author: 'Verified Google Review',
      location: 'Palatka, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Professional, licensed, and insured crew that made removing massive stumps and storm debris look easy. Free on-site estimate matched the final bill.',
      textEs:
        'Equipo profesional, con licencia y seguro. Hicieron que retirar tocones gigantes y escombros de tormenta pareciera fácil. El estimado gratis coincidió con el cobro final.',
    },
    {
      id: 'rev-cls-05',
      author: 'Verified Google Review',
      location: 'Elkton, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Responsive and dependable for storm damage cleanup and tree trimming close to our roof. Highly recommend calling Clint for any tree or land work.',
      textEs:
        'Muy atentos y confiables para limpieza tras tormenta y poda cerca del techo. Recomiendo ampliamente llamar a Clint para cualquier trabajo de árboles o terreno.',
    },
    {
      id: 'rev-cls-06',
      author: 'Verified Google Review',
      location: 'Jacksonville, FL',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Hardworking team with honest pricing and great workmanship. They cleared our acreage on schedule and hauled everything away cleanly.',
      textEs:
        'Equipo trabajador, precios honestos y excelente mano de obra. Limpiaron nuestro terreno a tiempo y se llevaron todos los residuos.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: "What areas does Clint's Land Services cover?",
      questionEs: "¿Qué zonas atiende Clint's Land Services?",
      answerEn:
        'From our base at 8655 D Beck Rd in Hastings, FL 32145, we serve St. Johns County and Northeast Florida including St. Augustine, St. Augustine Beach, Palatka, Elkton, Vilano Beach, Crescent Beach, Fruit Cove, Julington Creek, Nocatee, Fleming Island, Green Cove Springs, and Jacksonville.',
      answerEs:
        'Desde nuestra base en 8655 D Beck Rd, Hastings, FL 32145, atendemos St. Johns County y el noreste de Florida: St. Augustine, St. Augustine Beach, Palatka, Elkton, Vilano Beach, Crescent Beach, Fruit Cove, Julington Creek, Nocatee, Fleming Island, Green Cove Springs y Jacksonville.',
    },
    {
      id: 'faq-insured',
      questionEn: 'Are you licensed, insured, and family-owned?',
      questionEs: '¿Son una empresa familiar con licencia y seguro?',
      answerEn:
        "Yes! Clint's Land Services is locally owned and operated by Clinton Crist in Hastings, FL. We carry full liability insurance for residential, commercial, and near-structure tree and land clearing work.",
      answerEs:
        "¡Sí! Clint's Land Services es una empresa familiar operada localmente por Clinton Crist en Hastings, FL. Contamos con seguro de responsabilidad civil completo para obras residenciales y comerciales.",
    },
    {
      id: 'faq-permits',
      questionEn: 'Can you help with St. Johns County lot clearing permits?',
      questionEs: '¿Ayudan con permisos de limpieza de lotes en St. Johns County?',
      answerEn:
        'Yes. We understand local lot-clearing codes and regulations in St. Johns County and surrounding municipalities, and we help guide property owners through the appropriate permit requirements before clearing begins.',
      answerEs:
        'Sí. Conocemos las regulaciones locales de St. Johns County y municipios cercanos y te orientamos sobre los permisos necesarios antes de comenzar la limpieza.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'What is the advantage of forestry mulching over traditional clearing?',
      questionEs: '¿Cuál es la ventaja de la trituración forestal frente al desmonte tradicional?',
      answerEn:
        'Forestry mulching grinds brush, saplings, and undergrowth directly into a protective organic mulch layer right on site — eliminating costly haul-off trips, burn piles, and heavy soil erosion while keeping desirable shade trees intact.',
      answerEs:
        'La trituración forestal convierte maleza y arbustos en mantillo orgánico directamente sobre el suelo, eliminando costos de acarreo y quemas mientras protege contra la erosión y conserva los árboles sanos.',
    },
    {
      id: 'faq-pricing',
      questionEn: 'How do you price tree removal and land clearing jobs?',
      questionEs: '¿Cómo calculan el precio de tala de árboles y limpieza?',
      answerEn:
        'Every job is priced individually based on your actual property needs and budget — so you only pay for the services you need. Estimates are always free and confirmed during an on-site walkthrough.',
      answerEs:
        'Cada proyecto se cotiza de forma individual según las necesidades reales de tu propiedad y tu presupuesto. Todos los estimados en sitio son gratuitos.',
    },
    {
      id: 'faq-contact',
      questionEn: "What are your hours and how do I contact Clint's Land Services?",
      questionEs: "¿Cuál es su horario y cómo contacto a Clint's Land Services?",
      answerEn:
        'We are open Monday through Saturday from 7:00 AM to 7:00 PM (closed Sundays). Call us directly at (904) 669-3137, email clinton904@yahoo.com, or book a free on-site estimate using the calendar on this page.',
      answerEs:
        'Atendemos de lunes a sábado de 7:00 AM a 7:00 PM (domingos cerrado). Llámanos al (904) 669-3137, escribe a clinton904@yahoo.com o agenda tu estimado gratis en el calendario de esta página.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1200;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1200;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1200;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
