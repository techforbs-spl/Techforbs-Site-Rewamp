import type { Metadata } from "next";
import {
  Navbar,
  BrandLogos,
  ContactSection,
  CtaBanner,
  Footer,
  SmoothScroll,
  TechClientInteractions,
} from "@/components";

export const metadata: Metadata = {
  title: "Node.js Development Services | High-Load Real-Time Apps - TechForbs",
  description: "High-concurrency microservices, real-time architectures, APIs, and scalable backend platforms powered by Node.js and TypeScript.",
};

export default function TechPage() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#101010] text-white selection:bg-[#00e5ff] selection:text-black">
        <Navbar />
        <TechClientInteractions />
        <main className="relative z-10 flex flex-col">
          
    <section className="tech-hero is-technology-page">
        <div className="tech-hero-gradient"></div>
        <div className="tech-hero-inner v2"><img width="1424" loading="lazy" alt="Hero section banner" src="/images/technologies/666b014bf6db7fe81ecf4356_node-min.webp" className="tech-hero-bg" />
            <div className="tech-hero-content">
                <div className="tech-hero-title__wrap">
                    <div data-wf--title-circle--variant="base" className="title-circle service-hero_circle w-embed"><svg width="100%" height="100%" viewBox="0 0 453 89" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
<path d="M316.771 87C405.472 79.7966 451 58.571 451 43.7797C451 20.7054 350.488 2 226.5 2C102.512 2 2.00001 20.7054 2.00001 43.7797C2.00001 66.8539 102.512 85.5593 226.5 85.5593C268.367 85.5593 324.621 81.9576 362.299 71.8729" stroke="#EB5951" strokeWidth="3" strokeLinecap="round"/>
</svg></div>
                    <h1 circle-width="14" text-split="" lines-slide-up="" circle-index="4" className="tech-hero-title tech-hero-title_small-mobile">Create high-load applications with Node.js engineering</h1>
                </div>
                <div className="fade-up-alt">
                    <div className="tech-hero-text">Leverage one of the most powerful JavaScript runtime environments to create lightning-fast, scalable applications that drive growth. TechForbs delivers optimized solutions with streamlined development and maximum ROI.</div>
                    <div className="button-wrap is-left"><a href="#contact-section" className="button button_smaller">Get guidance</a></div>
                </div>
            </div>
        </div>
    </section>
    <main className="tech-main padding-top-112 pb-0">
        <div className="tech-main-inner z-index-3 is-sticky-wr">
            <div className="tech-content tab-mw-100">
                <section id="services" className="tech-services">
                    <h2 color-word="#eb5951" text-split="" lines-slide-up="" color-words-index="0" className="tech-section-title mb-60"><span>Services</span> to deliver maximum impact</h2>
                    <ul role="list" className="tech-service-list">
                        <li className="tech-service-item fade-up-alt">
                            <div className="tech-service-item-icon w-embed"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" fill="none">
<path fillRule="evenodd" clipRule="evenodd" d="M5.27729 5.27727C7.7642 2.79039 11.2034 1.25 15 1.25C18.7966 1.25 22.2358 2.79039 24.7227 5.27728C27.2096 7.76419 28.75 11.2034 28.75 15C28.75 18.7966 27.2096 22.2358 24.7227 24.7227C22.2358 27.2096 18.7966 28.75 15 28.75C11.2034 28.75 7.7642 27.2096 5.27728 24.7227C2.7904 22.2358 1.25 18.7966 1.25 15C1.25 11.2034 2.79041 7.76419 5.27729 5.27727ZM15 3.75C11.8931 3.75 9.08229 5.00783 7.04504 7.04505C5.00782 9.08231 3.75 11.8931 3.75 15C3.75 18.1069 5.00783 20.9177 7.04505 22.9549C9.0823 24.9922 11.8931 26.25 15 26.25C18.1069 26.25 20.9177 24.9922 22.9549 22.9549C24.9922 20.9177 26.25 18.1069 26.25 15C26.25 11.8931 24.9922 9.0823 22.9549 7.04505C20.9177 5.00783 18.1069 3.75 15 3.75ZM22.1339 10.3661C22.622 10.8543 22.622 11.6457 22.1339 12.1339L14.6339 19.6339C14.1457 20.122 13.3543 20.122 12.8661 19.6339L9.11612 15.8839C8.62796 15.3957 8.62796 14.6043 9.11612 14.1161C9.60427 13.628 10.3957 13.628 10.8839 14.1161L13.75 16.9822L20.3661 10.3661C20.8543 9.87796 21.6457 9.87796 22.1339 10.3661Z" fill="#616161"/>
<path fillRule="evenodd" clipRule="evenodd" d="M7.04504 7.04505C9.08229 5.00783 11.8931 3.75 15 3.75C18.1069 3.75 20.9177 5.00783 22.9549 7.04505C24.9922 9.0823 26.25 11.8931 26.25 15C26.25 18.1069 24.9922 20.9177 22.9549 22.9549C20.9177 24.9922 18.1069 26.25 15 26.25C11.8931 26.25 9.0823 24.9922 7.04505 22.9549C5.00783 20.9177 3.75 18.1069 3.75 15C3.75 11.8931 5.00782 9.08231 7.04504 7.04505ZM22.1339 10.3661C22.622 10.8543 22.622 11.6457 22.1339 12.1339L14.6339 19.6339C14.1457 20.122 13.3543 20.122 12.8661 19.6339L9.11612 15.8839C8.62796 15.3957 8.62796 14.6043 9.11612 14.1161C9.60427 13.628 10.3957 13.628 10.8839 14.1161L13.75 16.9822L20.3661 10.3661C20.8543 9.87796 21.6457 9.87796 22.1339 10.3661Z" fill="#A0EEB0"/>
</svg></div>
                            <div className="tech-service-item-caption">
                                <h3 className="tech-service-item-title">Full-cycle development</h3>
                                <p className="text-body">Guiding your project from requirements to deployment with comprehensive management and risk mitigation.</p>
                            </div>
                        </li>
                        <li className="tech-service-item fade-up-alt">
                            <div className="tech-service-item-icon w-embed"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" fill="none">
