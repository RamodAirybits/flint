import productImg from "@/assets/product-placeholder.jpg";
import categoryImg from "@/assets/category-industrial.jpg";
import hoistsImg from "@/assets/cat-accessories.jpg";
import airCompressorImg from "@/assets/cat-compressor.jpg";
import pressureWasherImg from "@/assets/cat-pressure-washer.jpg";
import weldingPlantImg from "@/assets/welding plant.png";
import vacuumCleanersImg from "@/assets/cleaning machine.png";
import waterMotorImg from "@/assets/cat-water-motor.jpg";
import generatorImg from "@/assets/genarator.png";
import grassCutterImg from "@/assets/cat-grass-cutter.jpg";
import handToolsImg from "@/assets/cat-hand-tools.jpg";

export type SubCategory = { name: string; slug: string; modelCount: number };
export type Category = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  featured?: boolean;
  subcategories: SubCategory[];
};

export const PRODUCT_CATEGORIES: Category[] = [
  {
    slug: "air-compressors",
    name: "Air Compressors",
    tagline: "Compressed air solutions",
    description:
      "Industrial compressed air solutions for workshops, manufacturing, and heavy-duty operations.",
    image: airCompressorImg,
    featured: true,
    subcategories: [
      { name: "Reciprocating Compressors", slug: "reciprocating", modelCount: 14 },
      { name: "Screw Compressors", slug: "screw", modelCount: 22 },
      { name: "Oil-Free Compressors", slug: "oil-free", modelCount: 9 },
      { name: "Portable Compressors", slug: "portable", modelCount: 11 },
      { name: "High Pressure Compressors", slug: "high-pressure", modelCount: 6 },
    ],
  },
  {
    slug: "pressure-washers",
    name: "Pressure Washers",
    tagline: "High-pressure cleaning",
    description:
      "Domestic, industrial, hot and cold water pressure washers engineered for relentless cleaning.",
    image: pressureWasherImg,
    subcategories: [
      { name: "Domestic", slug: "domestic", modelCount: 8 },
      { name: "Industrial", slug: "industrial", modelCount: 12 },
      { name: "Hot Water", slug: "hot-water", modelCount: 6 },
      { name: "Cold Water", slug: "cold-water", modelCount: 9 },
    ],
  },
  {
    slug: "vacuum-cleaners",
    name: "Vacuum Cleaners",
    tagline: "Industrial vacuum systems",
    description:
      "Wet & dry, industrial, and commercial vacuum systems for the toughest environments.",
    image: vacuumCleanersImg,
    subcategories: [
      { name: "Wet & Dry", slug: "wet-dry", modelCount: 10 },
      { name: "Industrial", slug: "industrial", modelCount: 8 },
      { name: "Commercial", slug: "commercial", modelCount: 6 },
    ],
  },
  {
    slug: "hoists",
    name: "Hoists",
    tagline: "Lifting solutions",
    description:
      "Electric, chain, and wire rope hoists for precision lifting and heavy material handling.",
    image: hoistsImg,
    subcategories: [
      { name: "Electric Hoists", slug: "electric", modelCount: 7 },
      { name: "Chain Hoists", slug: "chain", modelCount: 9 },
      { name: "Wire Rope Hoists", slug: "wire-rope", modelCount: 5 },
    ],
  },
  {
    slug: "welding-plants",
    name: "Welding Plants",
    tagline: "Welding equipment",
    description: "MMA, MIG, and TIG welding plants built for industrial-grade fabrication.",
    image: weldingPlantImg,
    subcategories: [
      { name: "MMA Welders", slug: "mma", modelCount: 8 },
      { name: "MIG Welders", slug: "mig", modelCount: 6 },
      { name: "TIG Welders", slug: "tig", modelCount: 5 },
    ],
  },
  {
    slug: "chain-saws",
    name: "Chain Saws",
    tagline: "Cutting power",
    description: "Electric and petrol chain saws engineered for professional cutting performance.",
    image: categoryImg,
    subcategories: [
      { name: "Electric Chain Saws", slug: "electric", modelCount: 5 },
      { name: "Petrol Chain Saws", slug: "petrol", modelCount: 7 },
    ],
  },
  {
    slug: "material-handling",
    name: "Material Handling",
    tagline: "Move heavy loads",
    description: "Pallet trucks and stackers for warehouse efficiency and operator safety.",
    image: categoryImg,
    subcategories: [
      { name: "Pallet Trucks", slug: "pallet-trucks", modelCount: 6 },
      { name: "Stackers", slug: "stackers", modelCount: 4 },
    ],
  },
  {
    slug: "water-motors-deep-well",
    name: "Water Motors & Deep Well",
    tagline: "Water pumping solutions",
    description:
      "Submersible pumps, surface water motors, and deep well pumps engineered for reliable water supply in domestic, agricultural, and industrial applications.",
    image: waterMotorImg,
    subcategories: [
      { name: "Submersible Pumps", slug: "submersible", modelCount: 12 },
      { name: "Surface Water Motors", slug: "surface", modelCount: 8 },
      { name: "Deep Well Pumps", slug: "deep-well", modelCount: 7 },
      { name: "Solar Pumps", slug: "solar", modelCount: 5 },
    ],
  },
  {
    slug: "generators",
    name: "Generators",
    tagline: "Reliable power generation",
    description:
      "Petrol, diesel, and inverter generators for standby, prime, and portable power in domestic and industrial applications.",
    image: generatorImg,
    subcategories: [
      { name: "Petrol Generators", slug: "petrol", modelCount: 10 },
      { name: "Diesel Generators", slug: "diesel", modelCount: 8 },
      { name: "Inverter Generators", slug: "inverter", modelCount: 6 },
      { name: "Silent Generators", slug: "silent", modelCount: 5 },
    ],
  },
  {
    slug: "grass-cutters",
    name: "Grass Cutters",
    tagline: "Lawn & brush care",
    description:
      "Petrol and electric grass cutters, brush cutters, and lawn mowers for professional landscaping and agricultural land clearing.",
    image: grassCutterImg,
    subcategories: [
      { name: "Petrol Grass Cutters", slug: "petrol", modelCount: 8 },
      { name: "Electric Grass Cutters", slug: "electric", modelCount: 5 },
      { name: "Brush Cutters", slug: "brush", modelCount: 6 },
      { name: "Lawn Mowers", slug: "lawn-mower", modelCount: 4 },
    ],
  },
  {
    slug: "hand-tools",
    name: "Hand Tools",
    tagline: "Professional grade tools",
    description:
      "A comprehensive range of professional hand tools, power tools, and drilling equipment engineered for precision and durability in every trade.",
    image: handToolsImg,
    subcategories: [
      { name: "Drilling & Tooling Bits", slug: "drilling-bits", modelCount: 20 },
      { name: "Power Tools", slug: "power-tools", modelCount: 15 },
      { name: "Hand Tool Sets", slug: "hand-tool-sets", modelCount: 12 },
      { name: "Fasteners & Hardware", slug: "fasteners", modelCount: 18 },
    ],
  },
];

