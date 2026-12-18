import type { SerializedEditorState, SerializedLexicalNode } from "@payloadcms/richtext-lexical/lexical";
import type { BlogEntry } from "./seo-blog-data";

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
    url: "https://www.vasudevchemopharma.com",
    newTab: false,
  },
};

// Client-supplied copy from blog.docx. The excerpt field renders the introduction.
export const meaTriazine30ArticlesData: Record<string, BlogEntry> = {
  "mea-triazine-30-h2s-scavenger": {
    title:
      "MEA Triazine 78% H2S Scavenger: Effective Hydrogen Sulphide Control for Oil & Gas Operations",
    metaTitle: "MEA Triazine 78% H2S Scavenger for Oil & Gas Operations",
    metaDescription:
      "Explore how MEA Triazine 78% H2S Scavenger helps control hydrogen sulphide in oilfield operations, gas processing facilities, and industrial gas treatment.",
    date: "Dec 15, 2026",
    lastUpdated: "Dec 15, 2026",
    category: "H2S Scavengers",
    image:
      "https://atjtpw4vvodv5rtp.public.blob.vercel-storage.com/Blogs/mea-triazine-30",
    imageAlt: "Oil and gas facilities for hydrogen sulphide treatment applications",
    excerpt: [
      "In the oil and gas industry, effective hydrogen sulphide (H₂S) removal is essential for maintaining safer, more reliable, and efficient industrial operations. Hydrogen sulphide is a naturally occurring toxic and corrosive gas that can create significant challenges during gas processing, oilfield operations, and industrial treatment processes.",
      "Vasudev Chemo Pharma introduces MEA Triazine 78% H2S Scavenger, a chemical solution designed for hydrogen sulphide scavenging applications across the oil and gas sector.",
    ].join("\n\n"),
    author: "Vasudev Chemo Pharma",
    authorCredentials: "",
    sections: [
      {
        heading: "What is MEA Triazine 78% H2S Scavenger?",
        id: "what-is-mea-triazine-30",
        body: body(
          paragraph(text("MEA Triazine 78% H2S Scavenger is a chemical formulation used to remove hydrogen sulphide (H₂S) from gas and hydrocarbon streams. MEA Triazine-based scavengers are widely used in oilfield and gas treatment applications to help control H₂S levels and support operational safety.")),
          paragraph(text("By helping reduce hydrogen sulphide content in treated streams, this solution supports effective gas treatment processes and helps address challenges associated with H₂S exposure and corrosion in industrial environments.")),
        ),
      },
      {
        heading: "Key Applications and Benefits of MEA Triazine 78% H2S Scavenger",
        id: "key-applications-and-benefits",
        body: body(
          paragraph(text("MEA Triazine 78% H2S Scavenger is suitable for various industrial applications where hydrogen sulphide control is required.")),
          numberedPoint(
            "1. Effective Hydrogen Sulphide (H₂S) Control",
            "Designed for H₂S scavenging applications, MEA Triazine helps reduce hydrogen sulphide content in suitable gas and hydrocarbon streams.",
          ),
          numberedPoint(
            "2. Oil & Gas Treatment Applications",
            "Suitable for use in oilfield operations, gas processing facilities, and other oil and gas treatment processes where H₂S management is important.",
          ),
          numberedPoint(
            "3. Supports Industrial Gas Treatment",
            "Helps address hydrogen sulphide removal requirements in industrial gas treatment applications, contributing to improved process management.",
          ),
          numberedPoint(
            "4. Helps Manage Corrosion-Related Challenges",
            "By reducing H₂S levels in treated streams, scavenging can help manage risks associated with hydrogen sulphide-related corrosion, depending on process conditions.",
          ),
          numberedPoint(
            "5. Supports Safer Industrial Operations",
            "Effective H₂S management is an important part of industrial safety practices. MEA Triazine-based scavengers can support operational risk management when used with appropriate monitoring and safety procedures.",
          ),
        ),
      },
      {
        heading: "Why Choose Vasudev Chemo Pharma?",
        id: "why-choose-vasudev-chemo-pharma",
        body: body(
          paragraph(
            text("At "),
            text("Vasudev Chemo Pharma", true),
            text(", we focus on providing chemical solutions designed to meet the requirements of demanding industrial applications."),
          ),
          paragraph(text("Our commitment to quality, product consistency, and customer-focused solutions makes us a trusted partner for businesses seeking industrial chemical products for specialised applications.")),
          paragraph(text("Whether you require chemical solutions for oilfield operations, gas treatment, or industrial processes, our team is ready to assist with your product enquiries.")),
        ),
      },
      {
        heading: "Explore MEA Triazine 78% H2S Scavenger",
        id: "explore-mea-triazine-30",
        body: body(
          paragraph(text("Looking for an effective chemical solution for hydrogen sulphide control in oil and gas operations?")),
          paragraph(
            text("Connect with Vasudev Chemo Pharma to learn more about our "),
            text("MEA Triazine 78% H2S Scavenger", true),
            text(" and its suitability for your industrial requirements."),
          ),
          paragraph(text("Contact Us for Product Enquiries and Business Opportunities:", true)),
          paragraph(
            text("🌐 Website: "),
            website,
            lineBreak,
            text("📧 Email: sales@vasudevchemopharma.com"),
            lineBreak,
            text("📞 Contact: +91 9898837713"),
          ),
          paragraph(text("Vasudev Chemo Pharma – Chemistry for a Better Tomorrow.", true)),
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

export const meaTriazine30BlogListItems = Object.entries(
  meaTriazine30ArticlesData,
).map(([slug, blog]) => ({
  slug,
  title: blog.title,
  category: blog.category,
  date: blog.date,
  image: blog.image,
  imageAlt: blog.imageAlt,
}));
