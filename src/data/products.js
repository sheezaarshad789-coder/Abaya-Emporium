const freeVariant = (id, color, price) => ({
  id: `${id}-free-${color.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
  sku: `${id.toUpperCase()}-FREE`,
  size: 'free',
  color,
  price,
  stock: 12,
});

const hijab = (
  id,
  title,
  color,
  subcategoryId,
  fabric,
  image,
  price,
  categoryId = 'hijabs-stoles'
) => ({
  id,
  slug: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`,
  title,
  categoryId,
  subcategoryId,
  fabric,
  price,
  rating: 4.8,
  reviewCount: 12,
  images: [`/images/${image}`],
  whatItIs: `A soft, elegant ${title.toLowerCase()} designed for comfortable everyday and occasion wear.`,
  whyBuyIt: ['Lightweight and breathable', 'Soft, graceful drape', 'Free size'],
  variants: [freeVariant(id, color, price)],
});

const simpleNiqab = (id, title, color, fabric, image, price, description) => ({
  ...hijab(id, title, color, 'simple-niqabs', fabric, image, price, 'niqabs'),
  whatItIs: description,
  whyBuyIt: ['Lightweight face coverage', 'Simple everyday style', 'Free size'],
});

const khimarProduct = (id, title, color, fabric, image, price, description, features) => ({
  ...hijab(id, title, color, 'khimar', fabric, image, price, 'jilbabs-khimar'),
  rating: 0,
  reviewCount: 0,
  whatItIs: description,
  whyBuyIt: [...features, 'Free size'],
});

const magnet = (id, title, color, image, price) => ({
  ...hijab(id, title, color, 'hijab-magnets', 'Hijab Magnets', image, price, 'accessories'),
  whatItIs: `${title} help hold hijab fabric in place without piercing it.`,
  whyBuyIt: ['No-snag magnetic hold', 'Easy to use', 'Useful for everyday hijab styling'],
});

const commonPin = (id, title, color, image, price, description) => ({
  ...hijab(id, title, color, 'common-pins', 'Common Pins', image, price, 'accessories'),
  whatItIs: description,
  whyBuyIt: ['Decorative finishing touch for hijab styles', 'Lightweight and easy to wear', 'Free size'],
});

const softPastelPin = (id, title, color, image, price, description) => ({
  ...hijab(id, title, color, 'soft-pastel-hijab-pins', 'Soft Pastel Hijab Pins', image, price, 'accessories'),
  whatItIs: description,
  whyBuyIt: ['Soft colors for everyday hijab styling', 'Lightweight and easy to wear', 'Free size'],
});

const digitalRingCounter = (id, title, color, image, price, description) => ({
  ...hijab(id, title, color, 'ring-counters', 'Digital Ring Counter', image, price, 'accessories'),
  whatItIs: description,
  whyBuyIt: ['Convenient wearable counting', 'Clear digital display', 'One size'],
});

const manualRingCounter = (id, title, color, image, price, description) => ({
  ...hijab(id, title, color, 'manual-counters', 'Manual Ring Counter', image, price, 'accessories'),
  whatItIs: description,
  whyBuyIt: ['Compact finger-ring design', 'Easy count and reset', 'One size'],
});

const onePiecePrayerAbaya = (id, title, color, image, price, description) => ({
  ...hijab(id, title, color, 'one-piece-prayer-abayas', '1-Piece Prayer Abaya', image, price, 'prayer-wear'),
  whatItIs: description,
  whyBuyIt: ['One-piece full-coverage design for salah', 'Attached head covering', 'Free size'],
});

const twoPiecePrayerSet = (id, title, color, image, price, description) => ({
  ...hijab(id, title, color, 'two-piece-prayer-sets', '2-Piece Prayer Set', image, price, 'prayer-wear'),
  whatItIs: description,
  whyBuyIt: ['Two-piece set with a matching khimar and skirt', 'Full coverage for salah and travel', 'Free size'],
});

const travelPrayerSet = (id, title, color, image, price, description) => ({
  ...hijab(id, title, color, 'travel-prayer-sets', 'Travel Prayer Set', image, price, 'prayer-wear'),
  whatItIs: description,
  whyBuyIt: ['Compact prayer essentials for travel', 'Easy to carry and store', 'Free size'],
});

const blackAbaya = (id, title, image, price, description) => ({
  id,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  title,
  categoryId: 'abayas',
  subcategoryId: 'black-abayas',
  fabric: 'Black Abaya',
  price,
  rating: 4.8,
  reviewCount: 12,
  images: [`/images/${image}`],
  whatItIs: description,
  whyBuyIt: ['Elegant full-length coverage', 'Available in length sizes 52–60', 'A versatile black wardrobe piece'],
  variants: ['52', '54', '56', '58', '60'].map((size) => ({
    id: `${id}-${size}`,
    sku: `${id.toUpperCase()}-${size}`,
    size,
    color: 'Black',
    price,
    stock: 5,
  })),
});

const dailyAbaya = (id, title, color, image, price, description) => ({
  id,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  title,
  categoryId: 'abayas',
  subcategoryId: 'daily-wear-abayas',
  fabric: 'Daily Wear',
  price,
  rating: 4.8,
  reviewCount: 12,
  images: [`/images/${image}`],
  whatItIs: description,
  whyBuyIt: ['Comfortable everyday style', 'Available in length sizes 52–60', 'Full-length modest coverage'],
  variants: ['52', '54', '56', '58', '60'].map((size) => ({
    id: `${id}-${size}`,
    sku: `${id.toUpperCase()}-${size}`,
    size,
    color,
    price,
    stock: 5,
  })),
});

