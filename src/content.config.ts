import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const categories = [
  {
    id: 'fruits',
    name: 'Fresh Fruits',
    description: 'GI-tagged Indian mangoes, Cavendish bananas, fresh pomegranates, and sapota sorted to export grading.',
    seoTitle: 'Fresh Indian Fruits Exporter & Supplier | Shivsahaja',
    seoDescription: 'Export Indian Bhagwa pomegranates, G9 Cavendish bananas, Badam and Noor Jahan mangoes, and Kalipatti sapota in CA reefers. Request FOB/CIF quotes.',
  },
  {
    id: 'vegetables',
    name: 'Fresh Vegetables',
    description: 'Farm-fresh onions, garlic, chillies, tomatoes, and ginger packed in temperature-controlled reefer containers.',
    seoTitle: 'Fresh Vegetables Exporter India | Shivsahaja Overseas',
    seoDescription: 'Source Nashik red onions, fresh garlic, G4 green chillies, dry chillies, ginger, and tomatoes with APEDA phytosanitary compliance and cold-chain dispatch.',
  },
  {
    id: 'spices',
    name: 'Spices',
    description: 'Pure Indian whole and ground spices processed under strict FSSAI and Spices Board hygiene benchmarks.',
    seoTitle: 'Indian Spices Exporter & Bulk Supplier | Shivsahaja',
    seoDescription: 'Bulk supply of Spices Board compliant Indian red chilli powder, high-curcumin turmeric, coriander powder, and garam masala tested for aflatoxin and purity.',
  },
  {
    id: 'seeds-pulses',
    name: 'Seeds & Pulses',
    description: 'High-germination agricultural seeds, protein-rich pulses, guar seeds, and soybeans.',
    seoTitle: 'Indian Seeds & Pulses Exporter | Shivsahaja Overseas',
    seoDescription: 'Wholesale non-GMO Indian Kabuli Chana, guar seeds, yellow maize, soybeans, and certified sowing wheat seeds, Sortex-cleaned to 99.5% purity in 25kg bags.',
  },
  {
    id: 'grains-flour',
    name: 'Grains, Millets & Flour',
    description: 'Premium food grains, milled flours, and staple cereals sourced directly from farm cooperatives.',
    seoTitle: 'Indian Grains & Flour Exporter | Shivsahaja Overseas',
    seoDescription: 'Bulk Indian milling wheat grain, refined Maida all-purpose flour, and non-GMO maize corn flour supplied under FSSAI standards for bakeries and food mills.',
  },
  {
    id: 'cotton',
    name: 'Cotton',
    description: 'Raw cotton bales, carded, combed, and Bengal Deshi varieties for global textile mills.',
    seoTitle: 'Raw Cotton Bales Exporter India | Shivsahaja Overseas',
    seoDescription: 'Export Shankar-6 Indian raw cotton, Bengal Deshi short-staple bales, and carded or combed cotton slivers directly from Indian ginners under FOB/CIF terms.',
  },
] as const;

export type CategoryId = typeof categories[number]['id'];

const productsCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    category: z.enum(['fruits', 'vegetables', 'spices', 'seeds-pulses', 'grains-flour', 'cotton']),
    description: z.string(),
    shortDescription: z.string(),
    image: z.string(),
    gallery: z.array(z.string()).default([]),
    hsCode: z.string().optional(),
    tradeType: z.enum(['import', 'export', 'both']).default('export'),
    origin: z.string().default('India'),
    grade: z.string().optional(),
    specifications: z.record(z.string(), z.string()).default({}),
    packaging: z.string().optional(),
    moq: z.string().optional(),
    featured: z.boolean().default(false),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
  }),
});

const guidesCollection = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    summary: z.string(),
    publishedDate: z.string(),
    readTime: z.string(),
    image: z.string(),
    relatedProducts: z.array(z.string()).default([]),
    keyTakeaways: z.array(z.string()).default([]),
    seo: z.object({
      title: z.string(),
      description: z.string(),
    }),
  }),
});

export const collections = {
  products: productsCollection,
  guides: guidesCollection,
};