export type Product = {
  slug: string;
  category: string;
  model: string;
  series: string;
  description: string;
  image: string;
  capacityL: number;
  pressureBar: number;
  motorHP: number;
  airDeliveryCFM: number;
  noiseDb: number;
  weightKg: number;
  type: string;
  applications: string[];
};

export const AIR_COMPRESSORS: Product[] = [
  {
    slug: "flint-fc-25",
    category: "air-compressors",
    model: "FLINT FC-25",
    series: "Reciprocating",
    description: "Compact reciprocating compressor for workshops and service centers.",
    image: productImg,
    capacityL: 100,
    pressureBar: 10,
    motorHP: 2.5,
    airDeliveryCFM: 9,
    noiseDb: 72,
    weightKg: 95,
    type: "Reciprocating",
    applications: ["Workshops", "Automotive", "Service Centers"],
  },
  {
    slug: "flint-fc-50",
    category: "air-compressors",
    model: "FLINT FC-50",
    series: "Reciprocating",
    description: "Mid-range reciprocating powerhouse for continuous workshop demand.",
    image: productImg,
    capacityL: 200,
    pressureBar: 12,
    motorHP: 5,
    airDeliveryCFM: 18,
    noiseDb: 76,
    weightKg: 165,
    type: "Reciprocating",
    applications: ["Manufacturing", "Workshops", "Spray Painting"],
  },
  {
    slug: "flint-fs-75",
    category: "air-compressors",
    model: "FLINT FS-75",
    series: "Screw",
    description: "Rotary screw compressor engineered for 24/7 industrial duty.",
    image: productImg,
    capacityL: 270,
    pressureBar: 10,
    motorHP: 7.5,
    airDeliveryCFM: 28,
    noiseDb: 68,
    weightKg: 280,
    type: "Screw",
    applications: ["Manufacturing", "Packaging", "Food Industry"],
  },
  {
    slug: "flint-fs-100",
    category: "air-compressors",
    model: "FLINT FS-100",
    series: "Screw",
    description: "High-output screw compressor for heavy industrial pneumatic systems.",
    image: productImg,
    capacityL: 500,
    pressureBar: 13,
    motorHP: 10,
    airDeliveryCFM: 42,
    noiseDb: 70,
    weightKg: 410,
    type: "Screw",
    applications: ["Manufacturing", "Construction", "Automotive"],
  },
  {
    slug: "flint-fo-150",
    category: "air-compressors",
    model: "FLINT FO-150",
    series: "Oil-Free",
    description: "Oil-free industrial compressor for clean-air critical applications.",
    image: productImg,
    capacityL: 500,
    pressureBar: 10,
    motorHP: 15,
    airDeliveryCFM: 58,
    noiseDb: 65,
    weightKg: 520,
    type: "Oil-Free",
    applications: ["Food Industry", "Pharmaceutical", "Electronics"],
  },
];

