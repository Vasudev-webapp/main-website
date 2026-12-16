import type { SerializedEditorState, SerializedLexicalNode } from "@payloadcms/richtext-lexical/lexical";
import type { BlogEntry } from "./seo-blog-data";
import { REMOVED_PRODUCT_SLUGS } from "@/lib/removed-products";

type Intent = "Buying Guides" | "Research Guides";

type HydrotropeProduct = {
  name: string;
  shortName: string;
  slug: string;
  cas: string;
  active: string;
  form: "liquid" | "powder";
  primaryUse: string;
  buyerAngle: string;
  researchAngle: string;
  pairedSlug: string;
  pairedName: string;
};

type HydrotropeTopic = {
  suffix: string;
  title: (product: HydrotropeProduct) => string;
  category: Intent;
  excerpt: (product: HydrotropeProduct) => string;
  sections: (product: HydrotropeProduct) => { heading: string; id: string; body: string }[];
  bullets: (product: HydrotropeProduct) => string[];
  quote: (product: HydrotropeProduct) => string;
};

export type HydrotropeBlogListItem = {
  slug: string;
  title: string;
  category: string;
  date: string;
  image: string;
  imageAlt: string;
};

const IMG_BUYING = "https://framerusercontent.com/images/NKrt6BfazML4t6STW4J7jw1qHoQ.png";
const IMG_RESEARCH = "https://framerusercontent.com/images/Hxgnn8KfIJnGioOtBbfYA5iYdQ8.webp";
const AUTHOR = {
  name: "Vasudev Chemo Pharma",
  creds: "ISO 9001:2015 Certified Manufacturer of Industrial & Specialty Chemicals",
};

const hiddenProductSlugs = new Set<string>(REMOVED_PRODUCT_SLUGS);

const products: HydrotropeProduct[] = [
  {
    name: "Sodium Cumene Sulfonate 40%",
    shortName: "SCS 40%",
    slug: "sodium-cumene-sulfonate-40",
    cas: "28348-53-0",
    active: "40%",
    form: "liquid",
    primaryUse: "clear liquid detergents, dish wash, personal care, agrochemical concentrates, and industrial cleaners",
    buyerAngle: "ready-to-use liquid handling, fast cold-blend processing, and stable surfactant coupling",
    researchAngle: "cloud-point depression, coupling efficiency, viscosity control, and solubility performance in aqueous surfactant systems",
    pairedSlug: "sodium-cumene-sulfonate-90",
    pairedName: "Sodium Cumene Sulfonate 90%",
  },
  {
    name: "Sodium Cumene Sulfonate 90%",
    shortName: "SCS 90%",
    slug: "sodium-cumene-sulfonate-90",
    cas: "28348-53-0",
    active: "90%",
    form: "powder",
    primaryUse: "detergent powders, concentrated cleaner bases, dry blends, agrochemical granules, and export supply programs",
    buyerAngle: "high active content, lower freight per kg active, compact warehousing, and on-site dilution flexibility",
    researchAngle: "active-matter economics, dissolution behavior, low-water formulation design, and hydrotrope performance after dilution",
    pairedSlug: "sodium-cumene-sulfonate-40",
    pairedName: "Sodium Cumene Sulfonate 40%",
  },
  {
    name: "Sodium Xylene Sulfonate 40%",
    shortName: "SXS 40%",
    slug: "sodium-xylene-sulfonate-40",
    cas: "1300-72-7",
    active: "40%",
    form: "liquid",
    primaryUse: "alkaline hard-surface cleaners, laundry liquids, dish wash, degreasers, and agrochemical soluble liquids",
    buyerAngle: "pour-and-blend processing, strong electrolyte tolerance, and reliable clarity in liquid cleaner formulations",
    researchAngle: "electrolyte tolerance, gel-phase prevention, hydrotrope-solubilizer behavior, and performance in alkaline systems",
    pairedSlug: "sodium-xylene-sulfonate-90",
    pairedName: "Sodium Xylene Sulfonate 90%",
  },
  {
    name: "Sodium Xylene Sulfonate 90%",
    shortName: "SXS 90%",
    slug: "sodium-xylene-sulfonate-90",
    cas: "1300-72-7",
    active: "90%",
    form: "powder",
    primaryUse: "powder detergents, concentrated alkaline cleaner bases, dry blends, and long-haul export supply",
    buyerAngle: "high-active powder supply, lower landed cost per kg active, and flexible dilution at the formulation plant",
    researchAngle: "powder dissolution, electrolyte-rich cleaner stability, active basis comparison, and dry-blend compatibility",
    pairedSlug: "sodium-xylene-sulfonate-40",
    pairedName: "Sodium Xylene Sulfonate 40%",
  },
].filter(
  (product): product is HydrotropeProduct => !hiddenProductSlugs.has(product.slug)
);

