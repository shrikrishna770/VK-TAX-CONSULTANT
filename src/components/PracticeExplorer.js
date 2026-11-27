import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { SERVICE_CATEGORIES } from "../data/site";
import ServiceIcon from "./icons";

export default function PracticeExplorer() {
  const [activeId, setActiveId] = useState(SERVICE_CATEGORIES[0].id);
  const activeCat = SERVICE_CATEGORIES.find((c) => c.id === activeId) || SERVICE_CATEGORIES[0];

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="explorer-section" id="services">
      <div className="container">
        <div className="explorer-head">
          <div>
            <span className="eyebrow">Practice Areas</span>
            <h2 className="section-title">
              Every Filing, <span className="dim">One Practice.</span>
            </h2>
          </div>
          <Link href="/services" className="secondary-button">
            Full service directory <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <div className="explorer-tabs" role="tablist" aria-label="Practice areas">
          {SERVICE_CATEGORIES.map((cat) => {
            const selected = cat.id === activeCat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                className={`explorer-tab ${selected ? "active" : ""}`}
                onClick={() => setActiveId(cat.id)}
              >
                <ServiceIcon name={cat.icon} size={16} />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        <div className="explorer-grid" role="tabpanel" aria-label={`${activeCat.title} services`}>
          {activeCat.items.slice(0, 6).map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="explorer-card"
              onMouseMove={handleMove}
            >
              <div className="explorer-card-top">
                <h3>{item.title}</h3>
                {item.pricing?.startingFrom && (
                  <span className="explorer-price">{item.pricing.startingFrom}</span>
                )}
              </div>
              <p>{item.short}</p>
              <div className="explorer-card-foot">
                {item.pricing?.turnaround && (
                  <span className="explorer-turnaround">
                    <Clock size={13} aria-hidden="true" /> {item.pricing.turnaround}
                  </span>
                )}
                <span className="explorer-go">
                  Details <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