export const PRESSURE_WASHERS: Product[] = [
  {
    slug: "flint-pw-150",
    category: "pressure-washers",
    model: "FLINT PW-150",
    series: "Industrial",
    description: "Heavy-duty cold water pressure washer for tough cleaning tasks.",
    image: pressureWasherImg,
    capacityL: 0,
    pressureBar: 150,
    motorHP: 5.5,
    airDeliveryCFM: 0,
    noiseDb: 78,
    weightKg: 45,
    type: "Cold Water",
    applications: ["Construction", "Agriculture", "Fleet Maintenance"],
  },
  {
    slug: "flint-hw-200",
    category: "pressure-washers",
    model: "FLINT HW-200",
    series: "Hot Water",
    description: "Industrial hot water pressure washer for grease and oil removal.",
    image: pressureWasherImg,
    capacityL: 15, // fuel tank
    pressureBar: 200,
    motorHP: 7.5,
    airDeliveryCFM: 0,
    noiseDb: 82,
    weightKg: 120,
    type: "Hot Water",
    applications: ["Food Industry", "Automotive", "Heavy Machinery"],
  },
];

export const VACUUM_CLEANERS: Product[] = [
  {
    slug: "flint-vc-80",
    category: "vacuum-cleaners",
    model: "FLINT VC-80",
    series: "Industrial",
    description: "High-capacity wet & dry vacuum cleaner with stainless steel tank.",
    image: vacuumCleanersImg,
    capacityL: 80,
    pressureBar: 0,
    motorHP: 3.0,
    airDeliveryCFM: 120,
    noiseDb: 70,
    weightKg: 28,
    type: "Wet & Dry",
    applications: ["Workshops", "Construction", "Warehouses"],
  },
];

