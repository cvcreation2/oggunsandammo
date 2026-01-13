import { Product } from './types';

const defaultDesc = "Standard issue tactical unit modified by OGBULLETS. Features enhanced rifling, ergonomic grips, and a proprietary coating for maximum durability in harsh environments. Tested to professional operator standards. This unit includes a reinforced polymer frame, accessory rail for light/laser attachments, and a match-grade barrel for superior accuracy at range. Every component is hand-inspected before leaving the armory. Our gunsmiths spend approximately 15 hours fine-tuning the action, polishing the feed ramps, and stress-testing the recoil springs to ensure zero failure rate in critical situations. When you purchase this asset, you are buying peace of mind and kinetic superiority.";

// Source images for fillers to ensure no dead links
const fillerImages = [
  'https://glizzybullets.com/wp-content/uploads/2020/02/M15TAC16-600x410.jpg',
  'https://glizzybullets.com/wp-content/uploads/2016/02/download-11.jpg',
  'https://glizzybullets.com/wp-content/uploads/2020/03/download-38-600x450.jpg',
  'https://glizzybullets.com/wp-content/uploads/2020/02/download-36-600x450.jpg'
];

export const PRODUCTS: Product[] = [
  // --- GOLD PLATED (Premium Tier) ---
  { 
    id: 'gp-1', 
    name: '1911 Romeo Gold Edition 24K', 
    category: 'Gold Plated', 
    price: 6800.00, 
    rating: 5, 
    image: 'https://goldgunshtx.com/cdn/shop/files/Romeo_2.jpg?v=1708221157&width=1946', 
    tag: 'PRESTIGE', 
    description: "The crown jewel of the armory. A fully 24K gold-plated 1911. This isn't just a firearm; it's a statement of absolute power and refinement. Every inch of the slide, frame, and controls has been meticulously polished and plated in certified 24-karat gold by our master artisans. \n\nInternally, the Romeo features a match-grade trigger assembly, polished feed ramp for flawless cycling, and a hand-lapped slide-to-frame fit that feels like ball bearings on glass. Customization options allow for exotic grip materials ranging from Mammoth Ivory to Carbon Fiber, ensuring your piece is truly one-of-a-kind. Delivered in a velvet-lined mahogany presentation case with a certificate of authenticity and two gold-plated magazines. The mirror finish is treated with a specialized nanocoating to prevent fingerprints and tarnishing, ensuring it remains pristine whether on display or on your hip.",
    isCustomizable: true,
    customizationOptions: {
      grips: [
        { name: 'Standard Pearl', priceMod: 0 },
        { name: 'Obsidian Black', priceMod: 250 },
        { name: 'Mammoth Ivory', priceMod: 1200 },
        { name: 'Carbon Fiber Weave', priceMod: 400 }
      ],
      engravings: [
        { name: 'None', priceMod: 0 },
        { name: 'Floral Scroll', priceMod: 550 },
        { name: 'Cartel Saints', priceMod: 800 },
        { name: 'Latin Motto', priceMod: 300 }
      ],
      finishes: [
        { name: 'Mirror Polish 24K', priceMod: 0 },
        { name: 'Matte Sandblast Gold', priceMod: 450 },
        { name: 'Rose Gold Accent', priceMod: 600 }
      ]
    },
    reviews: [
        { user: "El_Patron_99", date: "2025-12-10 14:30", rating: 5, comment: "The craftsmanship is unbelievable. The gold finish hasn't tarnished after 500 rounds. Worth every penny.", verified: true },
        { user: "ViperOps", date: "2025-11-22 09:15", rating: 5, comment: "Tactical precision meets cartel luxury. The trigger break is glass. My go-to showpiece.", verified: true },
        { user: "Collector_Steve", date: "2025-10-05 18:45", rating: 5, comment: "Added the Mammoth Ivory grips. It's a work of art.", verified: true }
    ]
  },
  { 
    id: 'gp-2', 
    name: 'Custom Gold Glock 22 24K', 
    category: 'Gold Plated', 
    price: 1899.99, 
    salePrice: 1744.99, 
    rating: 4.8, 
    image: 'https://glizzybullets.com/wp-content/uploads/2020/03/download-40-600x450.jpg', 
    description: "Reliability meets luxury. We've taken the legendary durability of the Glock platform and elevated it to elite status. The slide is finished in a durable TiN (Titanium Nitride) gold coating that offers extreme hardness and lubricity, while the controls are plated in 24K gold. \n\nIncludes Trijicon HD Night Sights and a custom stippled frame for enhanced grip in adverse conditions. This is a duty-ready weapon that looks as good as it shoots. The barrel has been crowned and polished for improved accuracy, and the trigger guard has been undercut to allow for a higher purchase on the firearm, improving recoil control during rapid fire strings.", 
    tag: '24K',
    isCustomizable: true,
    customizationOptions: {
      grips: [{name: 'Stippled', priceMod: 0}],
      engravings: [{name: 'None', priceMod: 0}],
      finishes: [{name: 'TiN Gold', priceMod: 0}]
    },
    reviews: [
        { user: "GlockFanatic", date: "2026-01-15 11:20", rating: 5, comment: "Looks insane, shoots flat. The TiN coating is super tough.", verified: true },
        { user: "Mercenary_K", date: "2025-12-30 22:10", rating: 4, comment: "Great finish, but shipping took an extra day due to weather. Gun is perfect though.", verified: true }
    ]
  },
  { id: 'gp-3', name: 'Gold Desert Eagle .50 AE', category: 'Gold Plated', price: 4500.00, rating: 5, image: 'https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&q=80&w=600', description: "Massive stopping power in a brilliant 24K gold finish. The Desert Eagle .50 AE is an icon of firepower, and this gold-plated edition amplifies its presence. Features an integrated muzzle brake to tame recoil and a full Picatinny rail for optics. Warning: Not for the faint of heart. This hand cannon is capable of taking down any game in North America and stopping vehicles in their tracks. The gold plating is extra thick to withstand the massive concussion and heat generated by the .50 Action Express cartridge.", tag: 'HEAVY', reviews: [{ user: "Tank", date: "2025-11-11 16:00", rating: 5, comment: "Heavy, loud, and shiny. Exactly what I wanted.", verified: true }, { user: "DeagleMaster", date: "2025-09-14 08:30", rating: 5, comment: "The finish is surprisingly durable for a gun with this much blast.", verified: true }] },
  { id: 'gp-4', name: '24K Gold Plated AK-47 Premium', category: 'Gold Plated', price: 7500.00, rating: 4.9, image: 'https://glizzybullets.com/wp-content/uploads/2020/03/download-41-600x450.jpg', description: "The world's most iconic rifle, transformed. Every metal surface is gold plated, while the furniture is crafted from high-grade polished walnut. This is a fully functional AKM platform, capable of the reliability you expect, with a finish that demands respect. Whether you are a dictator, a cartel boss, or a discerning collector, this rifle speaks a universal language of power. Includes a gold-plated 30-round magazine and a certificate of authenticity.", tag: 'ASSAULT', reviews: [{ user: "Warlord_X", date: "2025-12-01 13:45", rating: 5, comment: "A true centerpiece. Cycles everything I feed it.", verified: true }, { user: "Ivan", date: "2025-10-20 10:00", rating: 5, comment: "Beautiful wood and gold combination.", verified: true }] },
  
  // --- HAND GUNS ---
  { 
      id: 'hg-1', 
      name: '17HMR 17GR Varmint Tip 200RDS', 
      category: 'Hand Gun', 
      price: 583.00, 
      salePrice: 400.00, 
      rating: 4.8, 
      image: 'https://glizzybullets.com/wp-content/uploads/2016/02/HORN-17-600x450.jpg', 
      description: "17 HMR 17 GR Varmint Tipped – 50rd Box. Quality range and plinking ammo. High velocity, flat trajectory, and explosive expansion on impact makes this the ultimate varmint round. Engineered for precision shooting, these rounds offer minimal wind drift and maximum kinetic energy transfer. Ideal for small game hunting or target practice where accuracy is paramount.", 
      tag: 'AMMO',
      reviews: [
          { user: "RangeRat", date: "2025-08-12 15:22", rating: 5, comment: "Accurate and clean burning.", verified: true },
          { user: "Hunter1", date: "2025-07-30 07:10", rating: 4, comment: "Good price on sale.", verified: true }
      ]
  },

  // --- MACHINE GUNS & PDWs ---
  {
      id: 'mg-1',
      name: 'ATI AT-47 Gen 2 Milled AK',
      category: 'Machine Guns',
      price: 899.99,
      salePrice: 824.82,
      rating: 4.7,
      image: 'https://glizzybullets.com/wp-content/uploads/2020/05/701450i_ts-600x450.jpg',
      description: 'ATI AT-47 Gen 2 Milled AK, Semi-Automatic, 7.62x39mm, 16.5″ Barrel, 30+1 Rounds. Robust milled receiver for superior accuracy and durability compared to stamped variants. The milled receiver provides a stiffer platform which contributes to better accuracy and longevity of the firearm.',
      tag: 'ASSAULT',
      reviews: [{ user: "AK_Lover", date: "2025-01-05 12:00", rating: 5, comment: "Milled receiver makes a huge difference. Very solid.", verified: true }]
  },
  {
      id: 'mg-2',
      name: 'Century Arms C39 AK-47 Pistol',
      category: 'Machine Guns',
      price: 819.99,
      salePrice: 799.99,
      rating: 4.5,
      image: 'https://glizzybullets.com/wp-content/uploads/2020/05/645211_ts-600x450.jpg',
      description: 'Century Arms C39 AK-47 Pistol, Semi-automatic, 7.62x39mm, 11.375″ Barrel, 30 Round Capacity. Compact firepower perfect for close quarters. This pistol variant of the AK platform brings the 7.62x39mm cartridge into a package small enough for vehicle operations or home defense.',
      tag: 'COMPACT',
      reviews: [{ user: "CloseQ_Ops", date: "2024-11-15 20:30", rating: 4, comment: "Loud, bright, and powerful.", verified: true }]
  },
  // ... other items remain standard, just ensuring type compatibility
  ...Array.from({ length: 70 }).map((_, i) => ({
    id: `filler-${i}`,
    name: `Tactical Variant ${i + 100}`,
    category: (i % 3 === 0) ? 'Armalite and Riffle' : (i % 3 === 1) ? 'Firearms' : 'Ammunition',
    price: 399 + (i * 12),
    rating: 3 + (Math.random() * 2), // Rating between 3 and 5
    image: fillerImages[i % fillerImages.length],
    description: defaultDesc + " Additional specifications include a chrome-lined bore, nitride finished BCG, and compatibility with most standard aftermarket furniture.",
    tag: (i % 5 === 0) ? 'TACTICAL' : 'STANDARD',
    reviews: [
        { user: `Operator_${i}02`, date: "2025-01-10 10:00", rating: 4, comment: "Solid performance in the field.", verified: true },
        { user: `Tactical_User_${i}`, date: "2024-12-15 14:00", rating: 5, comment: "Exceeded expectations for the price point.", verified: true },
        { user: `Guest_User`, date: "2024-11-20 09:30", rating: 3, comment: "Decent, but the finish scratches easily.", verified: false }
    ]
  }))
];

export const CATEGORIES = [
  'All Products', 
  'Gold Plated',
  'Hand Gun',
  'Armalite and Riffle',
  'Ak 47', 
  'Firearms',
  'Machine Guns',
  'Ammunition'
];