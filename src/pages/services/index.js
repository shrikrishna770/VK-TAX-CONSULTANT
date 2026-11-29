import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";

import Seo, { breadcrumbSchema } from "../../components/Seo";
import PageHero from "../../components/PageHero";
import ServiceIcon from "../../components/icons";
import ServiceSearch from "../../components/ServiceSearch";
import Pricing from "../../components/Pricing";
import { SERVICES, SERVICE_CATEGORIES } from "../../data/site";

export default function Services() {
  return (
    <div className="services-page">
      <Seo
        title="Tax & Compliance Services in Ghaziabad | VK Tax Consultant"
        description="Explore startup incorporation, MSME Udyam, GST registration & returns, ITR filing, TDS, payroll and compliance services from VK Tax Consultant in Ghaziabad & Noida."
        keywords="GST registration Ghaziabad, company registration Ghaziabad, ITR filing Noida, Udyam registration, TDS compliance, VK Tax Consultant services"
        path="/services"
        jsonLd={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])}
      />

      <PageHero
        eyebrow="Our Services"
        title={
          <>
            Complete Compliance for <br />
            <span className="accent-text">Growing</span> Businesses.
          </>
        }
      >
        From registrations and regular filings to accounting and payroll — one team for all your tax and compliance
        needs.
      </PageHero>

      <section className="detailed-services">
        <div className="container">
          <ServiceSearch />
          <div className="services-grid-large">
            {SERVICES.map((s, i) => (
              <article key={s.slug} className="service-item-card reveal" style={{ "--delay": `${i * 0.08}s` }}>
                <div className="icon-box">
                  <ServiceIcon name={s.icon} size={32} />
                </div>
                <h2>{s.title}</h2>
                <p>{s.description}</p>
                <ul className="service-features">
                  {s.features.slice(0, 4).map((f) => (
                    <li key={f}>
                      <CheckCircle2 size={16} aria-hidden="true" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}`} className="service-more">
                  Details &amp; documents <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </article>
            ))}
            <article className="service-item-card service-cta-card reveal">
              <h2>Not sure which service you need?</h2>
              <p>Book a free consultation and we will recommend the right plan for your situation.</p>
              <div className="service-cta-actions">
                <Link href="/contact#consultation" className="primary-button">
                  Book a Consultation
                </Link>
                <Link href="/services#directory" className="secondary-button">
                  Browse All Categories
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="service-directory" id="directory">
        <div className="container">
          <div className="directory-header reveal">
            <h2>All Services by Category</h2>
            <p>Browse our full list of startup, registration, GST, income tax and compliance services.</p>
          </div>
          <div className="directory-grid">
            {SERVICE_CATEGORIES.map((cat) => (
              <div key={cat.id} className="directory-card reveal">
                <h3>
                  <ServiceIcon name={cat.icon} size={20} />
                  {cat.title}
                </h3>
                <ul>
                  {cat.items.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/services/${item.slug}`}>
                        <span>{item.title}</span>
                        <span className="directory-link-meta">
                          {item.pricing?.startingFrom && (
                            <span className="directory-price-pill">{item.pricing.startingFrom}</span>
                          )}
                          <ArrowRight size={14} aria-hidden="true" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Pricing />

    </div>
  );
}