export const HOISTS: Product[] = [
  {
    slug: "flint-eh-1t",
    category: "hoists",
    model: "FLINT EH-1T",
    series: "Electric Chain",
    description: "Reliable 1-ton electric chain hoist with safety clutch.",
    image: hoistsImg,
    capacityL: 0,
    pressureBar: 0,
    motorHP: 1.5,
    airDeliveryCFM: 0,
    noiseDb: 65,
    weightKg: 45,
    type: "Electric",
    applications: ["Manufacturing", "Warehouses", "Workshops"],
  },
];

export const WELDING_PLANTS: Product[] = [
  {
    slug: "flint-mig-250",
    category: "welding-plants",
    model: "FLINT MIG-250",
    series: "Professional",
    description: "Versatile 250A MIG/MAG welding inverter.",
    image: weldingPlantImg,
    capacityL: 0,
    pressureBar: 0,
    motorHP: 0,
    airDeliveryCFM: 0,
    noiseDb: 60,
    weightKg: 25,
    type: "MIG",
    applications: ["Fabrication", "Automotive", "Construction"],
  },
];

export const CHAIN_SAWS: Product[] = [
  {
    slug: "flint-cs-50",
    category: "chain-saws",
    model: "FLINT CS-50",
    series: "Professional",
    description: "50cc petrol chain saw for professional forestry and landscaping.",
    image: categoryImg,
    capacityL: 0.5,
    pressureBar: 0,
    motorHP: 3.2,
    airDeliveryCFM: 0,
    noiseDb: 102,
    weightKg: 5.5,
    type: "Petrol",
    applications: ["Forestry", "Landscaping", "Agriculture"],
  },
];

export const MATERIAL_HANDLING: Product[] = [
  {
    slug: "flint-pt-25",
    category: "material-handling",
    model: "FLINT PT-25",
    series: "Manual",
    description: "2.5-ton manual pallet truck with tandem rollers.",
    image: categoryImg,
    capacityL: 0,
    pressureBar: 0,
    motorHP: 0,
    airDeliveryCFM: 0,
    noiseDb: 0,
    weightKg: 75,
    type: "Pallet Truck",
    applications: ["Warehouses", "Logistics", "Retail"],
  },
];

export const WATER_MOTORS: Product[] = [
  {
    slug: "flint-sp-50",
    category: "water-motors-deep-well",
    model: "FLINT SP-50",
    series: "Submersible",
    description: "0.5 HP submersible pump for bore wells and clean water applications up to 25m head.",
    image: waterMotorImg,
    capacityL: 0,
    pressureBar: 2.5,
    motorHP: 0.5,
    airDeliveryCFM: 0,
    noiseDb: 42,
    weightKg: 4.2,
    type: "Submersible",
    applications: ["Domestic Water Supply", "Bore Wells", "Agriculture"],
  },
  {
    slug: "flint-sp-100",
    category: "water-motors-deep-well",
    model: "FLINT SP-100",
    series: "Submersible",
    description: "1 HP submersible pump designed for deep bore wells with high head capacity up to 45m.",
    image: waterMotorImg,
    capacityL: 0,
    pressureBar: 4.5,
    motorHP: 1.0,
    airDeliveryCFM: 0,
    noiseDb: 44,
    weightKg: 6.5,
    type: "Submersible",
    applications: ["Deep Wells", "Irrigation", "Residential"],
  },
  {
    slug: "flint-dw-150",
    category: "water-motors-deep-well",
    model: "FLINT DW-150",
    series: "Deep Well",
    description: "1.5 HP deep well turbine pump for agricultural irrigation and municipal water supply up to 80m depth.",
    image: waterMotorImg,
    capacityL: 0,
    pressureBar: 7.8,
    motorHP: 1.5,
    airDeliveryCFM: 0,
    noiseDb: 48,
    weightKg: 11.0,
    type: "Deep Well",
    applications: ["Agriculture", "Municipal Supply", "Irrigation"],
  },
  {
    slug: "flint-sm-200",
    category: "water-motors-deep-well",
    model: "FLINT SM-200",
    series: "Surface",
    description: "2 HP surface water motor for open wells and overhead tank filling with self-priming capability.",
    image: waterMotorImg,
    capacityL: 0,
    pressureBar: 3.2,
    motorHP: 2.0,
    airDeliveryCFM: 0,
    noiseDb: 62,
    weightKg: 14.5,
    type: "Surface",
    applications: ["Open Wells", "Tank Filling", "Garden Irrigation"],
  },
  {
    slug: "flint-solar-100",
    category: "water-motors-deep-well",
    model: "FLINT SOLAR-100",
    series: "Solar",
    description: "1 HP solar-powered submersible pump for off-grid agricultural and rural water supply applications.",
    image: waterMotorImg,
    capacityL: 0,
    pressureBar: 4.0,
    motorHP: 1.0,
    airDeliveryCFM: 0,
    noiseDb: 38,
    weightKg: 7.0,
    type: "Solar",
    applications: ["Off-Grid Farms", "Rural Communities", "Livestock Watering"],
  },
];



