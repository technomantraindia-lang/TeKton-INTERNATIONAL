/**
 * Tekton International: shared product data.
 * Used by index.html and products.html. Edit products here, once.
 *   LINES                   the six sales lines
 *   SLAB_STONES             48 granites (from the Tekton Granite catalogue)
 *   MARBLE_STONES           33 marbles
 *   ARCHITECTURAL_PRODUCTS  sandstone, tiles, building material, monuments
 */
const TEKTON_PHONE = '917573950702';
const LINES = [
  { id: 'granite', name: 'Granite', photo: 'granite-blocks', text: '48 named granites, from Absolute Black and Black Galaxy to Imperial Gold and Viscont White. Supplied as slabs, blocks and cut-to-size pieces.' },
  { id: 'marble', name: 'Marble', photo: 'marble-interior', text: '33 marbles for floors, stairs and feature walls, including Makrana, Ambaji and Banswara whites and dark, gold-veined stones.' },
  { id: 'sandstone', name: 'Sandstone & limestone', photo: 'sandstone-garden', text: 'Warm, hard-wearing stone for garden paths, patios, walling, coping and kerbs.' },
  { id: 'tiles', name: 'Tiles', photo: 'tile-corner', text: 'Wall and floor tiles in marble-look, onyx-look, plain and patterned designs, in sizes from small squares to tall panels.' },
  { id: 'building', name: 'Building material', photo: 'paved-street', text: 'Steps, paving, setts, wall cladding, pier caps and worktops, cut and finished ready for site.' },
  { id: 'monument', name: 'Monuments', photo: 'memorial-garden', text: 'Marble and granite memorials, statues and carved handicrafts, made to the design of your choice.' }
];

function tektonWhatsApp(message) {
  return 'https://wa.me/' + TEKTON_PHONE + '?text=' + encodeURIComponent(message);
}

