import type { HireFaqItem } from "./hireDevelopers";

export interface AboutReason {
  num: string;
  title: string;
  description: string;
}

export interface AboutServiceCard {
  num: string;
  title: string;
  description: string;
  href: string;
}

export const ABOUT_HERO = {
  eyebrow: "ABOUT TECHFORBS",
  titlePrefix: "We provide perfect IT Solutions for any",
  titleAccent: "Business & Startups",
  description:
    "TechForbs specializes in web and E-commerce solutions, web optimization, and more for startups and established businesses.",
  ctaLabel: "Let's connect",
  ctaHref: "#contact-section",
};

export const ABOUT_PHILOSOPHY = {
  label: "TECHFORBS' PHILOSOPHY",
  headingPrefix: "Dedicated to delivering",
  headingCircled: "excellence",
  headingSuffix: "and client growth",
  body:
    "As an exceptional IT company, we are not only focused on delivering outstanding results but also dedicated to the growth of our clients who rely on us for their technological needs. Over the years, we have earned the trust and loyalty of our clients through our commitment to excellence and exceptional service. Our developers maintain the highest web standards to ensure that your site not only meets your expectations but exceeds them.",
};

export const ABOUT_TOP_REASONS = {
  label: "TOP REASONS",
  heading: "Why choose TechForbs for your business needs?",
  items: [
    {
      num: "01",
      title: "Customer-centric approach",
      description:
        "We tailor every architecture and user experience around your specific goals, keeping customer satisfaction at the heart of every engagement.",
    },
    {
      num: "02",
      title: "Affordable Price",
      description:
        "Transparent engagement models structured to deliver senior engineering quality with predictable value for startups and scaling enterprises alike.",
    },
    {
      num: "03",
      title: "Quality-driven",
      description:
        "Our developers maintain the highest web standards across clean code, performance optimization, security, and scalability so every launch exceeds expectations.",
    },
  ] satisfies AboutReason[],
};

export const ABOUT_STATS = [
  { value: "14+", label: "Years of Experience" },
  { value: "100+", label: "Trusted Companies" },
  { value: "50+", label: "Projects Delivered" },
  { value: "98%", label: "Client Retention Rate" },
];

export const ABOUT_SERVICES = {
  label: "OUR SERVICES",
  heading: "Full-spectrum digital capabilities",
  description:
    "A trusted IT services provider offering tailored solutions in WordPress, PHP, React JS, web design, SEO, and more. With over 14 years of experience, we excel in delivering high-quality results that meet the unique needs of businesses, earning them a strong reputation in the industry.",
  items: [
    {
      num: "01",
      title: "IT Consultation",
      description:
        "Our expert strategic recommendations and guidance to optimize your technology infrastructure and drive business success.",
      href: "/services/it-consultation",
    },
    {
      num: "02",
      title: "Website Development",
      description:
        "Our website development service delivers tailor-made websites that captivate users, enhance online presence, and drive business growth.",
      href: "/services/web-development",
    },
    {
      num: "03",
      title: "Ecommerce Solutions",
      description:
        "We leverage our expertise with WooCommerce and Shopify to create robust and user-friendly online stores with seamless selling experiences.",
      href: "/services/ecommerce-development",
    },
  ] satisfies AboutServiceCard[],
};

export const ABOUT_CULTURE = {
  label: "WHO WE ARE",
  heading: "Integrity, transparency, and craft in every sprint",
  narrative:
    "Our team consists of passionate and experienced professionals with diverse skills in web development, design, digital marketing, and more. We work collaboratively to ensure that every project we undertake meets the highest standards of quality and innovation.",
  values: [
    "Integrity & Transparency",
    "Custom-Tailored Architecture",
    "Highest Web Standards",
    "Long-Term Client Partnerships",
  ],
  capabilities: [
    "Shopify & Shopify Plus",
    "WordPress & WooCommerce",
    "PHP & Laravel",
    "React & Next.js",
    "UI/UX Product Design",
    "Core Web Vitals & SEO",
  ],
};

export const ABOUT_FAQS: HireFaqItem[] = [
  {
    question: "What is TechForbs, and what do you do?",
    answer:
      "TechForbs is a trusted IT services provider offering tailored solutions in WordPress, WooCommerce, Shopify, PHP, React JS, UI/UX design, web design, Web Optimization, Digital Marketing, SEO, and more. With over 14 years of experience, we excel in delivering high-quality results that meet the unique needs of businesses, earning them a strong reputation in the industry.",
  },
  {
    question: "How long has TechForbs been in the IT industry?",
    answer:
      "TechForbs has been in the IT industry for over 14 years. During this time, we have successfully completed numerous projects and gained valuable expertise in various technologies and domains.",
  },
  {
    question: "What makes TechForbs different from other IT services providers?",
    answer:
      "At TechForbs, we take pride in our personalized approach to each project. We understand that every business is unique, and we tailor our solutions to meet your specific requirements. Our team of highly skilled professionals is dedicated to delivering exceptional results and providing top-notch customer service.",
  },
  {
    question: "What types of businesses does TechForbs serve?",
    answer:
      "TechForbs serves businesses of all sizes and industries. Whether you are a small startup, a medium-sized company, or a large enterprise, we have the expertise and resources to cater to your IT needs effectively.",
  },
  {
    question: "Can you tell me more about the team behind TechForbs?",
    answer:
      "Our team consists of passionate and experienced professionals with diverse skills in web development, design, digital marketing, and more. We work collaboratively to ensure that every project we undertake meets the highest standards of quality and innovation.",
  },
  {
    question: "What are the core values of TechForbs?",
    answer:
      "TechForbs is committed to integrity, transparency, and excellence in everything we do. We believe in building long-lasting relationships with our clients based on trust and mutual success.",
  },
  {
    question: "Does TechForbs focus on customer satisfaction?",
    answer:
      "Absolutely! Customer satisfaction is at the heart of our company's philosophy. We go the extra mile to understand your business goals and deliver solutions that not only meet your expectations but exceed them.",
  },
  {
    question: "Can I see examples of projects TechForbs has worked on?",
    answer:
      "Yes, we are proud to showcase our portfolio of past projects on our website. You can explore various case studies and examples to see the kind of work we have delivered for our clients.",
  },
  {
    question: "How can I get in touch with TechForbs for my IT needs?",
    answer:
      "To get in touch with TechForbs, you can visit our Contact Us section below or reach out to us via email or phone. Our team will be happy to discuss your project requirements and provide you with a tailored solution.",
  },
];