export const GENERATORS: Product[] = [
  {
    slug: "flint-pg-2500",
    category: "generators",
    model: "FLINT PG-2500",
    series: "Petrol",
    description: "2.5 kVA portable petrol generator for domestic use and outdoor applications.",
    image: generatorImg,
    capacityL: 15,
    pressureBar: 0,
    motorHP: 4.0,
    airDeliveryCFM: 0,
    noiseDb: 72,
    weightKg: 28,
    type: "Petrol",
    applications: ["Home Backup", "Outdoor Events", "Small Workshops"],
  },
  {
    slug: "flint-pg-5000",
    category: "generators",
    model: "FLINT PG-5000",
    series: "Petrol",
    description: "5 kVA petrol generator with electric start for reliable standby power in homes and workshops.",
    image: generatorImg,
    capacityL: 25,
    pressureBar: 0,
    motorHP: 8.5,
    airDeliveryCFM: 0,
    noiseDb: 76,
    weightKg: 65,
    type: "Petrol",
    applications: ["Standby Power", "Workshops", "Construction Sites"],
  },
  {
    slug: "flint-dg-10000",
    category: "generators",
    model: "FLINT DG-10000",
    series: "Diesel",
    description: "10 kVA diesel generator with AVR and ATS-ready output for industrial standby applications.",
    image: generatorImg,
    capacityL: 40,
    pressureBar: 0,
    motorHP: 16.0,
    airDeliveryCFM: 0,
    noiseDb: 78,
    weightKg: 250,
    type: "Diesel",
    applications: ["Industrial Standby", "Telecom Towers", "Commercial Buildings"],
  },
  {
    slug: "flint-inv-2000",
    category: "generators",
    model: "FLINT INV-2000",
    series: "Inverter",
    description: "2 kVA inverter generator producing clean, stable sine wave power for sensitive electronics.",
    image: generatorImg,
    capacityL: 4,
    pressureBar: 0,
    motorHP: 3.5,
    airDeliveryCFM: 0,
    noiseDb: 58,
    weightKg: 21,
    type: "Inverter",
    applications: ["Electronics", "Camping", "Medical Equipment"],
  },
];