const occasionAbaya = (id, title, color, image, price, description) => ({
  id,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  title,
  categoryId: 'abayas',
  subcategoryId: 'occasion-wear-abayas',
  fabric: 'Occasion Wear',
  price,
  rating: 4.8,
  reviewCount: 12,
  images: [`/images/${image}`],
  whatItIs: description,
  whyBuyIt: ['Elegant occasion-ready design', 'Available in length sizes 52–60', 'Full-length modest coverage'],
  variants: ['52', '54', '56', '58', '60'].map((size) => ({
    id: `${id}-${size}`,
    sku: `${id.toUpperCase()}-${size}`,
    size,
    color,
    price,
    stock: 5,
  })),
});

const saudiJilbab = (id, title, color, images, price, description, features) => ({
  id,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  title,
  categoryId: 'jilbabs-khimar',
  subcategoryId: 'saudi-jilbabs',
  fabric: 'Saudi Jilbab Set',
  price,
  rating: 0,
  reviewCount: 0,
  images: images.map((image) => `/images/${image}`),
  whatItIs: description,
  whyBuyIt: [...features, 'Available in length sizes 52–60'],
  variants: ['52', '54', '56', '58', '60'].map((size) => ({
    id: `${id}-${size}`,
    sku: `${id.toUpperCase()}-${size}`,
    size,
    color,
    price,
    stock: 5,
  })),
});

