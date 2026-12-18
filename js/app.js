/**
 * =========================================================================
 * ASSET_MAP — EASY LOCAL IMAGE INTEGRATION
 * Replace the preview URLs below with your extracted local ZIP image paths
 * (e.g. 'assets/interiors/honey-marble-floor.jpg', 'assets/pavers/garden.jpg')
 * =========================================================================
 */
function tgImg(idx, fallback) {
  if (typeof TEKTON_GRANITE_IMAGES !== 'undefined' && TEKTON_GRANITE_IMAGES.length > 0) {
    const file = TEKTON_GRANITE_IMAGES[idx % TEKTON_GRANITE_IMAGES.length];
    return `Tekton%20Granite_/${encodeURIComponent(file)}`;
  }
  return fallback;
}

const ASSET_MAP = {
  hero: {
    mainInterior: tgImg(49, 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'),
    goldVeinSlab: tgImg(55, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=85'),
    gardenPavers: tgImg(62, 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=85')
  },
  divisions: {
    slabs: tgImg(0, 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85'),
    memorials: tgImg(6, 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1200&q=85'),
    pavers: tgImg(17, 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=85'),
    handicrafts: tgImg(28, 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=1200&q=85'),
    homeSolutions: tgImg(49, 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85')
  },
  process: [
    tgImg(1, 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85'),
    tgImg(50, 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85'),
    tgImg(70, 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=1200&q=85'),
    tgImg(90, 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85')
  ],
  applications: {
    interiors: [
      {
        src: tgImg(75, 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1100&q=85'),
        title: 'Bookmatched Marble Flooring & Staircases',
        tag: 'Luxury Residences'
      },
      {
        src: tgImg(80, 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=85'),
        title: 'Waterfall Granite Kitchen Islands',
        tag: 'Culinary Surfaces'
      },
      {
        src: tgImg(85, 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85'),
        title: 'Gold-Vein Feature Wall Cladding',
        tag: 'Bespoke Interiors'
      }
    ],
    pavers: [
      {
        src: tgImg(95, 'https://images.unsplash.com/photo-1558036117-15d82a90b9b1?auto=format&fit=crop&w=1100&q=85'),
        title: 'Natural Sandstone Garden Patios',
        tag: 'Landscape Architecture'
      },
      {
        src: tgImg(100, 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=900&q=85'),
        title: 'Radial Granite Cobblestone & Walkways',
        tag: 'Urban Streetscapes'
      },
      {
        src: tgImg(105, 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=85'),
        title: 'Curved Retaining Walls & Stone Curbing',
        tag: 'Civic & Estates'
      }
    ],
    memorials: [
      {
        src: tgImg(110, 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=1100&q=85'),
        title: 'Custom-Carved Granite Headstones & Tiered Memorials',
        tag: 'Absolute Black & Grey'
      },
      {
        src: tgImg(115, 'https://images.unsplash.com/photo-1565060169194-19fabf63012c?auto=format&fit=crop&w=900&q=85'),
        title: 'Floral, Dove & Gold-Leaf Engravings',
        tag: 'Tailored Designs'
      },
      {
        src: tgImg(120, 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=85'),
        title: 'Turned Granite Memorial Vases & Bases',
        tag: 'Enduring Craft'
      }
    ],
    handicrafts: [
      {
        src: tgImg(125, 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=1100&q=85'),
        title: 'Hand-Carved Marble Sculptures & Plinths',
        tag: 'Artisanal Heritage'
      },
      {
        src: tgImg(130, 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=85'),
        title: 'Traditional Carved Marble Jharokha Niches',
        tag: 'Architectural Ornament'
      },
      {
        src: tgImg(135, 'https://images.unsplash.com/photo-1599619351208-3e6c839d6828?auto=format&fit=crop&w=900&q=85'),
        title: 'Classical Pedestals & Heritage Urns',
        tag: 'Cultural Artistry'
      }
    ]
  }
};

/**
 * =========================================================================
 * 4 CORE ARCHITECTURAL DIVISIONS
 * =========================================================================
 */
const DIVISIONS = [
  {
    id: 'slabs',
    index: '01',
    title: 'Granite & Marble Slabs & Blocks',
    shortTitle: 'Slabs & Blocks',
    galleryTab: 'interiors',
    image: ASSET_MAP.divisions.slabs,
    summary: 'Quarry-direct gang-saw slabs and raw architectural blocks engineered for luxury flooring, kitchen islands, bookmatched feature walls, staircases, and vanity countertops.',
    highlights: ['Bookmatched Feature Walls', 'Kitchen Islands & Vanities', 'Export Gang-Saw Slabs']
  },
  {
    id: 'memorials',
    index: '02',
    title: 'Marble & Granite Memorial Monuments',
    shortTitle: 'Memorial Monuments',
    galleryTab: 'memorials',
    image: ASSET_MAP.divisions.memorials,
    summary: 'Dignified, custom-designed headstones, tiered memorials, floral and dove engravings, and matched granite vases crafted to your exact architectural drawings.',
    highlights: ['Bespoke Client Designs', 'Precision Floral & Dove Carving', 'European & Global Styles']
  },
  {
    id: 'pavers',
    index: '03',
    title: 'Sandstones & Pavers',
    shortTitle: 'Sandstones & Pavers',
    galleryTab: 'pavers',
    image: ASSET_MAP.divisions.pavers,
    summary: 'Weather-resilient natural sandstone and flamed granite pavers for garden patios, urban walkways, radial cobblestone patterns, curved retaining walls, curbing, and stone benches.',
    highlights: ['Garden Patios & Walkways', 'Radial Cobblestones', 'Curbing & Stone Benches']
  },
  {
    id: 'handicrafts',
    index: '04',
    title: 'Marble Monuments & Handicrafts',
    shortTitle: 'Handicrafts',
    galleryTab: 'handicrafts',
    image: ASSET_MAP.divisions.handicrafts,
    summary: 'Celebrate the artistry of skilled Indian stone artisans with hand-carved marble sculptures, traditional jharokha wall niches, classical pedestals, and cultural heritage treasures.',
    highlights: ['Carved Marble Sculptures', 'Traditional Jharokha Niches', 'Architectural Heritage']
  },
  {
    id: 'home-solutions',
    index: '05',
    title: 'Home Solution',
    shortTitle: 'Home Solution',
    galleryTab: 'interiors',
    image: ASSET_MAP.divisions.homeSolutions,
    summary: 'Turnkey natural stone solutions for modern residences — custom kitchen countertops, bathroom vanities, staircases, flooring, and bespoke interior wall cladding.',
    highlights: ['Kitchen Countertops', 'Bathroom Vanities', 'Flooring & Staircases']
  }
];

/**
 * =========================================================================
 * COMPLETE 48-STONE CATALOG WITH UNIQUE PROCEDURAL MINERAL TEXTURES
 * Every single one of the 48 varieties from the Tekton International PDF
 * =========================================================================
 */
const COLOR_FAMILIES = [
  { id: 'all', label: 'All 48' },
  { id: 'whites', label: 'Whites & Ivories' },
  { id: 'blacks', label: 'Blacks & Greys' },
  { id: 'golds', label: 'Golds & Browns' },
  { id: 'reds', label: 'Reds & Pinks' },
  { id: 'exotics', label: 'Greens & Exotics' }
];

const STONES_DATA = [
  // --- WHITES & IVORIES (8) ---
  { name: 'Moon White', family: 'whites', familyLabel: 'Whites & Ivories', base: '#EAE8E4', accent1: '#BDB9B2', accent2: '#7A7571', style: 'speckle-wave', desc: 'Luminous silvery-white granite accented by delicate grey mineral swirls and soft burgundy-grey flecks.' },
  { name: 'P White', family: 'whites', familyLabel: 'Whites & Ivories', base: '#E4E3E0', accent1: '#A5A39F', accent2: '#555350', style: 'fine-grain', desc: 'Uniform platinum-white granite with crisp, fine-grained charcoal and silver mineral crystals.' },
  { name: 'Viscont White', family: 'whites', familyLabel: 'Whites & Ivories', base: '#ECECEB', accent1: '#595E63', accent2: '#23272B', style: 'bold-vein', desc: 'Dramatic flowing waves of smoky charcoal and silver-grey sweeping across a crisp white canvas.' },
  { name: 'Aristo White', family: 'whites', familyLabel: 'Whites & Ivories', base: '#E6E9EC', accent1: '#6D7A84', accent2: '#2F3942', style: 'cloud-vein', desc: 'Refined cool-white granite featuring cascading slate-blue and graphite crystalline movement.' },
  { name: 'Aspen White', family: 'whites', familyLabel: 'Whites & Ivories', base: '#EFECE7', accent1: '#B5ADA1', accent2: '#5B554E', style: 'speckle-wave', desc: 'Bright frost-white stone enriched with soft taupe mineral clusters and subtle silver veining.' },
  { name: 'New Kashmir White', family: 'whites', familyLabel: 'Whites & Ivories', base: '#EEECE8', accent1: '#9C968E', accent2: '#6B4E4A', style: 'fine-grain', desc: 'Classic ivory-white granite flecked with muted grey clouds and signature garnet-berry mineral dots.' },
  { name: 'Astoria Ivory', family: 'whites', familyLabel: 'Whites & Ivories', base: '#EAE1D0', accent1: '#B89E7A', accent2: '#6D5841', style: 'cloud-vein', desc: 'Warm creamy-ivory background threaded with golden-sand veins and gentle espresso mineral accents.' },
  { name: 'Alaska White', family: 'whites', familyLabel: 'Whites & Ivories', base: '#EAE7E2', accent1: '#8D867D', accent2: '#3B3632', style: 'crystalline', desc: 'Frosty pale-silver and warm ivory granite punctuated by bold dark-onyx crystalline clusters.' },

  // --- BLACKS & GREYS (15) ---
  { name: 'Tan Black', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#211E1D', accent1: '#5C4338', accent2: '#8B6854', style: 'fine-grain', desc: 'Deep obsidian granite infused with subtle warm bronze-mahogany mineral flecks.' },
  { name: 'Steel Grey', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#4C5054', accent1: '#7B8187', accent2: '#2B2E31', style: 'crystalline', desc: 'Architectural mid-charcoal granite prized for its metallic silver-grey sheen and uniform crystal structure.' },
  { name: 'Ash Black', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#2D2F31', accent1: '#5E6266', accent2: '#18191B', style: 'fine-grain', desc: 'Sophisticated matte-charcoal granite with subtle ash-silver micro-grains.' },
  { name: 'Coral Black', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#232426', accent1: '#646669', accent2: '#111214', style: 'speckle-wave', desc: 'Rich dark-slate granite highlighted by soft smoky-grey clouding and fine mineral sparkle.' },
  { name: 'Magic Black', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#191A1C', accent1: '#494E54', accent2: '#8E949B', style: 'cloud-vein', desc: 'Midnight-black granite interlaced with wispy silver-mist movement and reflective crystalline facets.' },
  { name: 'Black Forest', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#141413', accent1: '#A88958', accent2: '#D8CFC2', style: 'bold-vein', desc: 'Striking jet-black granite traversed by luminous ribbons of warm ivory, silver, and antique gold.' },
  { name: 'Black Marquino', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#161616', accent1: '#EAE7E1', accent2: '#75716B', style: 'bold-vein', desc: 'High-contrast charcoal-black stone dramatized by swirling white and pewter mineral veins.' },
  { name: 'Bengal Black', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#1F2124', accent1: '#43484E', accent2: '#0F1012', style: 'fine-grain', desc: 'Dense, fine-grained dark granite renowned for mirror-like polishing and monument longevity.' },
  { name: 'Pearl Black', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#1E2126', accent1: '#5E6B7A', accent2: '#0E1013', style: 'crystalline', desc: 'Deep midnight-charcoal stone illuminated by iridescent pearlescent silver-blue mica crystals.' },
  { name: 'Black Impala', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#343638', accent1: '#62666A', accent2: '#1B1C1E', style: 'fine-grain', desc: 'Classic salt-and-pepper dark grey granite offering timeless uniformity for facades and memorials.' },
  { name: 'Tiger Black', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#1C1B1A', accent1: '#7B6754', accent2: '#3B342E', style: 'bold-vein', desc: 'Charcoal-black granite streaked with organic smoky-bronze and pewter tiger-stripe patterns.' },
  { name: 'Absolute Black (W)', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#111214', accent1: '#2A2C30', accent2: '#080809', style: 'ultra-solid', desc: 'Warangal-grade pure jet-black granite prized for ultra-fine grain and razor-sharp engraving clarity.' },
  { name: 'Absolute Black (Med)', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#15171A', accent1: '#353940', accent2: '#0B0C0E', style: 'fine-grain', desc: 'Medium-grain deep black granite combining profound darkness with subtle crystalline depth.' },
  { name: 'Black Galaxy', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#101011', accent1: '#CFA15C', accent2: '#E7C888', style: 'galaxy-sparkle', desc: 'Iconic pitch-black Indian granite shimmering with natural golden-copper bronzite starlight flecks.' },
  { name: 'Absolute Black', family: 'blacks', familyLabel: 'Blacks & Greys', base: '#0E0E0F', accent1: '#232426', accent2: '#060607', style: 'ultra-solid', desc: 'Signature deep obsidian granite offering unmatched architectural minimalism and mirror polish.' },

  // --- GOLDS & BROWNS (9) ---
  { name: 'Tan Brown', family: 'golds', familyLabel: 'Golds & Browns', base: '#3A2820', accent1: '#8B5A3C', accent2: '#1E1512', style: 'crystalline', desc: 'Rich espresso-brown granite studded with warm chestnut, mahogany, and dark obsidian crystals.' },
  { name: 'Ocean Brown', family: 'golds', familyLabel: 'Golds & Browns', base: '#5D4638', accent1: '#9E7D64', accent2: '#2D221B', style: 'cloud-vein', desc: 'Warm cocoa-brown granite flowing with undulating caramel and dark-umber mineral waves.' },
  { name: 'Ivory Brown', family: 'golds', familyLabel: 'Golds & Browns', base: '#D8C7B2', accent1: '#9E7A5B', accent2: '#5D4433', style: 'speckle-wave', desc: 'Soft champagne-ivory granite gently brushed with warm cinnamon and toasted-almond veining.' },
  { name: 'Imperial Gold', family: 'golds', familyLabel: 'Golds & Browns', base: '#D8B97E', accent1: '#A87C3B', accent2: '#F3E5C8', style: 'cloud-vein', desc: 'Opulent honey-gold granite layered with warm amber ripples and luminous cream highlights.' },
  { name: 'New Kashmir Gold', family: 'golds', familyLabel: 'Golds & Browns', base: '#DEC48F', accent1: '#B18847', accent2: '#7D5C34', style: 'speckle-wave', desc: 'Radiant golden-ochre stone enriched by soft russet flecks and flowing sunlit striations.' },
  { name: 'Colonial Gold', family: 'golds', familyLabel: 'Golds & Browns', base: '#DFC99B', accent1: '#A68352', accent2: '#5E4B39', style: 'crystalline', desc: 'Warm sandy-gold granite dotted with charcoal and warm bronze mineral accents.' },
  { name: 'Aspen Gold', family: 'golds', familyLabel: 'Golds & Browns', base: '#E4D2AF', accent1: '#B7935F', accent2: '#6E5A42', style: 'cloud-vein', desc: 'Light butterscotch and travertine-gold granite with organic taupe mineral veining.' },
  { name: 'Crystal Yellow', family: 'golds', familyLabel: 'Golds & Browns', base: '#D5B26B', accent1: '#9C7A3C', accent2: '#4E412D', style: 'fine-grain', desc: 'Vibrant golden-amber granite featuring consistent crystalline texture for grand flooring.' },
  { name: 'Golden Dunes', family: 'golds', familyLabel: 'Golds & Browns', base: '#CEB288', accent1: '#8D673D', accent2: '#473626', style: 'bold-vein', desc: 'Desert-inspired warm sand and bronze granite swept with dramatic wind-sculpted veins.' },

  // --- REDS & PINKS (6) ---
  { name: 'New Imperial Red', family: 'reds', familyLabel: 'Reds & Pinks', base: '#8E2B24', accent1: '#C14A3B', accent2: '#3B1917', style: 'crystalline', desc: 'Regal crimson-terracotta granite with vivid ruby crystals and fine dark-mineral contrast.' },
  { name: 'Volcanic Red', family: 'reds', familyLabel: 'Reds & Pinks', base: '#6E2622', accent1: '#B04638', accent2: '#231616', style: 'bold-vein', desc: 'Deep magma-red granite laced with dramatic charcoal-black veining and ember highlights.' },
  { name: 'Red Multicolor', family: 'reds', familyLabel: 'Reds & Pinks', base: '#7E322C', accent1: '#B85A4B', accent2: '#2A2222', style: 'cloud-vein', desc: 'Expressive terracotta-red and smoky-charcoal waves creating bold architectural statements.' },
  { name: 'Rosy Pink', family: 'reds', familyLabel: 'Reds & Pinks', base: '#CFA199', accent1: '#9E6A63', accent2: '#4C3D3B', style: 'fine-grain', desc: 'Soft blush-rose granite speckled with warm quartz and subtle charcoal mineral grains.' },
  { name: 'Chima Pink', family: 'reds', familyLabel: 'Reds & Pinks', base: '#D7AFA6', accent1: '#AA786E', accent2: '#634E4A', style: 'fine-grain', desc: 'Delicate pastel-coral granite favored for bright, inviting architectural facades and stairs.' },
  { name: 'Astoria Pink', family: 'reds', familyLabel: 'Reds & Pinks', base: '#DFC4B8', accent1: '#B58978', accent2: '#6D544A', style: 'speckle-wave', desc: 'Warm dusty-rose and cream granite threaded with gentle mocha and blush mineral movement.' },

  // --- GREENS, BLUES & EXOTICS (10) ---
  { name: 'Hassan Green', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#21352C', accent1: '#446656', accent2: '#111B16', style: 'fine-grain', desc: 'Deep forest-emerald granite with refined dark-jade crystalline uniformity and rich luster.' },
  { name: 'Surf Green', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#5E7469', accent1: '#9BB0A5', accent2: '#2C3A33', style: 'cloud-vein', desc: 'Organic sage-and-seafoam granite flowing with misty white and deep pine mineral waves.' },
  { name: 'Colombo Juprana', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#BFA48E', accent1: '#7E5E4F', accent2: '#483D3B', style: 'bold-vein', desc: 'Exotic swirling bands of warm peach, mauve-grey, and rich espresso in rhythmic movement.' },
  { name: 'Bash Paradiso', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#59484B', accent1: '#9B7572', accent2: '#262124', style: 'cloud-vein', desc: 'Smoky plum-grey and rosewood granite intertwined with swirling charcoal mineral ribbons.' },
  { name: 'Paradiso Classic', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#4E4348', accent1: '#8D6C72', accent2: '#221E22', style: 'bold-vein', desc: 'Timeless violet-grey and burgundy-swirl granite cherished for sculptural memorials and countertops.' },
  { name: 'New Sapphire', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#3C4652', accent1: '#6D8198', accent2: '#1E2228', style: 'crystalline', desc: 'Deep slate-sapphire and brown-black granite glittering with distinctive blue quartz crystals.' },
  { name: 'Atlantico', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#69747D', accent1: '#A5B2BC', accent2: '#333A40', style: 'cloud-vein', desc: 'Oceanic storm-grey and silver-blue stone evoking serene coastal mineral strata.' },
  { name: 'New Himalayan', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#746D73', accent1: '#B09D97', accent2: '#3B363C', style: 'bold-vein', desc: 'Misty lavender-grey and warm sandstone veins flowing like alpine mountain ridges.' },
  { name: 'Blue Dunes', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#B9B5AE', accent1: '#6E7F8C', accent2: '#463E38', style: 'bold-vein', desc: 'Sought-after architectural granite blending pale ivory dunes with misty glacier-blue and warm taupe veins.' },
  { name: 'Monte Cristo', family: 'exotics', familyLabel: 'Greens & Exotics', base: '#AEBBB8', accent1: '#6D8582', accent2: '#3B4A48', style: 'speckle-wave', desc: 'Luminous pale-celadon and icy-grey granite streaked with delicate mineral blue-green bands.' }
];

/**
 * Generates a rich, distinct procedural CSS background for each stone variety
 * based on its color palette and geological texture style.
 */
function buildStoneTextureCSS(stone) {
  const { base, accent1, accent2, style } = stone;
  switch (style) {
    case 'galaxy-sparkle':
      return `
        radial-gradient(circle at 16% 24%, ${accent2} 0.9px, transparent 2.2px),
        radial-gradient(circle at 64% 18%, ${accent1} 1px, transparent 2.4px),
        radial-gradient(circle at 82% 68%, ${accent2} 0.8px, transparent 2px),
        radial-gradient(circle at 38% 76%, ${accent1} 1.1px, transparent 2.5px),
        radial-gradient(circle at 52% 48%, ${accent2} 0.7px, transparent 1.8px),
        radial-gradient(circle at 22% 84%, ${accent1} 0.8px, transparent 2px),
        linear-gradient(135deg, #171718 0%, ${base} 50%, #1B1917 100%)
      `;
    case 'bold-vein':
      return `
        repeating-linear-gradient(122deg, transparent 0px, transparent 18px, ${accent1}55 20px, transparent 24px, transparent 42px, ${accent2}44 44px, transparent 49px),
        radial-gradient(ellipse at 25% 30%, ${accent1}40 0%, transparent 58%),
        radial-gradient(ellipse at 78% 72%, ${accent2}38 0%, transparent 55%),
        linear-gradient(135deg, ${base} 0%, ${accent1}33 50%, ${base} 100%)
      `;
    case 'cloud-vein':
      return `
        radial-gradient(ellipse 90% 45% at 20% 25%, ${accent1}66 0%, transparent 65%),
        radial-gradient(ellipse 75% 50% at 80% 75%, ${accent2}55 0%, transparent 65%),
        repeating-linear-gradient(142deg, transparent 0px, transparent 22px, ${accent1}30 26px, transparent 34px),
        linear-gradient(155deg, ${base} 0%, ${accent1}26 52%, ${base} 100%)
      `;
    case 'crystalline':
      return `
        radial-gradient(circle at 20% 30%, ${accent1}88 1.5px, transparent 4px),
        radial-gradient(circle at 70% 22%, ${accent2}88 2px, transparent 5px),
        radial-gradient(circle at 45% 65%, ${accent1}77 1.8px, transparent 4.5px),
        radial-gradient(circle at 85% 78%, ${accent2}77 1.5px, transparent 4px),
        linear-gradient(135deg, ${base} 0%, ${accent1}30 48%, ${accent2}28 100%)
      `;
    case 'ultra-solid':
      return `
        radial-gradient(circle at 30% 30%, rgba(255,255,255,0.06) 0%, transparent 55%),
        radial-gradient(circle at 75% 75%, ${accent1}66 0.6px, transparent 2px),
        linear-gradient(135deg, ${accent1} 0%, ${base} 45%, ${accent2} 100%)
      `;
    case 'speckle-wave':
      return `
        repeating-linear-gradient(112deg, transparent 0px, transparent 14px, ${accent1}42 16px, transparent 21px),
        radial-gradient(circle at 30% 40%, ${accent2}55 1.2px, transparent 3.2px),
        radial-gradient(circle at 75% 60%, ${accent1}66 1.5px, transparent 3.8px),
        linear-gradient(140deg, ${base} 0%, ${accent1}25 55%, ${base} 100%)
      `;
    default: // fine-grain
      return `
        radial-gradient(circle at 25% 25%, ${accent1}88 1px, transparent 2.8px),
        radial-gradient(circle at 75% 75%, ${accent2}88 1px, transparent 2.8px),
        radial-gradient(circle at 60% 35%, ${accent1}66 0.8px, transparent 2.4px),
        linear-gradient(135deg, ${base} 0%, ${accent1}22 50%, ${base} 100%)
      `;
  }
}

function getBackgroundSizeCSS(style) {
  if (style === 'galaxy-sparkle') return '56px 56px, 74px 74px, 48px 48px, 66px 66px, 84px 84px, 62px 62px, 100% 100%';
  if (style === 'crystalline') return '22px 22px, 28px 28px, 19px 19px, 25px 25px, 100% 100%';
  if (style === 'fine-grain') return '14px 14px, 18px 18px, 12px 12px, 100% 100%';
  if (style === 'speckle-wave') return '100% 100%, 16px 16px, 22px 22px, 100% 100%';
  return '100% 100%';
}

function getRecommendedUses(family) {
  const map = {
    whites: ['Luxury Flooring', 'Kitchen Islands', 'Wall Cladding', 'Staircases'],
    blacks: ['Memorial Monuments', 'Countertops', 'Architectural Facades', 'Engraved Plaques'],
    golds: ['Grand Foyers', 'Kitchen Countertops', 'Feature Walls', 'Hotel Lobbies'],
    reds: ['Heritage Facades', 'Commercial Flooring', 'Sculptural Accents', 'Countertops'],
    exotics: ['Statement Islands', 'Bookmatched Walls', 'Bespoke Vanities', 'Memorials']
  };
  return map[family] || ['Architectural Slabs', 'Countertops', 'Flooring'];
}

/**
 * =========================================================================
 * FALLBACK IMAGE HANDLER (GUARANTEES ZERO BROKEN IMAGES)
 * =========================================================================
 */
function attachImageFallback(imgEl, label) {
  imgEl.onerror = function () {
    this.onerror = null;
    this.src = `https://placehold.co/900x700/F2EFE9/5E5A54?text=${encodeURIComponent(label || 'Tekton+Natural+Stone')}`;
  };
}

/**
 * =========================================================================
 * TOAST NOTIFICATION HELPER
 * =========================================================================
 */
let toastTimeout = null;
function showToast(title, message) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-message').textContent = message;
  toast.classList.remove('translate-y-24', 'opacity-0', 'pointer-events-none');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('translate-y-24', 'opacity-0', 'pointer-events-none');
  }, 4200);
}

/**
 * =========================================================================
 * INITIALIZATION ON DOM CONTENT LOADED
 * =========================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  try {
    initHeroAssets();
    initNavigation();
    initScrollProgressAndParallax();
    initPillarsAccordion();
    initStoneCatalog();
    initProcessJourney();
    initSpatialGallery();
    initScrollRevealAndCounters();
    initInquiryForm();
    document.getElementById('footer-year').textContent = new Date().getFullYear();
  } catch (err) {
    console.error('Tekton International UI initialization error:', err);
  }
});

/* --- 1. HERO IMAGES --- */
function initHeroAssets() {
  const mainImg = document.getElementById('hero-img-main');
  const slabImg = document.getElementById('hero-img-slab');
  const paversImg = document.getElementById('hero-img-pavers');

  mainImg.src = ASSET_MAP.hero.mainInterior;
  attachImageFallback(mainImg, 'Polished Marble Interior');

  slabImg.src = ASSET_MAP.hero.goldVeinSlab;
  attachImageFallback(slabImg, 'Bookmatched Gold-Vein Slab');

  paversImg.src = ASSET_MAP.hero.gardenPavers;
  attachImageFallback(paversImg, 'Natural Sandstone Pavers');
}

/* --- 2. STICKY HEADER & MOBILE DRAWER --- */
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 24) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });

  menuBtn.addEventListener('click', () => {
    const isHidden = drawer.classList.toggle('hidden');
    iconOpen.classList.toggle('hidden', !isHidden);
    iconClose.classList.toggle('hidden', isHidden);
    menuBtn.setAttribute('aria-expanded', String(!isHidden));
  });

  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.add('hidden');
      iconOpen.classList.remove('hidden');
      iconClose.classList.add('hidden');
      menuBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* --- 3. READING PROGRESS BAR & SUBTLE rAF PARALLAX --- */
function initScrollProgressAndParallax() {
  const progressBar = document.getElementById('scroll-progress');
  const parallaxEls = Array.from(document.querySelectorAll('.parallax-el'));
  let ticking = false;

  function updateOnScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;

    // Apply gentle parallax only on larger screens and while hero is near viewport
    if (window.innerWidth >= 1024 && scrollTop < 900) {
      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax || '0');
        const yOffset = scrollTop * speed;
        el.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0)`;
      });
    } else if (window.innerWidth < 1024) {
      parallaxEls.forEach(el => { el.style.transform = 'none'; });
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateOnScroll);
      ticking = true;
    }
  }, { passive: true });
}

/* --- 4. FOUR PILLARS EXPANDABLE ACCORDION --- */
function initPillarsAccordion() {
  const container = document.getElementById('pillars-accordion');
  let activeIndex = 0;

  container.innerHTML = DIVISIONS.map((div, idx) => `
    <div class="pillar-panel ${idx === 0 ? 'is-active' : ''} hairline-all shadow-sm" data-index="${idx}" tabindex="0" role="button" aria-expanded="${idx === 0}">
      <div class="pillar-bg" style="background-image: url('${div.image}');"></div>
      <div class="pillar-overlay"></div>

      <div class="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between text-alabaster">
        <!-- Top Row: Index & Collapsed Vertical Title (Desktop) -->
        <div class="flex items-start justify-between">
          <span class="font-serif text-2xl sm:text-3xl font-medium text-alabaster/90">${div.index}</span>
          <span class="hidden lg:block pillar-vertical-title font-serif text-xl tracking-wide text-alabaster/90 mt-4">
            ${div.shortTitle}
          </span>
        </div>

        <!-- Bottom Row: Active Content -->
        <div class="mt-auto">
          <h3 class="pillar-active-header font-serif text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight">
            ${div.title}
          </h3>
          <div class="pillar-details">
            <p class="text-xs sm:text-sm text-alabaster/85 leading-relaxed mt-3 max-w-lg">
              ${div.summary}
            </p>
            <div class="flex flex-wrap gap-2 mt-4">
              ${div.highlights.map(h => `<span class="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-medium">${h}</span>`).join('')}
            </div>
            <button type="button" data-explore="${div.galleryTab}" class="explore-division-btn mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-alabaster text-charcoal text-xs font-semibold uppercase tracking-wider hover:bg-bronze hover:text-alabaster transition-colors">
              Explore Division
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"/></svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  `).join('');

  const panels = Array.from(container.querySelectorAll('.pillar-panel'));

  function setActive(index) {
    activeIndex = index;
    panels.forEach((p, i) => {
      const isCurrent = i === activeIndex;
      p.classList.toggle('is-active', isCurrent);
      p.setAttribute('aria-expanded', String(isCurrent));
    });
  }

  panels.forEach((panel, idx) => {
    panel.addEventListener('click', (e) => {
      if (e.target.closest('.explore-division-btn')) return;
      setActive(idx);
    });
    panel.addEventListener('mouseenter', () => {
      if (window.innerWidth >= 1024) setActive(idx);
    });
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setActive(idx);
      }
    });
  });

  // Explore Division buttons scroll smoothly to Spatial Applications and select matching tab
  container.querySelectorAll('.explore-division-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.explore;
      if (window.selectGalleryCategory) {
        window.selectGalleryCategory(targetTab);
      }
      document.getElementById('applications').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* --- 5. THE 48-STONE INTERACTIVE CATALOG & INSPECTION MODAL --- */
function initStoneCatalog() {
  const filtersWrap = document.getElementById('stone-filters');
  const grid = document.getElementById('stone-grid');
  const searchInput = document.getElementById('stone-search');
  const countLabel = document.getElementById('stone-count-label');
  const emptyState = document.getElementById('stone-empty-state');
  const resetBtn = document.getElementById('reset-stone-filters');
  const datalist = document.getElementById('stone-datalist');

  // Populate form autocomplete datalist with all 48 stones
  datalist.innerHTML = STONES_DATA.map(s => `<option value="${s.name}"></option>`).join('');

  let activeFamily = 'all';
  let searchTerm = '';

  // Render filter pills with exact counts
  function renderFilters() {
    filtersWrap.innerHTML = COLOR_FAMILIES.map(f => {
      const count = f.id === 'all' ? STONES_DATA.length : STONES_DATA.filter(s => s.family === f.id).length;
      const isActive = f.id === activeFamily;
      return `
        <button
          type="button"
          data-family="${f.id}"
          role="tab"
          aria-selected="${isActive}"
          class="px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
            isActive
              ? 'bg-charcoal text-alabaster shadow-sm'
              : 'bg-white text-stonegrey hairline-all hover:border-bronze hover:text-charcoal'
          }"
        >
          ${f.label} <span class="opacity-65 ml-1">(${count})</span>
        </button>
      `;
    }).join('');

    filtersWrap.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFamily = btn.dataset.family;
        renderFilters();
        renderGrid();
      });
    });
  }

  // Render filtered stone cards
  function renderGrid() {
    const query = searchTerm.trim().toLowerCase();
    const filtered = STONES_DATA.filter(stone => {
      const matchesFamily = activeFamily === 'all' || stone.family === activeFamily;
      const matchesSearch =
        !query ||
        stone.name.toLowerCase().includes(query) ||
        stone.familyLabel.toLowerCase().includes(query) ||
        stone.desc.toLowerCase().includes(query);
      return matchesFamily && matchesSearch;
    });

    const visible = (activeFamily === 'all' && !query) ? filtered.slice(0, 10) : filtered;
    countLabel.textContent = `Showing ${visible.length} of ${STONES_DATA.length} varieties`;

    if (visible.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = visible.map(stone => {
      const idx = STONES_DATA.indexOf(stone);
      const mappedIdx = (typeof TEKTON_STONE_IMAGE_BY_NAME !== 'undefined' && stone.name in TEKTON_STONE_IMAGE_BY_NAME)
        ? TEKTON_STONE_IMAGE_BY_NAME[stone.name]
        : (typeof TEKTON_SLAB_IMAGE_INDEX !== 'undefined' && idx >= 0
          ? (TEKTON_SLAB_IMAGE_INDEX[idx] ?? idx)
          : (idx >= 0 ? idx : 0));
      const stoneImg = tgImg(mappedIdx, '');
      const bgCSS = buildStoneTextureCSS(stone).replace(/\s+/g, ' ').trim();
      const bgSize = getBackgroundSizeCSS(stone.style);
      return `
        <button
          type="button"
          data-stone-name="${stone.name}"
          class="stone-card group text-left bg-white rounded-2xl p-2.5 hairline-all shadow-sm hover:shadow-xl hover:shadow-charcoal/10 hover:-translate-y-1 hover:border-bronze/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-bronze/40"
        >
          <div
            class="stone-swatch-surface finish-polished w-full aspect-[4/3] rounded-xl mb-3 shadow-inner relative overflow-hidden"
            style="background: ${bgCSS}; background-size: ${bgSize};"
          >
            ${stoneImg ? `<img src="${stoneImg}" alt="${stone.name}" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.style.display='none'" />` : ''}
            <span class="absolute top-2 right-2 z-10 px-2 py-0.5 rounded-full bg-alabaster/90 backdrop-blur-sm text-[9px] font-semibold uppercase tracking-wider text-charcoal opacity-0 group-hover:opacity-100 transition-opacity">
              Inspect
            </span>
          </div>
          <div class="px-1 pb-1">
            <p class="font-serif text-lg font-semibold text-charcoal leading-tight group-hover:text-bronze transition-colors truncate">${stone.name}</p>
            <p class="text-[10px] uppercase tracking-[0.16em] text-stonegrey mt-0.5">${stone.familyLabel}</p>
          </div>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.stone-card').forEach(card => {
      card.addEventListener('click', () => {
        const found = STONES_DATA.find(s => s.name === card.dataset.stoneName);
        if (found) openStoneModal(found);
      });
    });
  }

  // Live search listener
  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value;
    renderGrid();
  });

  // Reset filters listener
  resetBtn.addEventListener('click', () => {
    activeFamily = 'all';
    searchTerm = '';
    searchInput.value = '';
    renderFilters();
    renderGrid();
  });

  // --- SLAB INSPECTION MODAL ---
  const modal = document.getElementById('stone-modal');
  const modalBackdrop = document.getElementById('stone-modal-backdrop');
  const closeModalBtn = document.getElementById('close-stone-modal');
  const modalPreview = document.getElementById('modal-slab-preview');
  const modalFinishBadge = document.getElementById('modal-finish-badge');
  const modalFinishBtns = Array.from(document.querySelectorAll('#modal-finish-buttons .finish-btn'));
  const modalFamily = document.getElementById('modal-stone-family');
  const modalName = document.getElementById('modal-stone-name');
  const modalDesc = document.getElementById('modal-stone-desc');
  const modalUses = document.getElementById('modal-stone-uses');
  const modalQuoteBtn = document.getElementById('modal-request-quote');
  const modalWhatsappBtn = document.getElementById('modal-whatsapp-btn');

  let currentStone = null;
  let currentFinish = 'polished';

  const finishLabels = {
    polished: 'Polished',
    honed: 'Honed',
    leather: 'Leather',
    flamed: 'Flamed'
  };

  const finishFormMap = {
    polished: 'Polished (95+ Gloss)',
    honed: 'Honed (Satin Matte)',
    leather: 'Leather (Tactile Brushed)',
    flamed: 'Flamed (Anti-Slip Exterior)'
  };

  function setModalFinish(finishKey) {
    currentFinish = finishKey;
    modalPreview.classList.remove('finish-polished', 'finish-honed', 'finish-leather', 'finish-flamed');
    modalPreview.classList.add(`finish-${finishKey}`);
    modalFinishBadge.textContent = finishLabels[finishKey] || 'Polished';

    modalFinishBtns.forEach(btn => {
      const isSelected = btn.dataset.finish === finishKey;
      btn.classList.toggle('bg-charcoal', isSelected);
      btn.classList.toggle('text-alabaster', isSelected);
      btn.classList.toggle('bg-white', !isSelected);
      btn.classList.toggle('text-charcoal', !isSelected);
      btn.classList.toggle('hairline-all', !isSelected);
    });

    if (currentStone) {
      const waText = encodeURIComponent(`Hello Tekton International, I am interested in ${currentStone.name} (${finishLabels[finishKey]} finish). Please share slab photos and pricing.`);
      modalWhatsappBtn.href = `https://wa.me/917573950702?text=${waText}`;
    }
  }

  function openStoneModal(stone) {
    currentStone = stone;
    const bgCSS = buildStoneTextureCSS(stone).replace(/\s+/g, ' ').trim();
    const bgSize = getBackgroundSizeCSS(stone.style);
    modalPreview.style.background = bgCSS;
    modalPreview.style.backgroundSize = bgSize;

    modalFamily.textContent = stone.familyLabel;
    modalName.textContent = stone.name;
    modalDesc.textContent = stone.desc;
    modalUses.innerHTML = getRecommendedUses(stone.family)
      .map(use => `<span class="px-3 py-1 rounded-full bg-travertine text-[11px] font-medium text-charcoal">${use}</span>`)
      .join('');

    setModalFinish('polished');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeStoneModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  modalFinishBtns.forEach(btn => {
    btn.addEventListener('click', () => setModalFinish(btn.dataset.finish));
  });

  closeModalBtn.addEventListener('click', closeStoneModal);
  modalBackdrop.addEventListener('click', closeStoneModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeStoneModal();
    }
  });

  modalQuoteBtn.addEventListener('click', () => {
    if (!currentStone) return;
    const stoneInput = document.getElementById('form-stone');
    const finishSelect = document.getElementById('form-finish');
    if (stoneInput) stoneInput.value = currentStone.name;
    if (finishSelect && finishFormMap[currentFinish]) {
      finishSelect.value = finishFormMap[currentFinish];
    }
    closeStoneModal();
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    showToast('Stone Pre-Filled', `${currentStone.name} (${finishLabels[currentFinish]}) added to the inquiry form.`);
  });

  renderFilters();
  renderGrid();
}

/* --- 6. PERFECTED "OUR PROCESS" — rAF SCROLL TRACKER & CLICK SYNC --- */
function initProcessJourney() {
  const visualsWrap = document.getElementById('process-visuals');
  const cardsList = document.getElementById('process-cards-list');
  const stepPill = document.getElementById('process-step-pill');
  const specBadge = document.getElementById('process-spec-badge');
  const visualTitle = document.getElementById('process-visual-title');
  const dotsWrap = document.getElementById('process-dots');
  const railFill = document.getElementById('process-rail-fill');

  const PROCESS_STEPS = [
    {
      num: '01',
      title: 'Ethical Quarry Sourcing',
      specBadge: 'Geologist Verified Blocks',
      desc: 'Every Tekton slab begins with direct block inspection at premier Indian granite and marble quarries. Our geologists evaluate mineral consistency, vein harmony, and structural density before a single monumental block is selected.',
      tags: ['Direct Block Selection', 'Zero Middlemen'],
      image: ASSET_MAP.process[0],
      fallbackClass: 'process-fallback-0'
    },
    {
      num: '02',
      title: 'Precision Cutting & Mirror Polishing',
      specBadge: 'CNC & Resin-Line Finish',
      desc: 'Multi-wire diamond gang-saws slice massive blocks to exact architectural thicknesses (20mm & 30mm calibrated). Automated Italian resin and polishing lines deliver glass-like 95+ gloss reflectivity and flawless bookmatched veining.',
      tags: ['20mm & 30mm Calibration', '95+ Gloss Mirror Polish'],
      image: ASSET_MAP.process[1],
      fallbackClass: 'process-fallback-1'
    },
    {
      num: '03',
      title: 'Master Artisan Carving & Custom Finishing',
      specBadge: 'Heritage Craftsmanship',
      desc: 'Master Indian stone artisans combine generations-old hand carving with precision CNC engraving to create bespoke memorial reliefs, architectural niches, and tailored Polished, Honed, Leather, or Flamed surface finishes.',
      tags: ['Bespoke Engraving', '4 Surface Finishes'],
      image: ASSET_MAP.process[2],
      fallbackClass: 'process-fallback-2'
    },
    {
      num: '04',
      title: 'Export-Grade Crating & Global Delivery',
      specBadge: 'Zero-Breakage Logistics',
      desc: 'Every finished slab bundle, paver pallet, and carved monument passes multi-point inspection and is secured in fumigated, ISPM-15 seaworthy wooden A-frame crates for safe container transit to global ports.',
      tags: ['ISPM-15 Seaworthy Crates', 'Global Port Delivery'],
      image: ASSET_MAP.process[3],
      fallbackClass: 'process-fallback-3'
    }
  ];

  // 1. Render Left Sticky Showcase Visual Layers (with offline CSS stone fallback)
  visualsWrap.innerHTML = PROCESS_STEPS.map((step, i) => `
    <div class="process-visual-layer ${step.fallbackClass} ${i === 0 ? 'is-active' : ''}">
      <img src="${step.image}" alt="${step.title}" class="w-full h-full object-cover" loading="lazy" />
    </div>
  `).join('');

  visualsWrap.querySelectorAll('img').forEach(img => {
    img.onerror = function () {
      // Gracefully hide broken image so the built-in luxury mineral CSS texture shines through
      this.style.display = 'none';
    };
  });

  // 2. Render Clickable Progress Indicator Bars on Left Showcase
  dotsWrap.innerHTML = PROCESS_STEPS.map((step, i) => `
    <button
      type="button"
      data-dot-step="${i}"
      aria-label="Go to Step ${step.num}: ${step.title}"
      class="process-dot h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
        i === 0 ? 'w-7 bg-alabaster' : 'w-2 bg-alabaster/45 hover:bg-alabaster/80'
      }"
    ></button>
  `).join('');

  // 3. Render 4 Elevated Step Cards (including mobile-only inline visual preview)
  cardsList.innerHTML = PROCESS_STEPS.map((step, i) => `
    <article
      data-step-index="${i}"
      tabindex="0"
      role="button"
      aria-pressed="${i === 0}"
      class="process-card ${i === 0 ? 'is-active' : ''}"
    >
      <!-- Mobile-only inline visual preview (< 1024px) -->
      <div class="lg:hidden relative rounded-xl overflow-hidden aspect-[16/9] mb-4 ${step.fallbackClass} hairline-all">
        <img src="${step.image}" alt="${step.title}" class="w-full h-full object-cover" loading="lazy" />
        <div class="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-charcoal/80 to-transparent flex items-center justify-between">
          <span class="px-2.5 py-0.5 rounded-full bg-alabaster/95 text-[10px] font-semibold uppercase tracking-[0.18em] text-charcoal">STEP ${step.num} / 04</span>
          <span class="text-[10px] font-medium text-alabaster/90">${step.specBadge}</span>
        </div>
      </div>

      <div class="flex items-center justify-between gap-3">
        <span class="font-serif text-3xl sm:text-4xl font-semibold text-bronze leading-none">${step.num}</span>
        <span class="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-[0.18em] text-stonegrey">${step.specBadge}</span>
      </div>

      <h3 class="process-card-title font-serif text-2xl sm:text-[28px] font-medium mt-2.5 leading-snug">
        ${step.title}
      </h3>

      <p class="process-card-desc text-sm sm:text-[15px] leading-relaxed mt-2.5">
        ${step.desc}
      </p>

      <div class="mt-4 flex flex-wrap gap-2">
        ${step.tags.map(tag => `<span class="process-tag px-3 py-1 rounded-full text-[11px] font-medium">${tag}</span>`).join('')}
      </div>
    </article>
  `).join('');

  cardsList.querySelectorAll('img').forEach(img => {
    img.onerror = function () { this.style.display = 'none'; };
  });

  const layers = Array.from(visualsWrap.querySelectorAll('.process-visual-layer'));
  const cards = Array.from(cardsList.querySelectorAll('.process-card'));
  const dots = Array.from(dotsWrap.querySelectorAll('.process-dot'));

  let activeStep = 0;
  let isProgrammaticScroll = false;
  let programmaticTimer = null;

  function setActiveStep(index) {
    if (index < 0 || index >= PROCESS_STEPS.length) return;
    activeStep = index;
    const step = PROCESS_STEPS[index];

    layers.forEach((layer, i) => layer.classList.toggle('is-active', i === index));
    cards.forEach((card, i) => {
      const isCurr = i === index;
      card.classList.toggle('is-active', isCurr);
      card.setAttribute('aria-pressed', String(isCurr));
    });

    stepPill.textContent = `STEP ${step.num} / 04`;
    specBadge.textContent = step.specBadge;
    visualTitle.textContent = step.title;

    // Update animated vertical bronze timeline rail fill (25%, 50%, 75%, 100%)
    railFill.style.height = `${((index + 1) / PROCESS_STEPS.length) * 100}%`;

    dots.forEach((dot, i) => {
      if (i === index) {
        dot.classList.add('w-7', 'bg-alabaster');
        dot.classList.remove('w-2', 'bg-alabaster/45');
      } else {
        dot.classList.remove('w-7', 'bg-alabaster');
        dot.classList.add('w-2', 'bg-alabaster/45');
      }
    });
  }

  function jumpToStep(index) {
    setActiveStep(index);
    isProgrammaticScroll = true;
    clearTimeout(programmaticTimer);

    const targetCard = cards[index];
    if (targetCard) {
      const rect = targetCard.getBoundingClientRect();
      const targetY = window.scrollY + rect.top - (window.innerHeight * 0.28);
      window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' });
    }

    programmaticTimer = setTimeout(() => {
      isProgrammaticScroll = false;
    }, 700);
  }

  // Bind Click & Keyboard Interactions on Cards and Bottom Indicator Dots
  cards.forEach((card, idx) => {
    card.addEventListener('click', () => jumpToStep(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        jumpToStep(idx);
      }
    });
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => jumpToStep(idx));
  });

  // Precise requestAnimationFrame-Throttled Scroll Sync (Focal Point: 42% viewport height)
  let scrollTicking = false;

  function syncStepOnScroll() {
    scrollTicking = false;
    if (isProgrammaticScroll || window.innerWidth < 1024) return;

    const focalY = window.innerHeight * 0.42;
    const firstRect = cards[0].getBoundingClientRect();
    const lastRect = cards[cards.length - 1].getBoundingClientRect();

    // Clamp cleanly when entering top or reaching bottom of the process list
    if (firstRect.top > focalY - 40) {
      if (activeStep !== 0) setActiveStep(0);
      return;
    }
    if (lastRect.bottom < focalY + 40) {
      if (activeStep !== cards.length - 1) setActiveStep(cards.length - 1);
      return;
    }

    let closestIdx = activeStep;
    let minDistance = Infinity;

    cards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const cardCenterY = rect.top + rect.height / 2;
      const dist = Math.abs(cardCenterY - focalY);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== activeStep) {
      setActiveStep(closestIdx);
    }
  }

  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(syncStepOnScroll);
      scrollTicking = true;
    }
  }, { passive: true });

  // Ensure Step 01 is cleanly initialized
  setActiveStep(0);
}

/* --- 7. SPATIAL APPLICATIONS BENTO GALLERY --- */
function initSpatialGallery() {
  const tabsWrap = document.getElementById('gallery-tabs');
  const grid = document.getElementById('gallery-grid');

  const categories = [
    { id: 'interiors', label: 'Interiors & Slabs' },
    { id: 'pavers', label: 'Outdoor Pavers' },
    { id: 'memorials', label: 'Memorial Monuments' },
    { id: 'handicrafts', label: 'Handicrafts' }
  ];

  let activeCategory = 'interiors';

  function renderTabs() {
    tabsWrap.innerHTML = categories.map(cat => {
      const isCurrent = cat.id === activeCategory;
      return `
        <button
          type="button"
          data-cat="${cat.id}"
          role="tab"
          aria-selected="${isCurrent}"
          class="px-4 py-2.5 rounded-full text-xs font-medium transition-all duration-200 ${
            isCurrent
              ? 'bg-charcoal text-alabaster shadow-sm'
              : 'bg-white text-stonegrey hairline-all hover:border-bronze hover:text-charcoal'
          }"
        >
          ${cat.label}
        </button>
      `;
    }).join('');

    tabsWrap.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderTabs();
        renderGrid();
      });
    });
  }

  function renderGrid() {
    const items = ASSET_MAP.applications[activeCategory] || [];
    // Bento spans: 1st item wide hero (7 cols), 2nd & 3rd stacked/paired (5 cols)
    grid.innerHTML = `
      <div class="md:col-span-7 group relative rounded-2xl overflow-hidden bg-white hairline-all shadow-sm min-h-[340px] sm:min-h-[460px]">
        <img src="${items[0].src}" alt="${items[0].title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div class="absolute inset-x-0 bottom-0 p-6 sm:p-7 bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-transparent text-alabaster">
          <span class="text-[10px] font-semibold uppercase tracking-[0.22em] text-bronze bg-alabaster/95 px-2.5 py-1 rounded-full">${items[0].tag}</span>
          <h3 class="font-serif text-2xl sm:text-3xl font-medium mt-2.5">${items[0].title}</h3>
        </div>
      </div>

      <div class="md:col-span-5 flex flex-col gap-5">
        ${items.slice(1).map(item => `
          <div class="group relative flex-1 rounded-2xl overflow-hidden bg-white hairline-all shadow-sm min-h-[220px]">
            <img src="${item.src}" alt="${item.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div class="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent text-alabaster">
              <span class="text-[10px] font-semibold uppercase tracking-[0.22em] text-alabaster/80">${item.tag}</span>
              <h3 class="font-serif text-xl sm:text-2xl font-medium mt-1">${item.title}</h3>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    grid.querySelectorAll('img').forEach(img => {
      attachImageFallback(img, img.alt);
    });
  }

  // Expose selector so "Explore Division" buttons can jump right into a tab
  window.selectGalleryCategory = function (catId) {
    if (ASSET_MAP.applications[catId]) {
      activeCategory = catId;
      renderTabs();
      renderGrid();
    }
  };

  renderTabs();
  renderGrid();
}

/* --- 8. SCROLL REVEAL & ANIMATED METRICS COUNT-UP --- */
function initScrollRevealAndCounters() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));

  // Count-up numbers
  const counters = document.querySelectorAll('.count-up');
  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10) || 0;
      const duration = 1400;
      const startTime = performance.now();

      function tick(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target;
        }
      }

      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(c => counterObserver.observe(c));
}

/* --- 9. INQUIRY FORM VALIDATION & COPY PHONE --- */
function initInquiryForm() {
  const form = document.getElementById('inquiry-form');
  const errorBox = document.getElementById('form-error');
  const copyBtn = document.getElementById('copy-phone-btn');

  // Copy phone number using execCommand for iframe compatibility
  copyBtn.addEventListener('click', () => {
    const tempInput = document.createElement('input');
    tempInput.value = '+917573950702';
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast('Number Copied', '+91 7573950702 copied to your clipboard.');
    } catch (e) {
      showToast('Contact Number', 'Call or WhatsApp us at +91 7573950702.');
    }
    document.body.removeChild(tempInput);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('form-name').value.trim();
    const contact = document.getElementById('form-contact').value.trim();
    const division = document.getElementById('form-division').value;
    const stone = document.getElementById('form-stone').value.trim();
    const finish = document.getElementById('form-finish').value;
    const message = document.getElementById('form-message').value.trim();

    if (!name || !contact || !message) {
      errorBox.textContent = 'Please complete your Name, Email/Phone, and Project Specifications before submitting.';
      errorBox.classList.remove('hidden');
      return;
    }

    errorBox.classList.add('hidden');
    const stoneNote = stone ? ` for ${stone} (${finish})` : ` (${finish})`;
    showToast(
      'Inquiry Received — Thank You',
      `We have registered your request${stoneNote} under ${division}. Our export desk will contact you shortly.`
    );
    form.reset();
  });
}