export const GRASS_CUTTERS: Product[] = [
  {
    slug: "flint-gc-430",
    category: "grass-cutters",
    model: "FLINT GC-430",
    series: "Petrol",
    description: "43cc petrol grass cutter with J-handle for comfortable operation in open fields.",
    image: grassCutterImg,
    capacityL: 0.6,
    pressureBar: 0,
    motorHP: 1.8,
    airDeliveryCFM: 0,
    noiseDb: 96,
    weightKg: 6.5,
    type: "Petrol",
    applications: ["Lawn Maintenance", "Road Verges", "Agriculture"],
  },
  {
    slug: "flint-bc-520",
    category: "grass-cutters",
    model: "FLINT BC-520",
    series: "Brush Cutter",
    description: "52cc professional brush cutter for heavy-duty land clearing and dense undergrowth.",
    image: grassCutterImg,
    capacityL: 0.9,
    pressureBar: 0,
    motorHP: 2.3,
    airDeliveryCFM: 0,
    noiseDb: 100,
    weightKg: 9.0,
    type: "Brush Cutter",
    applications: ["Land Clearing", "Plantation Maintenance", "Forestry"],
  },
  {
    slug: "flint-em-1800",
    category: "grass-cutters",
    model: "FLINT EM-1800",
    series: "Electric",
    description: "1800W electric grass trimmer for precision edging and lawn maintenance.",
    image: grassCutterImg,
    capacityL: 0,
    pressureBar: 0,
    motorHP: 2.4,
    airDeliveryCFM: 0,
    noiseDb: 85,
    weightKg: 4.2,
    type: "Electric",
    applications: ["Residential Lawns", "Garden Edges", "Parks"],
  },
];

export const HAND_TOOLS: Product[] = [
  {
    slug: "flint-drillset-pro",
    category: "hand-tools",
    model: "FLINT DRILLSET PRO",
    series: "Drilling",
    description: "Professional 100-piece HSS drill and tooling bit set in industrial carry case.",
    image: handToolsImg,
    capacityL: 0,
    pressureBar: 0,
    motorHP: 0,
    airDeliveryCFM: 0,
    noiseDb: 0,
    weightKg: 3.5,
    type: "Drilling Bits",
    applications: ["Metalworking", "Woodworking", "Construction"],
  },
  {
    slug: "flint-toolset-50",
    category: "hand-tools",
    model: "FLINT TOOLSET-50",
    series: "Hand Tool Sets",
    description: "50-piece professional hand tool set including spanners, pliers, screwdrivers, and sockets in carry case.",
    image: handToolsImg,
    capacityL: 0,
    pressureBar: 0,
    motorHP: 0,
    airDeliveryCFM: 0,
    noiseDb: 0,
    weightKg: 6.8,
    type: "Hand Tool Sets",
    applications: ["Automotive Repair", "Plumbing", "General Maintenance"],
  },
  {
    slug: "flint-impact-750",
    category: "hand-tools",
    model: "FLINT IMPACT-750",
    series: "Power Tools",
    description: "750W impact drill with variable speed, hammer function, and 13mm chuck for masonry and steel.",
    image: handToolsImg,
    capacityL: 0,
    pressureBar: 0,
    motorHP: 1.0,
    airDeliveryCFM: 0,
    noiseDb: 88,
    weightKg: 2.1,
    type: "Power Tools",
    applications: ["Masonry", "Steel Fabrication", "Carpentry"],
  },
];

export const PRODUCTS: Product[] = [
  ...AIR_COMPRESSORS,
  ...PRESSURE_WASHERS,
  ...VACUUM_CLEANERS,
  ...HOISTS,
  ...WELDING_PLANTS,
  ...CHAIN_SAWS,
  ...MATERIAL_HANDLING,
  ...WATER_MOTORS,
  ...GENERATORS,
  ...GRASS_CUTTERS,
  ...HAND_TOOLS,
];

export const NAV_LINKS = [
  { label: "Products", to: "/products/air-compressors", mega: true },
  { label: "Industries", to: "/industries" },
  { label: "Solutions", to: "/solutions" },
  { label: "Technology", to: "/technology" },
  { label: "About Us", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Support", to: "/support" },
  { label: "Dealers", to: "/dealers" },
  { label: "Contact", to: "/contact" },
] as const;