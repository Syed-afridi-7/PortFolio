export type AccentToken = "cyan" | "magenta" | "crimson" | "cobalt" | "blush";

export const ACCENT_HEX: Record<AccentToken, string> = {
  cyan: "#22D3EE",
  magenta: "#E84393",
  crimson: "#9E1B32",
  cobalt: "#1D4ED8",
  blush: "#F4A7B9",
};

export interface SocialLink {
  readonly label: string;
  readonly handle: string;
  readonly url: string;
  readonly kind: "instagram" | "linkedin" | "behance" | "email";
}

export interface ProfileData {
  readonly monogram: string;
  readonly heroTitle: string;
  readonly personaSubtitle: string;
  readonly bio: string;
  readonly education: {
    readonly degree: string;
    readonly institution: string;
    readonly graduationYear: string;
    readonly location: string;
  };
  readonly resumeUrl: string;
  readonly email: string;
  readonly socials: readonly SocialLink[];
}

export const PROFILE: ProfileData = {
  monogram: "INI",
  heroTitle: "ENGINEERED COUTURE",
  personaSubtitle: "INI // FASHION TECHNOLOGIST",
  bio: "B.Tech Fashion Technology graduate bridging 3D garment engineering, parametric apparel CAD, textile performance science, and tactile handcrafted craft.",
  education: {
    degree: "B.Tech in Fashion Technology",
    institution: "[Your Institute / University Name]",
    graduationYear: "[Class of 2026]",
    location: "[City, India]",
  },
  resumeUrl: "/resume-placeholder.pdf",
  email: "ini.fashiontech@example.com",
  socials: [
    {
      label: "Inis Craft Store",
      handle: "@inis_craft_store",
      url: "https://www.instagram.com/inis_craft_store",
      kind: "instagram",
    },
    {
      label: "LinkedIn",
      handle: "linkedin.com/in/ini-fashiontech",
      url: "https://www.linkedin.com/in/ini-fashiontech",
      kind: "linkedin",
    },
    {
      label: "Behance",
      handle: "behance.net/ini-fashiontech",
      url: "https://www.behance.net/ini-fashiontech",
      kind: "behance",
    },
  ],
};

export interface ChapterAct {
  readonly id: "couture" | "motion" | "cad-lab" | "craft" | "contact";
  readonly indexLabel: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly subtitle: string;
  readonly scrollStart: number;
  readonly scrollEnd: number;
  readonly frameStartDesktop: number;
  readonly frameEndDesktop: number;
  readonly accentToken: AccentToken;
  readonly accentHex: string;
}

export const CHAPTERS: readonly ChapterAct[] = [
  {
    id: "couture",
    indexLabel: "01 COUTURE",
    shortLabel: "01",
    title: "Sculptural Floating Gown",
    subtitle: "Avant-garde silhouette equilibrium in zero-gravity studio lighting.",
    scrollStart: 0.0,
    scrollEnd: 0.22,
    frameStartDesktop: 0,
    frameEndDesktop: 65,
    accentToken: "crimson",
    accentHex: ACCENT_HEX.crimson,
  },
  {
    id: "motion",
    indexLabel: "02 MOTION",
    shortLabel: "02",
    title: "Sweeping Satin Kinetics",
    subtitle: "360-degree fabric drape dynamics, bias tension & specular fold study.",
    scrollStart: 0.22,
    scrollEnd: 0.48,
    frameStartDesktop: 65,
    frameEndDesktop: 194,
    accentToken: "magenta",
    accentHex: ACCENT_HEX.magenta,
  },
  {
    id: "cad-lab",
    indexLabel: "03 CAD LAB",
    shortLabel: "03",
    title: "3D Parametric Wireframe",
    subtitle: "Digital twin pattern topology, seam engineering & tolerance specs.",
    scrollStart: 0.48,
    scrollEnd: 0.74,
    frameStartDesktop: 194,
    frameEndDesktop: 264,
    accentToken: "cyan",
    accentHex: ACCENT_HEX.cyan,
  },
  {
    id: "craft",
    indexLabel: "04 CRAFT",
    shortLabel: "04",
    title: "Tactile Bloom & Chenille",
    subtitle: "Inis Craft Store — plush textiles, forever florals & heirloom keepsakes.",
    scrollStart: 0.74,
    scrollEnd: 0.92,
    frameStartDesktop: 264,
    frameEndDesktop: 297,
    accentToken: "blush",
    accentHex: ACCENT_HEX.blush,
  },
  {
    id: "contact",
    indexLabel: "05 CONTACT",
    shortLabel: "05",
    title: "Commission & Studio",
    subtitle: "Open for Fashion Tech roles, 3D sampling & bespoke craft orders.",
    scrollStart: 0.92,
    scrollEnd: 1.0,
    frameStartDesktop: 297,
    frameEndDesktop: 299,
    accentToken: "cobalt",
    accentHex: ACCENT_HEX.cobalt,
  },
];

