import Link from "next/link";
import { CheckCircle2, FileText, Users, ArrowRight, Clock, ShieldCheck, MessageCircle, Phone } from "lucide-react";

import Seo, { breadcrumbSchema, faqSchema, howToSchema } from "../../components/Seo";
import ServiceIcon from "../../components/icons";
import FaqSection from "../../components/FaqSection";
import { SITE, SERVICES, ALL_SERVICES, FAQS, getService, whatsappUrl } from "../../data/site";

export function getStaticPaths() {
  return { paths: ALL_SERVICES.map((s) => ({ params: { slug: s.slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  return { props: { slug: params.slug } };
}

export default function ServicePage({ slug }) {
  const service = getService(slug);
  const path = `/services/${slug}`;
  const others = (
    service.category
      ? ALL_SERVICES.filter((s) => s.category === service.category && s.slug !== slug)
      : SERVICES.filter((s) => s.slug !== slug)
  ).slice(0, 6);
  const pageFaqs = service.faqs && service.faqs.length > 0 ? service.faqs : FAQS;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.title,
    areaServed: [
      { "@type": "City", name: "Ghaziabad" },
      { "@type": "Country", name: "India" },
    ],
    provider: { "@id": `${SITE.url}/#business` },
    ...(service.pricing?.startingFrom
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            price: service.pricing.startingFrom.replace(/[^0-9]/g, ""),
            description: `${service.pricing.billing}. ${service.pricing.govtFeeNote}`,
          },
        }
      : {}),
  };

  // Local keyword in every title where it fits within ~62 characters.
  const withCity = `${service.title} in Ghaziabad | ${SITE.name}`;
  const seoTitle = withCity.length <= 62 ? withCity : `${service.title} | ${SITE.name}`;

  // Keep meta descriptions within ~155 chars so search results do not truncate them mid-sentence.
  const fullDescription = `${service.short} Expert ${service.title} assistance from ${SITE.name} in Ghaziabad & across India.`;
  const seoDescription =
    fullDescription.length <= 158 ? fullDescription : service.short.length <= 158 ? service.short : `${service.short.slice(0, 154).replace(/\s+\S*$/, "")}…`;

  return (
    <div className="services-page service-detail">
      <Seo
        title={seoTitle}
        description={seoDescription}
        keywords={`${service.title}, ${service.title} in Ghaziabad, ${service.title} Noida, ${service.title} online India, ${service.category || "Tax"} consultant Ghaziabad, ${SITE.name}`}
        path={path}
        jsonLd={[
          serviceSchema,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path },
          ]),
          faqSchema(pageFaqs),
          ...(service.steps ? [howToSchema(`${service.title} Registration Process`, service.short, service.steps)] : []),
        ]}
      />

      <section className="service-hero">
        <div className="container service-hero-grid">
          <div className="service-hero-main hero-in">
            <span className="service-hero-pill">
              <ServiceIcon name={service.icon} size={15} />
              {service.category ? `${service.category} · ${service.title}` : service.title}
            </span>
            <h1>
              {service.title} <span className="service-hero-accent">in Ghaziabad &amp; India</span>
            </h1>
            <p className="service-hero-sub">{service.description}</p>

            <div className="service-hero-badges">
              <span><ShieldCheck size={16} aria-hidden="true" /> 100% Online &amp; Compliant</span>
              <span><CheckCircle2 size={16} aria-hidden="true" /> Fixed Upfront Quote</span>
              {service.pricing?.turnaround && (
                <span><Clock size={16} aria-hidden="true" /> {service.pricing.turnaround}</span>
              )}
            </div>

            <div className="service-hero-actions">
              <Link href={`/contact?service=${service.slug}#consultation`} className="primary-button">
                Book Free Consultation <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl(`Hello, I need assistance with ${service.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="service-hero-wa"
              >
                <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="service-hero-card hero-in hero-in-delay">
            <div className="hero-card-top">
              <div>
                <span className="hero-card-label">
                  {service.pricing ? "Professional Fee Starting From" : "Consultation"}
                </span>
                <div className="hero-card-price">
                  <strong>{service.pricing ? service.pricing.startingFrom : "Custom Quote"}</strong>
                  {service.pricing?.billing && <span>{service.pricing.billing}</span>}
                </div>
              </div>
              <div className="hero-card-icon">
                <ServiceIcon name={service.icon} size={22} />
              </div>
            </div>

            {service.pricing?.govtFeeNote && (
              <p className="hero-card-note">{service.pricing.govtFeeNote}</p>
            )}

            <ul className="hero-card-list">
              {service.features.slice(0, 3).map((f) => (
                <li key={f}><CheckCircle2 size={15} aria-hidden="true" /> {f}</li>
              ))}
            </ul>

            <div className="hero-card-actions">
              <Link href={`/contact?service=${service.slug}#consultation`} className="primary-button">
                Get Started Now <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a href={`tel:${SITE.phones[0].tel}`} className="secondary-button">
                <Phone size={15} aria-hidden="true" /> Call {SITE.phones[0].display}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="container detail-grid">
        <div className="detail-main">
          <nav className="detail-jump-nav" aria-label="Page sections">
            {service.overview && <a href="#overview">Overview</a>}
            <a href="#included">Included</a>
            <a href="#documents">Documents</a>
            {service.steps && <a href="#process">Process</a>}
            {service.compliance && <a href="#compliance">Compliance</a>}
            <a href="#faq">FAQs</a>
          </nav>

          {service.overview && (
            <div id="overview" className="detail-block reveal">
              <h2>About {service.title}</h2>
              <div className="detail-copy">
                {service.overview.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          )}

          <div id="included" className="detail-block reveal">
            <h2><CheckCircle2 size={20} aria-hidden="true" /> What&apos;s included</h2>
            <ul className="service-features detail-checklist-grid">
              {service.features.map((f) => (
                <li key={f}><CheckCircle2 size={16} aria-hidden="true" /> <span>{f}</span></li>
              ))}
            </ul>
          </div>

          <div className="detail-block reveal">
            <h2><Users size={20} aria-hidden="true" /> Who it&apos;s for</h2>
            <ul className="service-features detail-checklist-grid">
              {service.whoFor.map((w) => (
                <li key={w}><CheckCircle2 size={16} aria-hidden="true" /> <span>{w}</span></li>
              ))}
            </ul>
          </div>

          <div id="documents" className="detail-block reveal">
            <h2><FileText size={20} aria-hidden="true" /> Documents typically required</h2>
            <ul className="service-features detail-checklist-grid">
              {service.documents.map((d) => (
                <li key={d}><CheckCircle2 size={16} aria-hidden="true" /> <span>{d}</span></li>
              ))}
            </ul>
            <p className="detail-note">Exact requirements depend on your case — we will confirm during the consultation.</p>
          </div>

          {service.eligibility && (
            <div className="detail-block reveal">
              <h2>Eligibility requirements</h2>
              <ul className="service-features detail-checklist-grid">
                {service.eligibility.map((item) => (
                  <li key={item}><CheckCircle2 size={16} aria-hidden="true" /> <span>{item}</span></li>
                ))}
              </ul>
            </div>
          )}

          {service.steps && (
            <div id="process" className="detail-block reveal">
              <h2>Step-by-step registration process</h2>
              <ol className="detail-steps">
                {service.steps.map((step, idx) => (
                  <li key={step.title}>
                    <span className="step-badge" aria-hidden="true">{String(idx + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{step.title}</strong>
                      <span>{step.detail}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {service.registrations && (
            <div className="detail-block reveal">
              <h2>Applicable licences &amp; registrations</h2>
              <div className="detail-subgrid">
                {service.registrations.map((reg) => (
                  <div key={reg.name} className="detail-subcard">
                    <h3>{reg.name}</h3>
                    <p>{reg.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(service.advantages || service.disadvantages) && (
            <div className="detail-block reveal">
              <h2>Advantages &amp; limitations</h2>
              <div className="detail-pros-cons">
                {service.advantages && (
                  <div className="detail-subcard">
                    <h3>Advantages</h3>
                    <ul className="service-features">
                      {service.advantages.map((item) => (
                        <li key={item}><CheckCircle2 size={16} aria-hidden="true" /> {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {service.disadvantages && (
                  <div className="detail-subcard">
                    <h3>Things to consider</h3>
                    <ul className="service-features">
                      {service.disadvantages.map((item) => (
                        <li key={item}><CheckCircle2 size={16} aria-hidden="true" /> {item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

          {service.compliance && (
            <div id="compliance" className="detail-block reveal">
              <h2>Taxation &amp; ongoing compliance</h2>
              <div className="detail-pros-cons">
                {service.compliance.map((group) => (
                  <div key={group.title} className="detail-subcard">
                    <h3>{group.title}</h3>
                    <ul className="service-features">
                      {group.points.map((pt) => (
                        <li key={pt}><CheckCircle2 size={16} aria-hidden="true" /> {pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.fees && (
            <div className="detail-block reveal">
              <h2>Government application fees &amp; timeline</h2>
              <div className="detail-fee-table">
                {service.fees.map((row) => (
                  <div key={row.item} className="detail-fee-row">
                    <span>{row.item}</span>
                    <strong>{row.fee}</strong>
                  </div>
                ))}
              </div>
              <p className="detail-note">Professional service charges are additional and quoted upfront before work begins.</p>
              {service.timeline && (
                <div className="detail-timeline">
                  <h3>Factors affecting registration timeline</h3>
                  <ul className="service-features">
                    {service.timeline.map((t) => (
                      <li key={t}><CheckCircle2 size={16} aria-hidden="true" /> {t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {service.conversions && (
            <div className="detail-block reveal">
              <h2>Scaling up: Conversion options</h2>
              <div className="detail-pros-cons">
                {service.conversions.map((conv) => (
                  <div key={conv.title} className="detail-subcard">
                    <h3>{conv.title}</h3>
                    <ol className="detail-mini-steps">
                      {conv.steps.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="detail-aside">
          <div className="aside-card">
            <h2>Get started with {service.title}</h2>
            {service.pricing && (
              <p className="aside-quick-price">
                Starting from <strong>{service.pricing.startingFrom}</strong> · {service.pricing.turnaround}
              </p>
            )}
            <p>Free consultation and a fixed quote before any work begins.</p>
            <Link href={`/contact?service=${service.slug}#consultation`} className="primary-button">
              Book a Consultation
            </Link>
            <a href={`tel:${SITE.phones[0].tel}`} className="secondary-button">
              Call {SITE.phones[0].display}
            </a>
          </div>
          <div className="aside-card">
            <h2>Other services</h2>
            <ul className="aside-links">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}`}>
                    <span>{o.title}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <FaqSection faqs={pageFaqs} />
    </div>
  );
}
