// Pexels CDN — verified 200 OK, stable for mobile. Themed for kids/baby catalog.

const pex = (id: number, w = 400, h = 400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

/** Full-screen campaign overlay — WebP with JPEG fallback derived by stripping fm=webp */
export const pexelsWebpOverlay = (id: number, w = 1080, h = 1920) =>
  `${pex(id, w, h)}&fm=webp`;

export function pexelsJpegFromWebp(webpUrl: string): string {
  return webpUrl.replace(/&fm=webp/, '').replace(/\?fm=webp&/, '?');
}

/** Sandy beach + ocean — summer playhouse full-screen overlay */
export const SUMMER_BEACH_OVERLAY_WEBP = pexelsWebpOverlay(248797);

export const HERO_IMAGES = {
  kidsEssentials: pex(360008, 800, 400),
  babyCareWeek: pex(3875089, 800, 400),
  schoolSupplies: pex(1961789, 800, 400),
} as const;

export const FALLBACK_PRODUCT_IMAGE = pex(3875089);

// One Pexels id per catalog slot — matched loosely to productNames order in payloadBuilder
const PRODUCT_PEXELS_IDS = [
  3997939, // baby cereal / food
  8613086, // baby onesie / clothes
  8068076, // sipper / bottle
  3875089, // diapers / wipes
  787961,  // fruit puree
  1128317, // teddy / toys
  3938022, // baby care / toothbrush
  6616753, // lotion / sunscreen
  1961789, // story books
  1128317, // building blocks
  3875089, // wet wipes
  8617766, // baby shampoo
  3568520, // color pencils / stationery
  6153354, // backpack
  6209519, // lunch box
  8068076, // water bottle
  3568520, // sketch pens
  1961789, // notebooks
  3568520, // geometry box
  3568520, // eraser / sharpener
  264871,  // snack bars
  1005638, // dry fruits
  843452,  // juice
  5727107, // cookies
  2983101, // banana chips / snacks
  1005638, // makhana / nuts
  4475704, // yogurt
  787961,  // cheese
  3997939, // formula milk
  6616753, // rash cream
  6616753, // baby oil
  3938022, // nail clipper / care
  1128317, // bath toys
  8613086, // hooded towel / clothes
  8613086, // socks
  8613086, // hair clips
  3938022, // sanitizer
  264871,  // protein bar
  1005638, // granola
  3568520, // pencil pouch
  1961789, // sticky notes
  3568520, // highlighter
  3568520, // scale
  3568520, // glue stick
  3568520, // craft paper
  3568520, // paint brush
  1128317, // clay / toys
  1961789, // flash cards
  1128317, // puzzle
  1128317, // board game
  1961789, // sticker book
  3661396, // night light / nursery
  3938022, // room freshener
  3938022, // detergent
  3938022, // fabric softener
  3938022, // dish wash
  3875089, // tissue
  3875089, // garbage bags
  3938022, // floor cleaner
  3938022, // mosquito repellent
  3938022, // band aid
  3938022, // thermometer
  264871,  // vitamins gummies
  843452,  // protein shake
  843452,  // electrolyte
  843452,  // coconut water
  843452,  // cold coffee
];

export function productImage(index: number): string {
  return pex(PRODUCT_PEXELS_IDS[index % PRODUCT_PEXELS_IDS.length]);
}

export function collectionImage(index: number, offset = 0): string {
  return pex(PRODUCT_PEXELS_IDS[(index + offset) % PRODUCT_PEXELS_IDS.length]);
}

export { pex as pexelsUrl };
