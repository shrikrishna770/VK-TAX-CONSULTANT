/**
 * Income Tax service catalog for VK Tax Consultant.
 */
export const INCOME_TAX_CATEGORY = {
  id: "income-tax",
  title: "Income Tax",
  icon: "Calculator",
  items: [
    {
      slug: "income-tax-e-filing",
      category: "Income Tax",
      icon: "Calculator",
      title: "Income Tax E-Filing",
      short:
        "Accurate ITR-1, ITR-2 and individual return filing with AIS, Form 26AS and TDS reconciliation.",
      pricing: {
        startingFrom: "₹799",
        billing: "One-time (per AY)",
        govtFeeNote: "No govt filing fee; self-assessment tax (if any) payable at actuals",
        turnaround: "1–2 working days",
      },
      description:
        "Income Tax E-Filing is the mandatory annual submission of income, deductions, taxes paid and refund claims to the Income Tax Department. VK Tax Consultant helps salaried individuals, pensioners, NRIs and investors select the right ITR form (ITR-1 Sahaj or ITR-2), reconcile Form 16, Form 26AS, AIS and TIS, and e-verify returns before statutory deadlines.",
      features: [
        "Selection of the correct ITR form (ITR-1 Sahaj or ITR-2)",
        "Complete reconciliation of Form 16, Form 26AS, AIS and TIS",
        "Old vs. New Tax Regime comparison to optimize tax outflow",
        "Capital gains, dividend, interest and rental income reporting",
        "E-verification via Aadhaar OTP, net banking or EVC",
      ],
      whoFor: [
        "Salaried employees and pensioners with Form 16",
        "Individuals with capital gains from shares, mutual funds or property",
        "Resident individuals and HUFs earning rental or interest income",
        "NRIs and individuals holding foreign assets or income",
      ],
      documents: [
        "PAN Card and Aadhaar Card (linked with PAN)",
        "Form 16 / Form 16A issued by employer or deductors",
        "Form 26AS, Annual Information Statement (AIS) and TIS",
        "Bank statements and interest certificates for the financial year",
        "Capital gains statements from brokers or mutual fund houses",
        "Investment and deduction proofs (80C, 80D, 80G, home loan interest)",
      ],
      overview: [
        "Filing an Income Tax Return (ITR) is mandatory for individuals whose gross total income exceeds the basic exemption limit, as well as for taxpayers claiming TDS refunds, carrying forward capital losses, or meeting specified high-value transaction criteria under the Income Tax Act, 1961.",
        "Salaried individuals with total income up to ₹50 lakh from salary, one house property, other sources and agricultural income up to ₹5,000 generally file ITR-1 (Sahaj). Taxpayers with capital gains, more than one house property, or foreign assets must file ITR-2.",
        "VK Tax Consultant reviews your AIS, TIS and bank records before preparing your computation so there are no mismatches that trigger CPC intimation demands under Section 143(1).",
      ],
      eligibility: [
        "Gross total income exceeding the basic exemption threshold under the chosen tax regime.",
        "Taxpayers seeking a refund of excess TDS deducted on salary, FD interest or other receipts.",
        "Individuals with short-term or long-term capital gains from equity, mutual funds or immovable property.",
        "Resident individuals holding foreign bank accounts, foreign shares or signing authority abroad.",
        "Individuals meeting mandatory filing triggers such as high-value bank deposits, foreign travel or electricity expenditure.",
      ],
      steps: [
        {
          title: "Step 1: Share Income & Tax Documents",
          detail:
            "Provide your PAN, Aadhaar, Form 16, bank statements, capital gains reports and deduction proofs to VK Tax Consultant.",
        },
        {
          title: "Step 2: AIS, TIS & Form 26AS Reconciliation",
          detail:
            "We cross-check all reported salary, interest, dividends and TDS credits against the Income Tax portal's AIS, TIS and Form 26AS.",
        },
        {
          title: "Step 3: Tax Regime & Computation Review",
          detail:
            "We compare tax liability under the Old and New Tax Regimes, apply eligible deductions, and share the final computation for approval.",
        },
        {
          title: "Step 4: Return Upload & E-Verification",
          detail:
            "Your ITR-1 or ITR-2 is filed on the e-filing portal and e-verified via Aadhaar OTP or EVC to generate the ITR-V acknowledgement.",
        },
      ],
      advantages: [
        "Prevents late filing fees under Section 234F and penal interest under Section 234A",
        "Enables faster processing of income tax refunds directly to your bank account",
        "Creates verified income proof required for home loans, visas and credit approvals",
        "Allows carry-forward of capital losses to offset future taxable gains",
      ],
      compliance: [
        {
          title: "Due Dates & Post-Filing Rules",
          points: [
            "Standard due date for non-audit individual ITR-1 and ITR-2 filings is July 31 of the Assessment Year.",
            "Belated returns can be filed up to December 31 with applicable late fees under Section 234F (up to ₹5,000, or ₹1,000 if total income is up to ₹5 lakh).",
            "E-verification must be completed within 30 days of uploading the return for the ITR to be treated as valid.",
          ],
        },
      ],
      timeline: [
        "Same-day tax computation after receiving complete Form 16 and AIS/26AS access",
        "1–2 working days for capital gains or multi-source ITR-2 preparation and filing",
        "Instant ITR-V acknowledgement upon e-verification",
      ],
      faqs: [
        {
          q: "What is the difference between ITR-1 and ITR-2?",
          a: "ITR-1 (Sahaj) is for resident individuals with total income up to ₹50 lakh from salary, one house property and interest/other sources. ITR-2 is required if you have capital gains, multiple house properties, foreign assets/income, or total income above ₹50 lakh without business income.",
        },
        {
          q: "Why is AIS and Form 26AS reconciliation important before filing?",
          a: "The Income Tax Department's CPC compares your filed ITR with AIS, TIS and Form 26AS. Any unreported interest, dividend or TDS mismatch can result in a demand notice under Section 143(1).",
        },
        {
          q: "What happens if I miss the July 31 ITR filing deadline?",
          a: "You can still file a belated return up to December 31 of the Assessment Year, subject to late fees under Section 234F and interest under Section 234A on unpaid tax. Losses (other than house property loss) also cannot be carried forward.",
        },
      ],
    },
    {
      slug: "business-itr-filing",
      category: "Income Tax",
      icon: "Calculator",
      title: "Business ITR Filing",
      short:
        "ITR-3 and ITR-4 (Sugam) filing for proprietors, freelancers, professionals and traders.",
      pricing: {
        startingFrom: "₹1,999",
        billing: "One-time (per AY)",
        govtFeeNote: "No govt filing fee; audit fee extra if Section 44AB applies",
        turnaround: "2–5 working days",
      },
      description:
        "Business ITR Filing covers income tax return preparation for sole proprietors, freelancers, consultants, doctors, architects and MSMEs using ITR-3 or ITR-4 (Sugam). VK Tax Consultant handles Profit & Loss and Balance Sheet preparation, presumptive taxation under Sections 44AD/44ADA/44AE, GST turnover reconciliation and tax audit coordination under Section 44AB.",
      features: [
        "ITR-4 (Sugam) filing for presumptive businesses and professionals",
        "ITR-3 filing with complete Balance Sheet and Profit & Loss schedules",
        "Reconciliation of business turnover with GSTR-1, GSTR-3B and AIS",
        "Advance tax calculation and Section 44AB tax audit threshold check",
        "Depreciation schedule and business expense optimization",
      ],
      whoFor: [
        "Sole proprietors running retail, wholesale, manufacturing or service firms",
        "Freelancers, IT consultants, doctors, designers and independent professionals",
        "Small businesses opting for presumptive taxation under Section 44AD/44ADA",
        "Traders and F&O / intraday market participants requiring ITR-3",
      ],
      documents: [
        "PAN, Aadhaar and business registration proofs (Udyam / GST certificate)",
        "Bank statements for all business and personal accounts",
        "Sales, purchase and expense registers or accounting software export",
        "GST returns (GSTR-1 and GSTR-3B) for turnover reconciliation",
        "Form 26AS, AIS, TIS and TDS certificates (Form 16A)",
        "Fixed asset purchase bills for depreciation claims",
      ],
      overview: [
        "Proprietors and professionals report their business or professional income in their personal income tax return using either ITR-4 (Sugam) or ITR-3, depending on turnover, profit margins and accounting method.",
        "ITR-4 applies to resident individuals, HUFs and partnership firms (excluding LLPs) opting for the presumptive taxation scheme under Section 44AD (business), Section 44ADA (specified professions) or Section 44AE (goods carriages) with total income up to ₹50 lakh.",
        "Businesses maintaining regular books of accounts, claiming actual expenses, reporting capital gains, or exceeding presumptive thresholds must file ITR-3. VK Tax Consultant prepares compliant financial statements and ensures seamless GST-to-ITR turnover alignment.",
      ],
      eligibility: [
        "Individuals and HUFs earning income from a proprietary business or profession.",
        "Resident taxpayers with total income up to ₹50 lakh eligible for Section 44AD or 44ADA presumptive taxation (ITR-4).",
        "Business owners and professionals maintaining regular books of accounts or having F&O / trading income (ITR-3).",
        "Businesses subject to mandatory tax audit under Section 44AB when turnover or receipts cross statutory limits.",
      ],
      steps: [
        {
          title: "Step 1: Books & Turnover Review",
          detail:
            "VK Tax Consultant reviews your bank statements, sales/purchase registers and GST returns to determine whether ITR-3 or ITR-4 applies.",
        },
        {
          title: "Step 2: Financial Statements & Tax Computation",
          detail:
            "We prepare your Profit & Loss account, Balance Sheet and depreciation schedule (for ITR-3) or presumptive income computation (for ITR-4).",
        },
        {
          title: "Step 3: TDS, Advance Tax & AIS Check",
          detail:
            "All TDS credits (26AS), advance tax challans and AIS entries are verified so tax payable or refund is accurately computed.",
        },
        {
          title: "Step 4: E-Filing & Verification",
          detail:
            "We upload the return on the Income Tax portal and complete e-verification via Aadhaar OTP or DSC (mandatory for audit cases).",
        },
      ],
      advantages: [
        "Accurate GST-to-ITR turnover matching reduces risk of scrutiny notices",
        "Maximizes legitimate business deductions and depreciation benefits",
        "Clean financial statements support bank loans, OD limits and tender bids",
        "Timely guidance on advance tax and Section 44AB tax audit applicability",
      ],
      compliance: [
        {
          title: "Business ITR & Audit Deadlines",
          points: [
            "Non-audit business and profession returns (ITR-3 / ITR-4) are generally due by August 31 of the Assessment Year (or July 31 where applicable per CBDT notification).",
            "Tax audit reports (Form 3CA/3CB-3CD) under Section 44AB are due by September 30, and audited ITR-3 returns are due by October 31.",
            "Advance tax must be paid in quarterly instalments (June 15, Sep 15, Dec 15, Mar 15) if net tax liability exceeds ₹10,000.",
          ],
        },
      ],
      timeline: [
        "1–2 working days for ITR-4 presumptive return filing",
        "3–5 working days for ITR-3 with full Balance Sheet and Profit & Loss preparation",
        "Custom timeline coordinated for Section 44AB tax audit cases",
      ],
      faqs: [
        {
          q: "When should I choose ITR-4 vs. ITR-3?",
          a: "Choose ITR-4 if you are a resident individual/HUF/firm (non-LLP) opting for presumptive taxation (44AD/44ADA/44AE) with total income up to ₹50 lakh and no capital gains or foreign assets. Choose ITR-3 if you maintain regular books, have F&O/speculative income, capital gains, or exceed ITR-4 limits.",
        },
        {
          q: "Does my business turnover in ITR need to match GST returns?",
          a: "Yes. The Income Tax Department cross-verifies reported turnover in ITR against GSTR-1 and GSTR-3B data visible in AIS. Any genuine timing or credit-note differences should be properly reconciled.",
        },
        {
          q: "When is a tax audit mandatory for a business?",
          a: "Under Section 44AB, a tax audit is generally required if business turnover exceeds ₹1 crore (enhanced to ₹10 crore where cash receipts and cash payments are within 5% of total receipts/payments) or professional gross receipts exceed ₹50 lakh (or ₹75 lakh under specified digital receipt conditions).",
        },
      ],
    },
    {
      slug: "partnership-firm-llp-itr",
      category: "Income Tax",
      icon: "Calculator",
      title: "Partnership Firm / LLP ITR",
      short:
        "ITR-5 preparation, partner remuneration/interest computation and DSC filing for firms and LLPs.",
      pricing: {
        startingFrom: "₹2,999",
        billing: "One-time (per AY)",
        govtFeeNote: "No govt filing fee; tax audit & DSC (if needed) charged separately",
        turnaround: "3–5 working days",
      },
      description:
        "Partnership Firms and Limited Liability Partnerships (LLPs) must file their annual income tax return in Form ITR-5 regardless of turnover or profit. VK Tax Consultant manages complete accounting, Section 40(b) partner salary and interest calculations, MAT/AMT checks, tax audit coordination and DSC-based e-filing.",
      features: [
        "Mandatory annual ITR-5 preparation and electronic filing",
        "Partner remuneration and capital interest computation under Section 40(b)",
        "Alternate Minimum Tax (AMT) and tax audit (Section 44AB) review",
        "Reconciliation of Form 26AS, AIS, GST returns and partner capital accounts",
        "DSC-based e-verification for audit and LLP filings",
      ],
      whoFor: [
        "Registered and unregistered Partnership Firms",
        "Limited Liability Partnerships (LLPs) across all sectors",
        "Association of Persons (AOPs) and Body of Individuals (BOIs)",
        "Co-operative societies and entities required to file Form ITR-5",
      ],
      documents: [
        "PAN of the Partnership Firm / LLP and Certificate of Incorporation (for LLP)",
        "Partnership Deed / LLP Agreement with remuneration and profit-sharing clauses",
        "Trial Balance, Profit & Loss Account and Balance Sheet",
        "Bank statements, sales/purchase ledgers and GST returns",
        "Form 26AS, AIS, TIS and TDS challan / return records",
        "Valid Class 3 Digital Signature Certificate (DSC) of designated partner (for LLPs/audit cases)",
      ],
      overview: [
        "Every Partnership Firm and LLP is treated as a separate taxable entity under the Income Tax Act and is taxed at a flat 30% rate (plus applicable surcharge and 4% health & education cess) on its taxable income.",
        "Form ITR-5 is the prescribed return for Partnership Firms, LLPs, AOPs, BOIs and societies. While computing taxable profit, deductions for partner remuneration and interest on partner capital are allowed only within the limits specified under Section 40(b) and backed by the Partnership Deed or LLP Agreement.",
        "VK Tax Consultant ensures accurate preparation of partner capital accounts, AMT compliance under Section 115JC where applicable, and timely filing before statutory due dates.",
      ],
      eligibility: [
        "All Partnership Firms and LLPs registered in India, even if there is nil turnover or loss.",
        "AOPs, BOIs and Artificial Juridical Persons not eligible for ITR-7.",
        "LLPs and firms subject to tax audit under Section 44AB or transfer pricing under Section 92E.",
        "Firms claiming carry-forward of business losses or unabsorbed depreciation.",
      ],
      steps: [
        {
          title: "Step 1: Deed & Financial Data Collection",
          detail:
            "Share the Partnership Deed / LLP Agreement, trial balance, bank statements, GST returns and Form 26AS/AIS.",
        },
        {
          title: "Step 2: Section 40(b) & Tax Computation",
          detail:
            "We finalize partner capital accounts, compute allowable partner salary/interest under Section 40(b), and check AMT applicability.",
        },
        {
          title: "Step 3: Audit Coordination (If Applicable)",
          detail:
            "For firms/LLPs crossing Section 44AB limits, we coordinate Form 3CA/3CB-3CD tax audit reporting prior to ITR-5 filing.",
        },
        {
          title: "Step 4: ITR-5 Upload & Verification",
          detail:
            "We file Form ITR-5 on the Income Tax portal and verify using the Designated Partner's / Managing Partner's DSC or EVC.",
        },
      ],
      advantages: [
        "Ensures full deduction of eligible partner remuneration and interest under Section 40(b)",
        "Prevents flat 30% tax leakage from disallowed partner expenses or wrong schedules",
        "Maintains clean compliance alongside LLP ROC filings (Form 8 and Form 11)",
        "Preserves carry-forward of business losses through timely filing",
      ],
      compliance: [
        {
          title: "Statutory Due Dates for Firms & LLPs",
          points: [
            "Non-audit Partnership Firms and LLPs: July 31 of the Assessment Year (or as notified).",
            "Tax Audit cases (Section 44AB): Tax Audit Report by September 30 and ITR-5 by October 31.",
            "Transfer Pricing cases (Form 3CEB): ITR-5 due by November 30 of the Assessment Year.",
          ],
        },
      ],
      timeline: [
        "3–5 working days for non-audit Partnership Firm / LLP ITR-5 filing",
        "5–10 working days for audited firms and LLPs (including audit report coordination)",
        "Same-day acknowledgement generation upon DSC / EVC verification",
      ],
      faqs: [
        {
          q: "Is ITR-5 mandatory for an inactive LLP with zero turnover?",
          a: "Yes. Every LLP and Partnership Firm must file Form ITR-5 annually regardless of whether it earned revenue or incurred a loss during the financial year.",
        },
        {
          q: "Is a Digital Signature Certificate (DSC) mandatory for ITR-5?",
          a: "Yes, DSC verification is mandatory for LLPs and for any Partnership Firm whose accounts are required to be audited under Section 44AB.",
        },
        {
          q: "Can a Partnership Firm opt for presumptive taxation under Section 44AD?",
          a: "Resident Partnership Firms (excluding LLPs) meeting Section 44AD criteria can opt for presumptive taxation and file ITR-4, whereas LLPs must always file ITR-5.",
        },
      ],
    },
    {
      slug: "company-itr-filing",
      category: "Income Tax",
      icon: "Calculator",
      title: "Company ITR Filing",
      short:
        "Mandatory ITR-6 corporate tax filing, MAT/115BAA computation and DSC verification for companies.",
      pricing: {
        startingFrom: "₹4,999",
        billing: "One-time (per AY)",
        govtFeeNote: "No govt filing fee; statutory/tax audit & DSC extra if applicable",
        turnaround: "3–7 working days",
      },
      description:
        "All Private Limited, Public Limited and One Person Companies registered in India (other than Section 11 charitable companies) must file their annual return in Form ITR-6. VK Tax Consultant handles corporate tax computation under regular, Section 115BAA or MAT provisions, statutory audit alignment, deferred tax schedules and mandatory DSC e-filing.",
      features: [
        "Complete Form ITR-6 preparation and mandatory DSC-based e-filing",
        "Evaluation of Section 115BAA (22% corporate tax) vs. regular tax & MAT (Section 115JB)",
        "Alignment with audited Balance Sheet, P&L, Schedule III and Form 3CD",
        "ICDS (Income Computation and Disclosure Standards) and depreciation schedules",
        "Reconciliation of AIS, Form 26AS, GST turnover and TDS credits",
      ],
      whoFor: [
        "Private Limited Companies and One Person Companies (OPCs)",
        "Public Limited Companies and Producer Companies",
        "Startups registered under DPIIT claiming eligible tax benefits",
        "Foreign companies or Indian subsidiaries operating in India",
      ],
      documents: [
        "Company PAN, Certificate of Incorporation and MOA/AOA",
        "Audited Financial Statements (Balance Sheet, P&L, Notes to Accounts) and Audit Report",
        "Tax Audit Report (Form 3CA/3CD) and Transfer Pricing Report (Form 3CEB), if applicable",
        "Form 26AS, AIS, TIS and TDS/TCS return acknowledgements",
        "Previous year ITR-6 acknowledgement and brought-forward loss/MAT credit details",
        "Valid Class 3 DSC of the Managing Director or authorized Director",
      ],
      overview: [
        "Under the Income Tax Act, 1961, every company registered under the Companies Act, 2013 (or earlier company laws) is required to file Form ITR-6 electronically every year, irrespective of profit, loss or operational status.",
        "Only companies claiming exemption under Section 11 (charitable or religious purposes, such as eligible Section 8 companies) file ITR-7 instead of ITR-6. Domestic companies can evaluate lower corporate tax regimes such as Section 115BAA (22% base rate plus surcharge and cess, exempt from MAT) versus standard rates with MAT credit.",
        "VK Tax Consultant coordinates closely with your statutory and tax auditors to ensure that Schedule BP, Schedule DPM, MAT/115BAA elections (Form 10-IC) and financial disclosures in ITR-6 are 100% consistent.",
      ],
      eligibility: [
        "All Private Limited Companies, Public Limited Companies and OPCs.",
        "Inactive or zero-revenue companies that have not been struck off by the ROC.",
        "Domestic companies opting for or continuing under Section 115BAA / 115BAB.",
        "Companies with international or specified domestic transactions requiring Form 3CEB.",
      ],
      steps: [
        {
          title: "Step 1: Collect Audited Financials & Tax Records",
          detail:
            "Share the audited Balance Sheet, P&L, Notes, Form 3CA/3CD, Form 26AS, AIS and prior-year ITR-6.",
        },
        {
          title: "Step 2: Corporate Tax & MAT / 115BAA Computation",
          detail:
            "We compute taxable income, disallowances, depreciation under the IT Act, and compare regular/MAT liability with Section 115BAA.",
        },
        {
          title: "Step 3: ITR-6 Schedule Mapping & Verification",
          detail:
            "All ITR-6 schedules—including shareholding, director details, assets/liabilities and TDS credits—are populated and cross-checked.",
        },
        {
          title: "Step 4: DSC E-Filing & Acknowledgement",
          detail:
            "The return is uploaded and digitally signed using the authorized Director's DSC, followed by ITR-V / acknowledgement delivery.",
        },
      ],
      advantages: [
        "Optimizes corporate tax rate through proper Section 115BAA and MAT credit planning",
        "Ensures zero discrepancy between ROC AOC-4 financials, Form 3CD and ITR-6",
        "Preserves carry-forward of business losses and unabsorbed depreciation",
        "Protects directors from penalties and prosecution for non-filing",
      ],
      compliance: [
        {
          title: "Corporate ITR-6 & Audit Deadlines",
          points: [
            "Form 3CA/3CD (Tax Audit Report): Due by September 30 of the Assessment Year.",
            "Form ITR-6 (standard & audited companies): Due by October 31 of the Assessment Year.",
            "Transfer Pricing cases (Form 3CEB): Form ITR-6 due by November 30 of the Assessment Year.",
            "Mandatory verification via Class 3 Digital Signature Certificate (DSC) of the Director.",
          ],
        },
      ],
      timeline: [
        "3–5 working days after receipt of audited financials and Form 3CD",
        "5–7 working days where full corporate tax computation and Form 10-IC/MAT working are required",
        "Instant ITR-V acknowledgement upon Director DSC verification",
      ],
      faqs: [
        {
          q: "Does a newly incorporated or dormant company have to file ITR-6?",
          a: "Yes. Every company must file Form ITR-6 every year from the financial year of incorporation, even if there are no business transactions or revenue.",
        },
        {
          q: "Can a company file ITR-6 without a Digital Signature Certificate (DSC)?",
          a: "No. Electronic filing using the DSC of the Managing Director or an authorized Director is mandatory for Form ITR-6.",
        },
        {
          q: "What is the due date for filing Company ITR-6?",
          a: "For domestic and foreign companies, the standard due date for ITR-6 is October 31 of the Assessment Year (or November 30 if transfer pricing audit under Section 92E applies).",
        },
      ],
    },
    {
      slug: "trust-ngo-tax-filing",
      category: "Income Tax",
      icon: "Calculator",
      title: "Trust / NGO Tax Filing",
      short:
        "ITR-7 filing, Form 10B/10BB audit coordination and Section 11/12A exemption compliance for NGOs.",
      pricing: {
        startingFrom: "₹3,999",
        billing: "One-time (per AY)",
        govtFeeNote: "No govt filing fee; Form 10B/10BB audit fee extra if applicable",
        turnaround: "3–6 working days",
      },
      description:
        "Charitable trusts, societies, Section 8 companies, educational institutions and NGOs claiming tax exemptions must file Form ITR-7. VK Tax Consultant manages income application tracking (85% rule), corpus donation reporting, Form 10B/10BB audit coordination, Form 10/9A accumulation filings and Section 12AB/80G compliance.",
      features: [
        "Form ITR-7 preparation and e-filing under Sections 139(4A)–139(4D)",
        "Application of income (85% charitable utilization) and corpus tracking",
        "Coordination for Audit Report in Form 10B or Form 10BB",
        "Filing of Form 9A / Form 10 for accumulation of unspent income",
        "Section 12AB, 80G and Form 10BD / 10BE donor compliance review",
      ],
      whoFor: [
        "Charitable and religious trusts registered under Section 12A / 12AB",
        "Registered societies and Section 8 non-profit companies",
        "Schools, colleges, universities and hospitals claiming Section 10(23C) exemption",
        "Political parties, electoral trusts and scientific research institutions",
      ],
      documents: [
        "PAN of the Trust / Society / Section 8 Company",
        "Trust Deed, Registration Certificate or Section 8 Incorporation Certificate",
        "Section 12A / 12AB and Section 80G registration orders",
        "Audited Income & Expenditure Account, Receipt & Payment Account and Balance Sheet",
        "Audit Report in Form 10B or Form 10BB (if applicable)",
        "Details of donations received (corpus vs. voluntary) and Form 10BD filings",
      ],
      overview: [
        "Entities required to furnish returns under Sections 139(4A), 139(4B), 139(4C) or 139(4D) must file Form ITR-7. This includes charitable and religious trusts, Section 8 NGOs, societies, research associations, educational institutions and medical institutions.",
        "To retain tax exemption under Section 11 and Section 12, a trust or NGO must apply at least 85% of its income towards charitable or religious objectives during the financial year, or file Form 9A / Form 10 before the due date to accumulate unspent income.",
        "VK Tax Consultant ensures that your Form 10B/10BB audit report, donation schedules and ITR-7 disclosures align accurately so your 12AB/80G exemptions remain protected.",
      ],
      eligibility: [
        "Charitable or religious trusts and institutions registered under Section 12A/12AB (Section 139(4A)).",
        "Political parties required to file returns under Section 139(4B).",
        "Scientific research associations, news agencies, educational and medical institutions under Section 139(4C).",
        "Universities, colleges and other institutions covered under Section 139(4D).",
      ],
      steps: [
        {
          title: "Step 1: Exemption & Financial Review",
          detail:
            "We review your Trust Deed/MOA, 12AB/80G certificates, audited accounts and donation records.",
        },
        {
          title: "Step 2: 85% Application & Accumulation Check",
          detail:
            "We compute eligible income application, corpus receipts and prepare Form 9A/Form 10 if income is to be accumulated.",
        },
        {
          title: "Step 3: Form 10B / 10BB Audit Alignment",
          detail:
            "We coordinate filing of the prescribed audit report (Form 10B or 10BB) at least one month prior to the ITR-7 due date.",
        },
        {
          title: "Step 4: ITR-7 Upload & Verification",
          detail:
            "Form ITR-7 is filed electronically and verified via DSC (mandatory for audit cases) or EVC.",
        },
      ],
      advantages: [
        "Protects Section 11/12AB tax exemption status from technical disallowances",
        "Ensures timely filing of Form 10B/10BB, Form 9A and Form 10 before statutory cut-offs",
        "Maintains clean audit trail for CSR grants, FCRA and government funding",
        "Prevents heavy tax at maximum marginal rate (MMR) on unapplied income",
      ],
      compliance: [
        {
          title: "ITR-7 & Audit Due Dates",
          points: [
            "Audit Report (Form 10B / 10BB) and Form 9A / Form 10: Generally due by September 30 of the Assessment Year.",
            "Form ITR-7 for audited trusts/NGOs: Due by October 31 of the Assessment Year (July 31 for non-audit cases).",
            "Annual Statement of Donations in Form 10BD (for 80G entities) is due by May 31 following the financial year.",
          ],
        },
      ],
      timeline: [
        "3–5 working days for ITR-7 preparation after audited accounts and Form 10B/10BB are ready",
        "5–8 working days when Form 10B/10BB audit coordination and Form 9A/10 filings are included",
        "Same-day portal acknowledgement after DSC or EVC verification",
      ],
      faqs: [
        {
          q: "When is Form 10B vs. Form 10BB required for an NGO?",
          a: "Form 10B applies when total income exceeds ₹5 crore, the NGO receives foreign contributions, or applies income outside India. Other trusts/institutions requiring audit under Section 12A(1)(b) or 10(23C) generally file Form 10BB.",
        },
        {
          q: "What happens if an NGO fails to file ITR-7 on time?",
          a: "Delayed filing of ITR-7 or Form 10B/10BB can result in denial of Section 11 exemption, making the trust's income taxable without exemption benefits, along with late fees under Section 234F.",
        },
        {
          q: "Can an NGO file ITR-5 instead of ITR-7?",
          a: "If the trust or society claims exemption under Sections 11, 12 or 10(23C), it must file ITR-7. Only entities not claiming those exemptions use ITR-5.",
        },
      ],
    },
    {
      slug: "15ca-15cb-filing",
      category: "Income Tax",
      icon: "Calculator",
      title: "15CA - 15CB Filing",
      short:
        "Foreign remittance compliance, DTAA review, CA certification (Form 15CB) and Form 15CA filing.",
      pricing: {
        startingFrom: "₹2,499",
        billing: "Per remittance",
        govtFeeNote: "No govt filing fee; Section 195 TDS (if applicable) at actuals",
        turnaround: "1–2 working days",
      },
      description:
        "Under Rule 37BB of the Income Tax Rules, any person making a payment or remittance to a non-resident or foreign company must furnish Form 15CA—and obtain a Chartered Accountant's certificate in Form 15CB where required—before the bank processes the wire transfer. VK Tax Consultant handles taxability analysis, DTAA treaty verification, Form 15CB certification and Form 15CA filing.",
      features: [
        "Taxability and Section 195 TDS assessment for foreign remittances",
        "DTAA (Double Taxation Avoidance Agreement) benefit and TRC evaluation",
        "Preparation and online filing of Form 15CA (Parts A, B, C or D)",
        "Chartered Accountant certification in Form 15CB with UDIN",
        "Bank-ready acknowledgement copies for Authorised Dealer (AD) banks",
      ],
      whoFor: [
        "Importers and businesses paying foreign vendors for software, SaaS or services",
        "Companies remitting dividends, royalties, interest or technical fees abroad",
        "Individuals sending taxable remittances exceeding ₹5 lakh in a financial year",
        "Startups and exporters needing quick AD bank clearance for outward wires",
      ],
      documents: [
        "PAN and Income Tax portal credentials of the remitter",
        "Invoice, agreement or purchase order from the foreign beneficiary",
        "Beneficiary details (name, country, address, bank SWIFT/IBAN details)",
        "Tax Residency Certificate (TRC) and Form 10F of the non-resident (for DTAA claims)",
        "No Permanent Establishment (No-PE) declaration from the foreign recipient, if applicable",
        "Nature of remittance code (RBI purpose code) and TDS challan details (if TDS deducted)",
      ],
      overview: [
        "Section 195 of the Income Tax Act requires deduction of tax at source on payments chargeable to tax made to non-residents. To monitor foreign outward remittances, Rule 37BB mandates submitting Form 15CA online on the Income Tax e-filing portal before the Authorised Dealer (AD) bank executes the transfer.",
        "Form 15CA has four parts: Part A (taxable remittances up to ₹5 lakh aggregate in a financial year), Part B (taxable remittances exceeding ₹5 lakh backed by an Assessing Officer order under Section 195(2)/195(3)/197), Part C (taxable remittances exceeding ₹5 lakh requiring a CA certificate in Form 15CB), and Part D (remittances not chargeable to tax, subject to Rule 37BB exemptions).",
        "VK Tax Consultant reviews the underlying contract and DTAA provisions, issues Form 15CB through a Chartered Accountant where required, and files Form 15CA so your bank processes the remittance smoothly.",
      ],
      eligibility: [
        "Any resident individual, firm, LLP or company making a remittance to a non-resident or foreign company.",
        "Part A: Taxable remittances where cumulative amount in the FY does not exceed ₹5 lakh.",
        "Part C + Form 15CB: Taxable remittances exceeding ₹5 lakh in aggregate during the FY without an AO certificate.",
        "Part D: Non-taxable remittances not covered under the Rule 37BB specified exempt list (e.g., certain imports/specified personal transfers).",
      ],
      steps: [
        {
          title: "Step 1: Remittance & Contract Assessment",
          detail:
            "Share the foreign invoice, agreement, RBI purpose code and TRC/Form 10F so we determine taxability and the applicable 15CA part.",
        },
        {
          title: "Step 2: TDS & DTAA Computation",
          detail:
            "We verify whether TDS applies under Section 195 or a lower/nil rate applies under the relevant DTAA.",
        },
        {
          title: "Step 3: Form 15CB Certification (If Applicable)",
          detail:
            "For Part C remittances above ₹5 lakh, a Chartered Accountant certifies Form 15CB online with UDIN.",
        },
        {
          title: "Step 4: Form 15CA Filing & Bank Submission",
          detail:
            "We file Form 15CA on the Income Tax portal and deliver the signed acknowledgement copies for your AD bank.",
        },
      ],
      advantages: [
        "Avoids remittance delays or rejections at Authorised Dealer (AD) banks",
        "Ensures correct TDS deduction or DTAA relief without overpaying tax",
        "Protects against ₹1,00,000 penalty per default under Section 271-I",
        "Provides complete audit trail for cross-border payments and GST RCM checks",
      ],
      compliance: [
        {
          title: "Rule 37BB & Penalty Rules",
          points: [
            "The ₹5 lakh threshold is checked cumulatively across all taxable remittances during the financial year.",
            "Form 15CA and 15CB must be generated and submitted to the AD bank prior to making the outward remittance.",
            "Failure to furnish Form 15CA/15CB or furnishing inaccurate information attracts a penalty of ₹1,00,000 under Section 271-I.",
          ],
        },
      ],
      timeline: [
        "Same day to 1 working day for Form 15CA (Part A / Part D)",
        "1–2 working days for Form 15CB certification + Form 15CA Part C filing",
        "Immediate delivery of bank-ready PDF acknowledgements upon portal submission",
      ],
      faqs: [
        {
          q: "When is Form 15CB mandatory?",
          a: "Form 15CB (CA certificate) is mandatory when the remittance is chargeable to tax in India and the aggregate of such remittances exceeds ₹5 lakh in a financial year (filed with Part C of Form 15CA), unless an Assessing Officer order is obtained.",
        },
        {
          q: "Is Form 15CA required for all foreign payments?",
          a: "Rule 37BB provides a specified list of 33 non-taxable remittance categories (such as certain imports of goods, travel and education under LRS) where neither 15CA nor 15CB is required. For other remittances, the applicable part of Form 15CA is needed.",
        },
        {
          q: "What documents are needed to claim a lower TDS rate under DTAA?",
          a: "To apply DTAA rates in Form 15CB, you typically need the foreign vendor's Tax Residency Certificate (TRC), Form 10F and a No-Permanent Establishment (No-PE) declaration.",
        },
      ],
    },
    {
      slug: "tan-registration",
      category: "Income Tax",
      icon: "Calculator",
      title: "TAN Registration",
      short:
        "Fast Form 49B TAN application for businesses, employers and deductors liable to deduct TDS.",
      pricing: {
        startingFrom: "₹799",
        billing: "One-time",
        govtFeeNote: "Includes Protean (NSDL) govt processing fee (₹77)",
        turnaround: "5–7 working days",
      },
      description:
        "TAN (Tax Deduction and Collection Account Number) is a mandatory 10-digit alphanumeric number issued by the Income Tax Department under Section 203A to anyone required to deduct or collect tax at source (TDS/TCS). VK Tax Consultant handles Form 49B preparation, online submission through Protean (NSDL) TIN-FC and TAN allotment tracking.",
      features: [
        "Complete Form 49B preparation and error-free online filing",
        "Guidance on deductor category and AO code selection",
        "Coordination for acknowledgement submission and fee payment",
        "Tracking until official 10-digit TAN allotment letter is issued",
        "Support for TAN correction or change requests (if existing details need update)",
      ],
      whoFor: [
        "Newly incorporated Private Limited Companies, LLPs and OPCs",
        "Proprietorships and Partnership Firms deducting TDS on salaries, rent or vendors",
        "Trusts, NGOs, societies and educational institutions making TDS-liable payments",
        "Businesses collecting Tax Collected at Source (TCS) on specified goods/sales",
      ],
      documents: [
        "PAN Card of the entity or proprietor",
        "Certificate of Incorporation / Partnership Deed / Trust Deed (for entities)",
        "Identity and address proof of the authorized signatory / proprietor",
        "Registered office or business address proof",
        "Active email ID and mobile number for portal communication",
      ],
      overview: [
        "Every person or business responsible for deducting TDS (on salaries, professional fees, contractor bills, rent, commission, etc.) or collecting TCS must obtain a valid TAN under Section 203A of the Income Tax Act.",
        "Quoting the 10-digit TAN is compulsory on all TDS/TCS challans (ITNS 281), quarterly TDS returns (Forms 24Q, 26Q, 27Q), TCS returns (Form 27EQ) and TDS certificates (Form 16 / 16A). Without a TAN, banks will not accept TDS deposits and returns cannot be filed.",
        "VK Tax Consultant files Form 49B accurately with the correct Assessing Officer (AO) code and deductor category so your business receives its TAN without rejection delays.",
      ],
      eligibility: [
        "Any employer paying taxable salaries to employees.",
        "Businesses, firms, LLPs, companies and trusts making payments exceeding TDS thresholds under Sections 194C, 194J, 194I, 194H, etc.",
        "Sellers/collectors liable to collect TCS under Section 206C.",
        "Branch offices or separate units of an organization requiring a dedicated TAN.",
      ],
      steps: [
        {
          title: "Step 1: Share Entity & Signatory Details",
          detail:
            "Provide your PAN, entity registration proof, business address and authorized signatory details.",
        },
        {
          title: "Step 2: Form 49B Drafting & AO Code Selection",
          detail:
            "VK Tax Consultant prepares Form 49B with the correct deductor category and jurisdictional AO code.",
        },
        {
          title: "Step 3: Online Submission & Fee Payment",
          detail:
            "We submit the application via the Protean (NSDL) TIN portal and complete the government processing fee payment.",
        },
        {
          title: "Step 4: TAN Allotment & TRACES Readiness",
          detail:
            "Once allotted by the Income Tax Department, we share your TAN letter and help you register on the TRACES portal.",
        },
      ],
      advantages: [
        "Enables smooth monthly TDS/TCS challan deposits and quarterly return filing",
        "Avoids ₹10,000 penalty under Section 272BB for failure to apply for or quote TAN",
        "Supports seamless issuance of Form 16 and Form 16A to employees and vendors",
        "Zero-hassle online application with accurate AO code mapping",
      ],
      compliance: [
        {
          title: "TAN Statutory Rules",
          points: [
            "Section 203A mandates quoting TAN on all TDS/TCS challans, statements and certificates.",
            "Failure to obtain or quote TAN attracts a penalty of ₹10,000 under Section 272BB.",
            "Once issued, a TAN is valid for a lifetime and does not require renewal.",
          ],
        },
      ],
      timeline: [
        "1 working day for Form 49B preparation and online filing",
        "5–7 working days for official TAN allotment by the Income Tax Department",
        "Same-day TRACES registration guidance once TAN is allotted",
      ],
      faqs: [
        {
          q: "Is TAN required if I already have a PAN?",
          a: "Yes. PAN and TAN are different 10-digit numbers. Any business or employer liable to deduct TDS (other than specific individual property/rent cases covered by PAN-based challans like 26QB/26QC) must obtain a separate TAN.",
        },
        {
          q: "What is the penalty for not obtaining a TAN?",
          a: "Under Section 272BB of the Income Tax Act, failure to apply for TAN or quoting an incorrect TAN attracts a penalty of ₹10,000.",
        },
        {
          q: "Does a Private Limited Company get TAN automatically during incorporation?",
          a: "New companies incorporated via SPICe+ can opt for TAN allotment during incorporation. Existing businesses or proprietors who did not obtain TAN at setup must apply separately using Form 49B.",
        },
      ],
    },
    {
      slug: "tds-return-filing",
      category: "Income Tax",
      icon: "Calculator",
      title: "TDS Return Filing",
      short:
        "Quarterly Form 24Q, 26Q and 27Q TDS return filing, challan reconciliation and Form 16/16A generation.",
      pricing: {
        startingFrom: "₹1,499",
        billing: "Per quarter",
        govtFeeNote: "No govt filing fee; late fee (Section 234E) if any at actuals",
        turnaround: "1–2 working days",
      },
      description:
        "Businesses and employers deducting tax at source must deposit TDS monthly and file quarterly TDS statements with the Income Tax Department. VK Tax Consultant manages complete TDS computation, challan verification, FVU generation and filing of Form 24Q (salaries), Form 26Q (resident non-salary payments) and Form 27Q (non-resident payments), along with Form 16/16A downloads from TRACES.",
      features: [
        "Quarterly filing of Form 24Q (Salary), Form 26Q (Resident) and Form 27Q (Non-Resident)",
        "CSI file & OLTAS challan verification with PAN validation before upload",
        "Generation of FVU files and online submission via Income Tax / TIN portal",
        "Download and issuance of Form 16 and Form 16A certificates from TRACES",
        "TDS correction statements and TRACES default resolution",
      ],
      whoFor: [
        "Employers deducting TDS on employee salaries (Form 24Q)",
        "Businesses paying contractors, professionals, rent or commission (Form 26Q)",
        "Entities making payments to NRIs or foreign companies (Form 27Q)",
        "Companies, LLPs, firms and trusts with active TANs",
      ],
      documents: [
        "TAN and Income Tax / TRACES portal credentials",
        "TDS deduction sheet with deductee PANs, section codes, payment dates and amounts",
        "TDS payment challans (Challan ITNS 281 with BSR code and CIN)",
        "CSI (Challan Status Inquiry) file or net-banking challan details",
        "Previous quarter's TDS return acknowledgement and FVU file (for corrections/regular filing)",
      ],
      overview: [
        "Tax Deducted at Source (TDS) deducted during a month must be deposited with the government by the 7th of the following month (and by April 30 for deductions made in March). Thereafter, deductors must file quarterly TDS statements.",
        "Form 24Q is used for TDS on salaries; Form 26Q covers TDS on all resident payments other than salary (such as rent under 194I, professional fees under 194J, contractor payments under 194C, and commission under 194H); and Form 27Q covers TDS on payments to non-residents and foreign companies.",
        "VK Tax Consultant validates every deductee PAN and challan before generating the FVU file, preventing short-deduction or PAN-error defaults on TRACES and ensuring timely Form 16/16A availability.",
      ],
      eligibility: [
        "All TAN holders who have deducted TDS during a quarter.",
        "Employers paying salaries above the taxable threshold (Form 24Q).",
        "Businesses and entities deducting TDS under Sections 194A, 194C, 194H, 194I, 194J, 194Q, etc. (Form 26Q).",
        "Payers deducting tax under Section 195 on non-resident payments (Form 27Q).",
      ],
      steps: [
        {
          title: "Step 1: Collect Challans & Deduction Data",
          detail:
            "Share your quarterly TDS deduction register, deductee PANs and paid ITNS 281 challans.",
        },
        {
          title: "Step 2: PAN & Challan Verification",
          detail:
            "We validate deductee PANs and match challan amounts against OLTAS/CSI records to avoid TRACES defaults.",
        },
        {
          title: "Step 3: FVU Generation & Return Filing",
          detail:
            "We prepare Form 24Q, 26Q or 27Q, validate via the File Validation Utility (FVU), and upload on the Income Tax portal.",
        },
        {
          title: "Step 4: Form 16 / 16A Issuance",
          detail:
            "Once processed by TRACES, we download Form 16 (annual) and Form 16A (quarterly) certificates for your employees and vendors.",
        },
      ],
      advantages: [
        "Prevents ₹200/day late filing fee under Section 234E and penalties under Section 271H",
        "Ensures TDS credits reflect promptly in your vendors' and employees' Form 26AS/AIS",
        "Avoids disallowance of business expenses under Section 40(a)(ia)",
        "Keeps TRACES account free from interest and short-deduction defaults",
      ],
      compliance: [
        {
          title: "Quarterly TDS Due Dates & Penalties",
          points: [
            "Q1 (Apr–Jun): July 31 | Q2 (Jul–Sep): October 31 | Q3 (Oct–Dec): January 31 | Q4 (Jan–Mar): May 31.",
            "Monthly TDS deposit due by the 7th of the next month (April 30 for March deductions).",
            "Late filing attracts a mandatory fee of ₹200 per day under Section 234E (capped at the TDS amount) plus potential penalty of ₹10,000–₹1,00,000 under Section 271H.",
          ],
        },
      ],
      timeline: [
        "1–2 working days per quarterly return (24Q / 26Q / 27Q) after challan & PAN data receipt",
        "2–4 working days for TRACES processing and Form 16A generation",
        "Same-day provisional receipt upon FVU upload on the Income Tax portal",
      ],
      faqs: [
        {
          q: "What are the due dates for quarterly TDS returns?",
          a: "Quarterly TDS returns (24Q, 26Q, 27Q) are due on July 31 (Q1), October 31 (Q2), January 31 (Q3) and May 31 (Q4).",
        },
        {
          q: "What is the penalty for late filing of a TDS return?",
          a: "Under Section 234E, a late fee of ₹200 per day is levied for each day of delay until the return is filed (up to the total TDS amount). Additionally, Section 271H empowers the Assessing Officer to levy a penalty between ₹10,000 and ₹1,00,000.",
        },
        {
          q: "Can a filed TDS return be corrected if a PAN or challan was entered wrongly?",
          a: "Yes. We can file a TDS Correction Statement on TRACES after downloading the Conso file to fix wrong PANs, challan tags or deduction amounts.",
        },
      ],
    },
    {
      slug: "income-tax-notice",
      category: "Income Tax",
      icon: "Calculator",
      title: "Income Tax Notice",
      short:
        "Professional drafting and e-Proceedings response for Section 143(1), 139(9), 143(2) and 148 notices.",
      pricing: {
        startingFrom: "₹1,999",
        billing: "Per notice",
        govtFeeNote: "No govt fee; complexity-based quote for scrutiny/148 cases",
        turnaround: "2–5 working days",
      },
      description:
        "Receiving an income tax notice or intimation requires prompt, accurate analysis within strict statutory deadlines. VK Tax Consultant reviews notices issued under Sections 143(1), 139(9), 142(1), 143(2), 148/148A and 245, prepares supporting reconciliations and legal submissions, and files your response on the Income Tax e-Proceedings portal.",
      features: [
        "Detailed review of notice section, DIN, assessment year and mismatch cause",
        "Preparation of Section 154 rectification requests for Section 143(1) demands",
        "Defect removal and revised JSON filing for Section 139(9) defective returns",
        "Drafting written replies and evidence bundles for Section 142(1), 143(2) & 148A/148",
        "Portal submission under e-Proceedings and demand/refund tracking",
      ],
      whoFor: [
        "Taxpayers receiving CPC demand intimations under Section 143(1)",
        "Filers whose ITR was marked defective under Section 139(9)",
        "Individuals or businesses facing scrutiny under Section 143(2) / 142(1)",
        "Taxpayers issued reassessment notices under Section 148A or Section 148",
      ],
      documents: [
        "Copy of the Income Tax Notice / Intimation with DIN and Assessment Year",
        "Income Tax portal login credentials",
        "Filed ITR acknowledgement (ITR-V), computation sheet and JSON/XML",
        "Form 26AS, AIS, TIS and bank statements for the relevant year",
        "Supporting proofs (Form 16, capital gains statements, loan/investment receipts, ledger accounts)",
      ],
      overview: [
        "Income tax notices vary widely in severity—from routine CPC automated intimations under Section 143(1) for arithmetic or TDS mismatches, to Section 139(9) defective return notices (which carry a strict 15-day response window), to Section 143(2) scrutiny or Section 148A/148 reassessment proceedings.",
        "Every notice on the e-filing portal carries a Document Identification Number (DIN) and a specific compliance deadline. Ignoring a notice or submitting an incomplete reply can lead to best-judgement assessments, demand confirmations, interest and penalties.",
        "VK Tax Consultant verifies the authenticity of the notice on your e-Proceedings dashboard, reconciles your records against AIS/26AS, and submits a well-documented technical response before the deadline.",
      ],
      eligibility: [
        "Taxpayers who received a Section 143(1) intimation showing unexpected tax demand or reduced refund.",
        "Taxpayers who received a Section 139(9) defective return notice requiring correction within 15 days.",
        "Taxpayers facing high-value transaction or AIS mismatch inquiries under Section 142(1) / e-Verification.",
        "Individuals or entities served with Section 148A show-cause or Section 148 reassessment notices.",
      ],
      steps: [
        {
          title: "Step 1: Notice Verification & Root-Cause Audit",
          detail:
            "We verify the notice on the e-filing portal (Pending Actions > e-Proceedings) and identify the exact mismatch or legal issue.",
        },
        {
          title: "Step 2: Evidence & Reconciliation Preparation",
          detail:
            "We gather bank statements, TDS records, AIS/TIS data and supporting vouchers to build a clear reconciliation.",
        },
        {
          title: "Step 3: Drafting & Portal Submission",
          detail:
            "We draft the technical reply, rectification (Section 154) or defective return response and upload it with supporting annexures.",
        },
        {
          title: "Step 4: Order Tracking & Closure",
          detail:
            "We monitor the e-Proceedings status until the demand is dropped, rectification order is passed, or proceedings conclude.",
        },
      ],
      advantages: [
        "Meets strict statutory deadlines (including 15-day Section 139(9) windows)",
        "Prevents escalation into ex-parte orders or penalty proceedings",
        "Resolves erroneous TDS/AIS demands through structured Section 154 rectifications",
        "Expert CA/tax consultant drafting tailored to Income Tax Department requirements",
      ],
      compliance: [
        {
          title: "Key Notice Response Timelines",
          points: [
            "Section 139(9) Defective Return: Respond within 15 days of receipt (or apply for extension) to prevent the return from being treated as invalid.",
            "Section 143(1) Intimation: Typically 30 days to agree/pay demand or file a Section 154 rectification / appeal.",
            "Section 148A / 148 Reassessment: Must be answered strictly within the timeline stated in the notice (usually 7–30 days).",
          ],
        },
      ],
      timeline: [
        "Same-day notice assessment and action plan",
        "2–4 working days for Section 143(1) rectification or Section 139(9) defective return response",
        "4–7 working days for detailed Section 142(1), 143(2) or 148A/148 written submissions",
      ],
      faqs: [
        {
          q: "What should I do immediately after receiving an income tax notice?",
          a: "Verify the notice on the official Income Tax portal under Pending Actions > e-Proceedings using its DIN, note the response due date, and share the notice with VK Tax Consultant before paying any demand.",
        },
        {
          q: "What happens if I miss the 15-day deadline for a Section 139(9) defective notice?",
          a: "If the defect is not cured within 15 days (or an approved extension), the Income Tax Department may treat the filed return as invalid, as if no return was filed.",
        },
        {
          q: "Should I pay a Section 143(1) demand right away?",
          a: "Not without checking. Many Section 143(1) demands arise from TDS credit mismatches or clerical errors that can be resolved by filing a free online Rectification Request under Section 154.",
        },
      ],
    },
    {
      slug: "revised-itr-return-itr-u",
      category: "Income Tax",
      icon: "Calculator",
      title: "Revised ITR Return (ITR-U)",
      short:
        "Updated Return (ITR-U) filing under Section 139(8A) within 48 months, plus Revised Return support.",
      pricing: {
        startingFrom: "₹1,999",
        billing: "One-time (per AY)",
        govtFeeNote: "Income tax, interest & Section 140B additional tax payable at actuals",
        turnaround: "2–3 working days",
      },
      description:
        "Missed filing an ITR or discovered unreported income after the December 31 revised return deadline? Section 139(8A) allows taxpayers to file an Updated Return (ITR-U) within 48 months from the end of the relevant Assessment Year. VK Tax Consultant handles eligibility checks, tax + interest + additional tax calculation (25%–70%) and accurate ITR-U or Revised Return filing.",
      features: [
        "Eligibility check under Section 139(8A) for ITR-U or Section 139(5) for Revised Return",
        "Accurate computation of tax, Sections 234A/234B/234C interest and 25%–70% additional tax",
        "AIS, TIS and Form 26AS audit to capture all missed income sources",
        "Preparation and e-filing of Form ITR-U along with applicable ITR schedules",
        "Challan payment assistance and e-verification acknowledgement",
      ],
      whoFor: [
        "Taxpayers who missed both original and belated ITR deadlines for prior years",
        "Individuals who forgot to report interest, capital gains, crypto or side income",
        "Taxpayers who chose the wrong head of income or tax rate in an earlier return",
        "Filers correcting errors within the same assessment year via Section 139(5) Revised Return",
      ],
      documents: [
        "PAN, Aadhaar and Income Tax portal credentials",
        "Copy of previously filed ITR acknowledgement (if an original/belated return was filed)",
        "Form 26AS, AIS and TIS for the relevant Assessment Year",
        "Bank statements, Form 16 and proof of missed/additional income",
        "Details of taxes already paid (TDS, advance tax, self-assessment tax)",
      ],
      overview: [
        "Under Section 139(5), if you filed an original or belated return and notice an error before December 31 of the Assessment Year, you can file a standard Revised Return without paying any additional penalty tax.",
        "Once the December 31 deadline passes, Section 139(8A) permits filing an Updated Return (Form ITR-U) within 48 months (4 years) from the end of the relevant Assessment Year to declare missed income or correct errors resulting in higher tax payable. However, ITR-U cannot be used to claim a refund, increase a refund, or reduce total tax liability.",
        "Filing ITR-U requires paying the due tax and interest plus an additional tax under Section 140B: 25% if filed within 12 months from the end of the AY, 50% between 12–24 months, 60% between 24–36 months, and 70% between 36–48 months.",
      ],
      eligibility: [
        "Any taxpayer (individual, HUF, firm, LLP or company) who missed filing or needs to declare additional income.",
        "Only one ITR-U can be filed per Assessment Year.",
        "The updated return must result in additional tax payable (cannot result in a loss return, lower tax or higher refund).",
        "Not eligible if search, survey, prosecution or pending assessment/reassessment proceedings are already underway for that year.",
      ],
      steps: [
        {
          title: "Step 1: Section 139(8A) Eligibility & AIS Audit",
          detail:
            "We check whether your case qualifies for a Section 139(5) Revised Return or Section 139(8A) ITR-U and review AIS/26AS for missed income.",
        },
        {
          title: "Step 2: Tax, Interest & Additional Tax Working",
          detail:
            "We compute incremental tax, interest under Sections 234A/234B/234C, late fee (234F if unfiled) and 25%–70% additional tax under Section 140B.",
        },
        {
          title: "Step 3: Challan Payment & Form ITR-U Preparation",
          detail:
            "After you pay the self-assessment tax challan, we tag the BSR/CIN details in Form ITR-U and the underlying ITR.",
        },
        {
          title: "Step 4: E-Filing & Verification",
          detail:
            "We upload Form ITR-U on the e-filing portal and complete e-verification via Aadhaar OTP, EVC or DSC.",
        },
      ],
      advantages: [
        "Voluntarily regularizes past non-filing or under-reporting before a Section 148 notice is issued",
        "Avoids harsher concealment/under-reporting penalties (50%–200%) during scrutiny",
        "Exact calculation of 25% / 50% / 60% / 70% additional tax slabs prevents short-payment defects",
        "Restores clean tax compliance history for loans, visas and financial audits",
      ],
      compliance: [
        {
          title: "Section 139(8A) & Section 140B Rules",
          points: [
            "Time limit: Up to 48 months from the end of the relevant Assessment Year.",
            "Additional tax on (Tax + Interest): 25% (within 12 months), 50% (12–24 months), 60% (24–36 months), and 70% (36–48 months).",
            "Tax, interest and additional tax must be paid before filing ITR-U, and only one ITR-U is permitted per Assessment Year.",
          ],
        },
      ],
      timeline: [
        "1–2 working days for AIS review and exact Section 140B tax computation",
        "1 working day for ITR-U upload and e-verification after tax challan payment",
        "Instant portal acknowledgement upon Aadhaar OTP, EVC or DSC verification",
      ],
      faqs: [
        {
          q: "Can I use ITR-U to claim a tax refund or reduce my tax liability?",
          a: "No. Under Section 139(8A), Form ITR-U cannot be filed to claim a refund, increase an existing refund, report a loss, or reduce the total tax liability.",
        },
        {
          q: "How much additional tax is payable on an Updated Return (ITR-U)?",
          a: "Over and above regular tax and interest, additional tax under Section 140B is 25% if filed within 12 months from the end of the Assessment Year, 50% within 12–24 months, 60% within 24–36 months, and 70% within 36–48 months.",
        },
        {
          q: "What is the difference between a Revised Return and ITR-U?",
          a: "A Revised Return (Section 139(5)) can be filed up to December 31 of the same Assessment Year without additional tax (even to claim a refund). ITR-U (Section 139(8A)) is used after that deadline—up to 48 months—only for declaring additional income/tax with 25%–70% additional tax.",
        },
      ],
    },
  ],
};
