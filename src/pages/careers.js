import { useState } from "react";
import { Briefcase, MapPin, Clock, CheckCircle2, Send, MessageCircle } from "lucide-react";

import Seo, { breadcrumbSchema } from "../components/Seo";
import PageHero from "../components/PageHero";
import { SITE, whatsappUrl } from "../data/site";

const ROLES = [
  {
    id: "tax-gst-exec",
    title: "Tax & GST Executive",
    department: "Finance & Tax",
    type: "Full-time · On-site",
    location: "Ghaziabad, UP",
    experience: "1–3 years",
    summary: "Handle monthly GSTR-1/3B filings, GSTR-2B reconciliation, TDS returns (24Q/26Q), and client ITR preparation.",
    skills: ["GST portal & return filing", "Tally Prime / Zoho Books", "TDS & ITR preparation"],
  },
  {
    id: "accounts-exec",
    title: "Accounts & Bookkeeping Executive",
    department: "Finance & Tax",
    type: "Full-time · On-site",
    location: "Ghaziabad, UP",
    experience: "1–2 years",
    summary: "Maintain day-to-day ledgers, bank reconciliations, vendor payables, and monthly MIS reports for SME clients.",
    skills: ["Tally Prime & Excel", "Bank & ledger reconciliation", "Monthly MIS reporting"],
  },
  {
    id: "finance-intern",
    title: "Finance & Tax Intern",
    department: "Finance & Tax",
    type: "Internship · 3–6 months",
    location: "Ghaziabad, UP",
    experience: "Freshers / B.Com / M.Com",
    summary: "Assist senior consultants with Udyam/GST registrations, document checklists, and income tax return preparation.",
    skills: ["Basic accounting concepts", "MS Excel & documentation", "Eagerness to learn tax compliance"],
  },
  {
    id: "bde",
    title: "Business Development Executive",
    department: "Client Advisory",
    type: "Full-time · Hybrid",
    location: "Ghaziabad / Delhi NCR",
    experience: "1–3 years",
    summary: "Consult inbound startup and SME leads on company incorporation, GST, MCA, and compliance packages.",
    skills: ["Consultative sales", "Clear Hindi & English communication", "CRM & follow-up discipline"],
  },
  {
    id: "ca-cs-associate",
    title: "Chartered Accountant / CS Associate",
    department: "Legal & Compliance",
    type: "Full-time / Retainer",
    location: "Ghaziabad / Remote",
    experience: "2+ years",
    summary: "Review tax audits, 15CB certifications, MCA annual filings (AOC-4/MGT-7), and income tax / GST notice replies.",
    skills: ["ROC / MCA filings", "Tax audit & notice drafting", "Direct & indirect tax advisory"],
  },
];

const DEPARTMENTS = ["All", "Finance & Tax", "Client Advisory", "Legal & Compliance"];

export default function Careers() {
  const [dept, setDept] = useState("All");
  const [selectedRole, setSelectedRole] = useState(ROLES[0].title);
  const [submitted, setSubmitted] = useState(false);

  const visibleRoles = dept === "All" ? ROLES : ROLES.filter((r) => r.department === dept);

  const handleApply = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const phone = data.get("phone");
    const email = data.get("email");
    const exp = data.get("experience");
    const note = data.get("note");

    const text = `Career Application (${selectedRole})\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nExperience: ${exp}\nNote: ${note || "-"}`;
    window.open(whatsappUrl(text), "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
  };

  return (
    <div className="services-page">
      <Seo
        title={`Careers | Join ${SITE.name}`}
        description={`Explore tax, accounting, compliance and client advisory job openings at ${SITE.name} in Ghaziabad & Delhi NCR.`}
        path="/careers"
        jsonLd={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Careers", path: "/careers" }])}
      />

      <PageHero eyebrow="Careers" title="Build Your Career With Us">
        Join a growing tax, startup and corporate compliance practice helping businesses across India stay compliant.
      </PageHero>

      <section className="container resources-section">
        <div className="careers-filter" role="tablist" aria-label="Filter openings by department">
          {DEPARTMENTS.map((d) => (
            <button
              key={d}
              type="button"
              role="tab"
              aria-selected={dept === d}
              className={`filter-pill ${dept === d ? "active" : ""}`}
              onClick={() => setDept(d)}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="careers-layout">
          <div className="careers-list">
            {visibleRoles.map((role) => (
              <article key={role.id} className="service-item-card reveal">
                <div className="career-meta-row">
                  <span className="directory-price-pill">{role.department}</span>
                  <span className="career-exp">{role.experience}</span>
                </div>
                <h3>{role.title}</h3>
                <p>{role.summary}</p>
                <div className="career-tags">
                  <span><MapPin size={14} aria-hidden="true" /> {role.location}</span>
                  <span><Clock size={14} aria-hidden="true" /> {role.type}</span>
                </div>
                <ul className="service-features">
                  {role.skills.map((s) => (
                    <li key={s}><CheckCircle2 size={15} aria-hidden="true" /> {s}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="secondary-button career-apply-btn"
                  onClick={() => {
                    setSelectedRole(role.title);
                    setSubmitted(false);
                    document.getElementById("career-apply-form")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  Apply for this role
                </button>
              </article>
            ))}
          </div>

          <aside className="detail-aside">
            <div className="aside-card" id="career-apply-form">
              <h2><Briefcase size={20} aria-hidden="true" /> Apply Now</h2>
              <p>Select a role and send your details directly to our hiring team.</p>

              {submitted ? (
                <div className="lead-success" role="status">
                  <CheckCircle2 size={32} aria-hidden="true" />
                  <p>WhatsApp application opened! You can also email your CV to {SITE.email}.</p>
                </div>
              ) : (
                <form className="career-form" onSubmit={handleApply}>
                  <div className="calc-field">
                    <label htmlFor="career-role">Role</label>
                    <select id="career-role" value={selectedRole} onChange={(e) => setSelectedRole(e.target.value)}>
                      {ROLES.map((r) => (
                        <option key={r.id} value={r.title}>{r.title}</option>
                      ))}
                    </select>
                  </div>
                  <div className="calc-field">
                    <label htmlFor="career-name">Full Name *</label>
                    <input id="career-name" name="name" type="text" autoComplete="name" required minLength={2} maxLength={100} placeholder="Your full name" />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="career-phone">Mobile Number *</label>
                    <input id="career-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required pattern="^(\+?91[\s-]?)?0?[6-9]\d{4}[\s-]?\d{5}$" title="Enter a valid 10-digit Indian mobile number" maxLength={20} placeholder="10-digit mobile number" />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="career-email">Email *</label>
                    <input id="career-email" name="email" type="email" autoComplete="email" required maxLength={150} placeholder="you@example.com" />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="career-exp">Experience</label>
                    <input id="career-exp" name="experience" type="text" placeholder="e.g. 2 years / Fresher" />
                  </div>
                  <div className="calc-field">
                    <label htmlFor="career-note">Brief Note / Portfolio Link</label>
                    <textarea id="career-note" name="note" rows={3} placeholder="Key skills or notice period…" />
                  </div>
                  <button type="submit" className="primary-button">
                    <MessageCircle size={16} aria-hidden="true" /> Apply via WhatsApp
                  </button>
                  <a href={`mailto:${SITE.email}?subject=${encodeURIComponent(`Application: ${selectedRole}`)}`} className="secondary-button">
                    <Send size={15} aria-hidden="true" /> Email Resume
                  </a>
                </form>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