export interface GallerySlot {
  readonly id: string;
  readonly label: string;
  readonly caption: string;
  readonly aspectRatio: "3/4" | "4/5" | "16/10";
  readonly placeholderGradient: string;
  readonly src?: string;
}

export interface LookbookProject {
  readonly id: string;
  readonly slug: string;
  readonly index: string;
  readonly title: string;
  readonly subtitle: string;
  readonly year: string;
  readonly category: string;
  readonly conceptNote: string;
  readonly fabricComposition: string;
  readonly silhouette: string;
  readonly softwareTools: readonly string[];
  readonly accentToken: AccentToken;
  readonly accentHex: string;
  readonly gallerySlots: readonly GallerySlot[];
}

export const LOOKBOOK_PROJECTS: readonly LookbookProject[] = [
  {
    id: "obsidian-kinetics",
    slug: "obsidian-kinetics",
    index: "LOOK 01",
    title: "Obsidian Kinetics",
    subtitle: "Avant-Garde Draping",
    year: "2026",
    category: "3D Couture & Bias Engineering",
    conceptNote:
      "An architectural evening gown engineered around a cantilevered asymmetrical bodice and spiraled bias panels. Simulated under high-velocity wind parameters in CLO 3D to calibrate silk-satin fold frequency before physical toile cutting.",
    fabricComposition: "68% Mulberry Silk Satin / 24% Viscose Organza / 8% Horsehair Braid",
    silhouette: "Cantilevered Corset Bodice + Asymmetric Spiral Train",
    softwareTools: ["CLO 3D", "Optitex", "Adobe Illustrator", "Substance 3D"],
    accentToken: "crimson",
    accentHex: ACCENT_HEX.crimson,
    gallerySlots: [
      {
        id: "obsidian-01",
        label: "3D Tension Map Render",
        caption: "CLO 3D strain & pressure heat-map across bias-cut waist gussets.",
        aspectRatio: "3/4",
        placeholderGradient:
          "linear-gradient(145deg, rgba(158,27,50,0.45) 0%, rgba(5,5,7,0.92) 72%)",
      },
      {
        id: "obsidian-02",
        label: "Physical Muslin & Silk Toile",
        caption: "Hand-basted boning channels and structural horsehair hem test.",
        aspectRatio: "4/5",
        placeholderGradient:
          "linear-gradient(155deg, rgba(245,240,235,0.16) 0%, rgba(158,27,50,0.28) 45%, rgba(5,5,7,0.95) 100%)",
      },
    ],
  },
  {
    id: "chromatic-weave",
    slug: "chromatic-weave",
    index: "LOOK 02",
    title: "Chromatic Weave",
    subtitle: "Smart Embroidery",
    year: "2025",
    category: "E-Textile & Conductive Thread",
    conceptNote:
      "Integrates silver-plated polyamide conductive threads into tonal jacquard embroidery paths, enabling subtle capacitive touch zones along the cuff and collar without stiffening hand-feel or breaking couture drape.",
    fabricComposition: "75% Mercerized Cotton Jacquard / 18% Silk / 7% Silver-Plated Polyamide",
    silhouette: "Structured Tailored Coat-Dress with Articulated Raglan Sleeve",
    softwareTools: ["Gerber AccuMark", "CLO 3D", "Wilcom Embroidery", "Illustrator"],
    accentToken: "magenta",
    accentHex: ACCENT_HEX.magenta,
    gallerySlots: [
      {
        id: "chromatic-01",
        label: "Conductive Trace Matrix",
        caption: "Insulated lockstitch routing under satin-stitch couching overlay.",
        aspectRatio: "3/4",
        placeholderGradient:
          "linear-gradient(145deg, rgba(232,67,147,0.42) 0%, rgba(29,78,216,0.25) 55%, rgba(5,5,7,0.94) 100%)",
      },
      {
        id: "chromatic-02",
        label: "Macro Stitch Density Study",
        caption: "12 SPI lockstitch anchor test under 15-cycle cold wash durability.",
        aspectRatio: "4/5",
        placeholderGradient:
          "linear-gradient(160deg, rgba(34,211,238,0.24) 0%, rgba(232,67,147,0.34) 48%, rgba(5,5,7,0.95) 100%)",
      },
    ],
  },
  {
    id: "fluid-silhouette",
    slug: "fluid-silhouette",
    index: "LOOK 03",
    title: "Fluid Silhouette",
    subtitle: "Zero-Waste Patterning",
    year: "2025",
    category: "Sustainable Parametric CAD",
    conceptNote:
      "A 99.2% marker-efficiency modular ensemble cut from a single 148 cm fabric width using interlocking geometric tessellation. Off-cut triangles convert directly into collar stand facings and pleated pocket gussets.",
    fabricComposition: "100% Tencel Lyocell Twill (215 GSM, OEKO-TEX Certified)",
    silhouette: "Draped Origami Tunic & Wide-Leg Modular Trouser",
    softwareTools: ["Gerber AccuMark", "CLO 3D", "Optitex Marker", "Illustrator"],
    accentToken: "cyan",
    accentHex: ACCENT_HEX.cyan,
    gallerySlots: [
      {
        id: "fluid-01",
        label: "Zero-Waste Marker Nest",
        caption: "148 cm × 240 cm interlocking marker yielding <0.8% trim loss.",
        aspectRatio: "16/10",
        placeholderGradient:
          "linear-gradient(135deg, rgba(34,211,238,0.38) 0%, rgba(5,5,7,0.94) 75%)",
      },
      {
        id: "fluid-02",
        label: "3D Avatar Fit Iteration",
        caption: "Multi-size S/M/L parametric grade check on dynamic walk pose.",
        aspectRatio: "3/4",
        placeholderGradient:
          "linear-gradient(155deg, rgba(29,78,216,0.36) 0%, rgba(34,211,238,0.22) 50%, rgba(5,5,7,0.95) 100%)",
      },
    ],
  },
];