<path fillRule="evenodd" clipRule="evenodd" d="M5.27729 5.27727C7.7642 2.79039 11.2034 1.25 15 1.25C18.7966 1.25 22.2358 2.79039 24.7227 5.27728C27.2096 7.76419 28.75 11.2034 28.75 15C28.75 18.7966 27.2096 22.2358 24.7227 24.7227C22.2358 27.2096 18.7966 28.75 15 28.75C11.2034 28.75 7.7642 27.2096 5.27728 24.7227C2.7904 22.2358 1.25 18.7966 1.25 15C1.25 11.2034 2.79041 7.76419 5.27729 5.27727ZM15 3.75C11.8931 3.75 9.08229 5.00783 7.04504 7.04505C5.00782 9.08231 3.75 11.8931 3.75 15C3.75 18.1069 5.00783 20.9177 7.04505 22.9549C9.0823 24.9922 11.8931 26.25 15 26.25C18.1069 26.25 20.9177 24.9922 22.9549 22.9549C24.9922 20.9177 26.25 18.1069 26.25 15C26.25 11.8931 24.9922 9.0823 22.9549 7.04505C20.9177 5.00783 18.1069 3.75 15 3.75ZM22.1339 10.3661C22.622 10.8543 22.622 11.6457 22.1339 12.1339L14.6339 19.6339C14.1457 20.122 13.3543 20.122 12.8661 19.6339L9.11612 15.8839C8.62796 15.3957 8.62796 14.6043 9.11612 14.1161C9.60427 13.628 10.3957 13.628 10.8839 14.1161L13.75 16.9822L20.3661 10.3661C20.8543 9.87796 21.6457 9.87796 22.1339 10.3661Z" fill="#616161"/>
<path fillRule="evenodd" clipRule="evenodd" d="M7.04504 7.04505C9.08229 5.00783 11.8931 3.75 15 3.75C18.1069 3.75 20.9177 5.00783 22.9549 7.04505C24.9922 9.0823 26.25 11.8931 26.25 15C26.25 18.1069 24.9922 20.9177 22.9549 22.9549C20.9177 24.9922 18.1069 26.25 15 26.25C11.8931 26.25 9.0823 24.9922 7.04505 22.9549C5.00783 20.9177 3.75 18.1069 3.75 15C3.75 11.8931 5.00782 9.08231 7.04504 7.04505ZM22.1339 10.3661C22.622 10.8543 22.622 11.6457 22.1339 12.1339L14.6339 19.6339C14.1457 20.122 13.3543 20.122 12.8661 19.6339L9.11612 15.8839C8.62796 15.3957 8.62796 14.6043 9.11612 14.1161C9.60427 13.628 10.3957 13.628 10.8839 14.1161L13.75 16.9822L20.3661 10.3661C20.8543 9.87796 21.6457 9.87796 22.1339 10.3661Z" fill="#A0EEB0"/>
</svg></div>
                            <div className="tech-service-item-caption">
                                <h3 className="tech-service-item-title">Outstaffing solutions</h3>
                                <p className="text-body">Expanding your in-house capabilities with remote Node.js engineers who integrate seamlessly with your processes and standards.</p>
                            </div>
                        </li>
                        <li className="tech-service-item fade-up-alt">
                            <div className="tech-service-item-icon w-embed"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" fill="none">
<path fillRule="evenodd" clipRule="evenodd" d="M5.27729 5.27727C7.7642 2.79039 11.2034 1.25 15 1.25C18.7966 1.25 22.2358 2.79039 24.7227 5.27728C27.2096 7.76419 28.75 11.2034 28.75 15C28.75 18.7966 27.2096 22.2358 24.7227 24.7227C22.2358 27.2096 18.7966 28.75 15 28.75C11.2034 28.75 7.7642 27.2096 5.27728 24.7227C2.7904 22.2358 1.25 18.7966 1.25 15C1.25 11.2034 2.79041 7.76419 5.27729 5.27727ZM15 3.75C11.8931 3.75 9.08229 5.00783 7.04504 7.04505C5.00782 9.08231 3.75 11.8931 3.75 15C3.75 18.1069 5.00783 20.9177 7.04505 22.9549C9.0823 24.9922 11.8931 26.25 15 26.25C18.1069 26.25 20.9177 24.9922 22.9549 22.9549C24.9922 20.9177 26.25 18.1069 26.25 15C26.25 11.8931 24.9922 9.0823 22.9549 7.04505C20.9177 5.00783 18.1069 3.75 15 3.75ZM22.1339 10.3661C22.622 10.8543 22.622 11.6457 22.1339 12.1339L14.6339 19.6339C14.1457 20.122 13.3543 20.122 12.8661 19.6339L9.11612 15.8839C8.62796 15.3957 8.62796 14.6043 9.11612 14.1161C9.60427 13.628 10.3957 13.628 10.8839 14.1161L13.75 16.9822L20.3661 10.3661C20.8543 9.87796 21.6457 9.87796 22.1339 10.3661Z" fill="#616161"/>
<path fillRule="evenodd" clipRule="evenodd" d="M7.04504 7.04505C9.08229 5.00783 11.8931 3.75 15 3.75C18.1069 3.75 20.9177 5.00783 22.9549 7.04505C24.9922 9.0823 26.25 11.8931 26.25 15C26.25 18.1069 24.9922 20.9177 22.9549 22.9549C20.9177 24.9922 18.1069 26.25 15 26.25C11.8931 26.25 9.0823 24.9922 7.04505 22.9549C5.00783 20.9177 3.75 18.1069 3.75 15C3.75 11.8931 5.00782 9.08231 7.04504 7.04505ZM22.1339 10.3661C22.622 10.8543 22.622 11.6457 22.1339 12.1339L14.6339 19.6339C14.1457 20.122 13.3543 20.122 12.8661 19.6339L9.11612 15.8839C8.62796 15.3957 8.62796 14.6043 9.11612 14.1161C9.60427 13.628 10.3957 13.628 10.8839 14.1161L13.75 16.9822L20.3661 10.3661C20.8543 9.87796 21.6457 9.87796 22.1339 10.3661Z" fill="#A0EEB0"/>
</svg></div>
                            <div className="tech-service-item-caption">
                                <h3 className="tech-service-item-title">Task-specific delegation</h3>
                                <p className="text-body">Handling individual Node.js development tasks to keep your core team focused on their primary responsibilities.</p>
                            </div>
                        </li>
                        <li className="tech-service-item fade-up-alt">
                            <div className="tech-service-item-icon w-embed"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 30 30" fill="none">