const buyingTopics: HydrotropeTopic[] = [
  {
    suffix: "manufacturer-india-bulk-supply",
    category: "Buying Guides",
    title: (p) => `${p.name} Manufacturer in India: Bulk Supply Buying Guide`,
    excerpt: (p) =>
      `How to source ${p.name} (${p.shortName}, CAS ${p.cas}) directly from an ISO 9001 Indian manufacturer for detergent, cleaner, and specialty formulation supply.`,
    sections: (p) => [
      {
        heading: `What buyers should confirm before ordering ${p.name}`,
        id: "buyer-checklist",
        body: `${p.name} is typically purchased by formulation teams that need repeatable hydrotrope performance, clean documentation, and dependable batch availability. Before issuing a purchase order, buyers should confirm active matter, pH range, colour, sulfate content, packaging, shelf life, and COA format. For ${p.shortName}, the commercial decision is not only price per metric ton; it is the landed cost per kg active and the confidence that every shipment behaves predictably in ${p.primaryUse}.`,
      },
      {
        heading: "Why direct manufacturer sourcing improves control",
        id: "direct-manufacturer",
        body: `Direct sourcing from Vasudev Chemo Pharma gives procurement teams batch traceability, technical discussion with the manufacturer, and fewer intermediaries between plant and buyer. This matters when a formulation must remain clear under winter storage, tolerate electrolytes, or meet a fixed viscosity target. ${p.name} is supplied with export-ready documentation, COA support, and packaging options aligned with bulk chemical handling.`,
      },
      {
        heading: "How to compare quotations correctly",
        id: "quotation-comparison",
        body: `A useful quotation comparison normalizes active content, freight, packaging return constraints, payment terms, and lead time. ${p.name} at ${p.active} active should be compared on active basis, not only invoice price. Buyers should also ask whether the supplier can support repeat monthly supply, samples for lab qualification, and emergency replenishment during demand spikes.`,
      },
      {
        heading: "Where this grade fits best",
        id: "best-fit",
        body: `${p.name} is strongest when the buyer values ${p.buyerAngle}. It is commonly selected for ${p.primaryUse}. If a buyer is comparing forms, the paired grade ${p.pairedName} should also be reviewed because 40% liquids and 90% powders solve different logistics and formulation problems.`,
      },
    ],
    bullets: (p) => [
      `${p.name} CAS ${p.cas}, active matter ${p.active}`,
      "Request COA, TDS, SDS, HS code, shelf-life, and packaging confirmation",
      "Compare landed cost per kg active, not only price per MT",
      "Ask for lab samples before full production qualification",
      `Internally compare with ${p.pairedName} before final grade selection`,
    ],
    quote: (p) =>
      `"The strongest ${p.name} buying decision combines specification, landed cost, and formulation confidence instead of treating hydrotrope supply as a commodity-only purchase."`,
  },
  {
    suffix: "price-quote-moq-packaging",
    category: "Buying Guides",
    title: (p) => `${p.name} Price, MOQ, Packaging and Quote Requirements`,
    excerpt: (p) =>
      `A procurement-focused guide to ${p.name} price drivers, MOQ, packaging, sample requests, COA review, and export quotation details.`,
    sections: (p) => [
      {
        heading: "Main factors that influence price",
        id: "price-factors",
        body: `${p.name} pricing is influenced by active content, raw material movement, order volume, packaging format, destination port, and shipment urgency. Buyers often get better commercial clarity when they share annual demand, preferred Incoterms, required documents, and target delivery cadence at the first inquiry.`,
      },
      {
        heading: "MOQ and sample qualification",
        id: "moq-samples",
        body: `Vasudev Chemo Pharma typically supports commercial hydrotrope supply from bulk order quantities, with samples available for formulation qualification. A useful sample trial should test clarity, viscosity, foam behavior, fragrance solubilization, cloud point, and compatibility with the buyer's actual surfactant package.`,
      },
      {
        heading: "Packaging choices",
        id: "packaging",
        body: `${p.form === "liquid" ? `${p.name} is commonly supplied in HDPE drums, IBC tanks, or bulk tanker loads depending on volume and destination.` : `${p.name} is commonly supplied in HDPE-lined bags or jumbo bags for dry-blend and export handling.`} Packaging should be selected around plant unloading, storage temperature, warehouse humidity, and batch traceability needs.`,
      },
      {
        heading: "Information to include in an RFQ",
        id: "rfq",
        body: `For a fast quotation, include grade, quantity, destination, Incoterms, required documents, packaging preference, application, and target delivery date. For ${p.name}, mentioning the application helps the technical team recommend whether ${p.shortName} or ${p.pairedName} is the better active-content option.`,
      },
    ],
    bullets: (p) => [
      "Share destination and Incoterms for accurate landed-cost evaluation",
      "Ask whether the quote includes COA, SDS, TDS, and export documents",
      "Evaluate packaging against plant handling conditions",
      "Run sample approval before changing production suppliers",
      `${p.shortName} should be benchmarked against the paired concentration for total cost`,
    ],
    quote: (p) =>
      `"A good ${p.name} quote is specific enough for procurement and technical teams to approve together: grade, active matter, packaging, documents, destination, and delivery window."`,
  },
  {
    suffix: "detergent-cleaner-supplier-selection",
    category: "Buying Guides",
    title: (p) => `How to Choose a ${p.name} Supplier for Detergents and Cleaners`,
    excerpt: (p) =>
      `Supplier selection checklist for detergent and industrial cleaner manufacturers buying ${p.name} hydrotrope in bulk.`,
    sections: (p) => [
      {
        heading: "Start with formulation risk",
        id: "formulation-risk",
        body: `${p.name} is not usually the largest cost in a detergent or cleaner formula, but it can decide whether the finished product stays clear, pourable, and stable. Supplier choice should therefore consider formulation risk, not only purchase price. A low-cost batch that changes cloud point or viscosity can cost more than the saving.`,
      },
      {
        heading: "Check technical consistency",
        id: "technical-consistency",
        body: `Buyers should request recent COA examples and confirm the specification range for active matter, pH, appearance, and inorganic salts. For ${p.shortName}, consistency matters because hydrotrope dosage is often tuned to a narrow performance window in ${p.primaryUse}.`,
      },
      {
        heading: "Review supply reliability",
        id: "supply-reliability",
        body: `A dependable hydrotrope supplier should be able to discuss production capacity, routine lead times, packaging availability, and export dispatch planning. This is especially important when the buyer operates seasonal demand cycles for laundry liquids, hard-surface cleaners, or agrochemical formulations.`,
      },
      {
        heading: "Use internal links to complete qualification",
        id: "qualification-links",
        body: `A supplier decision is easier when procurement, R&D, and plant teams work from the same information. Review the ${p.name} product page, the hydrotropes pillar page, and the paired grade ${p.pairedName} before final supplier approval.`,
      },
    ],
    bullets: (p) => [
      "Prioritize batch consistency and document discipline",
      "Validate performance in the actual surfactant package",
      "Review lead time, export readiness, and packaging availability",
      "Compare supplier communication speed during sample qualification",
      `Use ${p.pairedName} as an alternate grade benchmark`,
    ],
    quote: (p) =>
      `"The best ${p.name} supplier is the one that protects both procurement economics and the finished-product stability your customers actually experience."`,
  },
  {
    suffix: "bulk-export-from-india",
    category: "Buying Guides",
    title: (p) => `Buying ${p.name} in Bulk from India for Export Markets`,
    excerpt: (p) =>
      `Export buying guide for ${p.name}: documentation, port planning, packaging, lead time, and landed-cost decisions for overseas buyers.`,
    sections: (p) => [
      {
        heading: "Why overseas buyers source hydrotropes from India",
        id: "why-india",
        body: `India is a strong sourcing base for hydrotropes because buyers can access direct manufacturing, export documentation, competitive freight lanes, and responsive sample support. ${p.name} from Vasudev Chemo Pharma is produced in Gujarat, close to major west-coast logistics routes used for chemical exports.`,
      },
      {
        heading: "Documents to request",
        id: "documents",
        body: `International buyers should request COA, SDS, TDS, packing list, commercial invoice, certificate of origin where required, and HS code confirmation. For ${p.name}, buyers may also request regulatory statements relevant to detergents, cleaners, or industrial formulation use in the destination market.`,
      },
      {
        heading: "Choosing the right Incoterm",
        id: "incoterms",
        body: `FOB, CFR, and CIF quotations can all be useful depending on the buyer's freight setup. CIF is convenient for first shipments; FOB may be preferred by buyers with established forwarders. The best Incoterm is the one that gives the importer visibility into total landed cost and import clearance responsibility.`,
      },
      {
        heading: "Bulk planning for repeat supply",
        id: "repeat-supply",
        body: `For repeat supply of ${p.name}, forecast monthly or quarterly requirements and agree on dispatch windows early. This improves packaging planning, production scheduling, and vessel availability. Buyers using both liquid and powder hydrotropes should review ${p.pairedName} for lane-specific cost optimization.`,
      },
    ],
    bullets: (p) => [
      "Confirm export documents before shipment booking",
      "Select packaging around unloading and storage conditions",
      "Compare FOB, CFR, and CIF depending on freight control",
      "Plan repeat shipments with demand forecasts",
      `${p.name} should be evaluated on landed cost and active matter`,
    ],
    quote: (p) =>
      `"Export sourcing of ${p.name} works best when documentation, packaging, Incoterms, and application fit are settled before the purchase order is issued."`,
  },
  {
    suffix: "sample-coa-technical-qualification",
    category: "Buying Guides",
    title: (p) => `${p.name} Sample, COA and Technical Qualification Guide`,
    excerpt: (p) =>
      `How R&D and procurement teams can qualify ${p.name} samples using COA checks, lab tests, and production-trial criteria.`,
    sections: (p) => [
      {
        heading: "Why sample qualification matters",
        id: "sample-qualification",
        body: `Hydrotrope performance depends on the full formulation matrix. ${p.name} may perform differently depending on surfactant type, electrolyte level, fragrance load, dye, preservative, pH, and storage temperature. A structured sample trial prevents surprises during production changeover.`,
      },
      {
        heading: "How to read the COA",
        id: "coa",
        body: `A COA for ${p.name} should confirm active matter, pH, appearance, and relevant impurity limits. Buyers should compare the COA against the TDS and ask how frequently each parameter is tested. Consistent COA format makes incoming quality control faster for repeat shipments.`,
      },
      {
        heading: "Lab tests to run",
        id: "lab-tests",
        body: `Useful lab tests include clarity at target temperature, cloud point, viscosity, phase stability, odor compatibility, foam profile, and accelerated storage. For ${p.shortName}, the most meaningful result is not hydrotrope performance in water alone; it is behavior in the buyer's finished or near-finished formula.`,
      },
      {
        heading: "Moving from lab to purchase order",
        id: "purchase-order",
        body: `After sample approval, buyers should lock grade, specification, packaging, lead time, and documentation requirements. Vasudev Chemo Pharma can support technical clarification while procurement finalizes commercial terms for ${p.name}.`,
      },
    ],
    bullets: (p) => [
      "Test in the real formula, not only in water",
      "Compare COA values with the supplier TDS",
      "Include cold and warm storage checks",
      "Document dosage and performance before scale-up",
      `Review ${p.pairedName} if active-content economics are important`,
    ],
    quote: (p) =>
      `"A successful ${p.name} qualification turns a sample bottle into a repeatable specification that purchasing and production can trust."`,
  },
];

