/**
 * Rooh by Rohini - Product Catalog Data
 * Brand: Rooh by Rohini ("... Where Fashion Meets Soul")
 */

const ROOH_STORE_CONFIG = {
  brandName: "Rooh by Rohini",
  tagline: "... Where Fashion Meets Soul",
  designer: "Rohini Bhatia",
  whatsappNumber: "+919810069064", // Default inquiry mobile number (international format without +)
  whatsappDisplay: "+91 9810069064",
  instagram: "@rooh_by_rohini",
  instagramUrl: "https://www.instagram.com/rooh_by_rohini/",
  supportEmail: "care@roohbyrohini.com",
  currency: "₹",
  currencyCode: "INR",
  freeShippingThreshold: 0, // Free shipping on all prepaid orders
  deliveryTimeline: "3 - 5 Business Days across India",
  siteUrl: "https://roohbyrohini.com"
};

const PRODUCTS = [
  {
    id: "rooh-modal-geometric-teal",
    code: "ROOH-MD-3250-A",
    name: "Modal Silk Block Print - Teal Geometry",
    category: "Modal Silk",
    tagline: "Natural-Dye Circles & Diamonds on Premium Modal Silk",
    price: 3250,
    mrp: 3990,
    color: "Teal, Lime & Indigo",
    badge: "New Arrival",
    featured: true,
    rating: 5.0,
    reviewsCount: 6,
    fabric: "Premium Modal Silk",
    weave: "Block Printing with Natural Dye",
    pieces: "2 Piece Unstitched Set (Shirt & Dupatta)",
    dimensions: "Shirt: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "A painterly two-piece modal silk set printed with oversized circles, diamonds, and inked stripes in teal, lime, and indigo. The natural-dye block print sits softly on a fluid drape, with a lime centre panel framed by the printed dupatta.",
    highlights: [
      "Premium modal silk with a fluid, lightweight drape",
      "Block printed with natural dyes",
      "Unstitched two-piece set: shirt and dupatta",
      "Abstract geometric field in teal, lime, and indigo",
      "Gentle hand wash or dry clean"
    ],
    images: [
      { url: "assets/products/rooh-modal-geometric-teal.jpg", title: "Full Ensemble View", alt: "Teal geometric block-printed modal silk suit by Rooh by Rohini" }
    ]
  },
  {
    id: "rooh-modal-floral-aqua",
    code: "ROOH-MD-3250-B",
    name: "Modal Silk Block Print - Aqua Flora",
    category: "Modal Silk",
    tagline: "Botanical Block Print in Aqua, Teal & Midnight Blue",
    price: 3250,
    mrp: 3990,
    color: "Aqua, Teal & Midnight Blue",
    badge: "New Arrival",
    featured: true,
    rating: 4.9,
    reviewsCount: 5,
    fabric: "Premium Modal Silk",
    weave: "Block Printing with Natural Dye",
    pieces: "2 Piece Unstitched Set (Shirt & Dupatta)",
    dimensions: "Shirt: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Vertical trails of leaves and blossoms run through an aqua modal silk field, framed by a deep midnight-blue dupatta with a wide botanical border and fan medallions. Naturally dyed, lightweight, and ready to tailor.",
    highlights: [
      "Premium modal silk, unstitched two-piece set",
      "All-over botanical block print",
      "Natural dye palette of aqua, teal, and midnight blue",
      "Wide floral border on the dupatta",
      "Gentle hand wash or dry clean"
    ],
    images: [
      { url: "assets/products/rooh-modal-floral-aqua.jpg", title: "Full Ensemble View", alt: "Aqua floral block-printed modal silk suit by Rooh by Rohini" }
    ]
  },
  {
    id: "rooh-modal-butterfly",
    code: "ROOH-MD-3250-C",
    name: "Modal Silk Block Print - Butterfly Jaal",
    category: "Modal Silk",
    tagline: "Scattered Butterflies on a Lilac, Rose & Indigo Ground",
    price: 3250,
    mrp: 3990,
    color: "Lilac, Rose & Indigo",
    badge: "New Arrival",
    featured: true,
    rating: 4.9,
    reviewsCount: 4,
    fabric: "Premium Modal Silk",
    weave: "Block Printing with Natural Dye",
    pieces: "2 Piece Unstitched Set (Shirt & Dupatta)",
    dimensions: "Shirt: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Butterflies and blossoms drift across a lilac-to-rose modal silk field, wrapped in an indigo dupatta scattered with florals and finished with an olive-green edge. A soft, naturally dyed two-piece set.",
    highlights: [
      "Premium modal silk with natural-dye block printing",
      "Butterfly and floral jaal across the shirt",
      "Indigo dupatta with an olive-green border",
      "Unstitched two-piece set",
      "Gentle hand wash or dry clean"
    ],
    images: [
      { url: "assets/products/rooh-modal-butterfly.jpg", title: "Full Ensemble View", alt: "Butterfly print modal silk suit in lilac and indigo by Rooh by Rohini" }
    ]
  },
  {
    id: "rooh-maheshwari-paisley-blue",
    code: "ROOH-MH-4250",
    name: "Maheshwari Silk - Elegant Blue Paisley",
    category: "Maheshwari Silk",
    tagline: "All-Over Paisley Embroidery with a Gold Zari Border",
    price: 4250,
    mrp: 5200,
    color: "Elegant Blue",
    badge: "New Arrival",
    featured: true,
    rating: 5.0,
    reviewsCount: 8,
    fabric: "Premium Maheshwari Silk",
    weave: "All-Over Paisley Embroidery & Zari Border",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "A deep elegant blue Maheshwari silk suit covered in tonal paisley embroidery. Gold zari edges the dupatta, with small blue tassels along the pallu and a matching solid bottom.",
    highlights: [
      "Premium Maheshwari silk",
      "All-over tonal paisley embroidery",
      "Gold zari border with blue tassels",
      "Unstitched three-piece suit set",
      "Dry clean recommended"
    ],
    images: [
      { url: "assets/products/rooh-maheshwari-paisley-blue.jpg", title: "Full Ensemble View", alt: "Elegant blue paisley Maheshwari silk suit by Rooh by Rohini" }
    ]
  },
  {
    id: "rooh-silk-olive-maroon",
    code: "ROOH-LX-4900",
    name: "Luxury Silk - Olive & Deep Maroon",
    category: "Luxury Silk",
    tagline: "Olive Dupatta, Maroon Suit, and a Woven Temple Border",
    price: 4900,
    mrp: 5900,
    color: "Olive Green & Deep Maroon",
    badge: "New Arrival",
    featured: true,
    rating: 5.0,
    reviewsCount: 7,
    fabric: "Luxury Silk",
    weave: "Woven Border with Scattered Motifs",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "A deep maroon silk suit scattered with tiny floral motifs, paired with an olive dupatta that carries a broad striped temple border in maroon, ivory, and gold. Finished with small tassels and a matching maroon bottom.",
    highlights: [
      "Luxury silk in olive and deep maroon",
      "Scattered floral motifs on the shirt",
      "Wide woven border on the dupatta",
      "Unstitched three-piece suit set",
      "Dry clean recommended"
    ],
    images: [
      { url: "assets/products/rooh-silk-olive-maroon.jpg", title: "Full Ensemble View", alt: "Olive and deep maroon luxury silk suit by Rooh by Rohini" }
    ]
  },
  {
    id: "rooh-khaddi-teal",
    code: "ROOH-KG-5200",
    name: "Premium Georgette Khaddi Edition",
    category: "Khaddi Georgette",
    tagline: "Pure Banarasi Zari Weave in Regal Teal",
    price: 5200,
    mrp: 6500,
    color: "Teal Blue",
    badge: "Bestseller",
    featured: true,
    rating: 4.9,
    reviewsCount: 38,
    fabric: "Pure Khaddi Georgette with Zari Banarasi Weave",
    weave: "Authentic Handloom Banarasi Khaddi Weave",
    pieces: "3 Piece Set (Unstitched Shirt, Dupatta & Bottom)",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "A show-stopping masterpiece woven in the ghats of Banaras. Crafted from premium breathable pure khaddi georgette, this regal teal ensemble features an ornate diamond zari jaal and a richly adorned floral dupatta border completed with handcrafted tassels. Perfect for royal weddings, sangeet, and festive celebrations.",
    highlights: [
      "100% Pure Khaddi Georgette fabric",
      "Authentic Banarasi antique zari weave",
      "Includes 3 pieces: Unstitched Shirt, Bottom & Dupatta",
      "Handcrafted latkan tassels on dupatta pallu",
      "Gentle dry clean recommended"
    ],
    images: [
      { url: "assets/products/rooh-khaddi-teal.jpg", title: "Full Ensemble View", alt: "Premium Georgette Khaddi Edition Teal Suit by Rooh by Rohini" },
      { url: "assets/products/crops/khaddi-teal-neckline.jpg", title: "Zari Grid & Bodice Detail", alt: "Bodice and Diamond Zari pattern close up" },
      { url: "assets/products/crops/khaddi-teal-border.jpg", title: "Banarasi Dupatta Border", alt: "Intricate Banarasi floral dupatta border and tassels" }
    ]
  },
  {
    id: "rooh-chanderi-rust",
    code: "ROOH-CH-3895",
    name: "Premium Mul Chanderi - Rusted Hues",
    category: "Chanderi Silk",
    tagline: "Handloom Mul Chanderi in Warm Earth & Ikat Motifs",
    price: 3895,
    mrp: 4850,
    color: "Rusted Amber & Slate Grey",
    badge: "Trending",
    featured: true,
    rating: 5.0,
    reviewsCount: 29,
    fabric: "Pure Mul Chanderi Silk",
    weave: "Handcrafted Ikat Geometric Artistry",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Infused with warmth and artisanal charm, this Premium Mul Chanderi ensemble showcases mesmerising ikat-inspired diamond motifs in rusted orange, amber gold, and slate grey. Ultra-soft against the skin, lightweight, and offering an ethereal royal drape.",
    highlights: [
      "Lightweight, breathable Mul Chanderi weave",
      "Rich rustic colour palette with gold accents",
      "Ultra-soft feel suitable for day-to-night festivities",
      "Complete 3-piece unstitched luxury suit set",
      "Care: Dry clean only"
    ],
    images: [
      { url: "assets/products/rooh-chanderi-rust.jpg", title: "Full Ensemble View", alt: "Premium Mul Chanderi Rusted Hues Suit Set" },
      { url: "assets/products/crops/chanderi-rust-neckline.jpg", title: "Ikat Bodice Craftsmanship", alt: "Ikat woven motif and neckline close up" },
      { url: "assets/products/crops/chanderi-rust-border.jpg", title: "Dupatta Drape & Border", alt: "Mul Chanderi dupatta border and pallu detail" }
    ]
  },
  {
    id: "rooh-tissue-mauve",
    code: "ROOH-ST-3100",
    name: "Shimmer Tissue Chikankari Suit",
    category: "Tissue & Brocade",
    tagline: "Hand-Embroidered Chikankari on Luminous Dusty Mauve",
    price: 3100,
    mrp: 3950,
    color: "Dusty Mauve",
    badge: "New Arrival",
    featured: true,
    rating: 4.8,
    reviewsCount: 34,
    fabric: "Fine Shimmer Tissue with Hand Chikankari",
    weave: "Handcrafted Lucknowi Chikankari Work",
    pieces: "3 Piece Set (Shirt 2.5m, Bottom 2.5m, Dupatta 2.5m)",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "A timeless blend of elegance and tradition. This shimmer tissue suit in subtle dusty mauve is adorned with delicate hand-embroidered chikankari needlework that reflects centuries of heritage craftsmanship. Features a fine golden tissue border with hand-knotted fringe tassels.",
    highlights: [
      "Fine hand-embroidered chikankari floral jaal",
      "Luminous subtle metallic shimmer tissue drape",
      "Full 3-piece set with generous 2.5m meterage each",
      "Handmade silk tassels along dupatta hem",
      "Ideal for formal daytime festivities & evening soirées"
    ],
    images: [
      { url: "assets/products/rooh-tissue-mauve.jpg", title: "Full Ensemble View", alt: "Shimmer Tissue Chikankari Dusty Mauve Suit" },
      { url: "assets/products/crops/tissue-mauve-neckline.jpg", title: "Chikankari Neckline Detail", alt: "Detailed hand chikankari embroidery on neckline" },
      { url: "assets/products/crops/tissue-mauve-border.jpg", title: "Shimmer Border & Tassels", alt: "Dupatta border with metallic stripes and tassels" }
    ]
  },
  {
    id: "rooh-brocade-wine",
    code: "ROOH-BS-3750",
    name: "Premium Brocade Silk - Wine Maroon",
    category: "Tissue & Brocade",
    tagline: "Opulent Paisley Brocade in Deep Wine-Maroon Shade",
    price: 3750,
    mrp: 4700,
    color: "Wine Maroon",
    badge: "Royal Edition",
    featured: true,
    rating: 4.9,
    reviewsCount: 41,
    fabric: "Premium Brocade Silk & Raw Silk Blend",
    weave: "Woven Kadwa Paisley Motif Brocade",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Channel regal poise with this opulent Brocade Silk suit in deep wine-maroon. Featuring all-over intricate paisley bootas, an embroidered V-neckline framed with gota patti lace, and a majestic matching dupatta finished with pearl tassels.",
    highlights: [
      "Rich wine-maroon shade with antique golden highlights",
      "V-neckline detailed with zari lace & gota trimming",
      "Lustrous brocade weave with premium fall",
      "Coordinated solid bottom and luxury embellished dupatta",
      "Care: Dry clean recommended"
    ],
    images: [
      { url: "assets/products/rooh-brocade-wine.jpg", title: "Full Ensemble View", alt: "Premium Brocade Silk Wine Maroon Suit" },
      { url: "assets/products/crops/brocade-wine-neckline.jpg", title: "Gota Patti Neckline Detail", alt: "V-neckline with ornate lace and paisley weave" },
      { url: "assets/products/crops/brocade-wine-border.jpg", title: "Paisley Brocade & Pearls", alt: "Paisley brocade texture and pearl drop tassels" }
    ]
  },
  {
    id: "rooh-chanderi-blue",
    code: "ROOH-CH-3600",
    name: "Premium Chanderi - Tree of Life",
    category: "Chanderi Silk",
    tagline: "Artisanal Tree of Life & Songbirds in Midnight Blue",
    price: 3600,
    mrp: 4500,
    color: "Midnight Royal Blue",
    badge: "Designer Pick",
    featured: true,
    rating: 4.9,
    reviewsCount: 46,
    fabric: "Premium Handloom Chanderi Silk",
    weave: "Zari Tree of Life Embroidery & Gold Bootis",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "An evocative tribute to nature and fine Indian craftsmanship. In a rich midnight royal blue shade, this lightweight Chanderi suit showcases an embroidered Tree of Life motif rooted with blossoming branches and scarlet songbirds. Light, graceful sheen and refined silhouette.",
    highlights: [
      "Lightweight, graceful sheen characteristic of royal Chanderi",
      "Stunning golden Tree of Life and red songbird motif",
      "Scattered gold zari butis on dupatta and shirt",
      "Includes unstitched shirt, matching bottom & dupatta",
      "Dry clean only"
    ],
    images: [
      { url: "assets/products/rooh-chanderi-blue.jpg", title: "Full Ensemble View", alt: "Premium Chanderi Tree of Life Suit Set" },
      { url: "assets/products/crops/chanderi-blue-neckline.jpg", title: "Tree of Life Motif Detail", alt: "Bodice Tree of Life embroidery detail" },
      { url: "assets/products/crops/chanderi-blue-border.jpg", title: "Lower Daman & Bird Accents", alt: "Daman border with red birds and golden foliage" }
    ]
  },
  {
    id: "rooh-maheshwari-magenta-orange",
    code: "ROOH-MS-3000",
    name: "Maheshwari Silk Bandhani Suit",
    category: "Maheshwari Silk",
    tagline: "Traditional Bandhani Craft in Magenta & Radiant Orange",
    price: 3000,
    mrp: 3800,
    color: "Magenta & Orange",
    badge: "Bestseller",
    featured: true,
    rating: 5.0,
    reviewsCount: 52,
    fabric: "Pure Maheshwari Silk",
    weave: "Handcrafted Bandhani & Zari Border",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "A celebration of vivacity and royal heritage! This pure Maheshwari silk unstitched suit pairs rich magenta with sunset orange, adorned with delicate bandhani resist-dye dots and a spectacular circular medallion pallu framed with traditional temple borders.",
    highlights: [
      "Dual-angle studio view showcasing full drape & styling",
      "Fine traditional bandhani dot pattern",
      "Striking circular mandala medallion on dupatta",
      "Dual tone magenta and orange contrast",
      "Breathable pure silk-cotton handloom feel"
    ],
    images: [
      { url: "assets/products/rooh-maheshwari-magenta-orange-1.jpg", title: "Mannequin Display View", alt: "Maheshwari Silk Bandhani Magenta and Orange Suit on Mannequin" },
      { url: "assets/products/rooh-maheshwari-magenta-orange-2.jpg", title: "Full Vertical Drape View", alt: "Maheshwari Silk Bandhani Full Front Vertical Drape" },
      { url: "assets/products/crops/maheshwari-magenta-1-neckline.jpg", title: "Bandhani Field & Texture", alt: "Close up of bandhani dots on magenta base" },
      { url: "assets/products/crops/maheshwari-magenta-1-border.jpg", title: "Mandala Pallu & Zari Edge", alt: "Mandala medallion and orange border close up" }
    ]
  },
  {
    id: "rooh-maheshwari-fuchsia",
    code: "ROOH-MS-3001",
    name: "Premium Maheshwari Silk - Fuchsia Pink",
    category: "Maheshwari Silk",
    tagline: "Rich Fuchsia Pink with Heritage Kalamkari-Style Borders",
    price: 3000,
    mrp: 3750,
    color: "Rich Fuchsia Pink",
    badge: "Festive Pick",
    featured: false,
    rating: 4.8,
    reviewsCount: 22,
    fabric: "Handloom Maheshwari Silk",
    weave: "Traditional Mughal Floral Jaal & Zari Border",
    pieces: "3 Piece (Unstitched Shirt, Dupatta & Bottom)",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Radiate grace in this mesmerizing Fuchsia Pink Maheshwari Silk suit. The shirt features an intricate vine and peacock jaal, framed by an artisanal multi-color border showcasing kalamkari and folk-inspired geometric motifs. Flowing dupatta with contrast trims.",
    highlights: [
      "Pure Maheshwari silk handloom texture",
      "Eye-catching rich fuchsia pink hue",
      "Multicolor heritage border with traditional peacocks",
      "Soft and skin-friendly natural drape",
      "Care: Gentle hand wash or dry clean"
    ],
    images: [
      { url: "assets/products/rooh-maheshwari-fuchsia.jpg", title: "Full Ensemble View", alt: "Premium Maheshwari Silk Fuchsia Pink Suit Set" },
      { url: "assets/products/crops/maheshwari-fuchsia-neckline.jpg", title: "Peacock Jaal Bodice", alt: "Intricate peacock and vine print bodice close up" },
      { url: "assets/products/crops/maheshwari-fuchsia-border.jpg", title: "Multicolor Heritage Border", alt: "Artisanal border detail and matching fabric" }
    ]
  },
  {
    id: "rooh-linen-jamdani",
    code: "ROOH-LJ-3350",
    name: "Pure Linen Jamdani Suit",
    category: "Pure Linen & Jamdani",
    tagline: "Eco-Luxury Pure Linen with Handwoven Jamdani Motifs",
    price: 3350,
    mrp: 4200,
    color: "Dark Purple / Dark Maroon",
    badge: "Eco Luxury",
    featured: true,
    rating: 4.9,
    reviewsCount: 37,
    fabric: "100% Pure Organic Linen",
    weave: "Handloom Jamdani Geometric Weave with Zari",
    pieces: "2 Piece Set (Shirt and Dupatta)",
    dimensions: "Shirt: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Pure linen elevated to royal heights. Woven on traditional handlooms, this 2-piece set features intricate Jamdani triangular motifs woven with metallic zari threads against rich natural linen. Available in royal Dark Purple and majestic Dark Maroon palettes.",
    highlights: [
      "100% pure organic linen fabric with natural slub texture",
      "Handcrafted Jamdani motifs woven seamlessly on loom",
      "Available in two twin shades: Royal Purple & Deep Maroon",
      "Metallic copper-gold zari temple borders with tassels",
      "Dry clean or cold hand wash"
    ],
    images: [
      { url: "assets/products/rooh-linen-jamdani-purple.jpg", title: "Dark Purple Shade Drape", alt: "Pure Linen Jamdani Dark Purple 2 Piece Suit" },
      { url: "assets/products/rooh-linen-jamdani-maroon.jpg", title: "Dark Maroon Shade Drape", alt: "Pure Linen Jamdani Dark Maroon 2 Piece Suit" },
      { url: "assets/products/crops/linen-purple-neckline.jpg", title: "Jamdani Weave & Texture", alt: "Close up of linen texture and jamdani weave" },
      { url: "assets/products/crops/linen-purple-border.jpg", title: "Temple Border & Zari Tassels", alt: "Temple borders and handmade tassels detail" }
    ]
  },
  {
    id: "rooh-jamdani-maheshwari-sky",
    code: "ROOH-JM-2850",
    name: "Jamdani Maheshwari Silk Suit",
    category: "Pure Linen & Jamdani",
    tagline: "All Motifs Woven Directly Into Fabric - Pure Jamdani Magic",
    price: 2850,
    mrp: 3500,
    color: "Aqua Seafoam Blue",
    badge: "Handloom",
    featured: false,
    rating: 5.0,
    reviewsCount: 45,
    fabric: "Premium Maheshwari Silk",
    weave: "Authentic Jamdani Weave (Zero Print, 100% Woven)",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Pure elegance in thread. Every blossom and leaf you see on this ethereal seafoam suit is intricately woven on the loom using the ancient Jamdani technique. Incredibly lightweight, feather-soft drape, and adorned with delicate fringe tassels.",
    highlights: [
      "100% woven in fabric (zero artificial printing)",
      "Feather-light Maheshwari silk base",
      "Floral botanical jamdani weave across suit and dupatta",
      "Soothing aqua seafoam blue colorway",
      "Includes unstitched shirt, matching bottom & dupatta"
    ],
    images: [
      { url: "assets/products/rooh-jamdani-maheshwari-sky-1.jpg", title: "Studio Showcase View", alt: "Jamdani Maheshwari Pure Elegance Aqua Blue Suit" },
      { url: "assets/products/rooh-jamdani-maheshwari-sky-2.jpg", title: "Catalog Presentation View", alt: "Full view of Jamdani Maheshwari silk suit" },
      { url: "assets/products/crops/jamdani-sky-1-neckline.jpg", title: "Woven Floral Bodice", alt: "Intricate woven floral jamdani motif detail" },
      { url: "assets/products/crops/jamdani-sky-1-border.jpg", title: "Striped Border & Tassels", alt: "Dupatta border and handcrafted gold tassels" }
    ]
  },
  {
    id: "rooh-tissue-silk-iceblue",
    code: "ROOH-TS-4000",
    name: "Premium Tissue Silk - Ice Blue",
    category: "Tissue & Brocade",
    tagline: "Subtle Sheen & Graceful Butis for Festive Wardrobes",
    price: 4000,
    mrp: 5200,
    color: "Ice Blue / Powder Steel Blue",
    badge: "Festive Lux",
    featured: true,
    rating: 4.9,
    reviewsCount: 31,
    fabric: "Premium Tissue Silk",
    weave: "Metallic Zari Sheen with Handcrafted Butis",
    pieces: "3 Piece Unstitched Ensemble",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "A graceful ensemble with a subtle crystalline sheen and rich texture. This ice-blue tissue silk unstitched suit features elegant golden butis scattered across the shirt, an intricately embroidered neckline placket, and a graceful scalloped zari border on the dupatta.",
    highlights: [
      "Luminous tissue silk fabric with subtle metallic sheen",
      "Elegant diamond butis with crystal mirror accents",
      "Intricate embroidered royal neckline",
      "Graceful border with gold scallop work & tassels",
      "Care: Specialist dry clean only"
    ],
    images: [
      { url: "assets/products/rooh-tissue-silk-iceblue.jpg", title: "Full Ensemble View", alt: "Premium Tissue Silk Ice Blue Suit Set" },
      { url: "assets/products/crops/tissue-iceblue-neckline.jpg", title: "Intricate Neckline & Butis", alt: "Embroidered neckline and tissue silk butis detail" },
      { url: "assets/products/crops/tissue-iceblue-border.jpg", title: "Graceful Scalloped Border", alt: "Scalloped border and tassel finish" }
    ]
  },
  {
    id: "rooh-maheshwari-cocoa",
    code: "ROOH-MS-3250",
    name: "Premium Maheshwari Silk - Earthy Cocoa",
    category: "Maheshwari Silk",
    tagline: "Rich Cocoa Brown with Heritage Mughal & Ajrakh Motifs",
    price: 3250,
    mrp: 4100,
    color: "Earthy Cocoa Brown",
    badge: "Heritage",
    featured: false,
    rating: 4.8,
    reviewsCount: 19,
    fabric: "Handloom Maheshwari Silk",
    weave: "Traditional Fine Print & Handloom Zari Edge",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Deep, grounded, and intensely sophisticated. In an earthy cocoa brown shade, this Maheshwari silk suit combines micro-polka dots with heritage Ajrakh-style geometric cartouches, framed by a handsome multi-paneled dupatta and hand-knotted tassels.",
    highlights: [
      "Pure Maheshwari silk handloom texture",
      "Sophisticated earthy cocoa brown with terracotta accents",
      "Classic heritage geometric medallions",
      "Coordinated solid bottom and embellished dupatta",
      "Care: Dry clean recommended"
    ],
    images: [
      { url: "assets/products/rooh-maheshwari-cocoa.jpg", title: "Full Ensemble View", alt: "Premium Maheshwari Silk Earthy Cocoa Brown Suit" },
      { url: "assets/products/crops/maheshwari-cocoa-neckline.jpg", title: "Neckline & Micro Polka Field", alt: "Neckline placket and micro dot texture close up" },
      { url: "assets/products/crops/maheshwari-cocoa-border.jpg", title: "Geometric Daman Border", alt: "Geometric borders and tassel details" }
    ]
  },
  {
    id: "rooh-maheshwari-rust-azure",
    code: "ROOH-MS-3150",
    name: "Premium Maheshwari Silk - Rust & Azure",
    category: "Maheshwari Silk",
    tagline: "Striking Rust Brown Body with Royal Azure Blue Borders",
    price: 3150,
    mrp: 3990,
    color: "Rust Brown & Royal Azure Blue",
    badge: "Popular",
    featured: false,
    rating: 4.9,
    reviewsCount: 26,
    fabric: "Fine Handloom Maheshwari Silk",
    weave: "Contrast Satin Zari Borders & Medallion Print",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "A captivating play of warm and cool tones. Warm rust brown silk body is framed by opulent royal azure blue borders adorned with tribal circle medallions, fine lines, and lustrous golden satin patti borders.",
    highlights: [
      "Distinctive colour blocking of rust brown and azure blue",
      "Soft sheen of authentic Maheshwari silk weave",
      "Handcrafted circular graphic border detailing",
      "Coordinated rust bottom and stunning statement dupatta",
      "Dry clean recommended"
    ],
    images: [
      { url: "assets/products/rooh-maheshwari-rust-azure.jpg", title: "Full Ensemble View", alt: "Premium Maheshwari Silk Rust Brown Suit Set" },
      { url: "assets/products/crops/maheshwari-rust-azure-neckline.jpg", title: "Contrast Satin Patti Placket", alt: "Bodice placket and border close up" },
      { url: "assets/products/crops/maheshwari-rust-azure-border.jpg", title: "Azure Blue Medallion Border", alt: "Azure border detail and woven patterns" }
    ]
  },
  {
    id: "rooh-artsilk-lilac",
    code: "ROOH-AS-2850",
    name: "Premium Art Silk - Lilac Knot Stitch",
    category: "Mul Cotton & Muslin",
    tagline: "Handcrafted All-Over French Knot Stitch Embroidery",
    price: 2850,
    mrp: 3600,
    color: "Ash Grey & Lavender Lilac",
    badge: "Artisanal",
    featured: false,
    rating: 4.8,
    reviewsCount: 33,
    fabric: "Premium Textured Art Silk",
    weave: "Hand Embroidered Knot Stitch Work",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Delicate craftsmanship at its finest. Textured heather ash grey art silk base accented with all-over hand-knotted resham floral stitches in romantic lavender lilac. Paired with a solid purple silk bottom and an ethereal matching dupatta with tassel trims.",
    highlights: [
      "Exquisite all-over knot stitch embroidery on shirt & dupatta",
      "Sophisticated heather ash grey and floral lilac palette",
      "Solid coordinated mulberry purple bottom",
      "Handcrafted tassels along dupatta hem",
      "Care: Gentle wash or dry clean"
    ],
    images: [
      { url: "assets/products/rooh-artsilk-lilac.jpg", title: "Full Ensemble View", alt: "Premium Art Silk Lilac Knot Stitch Suit" },
      { url: "assets/products/crops/artsilk-lilac-neckline.jpg", title: "Hand Knot Stitch Bodice", alt: "Close up of hand embroidered knot stitch flowers" },
      { url: "assets/products/crops/artsilk-lilac-border.jpg", title: "Tassel Trim & Dupatta Drape", alt: "Dupatta border with tassels and matching bottom" }
    ]
  },
  {
    id: "rooh-mulcotton-lotus",
    code: "ROOH-MC-2700",
    name: "Premium Mul Cotton - Lotus Chevron",
    category: "Mul Cotton & Muslin",
    tagline: "Cloud-Soft Mul Cotton in Serene Forest Teal & Olive Ochre",
    price: 2700,
    mrp: 3400,
    color: "Forest Teal / Olive Ochre",
    badge: "Everyday Lux",
    featured: true,
    rating: 5.0,
    reviewsCount: 58,
    fabric: "100% Superfine Pure Mul Cotton",
    weave: "Handcrafted Botanical Lotus Motif & Chevron Panels",
    pieces: "3 Piece Unstitched Everyday Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "The definition of breezy everyday ethnic luxury. Made from 100% superfine mul cotton that feels like a gentle breeze, featuring artistic lotus medallions along the center panel bordered by modern chevron zig-zag stripes. Available in Forest Teal and Olive Ochre.",
    highlights: [
      "Ultra-breathable 100% premium mul cotton",
      "Cloud-soft texture that gets softer with every wash",
      "Two stunning botanical palettes: Forest Teal & Olive Ochre",
      "Graceful 2.5m mul dupatta for effortless all-day draping",
      "Hand wash with mild detergent"
    ],
    images: [
      { url: "assets/products/rooh-mulcotton-teal.jpg", title: "Forest Teal Colorway", alt: "Premium Mul Cotton Forest Teal Lotus Suit" },
      { url: "assets/products/rooh-mulcotton-ochre.jpg", title: "Olive Ochre Colorway", alt: "Premium Mul Cotton Olive Ochre Lotus Suit" },
      { url: "assets/products/crops/mulcotton-teal-neckline.jpg", title: "Lotus Medallion Panel", alt: "Center panel with lotus floral motif close up" },
      { url: "assets/products/crops/mulcotton-teal-border.jpg", title: "Chevron Panels & Border", alt: "Chevron zig zag panels and matching bottom" }
    ]
  },
  {
    id: "rooh-muslin-gold",
    code: "ROOH-MM-3450",
    name: "Premium Mul Muslin - Golden Bloom",
    category: "Mul Cotton & Muslin",
    tagline: "Lightweight Breathable Muslin in Mustard Gold & Lilac",
    price: 3450,
    mrp: 4300,
    color: "Mustard Gold & Pastel Lilac",
    badge: "Artisanal",
    featured: false,
    rating: 4.9,
    reviewsCount: 27,
    fabric: "Pure Mul Muslin",
    weave: "Traditional Heritage Vine Print with Zari Accents",
    pieces: "3 Piece Set (Shirt 2.5m, Bottom 2.5m, Dupatta 2.5m)",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "A harmonious blend of comfort and craftsmanship. This unstitched suit set features luxurious mul muslin fabric in golden mustard hues, illustrated with pastel lilac vines and blooming buds. Extremely soft, airy, and breathable.",
    highlights: [
      "Pure mul muslin of superior thread count",
      "Generous 2.5m each for shirt, bottom and dupatta",
      "Airy and breathable for warm climates and celebrations",
      "Hand-knotted tassel latkans on dupatta border",
      "Care: Gentle cold hand wash"
    ],
    images: [
      { url: "assets/products/rooh-muslin-gold.jpg", title: "Full Ensemble View", alt: "Premium Mul Muslin Golden Bloom Suit Set" },
      { url: "assets/products/crops/muslin-gold-neckline.jpg", title: "Heritage Floral Vine Bodice", alt: "Close up of botanical vine print on muslin" },
      { url: "assets/products/crops/muslin-gold-border.jpg", title: "Pallu Border & Tassels", alt: "Pastel lilac border and golden tassels" }
    ]
  },
  {
    id: "rooh-artsilk-emerald",
    code: "ROOH-AS-3100",
    name: "Art Silk Brocade - Royal Emerald & Crimson",
    category: "Tissue & Brocade",
    tagline: "Royal Teal Emerald Kurta with Heavy Crimson Brocade Dupatta",
    price: 3100,
    mrp: 4100,
    color: "Teal Emerald & Sindoor Crimson",
    badge: "Wedding Festive",
    featured: false,
    rating: 4.8,
    reviewsCount: 39,
    fabric: "Premium Art Silk with Banarasi Brocade",
    weave: "Heavy Zari Brocade Dupatta & Embroidered Placket",
    pieces: "3 Piece Festive Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Classic Indian celebration colors at their most regal. A rich emerald teal art silk shirt paired with an opulent sindoor red banarasi brocade dupatta featuring ornate jaal weave, gold scallop trims, and festive tassels.",
    highlights: [
      "Striking festive contrast of deep teal and sindoor crimson",
      "Heavy zari banarasi brocade work on dupatta",
      "Embroidered neckline placket with gold finish",
      "Solid coordinated teal bottom fabric included",
      "Dry clean only"
    ],
    images: [
      { url: "assets/products/rooh-artsilk-emerald-red.jpg", title: "Full Ensemble View", alt: "Art Silk Brocade Royal Emerald and Crimson Suit" },
      { url: "assets/products/crops/artsilk-emerald-neckline.jpg", title: "Embroidered Placket Detail", alt: "Placket embroidery on emerald teal fabric" },
      { url: "assets/products/crops/artsilk-emerald-border.jpg", title: "Crimson Brocade Dupatta Weave", alt: "Intricate red and gold zari brocade wave pattern" }
    ]
  },
  {
    id: "rooh-cotton-designer",
    code: "ROOH-CT-2295",
    name: "Signature Cotton Suit - Designer Edition",
    category: "Mul Cotton & Muslin",
    tagline: "Styled by Rohini Bhatia with Mirror Detailing & Floral Resham",
    price: 2295,
    mrp: 2950,
    color: "Beige & Dark Espresso Brown",
    badge: "Designer Signature",
    featured: false,
    rating: 5.0,
    reviewsCount: 64,
    fabric: "Premium Cotton with Mirror Embellishments",
    weave: "Hand Block Style Motif & Resham Floral Embroidery",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Personal favorite of founder and designer Rohini Bhatia. Crafted from breathable premium cotton in an elegant beige and espresso brown print, featuring genuine mirror-work buttons down the center and handcrafted red floral resham embroidery on the dupatta border.",
    highlights: [
      "Designer Rohini Bhatia's signature daily wear creation",
      "Mirror detailing along buttons & neckline",
      "Handcrafted floral embroidery on the dupatta pallu",
      "Breathable, non-transparent high-thread cotton",
      "Care: Easy hand or machine wash on delicate"
    ],
    images: [
      { url: "assets/products/rooh-cotton-beige-brown.jpg", title: "Full Ensemble Styled by Designer", alt: "Signature Cotton Suit Beige and Dark Brown with Rohini Bhatia" },
      { url: "assets/products/crops/cotton-designer-neckline.jpg", title: "Mirror Detailing & Bodice", alt: "Mirror buttons and traditional block motifs close up" },
      { url: "assets/products/crops/cotton-designer-border.jpg", title: "Floral Resham Embroidered Dupatta", alt: "Red floral embroidery and tassel accents on dupatta" }
    ]
  },
  {
    id: "rooh-cotton-purple",
    code: "ROOH-CT-1950",
    name: "Embroidered Cotton - Royal Iris Purple",
    category: "Mul Cotton & Muslin",
    tagline: "Vibrant Floral Bootis on Pure Breathable Cotton",
    price: 1950,
    mrp: 2500,
    color: "Royal Iris Purple",
    badge: "Value Pick",
    featured: false,
    rating: 4.7,
    reviewsCount: 28,
    fabric: "100% Pure Breathable Cotton",
    weave: "Resham Floral Embroidery & Fine Printed Dupatta",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Brighten your everyday ethnic wardrobe. This royal iris purple unstitched cotton suit features embroidered pink and coral resham blossoms running along the placket, coordinated with a dense floral printed dupatta and matching solid bottom.",
    highlights: [
      "100% natural pure cotton fabric",
      "Embroidered floral vine along neckline placket",
      "Dense floral printed dupatta with tassel trims",
      "Pocket-friendly festive charm at ₹1,950",
      "Machine or hand washable"
    ],
    images: [
      { url: "assets/products/rooh-cotton-royal-purple.jpg", title: "Full Ensemble View", alt: "Embroidered Cotton Royal Iris Purple Suit Set" },
      { url: "assets/products/crops/cotton-purple-neckline.jpg", title: "Resham Floral Placket Detail", alt: "Embroidered pink flowers on purple cotton" },
      { url: "assets/products/crops/cotton-purple-border.jpg", title: "Printed Floral Dupatta Border", alt: "Floral dupatta border with matching fabric" }
    ]
  },
  {
    id: "rooh-maheshwari-indigo",
    code: "ROOH-MS-3200",
    name: "Maheshwari Heritage Hues - Indigo Eclipse",
    category: "Maheshwari Silk",
    tagline: "Celestial Sun & Moon Medallions in Midnight Indigo & Olive",
    price: 3200,
    mrp: 4100,
    color: "Midnight Indigo & Olive Green",
    badge: "Heritage",
    featured: false,
    rating: 4.8,
    reviewsCount: 21,
    fabric: "Pure Handloom Maheshwari Silk",
    weave: "Celestial Eclipse Medallions & Silver Zari Border",
    pieces: "3 Piece Unstitched Suit Set",
    dimensions: "Shirt: 2.5m | Bottom: 2.5m | Dupatta: 2.5m",
    inStock: true,
    description: "Inspired by ancient celestial cosmology. Deep indigo and olive hues meet handcrafted silver zari patti borders and celestial sun and moon motifs. An artistic, head-turning handloom creation from the heart of Maheshwar.",
    highlights: [
      "Distinctive celestial sun and crescent moon geometric motifs",
      "Midnight indigo base with olive green accents",
      "Authentic Maheshwari handloom zari borders",
      "Soft, lightweight silk feel with natural drape",
      "Care: Gentle dry clean"
    ],
    images: [
      { url: "assets/products/rooh-maheshwari-indigo.jpg", title: "Full Ensemble View", alt: "Maheshwari Heritage Hues Indigo Eclipse Suit" },
      { url: "assets/products/crops/maheshwari-indigo-neckline.jpg", title: "Celestial Motif Bodice", alt: "Celestial circular motif on indigo silk close up" },
      { url: "assets/products/crops/maheshwari-indigo-border.jpg", title: "Silver Zari Border & Dupatta", alt: "Silver zari borders and matching fabric piece" }
    ]
  }
];

