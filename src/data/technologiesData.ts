import type { TechEcosystemItem } from "./siteData";
import type { FaqItem } from "@/components/faq/FaqSection";

export interface TechnologyFeatureItem {
  title: string;
  description: string;
}

export interface TechnologyPageConfig {
  slug: string;
  meta: {
    title: string;
    description: string;
  };
  hero: {
    bg: string;
    circleIndex: number;
    title: string;
    lines: [string, string];
    description: string;
    ctaLabel: string;
  };
  services: {
    items: TechnologyFeatureItem[];
  };
  benefits: {
    title: string;
    colorWordsIndex: string;
    ctaLabel: string;
    items: TechnologyFeatureItem[];
  };
  ecosystem: {
    title: string;
    items: TechEcosystemItem[];
  };
  ctaBanner: {
    titlePrefix: string;
    titleAccent: string;
    title: string;
    ctaLabel: string;
  };
  faqs: FaqItem[];
}

export const TECHNOLOGIES_PAGES_DATA: Record<string, TechnologyPageConfig> = {
  "drupal": {
    "slug": "drupal",
    "meta": {
      "title": "Enterprise Drupal Development Services | TechForbs",
      "description": "Architect high-security digital platforms, decoupled Drupal CMS, and enterprise content systems engineered for performance and scalability by TechForbs."
    },
    "hero": {
      "bg": "/images/technologies/666b014ad7b5c3afc1f26d6e_php-min.webp",
      "circleIndex": 5,
      "title": "Engineer high-security portals with Drupal architecture",
      "description": "Transform complex business requirements into scalable digital products using one of the world's most versatile programming languages. TechForbs delivers sensational results with streamlined management and technical excellence.",
      "ctaLabel": "Get guidance",
      "lines": [
        "Engineer high-security portals",
        "with Drupal architecture"
      ]
    },
    "services": {
      "items": [
        {
          "title": "Enterprise Drupal 10/11 Portal Development",
          "description": "Translating your business goals into powerful technical solutions while you focus on core operations and market strategy."
        },
        {
          "title": "Decoupled & Headless Drupal Platforms",
          "description": "Expanding your project team with seasoned PHP specialists who adapt quickly to your internal policies and development workflows."
        },
        {
          "title": "Milestone delegation",
          "description": "Entrusting our team with specific stages or narrow-focused tasks while maintaining your in-house team's productivity and focus."
        },
        {
          "title": "Plugin & extension development",
          "description": "Creating custom PHP plugins that extend existing functionality without disrupting your current architecture or business processes."
        }
      ]
    },
    "benefits": {
      "title": "We build for reliability and performance",
      "colorWordsIndex": "3,5",
      "ctaLabel": "Get expert advice",
      "items": [
        {
          "title": "Market-driven approach",
          "description": "Comprehensive research of competitive solutions and target audience needs before development."
        },
        {
          "title": "Accelerated delivery",
          "description": "Streamlined management that reduces time-to-market without compromising quality."
        },
        {
          "title": "Modular architecture",
          "description": "Building scalable solutions with independent, thoroughly tested modules for maximum reliability."
        },
        {
          "title": "Enterprise-grade stability",
          "description": "Developing systems that withstand high loads and ensure uninterrupted operation of mission-critical processes."
        }
      ]
    },
    "ecosystem": {
      "title": "Drupal ecosystem we work with",
      "items": [
        {
          "name": "Drupal",
          "icon": "/images/ui/drupal.svg",
          "alt": "Drupal CMS logo",
          "href": "/technologies/drupal"
        },
        {
          "name": "PHP",
          "icon": "/images/ui/6613b9a8135ca957aa3d95c4_php.svg",
          "alt": "PHP logo",
          "href": "/technologies/php"
        },
        {
          "name": "Symfony",
          "icon": "/images/technologies/664af70c8e5a8c94412a191b_symphony.svg",
          "alt": "Symfony core logo"
        },
        {
          "name": "Twig",
          "icon": "/images/technologies/664af7f66b51cc0561ab9df2_twig.svg",
          "alt": "Twig templating logo"
        },
        {
          "name": "Composer",
          "icon": "/images/technologies/664af5df4d72a84981f92c16_composer.svg",
          "alt": "Composer logo"
        },
        {
          "name": "MySQL",
          "icon": "/images/technologies/66963d979771a1787630197d_mysql.svg",
          "alt": "MySQL logo"
        },
        {
          "name": "React",
          "icon": "/images/ui/6613b9d1ecb1cc050a0e9b21_react.svg",
          "alt": "Decoupled React logo",
          "href": "/technologies/react"
        }
      ]
    },
    "ctaBanner": {
      "titlePrefix": "Building a secure",
      "titleAccent": "Drupal",
      "title": "enterprise platform?",
      "ctaLabel": "Book a call"
    },
    "faqs": [
      {
        "question": "How does outsourcing to a Drupal development company work?",
        "answer": "When you outsource Drupal development, this process involves transferring individual Drupal development tasks or an entire project to third-party specialists. As a result, you share all the risks with your contractor PHP software development company – in particular, they are usually described in the NDA, which you sign together before starting work."
      },
      {
        "question": "What kind of applications can you build using PHP?",
        "answer": "This programming language can be used to develop a website and any kind of custom web applications or services."
      },
      {
        "question": "What is the difference between PHP and JavaScript?",
        "answer": "JavaScript is used to develop the client side of web solutions, while PHP lays the foundation of their server side."
      },
      {
        "question": "What is a scripting language?",
        "answer": "In a nutshell, it is a language in which all the instructions are interpreted in their individual order at runtime."
      },
      {
        "question": "What are the two types of scripting languages?",
        "answer": "These types are server-side and client-side languages."
      },
      {
        "question": "What should I look for when choosing a PHP web development company for a project?",
        "answer": "When you choose a Drupal development company, you need to first analyze its portfolio and expertise to make sure that your future contractor has relevant experience in your business niche and has already worked on projects identical to yours. Also, don’t forget to check if the cooperation models offered by this company meet your individual requirements, standards, and expectations."
      },
      {
        "question": "How fast can I hire TechForbs PHP agency’s nearshore talents?",
        "answer": "When you outsource PHP programmer, most companies are able to provide you with specialists who fully meet your requirements within a couple of weeks. However, the size of the nearby talent pool also plays an important role in the speed of filling your vacancies."
      },
      {
        "question": "How will I be able to maintain and update my project once it’s over?",
        "answer": "As for cooperation with our PHP website development company, we always provide post-release support for the projects we have worked on. This support consists of troubleshooting technical problems, as well as expanding existing functionality and developing updates."
      }
    ]
  },
  "laravel": {
    "slug": "laravel",
    "meta": {
      "title": "Laravel Development Services | SaaS & APIs | TechForbs",
      "description": "Scale your business with enterprise Laravel development, high-throughput REST/GraphQL APIs, microservices, and robust cloud applications by TechForbs."
    },
    "hero": {
      "bg": "/images/technologies/666b014ad7b5c3afc1f26d6e_php-min.webp",
      "circleIndex": 5,
      "title": "Build scalable enterprise systems with Laravel engineering",
      "description": "Transform complex business requirements into scalable digital products using one of the world's most versatile programming languages. TechForbs delivers sensational results with streamlined management and technical excellence.",
      "ctaLabel": "Get guidance",
      "lines": [
        "Build scalable enterprise systems",
        "with Laravel engineering"
      ]
    },
    "services": {
      "items": [
        {
          "title": "Custom Laravel & SaaS Development",
          "description": "Translating your business goals into powerful technical solutions while you focus on core operations and market strategy."
        },
        {
          "title": "Dedicated Laravel Outstaffing & Squads",
          "description": "Expanding your project team with seasoned PHP specialists who adapt quickly to your internal policies and development workflows."
        },
        {
          "title": "Milestone delegation",
          "description": "Entrusting our team with specific stages or narrow-focused tasks while maintaining your in-house team's productivity and focus."
        },
        {
          "title": "Plugin & extension development",
          "description": "Creating custom PHP plugins that extend existing functionality without disrupting your current architecture or business processes."
        }
      ]
    },
    "benefits": {
      "title": "We build for reliability and performance",
      "colorWordsIndex": "3,5",
      "ctaLabel": "Get expert advice",
      "items": [
        {
          "title": "Market-driven approach",
          "description": "Comprehensive research of competitive solutions and target audience needs before development."
        },
        {
          "title": "Accelerated delivery",
          "description": "Streamlined management that reduces time-to-market without compromising quality."
        },
        {
          "title": "Modular architecture",
          "description": "Building scalable solutions with independent, thoroughly tested modules for maximum reliability."
        },
        {
          "title": "Enterprise-grade stability",
          "description": "Developing systems that withstand high loads and ensure uninterrupted operation of mission-critical processes."
        }
      ]
    },
    "ecosystem": {
      "title": "Laravel ecosystem we work with",
      "items": [
        {
          "name": "Laravel",
          "icon": "/images/ui/laravel.svg",
          "alt": "Laravel logo",
          "href": "/technologies/laravel"
        },
        {
          "name": "PHP",
          "icon": "/images/ui/6613b9a8135ca957aa3d95c4_php.svg",
          "alt": "PHP logo",
          "href": "/technologies/php"
        },
        {
          "name": "Symfony",
          "icon": "/images/technologies/664af70c8e5a8c94412a191b_symphony.svg",
          "alt": "Symfony components logo"
        },
        {
          "name": "Composer",
          "icon": "/images/technologies/664af5df4d72a84981f92c16_composer.svg",
          "alt": "Composer logo"
        },
        {
          "name": "MySQL",
          "icon": "/images/technologies/66963d979771a1787630197d_mysql.svg",
          "alt": "MySQL logo"
        },
        {
          "name": "React",
          "icon": "/images/ui/6613b9d1ecb1cc050a0e9b21_react.svg",
          "alt": "React logo",
          "href": "/technologies/react"
        },
        {
          "name": "Node.js",
          "icon": "/images/ui/6613ba19ecc9cd312295669d_nodevg.svg",
          "alt": "Node.js logo",
          "href": "/technologies/node-js"
        }
      ]
    },
    "ctaBanner": {
      "titlePrefix": "Planning a scalable",
      "titleAccent": "Laravel",
      "title": "web application?",
      "ctaLabel": "Book a call"
    },
    "faqs": [
      {
        "question": "How does outsourcing to a Laravel development company work?",
        "answer": "When you outsource Laravel development, this process involves transferring individual Laravel development tasks or an entire project to third-party specialists. As a result, you share all the risks with your contractor PHP software development company – in particular, they are usually described in the NDA, which you sign together before starting work."
      },
      {
        "question": "What kind of applications can you build using PHP?",
        "answer": "This programming language can be used to develop a website and any kind of custom web applications or services."
      },
      {
        "question": "What is the difference between PHP and JavaScript?",
        "answer": "JavaScript is used to develop the client side of web solutions, while PHP lays the foundation of their server side."
      },
      {
        "question": "What is a scripting language?",
        "answer": "In a nutshell, it is a language in which all the instructions are interpreted in their individual order at runtime."
      },
      {
        "question": "What are the two types of scripting languages?",
        "answer": "These types are server-side and client-side languages."
      },
      {
        "question": "What should I look for when choosing a PHP web development company for a project?",
        "answer": "When you choose a Laravel development company, you need to first analyze its portfolio and expertise to make sure that your future contractor has relevant experience in your business niche and has already worked on projects identical to yours. Also, don’t forget to check if the cooperation models offered by this company meet your individual requirements, standards, and expectations."
      },
      {
        "question": "How fast can I hire TechForbs PHP agency’s nearshore talents?",
        "answer": "When you outsource PHP programmer, most companies are able to provide you with specialists who fully meet your requirements within a couple of weeks. However, the size of the nearby talent pool also plays an important role in the speed of filling your vacancies."
      },
      {
        "question": "How will I be able to maintain and update my project once it’s over?",
        "answer": "As for cooperation with our PHP website development company, we always provide post-release support for the projects we have worked on. This support consists of troubleshooting technical problems, as well as expanding existing functionality and developing updates."
      }
    ]
  },
  "node-js": {
    "slug": "node-js",
    "meta": {
      "title": "Node.js Development Services | Scalable APIs | TechForbs",
      "description": "High-concurrency microservices, real-time architectures, APIs, and scalable backend platforms powered by Node.js and TypeScript."
    },
    "hero": {
      "bg": "/images/technologies/666b014bf6db7fe81ecf4356_node-min.webp",
      "circleIndex": 4,
      "title": "Create high-load applications with Node.js engineering",
      "description": "Leverage one of the most powerful JavaScript runtime environments to create lightning-fast, scalable applications that drive growth. TechForbs delivers optimized solutions with streamlined development and maximum ROI.",
      "ctaLabel": "Get guidance",
      "lines": [
        "Create high-load applications",
        "with Node.js engineering"
      ]
    },
    "services": {
      "items": [
        {
          "title": "Full-cycle development",
          "description": "Guiding your project from requirements to deployment with comprehensive management and risk mitigation."
        },
        {
          "title": "Outstaffing solutions",
          "description": "Expanding your in-house capabilities with remote Node.js engineers who integrate seamlessly with your processes and standards."
        },
        {
          "title": "Task-specific delegation",
          "description": "Handling individual Node.js development tasks to keep your core team focused on their primary responsibilities."
        },
        {
          "title": "Performance optimization",
          "description": "Enhancing existing applications with custom Node.js plugins and extensions without disrupting your architecture."
        }
      ]
    },
    "benefits": {
      "title": "We build for speed and efficiency",
      "colorWordsIndex": "3,5",
      "ctaLabel": "Get expert advice",
      "items": [
        {
          "title": "Business-aligned technology",
          "description": "Matching technical stack with business goals based on industry-specific insights."
        },
        {
          "title": "Resource optimization",
          "description": "Creating profitable cooperation models that meet budget expectations while maintaining excellence."
        },
        {
          "title": "Agile methodology",
          "description": "Regular testing of code modules to reduce time-to-market without compromising quality."
        },
        {
          "title": "Microservices architecture",
          "description": "Designing systems as collections of small, independent services for maximum flexibility."
        }
      ]
    },
    "ecosystem": {
      "title": "Node.js ecosystem we work with",
      "items": [
        {
          "name": "Node.js",
          "icon": "/images/ui/6613ba19ecc9cd312295669d_nodevg.svg",
          "alt": "Node.js logo",
          "href": "/technologies/node-js"
        },
        {
          "name": "Express.js",
          "icon": "/images/technologies/664af8c8588e94bdb28086bb_expressjs.svg",
          "alt": "Express.js logo"
        },
        {
          "name": "Next.js",
          "icon": "/images/technologies/664af3b89152d5738e5297e7_nextJS.svg",
          "alt": "Next.js logo"
        },
        {
          "name": "Socket.io",
          "icon": "/images/technologies/664af8da6b51cc0561ac1117_socketio.svg",
          "alt": "Socket.io logo"
        },
        {
          "name": "MongoDB",
          "icon": "/images/technologies/6ac7a33e2a04f42171ef2b2c_mongodb_original_logo_icon_146424.webp",
          "alt": "MongoDB logo"
        },
        {
          "name": "Sequelize",
          "icon": "/images/technologies/664af92314d5bed4b7e749dc_sequelize.svg",
          "alt": "Sequelize ORM logo"
        },
        {
          "name": "Passport",
          "icon": "/images/technologies/664af93508163e1a774faec0_passport.svg",
          "alt": "Passport auth logo"
        },
        {
          "name": "PM2",
          "icon": "/images/technologies/664af961a0988a838786e054_pm2.svg",
          "alt": "PM2 process manager logo"
        }
      ]
    },
    "ctaBanner": {
      "titlePrefix": "Engineering a fast",
      "titleAccent": "Node.js",
      "title": "API architecture?",
      "ctaLabel": "Book a call"
    },
    "faqs": [
      {
        "question": "How fast can I hire TechForbs Node.js agency’s nearshore talents?",
        "answer": "This parameter depends primarily on the number of specialists with the required list of skills in the nearby talent pool. If we talk specifically about our Node.js development company, most often, hiring takes one to two weeks."
      },
      {
        "question": "Which companies use Node.js for software development?",
        "answer": "The list of companies actively using this tool includes Netflix, NASA, Trello, PayPal, LinkedIn, Walmart, Uber, Twitter, Yahoo, eBay, and GoDaddy."
      },
      {
        "question": "How does outsourcing to a Node.js development company work?",
        "answer": "Outsourcing of Node js development services involves transferring tasks on planning, development, and technical support of your Node.js-based project to your remote contractor. The terms of cooperation are outlined in more detail in the NDA, which you and the hired company will need to sign."
      },
      {
        "question": "What kind of applications can you build using Node js?",
        "answer": "Today, it is widely used for custom web app and website building, as well as for the development of more narrow-focused solutions, such as IoT systems, APIs, real-time chats, real-time collaboration tools, streaming apps, apps based on microservices architecture, wrap-ups, and much more."
      },
      {
        "question": "What are some disadvantages of Node.js?",
        "answer": "While Node.js can be used for projects with complex business logic, it is not the best choice for solutions with long-running computations."
      },
      {
        "question": "What key factors should I consider when selecting a Node JS development company?",
        "answer": "When choosing a Node.js web development company, first, you should define your project requirements and assess the expertise needed from Node.js developers. Then, you have to check your future contractor’s portfolio, its client testimonials and reviews, as well as its industry experience. After these things are clarified, you can conduct a personal interview to understand the company’s culture, discuss your specific requirements, and consider the engagement models the company offers."
      },
      {
        "question": "How does Node.js handle real-time data processing in web development applications?",
        "answer": "Node.js supports a single-threaded event loop that enables it to deal with multiple concurrent client requests in real-time."
      },
      {
        "question": "How will I be able to maintain and update my project once it’s over?",
        "answer": "Once your product or service is available to a wider audience, your Node.js development firm must provide you with ongoing technical support services, as well as take on optimization and scaling tasks to maximize its lifecycle."
      }
    ]
  },
  "php": {
    "slug": "php",
    "meta": {
      "title": "PHP Development Services & Custom Web Apps | TechForbs",
      "description": "Robust, secure, and modern PHP web systems, backend engineering, legacy migration, and custom platform development by TechForbs."
    },
    "hero": {
      "bg": "/images/technologies/666b014ad7b5c3afc1f26d6e_php-min.webp",
      "circleIndex": 5,
      "title": "Develop robust web systems with PHP expertise",
      "description": "Transform complex business requirements into scalable digital products using one of the world's most versatile programming languages. TechForbs delivers sensational results with streamlined management and technical excellence.",
      "ctaLabel": "Get guidance",
      "lines": [
        "Develop robust web systems",
        "with PHP expertise"
      ]
    },
    "services": {
      "items": [
        {
          "title": "Full-cycle web development",
          "description": "Translating your business goals into powerful technical solutions while you focus on core operations and market strategy."
        },
        {
          "title": "Third-party talent involvement",
          "description": "Expanding your project team with seasoned PHP specialists who adapt quickly to your internal policies and development workflows."
        },
        {
          "title": "Milestone delegation",
          "description": "Entrusting our team with specific stages or narrow-focused tasks while maintaining your in-house team's productivity and focus."
        },
        {
          "title": "Plugin & extension development",
          "description": "Creating custom PHP plugins that extend existing functionality without disrupting your current architecture or business processes."
        }
      ]
    },
    "benefits": {
      "title": "We build for reliability and performance",
      "colorWordsIndex": "3,5",
      "ctaLabel": "Get expert advice",
      "items": [
        {
          "title": "Market-driven approach",
          "description": "Comprehensive research of competitive solutions and target audience needs before development."
        },
        {
          "title": "Accelerated delivery",
          "description": "Streamlined management that reduces time-to-market without compromising quality."
        },
        {
          "title": "Modular architecture",
          "description": "Building scalable solutions with independent, thoroughly tested modules for maximum reliability."
        },
        {
          "title": "Enterprise-grade stability",
          "description": "Developing systems that withstand high loads and ensure uninterrupted operation of mission-critical processes."
        }
      ]
    },
    "ecosystem": {
      "title": "PHP ecosystem we work with",
      "items": [
        {
          "name": "PHP",
          "icon": "/images/ui/6613b9a8135ca957aa3d95c4_php.svg",
          "alt": "PHP logo",
          "href": "/technologies/php"
        },
        {
          "name": "Laravel",
          "icon": "/images/ui/laravel.svg",
          "alt": "Laravel logo",
          "href": "/technologies/laravel"
        },
        {
          "name": "Symfony",
          "icon": "/images/technologies/664af70c8e5a8c94412a191b_symphony.svg",
          "alt": "Symfony framework logo"
        },
        {
          "name": "Twig",
          "icon": "/images/technologies/664af7f66b51cc0561ab9df2_twig.svg",
          "alt": "Twig templating logo"
        },
        {
          "name": "Composer",
          "icon": "/images/technologies/664af5df4d72a84981f92c16_composer.svg",
          "alt": "Composer dependency manager logo"
        },
        {
          "name": "WordPress",
          "icon": "/images/ui/666afa6eb6685d452d4d6e53_wp-36-without-filters.svg",
          "alt": "WordPress logo",
          "href": "/technologies/wordpress-development-agency"
        },
        {
          "name": "MySQL",
          "icon": "/images/technologies/66963d979771a1787630197d_mysql.svg",
          "alt": "MySQL logo"
        }
      ]
    },
    "ctaBanner": {
      "titlePrefix": "Modernizing a robust",
      "titleAccent": "PHP",
      "title": "web platform?",
      "ctaLabel": "Book a call"
    },
    "faqs": [
      {
        "question": "How does outsourcing to a PHP development company work?",
        "answer": "When you outsource PHP development, this process involves transferring individual PHP development tasks or an entire project to third-party specialists. As a result, you share all the risks with your contractor PHP software development company – in particular, they are usually described in the NDA, which you sign together before starting work."
      },
      {
        "question": "What kind of applications can you build using PHP?",
        "answer": "This programming language can be used to develop a website and any kind of custom web applications or services."
      },
      {
        "question": "What is the difference between PHP and JavaScript?",
        "answer": "JavaScript is used to develop the client side of web solutions, while PHP lays the foundation of their server side."
      },
      {
        "question": "What is a scripting language?",
        "answer": "In a nutshell, it is a language in which all the instructions are interpreted in their individual order at runtime."
      },
      {
        "question": "What are the two types of scripting languages?",
        "answer": "These types are server-side and client-side languages."
      },
      {
        "question": "What should I look for when choosing a PHP web development company for a project?",
        "answer": "When you choose a PHP development company, you need to first analyze its portfolio and expertise to make sure that your future contractor has relevant experience in your business niche and has already worked on projects identical to yours. Also, don’t forget to check if the cooperation models offered by this company meet your individual requirements, standards, and expectations."
      },
      {
        "question": "How fast can I hire TechForbs PHP agency’s nearshore talents?",
        "answer": "When you outsource PHP programmer, most companies are able to provide you with specialists who fully meet your requirements within a couple of weeks. However, the size of the nearby talent pool also plays an important role in the speed of filling your vacancies."
      },
      {
        "question": "How will I be able to maintain and update my project once it’s over?",
        "answer": "As for cooperation with our PHP website development company, we always provide post-release support for the projects we have worked on. This support consists of troubleshooting technical problems, as well as expanding existing functionality and developing updates."
      }
    ]
  },
  "react": {
    "slug": "react",
    "meta": {
      "title": "React Development Services | Next.js & UI | TechForbs",
      "description": "Interactive, responsive, and blazing-fast user interfaces, Next.js web applications, and enterprise frontend architecture by TechForbs."
    },
    "hero": {
      "bg": "/images/technologies/666b014b25eb43da672b3049_react-min.webp",
      "circleIndex": 5,
      "title": "Craft interactive user experiences with React technology",
      "description": "Transform your digital vision into engaging, high-performance web applications in weeks, not years. TechForbs delivers custom React solutions optimized for user experience and business growth.",
      "ctaLabel": "Get guidance",
      "lines": [
        "Craft interactive user experiences",
        "with React technology"
      ]
    },
    "services": {
      "items": [
        {
          "title": "Custom web application development",
          "description": "Building tailored React applications with seamless third-party integrations and optimized user interfaces for your specific business needs."
        },
        {
          "title": "Framework migration",
          "description": "Transitioning your existing application to React from other front-end frameworks while preserving functionality and enhancing performance."
        },
        {
          "title": "Component-based development",
          "description": "Creating reusable UI components that accelerate development, ensure consistency, and simplify maintenance across your applications."
        },
        {
          "title": "Ongoing maintenance & support",
          "description": "Providing continuous technical support, performance optimization, and feature enhancements to keep your React application running flawlessly."
        }
      ]
    },
    "benefits": {
      "title": "we build for interaction and responsiveness",
      "colorWordsIndex": "3,5",
      "ctaLabel": "Get expert advice",
      "items": [
        {
          "title": "Optimized solutions",
          "description": "Developing applications that perfectly balance performance, functionality, and user experience."
        },
        {
          "title": "Component reusability",
          "description": "Accelerating development and ensuring consistency through carefully designed reusable elements."
        },
        {
          "title": "Industry-adaptable interfaces",
          "description": "Creating UIs tailored to diverse business niches from finance and e-commerce to entertainment and education."
        },
        {
          "title": "Enhanced performance",
          "description": "Improving rendering speed for content-intensive applications with React's virtual DOM."
        }
      ]
    },
    "ecosystem": {
      "title": "React ecosystem we work with",
      "items": [
        {
          "name": "React",
          "icon": "/images/ui/6613b9d1ecb1cc050a0e9b21_react.svg",
          "alt": "React logo",
          "href": "/technologies/react"
        },
        {
          "name": "Next.js",
          "icon": "/images/technologies/664af3b89152d5738e5297e7_nextJS.svg",
          "alt": "Next.js logo"
        },
        {
          "name": "React Router",
          "icon": "/images/technologies/664af3a84d2f0c7a17418625_router.svg",
          "alt": "React Router logo"
        },
        {
          "name": "Redux Toolkit",
          "icon": "/images/technologies/664af3c95ceb0875b3d51a46_redux.svg",
          "alt": "Redux Toolkit logo"
        },
        {
          "name": "GraphQL",
          "icon": "/images/technologies/688c5fea055c5070b38b092a_GraphQL.svg",
          "alt": "GraphQL logo"
        },
        {
          "name": "Node.js",
          "icon": "/images/ui/6613ba19ecc9cd312295669d_nodevg.svg",
          "alt": "Node.js logo",
          "href": "/technologies/node-js"
        },
        {
          "name": "Express.js",
          "icon": "/images/technologies/664af8c8588e94bdb28086bb_expressjs.svg",
          "alt": "Express.js logo"
        }
      ]
    },
    "ctaBanner": {
      "titlePrefix": "Building a fast",
      "titleAccent": "React",
      "title": "web application?",
      "ctaLabel": "Book a call"
    },
    "faqs": [
      {
        "question": "How does outsourcing to a React development company work?",
        "answer": "You can submit a request on our website if you need React website development. With a specialist, you will outline the required range of services, after which our developers will begin implementing the project."
      },
      {
        "question": "What kind of applications can you build using React?",
        "answer": "Many famous websites and applications from various industries have been created using React. For example, this platform is used by companies such as Instagram, Meta, Uber, Netflix, Airbnb, and many others."
      },
      {
        "question": "What is the difference between React, Angular, and Vue?",
        "answer": "React is a UI library, Angular is a full-blown front-end framework, and Vue is a progressive framework that was created to complement core markup for HTML."
      },
      {
        "question": "What are some disadvantages of React?",
        "answer": "Integrating a UI library into a site's structure requires in-depth knowledge as React tutorials are difficult to understand for beginners."
      },
      {
        "question": "What are the key considerations when seeking a leading ReactJS development company?",
        "answer": "When choosing a suitable React company, you should first of all pay attention to the experience and professionalism of its specialists. The result that can be achieved with their help depends on this."
      },
      {
        "question": "How fast can I hire TechForbs React agency experts?",
        "answer": "To get a consultation, fill out an application on the website, and our specialist will contact you to clarify all the details. The timing depends on the characteristics of your company, as well as the personal requirements and preferences of the customer, so everything is determined on an individual basis."
      },
      {
        "question": "How will I be able to maintain and update my project once it’s over?",
        "answer": "We offer not only the creation of a specific project but also its support after release. You can add necessary updates and improvements to meet consumer demands."
      }
    ]
  },
  "shopify": {
    "slug": "shopify",
    "meta": {
      "title": "Shopify Development Agency | Custom Stores - TechForbs",
      "description": "Scale your direct-to-consumer and B2B eCommerce with custom Shopify Plus development, migrations, and performance engineering by TechForbs."
    },
    "hero": {
      "bg": "/images/technologies/666b014b6cb39d7c0c91174e_shopif-min.webp",
      "circleIndex": 2,
      "title": "Launch conversion-optimized Shopify stores",
      "description": "Transform your online retail vision into a high-converting store that drives sales and customer loyalty. TechForbs builds custom Shopify solutions with business-oriented flexibility and transparent reporting.",
      "ctaLabel": "Get guidance",
      "lines": [
        "Launch conversion-optimized",
        "Shopify stores"
      ]
    },
    "services": {
      "items": [
        {
          "title": "Custom Shopify store development",
          "description": "Creating branded, conversion-optimized stores with full attention to your identity, target audience, and business objectives."
        },
        {
          "title": "Migration to Shopify",
          "description": "Seamlessly transition your existing e-commerce store with comprehensive data migration, theme customization, and post-migration support."
        },
        {
          "title": "Store maintenance & support",
          "description": "Ensuring your store runs smoothly with regular updates, troubleshooting, performance optimization, and technical assistance."
        },
        {
          "title": "E-commerce growth solutions",
          "description": "Implementing advanced features and integrations that scale with your business and drive continuous revenue growth."
        }
      ]
    },
    "benefits": {
      "title": "we build for conversion and scalability",
      "colorWordsIndex": "3,5",
      "ctaLabel": "Get expert advice",
      "items": [
        {
          "title": "Strategic approach",
          "description": "Identifying merchants' pain points to create solutions that drive real business results."
        },
        {
          "title": "Robust security",
          "description": "Implementing best practices to protect sensitive customer and payment data."
        },
        {
          "title": "Intuitive interfaces",
          "description": "Designing user experiences that enhance customer engagement and simplify purchasing."
        },
        {
          "title": "Cross-platform compatibility",
          "description": "Ensuring functionality across all browsers and devices through comprehensive testing."
        }
      ]
    },
    "ecosystem": {
      "title": "Shopify ecosystem we work with",
      "items": [
        {
          "name": "Shopify",
          "icon": "/images/ui/6613ba0792d3339b64c8a066_hopify.svg",
          "alt": "Shopify logo",
          "href": "/technologies/shopify"
        },
        {
          "name": "Liquid",
          "icon": "/images/technologies/688c602d831058e0236dcd68_Liquid.svg",
          "alt": "Shopify Liquid template logo"
        },
        {
          "name": "GraphQL",
          "icon": "/images/technologies/688c5fea055c5070b38b092a_GraphQL.svg",
          "alt": "GraphQL API logo"
        },
        {
          "name": "Hydrogen",
          "icon": "/images/technologies/688c6049471f700dfcd84332_Hydrogen.svg",
          "alt": "Shopify Hydrogen logo"
        },
        {
          "name": "Oxygen",
          "icon": "/images/technologies/688c6065f878f54fb8450862_Oxygen.svg",
          "alt": "Shopify Oxygen hosting logo"
        },
        {
          "name": "React",
          "icon": "/images/ui/6613b9d1ecb1cc050a0e9b21_react.svg",
          "alt": "React logo",
          "href": "/technologies/react"
        },
        {
          "name": "Next.js",
          "icon": "/images/technologies/664af3b89152d5738e5297e7_nextJS.svg",
          "alt": "Next.js logo"
        },
        {
          "name": "Node.js",
          "icon": "/images/ui/6613ba19ecc9cd312295669d_nodevg.svg",
          "alt": "Node.js logo",
          "href": "/technologies/node-js"
        }
      ]
    },
    "ctaBanner": {
      "titlePrefix": "Ready to scale your",
      "titleAccent": "Shopify",
      "title": "store conversion?",
      "ctaLabel": "Book a call"
    },
    "faqs": [
      {
        "question": "How fast can I hire TechForbs Shopify agency’s nearshore talents?",
        "answer": "At TechForbs, we understand the importance of speed and efficiency when it comes to hiring talented Shopify developers for your project. Our streamlined recruitment process ensures we can quickly identify and onboard suitable candidates for your needs. Typically, the timeline for hiring our nearshore talents can vary depending on factors such as the complexity of your project, the availability of resources, and your specific requirements. However, we strive to expedite the hiring process and match you with suitable talents as quickly as possible, typically within a few weeks."
      },
      {
        "question": "How will I be able to maintain and update my project once it’s over?",
        "answer": "After completing your project, we provide comprehensive training and documentation to ensure you have the knowledge and resources to maintain and update your project independently. For Shopify projects, this typically involves training on managing products, orders, and content using the Shopify admin interface. Additionally, we offer ongoing support and maintenance services to assist you with any post-launch updates, enhancements, or technical issues that may arise. Our goal is to empower you to effectively manage and evolve your project over time, ensuring its continued success in the long run."
      }
    ]
  },
  "woocommerce": {
    "slug": "woocommerce",
    "meta": {
      "title": "WooCommerce Development Services | Custom Stores - TechForbs",
      "description": "High-converting custom WooCommerce stores, plugin development, payment gateways, and scalable store engineering by TechForbs."
    },
    "hero": {
      "bg": "/images/technologies/66963afe2d813a0cd25d4da2_woo.webp",
      "circleIndex": 5,
      "title": "Create custom online shops with WooCommerce expertise",
      "description": "Transform your retail vision into a high-performance online store that attracts customers and generates consistent revenue. TechForbs creates custom WooCommerce solutions that help you reach new heights in just months.",
      "ctaLabel": "Get guidance",
      "lines": [
        "Create custom online shops",
        "with WooCommerce expertise"
      ]
    },
    "services": {
      "items": [
        {
          "title": "Full-cycle store development",
          "description": "Building visually stunning and feature-rich online stores from scratch, perfectly aligned with your business goals and brand identity."
        },
        {
          "title": "Migration to WooCommerce",
          "description": "Transferring your existing store to a more flexible and powerful platform with enhanced functionality and improved user experience."
        },
        {
          "title": "Custom plugins & themes",
          "description": "Creating bespoke extensions and designs that provide unique features and competitive advantages specific to your business needs."
        },
        {
          "title": "Ongoing store optimization",
          "description": "Improving performance, adding new features, and enhancing user experience to continuously increase conversion rates and sales."
        }
      ]
    },
    "benefits": {
      "title": "we build for growth and conversion",
      "colorWordsIndex": "3,5",
      "ctaLabel": "Get expert advice",
      "items": [
        {
          "title": "Industry-specific solutions",
          "description": "Tailored approaches for B2C, B2B, offline retailers expanding online, and existing e-commerce businesses."
        },
        {
          "title": "Unlimited customization",
          "description": "Creating unique customer experiences that reflect your brand personality and business requirements."
        },
        {
          "title": "Flexible implementation",
          "description": "Adapting to your specific business model, whether you're starting from scratch or upgrading an existing store."
        },
        {
          "title": "Mobile-first approach",
          "description": "Optimizing for mobile traffic with PWA options to reach customers wherever they are."
        }
      ]
    },
    "ecosystem": {
      "title": "WooCommerce ecosystem we work with",
      "items": [
        {
          "name": "WooCommerce",
          "icon": "/images/ui/6613b99db664ec9b28788819_woocom.svg",
          "alt": "WooCommerce logo",
          "href": "/technologies/woocommerce"
        },
        {
          "name": "WordPress",
          "icon": "/images/ui/666afa6eb6685d452d4d6e53_wp-36-without-filters.svg",
          "alt": "WordPress logo",
          "href": "/technologies/wordpress-development-agency"
        },
        {
          "name": "Stripe",
          "icon": "/images/technologies/694546ecd48fb9224ffcc5c1_stripe-4%201.svg",
          "alt": "Stripe payments logo"
        },
        {
          "name": "PayPal",
          "icon": "/images/technologies/66963df7187de58daec1dfa8_paypal-svgrepo-com%201.svg",
          "alt": "PayPal logo"
        },
        {
          "name": "MySQL",
          "icon": "/images/technologies/66963d979771a1787630197d_mysql.svg",
          "alt": "MySQL database logo"
        },
        {
          "name": "PHP",
          "icon": "/images/ui/6613b9a8135ca957aa3d95c4_php.svg",
          "alt": "PHP logo",
          "href": "/technologies/php"
        },
        {
          "name": "AJAX",
          "icon": "/images/technologies/6630d5b9c545b82b5879534e_ajax.svg",
          "alt": "AJAX logo"
        },
        {
          "name": "jQuery",
          "icon": "/images/technologies/66963d3d711c07e2e9db4a2d_Frame%201171276593.svg",
          "alt": "jQuery logo"
        }
      ]
    },
    "ctaBanner": {
      "titlePrefix": "Growing a fast",
      "titleAccent": "WooCommerce",
      "title": "online store?",
      "ctaLabel": "Book a call"
    },
    "faqs": [
      {
        "question": "What are the main reasons for hiring a WooCommerce development agency?",
        "answer": "If you are looking for professionals to whom you can delegate the task of web app or website building, design, and testing, as well as further support and updates, you can contact TechForbs."
      },
      {
        "question": "Why is it better to search for a WooCommerce developer near me?",
        "answer": "If your project involves adhering to the special standards for data privacy that do not involve sharing in-corporate information with third-party companies, you will need to hire WooCommerce developer on a full-time basis. In all other cases, you can outsource."
      },
      {
        "question": "How can I find the best WooCommerce development services for an e-commerce project?",
        "answer": "In fact, you need to find the optimal balance between the price and quality of WooCommerce plugin development services that are provided. If the price is more or less transparent, then the quality of services can be assessed by viewing the portfolio of your potential contractor and searching for projects there that are identical to yours, as well as a personal interview where you can ask about all the things that interest you."
      },
      {
        "question": "How can I start WooCommerce custom theme development?",
        "answer": "You can find a guide on the Internet in which other experts who are good in WooCommerce development share their experiences. However, this will most likely be a fairly resource-intensive process, which is better left to a WooCommerce web development company specializes in this."
      },
      {
        "question": "Where should I start if I want to make a big WooCommerce website?",
        "answer": "First, you need to define the tasks of your solution and the products that you are going to sell on it. It is also recommended to you to conduct research among ready-made solutions that are identical to the one you are planning to create. After that, you will have a list of requirements to present to your custom WooCommerce development team that will start to implement them."
      }
    ]
  },
  "wordpress-development-agency": {
    "slug": "wordpress-development-agency",
    "meta": {
      "title": "Custom WordPress Development | Fast & Scalable | TechForbs",
      "description": "Enterprise WordPress engineering, custom theme architecture, headless setups, and high-performance development by TechForbs."
    },
    "hero": {
      "bg": "/images/technologies/666b014bddb1c96d81d6c49f_wp-min.webp",
      "circleIndex": 4,
      "title": "Grow and outperform with Wordpress development",
      "description": "Launch a sleek, scalable, and high-converting website that keeps pace with your business. TechForbs assembles a team in 48 hours to meet your exact needs.",
      "ctaLabel": "Get guidance",
      "lines": [
        "Grow and outperform",
        "with WordPress development"
      ]
    },
    "services": {
      "items": [
        {
          "title": "Custom Wordpress development",
          "description": "Building tailored Wordpress solutions that go beyond templates to meet your unique business needs."
        },
        {
          "title": "Ongoing support & maintenance",
          "description": "Ensuring your website remains secure, updated, and optimized for peak performance, so you can focus on growth."
        },
        {
          "title": "Crafting digital strategy",
          "description": "Aligning technology, design, and business goals to build a strategy that drives outcomes."
        },
        {
          "title": "Migration from/to another stack",
          "description": "Seamlessly transferring your website between platforms with minimal downtime and maximum efficiency."
        }
      ]
    },
    "benefits": {
      "title": "we build for performance and efficiency",
      "colorWordsIndex": "3,5",
      "ctaLabel": "Get expert advice",
      "items": [
        {
          "title": "Tailored solutions",
          "description": "Custom plugins that outperform standard options."
        },
        {
          "title": "Seamless compatibility",
          "description": "Optimized for all platforms and environments."
        },
        {
          "title": "Rigorous testing",
          "description": "Ensuring stability across WordPress configurations."
        },
        {
          "title": "Clear documentation",
          "description": "Easy-to-follow guides and tutorials."
        }
      ]
    },
    "ecosystem": {
      "title": "WordPress ecosystem we work with",
      "items": [
        {
          "name": "WordPress",
          "icon": "/images/ui/666afa6eb6685d452d4d6e53_wp-36-without-filters.svg",
          "alt": "WordPress logo",
          "href": "/technologies/wordpress-development-agency"
        },
        {
          "name": "WooCommerce",
          "icon": "/images/ui/6613b99db664ec9b28788819_woocom.svg",
          "alt": "WooCommerce logo",
          "href": "/technologies/woocommerce"
        },
        {
          "name": "Elementor",
          "icon": "/images/technologies/688c60c2abec0caecbcc6d40_elementor.svg",
          "alt": "Elementor logo"
        },
        {
          "name": "ACF Pro",
          "icon": "/images/technologies/688c611222b688c7c2100e0d_ACF.svg",
          "alt": "Advanced Custom Fields logo"
        },
        {
          "name": "WPML",
          "icon": "/images/technologies/688c611ec04b37d19136e164_WPML.svg",
          "alt": "WPML multilingual logo"
        },
        {
          "name": "WPForms",
          "icon": "/images/technologies/688c60eea25d584abc3fcf5c_WPForms.svg",
          "alt": "WPForms logo"
        },
        {
          "name": "Polylang",
          "icon": "/images/technologies/688c612bd0cd934e04af321f_Polylang.svg",
          "alt": "Polylang logo"
        },
        {
          "name": "PHP",
          "icon": "/images/ui/6613b9a8135ca957aa3d95c4_php.svg",
          "alt": "PHP logo",
          "href": "/technologies/php"
        },
        {
          "name": "MySQL",
          "icon": "/images/technologies/66963d979771a1787630197d_mysql.svg",
          "alt": "MySQL logo"
        }
      ]
    },
    "ctaBanner": {
      "titlePrefix": "Planning a custom",
      "titleAccent": "WordPress",
      "title": "platform build?",
      "ctaLabel": "Book a call"
    },
    "faqs": [
      {
        "question": "How fast can I hire TechForbs WordPress agency’s nearshore talents?",
        "answer": "We can swiftly match your startup with the perfect expert team within 48 hours. We understand the urgency of time to market, and with our development experts by your side, you can rest assured that your tech tasks will be handled seamlessly. This will allow you to focus on what truly matters — growing your business."
      },
      {
        "question": "How will I be able to maintain and update my project once it’s over?",
        "answer": "You get ongoing support services to assist you with any questions, issues, or challenges you may encounter while maintaining and updating the project. Our support team is available to provide prompt assistance and guidance whenever needed."
      }
    ]
  }
};