<path fillRule="evenodd" clipRule="evenodd" d="M5.27729 5.27727C7.7642 2.79039 11.2034 1.25 15 1.25C18.7966 1.25 22.2358 2.79039 24.7227 5.27728C27.2096 7.76419 28.75 11.2034 28.75 15C28.75 18.7966 27.2096 22.2358 24.7227 24.7227C22.2358 27.2096 18.7966 28.75 15 28.75C11.2034 28.75 7.7642 27.2096 5.27728 24.7227C2.7904 22.2358 1.25 18.7966 1.25 15C1.25 11.2034 2.79041 7.76419 5.27729 5.27727ZM15 3.75C11.8931 3.75 9.08229 5.00783 7.04504 7.04505C5.00782 9.08231 3.75 11.8931 3.75 15C3.75 18.1069 5.00783 20.9177 7.04505 22.9549C9.0823 24.9922 11.8931 26.25 15 26.25C18.1069 26.25 20.9177 24.9922 22.9549 22.9549C24.9922 20.9177 26.25 18.1069 26.25 15C26.25 11.8931 24.9922 9.0823 22.9549 7.04505C20.9177 5.00783 18.1069 3.75 15 3.75ZM22.1339 10.3661C22.622 10.8543 22.622 11.6457 22.1339 12.1339L14.6339 19.6339C14.1457 20.122 13.3543 20.122 12.8661 19.6339L9.11612 15.8839C8.62796 15.3957 8.62796 14.6043 9.11612 14.1161C9.60427 13.628 10.3957 13.628 10.8839 14.1161L13.75 16.9822L20.3661 10.3661C20.8543 9.87796 21.6457 9.87796 22.1339 10.3661Z" fill="#616161"/>
<path fillRule="evenodd" clipRule="evenodd" d="M7.04504 7.04505C9.08229 5.00783 11.8931 3.75 15 3.75C18.1069 3.75 20.9177 5.00783 22.9549 7.04505C24.9922 9.0823 26.25 11.8931 26.25 15C26.25 18.1069 24.9922 20.9177 22.9549 22.9549C20.9177 24.9922 18.1069 26.25 15 26.25C11.8931 26.25 9.0823 24.9922 7.04505 22.9549C5.00783 20.9177 3.75 18.1069 3.75 15C3.75 11.8931 5.00782 9.08231 7.04504 7.04505ZM22.1339 10.3661C22.622 10.8543 22.622 11.6457 22.1339 12.1339L14.6339 19.6339C14.1457 20.122 13.3543 20.122 12.8661 19.6339L9.11612 15.8839C8.62796 15.3957 8.62796 14.6043 9.11612 14.1161C9.60427 13.628 10.3957 13.628 10.8839 14.1161L13.75 16.9822L20.3661 10.3661C20.8543 9.87796 21.6457 9.87796 22.1339 10.3661Z" fill="#A0EEB0"/>
</svg></div>
                            <div className="tech-service-item-caption">
                                <h3 className="tech-service-item-title">Performance optimization</h3>
                                <p className="text-body">Enhancing existing applications with custom Node.js plugins and extensions without disrupting your architecture.</p>
                            </div>
                        </li>
                    </ul><img src="/images/technologies/65c10507e4c82427ebacb631_content-line-1.svg" loading="lazy" alt="" className="tech-services-decor in-new-page" /></section>
                <section id="why-we" className="tech-benefits">
                    <h2 color-word="#eb5951" text-split="" lines-slide-up="" color-words-index="4,5" className="tech-section-title mb-60">Winning with us: our clients' success</h2>
                    <div className="cases-wrap">
                        <div className="swiper cases-slider w-dyn-list">
                            <div itemType="https://schema.org/ItemList" itemScope={true} role="list" className="swiper-wrapper w-dyn-items">
                                <div itemProp="itemListElement" itemScope={true} itemType="https://schema.org/CreativeWork" role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="case-item is-no-link">
                                        <a href="/portfolio/brotherfilm" className="case-item_link w-inline-block">
                                            <div className="hidden">Brother Film Co: where creativity meets code</div>
                                        </a>
                                        <div style={{ backgroundColor: "#f3221c" }} className="case-item-image"><img width="416" height="439" alt="" src="/images/technologies/66335e1b00f641134b6bcbef_case-bg.svg" loading="lazy" className="case-item-circles" /><img className="case-item-thumb min-height"
                                                src="/images/technologies/67bf21e1791d368d24bcbe49_brothers-case.jpg" width="745" height="618" alt="Brother Film homepage screenshot, portfolio project for a creative production company" itemProp="image" loading="lazy"
                                            /></div>
                                        <h4 itemProp="headline" className="case-item-title">Brother Film Co: where creativity meets code</h4>
                                        <p itemProp="description" className="case-item-excerpt hidden w-condition-invisible w-dyn-bind-empty"></p>
                                        <div className="case-item_tags">
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Telecom &amp; Media</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Entertainment</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">UX/UI</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">Systems Integration</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">AI &amp; Automation</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="hidden">
                                            <div fs-cmsfilter-field="country">UK</div>
                                            <div fs-cmsfilter-field="techstack">Wordpress</div>
                                            <div fs-cmsfilter-field="techstack">PHP</div>
                                            <div fs-cmsfilter-field="techstack" className="w-dyn-bind-empty"></div>
                                        </div>
                                    </div>
                                </div>
                                <div itemProp="itemListElement" itemScope={true} itemType="https://schema.org/CreativeWork" role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="case-item is-no-link">
                                        <a href="/portfolio/ai-procurement-assistant" className="case-item_link w-inline-block">
                                            <div className="hidden">procurement co-pilot for AI-powered tender management </div>
                                        </a>
                                        <div style={{ backgroundColor: "#3269ac" }} className="case-item-image"><img width="416" height="439" alt="" src="/images/technologies/66335e1b00f641134b6bcbef_case-bg.svg" loading="lazy" className="case-item-circles" /><img className="case-item-thumb min-height"
                                                src="/images/technologies/68023525725115f2d217da9f_Card%20Cover.webp" width="745" height="618" alt="Order management dashboard screenshot with sales and revenue charts, portfolio project for TechForbs" itemProp="image" loading="lazy"
                                            /></div>
                                        <h4 itemProp="headline" className="case-item-title">procurement co-pilot for AI-powered tender management </h4>
                                        <p itemProp="description" className="case-item-excerpt hidden w-condition-invisible w-dyn-bind-empty"></p>
                                        <div className="case-item_tags">
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Government</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Procurement</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">Custom Web Development</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">AI &amp; Automation</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="hidden">
                                            <div fs-cmsfilter-field="country">Lithuania</div>
                                            <div fs-cmsfilter-field="techstack">Python</div>
                                            <div fs-cmsfilter-field="techstack">Node.js</div>
                                            <div fs-cmsfilter-field="techstack">React</div>
                                        </div>
                                    </div>
                                </div>
                                <div itemProp="itemListElement" itemScope={true} itemType="https://schema.org/CreativeWork" role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="case-item is-no-link">
                                        <a href="/portfolio/havas" className="case-item_link w-inline-block">
                                            <div className="hidden">elevating Meaningful Brands (Havas) with advanced web development</div>
                                        </a>
                                        <div style={{ backgroundColor: "#ec000e" }} className="case-item-image"><img width="416" height="439" alt="" src="/images/technologies/66335e1b00f641134b6bcbef_case-bg.svg" loading="lazy" className="case-item-circles" /><img className="case-item-thumb min-height"
                                                src="/images/technologies/67ebaf4f060e71cf7fd41ac3_4.jpg" width="745" height="618" alt="Havas (Meaningful Brands) homepage screenshot, portfolio project for a market research report site" itemProp="image" loading="lazy"
                                            /></div>
                                        <h4 itemProp="headline" className="case-item-title">elevating Meaningful Brands (Havas) with advanced web development</h4>
                                        <p itemProp="description" className="case-item-excerpt hidden w-condition-invisible w-dyn-bind-empty"></p>
                                        <div className="case-item_tags">
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Telecom &amp; Media</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Marketing &amp; Advertising </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">UX/UI</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">Data &amp; Analytics</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="hidden">
                                            <div fs-cmsfilter-field="country">France</div>
                                            <div fs-cmsfilter-field="techstack">WordPress</div>
                                            <div fs-cmsfilter-field="techstack" className="w-dyn-bind-empty"></div>
                                            <div fs-cmsfilter-field="techstack" className="w-dyn-bind-empty"></div>
                                        </div>
                                    </div>
                                </div>
                                <div itemProp="itemListElement" itemScope={true} itemType="https://schema.org/CreativeWork" role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="case-item is-no-link">
                                        <a href="/portfolio/marketing-agency" className="case-item_link w-inline-block">
                                            <div className="hidden">innovative web development for a marketing agency: creative and technical masterpiece</div>
                                        </a>
                                        <div style={{ backgroundColor: "#f8c3d9" }} className="case-item-image"><img width="416" height="439" alt="" src="/images/technologies/66335e1b00f641134b6bcbef_case-bg.svg" loading="lazy" className="case-item-circles" /><img className="case-item-thumb min-height"
                                                src="/images/technologies/67ea422dbdd9a4cda0fb7ee5_7.jpg" width="745" height="618" alt="Creative agency homepage screenshot with a fried egg visual and design, content, digital service tags" itemProp="image" loading="lazy"
                                            /></div>
                                        <h4 itemProp="headline" className="case-item-title">innovative web development for a marketing agency: creative and technical masterpiece</h4>
                                        <p itemProp="description" className="case-item-excerpt hidden w-condition-invisible w-dyn-bind-empty"></p>
                                        <div className="case-item_tags">
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Telecom &amp; Media</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Marketing &amp; Advertising </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">AI &amp; Automation</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">Data &amp; Analytics</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">UX/UI</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="hidden">
                                            <div fs-cmsfilter-field="country">Switzerland</div>
                                            <div fs-cmsfilter-field="techstack">WordPress</div>
                                            <div fs-cmsfilter-field="techstack">php</div>
                                            <div fs-cmsfilter-field="techstack" className="w-dyn-bind-empty"></div>
                                        </div>
                                    </div>
                                </div>
                                <div itemProp="itemListElement" itemScope={true} itemType="https://schema.org/CreativeWork" role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="case-item is-no-link">
                                        <a href="/portfolio/roken" className="case-item_link w-inline-block">
                                            <div className="hidden">Rocken.jobs portal &amp; CRM development from scratch</div>
                                        </a>
                                        <div style={{ backgroundColor: "#4893f4" }} className="case-item-image"><img width="416" height="439" alt="" src="/images/technologies/66335e1b00f641134b6bcbef_case-bg.svg" loading="lazy" className="case-item-circles" /><img className="case-item-thumb min-height"
                                                src="/images/technologies/69cf8099fd61ff0874db3173_(745x618)%20(1).webp" width="745" height="618" alt="Rocken homepage screenshot, portfolio project for a Swiss job matching platform" itemProp="image" loading="lazy"
                                            /></div>
                                        <h4 itemProp="headline" className="case-item-title">Rocken.jobs portal &amp; CRM development from scratch</h4>
                                        <p itemProp="description" className="case-item-excerpt hidden">Built for the leading recruitment agency it now boasts 130k users/mo</p>
                                        <div className="case-item_tags">
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">HR tech</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Web portals</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">Systems Integration</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">CRM development</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">Data &amp; Analytics</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="hidden">
                                            <div fs-cmsfilter-field="country">Switzerland</div>
                                            <div fs-cmsfilter-field="techstack">AI</div>
                                            <div fs-cmsfilter-field="techstack">WordPress</div>
                                            <div fs-cmsfilter-field="techstack">Laravel</div>
                                        </div>
                                    </div>
                                </div>
                                <div itemProp="itemListElement" itemScope={true} itemType="https://schema.org/CreativeWork" role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="case-item is-no-link">
                                        <a href="/portfolio/flooring-digital-platform" className="case-item_link w-inline-block">
                                            <div className="hidden">from floors to finesse: where premium meets pixels</div>
                                        </a>
                                        <div style={{ backgroundColor: "#6a8d5e" }} className="case-item-image"><img width="416" height="439" alt="" src="/images/technologies/66335e1b00f641134b6bcbef_case-bg.svg" loading="lazy" className="case-item-circles" /><img className="case-item-thumb min-height"
                                                src="/images/technologies/67ea41d037b6fc28aa3e18df_6.webp" width="745" height="618" alt="Swiss alpine forest homepage screenshot, portfolio project for a flooring brand" itemProp="image" loading="lazy"
                                            /></div>
                                        <h4 itemProp="headline" className="case-item-title">from floors to finesse: where premium meets pixels</h4>
                                        <p itemProp="description" className="case-item-excerpt hidden w-condition-invisible w-dyn-bind-empty"></p>
                                        <div className="case-item_tags">
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Interior design</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="industry">Manufacturing</div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-dyn-list">
                                                <div role="list" className="cms-tag_list w-dyn-items">
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">UX/UI</div>
                                                    </div>
                                                    <div role="listitem" className="cms-tag w-dyn-item">
                                                        <div fs-list-field="сapability">CMS Development</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="hidden">
                                            <div fs-cmsfilter-field="country">Switzerland</div>
                                            <div fs-cmsfilter-field="techstack">WordPress</div>
                                            <div fs-cmsfilter-field="techstack">PHP</div>
                                            <div fs-cmsfilter-field="techstack" className="w-dyn-bind-empty"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="slider-buttons slider-buttons_portfolio">
                            <div className="button button_slider swis-portfolio-prev">
                                <div className="button-slider-arrow w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
