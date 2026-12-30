/**
 * =========================================================================
 * 1. FILTER TAXONOMY DEFINITIONS
 * =========================================================================
 */
const FILTER_DIVISIONS = [
  { id: 'slabs', label: 'Granite & Marble Slabs', short: 'Slabs & Blocks' },
  { id: 'marbles', label: 'Marbles', short: 'Marbles' },
  { id: 'memorials', label: 'Memorial Monuments', short: 'Memorials' },
  { id: 'pavers', label: 'Sandstones & Pavers', short: 'Sandstones & Pavers' },
  { id: 'handicrafts', label: 'Marble Handicrafts', short: 'Handicrafts' }
];

const FILTER_COLORS = [
  { id: 'whites', label: 'Whites & Ivories', swatch: '#ECE9E2' },
  { id: 'blacks', label: 'Blacks & Greys', swatch: '#1C1D1F' },
  { id: 'golds', label: 'Golds & Browns', swatch: '#C9A368' },
  { id: 'reds', label: 'Reds & Pinks', swatch: '#9E3B33' },
  { id: 'exotics', label: 'Greens & Exotics', swatch: '#3B594D' }
];

const FILTER_FINISHES = [
  { id: 'Polished', label: 'Polished (95+ Gloss)' },
  { id: 'Honed', label: 'Honed (Satin Matte)' },
  { id: 'Leather', label: 'Leather (Tactile)' },
  { id: 'Flamed', label: 'Flamed / Natural Cleft' },
  { id: 'Carved', label: 'Hand-Carved / Engraved' }
];

const FILTER_PATTERNS = [
  { id: 'bold-vein', label: 'Bold Veining' },
  { id: 'cloud-vein', label: 'Cloud & Wave' },
  { id: 'crystalline', label: 'Crystalline' },
  { id: 'fine-grain', label: 'Fine Grain' },
  { id: 'galaxy-sparkle', label: 'Starlight Sparkle' },
  { id: 'sculpted', label: 'Architectural / Sculpted' }
];

const FILTER_APPLICATIONS = [
  { id: 'Flooring & Cladding', label: 'Flooring & Wall Cladding' },
  { id: 'Kitchen & Vanities', label: 'Kitchen Islands & Vanities' },
  { id: 'Memorials & Headstones', label: 'Memorials & Headstones' },
  { id: 'Outdoor & Paving', label: 'Outdoor Patios & Paving' },
  { id: 'Art & Heritage Decor', label: 'Art & Heritage Decor' }
];

/**
 * =========================================================================
 * 2. ALL 48 GRANITE & MARBLE VARIETIES (FROM TEKTON PDF PAGES 4–15)
 * =========================================================================
 */
