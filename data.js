/* ============================================================
   EMINOT LIFESCIENCES — data.js
   Shared product-catalog data store.
   - DEFAULT_PRODUCTS is the baked-in starting catalog.
   - Admin edits are saved to localStorage (key: eminotProducts)
     on this browser/device and override the defaults.
   - index.html, product.html and admin.html all read through
     loadProducts() / saveProducts() below.
   ============================================================ */

const DEFAULT_PRODUCTS = [
  {
    slug: "molecular-biology-reagents",
    icon: "🔬",
    color: "#0e7d6e",
    title: "Molecular Biology Reagents",
    summary: "High-fidelity reagents for amplification, extraction, and electrophoresis supporting cutting-edge molecular research workflows.",
    description: [
      "At Eminot Lifesciences, we support scientific discovery and innovation by providing high-quality life science products from globally recognized manufacturers.",
      "Our molecular biology reagents are designed for accuracy and reproducibility across PCR, qPCR, extraction, purification and cloning workflows, backed by technical guidance and reliable, timely delivery."
    ],
    subcategories: [
      "DNA Extraction Kits",
      "RNA Extraction Kits",
      "cDNA Synthesis Kits",
      "PCR Reagents",
      "qPCR Master Mixes",
      "RT-PCR Kits",
      "DNA/RNA Purification Systems",
      "Cloning Reagents",
      "Restriction Enzymes",
      "DNA Ladders & Markers"
    ]
  },
  {
    slug: "antibodies",
    icon: "🧫",
    color: "#0a4fa8",
    title: "Antibodies & Immunoassays",
    summary: "Primary, Secondary, Monoclonal, Polyclonal, Recombinant and Immunoassay solutions for research and diagnostics.",
    description: [
      "Eminot Lifesciences offers a comprehensive range of antibodies and immunoassay products to support research, diagnostics and biotechnology applications.",
      "Our portfolio spans primary, secondary, monoclonal, polyclonal and recombinant antibodies, along with ELISA kits and reagents for Western Blot, Immunohistochemistry and Immunofluorescence — backed by expert technical support."
    ],
    subcategories: [
      "Primary Antibodies",
      "Secondary Antibodies",
      "Monoclonal Antibodies",
      "Polyclonal Antibodies",
      "Recombinant Antibodies",
      "ELISA Kits",
      "Western Blot Reagents",
      "Immunohistochemistry Reagents",
      "Immunofluorescence Reagents"
    ]
  },
  {
    slug: "protein-research",
    icon: "🧬",
    color: "#5a0ea8",
    title: "Protein Research Products",
    summary: "Extraction, quantification, purification and recombinant protein solutions for advanced protein research.",
    description: [
      "Our protein research portfolio supports researchers working on protein extraction, quantification, purification and expression, with consistent quality and reliable performance.",
      "We also supply recombinant proteins, cytokines and growth factors sourced from trusted global manufacturers to support cell biology and immunology research."
    ],
    subcategories: [
      "Protein Extraction Reagents",
      "Protein Quantification Kits",
      "Protein Purification Kits",
      "Western Blot Consumables",
      "Recombinant Proteins",
      "Cytokines & Growth Factors"
    ]
  },
  {
    slug: "cell-culture-plasticware",
    icon: "🧪",
    color: "#0e6b4a",
    title: "Cell Culture Plasticware & Consumables",
    summary: "Precision lab plastics and cell culture consumables built for safety, sterility, and efficiency.",
    description: [
      "Eminot Lifesciences offers a comprehensive range of high-quality cell culture plasticware and laboratory consumables for research, biotechnology, pharmaceutical, and clinical laboratories.",
      "Our portfolio includes tissue culture flasks, culture dishes, multiwell plates, serological pipettes, centrifuge tubes, cryovials, micropipette tips, PCR consumables, and filtration products. Sourced from trusted global manufacturers, our products ensure reliability, sterility, and consistent performance to support accurate and reproducible research outcomes."
    ],
    subcategories: [
      "Cell Culture Media",
      "Fetal Bovine Serum (FBS)",
      "Antibiotic Solutions",
      "Cell Dissociation Reagents",
      "Cell Freezing Media",
      "Cell Growth Supplements",
      "Stem Cell Culture Reagents",
      "Cell Culture Flasks (T25, T75, T175)",
      "Cell Culture Dishes",
      "Multiwell Plates (6, 12, 24, 48, 96, 384 Well)",
      "Cell Scrapers",
      "Serological Pipettes",
      "Cryogenic Vials",
      "Centrifuge Tubes (15 mL & 50 mL)",
      "Microcentrifuge Tubes",
      "PCR Tubes & PCR Plates",
      "Filter & Non-Filter Pipette Tips",
      "Reagent Reservoirs",
      "Cell Strainers",
      "Filtration Units",
      "Storage Bottles",
      "Culture Inserts",
      "Petri Dishes",
      "Laboratory Sampling Consumables"
    ]
  },
  {
    slug: "laboratory-glassware",
    icon: "⚗️",
    color: "#b05c00",
    title: "Laboratory Glassware",
    summary: "Premium borosilicate glassware from Biohall and Glassco — accurate, durable and reliable.",
    description: [
      "Eminot Lifesciences supplies a comprehensive range of premium laboratory glassware from trusted manufacturers such as Biohall and Glassco, catering to research laboratories, educational institutions, pharmaceutical companies, biotechnology organizations, and quality control facilities.",
      "Manufactured from high-quality borosilicate glass, our laboratory glassware offers exceptional chemical resistance, thermal stability, and precision — ideal for routine laboratory operations as well as advanced scientific research applications.",
      "Our extensive portfolio includes volumetric, measuring, storage, filtration, and analytical glassware designed to meet international quality standards."
    ],
    subcategories: [
      "Volumetric Flasks",
      "Measuring Cylinders",
      "Volumetric Pipettes",
      "Graduated Pipettes",
      "Burettes",
      "Micropipettes (Glass)",
      "Droppers",
      "Conical (Erlenmeyer) Flasks",
      "Round Bottom Flasks",
      "Flat Bottom Flasks",
      "Filtering Flasks",
      "Distillation Flasks",
      "Kjeldahl Flasks",
      "Low Form Beakers",
      "Tall Form Beakers",
      "Reagent Bottles",
      "Media Bottles",
      "Storage Bottles",
      "Aspirator Bottles",
      "Culture Tubes",
      "Test Tubes",
      "Boiling Tubes",
      "Centrifuge Tubes (Glass)",
      "Buchner Funnels",
      "Filter Funnels",
      "Separating Funnels",
      "Dropping Funnels",
      "Vacuum Filtration Assemblies",
      "Petri Dishes",
      "Desiccators",
      "Condensers",
      "Glass Columns",
      "Extraction Apparatus",
      "Chromatography Columns",
      "Gas Washing Bottles",
      "Glass Rods",
      "Watch Glasses",
      "Glass Stirrers",
      "Thermometer Holders",
      "Laboratory Joints & Adaptors",
      "Glass Connectors"
    ]
  },
  {
    slug: "instruments",
    icon: "⚙️",
    color: "#0a3d7a",
    title: "Laboratory Equipment & Instruments",
    summary: "Bench-top to high-end analytical instruments for every stage of your research workflow.",
    description: [
      "Eminot Lifesciences provides a comprehensive range of laboratory equipment and scientific instruments to support research, diagnostics, biotechnology, pharmaceutical development, healthcare, and academic laboratories.",
      "We collaborate with leading global manufacturers to deliver reliable, innovative, and high-performance instruments. Our team provides expert guidance in selecting the right instruments, technical support, installation coordination, and after-sales assistance."
    ],
    subcategories: [
      "PCR Thermal Cyclers",
      "Real-Time PCR (qPCR) Systems",
      "Gel Electrophoresis Units",
      "Gel Documentation Systems",
      "Nucleic Acid Quantification Instruments",
      "Automated Nucleic Acid Extraction Systems",
      "CO₂ Incubators",
      "Biosafety Cabinets (Class I & II)",
      "Laminar Air Flow Cabinets",
      "Inverted Microscopes",
      "Cell Counters",
      "Cryogenic Storage Systems",
      "Refrigerators & Ultra-Low Temperature Freezers",
      "Laboratory Ovens",
      "Water Baths",
      "Heating Mantles",
      "Magnetic Stirrers",
      "Hot Plate Stirrers",
      "Orbital Shakers",
      "Vortex Mixers",
      "Microcentrifuges",
      "Refrigerated Centrifuges",
      "High-Speed Centrifuges",
      "Benchtop Centrifuges",
      "UV-Visible Spectrophotometers",
      "Microplate Readers",
      "Fluorometers",
      "HPLC Systems",
      "pH Meters",
      "Conductivity Meters",
      "Water Purification Systems",
      "Vacuum Pumps",
      "Analytical Balances",
      "Autoclaves",
      "Ice Makers",
      "Laboratory Storage Solutions",
      "Single-Channel Micropipettes",
      "Multi-Channel Micropipettes",
      "Electronic Pipettes",
      "Repeater Pipettes",
      "Positive Displacement Pipettes",
      "Variable Volume Pipettes",
      "Fixed Volume Pipettes",
      "Volumetric Pipettes",
      "Graduated Pipettes",
      "Microvolume Pipettes"
    ]
  }
];