<path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2"/>
</svg></div>
                            </div>
                            <div className="button button_slider swis-portfolio-next">
                                <div className="button-slider-arrow w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
<path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2"/>
</svg></div>
                            </div>
                        </div>
                    </div>
                    <h2 color-word="#eb5951" text-split="" lines-slide-up="" color-words-index="3,5" className="tech-section-title mb-60">We build for speed and efficiency</h2>
                    <ul role="list" className="tech-service-list is-2-grid">
                        <li className="tech-service-item fade-up-alt">
                            <div className="tech-service-item-icon w-embed"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none">
<rect width="7.46667" height="17.7333" rx="1.46296" fill="#EB5951"/>
<rect x="10.2656" width="7.46667" height="7.46667" rx="1.46296" fill="#EB5951"/>
<rect x="10.2656" y="10.2656" width="7.46667" height="7.46667" rx="3.73333" fill="white" fillOpacity="0.3"/>
<rect y="20.5312" width="7.46667" height="7.46667" rx="3.73333" fill="white" fillOpacity="0.3"/>
<rect x="28.002" y="28" width="7.46667" height="17.7333" rx="1.46296" transform="rotate(-180 28.002 28)" fill="#585858"/>
<rect x="28.002" y="7.46484" width="7.46667" height="7.46667" rx="3.73333" transform="rotate(-180 28.002 7.46484)" fill="white" fillOpacity="0.3"/>
<rect x="9.99609" y="20.5312" width="7.46667" height="7.46667" rx="1.46296" fill="#EB5951"/>
</svg></div>
                            <div className="tech-service-item-caption">
                                <h3 className="tech-service-item-title">Business-aligned technology</h3>
                                <p className="text-body">Matching technical stack with business goals based on industry-specific insights.</p>
                            </div>
                        </li>
                        <li className="tech-service-item fade-up-alt">
                            <div className="tech-service-item-icon w-embed"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none">
<rect width="7.46667" height="17.7333" rx="1.46296" fill="#EB5951"/>
<rect x="10.2656" width="7.46667" height="7.46667" rx="1.46296" fill="#EB5951"/>
<rect x="10.2656" y="10.2656" width="7.46667" height="7.46667" rx="3.73333" fill="white" fillOpacity="0.3"/>
<rect y="20.5312" width="7.46667" height="7.46667" rx="3.73333" fill="white" fillOpacity="0.3"/>
<rect x="28.002" y="28" width="7.46667" height="17.7333" rx="1.46296" transform="rotate(-180 28.002 28)" fill="#585858"/>
<rect x="28.002" y="7.46484" width="7.46667" height="7.46667" rx="3.73333" transform="rotate(-180 28.002 7.46484)" fill="white" fillOpacity="0.3"/>
<rect x="9.99609" y="20.5312" width="7.46667" height="7.46667" rx="1.46296" fill="#EB5951"/>
</svg></div>
                            <div className="tech-service-item-caption">
                                <h3 className="tech-service-item-title">Resource optimization</h3>
                                <p className="text-body">Creating profitable cooperation models that meet budget expectations while maintaining excellence.</p>
                            </div>
                        </li>
                        <li className="tech-service-item fade-up-alt">
                            <div className="tech-service-item-icon w-embed"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none">