const researchTopics: HydrotropeTopic[] = [
  {
    suffix: "hydrotrope-function-formulation-science",
    category: "Research Guides",
    title: (p) => `What Does ${p.name} Do in Formulations? Hydrotrope Science Explained`,
    excerpt: (p) =>
      `Research guide to how ${p.name} functions as a hydrotrope, coupling agent, solubilizer, viscosity modifier, and cloud-point controller.`,
    sections: (p) => [
      {
        heading: "Hydrotrope mechanism",
        id: "mechanism",
        body: `${p.name} is an aromatic sulfonate hydrotrope that improves the apparent solubility of poorly soluble organic ingredients in water. In practical detergent and cleaner systems, it helps surfactants, fragrance components, dyes, and organic additives remain distributed instead of forming haze, gel phases, or separate layers.`,
      },
      {
        heading: "Why structure matters",
        id: "structure",
        body: `The sulfonate group gives water solubility, while the aromatic alkyl portion interacts with hydrophobic domains. This balance gives ${p.shortName} its coupling effect. The result is not the same as a primary surfactant; hydrotropes usually do not provide the main cleaning action, but they make the whole surfactant system easier to formulate.`,
      },
      {
        heading: "Performance in real products",
        id: "performance",
        body: `In ${p.primaryUse}, ${p.name} is used to tune clarity, viscosity, cold-temperature stability, and processing behavior. The optimum dosage depends on surfactant type, electrolyte concentration, pH, fragrance level, and active matter target.`,
      },
      {
        heading: "Research questions formulators should test",
        id: "research-questions",
        body: `Useful research work compares ${p.name} across dosage ladders, surfactant ratios, storage temperatures, and electrolyte loads. The strongest formulation decision is based on cloud point, viscosity, phase behavior, and cost per stable batch rather than a single pass-fail clarity observation.`,
      },
    ],
    bullets: (p) => [
      `${p.name} acts as a hydrotrope, coupling agent, and solubilizer`,
      "It supports clarity and phase stability in surfactant-rich water systems",
      "Dosage should be optimized against the full formula",
      "Cloud point and viscosity are useful performance markers",
      `Compare with ${p.pairedName} when active content or process route changes`,
    ],
    quote: (p) =>
      `"${p.name} is best understood as a formulation enabler: it lets surfactants and organic ingredients coexist in water with fewer stability problems."`,
  },
  {
    suffix: "cloud-point-viscosity-stability",
    category: "Research Guides",
    title: (p) => `${p.name} for Cloud Point, Viscosity and Phase Stability`,
    excerpt: (p) =>
      `Technical guide to using ${p.name} for cloud-point depression, viscosity control, gel prevention, and phase-stable detergent systems.`,
    sections: (p) => [
      {
        heading: "Cloud point control",
        id: "cloud-point",
        body: `${p.name} can help lower or control the cloud point of surfactant systems by improving compatibility between water and hydrophobic formulation components. This is especially useful where finished products must remain clear during cold warehousing or transport.`,
      },
      {
        heading: "Viscosity behavior",
        id: "viscosity",
        body: `Hydrotropes can reduce excessive viscosity in high-active formulations by disrupting gel structures and improving ingredient distribution. For ${p.shortName}, viscosity response should be measured across dosage because too little hydrotrope may leave gel formation unresolved while excessive dosage may dilute performance economics.`,
      },
      {
        heading: "Phase stability testing",
        id: "phase-stability",
        body: `A good stability screen includes ambient, cold, elevated-temperature, and freeze-thaw observations. ${p.name} should be tested with the final surfactant package, salts, fragrance, dye, preservative, and pH adjuster because each can change the stability window.`,
      },
      {
        heading: "Interpreting results",
        id: "interpreting-results",
        body: `The best hydrotrope dosage is the lowest level that delivers repeatable clarity, acceptable viscosity, and stable appearance across expected storage conditions. Researchers should record both immediate clarity and post-aging behavior before approving production dosage.`,
      },
    ],
    bullets: (p) => [
      "Measure cloud point and viscosity across a dosage ladder",
      "Include cold, warm, and freeze-thaw storage tests",
      "Test with real fragrance, dye, preservative, and electrolyte levels",
      "Select the lowest stable dosage for cost control",
      `${p.name} is especially relevant for ${p.primaryUse}`,
    ],
    quote: (p) =>
      `"Cloud point and viscosity data turn ${p.name} selection from guesswork into a repeatable formulation decision."`,
  },
  {
    suffix: "vs-other-hydrotropes",
    category: "Research Guides",
    title: (p) => `${p.name} vs Other Hydrotropes: SCS, SXS, STS and Urea Compared`,
    excerpt: (p) =>
      `Comparison of ${p.name} with common hydrotropes such as SCS, SXS, sodium toluene sulfonate, urea, and glycols.`,
    sections: (p) => [
      {
        heading: "Why hydrotropes are compared",
        id: "why-compare",
        body: `Formulators compare hydrotropes because small chemistry differences can affect clarity, electrolyte tolerance, viscosity, odor, and cost. ${p.name} should be evaluated beside SCS, SXS, sodium toluene sulfonate, urea, and glycols only after defining the target formulation problem.`,
      },
      {
        heading: "SCS and SXS positioning",
        id: "scs-sxs",
        body: `Sodium Cumene Sulfonate and Sodium Xylene Sulfonate are both aromatic sulfonate hydrotropes, but they are not identical. Cumene sulfonate is often selected for strong coupling efficiency in nonionic-heavy systems, while xylene sulfonate is often valued for alkaline and electrolyte-rich cleaner stability.`,
      },
      {
        heading: "Comparing with non-aromatic options",
        id: "non-aromatic",
        body: `Urea, glycols, and solvents can sometimes support solubility, but they may change viscosity, odor, flash point, or label requirements. ${p.name} is usually chosen when the formulation needs a dedicated hydrotrope that supports surfactant compatibility without becoming the main solvent system.`,
      },
      {
        heading: "How to run a fair comparison",
        id: "fair-comparison",
        body: `Compare hydrotropes on active basis, dosage, finished-product clarity, cloud point, viscosity, storage stability, and total formula cost. The right choice is the grade that solves the stability problem with the least commercial and processing friction.`,
      },
    ],
    bullets: (p) => [
      "Compare hydrotropes on active basis",
      "Define whether the target problem is cloud point, viscosity, electrolyte tolerance, or solubilization",
      "SCS and SXS can behave differently in the same formula",
      "Non-aromatic alternatives may affect label, odor, or process behavior",
      `${p.name} should be tested against ${p.pairedName} when choosing concentration`,
    ],
    quote: (p) =>
      `"The best hydrotrope is not universal; ${p.name} wins when its chemistry fits the formulation problem better than the alternatives."`,
  },
  {
    suffix: "40-vs-90-active-content",
    category: "Research Guides",
    title: (p) => `${p.name}: 40% Liquid vs 90% Powder Active Content Explained`,
    excerpt: (p) =>
      `Research-led explanation of how active content changes hydrotrope handling, dilution, freight economics, and formulation design for ${p.name}.`,
    sections: (p) => [
      {
        heading: "Active content changes the operating model",
        id: "active-content",
        body: `${p.name} at ${p.active} active should be understood in relation to its paired grade ${p.pairedName}. Liquid grades simplify dosing and blending; powder grades reduce shipped water and can improve freight economics on long lanes. The chemistry may be related, but the plant workflow changes.`,
      },
      {
        heading: "Liquid-grade advantages",
        id: "liquid-advantages",
        body: `40% liquid hydrotropes are often easier for cold blending, pump transfer, and rapid production. They are useful where plants want minimal pre-dissolution steps and predictable liquid handling. The tradeoff is higher freight and storage per kg active because water is shipped with the product.`,
      },
      {
        heading: "Powder-grade advantages",
        id: "powder-advantages",
        body: `90% powder hydrotropes are attractive when buyers want compact storage, lower water freight, and the flexibility to dissolve on-site. The tradeoff is that plants need proper powder handling, humidity control, and dissolution procedures to avoid lumps or inconsistent make-down concentration.`,
      },
      {
        heading: "How to choose",
        id: "how-to-choose",
        body: `The right grade depends on lane distance, plant equipment, batch size, water balance, labor, and desired processing speed. A fair analysis compares cost per kg active after freight and the operational cost of dilution or handling.`,
      },
    ],
    bullets: (p) => [
      "40% liquids are easier for pour-and-blend production",
      "90% powders reduce shipped water and storage volume",
      "Compare cost per kg active after freight",
      "Include dissolution labor and process equipment in the decision",
      `${p.name} should be benchmarked with ${p.pairedName}`,
    ],
    quote: (p) =>
      `"Active content is not just a specification line for ${p.name}; it changes freight, storage, dilution, and production workflow."`,
  },
  {
    suffix: "applications-detergent-agrochemical-personal-care",
    category: "Research Guides",
    title: (p) => `${p.name} Applications in Detergent, Agrochemical and Personal Care Formulas`,
    excerpt: (p) =>
      `Application research guide for ${p.name} across detergent, cleaner, agrochemical, personal care, and industrial formulation systems.`,
    sections: (p) => [
      {
        heading: "Detergents and cleaners",
        id: "detergents-cleaners",
        body: `${p.name} is used in detergent and cleaner systems to improve solubility, reduce haze, control viscosity, and support stable high-active formulations. It is especially useful when builders, surfactants, fragrances, and electrolytes create compatibility pressure.`,
      },
      {
        heading: "Agrochemical formulations",
        id: "agrochemical",
        body: `In agrochemical EC, SL, and dispersible systems, hydrotropes can improve compatibility between actives, surfactants, and aqueous phases. ${p.shortName} should be screened for active ingredient compatibility, storage behavior, and tank-mix stability before commercial approval.`,
      },
      {
        heading: "Personal care and specialty uses",
        id: "personal-care",
        body: `In personal care and specialty formulations, ${p.name} may support clarity and viscosity control in surfactant-rich systems. Suitability depends on local regulatory requirements, impurity profile, odor, color, and the intended claim set for the finished product.`,
      },
      {
        heading: "Industrial formulation logic",
        id: "industrial-logic",
        body: `Across applications, the role of ${p.name} is to make the water-based formulation more robust. The same chemistry can solve different problems: fragrance solubilization in one formula, gel prevention in another, and electrolyte tolerance in a third.`,
      },
    ],
    bullets: (p) => [
      `${p.name} supports ${p.primaryUse}`,
      "Application testing should include actual surfactants and additives",
      "Agrochemical use requires compatibility and storage screening",
      "Personal care use depends on quality and regulatory fit",
      "Hydrotrope dosage should be optimized for each formula family",
    ],
    quote: (p) =>
      `"${p.name} creates value when it is matched to a real formulation constraint, not when it is added as a generic ingredient."`,
  },
];