export interface CadPillar {
  readonly id: string;
  readonly code: string;
  readonly title: string;
  readonly summary: string;
  readonly tools: readonly string[];
  readonly metrics: string;
}

export interface PomRow {
  readonly code: string;
  readonly pointOfMeasure: string;
  readonly s: string;
  readonly m: string;
  readonly l: string;
  readonly tolerance: string;
}

export interface ConstructionCallout {
  readonly id: string;
  readonly zone: string;
  readonly isoCode: string;
  readonly seamType: string;
  readonly spi: string;
  readonly seamAllowance: string;
  readonly note: string;
}

export interface CadLabData {
  readonly pillars: readonly CadPillar[];
  readonly techPack: {
    readonly styleCode: string;
    readonly garmentName: string;
    readonly season: string;
    readonly fabrication: string;
    readonly unit: "cm";
    readonly measurements: readonly PomRow[];
    readonly constructionCallouts: readonly ConstructionCallout[];
  };
}

export const CAD_LAB: CadLabData = {
  pillars: [
    {
      id: "apparel-cad",
      code: "PILLAR // 01",
      title: "3D Apparel CAD & Prototyping",
      summary:
        "True-to-fabric virtual draping, fit strain analysis, parametric block drafting, and production-ready flat tech packs that cut physical sampling rounds.",
      tools: ["CLO 3D", "Optitex", "Gerber AccuMark", "Adobe Illustrator Tech Packs"],
      metrics: "60% fewer physical sampling iterations",
    },
    {
      id: "textile-science",
      code: "PILLAR // 02",
      title: "Textile Science & Engineering",
      summary:
        "Quantitative fabric characterization across GSM, Martindale abrasion, cantilever drape coefficient, eco-dye fastness, and conductive e-textile integration.",
      tools: [
        "Fiber Analysis",
        "GSM / Drape Testing",
        "Sustainable Dyeing",
        "Smart Textiles",
      ],
      metrics: "ASTM & ISO lab validation workflows",
    },
    {
      id: "garment-production",
      code: "PILLAR // 03",
      title: "Garment Production",
      summary:
        "Industrial grading across size matrices, ISO 4915 stitch class specification, seam allowance optimization, and inline AQL 2.5 quality assurance.",
      tools: [
        "Industrial Pattern Grading",
        "Seam Engineering",
        "Quality Control (AQL 2.5)",
      ],
      metrics: "Production-ready marker & POM tolerances",
    },
  ],
  techPack: {
    styleCode: "INI-TP-2026-03",
    garmentName: "Sculptural Bias Gown — Digital Twin Spec",
    season: "AW26 // Studio Prototype",
    fabrication: "Silk Satin 190 GSM + Organza Interlining",
    unit: "cm",
    measurements: [
      {
        code: "POM-A",
        pointOfMeasure: "Center Front Neck to Hem",
        s: "136.0",
        m: "138.0",
        l: "140.0",
        tolerance: "±0.8",
      },
      {
        code: "POM-B",
        pointOfMeasure: "1/2 Chest (2.5 cm below armhole)",
        s: "42.0",
        m: "44.5",
        l: "47.5",
        tolerance: "±0.5",
      },
      {
        code: "POM-C",
        pointOfMeasure: "1/2 Natural Waist (Corset Seam)",
        s: "32.5",
        m: "35.0",
        l: "38.0",
        tolerance: "±0.4",
      },
      {
        code: "POM-D",
        pointOfMeasure: "Across Shoulder Point to Point",
        s: "36.5",
        m: "38.0",
        l: "39.5",
        tolerance: "±0.4",
      },
      {
        code: "POM-E",
        pointOfMeasure: "Armhole Curved Depth",
        s: "20.5",
        m: "21.5",
        l: "22.5",
        tolerance: "±0.3",
      },
      {
        code: "POM-F",
        pointOfMeasure: "Bottom Hem Sweep (Full Bias)",
        s: "218.0",
        m: "224.0",
        l: "230.0",
        tolerance: "±1.5",
      },
    ],
    constructionCallouts: [
      {
        id: "callout-bodice",
        zone: "Bodice Princess Seam",
        isoCode: "ISO 301",
        seamType: "Single-Needle Lockstitch + Boning Casing",
        spi: "14 SPI",
        seamAllowance: "1.2 cm",
        note: "Pressed open; 6 mm spiral steel boning channel stitched cleanly to organza flatlining.",
      },
      {
        id: "callout-bias",
        zone: "Spiral Skirt Join",
        isoCode: "ISO 504 + 301",
        seamType: "French Seam (Silk Bias Edge)",
        spi: "16 SPI",
        seamAllowance: "0.6 cm + 0.8 cm",
        note: "Stay-taped at 45° bias curve to eliminate rippling under tension.",
      },
      {
        id: "callout-hem",
        zone: "Cantilevered Train Hem",
        isoCode: "ISO 301",
        seamType: "Rolled Baby Hem w/ Crinoline",
        spi: "14 SPI",
        seamAllowance: "0.8 cm",
        note: "2.5 cm translucent horsehair braid enclosed for sculptural floating lift.",
      },
      {
        id: "callout-closure",
        zone: "Center Back Closure",
        isoCode: "ISO 301",
        seamType: "Concealed Invisible Zipper + Bar Tack",
        spi: "12 SPI",
        seamAllowance: "1.5 cm",
        note: "Fusible tricot stay strip applied along CB seam line prior to zipper insertion.",
      },
    ],
  },
};