const SLAB_STONES = [
  // Page 4
  { name: 'Tan Brown', color: 'golds', base: '#3A2820', accent1: '#8B5A3C', accent2: '#1E1512', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Leather', 'Flamed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Rich espresso-brown granite studded with warm chestnut, mahogany, and obsidian mineral crystals.' },
  { name: 'Tan Black', color: 'blacks', base: '#211E1D', accent1: '#5C4338', accent2: '#8B6854', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Near-black granite with copper and blue-grey flecks.' },
  { name: 'Moon White', color: 'whites', base: '#EAE8E4', accent1: '#BDB9B2', accent2: '#7A7571', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Luminous silvery-white granite accented by delicate grey mineral swirls and soft burgundy-grey flecks.' },
  { name: 'Steel Grey', color: 'blacks', base: '#4C5054', accent1: '#7B8187', accent2: '#2B2E31', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Leather', 'Flamed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities', 'Outdoor & Paving'], desc: 'Very dark grey-green granite with an even crystal structure.' },
  // Page 5
  { name: 'Hassan Green', color: 'exotics', base: '#21352C', accent1: '#446656', accent2: '#111B16', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Deep forest-emerald granite with refined dark-jade crystalline uniformity and rich luster.' },
  { name: 'Surf Green', color: 'exotics', base: '#5E7469', accent1: '#9BB0A5', accent2: '#2C3A33', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Pale sage granite with fine linear grain and small garnet spots.' },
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
  { name: 'Atlantico', color: 'exotics', base: '#69747D', accent1: '#A5B2BC', accent2: '#333A40', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Dark blue-black granite with streaks of white and rose.' },
  { name: 'Ocean Brown', color: 'golds', base: '#5D4638', accent1: '#9E7D64', accent2: '#2D221B', pattern: 'cloud-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Buff granite crossed by broad waves of burnt orange.' },
  { name: 'Ivory Brown', color: 'golds', base: '#D8C7B2', accent1: '#9E7A5B', accent2: '#5D4433', pattern: 'cloud-vein', finishes: ['Polished', 'Honed'], apps: ['Flooring & Cladding', 'Kitchen & Vanities'], desc: 'Soft champagne-ivory granite gently brushed with warm cinnamon and toasted-almond veining.' },
  { name: 'New Himalayan', color: 'exotics', base: '#746D73', accent1: '#B09D97', accent2: '#3B363C', pattern: 'bold-vein', finishes: ['Polished', 'Honed'], apps: ['Memorials & Headstones', 'Flooring & Cladding'], desc: 'Swirling bands of grey-brown and terracotta.' },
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
  { name: 'Pearl Black', color: 'blacks', base: '#1E2126', accent1: '#5E6B7A', accent2: '#0E1013', pattern: 'crystalline', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Memorials & Headstones'], desc: 'Black granite with fine gold and green crystals.' },
  { name: 'Black Impala', color: 'blacks', base: '#343638', accent1: '#62666A', accent2: '#1B1C1E', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Memorials & Headstones', 'Outdoor & Paving', 'Flooring & Cladding'], desc: 'Classic salt-and-pepper dark grey granite offering timeless uniformity for facades and memorials.' },
  { name: 'Tiger Black', color: 'blacks', base: '#1C1B1A', accent1: '#7B6754', accent2: '#3B342E', pattern: 'bold-vein', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Black granite with a dense silver-white fleck.' },
  // Page 15
  { name: 'Absolute Black (W)', color: 'blacks', base: '#111214', accent1: '#2A2C30', accent2: '#080809', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Memorials & Headstones', 'Kitchen & Vanities'], desc: 'Warangal-grade pure jet-black granite prized for ultra-fine grain and razor-sharp engraving clarity.' },
  { name: 'Absolute Black (Med)', color: 'blacks', base: '#15171A', accent1: '#353940', accent2: '#0B0C0E', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Flamed'], apps: ['Flooring & Cladding', 'Memorials & Headstones'], desc: 'Medium-grain deep black granite combining profound darkness with subtle crystalline depth.' },
  { name: 'Black Galaxy', color: 'blacks', base: '#101011', accent1: '#CFA15C', accent2: '#E7C888', pattern: 'galaxy-sparkle', finishes: ['Polished', 'Honed', 'Leather'], apps: ['Kitchen & Vanities', 'Flooring & Cladding'], desc: 'Iconic pitch-black Indian granite shimmering with natural golden-copper bronzite starlight flecks.' },
  { name: 'Absolute Black', color: 'blacks', base: '#0E0E0F', accent1: '#232426', accent2: '#060607', pattern: 'fine-grain', finishes: ['Polished', 'Honed', 'Leather', 'Flamed'], apps: ['Kitchen & Vanities', 'Flooring & Cladding', 'Memorials & Headstones'], desc: 'Signature deep obsidian granite offering unmatched architectural minimalism and mirror polish.' }
];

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

const ARCHITECTURAL_PRODUCTS = [
  { name: 'Angel and heart headstone', division: 'monument', color: 'blacks', pattern: 'sculpted', finishes: ['Polished', 'Carved'], apps: ['Memorials & Headstones'], dims: 'Made to order', image: 'assets/monuments/memorial-01.jpg', base: '#2D3036', accent1: '#6D727D', accent2: '#15171A', desc: 'Carved grey angel resting on a polished black heart, with roses at the base.' },
  { name: 'Embracing angel heart headstone', division: 'monument', color: 'blacks', pattern: 'sculpted', finishes: ['Polished', 'Carved'], apps: ['Memorials & Headstones'], dims: 'Made to order', image: 'assets/monuments/memorial-02.jpg', base: '#2D3036', accent1: '#6D727D', accent2: '#15171A', desc: 'Winged angel carved around a black granite heart with a border of roses.' },
  { name: 'Sleeping angel heart memorial', division: 'monument', color: 'whites', pattern: 'sculpted', finishes: ['Polished', 'Carved'], apps: ['Memorials & Headstones'], dims: 'Made to order', image: 'assets/monuments/memorial-03.jpg', base: '#2D3036', accent1: '#6D727D', accent2: '#15171A', desc: 'Grey granite heart with a resting angel and hand-carved roses.' },
  { name: 'Resting figure heart headstone', division: 'monument', color: 'blacks', pattern: 'sculpted', finishes: ['Polished', 'Carved'], apps: ['Memorials & Headstones'], dims: 'Made to order', image: 'assets/monuments/memorial-04.jpg', base: '#2D3036', accent1: '#6D727D', accent2: '#15171A', desc: 'Black granite heart with a carved reclining figure and roses.' },
  { name: 'Twin-leaf brown headstone', division: 'monument', color: 'golds', pattern: 'sculpted', finishes: ['Polished', 'Carved'], apps: ['Memorials & Headstones'], dims: 'Made to order', image: 'assets/monuments/memorial-08.jpg', base: '#2D3036', accent1: '#6D727D', accent2: '#15171A', desc: 'Two-part polished brown granite headstone with carved leaves at the base.' },
  { name: 'Shell-edge brown headstone', division: 'monument', color: 'golds', pattern: 'sculpted', finishes: ['Polished', 'Carved'], apps: ['Memorials & Headstones'], dims: 'Made to order', image: 'assets/monuments/memorial-10.jpg', base: '#2D3036', accent1: '#6D727D', accent2: '#15171A', desc: 'Polished brown granite headstone with a fluted shell carving.' },
  { name: 'Low brown headstone', division: 'monument', color: 'golds', pattern: 'sculpted', finishes: ['Polished', 'Carved'], apps: ['Memorials & Headstones'], dims: 'Made to order', image: 'assets/monuments/memorial-12.jpg', base: '#2D3036', accent1: '#6D727D', accent2: '#15171A', desc: 'Wide brown granite headstone with a fluted left edge.' },
  {
    name: 'Dove & Tree of Life Granite Memorial',
    division: 'monument',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: 'Custom Headstone + Base + Turned Vase',
    image: 'assets/monuments/tree-of-life.webp',
    base: '#2D3036', accent1: '#6D727D', accent2: '#15171A',
    desc: 'Sculpted wave-silhouette granite memorial featuring hand-carved white dove relief, botanical tree motif, 24k gold-leaf lettering, and matching turned granite flower vase.'
  },
  {
    name: 'Tiered European Granite Ledger Monument',
    division: 'monument',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: '200×100cm Full Ledger & Stele',
    image: 'assets/monuments/wheat-wave.webp',
    base: '#23272B', accent1: '#565D66', accent2: '#111315',
    desc: 'Three-tier beveled European full-ledger monument crafted in mirror-polished dark granite with floral sandblasted engraving and matching plinth.'
  },
  {
    name: 'Dual-Tone Contemporary Stele Memorial',
    division: 'monument',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Polished', 'Honed', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: '180×90cm Architectural Plinth',
    image: 'assets/monuments/two-tone-ledger.webp',
    base: '#B8B9BC', accent1: '#3A3E44', accent2: '#E6E7E9',
    desc: 'Architectural contrast monument pairing fine-grained silver-grey granite stepped bases with an upright dark obsidian stele and gold-leaf vertical accent.'
  },
  {
    name: 'Rose-Quartz & Black Galaxy Heart Monument',
    division: 'monument',
    color: 'reds',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: 'Custom Dual-Stone Composition',
    image: 'assets/monuments/heart-rose.webp',
    base: '#C49A8E', accent1: '#1E1E20', accent2: '#E4C7BC',
    desc: 'Interlocking dual-stone memorial uniting warm pink-veined granite heart plaque, matching turned rose-granite vase, and dark engraved backdrop.'
  },
  {
    name: 'Architectural Monogram & Marble Ledger',
    division: 'monument',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: '210×105cm Bespoke Commission',
    image: 'assets/monuments/monogram-ring.webp',
    base: '#E7E6E3', accent1: '#232324', accent2: '#9E9C98',
    desc: 'White veined marble ledger slab paired with an Absolute Black beveled inscription border and openwork circular family monogram crest.'
  },
  {
    name: 'Sculpted Wing & Emerald Base Monument',
    division: 'monument',
    color: 'exotics',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: 'Custom Headstone + Green Base',
    image: 'assets/monuments/carved-leaf.webp',
    base: '#2D4239', accent1: '#151617', accent2: '#8C9691',
    desc: 'Curved jet-black upright headstone paired with a hand-sculpted frosted feather column mounted on a polished forest-green granite plinth.'
  },

  {
    name: 'Warm Buff & Terracotta Sandstone Patio Pavers',
    division: 'sandstone',
    color: 'golds',
    pattern: 'fine-grain',
    finishes: ['Flamed', 'Honed'],
    apps: ['Outdoor & Paving'],
    dims: '600×600mm / 900×600mm • 30–50mm',
    image: 'assets/photos/sandstone-garden.webp',
    base: '#D2B48C', accent1: '#B57B56', accent2: '#E6D3B5',
    desc: 'Natural-cleft and calibrated warm sandstone flagstones in honey, buff, and soft terracotta tones for luxury estate gardens, courtyards, and pool decks.'
  },
  {
    name: 'Flamed Charcoal Granite Coping & Plaza Steps',
    division: 'building',
    color: 'blacks',
    pattern: 'fine-grain',
    finishes: ['Flamed'],
    apps: ['Outdoor & Paving'],
    dims: 'Custom Step Treads & Bullnose Coping',
    image: 'assets/photos/granite-steps.webp',
    base: '#5C6166', accent1: '#35383B', accent2: '#959A9E',
    desc: 'High-traction thermal-flamed grey and charcoal granite coping stones, architectural planter walls, and precision-grooved plaza steps.'
  },
  {
    name: 'Radial Granite Cobblestone Fan Pavers',
    division: 'building',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Flamed'],
    apps: ['Outdoor & Paving'],
    dims: '100×100mm & Trapezoidal Setts',
    image: 'assets/photos/radial-setts.webp',
    base: '#6E7A82', accent1: '#485259', accent2: '#B5BCC0',
    desc: 'Interlocking hand-dressed and tumbled granite cobblestone setts engineered for European fan-arc driveways, roundabouts, and historic streetscapes.'
  },
  {
    name: 'Curved Sandstone Retaining Wall & Pier Caps',
    division: 'sandstone',
    color: 'golds',
    pattern: 'sculpted',
    finishes: ['Flamed', 'Honed'],
    apps: ['Outdoor & Paving'],
    dims: 'Radius Wall Blocks & Round Caps',
    image: 'assets/photos/sandstone-wall.webp',
    base: '#C4B196', accent1: '#8D7A62', accent2: '#E0D4C1',
    desc: 'Split-face dressed sandstone walling blocks paired with precision-cut bullnose coping and circular pier caps for serpentine landscape walls.'
  },

  {
    name: 'Hand-Carved White Marble Jharokha Wall Niche',
    division: 'monument',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Carved', 'Honed'],
    apps: ['Art & Heritage Decor'],
    dims: 'Custom Architectural Dimensions',
    image: 'assets/photos/jharokha.webp',
    base: '#ECEAE6', accent1: '#B8B2A8', accent2: '#757068',
    desc: 'Intricately hand-chiseled Indian white marble jharokha wall niche featuring turned pillars, floral cresting, and lattice border friezes.'
  },
  {
    name: 'Classical Marble Statuary & Pedestals',
    division: 'monument',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Carved', 'Honed', 'Polished'],
    apps: ['Art & Heritage Decor'],
    dims: 'Sculpture + Solid Stone Plinth',
    image: 'assets/photos/heritage-marble.webp',
    base: '#E8E5DF', accent1: '#A59E94', accent2: '#5E5850',
    desc: 'Marble figures, busts and moulded pedestals for memorials, courtyards and entrance halls.'
  },
  {
    name: 'Hand-Carved Stone Ornament',
    division: 'monument',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Carved', 'Polished'],
    apps: ['Art & Heritage Decor', 'Flooring & Cladding'],
    dims: 'Carved to drawing',
    image: 'assets/photos/carving.webp',
    base: '#DEDAD3', accent1: '#7B8288', accent2: '#F5F3EF',
    desc: 'Scrollwork, capitals and relief panels carved by hand to your drawing.'
  },
  {
    name: 'Book Ledger Memorial',
    division: 'monument',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: 'Sizes on request',
    image: 'assets/monuments/book-ledger.webp',
    base: '#D5D6D8', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Pale grey granite ledger with a black open-book headstone and a carved bird.'
  },
  {
    name: 'Arc Headstone with Matching Vase',
    division: 'monument',
    color: 'reds',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: 'Sizes on request',
    image: 'assets/monuments/arc-vase.webp',
    base: '#C9A79A', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Two-tone upright memorial in rose and black granite with a turned vase.'
  },
  {
    name: 'Floral Cross Ledger Memorial',
    division: 'monument',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Polished', 'Carved'],
    apps: ['Memorials & Headstones'],
    dims: 'Sizes on request',
    image: 'assets/monuments/floral-cross.webp',
    base: '#9A9DA1', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Stepped grey granite ledger with a wave-top headstone and engraved floral cross.'
  },
  {
    name: 'Pale Stone Coping & Kerbs',
    division: 'sandstone',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Honed', 'Flamed'],
    apps: ['Outdoor & Paving'],
    dims: 'Sizes on request',
    image: 'assets/photos/coping-corner.webp',
    base: '#D9D6CE', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Pale natural stone coping for planters, raised beds and boundary walls.'
  },
  {
    name: 'Buff Natural-Face Setts',
    division: 'sandstone',
    color: 'golds',
    pattern: 'sculpted',
    finishes: ['Flamed'],
    apps: ['Outdoor & Paving'],
    dims: 'Sizes on request',
    image: 'assets/photos/stone-setts.webp',
    base: '#C9BB9A', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Square setts with a natural face for courtyards, borders and drives.'
  },
  {
    name: 'Marble-Look Wall Tiles',
    division: 'tiles',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Polished'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/tile-marble-look.webp',
    base: '#D8D6D2', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Large-format white tiles with a fine diagonal gold vein that runs from tile to tile.'
  },
  {
    name: 'Plain Colour Wall Tiles',
    division: 'tiles',
    color: 'exotics',
    pattern: 'sculpted',
    finishes: ['Polished'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/tile-colours.webp',
    base: '#7FA0A3', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Plain tiles in blues, greens, sands and whites for bathrooms and kitchens.'
  },
  {
    name: 'Buff Tiles in Graded Sizes',
    division: 'tiles',
    color: 'golds',
    pattern: 'sculpted',
    finishes: ['Honed'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/tile-formats.webp',
    base: '#CDB58A', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'One warm buff colour in several sizes, from small squares to tall panels.'
  },
  {
    name: 'Gold-Vein Feature Tiles',
    division: 'tiles',
    color: 'exotics',
    pattern: 'sculpted',
    finishes: ['Polished'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/tile-gold-vein.webp',
    base: '#8FA59C', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'High-gloss tiles in white, blue and green with a bold gold vein.'
  },
  {
    name: 'Smoke-Vein Bathroom Tiles',
    division: 'tiles',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Polished'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/tile-corner.webp',
    base: '#6F7684', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Slate-blue and amber cloud pattern, shown here as a full shower corner.'
  },
  {
    name: 'Botanical Feature Tiles',
    division: 'tiles',
    color: 'exotics',
    pattern: 'sculpted',
    finishes: ['Polished'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/tile-botanical.webp',
    base: '#A9C0AE', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Palm-leaf band set between plain pale tiles.'
  },
  {
    name: 'Onyx-Look Gloss Tiles',
    division: 'tiles',
    color: 'golds',
    pattern: 'sculpted',
    finishes: ['Polished'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/tile-onyx.webp',
    base: '#CDA45A', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Honey, jade and lilac onyx patterns with a mirror gloss.'
  },
  {
    name: 'Ink-Swirl Gloss Tiles',
    division: 'tiles',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Polished'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/tile-ink.webp',
    base: '#E4E2DD', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'White tiles with sweeping charcoal and gold ink patterns.'
  },
  {
    name: 'Dark Tile with Copper Vein',
    division: 'tiles',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Honed'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/tile-dark-vein.webp',
    base: '#4B4F50', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Charcoal and ivory tiles crossed by fine copper veins.'
  },
  {
    name: 'Stacked Stone Wall Cladding',
    division: 'building',
    color: 'golds',
    pattern: 'sculpted',
    finishes: ['Flamed'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/stacked-stone.webp',
    base: '#A59F90', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Random-course stone cladding for façades, feature walls and gate piers.'
  },
  {
    name: 'Mixed-Texture Wall Cladding',
    division: 'building',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Flamed'],
    apps: ['Flooring & Cladding'],
    dims: 'Sizes on request',
    image: 'assets/photos/wall-cladding.webp',
    base: '#6B6E70', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Split-face, polished and grooved pieces combined in one panel.'
  },
  {
    name: 'Herringbone Paving',
    division: 'building',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Flamed'],
    apps: ['Outdoor & Paving'],
    dims: 'Sizes on request',
    image: 'assets/photos/herringbone.webp',
    base: '#80848A', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Grey rectangular paving laid herringbone for drives and paths.'
  },
  {
    name: 'Courtyard Paving',
    division: 'building',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Flamed'],
    apps: ['Outdoor & Paving'],
    dims: 'Sizes on request',
    image: 'assets/photos/paved-courtyard.webp',
    base: '#A7A69F', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Large pale paving for terraces, entrances and parking courts.'
  },
  {
    name: 'Granite Pier Caps & Posts',
    division: 'building',
    color: 'blacks',
    pattern: 'sculpted',
    finishes: ['Polished', 'Flamed'],
    apps: ['Outdoor & Paving'],
    dims: 'Sizes on request',
    image: 'assets/photos/pier-caps.webp',
    base: '#9A9893', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Solid granite posts with ball caps for fences, bridges and boundary walls.'
  },
  {
    name: 'Kitchen Worktops & Islands',
    division: 'building',
    color: 'whites',
    pattern: 'sculpted',
    finishes: ['Polished', 'Honed', 'Leather'],
    apps: ['Kitchen & Vanities'],
    dims: 'Sizes on request',
    image: 'assets/photos/granite-island.webp',
    base: '#C9C9C7', accent1: '#8C8F93', accent2: '#D9D8D4',
    desc: 'Cut-to-size worktops with sink and hob openings.'
  }
];
