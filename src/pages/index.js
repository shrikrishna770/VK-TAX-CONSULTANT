import Link from "next/link";
import EmailText from "../components/EmailText";
import { ArrowRight, ShieldCheck, Search, Layers, CheckCircle, MessageCircle } from "lucide-react";

import Seo, { businessSchema, faqSchema, websiteSchema } from "../components/Seo";
import PracticeExplorer from "../components/PracticeExplorer";
import ServiceSearch from "../components/ServiceSearch";
import LeadForm from "../components/LeadForm";
import Pricing from "../components/Pricing";
import Testimonials from "../components/Testimonials";
import FaqSection from "../components/FaqSection";
import ComplianceTracker from "../components/ComplianceTracker";
import { SITE, CATALOG_SERVICES, SERVICE_CATEGORIES, FAQS, whatsappUrl } from "../data/site";

const PROCESS = [
  { step: "01", title: "Understand", desc: "A free consultation to understand your income, business structure and current compliance status.", icon: Search },
  { step: "02", title: "Plan", desc: "A clear list of documents, timelines and a fixed quote — shared upfront before any work starts.", icon: Layers },
  { step: "03", title: "File & Follow Up", desc: "Accurate, on-time filings with acknowledgements shared, and reminders for upcoming due dates.", icon: CheckCircle },
];

const HIGHLIGHTS = [
  { value: `Since ${SITE.foundingYear}`, label: "Serving Ghaziabad & Pan-India" },
  { value: `${CATALOG_SERVICES.length}+`, label: `Services across ${SERVICE_CATEGORIES.length} categories` },
  { value: "Mon – Sat", label: "Office open 6 days" },
  { value: "100% Online", label: "Share documents on WhatsApp / email" },
];

export default function Home() {
  return (
    <div className="home-wrapper">
      <Seo
        title="VK Tax Consultant | GST, ITR, MCA & Startup Services"
        description="Startup registration, MSME Udyam, GST, Income Tax (ITR), TDS, MCA filings and accounting services in Ghaziabad & across India."
        path="/"
        jsonLd={[websiteSchema(), businessSchema(), faqSchema(FAQS)]}
      />

      {/* Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content hero-in">
            <div className="hero-badge">
              EST. {SITE.foundingYear} · GHAZIABAD &amp; PAN-INDIA
            </div>
            <h1 className="hero-title">
              Mastery in <br />
              <span className="serif-italic">Every</span> Ledger.
            </h1>
            <p className="hero-subtitle">
              From business incorporation and registrations to GST, income tax, MCA filings and payroll —
              handled accurately for individuals, startups, SMEs and NGOs across India.
            </p>
            <div className="hero-actions">
              <Link href="#consultation" className="primary-btn">
                Book a Free Consultation
                <ArrowRight size={20} aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl("Hello, I would like to submit my documents for a service.")}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-btn"
              >
                <MessageCircle size={18} aria-hidden="true" /> Submit Docs on WhatsApp
              </a>
            </div>
            <ServiceSearch />
          </div>

          <div className="hero-visual hero-in hero-in-delay">
            <ComplianceTracker />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="highlights" aria-label="Highlights">
        <div className="container highlights-grid">
          {HIGHLIGHTS.map((h) => (
            <div key={h.label} className="highlight reveal">
              <div className="highlight-value">{h.value}</div>
              <div className="highlight-label">{h.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Practice Areas Ticker */}
      <div className="practice-marquee" aria-hidden="true">
        <div className="practice-marquee-track">
          {[
            "Proprietorship",
            "Private Limited Company",
            "LLP Registration",
            "GST Registration & Returns",
            "Income Tax (ITR)",
            "TDS 24Q / 26Q",
            "MCA AOC-4 & MGT-7",
            "Udyam MSME",
            "PF & ESIC",
            "FSSAI Compliance",
            "Bookkeeping & MIS",
            "Proprietorship",
            "Private Limited Company",
            "LLP Registration",
            "GST Registration & Returns",
            "Income Tax (ITR)",
            "TDS 24Q / 26Q",
            "MCA AOC-4 & MGT-7",
            "Udyam MSME",
            "PF & ESIC",
            "FSSAI Compliance",
            "Bookkeeping & MIS",
          ].map((item, idx) => (
            <span key={`${item}-${idx}`} className="marquee-pill">
              {item}
            </span>
          ))}
        </div>
      </div>

      <PracticeExplorer />

      {/* Editorial Process */}
      <section className="editorial-process" id="process">
        <div className="container editorial-grid">
          <div className="editorial-sticky reveal">
            <span className="eyebrow">How We Work</span>
            <h2 className="section-heading align-left">From first call to filed acknowledgement.</h2>
            <p className="editorial-lead">
              Whether you are an individual filing ITR, a founder incorporating a company, or an SME managing monthly
              GST and payroll — our workflow stays transparent at every step.
            </p>
            <ul className="editorial-pillars">
              <li><ShieldCheck size={16} aria-hidden="true" /> CA / CS &amp; tax practitioner oversight</li>
              <li><CheckCircle size={16} aria-hidden="true" /> Fixed quote shared before work begins</li>
              <li><Layers size={16} aria-hidden="true" /> 100% online document handling via WhatsApp &amp; email</li>
            </ul>
          </div>

          <div className="editorial-steps">
            {PROCESS.map((p) => (
              <div key={p.step} className="editorial-step reveal">
                <span className="editorial-step-num">{p.step}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Pricing />
      <Testimonials />
      <FaqSection faqs={FAQS} />

      {/* Consultation form */}
      <section className="form-section" id="consultation">
        <div className="container">
          <div className="form-grid">
            <div className="form-text">
              <h2 className="cta-title">
                Book Your Free <br />
                <span className="accent">Consultation.</span>
              </h2>
              <p className="cta-desc">
                Tell us what you need and we will call you back during office hours to understand your requirement
                and share a clear quote.
              </p>

              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-label">Call Us</div>
                  <div className="contact-value">
                    {SITE.phones.map((p) => (
                      <div key={p.tel}>
                        <a href={`tel:${p.tel}`}>{p.display}</a>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-label">Email</div>
                  <div className="contact-value small">
                    <a href={`mailto:${SITE.email}`}><EmailText email={SITE.email} /></a>
                  </div>
                </div>
              </div>

              <div className="privacy-badge">
                <div className="icon-box">
                  <ShieldCheck size={20} aria-hidden="true" />
                </div>
                <div>
                  <div className="badge-title">Your information stays confidential</div>
                  <div className="badge-text">
                    Used only to respond to your enquiry. <Link href="/privacy-policy">Privacy Policy</Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-card">
              <h3 className="card-title">Request a Callback</h3>
              <p className="card-subtitle">We respond during office hours: {SITE.hours.label}.</p>
              <LeadForm idPrefix="home" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