export interface CraftCollection {
  readonly id: string;
  readonly name: string;
  readonly badge: string;
  readonly description: string;
  readonly variants: readonly string[];
  readonly accentToken: AccentToken;
  readonly accentHex: string;
}

export interface PalettePreset {
  readonly id: string;
  readonly name: string;
  readonly hex: string;
}

export interface InisCraftData {
  readonly brandName: string;
  readonly tagline: string;
  readonly orderNotice: string;
  readonly instagramUrl: string;
  readonly handle: string;
  readonly collections: readonly CraftCollection[];
  readonly colorPalettePresets: readonly PalettePreset[];
}

export const INIS_CRAFT: InisCraftData = {
  brandName: "Inis Craft Store",
  tagline: "Small things... Big Happiness ♡",
  orderNotice: "DM for orders • Online payments only • No COD",
  instagramUrl: "https://www.instagram.com/inis_craft_store",
  handle: "@inis_craft_store",
  collections: [
    {
      id: "plush-heart-cases",
      name: "Plush Heart Phone Cases",
      badge: "Signature Plush",
      description:
        "Hand-tufted plush velvet and whipped-cream border phone cases crowned with sculpted 3D heart motifs.",
      variants: ["Cocoa & Cream"],
      accentToken: "blush",
      accentHex: ACCENT_HEX.blush,
    },
    {
      id: "forever-bouquets",
      name: "Handmade Forever Bouquets",
      badge: "Zero-Wilt Florals",
      description:
        "Individually wired chenille-stem blooms wrapped in Korean matte tissue and satin ribbon that stay fresh forever.",
      variants: ["Tulip", "Sunflower", "Cobalt Lily", "Blush Heart"],
      accentToken: "cobalt",
      accentHex: ACCENT_HEX.cobalt,
    },
    {
      id: "chenille-keychains",
      name: "Custom Chenille Keychains",
      badge: "Bag Charms",
      description:
        "Pocket-sized tactile keepsakes sculpted from soft pipe-cleaner chenille with brass clasp hardware.",
      variants: ["Cute Panda", "Sunflower", "Evil Eye", "Bow & Strawberry"],
      accentToken: "magenta",
      accentHex: ACCENT_HEX.magenta,
    },
  ],
  colorPalettePresets: [
    { id: "cocoa-cream", name: "Cocoa & Cream", hex: "#6F4E37" },
    { id: "plush-blush", name: "Plush Blush", hex: "#F4A7B9" },
    { id: "velvet-crimson", name: "Velvet Crimson", hex: "#9E1B32" },
    { id: "cobalt-blue", name: "Cobalt Blue", hex: "#1D4ED8" },
    { id: "sunflower-gold", name: "Sunflower Gold", hex: "#F59E0B" },
    { id: "ivory-pearl", name: "Ivory Pearl", hex: "#F5F0EB" },
  ],
};