const PRODUCTS_KEY = "eminotProducts";

function loadProducts() {
  try {
    const raw = localStorage.getItem(PRODUCTS_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* fall through to defaults */ }
  return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
}

function saveProducts(products) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
}

function resetProducts() {
  localStorage.removeItem(PRODUCTS_KEY);
}

function getProductBySlug(slug) {
  return loadProducts().find(p => p.slug === slug) || null;
}

/* ============================================================
   SITE-WIDE CONTENT (hero, about, contact, images, etc.)
   Editable in admin.html → "Site Content" tab.
   Images are stored as base64 data-URLs once uploaded; until
   then the pages fall back to the original logo.png / lab.png
   files shipped with the site.
   ============================================================ */

const DEFAULT_SITE = {
  hero: {
    tag: "✦ Scientific Excellence Since 2023",
    titleLine1: "World-Class",
    titleEm: "Laboratory",
    titleLine2: "Products & Solutions",
    sub: "Eminot Lifesciences is a trusted partner in the life sciences sector, delivering premium laboratory products, research solutions, and scientific instruments to academic institutions, biotechnology companies, healthcare facilities, and industrial research laboratories across Karnataka."
  },
  about: {
    heading1: "Powering Science.",
    heading2: "Delivering Trust.",
    paragraphs: [
      "Eminot Lifesciences is a trusted provider of high-quality life science research products, laboratory reagents, diagnostic solutions, and scientific instruments. Founded with a vision to support innovation and scientific discovery, we are committed to delivering reliable products and exceptional technical support to researchers, academic institutions, healthcare organizations, and biotechnology industries.",
      "Driven by a team of experienced and highly qualified professionals, Eminot Lifesciences strives to bridge the gap between global scientific advancements and the research community. We represent leading international brands and offer a comprehensive portfolio of products tailored to meet the evolving needs of life science research and diagnostics.",
      "Our commitment to quality, reliability, timely delivery, and customer satisfaction has earned us the trust of researchers and institutions across Karnataka and beyond. We believe in building long-term partnerships through innovative solutions, expert guidance, and outstanding service."
    ],
    badgeNumber: "2+",
    badgeText: "Years of Excellence",
    vision: "To be the first choice for customers across India for reliable scientific laboratory products and solutions.",
    mission: "To establish Eminot as a globally recognized organization with a strong market presence and a diverse, growing clientele."
  },
  founders: [
    { initials: "PS", name: "Prabhakaran S", role: "Founder & Director", desc: "A life sciences professional with more than 15 years of industry experience, whose expertise and dedication form the foundation of our commitment to quality." },
    { initials: "CG", name: "Dr. Chaithanya G B", role: "Co-Founder & Technical Manager", desc: "Ph.D. in Life Sciences — oversees technical operations and provides scientific support, product selection and troubleshooting guidance to researchers." }
  ],
  principals: {
    intro: "Authorized partners and sub-dealer brands we proudly represent across Karnataka.",
    direct: [
      { mono: "GB", title: "G-Biosciences", desc: "Specialty reagents, kits and antibodies for life science research." },
      { mono: "AB", title: "ABclonal", desc: "High-quality antibodies, proteins and ELISA kits for research." },
      { mono: "AX", title: "AXIBIO", desc: "Innovative life science research products and reagents." },
      { mono: "VB", title: "VectorBuilder", desc: "Advanced gene delivery vectors and viral vector solutions." },
      { mono: "RX", title: "Randox", desc: "Diagnostic and clinical chemistry reagents & biochip arrays." },
      { mono: "SPL", title: "SPL", desc: "Premium cell culture plasticware and labware solutions." },
      { mono: "SC", title: "Santa Cruz", desc: "Santa Cruz Biotechnology — antibodies, proteins & biochemicals." }
    ],
    sub: [
      { title: "Invitrogen / Gibco / Nunc / Fermentas", desc: "Thermo Fisher Scientific — World leader in life sciences tools." },
      { title: "Himedia", desc: "HiMedia Labs — Microbiology and cell biology research products." },
      { title: "Tarsons", desc: "Tarsons Products — High-quality lab plasticware manufacturer." },
      { title: "BD Biosciences", desc: "Becton Dickinson — Flow cytometry, immunology and diagnostics." },
      { title: "R&D Systems", desc: "Bio-Techne — Cytokines, growth factors and immunoassay kits." },
      { title: "Avantor / VWR", desc: "Avantor — Laboratory chemicals, reagents and consumables." },
      { title: "Qiagen", desc: "QIAGEN — Sample and assay technologies for molecular diagnostics." },
      { title: "Kimberly-Clark", desc: "Kimberly-Clark Professional — Lab safety and PPE solutions." }
    ]
  },
  services: [
    { icon: "🧫", title: "Assay Development", desc: "We provide comprehensive assay development and optimization services tailored to research, diagnostic, and drug discovery applications, ensuring accuracy, reproducibility, and robust performance." },
    { icon: "🔁", title: "Custom Amplification", desc: "Our custom PCR amplification services deliver high-fidelity DNA amplification for standard and challenging templates — cloning, sequencing, genotyping, and more with rapid turnaround times." },
    { icon: "🧬", title: "Custom Protein Expression", desc: "Recombinant protein expression and purification services using bacterial, yeast, insect, and mammalian expression systems, customized for high yield and purity." },
    { icon: "🔬", title: "Gene Synthesis", desc: "High-quality gene synthesis services for research, therapeutic development, synthetic biology, and industrial biotechnology, including codon optimization and sequence verification." },
    { icon: "🧪", title: "Oligonucleotide Design & Synthesis", desc: "Custom oligonucleotide services supporting PCR, qPCR, sequencing, CRISPR, and gene editing — with modifications, purification options, and fluorescent labeling." },
    { icon: "📊", title: "Sanger Sequencing", desc: "Accurate and reliable Sanger sequencing for plasmid verification, mutation detection, clone confirmation, and DNA sequence analysis with fast turnaround times." }
  ],
  whyUs: [
    { icon: "👩‍🔬", title: "Experienced Scientific Team" },
    { icon: "🧩", title: "Customized Research Solutions" },
    { icon: "✅", title: "High Quality Standards" },
    { icon: "⚡", title: "Advanced Technologies" },
    { icon: "⏱️", title: "Fast Turnaround Time" },
    { icon: "💬", title: "Technical Consultation & Support" },
    { icon: "💰", title: "Cost-Effective Service Packages" },
    { icon: "🔒", title: "Confidential & Reliable Project Management" }
  ],
  contact: {
    phone: "+91 96205 59413",
    emails: ["sales@eminotlifesciences.com", "prabhakaran@eminotlifesciences.com", "drchaithanya@eminotlifesciences.com"],
    address: "Shop No:1, #150, Ground Floor, 3rd Cross, Shanthi Nivas Layout, Valagerahalli, Bengaluru, Karnataka – 560060.",
    mapLink: "https://maps.app.goo.gl/nfSWTQ6iC4hv9zEK9",
    hours: "Mon – Sat: 9:00 AM – 6:00 PM"
  },
  footer: {
    tagline: "Your trusted partner in scientific innovation and excellence. Serving Karnataka & beyond since 2023.",
    bottomLine: "Founded by Prabhakaran S · Est. 2023 · Serving Karnataka & Beyond"
  },
  images: {
    logo: null, // null = use default logo.png file; otherwise a base64 data-URL set via admin upload
    lab: null   // null = use default lab.png file
  }
};

const SITE_KEY = "eminotSiteContent";

function loadSite() {
  try {
    const raw = localStorage.getItem(SITE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      // shallow-merge with defaults so newly added fields always exist
      return Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_SITE)), saved);
    }
  } catch (e) { /* fall through */ }
  return JSON.parse(JSON.stringify(DEFAULT_SITE));
}

function saveSite(site) {
  localStorage.setItem(SITE_KEY, JSON.stringify(site));
}

function resetSite() {
  localStorage.removeItem(SITE_KEY);
}

function logoSrc(site) {
  return (site.images && site.images.logo) ? site.images.logo : "logo.png";
}
function labSrc(site) {
  return (site.images && site.images.lab) ? site.images.lab : "lab.png";
}
