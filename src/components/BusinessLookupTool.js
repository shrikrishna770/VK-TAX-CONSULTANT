import { useState } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";

const BUSINESS_CODES = [
  { activity: "Software development, IT consulting & SaaS", nic: "62011 / 62020", sac: "998314", gst: "18%" },
  { activity: "E-commerce & online retail trading", nic: "47912", sac: "N/A (HSN by product)", gst: "5%–18%" },
  { activity: "Management, tax & business consultancy", nic: "70200 / 69200", sac: "998221 / 998311", gst: "18%" },
  { activity: "Restaurant, cafe & cloud kitchen", nic: "56101 / 56102", sac: "996331", gst: "5% (no ITC)" },
  { activity: "Wholesale & retail grocery / kirana trading", nic: "47110 / 46301", sac: "N/A (HSN by goods)", gst: "0%–18%" },
  { activity: "Digital marketing, advertising & media", nic: "73100", sac: "998361", gst: "18%" },
  { activity: "Construction, civil & interior contracting", nic: "41001 / 43302", sac: "9954", gst: "18%" },
  { activity: "Freight transport & logistics services", nic: "49231", sac: "996511", gst: "5% / 12%" },
  { activity: "Coaching, training & educational services", nic: "85499", sac: "999293", gst: "18%" },
  { activity: "Apparel & textile manufacturing", nic: "14101", sac: "N/A (HSN 61/62)", gst: "5% / 12%" },
];

export default function BusinessLookupTool() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const filtered = q
    ? BUSINESS_CODES.filter(
        (row) =>
          row.activity.toLowerCase().includes(q) ||
          row.nic.toLowerCase().includes(q) ||
          row.sac.toLowerCase().includes(q)
      )
    : BUSINESS_CODES.slice(0, 5);

  return (
    <section className="container resources-section" id="nic-finder">
      <h2 className="section-heading">
        <Search size={28} aria-hidden="true" /> NIC &amp; SAC Code Finder (Udyam &amp; GST)
      </h2>
      <div className="calc-card reveal">
        <div className="calc-field">
          <label htmlFor="nic-search-input">Search by business activity or code</label>
          <input
            id="nic-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Software, E-commerce, Restaurant, Consulting, 62011…"
          />
        </div>

        <div className="table-wrap">
          <table className="calendar-table">
            <thead>
              <tr>
                <th scope="col">Business Activity</th>
                <th scope="col">NIC Code (Udyam)</th>
                <th scope="col">SAC / HSN</th>
                <th scope="col">Typical GST</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.activity}>
                  <td>{row.activity}</td>
                  <td>{row.nic}</td>
                  <td>{row.sac}</td>
                  <td>{row.gst}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Link href="/services/udyam-registration" className="service-more">
          Apply for Udyam or GST Registration <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

