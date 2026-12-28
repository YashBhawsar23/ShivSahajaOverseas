export interface ImageDimensions {
  width: number;
  height: number;
}

const KNOWN_IMAGE_DIMENSIONS: Record<string, ImageDimensions> = {
  '/images/about-produce.webp': { width: 853, height: 1024 },
  '/images/about/indian-spices-harvest.webp': { width: 800, height: 1000 },
  '/images/about/maritime-container-terminal.webp': { width: 1000, height: 1250 },
  '/images/certificates/apeda-rcmc-certificate.webp': { width: 2200, height: 1562 },
  '/images/certificates/dgft-iec-certificate.webp': { width: 1785, height: 2550 },
  '/images/certificates/fssai-central-license.webp': { width: 1786, height: 2526 },
  '/images/certificates/gst-registration-certificate.webp': { width: 1785, height: 2526 },
  '/images/gallery/cavendish-banana-reefer-loading.webp': { width: 1000, height: 750 },
  '/images/gallery/jnpt-container-terminal-drayage.webp': { width: 1000, height: 750 },
  '/images/gallery/kabuli-chana-sorting-bagging.webp': { width: 1000, height: 750 },
  '/images/gallery/sortex-spices-processing.webp': { width: 1000, height: 750 },
  '/images/hero/indian-port-export-logistics-640.webp': { width: 640, height: 426 },
  '/images/hero/indian-port-export-logistics-1024.webp': { width: 1024, height: 682 },
  '/images/hero/indian-port-export-logistics-1600.webp': { width: 1600, height: 1066 },
  '/images/og-banner.jpg': { width: 1200, height: 630 },
  '/images/products/badam-mango.webp': { width: 1000, height: 666 },
  '/images/products/bengal-deshi-cotton.webp': { width: 1024, height: 682 },
  '/images/products/bhagwa-pomegranate.webp': { width: 1000, height: 750 },
  '/images/products/carded-combed-cotton.webp': { width: 1000, height: 750 },
  '/images/products/cavendish-banana.webp': { width: 1000, height: 750 },
  '/images/products/certified-wheat-seeds.webp': { width: 1000, height: 750 },
  '/images/products/coriander-powder.webp': { width: 1000, height: 1000 },
  '/images/products/garam-masala.webp': { width: 1000, height: 1000 },
  '/images/products/garlic.webp': { width: 1000, height: 750 },
  '/images/products/ginger.webp': { width: 1024, height: 681 },
  '/images/products/green-chilli.webp': { width: 576, height: 992 },
  '/images/products/guar-seeds.webp': { width: 800, height: 800 },
  '/images/products/indian-milling-wheat.webp': { width: 1000, height: 750 },
  '/images/products/kabuli-chana.webp': { width: 1376, height: 1032 },
  '/images/products/kalipatti-sapota.webp': { width: 1000, height: 750 },
  '/images/products/maize-corn-flour.webp': { width: 1000, height: 1000 },
  '/images/products/pulses.webp': { width: 500, height: 333 },
  '/images/products/noor-jahan-mango.webp': { width: 1000, height: 750 },
  '/images/products/onion.webp': { width: 1000, height: 706 },
  '/images/products/red-chilli-powder.webp': { width: 1024, height: 1024 },
  '/images/products/red-chilli.webp': { width: 1092, height: 819 },
  '/images/products/refined-maida-flour.webp': { width: 1000, height: 750 },
  '/images/products/shankar-6-indian-cotton.webp': { width: 1000, height: 750 },
  '/images/products/soybean.webp': { width: 1000, height: 1000 },
  '/images/products/tomato.webp': { width: 1024, height: 768 },
  '/images/products/turmeric-powder.webp': { width: 1024, height: 1024 },
  '/images/products/yellow-maize-seeds.webp': { width: 1000, height: 750 },
};

export function getImageDimensions(
  src: string,
  fallback: ImageDimensions = { width: 1000, height: 750 }
): ImageDimensions {
  return KNOWN_IMAGE_DIMENSIONS[src] ?? fallback;
}