const allTopics = [...buyingTopics, ...researchTopics];

function makeSlug(product: HydrotropeProduct, topic: HydrotropeTopic) {
  return `${product.slug}-${topic.suffix}`;
}

function makeArticle(product: HydrotropeProduct, topic: HydrotropeTopic): BlogEntry {
  const image = topic.category === "Buying Guides" ? IMG_BUYING : IMG_RESEARCH;
  return {
    title: topic.title(product),
    date: "Apr 28, 2026",
    lastUpdated: "Apr 28, 2026",
    category: topic.category,
    image,
    imageAlt: `${topic.title(product)} - ${product.shortName} hydrotrope guide`,
    excerpt: topic.excerpt(product),
    author: AUTHOR.name,
    authorCredentials: AUTHOR.creds,
    sections: topic.sections(product),
    bullets: topic.bullets(product),
    quote: topic.quote(product),
    closing: `Vasudev Chemo Pharma manufactures ${product.name} (${product.shortName}, CAS ${product.cas}) for detergent, cleaner, agrochemical, personal care, and industrial formulation buyers. Review the product page, compare the paired grade, and contact the team for sample support, COA, SDS, TDS, packaging details, and current bulk pricing.`,
    internalLinks: [
      { text: `${product.name} product page`, href: `/product/${product.slug}` },
      { text: `${product.pairedName} paired concentration`, href: `/product/${product.pairedSlug}` },
      { text: "Hydrotropes pillar guide", href: "/hydrotropes" },
      { text: "All products catalog", href: "/product" },
      { text: "Request a quotation", href: `/contact?product=${product.slug}` },
    ],
    externalLinks: [],
  };
}

