import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceIcon from "./icons";

export default function ServiceCard({ service, delay = 0 }) {
  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  return (
    <article
      className="service-card spotlight-card reveal"
      style={{ "--delay": `${delay}s` }}
      onMouseMove={handleMove}
    >
      <div className="service-icon-box">
        <ServiceIcon name={service.icon} size={24} />
      </div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-description">{service.short}</p>
      <Link href={`/services/${service.slug}`} className="service-btn">
        Learn more<span className="sr-only"> about {service.title}</span> <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </article>
  );
}