<rect width="7.46667" height="17.7333" rx="1.46296" fill="#EB5951"/>
<rect x="10.2656" width="7.46667" height="7.46667" rx="1.46296" fill="#EB5951"/>
<rect x="10.2656" y="10.2656" width="7.46667" height="7.46667" rx="3.73333" fill="white" fillOpacity="0.3"/>
<rect y="20.5312" width="7.46667" height="7.46667" rx="3.73333" fill="white" fillOpacity="0.3"/>
<rect x="28.002" y="28" width="7.46667" height="17.7333" rx="1.46296" transform="rotate(-180 28.002 28)" fill="#585858"/>
<rect x="28.002" y="7.46484" width="7.46667" height="7.46667" rx="3.73333" transform="rotate(-180 28.002 7.46484)" fill="white" fillOpacity="0.3"/>
<rect x="9.99609" y="20.5312" width="7.46667" height="7.46667" rx="1.46296" fill="#EB5951"/>
</svg></div>
                            <div className="tech-service-item-caption">
                                <h3 className="tech-service-item-title">Agile methodology</h3>
                                <p className="text-body">Regular testing of code modules to reduce time-to-market without compromising quality.</p>
                            </div>
                        </li>
                        <li className="tech-service-item fade-up-alt">
                            <div className="tech-service-item-icon w-embed"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none">
<rect width="7.46667" height="17.7333" rx="1.46296" fill="#EB5951"/>
<rect x="10.2656" width="7.46667" height="7.46667" rx="1.46296" fill="#EB5951"/>
<rect x="10.2656" y="10.2656" width="7.46667" height="7.46667" rx="3.73333" fill="white" fillOpacity="0.3"/>
<rect y="20.5312" width="7.46667" height="7.46667" rx="3.73333" fill="white" fillOpacity="0.3"/>
<rect x="28.002" y="28" width="7.46667" height="17.7333" rx="1.46296" transform="rotate(-180 28.002 28)" fill="#585858"/>
<rect x="28.002" y="7.46484" width="7.46667" height="7.46667" rx="3.73333" transform="rotate(-180 28.002 7.46484)" fill="white" fillOpacity="0.3"/>
<rect x="9.99609" y="20.5312" width="7.46667" height="7.46667" rx="1.46296" fill="#EB5951"/>
</svg></div>
                            <div className="tech-service-item-caption">
                                <h3 className="tech-service-item-title">Microservices architecture</h3>
                                <p className="text-body">Designing systems as collections of small, independent services for maximum flexibility.</p>
                            </div>
                        </li>
                    </ul>
                    <div className="fade-up-alt">
                        <div className="tech-benefits-buttons"><a href="#contact-section" className="button button_smaller">Get expert advice</a></div>
                    </div>
                </section>
                <section id="ecosystem" className="tech-ecosystem">
                    <h2 color-word="#eb5951" text-split="" lines-slide-up="" color-words-index="1" className="tech-section-title mb-60">Node.js ecosystem we work with</h2>
                    <div className="fade-up-alt"></div>
                    <div className="fade-up-alt">
                        <div className="tech-slider-wrap">
                            <div className="swiper tech-slider w-dyn-list">
                                <div role="list" className="tech-ecosystem-grid swiper-wrapper w-dyn-items">
                                    <div role="listitem" className="swiper-slide w-dyn-item">
                                        <a href="#" className="tech-ecosystem-item w-inline-block">
                                            <div className="tech-ecosystem-item-image-wrap"><img src="/images/technologies/664af8c8588e94bdb28086bb_expressjs.svg" loading="lazy" alt="Express.js logo" className="tech-ecosystem-item-image" /></div>
                                            <div className="tech-ecosystem-item-divider"></div>
                                            <div className="tech-ecosystem-item-title">ExpressJS</div>
                                        </a>
                                    </div>
                                    <div role="listitem" className="swiper-slide w-dyn-item">
                                        <a href="#" className="tech-ecosystem-item w-inline-block">
                                            <div className="tech-ecosystem-item-image-wrap"><img src="/images/technologies/664af8da6b51cc0561ac1117_socketio.svg" loading="lazy" alt="Socket.io logo" className="tech-ecosystem-item-image" /></div>
                                            <div className="tech-ecosystem-item-divider"></div>
                                            <div className="tech-ecosystem-item-title">Socket.io</div>
                                        </a>
                                    </div>
                                    <div role="listitem" className="swiper-slide w-dyn-item">
                                        <a href="#" className="tech-ecosystem-item w-inline-block">
                                            <div className="tech-ecosystem-item-image-wrap"><img src="/images/technologies/6ac7a33e2a04f42171ef2b2c_mongodb_original_logo_icon_146424.webp" loading="lazy" alt="MongoDB logo" className="tech-ecosystem-item-image" /></div>
                                            <div
                                                className="tech-ecosystem-item-divider"></div>
                                    <div className="tech-ecosystem-item-title">MongoDB</div>
                                    </a>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <a href="#" className="tech-ecosystem-item w-inline-block">
                                        <div className="tech-ecosystem-item-image-wrap"><img src="/images/technologies/664af92314d5bed4b7e749dc_sequelize.svg" loading="lazy" alt="Sequelize logo" className="tech-ecosystem-item-image" /></div>
                                        <div className="tech-ecosystem-item-divider"></div>
                                        <div className="tech-ecosystem-item-title">Sequalize</div>
                                    </a>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <a href="#" className="tech-ecosystem-item w-inline-block">
                                        <div className="tech-ecosystem-item-image-wrap"><img src="/images/technologies/664af93508163e1a774faec0_passport.svg" loading="lazy" alt="Passport.js logo" className="tech-ecosystem-item-image" /></div>
                                        <div className="tech-ecosystem-item-divider"></div>
                                        <div className="tech-ecosystem-item-title">Passport</div>
                                    </a>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <a href="#" className="tech-ecosystem-item w-inline-block">
                                        <div className="tech-ecosystem-item-image-wrap"><img src="/images/technologies/664af961a0988a838786e054_pm2.svg" loading="lazy" alt="PM2 logo" className="tech-ecosystem-item-image" /></div>
                                        <div className="tech-ecosystem-item-divider"></div>
                                        <div className="tech-ecosystem-item-title">PM-2</div>
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="slider-buttons is-web-portal">
                            <div className="button button_slider tech-slider-prev">
                                <div className="button-slider-arrow w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
<path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2"/>
</svg></div>
                            </div>
                            <div className="button button_slider tech-slider-next">
                                <div className="button-slider-arrow w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