// Helper functions for easy querying
const ROOH_STORE = {
  config: ROOH_STORE_CONFIG,
  products: PRODUCTS,
  
  getAllCategories: function() {
    return ["All", ...new Set(this.products.map(p => p.category))];
  },
  
  getProductById: function(id) {
    return this.products.find(p => p.id === id);
  },
  
  getFeaturedProducts: function() {
    return this.products.filter(p => p.featured);
  },
  
  filterProducts: function(category = "All", searchQuery = "", sort = "featured") {
    let list = [...this.products];
    
    if (category && category !== "All") {
      list = list.filter(p => p.category === category);
    }
    
    if (searchQuery && searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.color.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q)
      );
    }
    
    if (sort === "price-low") {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      list.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "rating") {
      list.sort((a, b) => b.rating - a.rating);
    }
    
    return list;
  },

  generateWhatsAppInquiryUrl: function(product, currentHost) {
    const rawNumber = ROOH_STORE_CONFIG.whatsappNumber.replace(/[^0-9]/g, "");
    
    // Build absolute URL for product image so WhatsApp displays link preview
    let imageUrl = product.images[0].url;
    if (!imageUrl.startsWith("http")) {
      const host = currentHost || (typeof window !== "undefined" && window.location ? window.location.origin : ROOH_STORE_CONFIG.siteUrl);
      const path = (typeof window !== "undefined" && window.location) ? window.location.pathname.substring(0, window.location.pathname.lastIndexOf("/") + 1) : "/";
      imageUrl = `${host}${path}${imageUrl}`;
    }

    const messageLines = [
      `*Inquiry from Rooh by Rohini Online Boutique* ✨`,
      ``,
      `Namaste Rohini & Team! 🙏`,
      `I am interested in purchasing this handcrafted piece:`,
      ``,
      `🛍️ *Product:* ${product.name}`,
      `🏷️ *Code:* ${product.code}`,
      `🧵 *Fabric:* ${product.fabric}`,
      `🎨 *Color:* ${product.color}`,
      `💰 *Price:* ${ROOH_STORE_CONFIG.currency}${product.price.toLocaleString("en-IN")}`,
      `📐 *Pieces:* ${product.pieces}`,
      ``,
      `📸 *Product Image / Link:*`,
      `${imageUrl}`,
      ``,
      `Could you please let me know if this piece is in stock, and how I can proceed with payment and delivery?`,
      `Thank you!`
    ];

    const encodedText = encodeURIComponent(messageLines.join("\n"));
    return `https://wa.me/${rawNumber}?text=${encodedText}`;
  }
};

// Export for module systems or attach to window
if (typeof module !== "undefined" && module.exports) {
  module.exports = { ROOH_STORE, PRODUCTS, ROOH_STORE_CONFIG };
}
