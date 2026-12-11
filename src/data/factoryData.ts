export const WHATSAPP_DESTINATION = "6281200000000";

export const ORDER_CATEGORIES = [
  "Sepatu Pria Formal",
  "Sneakers / Casual",
  "Boots",
  "Safety / Dinas",
  "Custom",
] as const;

export const PRODUCT_CATEGORIES = [
  "Semua",
  "Loafers",
  "Safety Boots",
  "Formal",
  "Flatshoes",
] as const;

export type CatalogCategory = Exclude<
  (typeof PRODUCT_CATEGORIES)[number],
  "Semua"
>;

export type ProductVariant = {
  id: string;
  color: "Cokelat" | "Hitam";
  swatch: string;
  images: readonly string[];
};

export type CatalogProduct = {
  id: string;
  name: string;
  category: CatalogCategory;
  description: string;
  highlights: readonly string[];
  variants: readonly ProductVariant[];
};

export const PRODUCT_CATALOG: CatalogProduct[] = [
  {
    id: "safety-boots",
    name: "Industrial Leather Safety Boots",
    category: "Safety Boots",
    description:
      "Sepatu bot kerja tangguh berbahan kulit full-grain tahan lama dengan pelindung ujung baja (steel toe) dan sol karet tebal anti-slip. Dirancang untuk perlindungan maksimal dan kenyamanan sepanjang hari di medan berat.",
    highlights: ["Steel Toe", "Sol Anti-Slip", "Kulit Full-Grain"],
    variants: [
      {
        id: "brown",
        color: "Cokelat",
        swatch: "#754c34",
        images: ["/images/safetyboots.jpeg"],
      },
      {
        id: "black",
        color: "Hitam",
        swatch: "#171717",
        images: ["/images/safetyboots2.jpeg", "/images/safetyboots3.jpeg"],
      },
    ],
  },
  {
    id: "penny-loafers",
    name: "Classic Leather Penny Loafers",
    category: "Loafers",
    description:
      "Sepatu slip-on kulit mengilap dengan detail jahitan moc-toe klasik dan strap ikonik di bagian punggung kaki. Memberikan tampilan rapi namun tetap santai untuk gaya smart-casual hingga semi-formal.",
    highlights: ["Slip-On Praktis", "Kulit Mengilap", "Smart-Casual"],
    variants: [
      {
        id: "brown",
        color: "Cokelat",
        swatch: "#754c34",
        images: ["/images/loafers.jpeg"],
      },
      {
        id: "black",
        color: "Hitam",
        swatch: "#171717",
        images: ["/images/loafers2.jpeg"],
      },
    ],
  },
  {
    id: "classic-derby",
    name: "Classic Black Derby Shoes",
    category: "Formal",
    description:
      "Sepatu formal kulit halus dengan sistem tali terbuka (open-lacing) yang memberikan ruang gerak lebih nyaman. Pilihan ideal untuk acara resmi, meeting kantor, dan penampilan profesional.",
    highlights: ["Open-Lacing", "Kulit Halus", "Acara Resmi & Kantor"],
    variants: [
      {
        id: "black",
        color: "Hitam",
        swatch: "#171717",
        images: [
          "/images/formal.jpeg",
          "/images/formal2.jpeg",
          "/images/formal3.jpeg",
        ],
      },
    ],
  },
  {
    id: "comfort-flatshoes",
    name: "Everyday Comfort Flatshoes",
    category: "Flatshoes",
    description:
      "Sepatu datar berdesain minimalis dan ringan dengan bantalan insole empuk yang mengikuti kontur kaki. Nyaman digunakan untuk mobilitas harian tanpa membuat kaki cepat lelah.",
    highlights: ["Ringan & Fleksibel", "Insole Empuk", "Daily Wear"],
    variants: [
      {
        id: "brown",
        color: "Cokelat",
        swatch: "#a7683d",
        images: ["/images/flatshoes.jpeg", "/images/flatshoes2.jpeg"],
      },
    ],
  },
];

export const CLIENT_LOGOS = [
  {
    id: "donatello",
    name: "Donatello",
    imagePath: "/images/clients/logo-donatello.png",
    hasImage: false,
    variant: "donatello",
  },
  {
    id: "elizabeth",
    name: "Elizabeth",
    imagePath: "/images/clients/logo-elizabeth.png",
    hasImage: false,
    variant: "elizabeth",
  },
  {
    id: "yongki-komaladi",
    name: "Yongki Komaladi",
    imagePath: "/images/clients/logo-yongki.png",
    hasImage: false,
    variant: "yongki",
  },
  {
    id: "raja-emas",
    name: "Raja Emas",
    imagePath: "/images/clients/logo-rajaemas.png",
    hasImage: false,
    variant: "rajaEmas",
  },
  {
    id: "catenzo",
    name: "Catenzo",
    imagePath: "/images/clients/logo-catenzo.png",
    hasImage: false,
    variant: "catenzo",
  },
  {
    id: "triset",
    name: "Triset",
    imagePath: "/images/clients/logo-triset.png",
    hasImage: false,
    variant: "triset",
  },
  {
    id: "rumah-sakit",
    name: "Institusi Rumah Sakit",
    imagePath: "/images/clients/logo-rumahsakit.png",
    hasImage: false,
    variant: "hospital",
  },
] as const;

export const MANUFACTURING_ADVANTAGES = [
  {
    number: "01",
    title: "Ketelitian hand-lasted",
    description:
      "Pengrajin berpengalaman membentuk sepatu dengan perhatian pada siluet, fitting, dan detail jahitan.",
  },
  {
    number: "02",
    title: "Dukungan mesin press",
    description:
      "Proses press membantu menjaga bentuk dan kerapian konstruksi pada setiap tahap pengerjaan.",
  },
  {
    number: "03",
    title: "Finishing standar industri",
    description:
      "Pemeriksaan detail akhir membantu menghasilkan sepatu yang presisi, kuat, dan siap dipasarkan.",
  },
];

export const PRODUCTION_WORKFLOW = [
  {
    number: "01",
    title: "Kirim desain / referensi sepatu",
    description:
      "Ceritakan konsep, target pemakai, material, dan kebutuhan kuantitas Anda.",
  },
  {
    number: "02",
    title: "Pembuatan sampel (proofing)",
    description:
      "Kami siapkan sampel awal berdasarkan arahan desain dan spesifikasi yang disepakati.",
  },
  {
    number: "03",
    title: "Review & ACC sampel",
    description:
      "Tinjau bentuk, material, ukuran, dan detail sebelum masuk tahap produksi.",
  },
  {
    number: "04",
    title: "Turun PO & produksi massal",
    description:
      "Setelah sampel disetujui dan PO diterima, produksi dijadwalkan sesuai kesepakatan.",
  },
  {
    number: "05",
    title: "Quality control & pengiriman",
    description:
      "Sepatu diperiksa sebelum dikemas dan dikirim ke alamat tujuan.",
  },
];