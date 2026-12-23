export type Shop = {
  id: string;
  labelEn: string;
  labelUr: string;
  line1: string;
  line2: string;
  city: string;
  full: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsappDigits: string;
  /** Opens Google Maps in a new tab (free link — no embed/API key). */
  mapLink: string;
};

export const shops: Shop[] = [
  {
    id: "lyari",
    labelEn: "Shop 1 — Old City Areas",
    labelUr: "دکان ۱ — اولڈ سٹی ایریاز",
    line1: "Shop no 6, Al-Hayat Market",
    line2: "Suleman Azad Rd, Agra Taj Colony New Karli",
    city: "Karachi 75660, Pakistan",
    full: "Shop no 6, Al-Hayat Market, Suleman Azad Rd, Agra Taj Colony New Karli, Karachi 75660, Pakistan",
    phoneDisplay: "0321 2360150",
    phoneTel: "+923212360150",
    whatsappDigits: "923212360150",
    mapLink: "https://share.google/Y1TJwUyhf2ABess30",
  },
  {
    id: "pechs",
    labelEn: "Shop 2 — PECHS",
    labelUr: "دکان ۲ — پی ای سی ایچ ایس",
    line1: "Mezzanine floor, Plot no 903-904-C",
    line2: "Near FH Autos, Block-2 PECHS",
    city: "Karachi, Pakistan",
    full: "Mezzanine floor on plot of land bearing no 903-904-C, Near FH AUTOS Block-2 PECHS, Karachi",
    phoneDisplay: "0348 0276736",
    phoneTel: "+923480276736",
    whatsappDigits: "923480276736",
    mapLink:
      "https://www.google.com/maps/search/?api=1&query=903-904-C+Block-2+PECHS+Karachi+Near+FH+Autos",
  },
];

export function getShop(id: string): Shop {
  return shops.find((s) => s.id === id) ?? shops[0];
}

export const business = {
  name: "Asif Ladies Tailors",
  shortName: "Asif",
  /** Default / primary contact (Shop 1) for header float */
  phoneDisplay: shops[0].phoneDisplay,
  phoneTel: shops[0].phoneTel,
  whatsappDigits: shops[0].whatsappDigits,
  address: shops[0],
  hours: {
    weekdays: "9:00 AM – 8:00 PM",
    sunday: "10:00 AM – 3:00 PM",
  },
  facebook: "https://www.facebook.com/asifladiestailor/",
  mapLink: shops[0].mapLink,
  coverage: "Old City Areas, PECHS & nearby Karachi areas",
  logo: "/images/logo.jpg",
  banner: "/images/banner.jpg",
  taglineEn: "Stitching Your Style",
  taglineUr: "آپ کا اسٹائل، ہماری سلائی",
  /** Family ladies-tailoring heritage */
  yearsInBusiness: 40,
} as const;

export const galleryCategories = ["all", "wedding", "party", "regular"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

/** Customer gallery — wedding / party / everyday finishes. */
export const galleryItems = [
  {
    src: "/images/gallery/wedding-red-lehenga.webp",
    category: "wedding",
    labelEn: "Red bridal lehenga",
    labelUr: "سرخ بریڈل لہنگا",
  },
  {
    src: "/images/gallery/wedding-ivory-anarkali.webp",
    category: "wedding",
    labelEn: "Ivory embroidered anarkali",
    labelUr: "آئیوری کڑھائی والی انارکلی",
  },
  {
    src: "/images/gallery/wedding-maroon-velvet.webp",
    category: "wedding",
    labelEn: "Maroon velvet formal",
    labelUr: "مہرون ویلوٹ فارمل",
  },
  {
    src: "/images/gallery/wedding-blush-gharara.webp",
    category: "wedding",
    labelEn: "Blush gharara set",
    labelUr: "ہلکا گلابی گھرارہ",
  },
  {
    src: "/images/gallery/party-emerald-gharara.jpeg",
    category: "party",
    labelEn: "Emerald gharara suit",
    labelUr: "ایمرلڈ گھرارہ سوٹ",
  },
  {
    src: "/images/gallery/party-navy-gown.jpeg",
    category: "party",
    labelEn: "Navy embroidered gown",
    labelUr: "نیوی کڑھائی والا گاؤن",
  },
  {
    src: "/images/gallery/party-lilac-suit.jpeg",
    category: "party",
    labelEn: "Lilac party suit",
    labelUr: "لیلک پارٹی سوٹ",
  },
  {
    src: "/images/gallery/party-champagne-anarkali.jpeg",
    category: "party",
    labelEn: "Champagne anarkali",
    labelUr: "شیمپین انارکلی",
  },
  {
    src: "/images/gallery/regular-mint-embroidered.jpeg",
    category: "regular",
    labelEn: "Mint embroidered suit",
    labelUr: "منٹ کڑھائی والا سوٹ",
  },
  {
    src: "/images/gallery/regular-mustard-chikankari.jpeg",
    category: "regular",
    labelEn: "Mustard chikankari suit",
    labelUr: "سرسوں چکن کاری سوٹ",
  },
  {
    src: "/images/gallery/regular-sky-blue-kurta.jpeg",
    category: "regular",
    labelEn: "Sky blue everyday kurta",
    labelUr: "آسمانی نیلا روزمرہ کرتہ",
  },
  {
    src: "/images/gallery/regular-black-yellow-dress.jpeg",
    category: "regular",
    labelEn: "Black dress with yellow trim",
    labelUr: "کالا لباس پیلی پٹی کے ساتھ",
  },
  {
    src: "/images/gallery/regular-coral-embroidery.jpeg",
    category: "regular",
    labelEn: "Coral embroidered neckline",
    labelUr: "کورل کڑھائی والا گلا",
  },
  {
    src: "/images/gallery/regular-magenta-lattice.jpeg",
    category: "regular",
    labelEn: "Magenta lattice neckline",
    labelUr: "میجنٹا لیٹس نیک لائن",
  },
  {
    src: "/images/gallery/regular-peach-sequin.webp",
    category: "regular",
    labelEn: "Peach sequin placket",
    labelUr: "آڑو سیکوئن پٹی",
  },
  {
    src: "/images/gallery/regular-red-piping.webp",
    category: "regular",
    labelEn: "Red neckline with white piping",
    labelUr: "سرخ گلا سفید پائپنگ کے ساتھ",
  },
] as const;

/** Images for the customer “wardrobe” services strip. */
export const serviceWardrobeImages = [
  "/images/gallery/regular-mint-embroidered.jpeg",
  "/images/gallery/wedding-red-lehenga.webp",
  "/images/gallery/regular-coral-embroidery.jpeg",
  "/images/gallery/regular-black-yellow-dress.jpeg",
] as const;

export const serviceTypes = [
  "stitching",
  "alteration",
  "fitting",
  "other",
] as const;

export const fulfillmentTypes = [
  "shop",
  "pickup",
  "delivery",
  "both",
] as const;

export type ServiceType = (typeof serviceTypes)[number];
export type FulfillmentType = (typeof fulfillmentTypes)[number];
export type ShopId = (typeof shops)[number]["id"];

/** Stable booking payload — same shape for future API (1B). */
export type BookingPayload = {
  name: string;
  phone: string;
  shopId: ShopId;
  serviceType: ServiceType;
  fulfillment: FulfillmentType;
  address: string;
  preferredDate: string;
  preferredTime: string;
  fabricNotes: string;
  message: string;
};