export const hydrotropeArticlesData: Record<string, BlogEntry> = Object.fromEntries(
  products.flatMap((product) =>
    allTopics.map((topic) => {
      const slug = makeSlug(product, topic);
      return [slug, makeArticle(product, topic)];
    })
  )
);

export const hydrotropeBlogListItems: HydrotropeBlogListItem[] = products.flatMap((product) =>
  allTopics.map((topic) => {
    const slug = makeSlug(product, topic);
    const article = hydrotropeArticlesData[slug];
    return {
    slug: makeSlug(product, topic),
      title: article.title,
      category: article.category,
      date: article.date,
      image: article.image,
      imageAlt: article.imageAlt,
    };
  })
);

export const hydrotropeProductArticleLinks: Record<
  string,
  { buying: { text: string; href: string }[]; research: { text: string; href: string }[] }
> = Object.fromEntries(
  products.map((product) => [
    product.slug,
    {
      buying: buyingTopics.map((topic) => ({
        text: topic.title(product),
        href: `/blog/${makeSlug(product, topic)}`,
      })),
      research: researchTopics.map((topic) => ({
        text: topic.title(product),
        href: `/blog/${makeSlug(product, topic)}`,
      })),
    },
  ])
);

function text(value: string, bold = false) {
  return {
    type: "text",
    version: 1,
    text: value,
    detail: 0,
    format: bold ? 1 : 0,
    mode: "normal",
    style: "",
  };
}

