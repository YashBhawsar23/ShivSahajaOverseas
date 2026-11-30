import type { CategoryId } from '../content.config';

export interface CategoryGuide {
  heading: string;
  intro: string;
  originSummary: string;
  complianceSummary: string;
  logisticsSummary: string;
  hsChapters: string;
  featuredLinks: { label: string; href: string }[];
  relatedGuide: { label: string; href: string };
}

export const CATEGORY_GUIDES: Record<CategoryId, CategoryGuide> = {
  fruits: {
    heading: 'Indian Fresh Fruit Sourcing, Phytosanitary & Reefer Export Protocol',
    intro:
      'India ranks among the leading horticultural producers globally for bananas, mangoes, pomegranates, and coastal sapota. Shivsahaja Overseas sources export fruit lots directly from registered producer clusters and packhouses in Jalgaon, Solapur, Nashik, Dahanu, Katthiwada, and southern Andhra Pradesh, aligning harvest maturity cleanly with destination transit days.',
    originSummary:
      'Calibrated orchard harvesting spans Solapur & Nashik (Bhagwa pomegranate), Jalgaon & Gujarat (Grand Nain G9 banana), Karnataka & AP (Badam/Banganapalli mango), Dahanu-Gholvad (Kalipatti sapota), and seasonal Katthiwada heritage allocations (Noor Jahan mango).',
    complianceSummary:
      'Export lots maintain full APEDA HortiNet farm traceability, strict pesticide Maximum Residue Limit (MRL) screening, NPPO Phytosanitary Certificate clearance, plus Hot Water Treatment (HWT), Vapor Heat Treatment (VHT), or quarantine irradiation where mandated.',
    logisticsSummary:
      'Rapid forced-air pre-cooling lowers pulp heat (+5°C pomegranates, +12°C sapota, +13.5°C bananas) before vacuum-bag or pulp-tray stowage in 40ft Controlled Atmosphere reefers out of JNPT Nhava Sheva & Mundra Port, alongside air-freight express options.',
    hsChapters: 'HS Chapter 08 (0803.90, 0804.50, 0810.90)',
    featuredLinks: [
      { label: 'Fresh Cavendish Banana (G9)', href: '/products/banana/' },
      { label: 'Fresh Bhagwa Pomegranate', href: '/products/pomegranate/' },
      { label: 'Fresh Badam Mango', href: '/products/badam-mango/' },
    ],
    relatedGuide: {
      label: 'Read India Reefer & Maritime Logistics Guide',
      href: '/guides/india-fob-cif-jnpt-mundra-reefer-export-guide/',
    },
  },
  vegetables: {
    heading: 'Fresh & Dried Export Vegetable Grading, Curing & Cold-Chain Standards',
    intro:
      'International wholesalers, ethnic supermarket chains, and institutional processors rely on Indian origin onions, garlic, ginger, fresh chillies, dry Guntur chillies, and polyhouse tomatoes for concentrated pungency and dry matter solids. Each commodity runs through tailored post-harvest curing or rapid hydro/air pre-cooling matched to ocean or air cargo transit times.',
    originSummary:
      'Origin procurement centers on Nashik & Pune (red/pink onions), Mandsaur & Kota (high-allicin garlic), Guntur & Warangal (Teja S17, S4 Sannam & Byadgi dry chillies), Gujarat/Maharashtra (G4 green chilli & Roma/round tomatoes), and Kerala/Karnataka (washed Cochin ginger).',
    complianceSummary:
      'All export consignments carry mandatory NPPO Phytosanitary Inspection certificates, MRL pesticide screening, soil-free root brushing, and Spices Board aflatoxin clearance for dried whole red chilli shipments destined for Gulf, European, and Southeast Asian ports.',
    logisticsSummary:
      'Ventilated 5kg–25kg red leno mesh bags stow 28–29 MT cured Nashik onions in +1°C–+3°C reefers, while compressed dry chilli bales (18 MT) or loose sacks (14 MT) ship in 40ft HC dry containers and G4 green chillies travel under +7°C cold chain.',
    hsChapters: 'HS Chapter 07 & Chapter 09 (0702, 0703, 0709, 0904.21)',
    featuredLinks: [
      { label: 'Nashik Fresh Red Onion', href: '/products/onion/' },
      { label: 'Guntur Whole Dry Red Chilli', href: '/products/red-chilli/' },
      { label: 'Fresh Indian Garlic', href: '/products/garlic/' },
    ],
    relatedGuide: {
      label: 'Read Destination Compliance for UAE, EU & ASEAN',
      href: '/guides/indian-agro-export-destination-compliance-uae-eu-asean/',
    },
  },
  spices: {
    heading: 'Spices Board Purity, ASTA Color, Curcumin & Cryogenic Milling Standards',
    intro:
      'As the global center for ground and blended culinary spices, Indian origin chilli powder, turmeric powder, coriander powder, and garam masala require unbroken physical cleanliness and strict chemical compliance. Shivsahaja Overseas pairs origin spice mandi procurement with trichromatic Sortex seed cleaning and low-temperature cryogenic pin milling.',
    originSummary:
      'Raw feedstocks come straight from Guntur & Byadgi chilli clusters, Salem, Nizamabad & Sangli turmeric valleys, and Kota/MP Eagle & Scoop coriander belts to lock in authentic ASTA pigment, natural curcuminoid percentages (2.5%–5.0%), and fresh volatile oils.',
    complianceSummary:
      'Third-party lab testing prior to sealing verifies compliance with Spices Board of India and FSSAI norms: zero Sudan I–IV synthetic dyes, lead-chromate-free turmeric, absence of Salmonella in 25g, strict aflatoxin caps, and HPLC curcumin/ASTA color validation.',
    logisticsSummary:
      'Bulk spice powders and chef blends ship at 15–18 MT per 20ft FCL container (and from 5 MT for Garam Masala blends) inside multilayer LDPE-lined Kraft sacks, nitrogen-flushed foil pouches, or buyer-stenciled cartons via Chennai, Mundra & Nhava Sheva.',
    hsChapters: 'HS Chapter 09 (0904.22, 0909.22, 0910.30, 0910.91)',
    featuredLinks: [
      { label: 'Indian Red Chilli Powder', href: '/products/red-chilli-powder/' },
      { label: 'High-Curcumin Turmeric Powder', href: '/products/turmeric-powder/' },
      { label: 'Coriander Powder (Dhaniya)', href: '/products/coriander-powder/' },
    ],
    relatedGuide: {
      label: 'Read Spices ASTA, Curcumin & Aflatoxin Compliance Guide',
      href: '/guides/indian-spices-asta-aflatoxin-compliance/',
    },
  },
  'seeds-pulses': {
    heading: 'Sortex Cleaning, Non-GMO PCR Testing & Agronomic Seed Export Guide',
    intro:
      'Global hummus packers, soy-food manufacturers, guar-gum split processors, livestock feed mills, and seed distributors source Indian pulses and oilseeds for non-GMO integrity and high clean-recovery ratios. Shivsahaja Overseas executes machine pre-cleaning, destoning, gravity separation, and optical color sorting to reach 99.0%–99.5% commercial purity.',
    originSummary:
      'Key procurement zones span Madhya Pradesh & Maharashtra (42/44 to 75/80 count Kabuli Chana & non-GMO soybeans), Rajasthan & Haryana (high-viscosity galactomannan guar seeds), Bihar/Karnataka (yellow maize), and certified seed multiplication belts (sowing wheat seeds).',
    complianceSummary:
      'Mandatory third-party SGS/Intertek testing provides negative Non-GMO PCR certification on soybeans and maize, aflatoxin (< 20 PPB) assurance, ISTA germination checks (85%–90% min) on agricultural sowing seeds, and official NPPO Phytosanitary documentation.',
    logisticsSummary:
      'Packed into 25kg/50kg woven PP or Jute bags, multiwall seed bags, or 1-metric-ton FIBC jumbo bulk totes, stowing 20–24 MT per 20ft FCL container via Mundra and JNPT Nhava Sheva under L/C at sight or T/T bank transfer.',
    hsChapters: 'HS Chapters 07, 10 & 12 (0713.20, 1001.91, 1005.90, 1201.90, 1214.90)',
    featuredLinks: [
      { label: 'Sortex Kabuli Chana (42/44–75/80)', href: '/products/kabuli-chana/' },
      { label: 'Indian Pulses & Lentils', href: '/products/pulses/' },
      { label: '100% Non-GMO Yellow Soybean', href: '/products/soybean/' },
      { label: 'Indian Guar Seeds', href: '/products/guar-seeds/' },
    ],
    relatedGuide: {
      label: 'Read Destination Compliance for UAE, EU & ASEAN Importers',
      href: '/guides/indian-agro-export-destination-compliance-uae-eu-asean/',
    },
  },
  'grains-flour': {
    heading: 'Indian Food Grain Rheology, Roller Milling & Bulk Flour Export Specifications',
    intro:
      'Commercial roller mills, biscuit and flat-bread industrial bakeries, snack extruders, and food distributors rely on Indian wheat grains and refined flours for consistent dough strength, clean starch functionality, and food-grade microbiological purity.',
    originSummary:
      'Milling wheat grains derive from alluvial Madhya Pradesh (Sharbati & Lokwan) and northern wheat belts delivering 78–80 kg/hl test weight, while refined Maida flour and non-GMO de-germinated maize corn flour are roller-milled to custom sieve granulation.',
    complianceSummary:
      'FSSAI central food safety discipline, chemical-bleach-free processing, falling number & wet gluten verification (26%–30%), low ash limits (max 0.50% on Maida), and SGS Certificate of Analysis ensure predictable bakery performance without spoilage.',
    logisticsSummary:
      'Milling grains pack in 50kg HDPE/Jute bags or container liners at 24 MT per 20ft container, while Maida and Corn Flour ship at 20 MT per 20ft FCL inside moisture-resistant poly-lined woven PP bags ready for port discharge.',
    hsChapters: 'HS Chapters 10 & 11 (1001.99, 1101.00, 1102.20)',
    featuredLinks: [
      { label: 'Milling & Sharbati Wheat Grain', href: '/products/wheat-grain/' },
      { label: 'Refined Wheat Flour (Maida)', href: '/products/maida/' },
      { label: 'Non-GMO Maize / Corn Flour', href: '/products/maize-corn-flour/' },
    ],
    relatedGuide: {
      label: 'Read India FOB & CIF Container Logistics Guide',
      href: '/guides/india-fob-cif-jnpt-mundra-reefer-export-guide/',
    },
  },
  cotton: {
    heading: 'Indian Raw Cotton Bales (Shankar-6 & Bengal Deshi) & Combed Sliver Specs',
    intro:
      'International textile spinning mills, knitwear houses, and surgical absorbent cotton converters source Indian cotton across distinct medium-to-long staple and coarse short-staple segments. Shivsahaja Overseas partners directly with audited saw and roller ginning units in Gujarat, Maharashtra, Rajasthan, and Punjab.',
    originSummary:
      'Portfolio spans Shankar-6 & MCU-5 (28–30mm staple, 3.8–4.2 NCL micronaire, 28.5–30.0 GPT strength), coarse short-staple Bengal Deshi (15–18mm, 6.5–8.0 NCL high-micronaire surgical/industrial grade), and luxury combed cotton slivers (30–32mm, 14%–18% noil extraction).',
    complianceSummary:
      'Polypropylene and foreign-fiber screening tables operate prior to hydraulic baling alongside HVI composite lab verification for micronaire, bundle tenacity, uniformity index, trash percentage (2.5%–3.0% max), and safe transit moisture equilibrium (8.0%–8.5%).',
    logisticsSummary:
      'Standard raw cotton bales (~165–170 kg wrapped in cotton cloth or HDPE with steel/PET strapping) stow 160 bales (~26–28 MT) per 40ft High Cube FCL via Mundra, Pipavav, Hazira & Nhava Sheva; combed slivers load ~14 MT per 20ft FCL.',
    hsChapters: 'HS Chapter 52 (5201.00, 5203.00)',
    featuredLinks: [
      { label: 'Indian Cotton (Shankar-6 / MCU-5)', href: '/products/indian-cotton/' },
      { label: 'Bengal Deshi Short-Staple Cotton', href: '/products/bengal-deshi-cotton/' },
      { label: 'Carded & Combed Cotton Sliver', href: '/products/carded-and-combed-cotton/' },
    ],
    relatedGuide: {
      label: 'Read Shankar-6 vs. Bengal Deshi Technical Comparison',
      href: '/guides/shankar-6-vs-bengal-deshi-cotton-export-guide/',
    },
  },
};