<path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2"/>
</svg></div>
                            </div>
                        </div>
                    </div>
            </div>
            </section>
            <section id="testimonials-section" className="tech-testimonials">
                <h2 data-testimonials-title="" text-split="" lines-slide-up="" color-words-index="4,5" color-word="#eb5951" className="tech-section-title mb-60 desktop">what our clients say… for real</h2>
                <h2 data-testimonials-title="" text-split="" lines-slide-up="" color-words-index="4,5" color-word="#eb5951" className="tech-section-title mb-60 mobile">what our clients say…<br/>for real</h2>
                <div className="fade-up-alt">
                    <div className="tech-testimonials__slider">
                        <div className="tech-testimonials__slider-wrapper tech-variant swiper w-dyn-list">
                            <div role="list" className="swiper-wrapper w-dyn-items">
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="testimonials__card tech-variant">
                                        <div className="testimonials__card-inner">
                                            <div style={{ backgroundColor: "#dbbaf4" }} className="testimonials__card-bg"></div><img loading="lazy" width="388" alt="Screenshot from TechHunt (AM) website" src="/images/technologies/69415648fb54d47025658431_68502c28fbdaa5e4f7401a80_techhunt%20(1).webp"
                                                className="testimonials__card-overview tech-variant" />
                                            <div className="testimonials__card-caption tech-variant"><img loading="lazy" alt="Client icon" src="/images/technologies/68502c460e19db138dd98e5a_kiseliova.webp" className="testimonials__card-avatar tech-variant" />
                                                <p className="testimonials__card-name">Iryna Kyselova</p>
                                                <p className="testimonials__card-position body-smaller text-uppercase">CEO, TechHunt (AM)</p>
                                            </div>
                                            <div className="testimonials__card-inner-scroller">
                                                <div className="testimonials__card-list">
                                                    <div className="testimonials__card-message-wrapper tech-variant">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Ok</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:45 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Site works great</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:56 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">On time as promised</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:57 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Reasonable price</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:58 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Will recommend</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:59 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message">
                                                            <p className="testimonials__card-message-text w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time body-smaller color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="testimonials__card tech-variant">
                                        <div className="testimonials__card-inner">
                                            <div style={{ backgroundColor: "#a0eeb0" }} className="testimonials__card-bg"></div><img loading="lazy" width="388" alt="Text screenshot from Habitat website" src="/images/technologies/68502b378775a7fe00bb4fab_habitat.webp"
                                                className="testimonials__card-overview tech-variant" />
                                            <div className="testimonials__card-caption tech-variant"><img loading="lazy" alt="Oleksandra Kozak photo, CXO at Habitat" src="/images/technologies/68502b31c839a090ed9cb36d_kozak.webp" className="testimonials__card-avatar tech-variant"
                                                />
                                                <p className="testimonials__card-name">Oleksandra Kozak</p>
                                                <p className="testimonials__card-position body-smaller text-uppercase">CXO, Habitat</p>
                                            </div>
                                            <div className="testimonials__card-inner-scroller">
                                                <div className="testimonials__card-list">
                                                    <div className="testimonials__card-message-wrapper tech-variant">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Platform handles 75k users now</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">12:28 AM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">92% satisfaction!</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">12:32 AM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">user engagement +45%</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">12:34 AM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">revenue is growing so fast 🔥</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">12:45 AM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message">
                                                            <p className="testimonials__card-message-text w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time body-smaller color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="testimonials__card tech-variant">
                                        <div className="testimonials__card-inner">
                                            <div style={{ backgroundColor: "#ffb3b3" }} className="testimonials__card-bg"></div><img loading="lazy" width="388" alt="Norwegian-Ukrainian Chamber of Commerce website screenshot" src="/images/technologies/694156c8a2a51c888dc8f3d8_68502a3f8efdae84c0a2bfa5_nucc%20(1).webp"
                                                className="testimonials__card-overview tech-variant" />
                                            <div className="testimonials__card-caption tech-variant"><img loading="lazy" alt="Client logo" src="/images/technologies/68502a0bc839a090ed9be559_pedersen.webp" className="testimonials__card-avatar tech-variant" />
                                                <p className="testimonials__card-name">Kjartan Pedersen</p>
                                                <p className="testimonials__card-position body-smaller text-uppercase">Managing Director, NUCC</p>
                                            </div>
                                            <div className="testimonials__card-inner-scroller">
                                                <div className="testimonials__card-list">
                                                    <div className="testimonials__card-message-wrapper tech-variant">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">traffic increased tenfold!</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">11:24 AM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">288 → 3,614 visitors</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">11:27 AM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">love working with specialists</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">11:28 AM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">always available</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">11:31 AM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">ok this is impressive</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">11:31 AM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message">
                                                            <p className="testimonials__card-message-text w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time body-smaller color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="testimonials__card tech-variant">
                                        <div className="testimonials__card-inner">
                                            <div style={{ backgroundColor: "#bfecff" }} className="testimonials__card-bg"></div><img loading="lazy" width="388" alt="Coinweb website page screenshot" src="/images/technologies/69415707d03780662cf56620_coinweb.webp"
                                                className="testimonials__card-overview tech-variant" />
                                            <div className="testimonials__card-caption tech-variant"><img loading="lazy" alt="Shawn Munir photo, COO at Coinweb" src="/images/technologies/6850286683615deed2605b11_munir.webp" className="testimonials__card-avatar tech-variant"
                                                />
                                                <p className="testimonials__card-name">Shawn Munir</p>
                                                <p className="testimonials__card-position body-smaller text-uppercase">COO, Coinweb</p>
                                            </div>
                                            <div className="testimonials__card-inner-scroller">
                                                <div className="testimonials__card-list">
                                                    <div className="testimonials__card-message-wrapper tech-variant">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Website is LIVE</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">3:24 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Bookings increased immediately</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">3:56 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Super responsive team</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">3:57 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Thanks for the quick fixes</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:09 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Respect how you handle everythin</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:12 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message">
                                                            <p className="testimonials__card-message-text w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time body-smaller color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="testimonials__card tech-variant">
                                        <div className="testimonials__card-inner">
                                            <div style={{ backgroundColor: "#f8ca86" }} className="testimonials__card-bg"></div><img loading="lazy" width="388" alt="Hexagon agency website screenshot" src="/images/technologies/68502798cd0fd320d06be075_hexagon.webp"
                                                className="testimonials__card-overview tech-variant" />
                                            <div className="testimonials__card-caption tech-variant"><img loading="lazy" alt="Sviatoslav Iablonsky photo, CEO at Hexagon agency" src="/images/technologies/685023339af3e8fa707e5d2c_iablonsky.webp" className="testimonials__card-avatar tech-variant"
                                                />
                                                <p className="testimonials__card-name">Sviatoslav Iablonsky</p>
                                                <p className="testimonials__card-position body-smaller text-uppercase">CEO, Hexagon Agency</p>
                                            </div>
                                            <div className="testimonials__card-inner-scroller">
                                                <div className="testimonials__card-list">
                                                    <div className="testimonials__card-message-wrapper tech-variant">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">end client loves it!</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">2:34 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">conversions up by 20% already</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">2:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">hitting all deadlines like pros</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">2:56 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">even the crazy tight ones</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">2:59 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">even the crazy tight ones</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">3:09 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message">
                                                            <p className="testimonials__card-message-text w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time body-smaller color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="testimonials__card tech-variant">
                                        <div className="testimonials__card-inner">
                                            <div style={{ backgroundColor: "#ed9315" }} className="testimonials__card-bg"></div><img loading="lazy" width="388" alt="Hive website image" src="/images/technologies/6aa95992835bec44feecea38_hive-project%20(1).webp"
                                                className="testimonials__card-overview tech-variant" />
                                            <div className="testimonials__card-caption tech-variant"><img loading="lazy" alt="Kotryna Žukauskaitė photo" src="/images/technologies/6722311109ddd6473f33fe99_Group%2063854.webp" className="testimonials__card-avatar tech-variant"
                                                />
                                                <p className="testimonials__card-name">Kotryna Žukauskaitė</p>
                                                <p className="testimonials__card-position body-smaller text-uppercase">Project Manager, Researcher</p>
                                            </div>
                                            <div className="testimonials__card-inner-scroller">
                                                <div className="testimonials__card-list">
                                                    <div className="testimonials__card-message-wrapper tech-variant">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Have You sent me invoice?</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">And once again</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">What a great week </p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:56 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">with your fellas</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:56 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Great guys, perfect pro!</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:57 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message">
                                                            <p className="testimonials__card-message-text w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time body-smaller color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="testimonials__card tech-variant">
                                        <div className="testimonials__card-inner">
                                            <div style={{ backgroundColor: "#ffcfcf" }} className="testimonials__card-bg"></div><img loading="lazy" width="388" alt="ONELINE agency website image" src="/images/technologies/6aa95a0dc043c50f1ab78970_one-line%20(1).webp"
                                                className="testimonials__card-overview tech-variant" />
                                            <div className="testimonials__card-caption tech-variant"><img loading="lazy" alt="Sami Gashi photo, ONELINE agency" src="/images/technologies/6542649d61617fe267c93157_one-line%202.webp"
                                                    className="testimonials__card-avatar tech-variant" />
                                                <p className="testimonials__card-name">Sami Gashi</p>
                                                <p className="testimonials__card-position body-smaller text-uppercase">Managing partner at One-line</p>
                                            </div>
                                            <div className="testimonials__card-inner-scroller">
                                                <div className="testimonials__card-list">
                                                    <div className="testimonials__card-message-wrapper tech-variant">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">impressive</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">10:10</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">fast and precise delivery</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">10:10</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">thanks!</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">10:11</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">you&#x27;re MACHINES!</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">10:11</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message">
                                                            <p className="testimonials__card-message-text w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time body-smaller color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="testimonials__card tech-variant">
                                        <div className="testimonials__card-inner">
                                            <div style={{ backgroundColor: "#ffde82" }} className="testimonials__card-bg"></div><img loading="lazy" width="388" alt="Saclab website screenshot" src="/images/technologies/6aa958df5478b4daee425e17_SACLAB%20(2).webp"
                                                className="testimonials__card-overview tech-variant" />
                                            <div className="testimonials__card-caption tech-variant"><img loading="lazy" alt="Oliver Stueck photo, Founder of Saclab" src="/images/technologies/64e88f60265e5590a3566315_avatar2.webp" className="testimonials__card-avatar tech-variant"
                                                />
                                                <p className="testimonials__card-name">Oliver Stueck</p>
                                                <p className="testimonials__card-position body-smaller text-uppercase">Founder of Saclab</p>
                                            </div>
                                            <div className="testimonials__card-inner-scroller">
                                                <div className="testimonials__card-list">
                                                    <div className="testimonials__card-message-wrapper tech-variant">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Oh, it’s ready</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Does what it should</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Solid work, just could be faster</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:56 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Thanks for the effort</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:56 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message">
                                                            <p className="testimonials__card-message-text w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time body-smaller color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div role="listitem" className="swiper-slide w-dyn-item">
                                    <div className="testimonials__card tech-variant">
                                        <div className="testimonials__card-inner">
                                            <div style={{ backgroundColor: "#A0EEB0" }} className="testimonials__card-bg"></div><img loading="lazy" width="388" alt="Beste-kredittkort.no website screenshot" src="/images/technologies/662a3cbb220a8a5f47466444_NEW.webp" className="testimonials__card-overview tech-variant"
                                            />
                                            <div className="testimonials__card-caption tech-variant"><img loading="lazy" alt="Stian Skjelbred photo" src="/images/technologies/64e88acd34d94c9e7d195712_avatar.webp" className="testimonials__card-avatar tech-variant" />
                                                <p className="testimonials__card-name">Stian Skjelbred</p>
                                                <p className="testimonials__card-position body-smaller text-uppercase">Norwegian internet entrepreneur</p>
                                            </div>
                                            <div className="testimonials__card-inner-scroller">
                                                <div className="testimonials__card-list">
                                                    <div className="testimonials__card-message-wrapper tech-variant">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">OMFG</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Holy crap</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">This is amazing</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">WTF!! SO NICE❤️</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper">
                                                        <div className="testimonials__card-message tech-variant">
                                                            <p className="testimonials__card-message-text tech-variant">Exactly what we wanted</p>
                                                            <p className="testimonials__card-message-time tech-variant color-white-70">4:54 PM</p>
                                                        </div>
                                                    </div>
                                                    <div className="testimonials__card-message-wrapper w-condition-invisible">
                                                        <div className="testimonials__card-message">
                                                            <p className="testimonials__card-message-text w-dyn-bind-empty"></p>
                                                            <p className="testimonials__card-message-time body-smaller color-white-70 w-dyn-bind-empty"></p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="slider-buttons">
                            <div className="button button_slider testimonials-slider-prev">
                                <div className="button-slider-arrow w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