export const PRODUCTS = [
  blackAbaya('black-abaya-01', 'Tie-Front Flowing Black Abaya', 'balck-abaa-1.webp', 4500, 'A flowing black abaya with a relaxed drape and tie-front detail.'),
  blackAbaya('black-abaya-02', 'Floral Embroidered Black Abaya', 'black-aba-2.webp', 5500, 'A black abaya with floral embroidery along the cuffs and hem.'),
  blackAbaya('black-abaya-03', 'Scallop-Trim Black Abaya', 'black-aba-3.webp', 5000, 'A black abaya with contrasting scalloped trim down the front and sleeves.'),
  blackAbaya('black-abaya-04', 'Contrast-Trim Black Abaya', 'black-aba-4.webp', 5000, 'A classic black abaya finished with elegant light contrast piping.'),
  blackAbaya('black-abaya-05', 'Applique Floral Black Abaya', 'black-aba-5.webp', 5500, 'A graceful black abaya decorated with floral applique details.'),
  blackAbaya('black-abaya-06', 'Butterfly-Sleeve Black Abaya', 'black-aba-6.webp', 4500, 'A simple, flowing black abaya with wide butterfly-style sleeves.'),
  blackAbaya('black-abaya-07', 'Geometric Embroidered Black Abaya', 'black-aba-7.webp', 5500, 'A black abaya featuring geometric embroidery along the front and cuffs.'),
  blackAbaya('black-abaya-08', 'Pearl-Cuff Open Black Abaya', 'black-aba-8.webp', 5500, 'An open black abaya with pearl-style embellishment on the sleeves.'),
  blackAbaya('black-abaya-09', 'Button-Front Black Abaya', 'black-aba-9.webp', 4500, 'A clean, button-front black abaya with softly gathered sleeves.'),
  blackAbaya('black-abaya-10', 'Studded Branch Black Abaya', 'black-aba-10.webp', 5500, 'A black abaya accented with subtle branch-like stud embellishment.'),
  blackAbaya('black-abaya-11', 'Floral Scallop-Edge Black Abaya', 'black-aba-11.webp', 5500, 'A black abaya with delicate floral details and scalloped edging.'),
  blackAbaya('black-abaya-12', 'Crystal Vine Black Abaya', 'black-aba-12.webp', 5500, 'A black abaya featuring graceful crystal-like vine detailing.'),

  dailyAbaya('daily-wear-abaya-01', 'Mauve Draped Daily Wear Abaya', 'Mauve', 'daily-wear-aba-1.webp', 4500, 'A relaxed mauve abaya with a soft drape and layered shoulder detail.'),
  dailyAbaya('daily-wear-abaya-02', 'Mocha Button-Front Daily Wear Abaya', 'Mocha Brown', 'daily-wear-aba-2.webp', 4500, 'A practical mocha-brown abaya with a full button front and gathered cuffs.'),
  dailyAbaya('daily-wear-abaya-03', 'Taupe Contrast-Trim Daily Wear Abaya', 'Taupe', 'daily-wear-aba-3.webp', 4800, 'A light taupe open-style abaya finished with clean ivory trim.'),
  dailyAbaya('daily-wear-abaya-04', 'Mauve Floral-Trim Daily Wear Abaya', 'Mauve', 'daily-wear-aba-4.webp', 5000, 'A mauve abaya accented with delicate floral trim along the front and cuffs.'),
  dailyAbaya('daily-wear-abaya-05', 'Blush Bow-Print Daily Wear Abaya', 'Blush Pink', 'daily-wear-aba-5.webp', 4800, 'A soft blush abaya with a subtle all-over bow print.'),
  dailyAbaya('daily-wear-abaya-06', 'Forest Green Daily Wear Abaya', 'Forest Green', 'daily-wear-aba-6.webp', 4500, 'A simple forest-green abaya with a relaxed everyday silhouette.'),
  dailyAbaya('daily-wear-abaya-07', 'Sand Tie-Cuff Daily Wear Abaya', 'Sand Beige', 'daily-wear-aba-7.webp', 4500, 'A sand-beige abaya with a loose fit and adjustable tie cuffs.'),
  dailyAbaya('daily-wear-abaya-08', 'Steel Blue Button-Detail Daily Wear Abaya', 'Steel Blue', 'daily-wear-aba-8.webp', 4500, 'A flowing steel-blue abaya with button detailing down the front.'),
  dailyAbaya('daily-wear-abaya-09', 'Chocolate Contrast-Trim Daily Wear Abaya', 'Chocolate Brown', 'daily-wear-aba-9.webp', 4800, 'A chocolate-brown abaya with fine contrast stitching along the front and sleeves.'),
  dailyAbaya('daily-wear-abaya-10', 'Beige Pocket Daily Wear Abaya', 'Beige', 'daily-wear-aba-10.webp', 4500, 'A relaxed beige abaya with practical pockets and subtle cuff accents.'),
  dailyAbaya('daily-wear-abaya-11', 'Espresso Embroidered Daily Wear Abaya', 'Espresso Brown', 'daily-wear-aba-11.webp', 5000, 'An espresso-brown abaya with understated embroidered trim.'),
  dailyAbaya('daily-wear-abaya-12', 'Cocoa Bow-Embroidered Daily Wear Abaya', 'Cocoa Brown', 'daily-wear-aba-12.webp', 5000, 'A cocoa-brown abaya decorated with a delicate repeating bow motif.'),

  occasionAbaya('occasion-abaya-silver-floral-cuffs', 'Silver Grey Floral-Cuff Occasion Abaya', 'Silver Grey', 'occasion-abaya-silver-floral-cuffs.webp', 7500, 'A flowing silver-grey occasion abaya with richly embroidered floral cuffs.'),
  occasionAbaya('occasion-abaya-blush-satin-cape', 'Blush Pink Satin-Cape Occasion Abaya', 'Blush Pink', 'occasion-abaya-blush-satin-cape.webp', 6500, 'A blush pink occasion dress layered with a luminous satin-finish cape.'),
  occasionAbaya('occasion-abaya-ivory-satin-cape', 'Ivory Satin-Cape Occasion Abaya', 'Ivory', 'occasion-abaya-ivory-satin-cape.webp', 6500, 'An elegant ivory ensemble with a flowing satin-finish cape and matching scarf.'),
  occasionAbaya('occasion-abaya-white-silver-trim', 'White Silver-Trim Occasion Abaya', 'White', 'occasion-abaya-white-silver-trim.webp', 7000, 'A bright white occasion abaya finished with refined silver detailing.'),
  occasionAbaya('occasion-abaya-chocolate-satin-cape', 'Chocolate Brown Satin-Cape Occasion Abaya', 'Chocolate Brown', 'occasion-abaya-chocolate-satin-cape.webp', 6500, 'A rich chocolate-brown ensemble with a glossy, flowing cape layer.'),
  occasionAbaya('occasion-abaya-burgundy-floral', 'Burgundy Floral-Embroidered Occasion Abaya', 'Burgundy and Cream', 'occasion-abaya-burgundy-floral.webp', 7500, 'A burgundy and cream occasion abaya with floral embroidery across the front and sleeves.'),
  occasionAbaya('occasion-abaya-07', 'Teal Blue Flowing Occasion Abaya', 'Teal Blue', 'occasion-abaya-teal-blue.webp', 6500, 'A flowing teal-blue occasion abaya with a graceful, draped silhouette.'),
  occasionAbaya('occasion-abaya-08', 'Brown Sequin Cape Occasion Abaya', 'Brown', 'occasion-abaya-brown-sequin.webp', 7500, 'A rich brown open abaya with subtle all-over sequin shimmer.'),
  occasionAbaya('occasion-abaya-09', 'Silver Shimmer Layered Occasion Abaya', 'Silver Grey', 'occasion-abaya-silver-shimmer.webp', 7000, 'A silver shimmer outer layer styled over a clean ivory inner abaya.'),
  occasionAbaya('occasion-abaya-10', 'Ivory Satin Occasion Abaya', 'Ivory', 'occasion-abaya-ivory-satin.webp', 7000, 'A soft ivory satin-finish abaya with a fluid cape-like drape.'),
  occasionAbaya('occasion-abaya-11', 'Sage Embroidered Occasion Abaya', 'Sage Green', 'occasion-abaya-sage-embroidered.webp', 8000, 'A sage-green occasion abaya with ornate silver floral embroidery and beadwork.'),
  occasionAbaya('occasion-abaya-12', 'Grey Floral-Lace Occasion Abaya', 'Grey', 'occasion-abaya-grey-lace.webp', 7500, 'A grey open abaya with floral lace embellishment over a dark inner layer.'),

  khimarProduct(
    'khimar-slate-blue-layered',
    'Slate Blue Layered Khimar',
    'Slate Blue',
    'Layered Khimar',
    'khimar-slate-blue-layered.webp',
    2800,
    'A slate-blue layered khimar with a softly draped front and generous shoulder coverage, shown styled over a white outfit.',
    ['Layered drape', 'Generous shoulder coverage']
  ),
  khimarProduct(
    'khimar-mocha-tiered',
    'Mocha Tiered Khimar',
    'Mocha Brown',
    'Tiered Khimar',
    'khimar-mocha-tiered.webp',
    2800,
    'A mocha-brown khimar with cascading layers and a softly rounded outline.',
    ['Cascading layered panels', 'Softly rounded outline']
  ),
  khimarProduct(
    'khimar-burgundy-ruffle',
    'Burgundy Ruffle-Layer Khimar',
    'Burgundy',
    'Layered Khimar',
    'khimar-burgundy-ruffle.webp',
    3000,
    'A deep burgundy khimar with multiple flowing tiers and ruffle-style edges.',
    ['Multi-tier design', 'Ruffle-style edges']
  ),
  khimarProduct(
    'khimar-sage-styled',
    'Sage Layered Khimar',
    'Sage Green',
    'Layered Khimar',
    'khimar-sage-styled.webp',
    3000,
    'A sage-green layered khimar shown from the back with a brown abaya. The abaya and accessories are for styling inspiration and are not included.',
    ['Layered back drape', 'Shown styled with an abaya']
  ),
  khimarProduct(
    'khimar-olive-layered',
    'Olive Green Layered Khimar',
    'Olive Green',
    'Layered Khimar',
    'khimar-olive-layered.webp',
    3000,
    'An olive-green layered khimar with a softly rounded face opening and a flowing front, shown with a separate light-colored outfit.',
    ['Layered front drape', 'Softly rounded face opening']
  ),
  khimarProduct(
    'khimar-olive-niqab-butterfly',
    'Olive Butterfly Khimar with Niqab',
    'Olive Green',
    'Butterfly Khimar',
    'khimar-olive-niqab-butterfly.webp',
    3300,
    'A long olive butterfly-style khimar shown with a matching face veil and flowing full-length layers.',
    ['Butterfly-style shape', 'Matching face veil shown']
  ),
  khimarProduct(
    'khimar-teal-layered',
    'Teal Layered Khimar',
    'Teal',
    'Layered Khimar',
    'khimar-teal-layered.webp',
    3000,
    'A rich teal khimar with cascading shoulder layers and a softly draped silhouette.',
    ['Cascading shoulder layers', 'Softly draped silhouette']
  ),
  khimarProduct(
    'khimar-navy-cap-style',
    'Navy Cap-Style Long Khimar',
    'Navy Blue',
    'Cap-Style Khimar',
    'khimar-navy-cap-style.webp',
    3200,
    'A deep navy cap-style khimar with a long, flowing drape over the shoulders and back.',
    ['Cap-style design', 'Long back drape']
  ),
  khimarProduct(
    'khimar-sage-oval-three-layer',
    'Sage 3-Layer Oval Chiffon Khimar',
    'Sage',
    'Chiffon',
    'khimar-sage-oval-three-layer.webp',
    3500,
    'A sage chiffon khimar with three oval layers and a long back drape.',
    ['Three oval layers', 'Long back drape']
  ),
  khimarProduct(
    'khimar-lavender-three-layer',
    'Lavender 3-Layer Khimar',
    'Lavender',
    'Layered Khimar',
    'khimar-lavender-three-layer.webp',
    3300,
    'A soft lavender khimar with three flowing layers and a long, tapered back.',
    ['Three flowing layers', 'Long back drape']
  ),
  khimarProduct(
    'khimar-seafoam-diamond-three-layer',
    'Seafoam 3-Layer Diamond Chiffon Khimar',
    'Seafoam',
    'Chiffon',
    'khimar-seafoam-diamond-three-layer.webp',
    3500,
    'A seafoam chiffon khimar with three layered panels that fall into a pointed, diamond-like back shape.',
    ['Three chiffon layers', 'Diamond-shaped back drape']
  ),

  saudiJilbab(
    'saudi-jilbab-charcoal-button-front',
    'Charcoal Button-Front Saudi Jilbab Set',
    'Charcoal',
    ['saudi-jilbab-charcoal-button-front.webp'],
    6500,
    'A full-length charcoal Saudi jilbab set with a matching niqab, gathered sleeve cuffs, and button detailing down the front.',
    ['Button-front detailing', 'Gathered sleeve cuffs', 'Matching niqab']
  ),
  saudiJilbab(
    'saudi-jilbab-black-layered',
    'Black Layered Saudi Jilbab Set',
    'Black',
    ['saudi-jilbab-black-layered-front.webp', 'saudi-jilbab-black-layered-seated.webp'],
    6500,
    'A flowing black Saudi jilbab set with a matching niqab and softly layered draping. Two views show the relaxed silhouette and gathered cuffs.',
    ['Softly layered drape', 'Gathered sleeve cuffs', 'Matching niqab']
  ),
  saudiJilbab(
    'saudi-jilbab-olive-double-layer',
    'Olive Double-Layer Saudi Jilbab Set',
    'Olive Green',
    ['saudi-jilbab-olive-double-layer.webp'],
    6800,
    'An olive-green Saudi jilbab set with a matching niqab and a flowing double-layer front for an elegant, full-length silhouette.',
    ['Double-layer front', 'Matching niqab', 'Flowing full-length silhouette']
  ),
  saudiJilbab(
    'saudi-jilbab-white-double-layer',
    'White Double-Layer Saudi Jilbab Set',
    'White',
    ['saudi-jilbab-white-double-layer.webp'],
    6800,
    'A white Saudi jilbab set with a matching niqab and a softly draped double-layer front.',
    ['Double-layer front', 'Matching niqab', 'Softly draped silhouette']
  ),
  saudiJilbab(
    'saudi-jilbab-black-full-coverage',
    'Classic Black Full-Coverage Saudi Jilbab',
    'Black',
    ['saudi-jilbab-black-full-coverage.webp'],
    6200,
    'A classic black Saudi jilbab with a loose, flowing full-length shape and a draped head covering.',
    ['Classic all-black look', 'Loose, flowing silhouette', 'Full-length coverage']
  ),
  saudiJilbab(
    'saudi-jilbab-dusty-rose-double-layer',
    'Dusty Rose Double-Layer Niqab Jilbab Set',
    'Dusty Rose',
    ['saudi-jilbab-dusty-rose-full-set.webp', 'saudi-jilbab-dusty-rose-draped.webp'],
    7000,
    'A dusty-rose Saudi jilbab set with a matching niqab, layered front panels, and softly gathered sleeve details.',
    ['Layered front panels', 'Matching niqab', 'Gathered sleeve details']
  ),
  saudiJilbab(
    'saudi-jilbab-charcoal-draped',
    'Charcoal Draped Saudi Jilbab Set',
    'Charcoal',
    ['saudi-jilbab-charcoal-draped.webp'],
    6800,
    'A deep charcoal Saudi jilbab set with a matching niqab and a fluid, draped outer layer.',
    ['Draped outer layer', 'Matching niqab', 'Full-length silhouette']
  ),

  onePiecePrayerAbaya('prayer-chadar-charcoal-floral', 'Charcoal Floral 1-Piece Prayer Abaya', 'Charcoal Floral', 'prayer-chader-1.webp', 1500, 'A charcoal one-piece prayer abaya with an attached head covering and all-over floral print.'),
  onePiecePrayerAbaya('prayer-chadar-black-bow-print', 'Black Bow-Print 1-Piece Prayer Abaya', 'Black', 'prayer-chader-2.webp', 1500, 'A black one-piece prayer abaya with an attached head covering and delicate repeating bow print.'),
  onePiecePrayerAbaya('prayer-chadar-maroon-dots', 'Maroon Polka-Dot 1-Piece Prayer Abaya', 'Maroon', 'prayer-chader-3.webp', 1500, 'A maroon one-piece prayer abaya with an attached head covering and subtle polka-dot pattern.'),
  onePiecePrayerAbaya('prayer-chadar-brown-print', 'Brown Printed 1-Piece Prayer Abaya', 'Brown', 'prayer-chader4.webp', 1500, 'A warm brown one-piece prayer abaya with an attached head covering and traditional all-over print.'),
  onePiecePrayerAbaya('prayer-chadar-white-black-dots', 'White Polka-Dot 1-Piece Prayer Abaya', 'White and Black', 'prayer-chader-5.webp', 1500, 'A white one-piece prayer abaya with an attached head covering and black polka-dot print.'),
  onePiecePrayerAbaya('prayer-chadar-white-lace', 'White Lace-Trim 1-Piece Prayer Abaya', 'White', 'prayer-chader-6.webp', 1500, 'A flowing white one-piece prayer abaya with an attached head covering and delicate lace trim.'),
  onePiecePrayerAbaya('prayer-chadar-arabic-polka-dot', 'Arabic-Style Polka-Dot 1-Piece Prayer Abaya', 'White and Black', 'prayer-chader-7.webp', 1500, 'A white one-piece prayer abaya with an attached head covering and Arabic-style black polka-dot pattern.'),

  twoPiecePrayerSet('prayer-set-2pc-navy', 'Navy Blue 2-Piece Prayer Set', 'Navy Blue', 'two-piece-prayer-set-navy.webp', 2500, 'A navy blue two-piece prayer set with a matching khimar and skirt.'),
  twoPiecePrayerSet('prayer-set-2pc-lavender', 'Lavender 2-Piece Prayer Set', 'Lavender', 'two-piece-prayer-set-lavender.webp', 2500, 'A soft lavender two-piece prayer set with a matching khimar and skirt.'),
  twoPiecePrayerSet('prayer-set-2pc-olive', 'Olive Green 2-Piece Prayer Set', 'Olive Green', 'two-piece-prayer-set-olive.webp', 2500, 'An olive green two-piece prayer set with a matching khimar and skirt.'),
  twoPiecePrayerSet('prayer-set-2pc-white', 'White 2-Piece Prayer Set', 'White', 'two-piece-prayer-set-white.webp', 2500, 'A classic white two-piece prayer set with a matching khimar and skirt.'),
  twoPiecePrayerSet('prayer-set-2pc-grey', 'Light Grey 2-Piece Prayer Set', 'Light Grey', 'two-piece-prayer-set-grey.webp', 2500, 'A light grey two-piece prayer set with a matching khimar and skirt.'),
  twoPiecePrayerSet('prayer-set-2pc-lilac', 'Lilac 2-Piece Prayer Set', 'Lilac', 'two-piece-prayer-set-lilac.webp', 2500, 'A graceful lilac two-piece prayer set with a matching khimar and skirt.'),

  travelPrayerSet('travel-prayer-nude', 'Nude Travel Prayer Mat Set', 'Nude', 'travel-prayer-set-nude.webp', 3000, 'A compact floral prayer mat set in soft nude and complementary colors, made for travel.'),
  travelPrayerSet('travel-prayer-teal', 'Teal Satin Travel Prayer Set', 'Teal', 'travel-prayer-set-satin-teal.webp', 3000, 'A teal prayer mat set with a matching satin pouch and prayer beads.'),
  travelPrayerSet('travel-prayer-lilac', 'Lilac Satin Travel Prayer Set', 'Lilac', 'travel-prayer-set-satin-lilac.webp', 3000, 'A lilac prayer mat set with a matching satin pouch and prayer beads.'),
  travelPrayerSet('travel-prayer-assorted', 'Assorted Foldable Travel Prayer Mat Set', 'Assorted', 'travel-prayer-mat-assorted.webp', 3000, 'A lightweight assortment of foldable prayer mats in compact drawstring pouches.'),
  travelPrayerSet('travel-prayer-pink-beads', 'Pink Prayer Rug Set with Beads', 'Pink', 'travel-prayer-set-pink-beads.webp', 3000, 'A soft pink prayer rug set with matching travel pouch and prayer beads.'),
  travelPrayerSet('travel-prayer-black-beads', 'Black Prayer Rug Set with 99 Beads', 'Black', 'travel-prayer-set-black-beads.webp', 3000, 'A black prayer rug set with a matching travel bag and 99 prayer beads.'),

  hijab('georgette-dark-beige', 'Dark Beige Georgette Hijab', 'Dark Beige', 'georgette', 'Georgette', 'georgette-dark-beige.webp', 1800),
  hijab('georgette-cool-grey', 'Cool Grey Georgette Hijab', 'Cool Grey', 'georgette', 'Georgette', 'georgette-cool-grey.webp', 1800),
  hijab('georgette-dusty-pink', 'Dusty Pink Georgette Hijab', 'Dusty Pink', 'georgette', 'Georgette', 'georgette-dusty-pink.webp', 1800),
  hijab('georgette-dusty-teal', 'Dusty Teal Georgette Hijab', 'Dusty Teal', 'georgette', 'Georgette', 'georgette-dusty-teal.webp', 1800),
  hijab('georgette-sky-blue', 'Sky Blue Georgette Hijab', 'Sky Blue', 'georgette', 'Georgette', 'georgette-sky-blue.webp', 1800),
  hijab('georgette-ivory', 'Ivory Georgette Hijab', 'Ivory', 'georgette', 'Georgette', 'georgette-ivory.webp', 1800),
  hijab('georgette-mocha-brown', 'Mocha Brown Georgette Hijab', 'Mocha Brown', 'georgette', 'Georgette', 'georgette-mocha-brown.webp', 1800),
  hijab('georgette-plum', 'Plum Georgette Hijab', 'Plum', 'georgette', 'Georgette', 'georgette-plum.webp', 1800),
  hijab('georgette-coral', 'Coral Georgette Hijab', 'Coral', 'georgette', 'Georgette', 'georgette-coral.webp', 1800),

  hijab('jersey-charcoal-grey', 'Charcoal Grey Jersey Hijab', 'Charcoal Grey', 'jersey', 'Jersey', 'charcoal-grey-jersey-hijab.webp', 1600),
  hijab('jersey-deep-plum-burgundy', 'Deep Plum Burgundy Jersey Hijab', 'Deep Plum Burgundy', 'jersey', 'Jersey', 'deep-plum-burgundy-jersey-hijab.webp', 1600),
  hijab('jersey-dusty-rose', 'Dusty Rose Jersey Hijab', 'Dusty Rose', 'jersey', 'Jersey', 'dusty-rose-jersey-hijab.webp', 1600),
  hijab('jersey-lavender', 'Lavender Silk-Look Jersey Hijab', 'Lavender', 'jersey', 'Jersey', 'lavender-silk-look-jersey-hijab.webp', 1700),
  hijab('jersey-midnight-navy', 'Midnight Navy Jersey Hijab', 'Midnight Navy', 'jersey', 'Jersey', 'midnight-navy-jersey-hijab.webp', 1600),
  hijab('jersey-sage', 'Sage Jersey Hijab', 'Sage', 'jersey', 'Jersey', 'sage-jersey-hijab.webp', 1600),
  hijab('jersey-sage-mint', 'Sage Mint Jersey Hijab', 'Sage Mint', 'jersey', 'Jersey', 'sage-mint-jersey-hijab.webp', 1600),
  hijab('jersey-wine-red', 'Wine Red Jersey Hijab', 'Wine Red', 'jersey', 'Jersey', 'wine-red-jersey-hijab.webp', 1600),

  hijab('cotton-batik-grey', 'Batik Grey Cotton Hijab', 'Batik Grey', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-batik-grey.webp', 1500),
  hijab('cotton-caribbean-green', 'Caribbean Green Cotton Hijab', 'Caribbean Green', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-caribbean-green.webp', 1500),
  hijab('cotton-celadon-green', 'Celadon Green Cotton Hijab', 'Celadon Green', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-celadon-green.webp', 1500),
  hijab('cotton-coffee-brown', 'Coffee Brown Cotton Hijab', 'Coffee Brown', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-coffee-brown.webp', 1500),
  hijab('cotton-cream-beige', 'Cream Beige Cotton Hijab', 'Cream Beige', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-cream-beige.webp', 1500),
  hijab('cotton-dark-maroon', 'Dark Maroon Cotton Hijab', 'Dark Maroon', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-dark-maroon.webp', 1500),
  hijab('cotton-denim-blue', 'Denim Blue Cotton Hijab', 'Denim Blue', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-denim-blue.webp', 1500),
  hijab('cotton-dolphin-grey', 'Dolphin Grey Cotton Hijab', 'Dolphin Grey', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-dolphin-grey.webp', 1500),
  hijab('cotton-floral-blue', 'Floral Blue Cotton Hijab', 'Floral Blue', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-floral-blue.webp', 1500),
  hijab('cotton-green', 'Green Cotton Hijab', 'Green', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-green.webp', 1500),
  hijab('cotton-heathered-grey', 'Heathered Grey Cotton Hijab', 'Heathered Grey', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-heathered-grey.webp', 1500),
  hijab('cotton-mauve', 'Mauve Cotton Hijab', 'Mauve', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-mauve.webp', 1500),
  hijab('cotton-olive-green', 'Olive Green Cotton Hijab', 'Olive Green', 'lawn-cotton', 'Lawn/Cotton', 'cotton-hijab-olive-green.webp', 1500),

  hijab('silk-blush-pink', 'Blush Pink Satin Silk Hijab', 'Blush Pink', 'silk', 'Satin Silk', 'satin-silk-hijab-blush-pink.webp', 2200),
  hijab('silk-emerald', 'Emerald Satin Silk Hijab', 'Emerald', 'silk', 'Satin Silk', 'satin-silk-hijab-emerald.webp', 2200),
  hijab('silk-lilac', 'Lilac Satin Silk Hijab', 'Lilac', 'silk', 'Satin Silk', 'satin-silk-hijab-lilac.webp', 2200),
  hijab('silk-mauve', 'Mauve Satin Silk Hijab', 'Mauve', 'silk', 'Satin Silk', 'satin-silk-hijab-mauve.webp', 2200),
  hijab('silk-plum', 'Plum Satin Silk Hijab', 'Plum', 'silk', 'Satin Silk', 'satin-silk-hijab-plum.webp', 2200),
  hijab('silk-seafoam', 'Seafoam Satin Silk Hijab', 'Seafoam', 'silk', 'Satin Silk', 'satin-silk-hijab-seafoam.webp', 2200),
  hijab('silk-silver', 'Silver Satin Silk Hijab', 'Silver', 'silk', 'Satin Silk', 'satin-silk-hijab-silver.webp', 2200),
  hijab('silk-sky-blue', 'Sky Blue Satin Silk Hijab', 'Sky Blue', 'silk', 'Satin Silk', 'satin-silk-hijab-sky-blue.webp', 2200),
  hijab('silk-taupe', 'Taupe Satin Silk Hijab', 'Taupe', 'silk', 'Satin Silk', 'satin-silk-hijab-taupe.webp', 2200),

  hijab('saudi-niqab-chestnut', 'Chestnut Saudi Niqab', 'Chestnut Brown', 'saudi-niqabs', 'Niqab', 'saudi-niqab-chestnut.webp', 1500, 'niqabs'),
  hijab('saudi-niqab-color-collection', 'Color Collection Saudi Niqab', 'Assorted Colors', 'saudi-niqabs', 'Niqab', 'saudi-niqab-color-collection.webp', 1500, 'niqabs'),
  hijab('saudi-niqab-gold-embroidery', 'Black Saudi Niqab with Gold Embroidery', 'Black', 'saudi-niqabs', 'Embroidered Niqab', 'saudi-niqab-gold-embroidery.webp', 2200, 'niqabs'),
  hijab('saudi-niqab-coffee-handwork', 'Coffee Brown Handwork Saudi Niqab', 'Coffee Brown', 'saudi-niqabs', 'Handwork Niqab', 'saudi-niqab-coffee-handwork.webp', 2200, 'niqabs'),
  hijab('saudi-niqab-color-assortment', 'Color Assortment Saudi Niqab', 'Assorted Colors', 'saudi-niqabs', 'Niqab', 'saudi-niqab-color-assortment.webp', 1500, 'niqabs'),
  hijab('saudi-niqab-nose-string', 'Black Nose-String Saudi Niqab', 'Black', 'saudi-niqabs', 'Chiffon Niqab', 'saudi-niqab-nose-string.webp', 1500, 'niqabs'),
  hijab('saudi-niqab-moka-visor', 'Moka Visor Saudi Niqab', 'Moka Brown', 'saudi-niqabs', 'Visor Niqab', 'saudi-niqab-moka-visor.webp', 1800, 'niqabs'),
  hijab('saudi-niqab-floral-embroidery', 'Black Floral Embroidered Saudi Niqab', 'Black', 'saudi-niqabs', 'Embroidered Niqab', 'saudi-niqab-floral-embroidery.webp', 2200, 'niqabs'),
  hijab('saudi-niqab-v-shape', 'Black V-Shape Saudi Niqab', 'Black', 'saudi-niqabs', 'V-Shape Niqab', 'saudi-niqab-v-shape.webp', 1800, 'niqabs'),

  simpleNiqab('simple-niqab-pink-tieback', 'Pink Tie-Back Simple Niqab', 'Pink', 'Simple Niqab', 'simple-niqab-pink-tieback.webp', 250, 'A pink tie-back niqab for lightweight face coverage.'),
  simpleNiqab('simple-niqab-half-assortment', 'Assorted Color Half Niqabs', 'Assorted Colors', 'Half Niqab', 'simple-niqab-half-color-assortment.webp', 250, 'Shown in black, rust, dark brown, olive green, beige, and dusty rose.'),
  simpleNiqab('simple-niqab-chiffon-colors', 'Chiffon Tie-Back Niqab Collection', 'Assorted Colors', 'Chiffon Niqab', 'simple-niqab-chiffon-color-collection.webp', 250, 'Shown in deep green, sage green, burgundy, mauve, slate blue, and charcoal grey.'),
  simpleNiqab('simple-niqab-mauve-brown', 'Mauve and Brown Simple Niqabs', 'Mauve and Brown', 'Simple Niqab', 'simple-niqab-mauve-brown.webp', 250, 'Shown in dusty rose and cocoa brown.'),
  simpleNiqab('simple-niqab-colorful-collection', 'Colorful Simple Niqab Collection', 'Assorted Colors', 'Simple Niqab', 'simple-niqab-colorful-collection.webp', 250, 'Shown in black, plum purple, dusty pink, and taupe beige.'),

  magnet('magnet-matte-pastel', 'Matte Pastel Hijab Magnets', 'Assorted Pastels', 'hijab-magnets-matte-pastel.webp', 500),
  magnet('magnet-heart-shape', 'Heart-Shape Hijab Magnets', 'Assorted Colors', 'hijab-magnets-heart-shape.webp', 700),
  magnet('magnet-four-pair-set', 'Four-Pair Magnetic Hijab Pin Set', 'Assorted Colors', 'hijab-magnets-four-pair-set.webp', 800),
  magnet('magnet-neutral-set', 'Minimal Neutral Hijab Magnets', 'Neutral', 'hijab-magnets-neutral-set.webp', 600),
  magnet('magnet-decorative-set', 'Decorative No-Snag Hijab Magnet Set', 'Assorted Colors', 'hijab-magnets-decorative-set.webp', 1200),
  magnet('magnet-metallic-no-snag', 'Metallic No-Snag Hijab Magnets', 'Metallic', 'hijab-magnets-metallic-no-snag.webp', 600),

  commonPin('pin-blue-glass-head', 'Blue Glass-Head Sewing Pins', 'Blue and Teal', 'common-pins-blue-glass-head.webp', 150, 'A set of slim sewing pins finished with colorful blue and teal glass heads.'),
  commonPin('pin-colorful-flower-wheel', 'Colorful Flower Hijab Pins', 'Assorted Colors', 'common-pins-flower-wheel.webp', 250, 'Decorative flower-shaped hijab pins in a bright assortment of colors.'),
  commonPin('pin-crochet-flowers', 'Crochet Flower Hijab Pins', 'Pastel Colors', 'common-pins-crochet-flowers.webp', 350, 'A pastel assortment of crochet flower pins with delicate pearl-style centers.'),
  commonPin('pin-decorative-assortment', 'Decorative Hijab Pin Set', 'Pastel Colors', 'common-pins-decorative-assortment.webp', 300, 'A delicate assortment of floral, bow, and butterfly hijab pins.'),
  commonPin('pin-metallic-head', 'Metallic Multi-Color Head Pins', 'Metallic', 'common-pins-metallic-head.webp', 200, 'A practical set of slim pins with metallic gold, silver, and bronze-colored heads.'),
  commonPin('pin-pearl-flower', 'Pearl Flower Hijab Pins', 'Black and Blush', 'common-pins-pearl-flower.webp', 250, 'Elegant flower-shaped pins with pearl-style centers in classic and soft shades.'),
  commonPin('pin-pastel-bow', 'Pastel Bow Hijab Pins', 'Pastel Colors', 'common-pins-bow.webp', 300, 'A playful set of translucent bow-shaped pins in soft pastel colors.'),
  commonPin('pin-satin-rose', 'Satin Rose Hijab Pins', 'Assorted Colors', 'common-pins-satin-rose.webp', 350, 'Satin rose pins in an assortment of rich and soft colors.'),

  softPastelPin('soft-pin-heart-shaped', 'Heart-Shaped Hijab Pins', 'Blush and Cream', 'soft-pastel-pins-heart-shaped.webp', 120, 'Heart-shaped hijab pins in soft blush, cream, and ivory shades.'),
  softPastelPin('soft-pin-multicolor-loop', 'Multicolor Loop Hijab Pins', 'Assorted Pastels', 'soft-pastel-pins-multicolor-loop.webp', 200, 'A colorful set of loop-style hijab pins with a subtle pearlescent finish.'),
  softPastelPin('soft-pin-pearl-loop', 'Pearl-Finish Loop Hijab Pins', 'Pearl White', 'soft-pastel-pins-pearl-loop.webp', 250, 'Minimal loop-style hijab pins finished with elegant pearl details.'),
  softPastelPin('soft-pin-green-mix', 'Green Mix Hijab Pins', 'Green and Neutral', 'soft-pastel-pins-green-mix.webp', 350, 'A coordinated mix of soft green, cream, black, and warm neutral hijab pins.'),
  softPastelPin('soft-pin-black-pearl-set', 'Black and Pearl Decorative Hijab Pins', 'Black and Pearl', 'soft-pastel-pins-black-pearl-set.webp', 450, 'A decorative hijab pin set with black beads, pearl details, and gold-tone accents.'),

  digitalRingCounter('digital-ring-counter-basic', 'Digital Tasbih Ring Counter', 'Black', 'digital-ring-counter-basic.webp', 450, 'A compact electronic ring counter with an easy-to-read digital display.'),
  digitalRingCounter('digital-ring-counter-bluetooth', 'Bluetooth App Ring Counter', 'Assorted Colors', 'digital-ring-counter-bluetooth.webp', 750, 'A digital ring counter with Bluetooth app connectivity, available in assorted colors.'),

  manualRingCounter('manual-counter-orange', 'Orange Digital Tasbih Ring Counter', 'Orange', 'manual-counter-orange.webp', 250, 'A bright orange finger-ring tally counter with an easy-to-read digital display.'),
  manualRingCounter('manual-counter-bling', 'Bling Digital Tasbih Ring Counter', 'Black and Silver', 'manual-counter-bling.webp', 400, 'A decorative finger-ring tally counter with crystal-style details and a clear digital display.'),
  manualRingCounter('manual-counter-pink', 'Pink Digital Tasbih Ring Counter', 'Pink', 'manual-counter-pink.webp', 550, 'A pink finger-ring tally counter set for convenient tasbih counting and quick reset.'),
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((product) => product.slug === slug) || null;
}