const SLAB_STONES = [
  // Page 4
  { name: 'Tan Brown', color: 'golds', base: '#3A2820', accent1: '#8B5A3C', accent2: '#1E1512', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Leather', 'Flamed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Rich espresso-brown granite studded with warm chestnut, mahogany, and obsidian mineral crystals.' },
  { name: 'Tan Black', color: 'blacks', base: '#211E1D', accent1: '#5C4338', accent2: '#8B6854', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Deep obsidian granite infused with subtle warm bronze-mahogany mineral flecks.' },
  { name: 'Moon White', color: 'whites', base: '#EAE8E4', accent1: '#BDB9B2', accent2: '#7A7571', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Luminous silvery-white granite accented by delicate grey mineral swirls and soft burgundy-grey flecks.' },
  { name: 'Steel Grey', color: 'blacks', base: '#4C5054', accent1: '#7B8187', accent2: '#2B2E31', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Leather', 'Flamed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities', 'Outdoor & Paving'], desc: 'Architectural mid-charcoal granite prized for its metallic silver-grey sheen and uniform crystal structure.' },
  // Page 5
  { name: 'Hassan Green', color: 'exotics', base: '#21352C', accent1: '#446656', accent2: '#111B16', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Deep forest-emerald granite with refined dark-jade crystalline uniformity and rich luster.' },
  { name: 'Surf Green', color: 'exotics', base: '#5E7469', accent1: '#9BB0A5', accent2: '#2C3A33', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Organic sage-and-seafoam granite flowing with misty white and deep pine mineral waves.' },
  { name: 'New Imperial Red', color: 'reds', base: '#8E2B24', accent1: '#C14A3B', accent2: '#3B1917', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Memorials & Headstones'], desc: 'Regal crimson-terracotta granite with vivid ruby crystals and fine dark-mineral contrast.' },
  { name: 'Volcanic Red', color: 'reds', base: '#6E2622', accent1: '#B04638', accent2: '#231616', pattern: 'bold-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Deep magma-red granite laced with dramatic charcoal-black veining and ember highlights.' },
  // Page 6
  { name: 'Red Multicolor', color: 'reds', base: '#7E322C', accent1: '#B85A4B', accent2: '#2A2222', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Memorials & Headstones'], desc: 'Expressive terracotta-red and smoky-charcoal waves creating bold architectural statements.' },
  { name: 'Colombo Juprana', color: 'exotics', base: '#BFA48E', accent1: '#7E5E4F', accent2: '#483D3B', pattern: 'bold-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Exotic swirling bands of warm peach, mauve-grey, and rich espresso in rhythmic movement.' },
  { name: 'Bash Paradiso', color: 'exotics', base: '#59484B', accent1: '#9B7572', accent2: '#262124', pattern: 'cloud-vein', finishes: ['Polished', 'Honed'], apps: ['Memorials & Headstones', 'Flooring & Cladding'], desc: 'Smoky plum-grey and rosewood granite intertwined with swirling charcoal mineral ribbons.' },
  { name: 'Paradiso Classic', color: 'exotics', base: '#4E4348', accent1: '#8D6C72', accent2: '#221E22', pattern: 'bold-vein', finishes: ['Polished', 'Honed'], apps: ['Memorials & Headstones', 'Kitchen & Vanities'], desc: 'Timeless violet-grey and burgundy-swirl granite cherished for sculptural memorials and countertops.' },
  // Page 7
  { name: 'P White', color: 'whites', base: '#E4E3E0', accent1: '#A5A39F', accent2: '#555350', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Outdoor & Paving'], desc: 'Uniform platinum-white granite with crisp, fine-grained charcoal and silver mineral crystals.' },
  { name: 'Ash Black', color: 'blacks', base: '#2D2F31', accent1: '#5E6266', accent2: '#18191B', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Leather', 'Flamed'], apps: ['Flooring & Cladding', 'Outdoor & Paving'], desc: 'Sophisticated matte-charcoal granite with subtle ash-silver micro-grains.' },
  { name: 'Coral Black', color: 'blacks', base: '#232426', accent1: '#646669', accent2: '#111214', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Rich dark-slate granite highlighted by soft smoky-grey clouding and fine mineral sparkle.' },
  { name: 'Magic Black', color: 'blacks', base: '#191A1C', accent1: '#494E54', accent2: '#8E949B', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Midnight-black granite interlaced with wispy silver-mist movement and reflective crystalline facets.' },
  // Page 8
  { name: 'Rosy Pink', color: 'reds', base: '#CFA199', accent1: '#9E6A63', accent2: '#4C3D3B', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Outdoor & Paving'], desc: 'Soft blush-rose granite speckled with warm quartz and subtle charcoal mineral grains.' },
  { name: 'Chima Pink', color: 'reds', base: '#D7AFA6', accent1: '#AA786E', accent2: '#634E4A', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Outdoor & Paving'], desc: 'Delicate pastel-coral granite favored for bright, inviting architectural facades and stairs.' },
  { name: 'Crystal Yellow', color: 'golds', base: '#D5B26B', accent1: '#9C7A3C', accent2: '#4E412D', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Outdoor & Paving'], desc: 'Vibrant golden-amber granite featuring consistent crystalline texture for grand flooring.' },
  { name: 'New Sapphire', color: 'exotics', base: '#3C4652', accent1: '#6D8198', accent2: '#1E2228', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Deep slate-sapphire and brown-black granite glittering with distinctive blue quartz crystals.' },
  // Page 9
  { name: 'Atlantico', color: 'exotics', base: '#69747D', accent1: '#A5B2BC', accent2: '#333A40', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Oceanic storm-grey and silver-blue stone evoking serene coastal mineral strata.' },
  { name: 'Ocean Brown', color: 'golds', base: '#5D4638', accent1: '#9E7D64', accent2: '#2D221B', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Warm cocoa-brown granite flowing with undulating caramel and dark-umber mineral waves.' },
  { name: 'Ivory Brown', color: 'golds', base: '#D8C7B2', accent1: '#9E7A5B', accent2: '#5D4433', pattern: 'cloud-vein', finishes: ['Polished', 'Honed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Soft champagne-ivory granite gently brushed with warm cinnamon and toasted-almond veining.' },
  { name: 'New Himalayan', color: 'exotics', base: '#746D73', accent1: '#B09D97', accent2: '#3B363C', pattern: 'bold-vein', finishes: ['Polished', 'Honed'], apps: ['Memorials & Headstones', 'Flooring & Cladding'], desc: 'Misty lavender-grey and warm sandstone veins flowing like alpine mountain ridges.' },
  // Page 10
  { name: 'Viscont White', color: 'whites', base: '#ECECEB', accent1: '#595E63', accent2: '#23272B', pattern: 'bold-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Dramatic flowing waves of smoky charcoal and silver-grey sweeping across a crisp white canvas.' },
  { name: 'Aristo White', color: 'whites', base: '#E6E9EC', accent1: '#6D7A84', accent2: '#2F3942', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Refined cool-white granite featuring cascading slate-blue and graphite crystalline movement.' },
  { name: 'Black Forest', color: 'blacks', base: '#141413', accent1: '#A88958', accent2: '#D8CFC2', pattern: 'bold-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Striking jet-black granite traversed by luminous ribbons of warm ivory, silver, and antique gold.' },
  { name: 'Black Marquino', color: 'blacks', base: '#161616', accent1: '#EAE7E1', accent2: '#75716B', pattern: 'bold-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'High-contrast charcoal-black stone dramatized by swirling white and pewter mineral veins.' },
  // Page 11
  { name: 'Imperial Gold', color: 'golds', base: '#D8B97E', accent1: '#A87C3B', accent2: '#F3E5C8', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Opulent honey-gold granite layered with warm amber ripples and luminous cream highlights.' },
  { name: 'New Kashmir Gold', color: 'golds', base: '#DEC48F', accent1: '#B18847', accent2: '#7D5C34', pattern: 'cloud-vein', finishes: ['Polished', 'Honed'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Radiant golden-ochre stone enriched by soft russet flecks and flowing sunlit striations.' },
  { name: 'Colonial Gold', color: 'golds', base: '#DFC99B', accent1: '#A68352', accent2: '#5E4B39', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Warm sandy-gold granite dotted with charcoal and warm bronze mineral accents.' },
  { name: 'Aspen Gold', color: 'golds', base: '#E4D2AF', accent1: '#B7935F', accent2: '#6E5A42', pattern: 'cloud-vein', finishes: ['Polished', 'Honed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Light butterscotch and travertine-gold granite with organic taupe mineral veining.' },
  // Page 12
  { name: 'Aspen White', color: 'whites', base: '#EFECE7', accent1: '#B5ADA1', accent2: '#5B554E', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Bright frost-white stone enriched with soft taupe mineral clusters and subtle silver veining.' },
  { name: 'New Kashmir White', color: 'whites', base: '#EEECE8', accent1: '#9C968E', accent2: '#6B4E4A', pattern: 'fine-grain', finishes: ['Polished', 'Honed'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Classic ivory-white granite flecked with muted grey clouds and signature garnet-berry mineral dots.' },
  { name: 'Astoria Ivory', color: 'whites', base: '#EAE1D0', accent1: '#B89E7A', accent2: '#6D5841', pattern: 'cloud-vein', finishes: ['Polished', 'Honed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Warm creamy-ivory background threaded with golden-sand veins and gentle espresso mineral accents.' },
  { name: 'Astoria Pink', color: 'reds', base: '#DFC4B8', accent1: '#B58978', accent2: '#6D544A', pattern: 'cloud-vein', finishes: ['Polished', 'Honed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Warm dusty-rose and cream granite threaded with gentle mocha and blush mineral movement.' },
  // Page 13
  { name: 'Blue Dunes', color: 'exotics', base: '#B9B5AE', accent1: '#6E7F8C', accent2: '#463E38', pattern: 'bold-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Sought-after architectural granite blending pale ivory dunes with misty glacier-blue and warm taupe veins.' },
  { name: 'Golden Dunes', color: 'golds', base: '#CEB288', accent1: '#8D673D', accent2: '#473626', pattern: 'bold-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Desert-inspired warm sand and bronze granite swept with dramatic wind-sculpted veins.' },
  { name: 'Alaska White', color: 'whites', base: '#EAE7E2', accent1: '#8D867D', accent2: '#3B3632', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Frosty pale-silver and warm ivory granite punctuated by bold dark-onyx crystalline clusters.' },
  { name: 'Monte Cristo', color: 'exotics', base: '#AEBBB8', accent1: '#6D8582', accent2: '#3B4A48', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Luminous pale-celadon and icy-grey granite streaked with delicate mineral blue-green bands.' },
  // Page 14
  { name: 'Bengal Black', color: 'blacks', base: '#1F2124', accent1: '#43484E', accent2: '#0F1012', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Memorials & Headstones', 'Flooring & Cladding'], desc: 'Dense, fine-grained dark granite renowned for mirror-like polishing and monument longevity.' },
  { name: 'Pearl Black', color: 'blacks', base: '#1E2126', accent1: '#5E6B7A', accent2: '#0E1013', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Memorials & Headstones'], desc: 'Deep midnight-charcoal stone illuminated by iridescent pearlescent silver-blue mica crystals.' },
  { name: 'Black Impala', color: 'blacks', base: '#343638', accent1: '#62666A', accent2: '#1B1C1E', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Memorials & Headstones', 'Outdoor & Paving', 'Flooring & Cladding'], desc: 'Classic salt-and-pepper dark grey granite offering timeless uniformity for facades and memorials.' },
  { name: 'Tiger Black', color: 'blacks', base: '#1C1B1A', accent1: '#7B6754', accent2: '#3B342E', pattern: 'bold-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Charcoal-black granite streaked with organic smoky-bronze and pewter tiger-stripe patterns.' },
  // Page 15
  { name: 'Absolute Black (W)', color: 'blacks', base: '#111214', accent1: '#2A2C30', accent2: '#080809', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Memorials & Headstones', 'Kitchen & Vanities'], desc: 'Warangal-grade pure jet-black granite prized for ultra-fine grain and razor-sharp engraving clarity.' },
  { name: 'Absolute Black (Med)', color: 'blacks', base: '#15171A', accent1: '#353940', accent2: '#0B0C0E', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Memorials & Headstones'], desc: 'Medium-grain deep black granite combining profound darkness with subtle crystalline depth.' },
  { name: 'Black Galaxy', color: 'blacks', base: '#101011', accent1: '#CFA15C', accent2: '#E7C888', pattern: 'galaxy-sparkle', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Iconic pitch-black Indian granite shimmering with natural golden-copper bronzite starlight flecks.' },
  { name: 'Absolute Black', color: 'blacks', base: '#0E0E0F', accent1: '#232426', accent2: '#060607', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Leather', 'Flamed'], apps: ['Kitchen & Vanities', 'Flooring & Cladding', 'Memorials & Headstones'], desc: 'Signature deep obsidian granite offering unmatched architectural minimalism and mirror polish.' }
];

/**
 * =========================================================================
 * 3. ARCHITECTURAL DIVISIONS: MEMORIALS, SANDSTONES & PAVERS, HANDICRAFTS
 * =========================================================================
 */
const ARCHITECTURAL_PRODUCTS = [
  // --- MEMORIAL MONUMENTS (6) ---
  {
    name: 'Dove & Tree of Life Granite Memorial',
    division: 'memorials',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: 'Custom Headstone + Base + Turned Vase',
    image: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=900&q=85',
    base: '#2D3036', accent1: '#6D727D', accent2: '#15171A',
    desc: 'Sculpted wave-silhouette granite memorial featuring hand-carved white dove relief, botanical tree motif, 24k gold-leaf lettering, and matching turned granite flower vase.'
  },
  {
    name: 'Tiered European Granite Ledger Monument',
    division: 'memorials',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: '200×100cm Full Ledger & Stele',
    image: 'https://images.unsplash.com/photo-1565060169194-19fabf63012c?auto=format&fit=crop&w=900&q=85',
    base: '#23272B', accent1: '#565D66', accent2: '#111315',
    desc: 'Three-tier beveled European full-ledger monument crafted in mirror-polished dark granite with floral sandblasted engraving and matching plinth.'
  },
  {
    name: 'Dual-Tone Contemporary Stele Memorial',
    division: 'memorials',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Polished', 'Honed', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: '180×90cm Architectural Plinth',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=85',
    base: '#B8B9BC', accent1: '#3A3E44', accent2: '#E6E7E9',
    desc: 'Architectural contrast monument pairing fine-grained silver-grey granite stepped bases with an upright dark obsidian stele and gold-leaf vertical accent.'
  },
  {
    name: 'Rose-Quartz & Black Galaxy Heart Monument',
    division: 'memorials',
    color: 'reds',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: 'Custom Dual-Stone Composition',
    image: 'https://images.unsplash.com/photo-1548625149-fc4a29cf7092?auto=format&fit=crop&w=900&q=85',
    base: '#C49A8E', accent1: '#1E1E20', accent2: '#E4C7BC',
    desc: 'Interlocking dual-stone memorial uniting warm pink-veined granite heart plaque, matching turned rose-granite vase, and dark engraved backdrop.'
  },
  {
    name: 'Architectural Monogram & Marble Ledger',
    division: 'memorials',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: '210×105cm Bespoke Commission',
    image: 'https://images.unsplash.com/photo-1565060169194-19fabf63012c?auto=format&fit=crop&w=900&q=85',
    base: '#E7E6E3', accent1: '#232324', accent2: '#9E9C98',
    desc: 'White veined marble ledger slab paired with an Absolute Black beveled inscription border and openwork circular family monogram crest.'
  },
  {
    name: 'Sculpted Wing & Emerald Base Monument',
    division: 'memorials',
    color: 'exotics',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: 'Custom Headstone + Green Base',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=85',
    base: '#2D4239', accent1: '#151617', accent2: '#8C9691',
    desc: 'Curved jet-black upright headstone paired with a hand-sculpted frosted feather column mounted on a polished forest-green granite plinth.'
  },

  // --- SANDSTONES & PAVERS (4) ---
  {
    name: 'Warm Buff & Terracotta Sandstone Patio Pavers',
    division: 'pavers',
    color: 'golds',
    pattern: 'fine-grain',
    finishes: ['Flamed', 'Honed'],
    apps: ['Outdoor & Paving'],
    dims: '600×600mm / 900×600mm • 30–50mm',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=85',
    base: '#D2B48C', accent1: '#B57B56', accent2: '#E6D3B5',
    desc: 'Natural-cleft and calibrated warm sandstone flagstones in honey, buff, and soft terracotta tones for luxury estate gardens, courtyards, and pool decks.'
  },
  {
    name: 'Flamed Charcoal Granite Coping & Plaza Steps',
    division: 'pavers',
    color: 'blacks',
    pattern: 'fine-grain',
    finishes: ['Flamed'],
    apps: ['Outdoor & Paving'],
    dims: 'Custom Step Treads & Bullnose Coping',
    image: 'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=85',
    base: '#5C6166', accent1: '#35383B', accent2: '#959A9E',
    desc: 'High-traction thermal-flamed grey and charcoal granite coping stones, architectural planter walls, and precision-grooved plaza steps.'
  },
  {
    name: 'Radial Granite Cobblestone Fan Pavers',
    division: 'pavers',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Flamed'],
    apps: ['Outdoor & Paving'],
    dims: '100×100mm & Trapezoidal Setts',
    image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?auto=format&fit=crop&w=900&q=85',
    base: '#6E7A82', accent1: '#485259', accent2: '#B5BCC0',
    desc: 'Interlocking hand-dressed and tumbled granite cobblestone setts engineered for European fan-arc driveways, roundabouts, and historic streetscapes.'
  },
  {
    name: 'Curved Sandstone Retaining Wall & Pier Caps',
    division: 'pavers',
    color: 'golds',
    pattern: 'sculpted',
    finishes: ['Flamed', 'Honed'],
    apps: ['Outdoor & Paving'],
    dims: 'Radius Wall Blocks & Round Caps',
    image: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=85',
    base: '#C4B196', accent1: '#8D7A62', accent2: '#E0D4C1',
    desc: 'Split-face dressed sandstone walling blocks paired with precision-cut bullnose coping and circular pier caps for serpentine landscape walls.'
  },

  // --- MARBLE MONUMENTS & HANDICRAFTS (3) ---
  {
    name: 'Hand-Carved White Marble Jharokha Wall Niche',
    division: 'handicrafts',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Carved', 'Honed'],
    apps: ['Art & Heritage Decor'],
    dims: 'Custom Architectural Dimensions',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=85',
    base: '#ECEAE6', accent1: '#B8B2A8', accent2: '#757068',
    desc: 'Intricately hand-chiseled Indian white marble jharokha wall niche featuring turned pillars, floral cresting, and lattice border friezes.'
  },
  {
    name: 'Classical Carved Marble Bust & Architectural Pedestal',
    division: 'handicrafts',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Carved', 'Honed', 'Polished'],
    apps: ['Art & Heritage Decor'],
    dims: 'Sculpture + Solid Stone Plinth',
    image: 'https://images.unsplash.com/photo-1577083552431-6e5fd01988ec?auto=format&fit=crop&w=900&q=85',
    base: '#E8E5DF', accent1: '#A59E94', accent2: '#5E5850',
    desc: 'Museum-grade hand-sculpted white marble classical bust paired with a molded travertine-limestone architectural pedestal for grand foyers and galleries.'
  },
  {
    name: 'Heritage Carved Marble Urn & Gallery Plinth',
    division: 'handicrafts',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Carved', 'Polished'],
    apps: ['Art & Heritage Decor', 'Flooring & Cladding'],
    dims: 'Bespoke Interior / Courtyard Accent',
    image: 'https://images.unsplash.com/photo-1599619351208-3e6c839d6828?auto=format&fit=crop&w=900&q=85',
    base: '#DEDAD3', accent1: '#7B8288', accent2: '#F5F3EF',
    desc: 'Turned and hand-finished natural marble sculptural amphora mounted on a monolithic grey-veined marble pedestal column.'
  }
];

/**
 * =========================================================================
 * 3B. TEKTON MARBLES COLLECTION (33 VARIETIES)
 * =========================================================================
 */
const MARBLE_STONES = [
  { name: 'Morwad White Marble', color: 'whites', pattern: 'cloud-vein', desc: 'Luminous milky-white Indian marble accented with soft smoky-grey mineral clouds.' },
  { name: 'Silver Wave Marble', color: 'blacks', pattern: 'bold-vein', desc: 'Architectural silver-grey marble characterized by crisp diagonal linear veining.' },
  { name: 'Golden Spider Web Marble', color: 'golds', pattern: 'bold-vein', desc: 'Distinctive slate-grey marble laced with intricate golden-ochre web striations.' },
  { name: 'Silver Travertine Marble', color: 'blacks', pattern: 'cloud-vein', desc: 'Layered pewter and ash-grey striated marble ideal for feature walls and foyers.' },
  { name: 'Rose Mocha Onyx Marble', color: 'golds', pattern: 'bold-vein', desc: 'Warm blush-cream and caramel-veined marble with organic sweeping movement.' },
  { name: 'Noir & White Vein Marble', color: 'blacks', pattern: 'bold-vein', desc: 'Deep charcoal marble contrasted by bold flowing ribbons of pure ivory-white.' },
  { name: 'Travertine Cream Linear Marble', color: 'whites', pattern: 'bold-vein', desc: 'Warm ivory-cream marble crossed by fine horizontal taupe and espresso mineral lines.' },
  { name: 'Black & Gold Portoro Marble', color: 'blacks', pattern: 'bold-vein', desc: 'Opulent midnight-black marble illuminated by dramatic golden-amber veins.' },
  { name: 'Pearl Grey Silk Marble', color: 'whites', pattern: 'fine-grain', desc: 'Refined pale-grey marble with subtle linear veining for minimalist interiors.' },
  { name: 'Smoky Slate & Emerald Marble', color: 'exotics', pattern: 'cloud-vein', desc: 'Deep storm-slate marble transitioning into cool sea-green mineral veining.' },
  { name: 'Rosso Levanto Burgundy Marble', color: 'reds', pattern: 'bold-vein', desc: 'Rich plum-burgundy marble crisscrossed with crisp white calcite veins.' },
  { name: 'Midnight Wave Marble', color: 'blacks', pattern: 'cloud-vein', desc: 'Dynamic dark-charcoal marble rippled with shimmering silver-white mineral waves.' },
  { name: 'Rainforest Moss Marble', color: 'exotics', pattern: 'cloud-vein', desc: 'Earthy ivory-and-moss marble displaying organic botanical mineral patterns.' },
  { name: 'Ice Grey Breccia Marble', color: 'whites', pattern: 'bold-vein', desc: 'Cool alabaster-grey marble dramatized by bold fractured charcoal veining.' },
  { name: 'Emerald Forest Green Marble', color: 'exotics', pattern: 'bold-vein', desc: 'Deep Indian forest-green marble threaded with fine gold and pale-jade veins.' },
  { name: 'Imperial Brown Breccia Marble', color: 'golds', pattern: 'bold-vein', desc: 'Warm chestnut and espresso brecciated marble highlighted by ivory mineral veins.' },
  { name: 'Antique Bronze & Sage Marble', color: 'exotics', pattern: 'cloud-vein', desc: 'Muted sage-grey marble enriched with warm antique-bronze mineral striations.' },
  { name: 'Olive Sage Cloud Marble', color: 'exotics', pattern: 'cloud-vein', desc: 'Soft celadon and olive-grey marble with gentle cloudy mineral movement.' },
  { name: 'Champagne Travertine Marble', color: 'golds', pattern: 'cloud-vein', desc: 'Warm beige-champagne marble layered with soft horizontal sand and taupe bands.' },
  { name: 'Black & Gold Cosmic Marble', color: 'blacks', pattern: 'bold-vein', desc: 'High-contrast obsidian marble with swirling silver and antique-gold veins.' },
  { name: 'Dove Grey Mist Marble', color: 'blacks', pattern: 'fine-grain', desc: 'Uniform dove-grey marble with delicate misty white highlights for grand flooring.' },
  { name: 'Nero Marquina Classic Marble', color: 'blacks', pattern: 'bold-vein', desc: 'Iconic jet-black marble accented by sharp, high-contrast white lightning veins.' },
  { name: 'Crystal White Botanical Marble', color: 'whites', pattern: 'crystalline', desc: 'Translucent snowy-white marble dotted with subtle dark-jade crystal flecks.' },
  { name: 'Statuario Graphite Vein Marble', color: 'whites', pattern: 'bold-vein', desc: 'Crisp porcelain-white marble traversed by bold smoky-graphite mineral veins.' },
  { name: 'Misty Jade & Slate Marble', color: 'exotics', pattern: 'cloud-vein', desc: 'Cool seafoam-slate marble with fluid white and charcoal clouding.' },
  { name: 'Jaisalmer Fossil Gold Marble', color: 'golds', pattern: 'crystalline', desc: 'Warm honey-beige Indian stone speckled with natural fossilized mineral details.' },
  { name: 'Teakwood Beige Marble', color: 'golds', pattern: 'fine-grain', desc: 'Warm desert-sandstone-toned marble with fine linear wood-grain striations.' },
  { name: 'Royal Jaisalmer Yellow Marble', color: 'golds', pattern: 'fine-grain', desc: 'Vibrant golden-ochre Indian marble prized for heritage palaces and sunlit floors.' },
  { name: 'Teakwood Brown Striated Marble', color: 'golds', pattern: 'bold-vein', desc: 'Rich walnut-brown marble featuring natural horizontal teakwood-grain bands.' },
  { name: 'Panda White Bookmatch Marble', color: 'whites', pattern: 'bold-vein', desc: 'Dramatic pure-white marble swept with bold ink-black architectural veins.' },
  { name: 'Ambaji White Marble', color: 'whites', pattern: 'bold-vein', desc: 'Classic Gujarat Ambaji white marble with graceful blue-grey symmetrical veining.' },
  { name: 'Banswara White Marble', color: 'whites', pattern: 'cloud-vein', desc: 'Bright milky-white Banswara marble with delicate smoky-grey clouding.' },
  { name: 'Makrana Carrara White Marble', color: 'whites', pattern: 'cloud-vein', desc: 'Timeless luminous white marble interlaced with fine feather-grey veining.' }
];

// Build unified product array with unique IDs and metadata
const ALL_PRODUCTS = [
  ...SLAB_STONES.map((s, i) => ({
    id: `slab-${i + 1}`,
    order: i + 1,
    name: s.name,
    division: 'slabs',
    divisionLabel: 'Granite & Marble Slabs',
    color: s.color,
    colorLabel: FILTER_COLORS.find(c => c.id === s.color)?.label || 'Natural Stone',
    pattern: s.pattern,
    finishes: s.finishes,
    apps: s.apps,
    dims: '18 / 20 / 30mm • 280×160cm+ Slabs',
    image: typeof getTektonSwatchSrc === 'function'
      ? getTektonSwatchSrc(s.name)
      : null,
    base: s.base,
    accent1: s.accent1,
    accent2: s.accent2,
    desc: s.desc
  })),
  ...MARBLE_STONES.map((m, i) => ({
    id: `marble-${i + 1}`,
    order: SLAB_STONES.length + i + 1,
    name: m.name,
    division: 'marbles',
    divisionLabel: 'Marbles',
    color: m.color,
    colorLabel: FILTER_COLORS.find(c => c.id === m.color)?.label || 'Natural Marble',
    pattern: m.pattern,
    finishes: ['Polished', 'Honed', 'Leather'],
    apps: ['Flooring & Cladding', 'Kitchen & Vanities', 'Art & Heritage Decor'],
    dims: '18 / 20mm • Bookmatched Slabs & Tiles',
    image: `Tekton%20Marbles-20261221T090128Z-1-001/Tekton%20Marbles/swatches/marble-${String(i + 1).padStart(2, '0')}.jpg`,
    base: '#EAE8E4',
    accent1: '#A88958',
    accent2: '#5E5A54',
    desc: m.desc
  })),
  ...ARCHITECTURAL_PRODUCTS.map((p, i) => ({
    id: `arch-${i + 1}`,
    order: SLAB_STONES.length + MARBLE_STONES.length + i + 1,
    name: p.name,
    division: p.division,
    divisionLabel: FILTER_DIVISIONS.find(d => d.id === p.division)?.label || 'Architectural Stone',
    color: p.color,
    colorLabel: FILTER_COLORS.find(c => c.id === p.color)?.label || 'Natural Stone',
    pattern: p.pattern,
    finishes: p.finishes,
    apps: p.apps,
    dims: p.dims,
    image: typeof TEKTON_ARCH_SWATCHES !== 'undefined' && TEKTON_ARCH_SWATCHES[i]
      ? TEKTON_ARCH_SWATCHES[i]
      : p.image,
    base: p.base,
    accent1: p.accent1,
    accent2: p.accent2,
    desc: p.desc
  }))
];

/**
 * =========================================================================
 * 4. PROCEDURAL MINERAL TEXTURE BUILDER
 * =========================================================================
 */
function buildTextureCSS(item) {
  const { base, accent1, accent2, pattern } = item;
  if (pattern === 'galaxy-sparkle') {
    return `
      radial-gradient(circle at 16% 24%, ${accent2} 0.9px, transparent 2.2px),
      radial-gradient(circle at 64% 18%, ${accent1} 1px, transparent 2.4px),
      radial-gradient(circle at 82% 68%, ${accent2} 0.8px, transparent 2px),
      radial-gradient(circle at 38% 76%, ${accent1} 1.1px, transparent 2.5px),
      radial-gradient(circle at 52% 48%, ${accent2} 0.7px, transparent 1.8px),
      linear-gradient(135deg, #171718 0%, ${base} 50%, #1B1917 100%)
    `;
  }
  if (pattern === 'bold-vein') {
    return `
      repeating-linear-gradient(122deg, transparent 0px, transparent 18px, ${accent1}55 20px, transparent 24px, transparent 42px, ${accent2}44 44px, transparent 49px),
      radial-gradient(ellipse at 25% 30%, ${accent1}40 0%, transparent 58%),
      linear-gradient(135deg, ${base} 0%, ${accent1}33 50%, ${base} 100%)
    `;
  }
  if (pattern === 'cloud-vein') {
    return `
      radial-gradient(ellipse 90% 45% at 20% 25%, ${accent1}66 0%, transparent 65%),
      radial-gradient(ellipse 75% 50% at 80% 75%, ${accent2}55 0%, transparent 65%),
      repeating-linear-gradient(142deg, transparent 0px, transparent 22px, ${accent1}30 26px, transparent 34px),
      linear-gradient(155deg, ${base} 0%, ${accent1}26 52%, ${base} 100%)
    `;
  }
  if (pattern === 'crystalline') {
    return `
      radial-gradient(circle at 20% 30%, ${accent1}88 1.5px, transparent 4px),
      radial-gradient(circle at 70% 22%, ${accent2}88 2px, transparent 5px),
      radial-gradient(circle at 45% 65%, ${accent1}77 1.8px, transparent 4.5px),
      linear-gradient(135deg, ${base} 0%, ${accent1}30 48%, ${accent2}28 100%)
    `;
  }
  return `
    radial-gradient(circle at 25% 25%, ${accent1}88 1px, transparent 2.8px),
    radial-gradient(circle at 75% 75%, ${accent2}88 1px, transparent 2.8px),
    linear-gradient(135deg, ${base} 0%, ${accent1}22 50%, ${base} 100%)
  `;
}

function getTextureSizeCSS(pattern) {
  if (pattern === 'galaxy-sparkle') return '56px 56px, 74px 74px, 48px 48px, 66px 66px, 84px 84px, 100% 100%';
  if (pattern === 'crystalline') return '22px 22px, 28px 28px, 19px 19px, 100% 100%';
  if (pattern === 'fine-grain') return '14px 14px, 18px 18px, 100% 100%';
  return '100% 100%';
}

/**
 * =========================================================================
 * 5. TOAST NOTIFICATION HELPER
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
  }, 3800);
}

/**
 * =========================================================================
 * 6. APPLICATION STATE & CATALOG ENGINE
 * =========================================================================
 */
function loadSampleTrayFromStorage() {
  try {
    const raw = localStorage.getItem('tekton_sample_box');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return new Set(parsed.map(item => (typeof item === 'string' ? item : item.name)).filter(Boolean));
      }
    }
  } catch (e) {}
  return new Set(['Black Galaxy', 'Viscont White']);
}

function saveSampleTrayToStorage(traySet) {
  try {
    const raw = localStorage.getItem('tekton_sample_box');
    const prev = raw ? JSON.parse(raw) : [];
    const prevMap = new Map(
      (Array.isArray(prev) ? prev : []).map(item =>
        typeof item === 'string' ? [item, { name: item, finish: 'Polished', size: '100×100mm Swatch' }] : [item.name, item]
      )
    );
    const next = Array.from(traySet).map(name => prevMap.get(name) || { name, finish: 'Polished', size: '100×100mm Swatch' });
    localStorage.setItem('tekton_sample_box', JSON.stringify(next));
  } catch (e) {}
}

const state = {
  search: '',
  divisions: new Set(),
  colors: new Set(),
  finishes: new Set(),
  patterns: new Set(),
  apps: new Set(),
  sort: 'featured',
  gridCols: 3,
  sampleTray: loadSampleTrayFromStorage()
};

document.addEventListener('DOMContentLoaded', () => {
  try {
    initNavigation();
    initScrollProgress();
    initScrollReveal();
    renderQuickDivisionPills();
    renderFilterSidebars();
    bindToolbarEvents();
    updateCatalogView();
    renderSampleTray();
    initInquiryForm();
    document.getElementById('footer-year').textContent = new Date().getFullYear();
  } catch (err) {
    console.error('Tekton Products Catalog initialization error:', err);
  }
});

/* --- Sticky Header & Mobile Nav Drawer --- */
function initNavigation() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('icon-menu-open');
  const iconClose = document.getElementById('icon-menu-close');

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 24);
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

  document.getElementById('header-tray-btn')?.addEventListener('click', () => {
    window.location.href = 'sample-box.html';
  });
}

function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
  }, { passive: true });
}

function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const obs = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  els.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('is-visible');
    } else {
      obs.observe(el);
    }
  });
}

/* --- Quick Top Division Pills --- */
function renderQuickDivisionPills() {
  const wrap = document.getElementById('quick-division-pills');
  const allSelected = state.divisions.size === 0;

  const pills = [
    { id: 'all', label: `All Products (${ALL_PRODUCTS.length})`, active: allSelected },
    ...FILTER_DIVISIONS.map(d => ({
      id: d.id,
      label: `${d.short} (${ALL_PRODUCTS.filter(p => p.division === d.id).length})`,
      active: state.divisions.size === 1 && state.divisions.has(d.id)
    }))
  ];

  wrap.innerHTML = pills.map(p => `
    <button
      type="button"
      data-quick-div="${p.id}"
      class="px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
        p.active
          ? 'bg-charcoal text-alabaster shadow-sm'
          : 'bg-white text-stonegrey hairline-all hover:border-bronze hover:text-charcoal'
      }"
    >
      ${p.label}
    </button>
  `).join('');

  wrap.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.quickDiv;
      state.divisions.clear();
      if (val !== 'all') state.divisions.add(val);
      syncFilterInputs();
      updateCatalogView();
    });
  });
}

/* --- Build Left Filter Sidebar HTML (Shared between Desktop & Mobile Drawer) --- */
function buildFilterHTML(prefix) {
  const divisionCheckboxes = FILTER_DIVISIONS.map(d => {
    const count = ALL_PRODUCTS.filter(p => p.division === d.id).length;
    return `
      <label class="flex items-center justify-between gap-2 py-1.5 cursor-pointer group">
        <span class="flex items-center gap-2.5 text-xs sm:text-[13px] text-charcoal group-hover:text-bronze transition-colors">
          <input type="checkbox" class="arch-checkbox filter-input" data-group="divisions" value="${d.id}" ${state.divisions.has(d.id) ? 'checked' : ''} />
          <span>${d.label}</span>
        </span>
        <span class="text-[11px] font-medium text-stonegrey">${count}</span>
      </label>
    `;
  }).join('');

  const colorSwatches = FILTER_COLORS.map(c => {
    const count = ALL_PRODUCTS.filter(p => p.color === c.id).length;
    const checked = state.colors.has(c.id);
    return `
      <label class="flex items-center justify-between gap-2 py-1.5 cursor-pointer group">
        <span class="flex items-center gap-2.5 text-xs sm:text-[13px] text-charcoal group-hover:text-bronze transition-colors">
          <input type="checkbox" class="arch-checkbox filter-input" data-group="colors" value="${c.id}" ${checked ? 'checked' : ''} />
          <span class="w-3.5 h-3.5 rounded-full hairline-all shrink-0" style="background-color: ${c.swatch};"></span>
          <span>${c.label}</span>
        </span>
        <span class="text-[11px] font-medium text-stonegrey">${count}</span>
      </label>
    `;
  }).join('');

  const finishCheckboxes = FILTER_FINISHES.map(f => `
    <label class="flex items-center gap-2.5 py-1.5 cursor-pointer group text-xs sm:text-[13px] text-charcoal hover:text-bronze transition-colors">
      <input type="checkbox" class="arch-checkbox filter-input" data-group="finishes" value="${f.id}" ${state.finishes.has(f.id) ? 'checked' : ''} />
      <span>${f.label}</span>
    </label>
  `).join('');

  const patternPills = FILTER_PATTERNS.map(pt => {
    const active = state.patterns.has(pt.id);
    return `
      <button
        type="button"
        class="pattern-filter-btn px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
          active
            ? 'bg-charcoal text-alabaster'
            : 'bg-alabaster text-stonegrey hairline-all hover:border-bronze hover:text-charcoal'
        }"
        data-pattern="${pt.id}"
      >
        ${pt.label}
      </button>
    `;
  }).join('');

  const appCheckboxes = FILTER_APPLICATIONS.map(ap => `
    <label class="flex items-center gap-2.5 py-1.5 cursor-pointer group text-xs sm:text-[13px] text-charcoal hover:text-bronze transition-colors">
      <input type="checkbox" class="arch-checkbox filter-input" data-group="apps" value="${ap.id}" ${state.apps.has(ap.id) ? 'checked' : ''} />
      <span>${ap.label}</span>
    </label>
  `).join('');

  return `
    <!-- Header & Reset -->
    <div class="flex items-center justify-between pb-3 hairline-b">
      <span class="text-xs font-bold uppercase tracking-[0.22em] text-charcoal">Filter Products</span>
      <button type="button" class="sidebar-reset-btn text-[11px] font-semibold text-bronze hover:text-charcoal transition-colors">
        Reset All
      </button>
    </div>

    <!-- 1. Search Input -->
    <div>
      <label for="${prefix}-search-input" class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Search Catalog</label>
      <div class="relative">
        <svg class="w-3.5 h-3.5 text-stonegrey absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>
        <input
          id="${prefix}-search-input"
          type="search"
          value="${state.search}"
          placeholder="Black Galaxy, Pavers..."
          class="sidebar-search-input w-full pl-9 pr-3 py-2.5 rounded-xl bg-alabaster hairline-all text-xs text-charcoal placeholder:text-stonegrey/70 focus:outline-none focus:border-bronze"
        />
      </div>
    </div>

    <!-- 2. Product Division -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Product Division</span>
      <div class="space-y-0.5">${divisionCheckboxes}</div>
    </div>

    <!-- 3. Color Palette -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Color Palette</span>
      <div class="space-y-0.5">${colorSwatches}</div>
    </div>

    <!-- 4. Surface Finish -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Surface Finish</span>
      <div class="space-y-0.5">${finishCheckboxes}</div>
    </div>

    <!-- 5. Mineral & Design Pattern -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2.5">Pattern &amp; Structure</span>
      <div class="flex flex-wrap gap-1.5">${patternPills}</div>
    </div>

    <!-- 6. Spatial Application -->
    <div class="pt-4 hairline-t">
      <span class="block text-[10px] font-semibold uppercase tracking-[0.2em] text-stonegrey mb-2">Application</span>
      <div class="space-y-0.5">${appCheckboxes}</div>
    </div>
  `;
}

function renderFilterSidebars() {
  const desktopBox = document.getElementById('desktop-filter-container');
  const mobileBox = document.getElementById('mobile-filter-container');

  desktopBox.innerHTML = buildFilterHTML('desk');
  mobileBox.innerHTML = buildFilterHTML('mob');

  bindFilterContainerEvents(desktopBox);
  bindFilterContainerEvents(mobileBox);
}

function bindFilterContainerEvents(container) {
  container.querySelectorAll('.sidebar-search-input').forEach(inp => {
    inp.addEventListener('input', (e) => {
      state.search = e.target.value;
      document.querySelectorAll('.sidebar-search-input').forEach(other => {
        if (other !== e.target) other.value = state.search;
      });
      updateCatalogView();
    });
  });

  container.querySelectorAll('.filter-input').forEach(chk => {
    chk.addEventListener('change', (e) => {
      const group = e.target.dataset.group;
      const val = e.target.value;
      if (e.target.checked) {
        state[group].add(val);
      } else {
        state[group].delete(val);
      }
      syncFilterInputs();
      updateCatalogView();
    });
  });

  container.querySelectorAll('.pattern-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const pt = btn.dataset.pattern;
      if (state.patterns.has(pt)) {
        state.patterns.delete(pt);
      } else {
        state.patterns.add(pt);
      }
      syncFilterInputs();
      updateCatalogView();
    });
  });

  container.querySelectorAll('.sidebar-reset-btn').forEach(btn => {
    btn.addEventListener('click', resetAllFilters);
  });
}

function syncFilterInputs() {
  document.querySelectorAll('.sidebar-search-input').forEach(inp => {
    if (inp.value !== state.search) inp.value = state.search;
  });
  document.querySelectorAll('.filter-input').forEach(chk => {
    chk.checked = state[chk.dataset.group].has(chk.value);
  });
  document.querySelectorAll('.pattern-filter-btn').forEach(btn => {
    const active = state.patterns.has(btn.dataset.pattern);
    btn.classList.toggle('bg-charcoal', active);
    btn.classList.toggle('text-alabaster', active);
    btn.classList.toggle('bg-alabaster', !active);
    btn.classList.toggle('text-stonegrey', !active);
    btn.classList.toggle('hairline-all', !active);
  });
  renderQuickDivisionPills();
}

function resetAllFilters() {
  state.search = '';
  state.divisions.clear();
  state.colors.clear();
  state.finishes.clear();
  state.patterns.clear();
  state.apps.clear();
  syncFilterInputs();
  updateCatalogView();
}

/* --- Toolbar, Mobile Filter Drawer & Grid Density Controls --- */
function bindToolbarEvents() {
  const mobileModal = document.getElementById('mobile-filter-modal');
  document.getElementById('open-mobile-filters').addEventListener('click', () => {
    mobileModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  });
  const closeMobile = () => {
    mobileModal.classList.add('hidden');
    document.body.style.overflow = '';
  };
  document.getElementById('close-mobile-filters').addEventListener('click', closeMobile);
  document.getElementById('mobile-filter-backdrop').addEventListener('click', closeMobile);
  document.getElementById('mobile-drawer-apply').addEventListener('click', closeMobile);
  document.getElementById('mobile-drawer-clear').addEventListener('click', resetAllFilters);

  document.getElementById('toolbar-clear-btn').addEventListener('click', resetAllFilters);
  document.getElementById('empty-reset-btn').addEventListener('click', resetAllFilters);

  const deskSort = document.getElementById('desktop-sort-select');
  const mobSort = document.getElementById('mobile-sort-select');
  deskSort.addEventListener('change', (e) => {
    state.sort = e.target.value;
    mobSort.value = state.sort;
    updateCatalogView();
  });
  mobSort.addEventListener('change', (e) => {
    state.sort = e.target.value;
    deskSort.value = state.sort;
    updateCatalogView();
  });

  const colBtns = Array.from(document.querySelectorAll('.grid-col-btn'));
  const grid = document.getElementById('products-grid');
  colBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      state.gridCols = parseInt(btn.dataset.cols, 10);
      colBtns.forEach(b => {
        const active = parseInt(b.dataset.cols, 10) === state.gridCols;
        b.classList.toggle('bg-charcoal', active);
        b.classList.toggle('text-alabaster', active);
        b.classList.toggle('text-stonegrey', !active);
      });
      if (state.gridCols === 4) {
        grid.classList.remove('xl:grid-cols-3');
        grid.classList.add('xl:grid-cols-4');
      } else {
        grid.classList.remove('xl:grid-cols-4');
        grid.classList.add('xl:grid-cols-3');
      }
    });
  });
}

/* --- Filter, Sort & Render All Matching Products --- */
function updateCatalogView() {
  const q = state.search.trim().toLowerCase();

  let filtered = ALL_PRODUCTS.filter(item => {
    if (state.divisions.size > 0 && !state.divisions.has(item.division)) return false;
    if (state.colors.size > 0 && !state.colors.has(item.color)) return false;
    if (state.finishes.size > 0 && !item.finishes.some(f => state.finishes.has(f))) return false;
    if (state.patterns.size > 0 && !state.patterns.has(item.pattern)) return false;
    if (state.apps.size > 0 && !item.apps.some(a => state.apps.has(a))) return false;
    if (q) {
      const hay = `${item.name} ${item.divisionLabel} ${item.colorLabel} ${item.desc} ${item.apps.join(' ')}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  // Apply Sort
  if (state.sort === 'az') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (state.sort === 'za') {
    filtered.sort((a, b) => b.name.localeCompare(a.name));
  } else if (state.sort === 'division') {
    filtered.sort((a, b) => a.division.localeCompare(b.division) || a.order - b.order);
  } else {
    filtered.sort((a, b) => a.order - b.order);
  }

  // Update Counts & Active Filter Chips
  const total = ALL_PRODUCTS.length;
  const countText = filtered.length === total
    ? `Showing all ${total} products`
    : `Showing ${filtered.length} of ${total} products`;
  document.getElementById('desktop-product-count').textContent = countText;
  document.getElementById('mobile-product-count').textContent = `${filtered.length} / ${total}`;

  renderActiveChips();

  const grid = document.getElementById('products-grid');
  const emptyState = document.getElementById('products-empty-state');

  if (filtered.length === 0) {
    grid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  grid.innerHTML = filtered.map(item => {
    const bgCSS = buildTextureCSS(item).replace(/\s+/g, ' ').trim();
    const bgSize = getTextureSizeCSS(item.pattern);
    const inTray = state.sampleTray.has(item.name);
    const photoHTML = item.image
      ? `<img src="${item.image}" alt="${item.name}" loading="lazy" class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" onerror="this.style.display='none'" />`
      : '';
    const finishTags = item.finishes.slice(0, 3)
      .map(f => `<span class="px-2 py-0.5 rounded-md bg-alabaster text-[10px] font-medium text-stonegrey hairline-all">${f}</span>`)
      .join('');

    return `
      <article class="product-card-item group bg-white rounded-2xl p-3 hairline-all shadow-sm hover:shadow-xl hover:shadow-charcoal/8 hover:border-bronze/45 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
        <div>
          <!-- Visual / Procedural Stone Swatch -->
          <div
            data-inspect-id="${item.id}"
            role="button"
            tabindex="0"
            aria-label="Inspect ${item.name}"
            class="inspect-trigger stone-swatch-surface finish-polished w-full aspect-square rounded-xl mb-3.5 shadow-inner cursor-pointer relative overflow-hidden"
            style="background: ${bgCSS}; background-size: ${bgSize};"
          >
            ${photoHTML}
            <span class="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full bg-alabaster/92 backdrop-blur-sm text-[9px] font-semibold uppercase tracking-[0.16em] text-charcoal shadow-sm">
              ${item.division === 'slabs' ? item.colorLabel : item.divisionLabel}
            </span>
            <span class="absolute bottom-2.5 right-2.5 z-10 px-2.5 py-1 rounded-full bg-charcoal/85 text-alabaster text-[10px] font-semibold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
              Inspect
            </span>
          </div>

          <!-- Title & Description -->
          <div class="px-1">
            <h3
              data-inspect-id="${item.id}"
              class="inspect-trigger font-serif text-xl sm:text-[22px] font-semibold text-charcoal leading-snug group-hover:text-bronze transition-colors cursor-pointer"
            >
              ${item.name}
            </h3>
            <p class="text-xs text-stonegrey leading-relaxed mt-1.5 line-clamp-2">
              ${item.desc}
            </p>
            <div class="flex flex-wrap gap-1.5 mt-3">
              ${finishTags}
            </div>
          </div>
        </div>

        <!-- Card Action Footer -->
        <div class="pt-3 mt-4 px-1 hairline-t flex items-center justify-between gap-2">
          <button
            type="button"
            data-inspect-id="${item.id}"
            class="inspect-trigger text-xs font-semibold text-charcoal hover:text-bronze transition-colors"
          >
            Details &rarr;
          </button>
          <button
            type="button"
            data-sample-name="${item.name}"
            class="sample-toggle-btn px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition-all ${
              inTray
                ? 'bg-tektonTeal text-white'
                : 'bg-travertine text-charcoal hover:bg-charcoal hover:text-alabaster'
            }"
          >
            ${inTray ? '✓ In Sample Box' : '+ Sample'}
          </button>
        </div>
      </article>
    `;
  }).join('');

  // Bind Inspect & Sample Box Events
  grid.querySelectorAll('.inspect-trigger').forEach(el => {
    el.addEventListener('click', () => {
      const found = ALL_PRODUCTS.find(p => p.id === el.dataset.inspectId);
      if (found) openProductModal(found);
    });
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const found = ALL_PRODUCTS.find(p => p.id === el.dataset.inspectId);
        if (found) openProductModal(found);
      }
    });
  });

  grid.querySelectorAll('.sample-toggle-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      toggleSampleItem(btn.dataset.sampleName);
    });
  });
}

function renderActiveChips() {
  const chipsWrap = document.getElementById('active-filter-chips');
  const clearBtn = document.getElementById('toolbar-clear-btn');
  const mobBadge = document.getElementById('mobile-active-filter-badge');

  const chips = [];
  if (state.search.trim()) chips.push({ type: 'search', val: state.search.trim(), label: `Search: "${state.search.trim()}"` });
  state.divisions.forEach(v => chips.push({ type: 'divisions', val: v, label: FILTER_DIVISIONS.find(d => d.id === v)?.short || v }));
  state.colors.forEach(v => chips.push({ type: 'colors', val: v, label: FILTER_COLORS.find(c => c.id === v)?.label || v }));
  state.finishes.forEach(v => chips.push({ type: 'finishes', val: v, label: v }));
  state.patterns.forEach(v => chips.push({ type: 'patterns', val: v, label: FILTER_PATTERNS.find(p => p.id === v)?.label || v }));
  state.apps.forEach(v => chips.push({ type: 'apps', val: v, label: v }));

  if (chips.length === 0) {
    chipsWrap.classList.add('hidden');
    chipsWrap.classList.remove('flex');
    clearBtn.classList.add('hidden');
    mobBadge.classList.add('hidden');
    return;
  }

  chipsWrap.classList.remove('hidden');
  chipsWrap.classList.add('flex');
  clearBtn.classList.remove('hidden');
  mobBadge.textContent = String(chips.length);
  mobBadge.classList.remove('hidden');

  chipsWrap.innerHTML = chips.map(ch => `
    <button
      type="button"
      data-chip-type="${ch.type}"
      data-chip-val="${ch.val}"
      class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-travertine text-xs font-medium text-charcoal hover:bg-charcoal hover:text-alabaster transition-colors"
    >
      <span>${ch.label}</span>
      <span aria-hidden="true">&times;</span>
    </button>
  `).join('');

  chipsWrap.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      const t = btn.dataset.chipType;
      const v = btn.dataset.chipVal;
      if (t === 'search') state.search = '';
      else state[t].delete(v);
      syncFilterInputs();
      updateCatalogView();
    });
  });
}

/* --- Sample Box Tray Management --- */
function toggleSampleItem(name) {
  if (state.sampleTray.has(name)) {
    state.sampleTray.delete(name);
    showToast('Removed from Sample Box', `${name} removed from your sample selection.`);
  } else {
    state.sampleTray.add(name);
    showToast('Added to Sample Box', `${name} added to your sample & quote tray.`);
  }
  saveSampleTrayToStorage(state.sampleTray);
  renderSampleTray();
  updateCatalogView();
}

function renderSampleTray() {
  const items = Array.from(state.sampleTray);
  document.getElementById('header-tray-count').textContent = String(items.length);
  document.getElementById('tray-inline-count').textContent = String(items.length);

  const listEl = document.getElementById('tray-items-list');
  const formInput = document.getElementById('cat-selected-products');

  if (items.length === 0) {
    listEl.innerHTML = `<span class="text-xs text-stonegrey italic">No stones added yet — click “+ Sample” on any product card.</span>`;
    if (formInput) formInput.value = '';
    return;
  }

  listEl.innerHTML = items.map(name => `
    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-travertine text-xs font-medium text-charcoal">
      <span>${name}</span>
      <button type="button" data-remove-sample="${name}" class="text-stonegrey hover:text-charcoal font-bold" aria-label="Remove ${name}">&times;</button>
    </span>
  `).join('');

  listEl.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => toggleSampleItem(btn.dataset.removeSample));
  });

  if (formInput) formInput.value = items.join(', ');
}

/* --- Product & Slab Inspection Modal --- */
function openProductModal(item) {
  const modal = document.getElementById('product-modal');
  const visualBox = document.getElementById('modal-visual-box');
  const photoImg = document.getElementById('modal-photo-img');
  const finishControls = document.getElementById('modal-finish-controls');
  const finishLabel = document.getElementById('modal-finish-label');
  const finBtns = Array.from(document.querySelectorAll('.modal-fin-btn'));

  const bgCSS = buildTextureCSS(item).replace(/\s+/g, ' ').trim();
  const bgSize = getTextureSizeCSS(item.pattern);
  visualBox.style.background = bgCSS;
  visualBox.style.backgroundSize = bgSize;

  if (item.image) {
    photoImg.src = item.image;
    photoImg.alt = item.name;
    photoImg.classList.remove('hidden');
    photoImg.onerror = () => photoImg.classList.add('hidden');
    finishControls.classList.add('hidden');
    finishLabel.textContent = item.finishes.join(' / ');
  } else {
    photoImg.classList.add('hidden');
    finishControls.classList.remove('hidden');
    finishLabel.textContent = 'Polished';
  }

  document.getElementById('modal-division-badge').textContent = item.divisionLabel;
  document.getElementById('modal-product-title').textContent = item.name;
  document.getElementById('modal-product-desc').textContent = item.desc;
  document.getElementById('modal-color-label').textContent = item.colorLabel;
  document.getElementById('modal-dims-label').textContent = item.dims;
  document.getElementById('modal-uses-list').innerHTML = item.apps
    .map(u => `<span class="px-3 py-1 rounded-full bg-travertine text-[11px] font-medium text-charcoal">${u}</span>`)
    .join('');

  const waMsg = encodeURIComponent(`Hello Tekton International, please share pricing and availability for ${item.name}.`);
  document.getElementById('modal-whatsapp-link').href = `https://wa.me/917573950702?text=${waMsg}`;

  const addBtn = document.getElementById('modal-add-sample-btn');
  addBtn.textContent = state.sampleTray.has(item.name) ? '✓ Added to Sample Box' : 'Add to Sample Box';
  addBtn.onclick = () => {
    if (!state.sampleTray.has(item.name)) {
      toggleSampleItem(item.name);
    }
    closeProductModal();
    document.getElementById('inquiry-section').scrollIntoView({ behavior: 'smooth' });
  };

  finBtns.forEach(btn => {
    btn.onclick = () => {
      const fin = btn.dataset.finish;
      visualBox.classList.remove('finish-polished', 'finish-honed', 'finish-leather', 'finish-flamed');
      visualBox.classList.add(`finish-${fin}`);
      finishLabel.textContent = fin.charAt(0).toUpperCase() + fin.slice(1);
      finBtns.forEach(b => {
        const sel = b === btn;
        b.classList.toggle('bg-charcoal', sel);
        b.classList.toggle('text-alabaster', sel);
        b.classList.toggle('bg-white', !sel);
        b.classList.toggle('text-charcoal', !sel);
        b.classList.toggle('hairline-all', !sel);
      });
    };
  });

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('product-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

document.getElementById('close-product-modal').addEventListener('click', closeProductModal);
document.getElementById('product-modal-backdrop').addEventListener('click', closeProductModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeProductModal();
});

/* --- Sample & Quote Form + Copy Phone --- */
function initInquiryForm() {
  document.getElementById('clear-tray-btn').addEventListener('click', () => {
    state.sampleTray.clear();
    saveSampleTrayToStorage(state.sampleTray);
    renderSampleTray();
    updateCatalogView();
  });

  document.getElementById('copy-phone-btn').addEventListener('click', () => {
    const temp = document.createElement('input');
    temp.value = '+917573950702';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast('Number Copied', '+91 7573950702 copied to your clipboard.');
    } catch (e) {
      showToast('Export Desk', 'Call or WhatsApp us at +91 7573950702.');
    }
    document.body.removeChild(temp);
  });

  const form = document.getElementById('catalog-inquiry-form');
  const errorBox = document.getElementById('cat-form-error');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cat-name').value.trim();
    const contact = document.getElementById('cat-contact').value.trim();
    const products = document.getElementById('cat-selected-products').value.trim();

    if (!name || !contact || !products) {
      errorBox.textContent = 'Please enter your Name, Email/WhatsApp, and at least one Selected Product.';
      errorBox.classList.remove('hidden');
      return;
    }

    errorBox.classList.add('hidden');
    showToast(
      'Sample & Quote Request Sent',
      `Thank you, ${name}. Our team will respond within 24 hours with slab photos and pricing.`
    );
    form.reset();
    renderSampleTray();
  });
}