const lineBreak = { type: "linebreak", version: 1 };

function paragraph(...children: SerializedLexicalNode[]) {
  return {
    type: "paragraph",
    version: 1,
    children,
    direction: null,
    format: "" as const,
    indent: 0,
    textFormat: 0,
    textStyle: "",
  };
}

function body(...paragraphs: ReturnType<typeof paragraph>[]): SerializedEditorState {
  return {
    root: {
      type: "root",
      version: 1,
      children: paragraphs,
      direction: null,
      format: "",
      indent: 0,
    },
  };
}

function numberedPoint(label: string, description: string) {
  return paragraph(text(label, true), lineBreak, text(description));
}

const website = {
  type: "link",
  version: 3,
  children: [text("www.vasudevchemopharma.com")],
  direction: null,
  format: "",
  indent: 0,
  fields: {
    linkType: "custom",
    url: "http://www.vasudevchemopharma.com",
    newTab: false,
  },
};

export const sxsArticlesData: Record<string, BlogEntry> = {
  "sodium-xylene-sulfonate-sxs-detergent-home-care": {
    title:
      "Sodium Xylene Sulfhonate (SXS): A Versatile Hydrotrope for Detergent and Home Care Formulations",
    metaTitle: "Sodium Xylene Sulfhonate (SXS) for Detergents and Home Care",
    metaDescription:
      "Learn how Sodium Xylene Sulfhonate (SXS) supports solubility, ingredient compatibility, and formulation stability in detergents and home care products.",
    date: "Dec 16, 2026",
    lastUpdated: "Dec 16, 2026",
    category: "Specialty Chemicals",
    image:
      "https://atjtpw4vvodv5rtp.public.blob.vercel-storage.com/Blogs/sodium-xylene-sulfonate.png",
    imageAlt: "Sodium Xylene Sulfhonate (SXS) for detergent and home care formulations",
    excerpt:
      "Sodium Xylene Sulfhonate (SXS) helps improve ingredient solubility and stability in detergents and home care products.",
    author: AUTHOR.name,
    authorCredentials: AUTHOR.creds,
    sections: [
      {
        // The source introduction has no heading and needs rich-text formatting.
        heading: "",
        id: "introduction",
        body: body(
          paragraph(text("In today's growing cleaning and home care industry, selecting the right chemical ingredients plays an important role in developing effective, stable, and high-quality cleaning products. From laundry detergents to dishwashing liquids, manufacturers require specialised ingredients that help improve formulation performance and product consistency.")),
          paragraph(
            text("Sodium Xylene Sulfhonate (SXS)", true),
            text(", commonly known as Sodium Xylene Sulfonate, is a widely used hydrotrope in detergent, cleaning, and home care formulations. It helps improve the solubility and compatibility of different ingredients, supporting the development of stable and efficient cleaning products."),
          ),
          paragraph(
            text("At "),
            text("Vasudev Chemo Pharma", true),
            text(", we provide versatile chemical solutions designed to support the evolving requirements of detergent manufacturers and industrial cleaning applications."),
          ),
        ),
      },
      {
        heading: "What is Sodium Xylene Sulfhonate (SXS)?",
        id: "what-is-sodium-xylene-sulfhonate",
        body: body(
          paragraph(text("Sodium Xylene Sulfhonate (SXS) is an anionic hydrotrope commonly used in liquid detergent and cleaning formulations. Its primary function is to improve the solubility of certain ingredients and help maintain formulation stability.")),
          paragraph(text("In cleaning products containing surfactants and other formulation components, SXS helps reduce formulation challenges such as ingredient separation and compatibility issues. It also supports the development of liquid cleaning products with consistent appearance and performance.")),
          paragraph(text("Due to these properties, Sodium Xylene Sulfonate is an important ingredient in various household and industrial cleaning formulations.")),
        ),
      },
      {
        heading: "Key Applications of Sodium Xylene Sulfhonate",
        id: "key-applications-of-sodium-xylene-sulfhonate",
        body: body(
          paragraph(text("Sodium Xylene Sulfhonate offers multiple formulation benefits across different cleaning and home care applications.")),
          numberedPoint(
            "1. Laundry Detergents",
            "SXS is widely used in liquid laundry detergent formulations to improve ingredient compatibility and support formulation stability. It helps manufacturers develop consistent liquid detergent products.",
          ),
          numberedPoint(
            "2. Dishwashing Liquids",
            "In dishwashing liquid formulations, SXS acts as a hydrotrope that helps improve the solubility of formulation ingredients and maintain product consistency.",
          ),
          numberedPoint(
            "3. Multipurpose Cleaners",
            "SXS is suitable for multipurpose cleaning formulations designed for everyday household and commercial cleaning requirements. It supports stable liquid formulations containing different cleaning ingredients.",
          ),
          numberedPoint(
            "4. Surface Care Products",
            "It is used in various surface cleaning products to help maintain formulation uniformity and improve ingredient compatibility.",
          ),
          numberedPoint(
            "5. Improved Formulation Stability",
            "One of the major advantages of Sodium Xylene Sulfhonate is its ability to support formulation stability by helping solubilise certain ingredients and minimise compatibility-related formulation issues.",
          ),
          numberedPoint(
            "6. Efficient Cleaning Formulations",
            "By supporting the solubility and distribution of formulation ingredients, SXS helps manufacturers develop effective and consistent cleaning products.",
          ),
        ),
      },
      {
        heading: "Why is Sodium Xylene Sulfhonate Important in the Detergent Industry?",
        id: "sodium-xylene-sulfhonate-in-the-detergent-industry",
        body: body(
          paragraph(text("The detergent and home care industry continuously demands products that deliver consistent quality, reliable performance, and formulation stability.")),
          paragraph(text("Sodium Xylene Sulfhonate plays an important role in meeting these formulation requirements. Its hydrotropic properties make it useful in liquid cleaning products where ingredient solubility and compatibility are essential.")),
          paragraph(text("For detergent manufacturers, incorporating suitable hydrotropes such as SXS can help simplify formulation development and support the production of high-quality cleaning solutions.")),
        ),
      },
      {
        heading: "Why Choose Vasudev Chemo Pharma?",
        id: "why-choose-vasudev-chemo-pharma",
        body: body(
          paragraph(
            text("At "),
            text("Vasudev Chemo Pharma", true),
            text(", we are committed to delivering dependable chemical solutions for modern industrial and home care applications."),
          ),
          paragraph(text("We understand the importance of product consistency, quality, and customer satisfaction in the chemical manufacturing industry. Our focus is to support detergent and home care manufacturers with suitable chemical products for their formulation requirements.")),
          paragraph(text("Whether you are manufacturing laundry detergents, dishwashing liquids, multipurpose cleaners, or surface care products, we aim to provide chemical solutions that support your business needs.")),
        ),
      },
      {
        heading: "Get in Touch with Vasudev Chemo Pharma",
        id: "get-in-touch-with-vasudev-chemo-pharma",
        body: body(
          paragraph(
            text("Looking for "),
            text("Sodium Xylene Sulfhonate (SXS)", true),
            text(" for your detergent or home care formulations?"),
          ),
          paragraph(text("Connect with Vasudev Chemo Pharma to learn more about our chemical solutions and discuss your industrial requirements.")),
          paragraph(text("Contact Us:", true)),
          paragraph(
            text("📞 Contact: +91 9898837713"),
            lineBreak,
            text("📧 Email: sales@vasudevchemopharma.com"),
            lineBreak,
            text("🌐 Website: "),
            website,
          ),
          paragraph(text("Vasudev Chemo Pharma – Chemistry for a Cleaner Tomorrow!", true)),
        ),
      },
    ],
    bullets: [],
    quote: "",
    closing: "",
    internalLinks: [],
    externalLinks: [],
  },
};

export const sxsBlogListItems: HydrotropeBlogListItem[] = Object.entries(
  sxsArticlesData,
).map(([slug, blog]) => ({
  slug,
  title: blog.title,
  category: blog.category,
  date: blog.date,
  image: blog.image,
  imageAlt: blog.imageAlt,
}));