<path d="M15 6L9 12L15 18" stroke="currentColor" strokeWidth="2"/>
</svg></div>
                            </div>
                            <div className="button button_slider testimonials-slider-next">
                                <div className="button-slider-arrow w-embed"><svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none">
<path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="2"/>
</svg></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
        <aside className="tech-aside mobile-fixed is-sticky">
            <div data-w-id="4f738d8d-1f64-d1ba-6dd5-08506493f8c2" className="fade-up-alt_desktop">
                <div className="cta-bn__ceo">
                    <div className="hide-mob-landscape">
                        <div className="cta-bn__img"><img src="/images/technologies/sunil-panchani-director.jpg" loading="lazy" alt="Sunil Panchani photo, CEO and co-founder of TechForbs" className="img_cover" /></div>
                        <div className="cta-bn__content">
                            <div className="cta-bn__name">Sunil Panchani</div>
                            <div className="cta-bn__position">Founder & Director, TechForbs</div>
                        </div>
                    </div><a href="#contact-section" className="button button_smaller button_red cta-btn-contact"><strong>Contact</strong></a></div>
            </div>
        </aside>
        </div>
        <BrandLogos />
        <div className="tech-main-inner-wider v2">
            <div className="w100">
                <div className="fade-up-alt">
                    <CtaBanner
                      titlePrefix="Engineering a fast"
                      titleAccent="Node.js"
                      title="API architecture?"
                      ctaLabel="Book a call"
                    />
                </div>
        </div>
        </div>
        <div className="tech-main-inner margin-bottom-7-5 overflow-hidden">
            <div className="tech-content">
                <section id="faq" className="tech-faq">
                    <h2 lines-slide-up="" text-split="" className="tech-section-title mb-60">Frequently asked questions (FAQ)</h2>
                    <div className="w-dyn-list">
                        <div itemType="https://schema.org/FAQPage" itemScope={true} role="list" className="faq w-dyn-items">
                            <div role="listitem" className="fade-up-alt w-dyn-item">
                                <div data-hover="false" data-delay="0" itemProp="mainEntity" itemScope={true} itemType="https://schema.org/Question" className="faq-item w-dropdown">
                                    <div className="faq-item-header w-dropdown-toggle">
                                        <div className="faq-item-header-icon">
                                            <div className="faq-item-header-icon-line"></div>
                                            <div className="faq-item-header-icon-line rotated"></div>
                                        </div>
                                        <div itemProp="name">How fast can I hire TechForbs Node.js agency’s nearshore talents?</div>
                                    </div>
                                    <nav className="faq-item-header-dropdown w-dropdown-list">
                                        <div itemProp="acceptedAnswer" itemScope={true} itemType="https://schema.org/Answer" className="faq-item-header-dropdown-inner">
                                            <div itemProp="text" className="w-richtext">
                                                <p>This parameter depends primarily on the number of specialists with the required list of skills in the nearby talent pool. If we talk specifically about our Node.js development company, most often, hiring
                                                    takes one to two weeks.</p>
                                            </div>
                                        </div>
                                    </nav>
                                </div>
                            </div>
                            <div role="listitem" className="fade-up-alt w-dyn-item">
                                <div data-hover="false" data-delay="0" itemProp="mainEntity" itemScope={true} itemType="https://schema.org/Question" className="faq-item w-dropdown">
                                    <div className="faq-item-header w-dropdown-toggle">
                                        <div className="faq-item-header-icon">
                                            <div className="faq-item-header-icon-line"></div>
                                            <div className="faq-item-header-icon-line rotated"></div>
                                        </div>
                                        <div itemProp="name">Which companies use Node.js for software development?</div>
                                    </div>
                                    <nav className="faq-item-header-dropdown w-dropdown-list">
                                        <div itemProp="acceptedAnswer" itemScope={true} itemType="https://schema.org/Answer" className="faq-item-header-dropdown-inner">
                                            <div itemProp="text" className="w-richtext">
                                                <p>The list of companies actively using this tool includes Netflix, NASA, Trello, PayPal, LinkedIn, Walmart, Uber, Twitter, Yahoo, eBay, and GoDaddy.</p>
                                            </div>
                                        </div>
                                    </nav>
                                </div>
                            </div>
                            <div role="listitem" className="fade-up-alt w-dyn-item">
                                <div data-hover="false" data-delay="0" itemProp="mainEntity" itemScope={true} itemType="https://schema.org/Question" className="faq-item w-dropdown">
                                    <div className="faq-item-header w-dropdown-toggle">
                                        <div className="faq-item-header-icon">
                                            <div className="faq-item-header-icon-line"></div>
                                            <div className="faq-item-header-icon-line rotated"></div>
                                        </div>
                                        <div itemProp="name">How does outsourcing to a Node.js development company work?</div>
                                    </div>
                                    <nav className="faq-item-header-dropdown w-dropdown-list">
                                        <div itemProp="acceptedAnswer" itemScope={true} itemType="https://schema.org/Answer" className="faq-item-header-dropdown-inner">
                                            <div itemProp="text" className="w-richtext">
                                                <p>Outsourcing of Node js development services involves transferring tasks on planning, development, and technical support of your Node.js-based project to your remote contractor. The terms of cooperation are
                                                    outlined in more detail in the NDA, which you and the hired company will need to sign.</p>
                                            </div>
                                        </div>
                                    </nav>
                                </div>
                            </div>
                            <div role="listitem" className="fade-up-alt w-dyn-item">
                                <div data-hover="false" data-delay="0" itemProp="mainEntity" itemScope={true} itemType="https://schema.org/Question" className="faq-item w-dropdown">
                                    <div className="faq-item-header w-dropdown-toggle">
                                        <div className="faq-item-header-icon">
                                            <div className="faq-item-header-icon-line"></div>
                                            <div className="faq-item-header-icon-line rotated"></div>
                                        </div>
                                        <div itemProp="name">What kind of applications can you build using Node js?</div>
                                    </div>
                                    <nav className="faq-item-header-dropdown w-dropdown-list">
                                        <div itemProp="acceptedAnswer" itemScope={true} itemType="https://schema.org/Answer" className="faq-item-header-dropdown-inner">
                                            <div itemProp="text" className="w-richtext">
                                                <p>Today, it is widely used for custom web app and website building, as well as for the development of more narrow-focused solutions, such as IoT systems, APIs, real-time chats, real-time collaboration tools,
                                                    streaming apps, apps based on microservices architecture, wrap-ups, and much more.</p>
                                            </div>
                                        </div>
                                    </nav>
                                </div>
                            </div>
                            <div role="listitem" className="fade-up-alt w-dyn-item">
                                <div data-hover="false" data-delay="0" itemProp="mainEntity" itemScope={true} itemType="https://schema.org/Question" className="faq-item w-dropdown">
                                    <div className="faq-item-header w-dropdown-toggle">
                                        <div className="faq-item-header-icon">
                                            <div className="faq-item-header-icon-line"></div>
                                            <div className="faq-item-header-icon-line rotated"></div>
                                        </div>
                                        <div itemProp="name">What are some disadvantages of Node.js?</div>
                                    </div>
                                    <nav className="faq-item-header-dropdown w-dropdown-list">
                                        <div itemProp="acceptedAnswer" itemScope={true} itemType="https://schema.org/Answer" className="faq-item-header-dropdown-inner">
                                            <div itemProp="text" className="w-richtext">
                                                <p>While Node.js can be used for projects with complex business logic, it is not the best choice for solutions with long-running computations.</p>
                                            </div>
                                        </div>
                                    </nav>
                                </div>
                            </div>
                            <div role="listitem" className="fade-up-alt w-dyn-item">
                                <div data-hover="false" data-delay="0" itemProp="mainEntity" itemScope={true} itemType="https://schema.org/Question" className="faq-item w-dropdown">
                                    <div className="faq-item-header w-dropdown-toggle">
                                        <div className="faq-item-header-icon">
                                            <div className="faq-item-header-icon-line"></div>
                                            <div className="faq-item-header-icon-line rotated"></div>
                                        </div>
                                        <div itemProp="name">What key factors should I consider when selecting a Node JS development company?</div>
                                    </div>
                                    <nav className="faq-item-header-dropdown w-dropdown-list">
                                        <div itemProp="acceptedAnswer" itemScope={true} itemType="https://schema.org/Answer" className="faq-item-header-dropdown-inner">
                                            <div itemProp="text" className="w-richtext">
                                                <p>When choosing a Node.js web development company, first, you should define your project requirements and assess the expertise needed from Node.js developers. Then, you have to check your future contractor’s
                                                    portfolio, its client testimonials and reviews, as well as its industry experience. After these things are clarified, you can conduct a personal interview to understand the company’s culture, discuss
                                                    your specific requirements, and consider the engagement models the company offers.</p>
                                            </div>
                                        </div>
                                    </nav>
                                </div>
                            </div>
                            <div role="listitem" className="fade-up-alt w-dyn-item">
                                <div data-hover="false" data-delay="0" itemProp="mainEntity" itemScope={true} itemType="https://schema.org/Question" className="faq-item w-dropdown">
                                    <div className="faq-item-header w-dropdown-toggle">
                                        <div className="faq-item-header-icon">
                                            <div className="faq-item-header-icon-line"></div>
                                            <div className="faq-item-header-icon-line rotated"></div>
                                        </div>
                                        <div itemProp="name">How does Node.js handle real-time data processing in web development applications?</div>
                                    </div>
                                    <nav className="faq-item-header-dropdown w-dropdown-list">
                                        <div itemProp="acceptedAnswer" itemScope={true} itemType="https://schema.org/Answer" className="faq-item-header-dropdown-inner">
                                            <div itemProp="text" className="w-richtext">
                                                <p>Node.js supports a single-threaded event loop that enables it to deal with multiple concurrent client requests in real-time.</p>
                                            </div>
                                        </div>
                                    </nav>
                                </div>
                            </div>
                            <div role="listitem" className="fade-up-alt w-dyn-item">
                                <div data-hover="false" data-delay="0" itemProp="mainEntity" itemScope={true} itemType="https://schema.org/Question" className="faq-item w-dropdown">
                                    <div className="faq-item-header w-dropdown-toggle">
                                        <div className="faq-item-header-icon">
                                            <div className="faq-item-header-icon-line"></div>
                                            <div className="faq-item-header-icon-line rotated"></div>
                                        </div>
                                        <div itemProp="name">How will I be able to maintain and update my project once it’s over?</div>
                                    </div>
                                    <nav className="faq-item-header-dropdown w-dropdown-list">
                                        <div itemProp="acceptedAnswer" itemScope={true} itemType="https://schema.org/Answer" className="faq-item-header-dropdown-inner">
                                            <div itemProp="text" className="w-richtext">
                                                <p>Once your product or service is available to a wider audience, your Node.js development firm must provide you with ongoing technical support services, as well as take on optimization and scaling tasks to
                                                    maximize its lifecycle.</p>
                                            </div>
                                        </div>
                                    </nav>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
            <aside className="tech-aside is-empty"></aside><img src="/images/technologies/65c10674a411d43cce6bf630_content-line-3.svg" loading="lazy" alt="" className="tech-faq-decor" /></div>
    </main>
    <ContactSection />
    
        </main>
        <Footer />
      </div>
    </SmoothScroll>
  );
}
