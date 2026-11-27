import { useSyncExternalStore } from "react";
import Image from "next/image";
import { CheckCircle2, Clock3, CalendarCheck } from "lucide-react";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Annual MCA & statutory due dates (month is 0-indexed)
const ANNUAL_FILINGS = [
  { label: "LLP Form 11", period: "MCA Annual Return", month: 4, day: 30 },
  { label: "MCA DPT-3", period: "Return of Deposits", month: 5, day: 30 },
  { label: "Income Tax (ITR)", period: "Non-audit Annual Return", month: 6, day: 31 },
  { label: "MCA DIR-3 KYC", period: "Director DIN eKYC", month: 8, day: 30 },
  { label: "MCA AOC-4", period: "Financial Statements", month: 9, day: 29 },
  { label: "LLP Form 8", period: "Statement of Account", month: 9, day: 30 },
  { label: "MCA MGT-7 / 7A", period: "Company Annual Return", month: 10, day: 29 },
  { label: "GSTR-9 / 9C", period: "Annual GST Return", month: 11, day: 31 },
];

const TDS_QUARTERLY = [
  { label: "TDS Return (Q3)", period: "Quarterly · 24Q / 26Q", month: 0, day: 31 },
  { label: "TDS Return (Q4)", period: "Quarterly · 24Q / 26Q", month: 4, day: 31 },
  { label: "TDS Return (Q1)", period: "Quarterly · 24Q / 26Q", month: 6, day: 31 },
  { label: "TDS Return (Q2)", period: "Quarterly · 24Q / 26Q", month: 9, day: 31 },
];

function getISTToday() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, Number(p.value)]));
  return new Date(Date.UTC(map.year, map.month - 1, map.day));
}

function nextOccurrence(today, month, day) {
  const year = today.getUTCFullYear();
  let target = new Date(Date.UTC(year, month, day));
  if (target < today) {
    target = new Date(Date.UTC(year + 1, month, day));
  }
  const diffDays = Math.round((target - today) / 86400000);
  return { target, diffDays };
}

function buildLiveTracker(today) {
  const y = today.getUTCFullYear();
  const m = today.getUTCMonth();
  const d = today.getUTCDate();
  const monName = MONTHS[m];

  const gstr1Done = d > 11;
  const gstr1Days = 11 - d;

  const gstr3bDone = d > 20;
  const gstr3bDays = 20 - d;

  // Next quarterly TDS return
  const nextTds = TDS_QUARTERLY.map((item) => ({ ...item, ...nextOccurrence(today, item.month, item.day) })).sort(
    (a, b) => a.diffDays - b.diffDays
  )[0];

  // Next MCA / statutory annual filing
  const nextMca = ANNUAL_FILINGS.map((item) => ({ ...item, ...nextOccurrence(today, item.month, item.day) })).sort(
    (a, b) => a.diffDays - b.diffDays
  )[0];

  const formatDueChip = (days, done) => {
    if (done) return "Cycle closed";
    if (days === 0) return "Due today";
    if (days <= 7) return `Due in ${days}d`;
    return `Due ${days}d`;
  };

  const rows = [
    {
      label: "GSTR-1",
      period: `Monthly · 11 ${monName} ${y}`,
      status: formatDueChip(gstr1Days, gstr1Done),
      done: gstr1Done,
    },
    {
      label: "GSTR-3B",
      period: `Monthly · 20 ${monName} ${y}`,
      status: formatDueChip(gstr3bDays, gstr3bDone),
      done: gstr3bDone,
    },
    {
      label: nextTds.label,
      period: `${nextTds.period} · ${nextTds.day} ${MONTHS[nextTds.target.getUTCMonth()]}`,
      status: formatDueChip(nextTds.diffDays, false),
      done: false,
    },
    {
      label: nextMca.label,
      period: `${nextMca.period} · ${nextMca.day} ${MONTHS[nextMca.target.getUTCMonth()]}`,
      status: formatDueChip(nextMca.diffDays, false),
      done: false,
    },
  ];

  const completedCount = rows.filter((r) => r.done).length;
  const progressPct = Math.max(25, Math.round(((completedCount + 1) / rows.length) * 100));

  return {
    dateLabel: `${d} ${monName} ${y} (IST)`,
    summary: `${completedCount} of ${rows.length} monthly closed`,
    progressPct,
    rows,
  };
}

const INITIAL_STATE = {
  dateLabel: "Live MCA & Govt Calendar (IST)",
  summary: "Updating schedule…",
  progressPct: 50,
  rows: [
    { label: "GSTR-1", period: "Monthly · 11th", status: "Active", done: false },
    { label: "GSTR-3B", period: "Monthly · 20th", status: "Active", done: false },
    { label: "TDS Return", period: "Quarterly · 24Q / 26Q", status: "Upcoming", done: false },
    { label: "MCA Annual Filing", period: "AOC-4 / MGT-7 / Form 8", status: "Upcoming", done: false },
  ],
};

const subscribe = () => () => {};
let cachedClientState = null;
const getClientSnapshot = () => {
  if (!cachedClientState) {
    cachedClientState = buildLiveTracker(getISTToday());
  }
  return cachedClientState;
};
const getServerSnapshot = () => INITIAL_STATE;

/** Live compliance tracker synced to Indian MCA, GST & Income Tax statutory due dates. */
export default function ComplianceTracker() {
  const state = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  return (
    <div className="tracker" aria-label="Live MCA and Government Compliance Tracker">
      <div className="tracker-head">
        <Image src="/brand-mark.png" alt="" width={40} height={40} />
        <div>
          <div className="tracker-title">Compliance Tracker</div>
          <div className="tracker-sub">Live MCA &amp; Govt dates · {state.dateLabel}</div>
        </div>
      </div>

      <div className="tracker-progress">
        <div className="tracker-progress-label">
          <span>Current cycle</span>
          <strong>{state.summary}</strong>
        </div>
        <div className="tracker-bar">
          <span style={{ width: `${state.progressPct}%` }} />
        </div>
      </div>

      <ul className="tracker-rows">
        {state.rows.map((r) => (
          <li key={r.label} className={r.done ? "done" : "due"}>
            {r.done ? <CheckCircle2 size={20} aria-hidden="true" /> : <Clock3 size={20} aria-hidden="true" />}
            <div className="tracker-row-text">
              <strong>{r.label}</strong>
              <span>{r.period}</span>
            </div>
            <span className="tracker-chip">{r.status}</span>
          </li>
        ))}
      </ul>

      <div className="tracker-foot">
        <CalendarCheck size={16} aria-hidden="true" /> Auto-updated to Indian statutory due dates
      </div>
    </div>
  );
}
