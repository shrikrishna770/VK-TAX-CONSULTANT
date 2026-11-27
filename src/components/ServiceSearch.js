import { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, X } from "lucide-react";
import { ALL_SERVICES } from "../data/site";

export default function ServiceSearch() {
  const [query, setQuery] = useState("");
  const trimmed = query.trim().toLowerCase();

  const matches = trimmed
    ? ALL_SERVICES.filter(
        (s) =>
          s.title.toLowerCase().includes(trimmed) ||
          (s.category && s.category.toLowerCase().includes(trimmed)) ||
          s.short.toLowerCase().includes(trimmed)
      ).slice(0, 8)
    : [];

  return (
    <div className="service-search-wrap">
      <div className="service-search-box">
        <Search size={18} className="search-icon" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search any service (e.g. GST, Proprietorship, ITR, Udyam, FSSAI)…"
          aria-label="Search services"
        />
        {query && (
          <button type="button" className="search-clear" aria-label="Clear search" onClick={() => setQuery("")}>
            <X size={16} />
          </button>
        )}
      </div>

      {trimmed && (
        <div className="service-search-results" role="region" aria-label="Matching services">
          {matches.length > 0 ? (
            <ul>
              {matches.map((item) => (
                <li key={item.slug}>
                  <Link href={`/services/${item.slug}`}>
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.category || "Core Service"}</span>
                    </div>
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
          ) : (
            <p className="search-empty">
              No exact match for &ldquo;{query}&rdquo;. <Link href="/contact#consultation">Ask our team directly &rarr;</Link>
            </p>
          )}
        </div>
      )}
    </div>
  );
}

