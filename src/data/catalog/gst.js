/**
 * GST service catalog for VK Tax Consultant.
 * Exports GST_CATEGORY with full service details, eligibility, documents,
 * step-by-step procedures, compliance obligations, timelines, and FAQs.
 */

export const GST_CATEGORY = {
  id: "gst",
  title: "GST",
  icon: "FileCheck",
  items: [
    {
      slug: "gst-registration",
      category: "GST",
      icon: "FileCheck",
      title: "GST Registration",
      short:
        "Obtain your 15-digit GSTIN (Form REG-06) with complete TRN filing, Aadhaar authentication, and departmental query handling.",
      pricing: {
        startingFrom: "₹1,499",
        billing: "One-time professional fee",
        govtFeeNote: "Zero government application fee on the GST portal",
        turnaround: "3–7 working days",
      },
      description:
        "Goods and Services Tax (GST) Registration is mandatory for businesses exceeding prescribed turnover thresholds or making inter-state and e-commerce supplies. VK Tax Consultant manages the entire registration workflow on the GST portal—from PAN validation and HSN/SAC mapping to Form GST REG-03 clarification replies—so you receive your GSTIN without delays.",
      features: [
        "Turnover threshold and compulsory registration eligibility assessment",
        "Part-A TRN generation and Part-B Form GST REG-01 filing",
        "Accurate HSN/SAC code selection and principal/additional place of business setup",
        "Aadhaar authentication or DSC verification support",
        "Prompt reply to officer queries (Form GST REG-03) until REG-06 issuance",
      ],
      whoFor: [
        "Service providers with aggregate annual turnover above ₹20 lakhs (₹10 lakhs in Special Category States)",
        "Exclusive suppliers of goods with aggregate turnover exceeding ₹40 lakhs (₹20 lakhs / ₹10 lakhs where applicable)",
        "Inter-state suppliers, e-commerce sellers, and marketplace operators",
        "Businesses opting for voluntary GST registration to claim Input Tax Credit (ITC) and serve B2B clients",
      ],
      documents: [
        "PAN card of the business entity / sole proprietor",
        "Aadhaar card and PAN of proprietor, partners, or directors",
        "Passport-size photographs of promoters / authorized signatory",
        "Principal place of business proof (electricity bill, property tax receipt, or sale deed; plus rent agreement and owner NOC if rented)",
        "Bank account proof (cancelled cheque, bank statement, or passbook first page)",
        "Entity proof: Partnership Deed (firms) or Certificate of Incorporation, MoA & AoA (companies/LLPs)",
        "Digital Signature Certificate (DSC) for companies and LLPs, or board resolution / authorization letter",
      ],
      overview: [
        "Goods and Services Tax (GST) is a unified indirect tax levied on the supply of goods and services across India, replacing multiple erstwhile central and state levies. Obtaining a 15-digit GST Identification Number (GSTIN) legitimizes your business operations, enables lawful tax collection, and unlocks seamless Input Tax Credit (ITC) across your supply chain.",
        "Under the CGST Act, 2017, registration is governed by aggregate annual turnover calculated on a PAN-India basis—₹40 lakhs for exclusive goods suppliers in standard states (subject to statutory conditions) and ₹20 lakhs for service providers (₹10 lakhs in notified Special Category States such as Arunachal Pradesh, Assam, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura, Himachal Pradesh, and Uttarakhand). Certain categories, including inter-state suppliers, casual taxable persons, e-commerce operators, and taxpayers liable under Reverse Charge Mechanism (RCM), must register regardless of turnover.",
        "VK Tax Consultant handles every stage of your GST Registration—verifying address proofs and rent NOCs upfront to prevent Form GST REG-03 objections, mapping correct HSN/SAC classifications, completing Aadhaar authentication or DSC signing, and tracking your ARN through to Form GST REG-06 certificate issuance.",
      ],
      eligibility: [
        "Businesses supplying services with aggregate turnover exceeding ₹20 lakhs (₹10 lakhs for Special Category States)",
        "Exclusive suppliers of goods with aggregate turnover exceeding ₹40 lakhs (excluding ice cream, pan masala, tobacco, and intra-state exceptions)",
        "Persons making inter-state taxable supplies of goods",
        "Taxpayers required to pay tax under Reverse Charge Mechanism (RCM) or acting as e-commerce operators/aggregators",
        "Casual Taxable Persons and Non-Resident Taxable Persons making taxable supplies in India",
        "Voluntary applicants seeking B2B credibility and Input Tax Credit eligibility",
      ],
      steps: [
        {
          title: "Eligibility & Document Verification",
          detail:
            "We review your business constitution, turnover, and state jurisdiction, and verify PAN, Aadhaar, bank proof, and address/NOC documents to prevent departmental rejections.",
        },
        {
          title: "Part-A Application & TRN Generation",
          detail:
            "We enter your legal name (as per PAN), mobile number, and email on the GST portal and validate OTPs to generate a Temporary Reference Number (TRN).",
        },
        {
          title: "Part-B Filing & HSN/SAC Mapping",
          detail:
            "Using the TRN, we complete promoter details, principal/additional business addresses, bank details, and HSN/SAC codes, and upload all supporting documents.",
        },
        {
          title: "Aadhaar Authentication / DSC Submission",
          detail:
            "The application is verified via Aadhaar OTP authentication (or DSC for companies/LLPs), generating an Application Reference Number (ARN) for tracking.",
        },
        {
          title: "Query Resolution & GSTIN Issuance",
          detail:
            "If the tax officer issues a clarification notice in Form GST REG-03, we file a timely response. Upon approval, we download your Form GST REG-06 certificate.",
        },
      ],
      advantages: [
        "Legally recognized tax compliance for B2B contracts, tenders, and enterprise vendor onboarding",
        "Uninterrupted Input Tax Credit (ITC) claim on business purchases, capital goods, and input services",
        "Freedom to sell across India via inter-state supply and major e-commerce marketplaces",
        "Enhanced business credibility with banks, suppliers, and corporate clients",
        "Avoidance of statutory penalties for non-registration when crossing threshold limits",
      ],
      compliance: [
        {
          title: "Post-Registration Statutory Obligations",
          points: [
            "Display the GST Registration Certificate (REG-06) at the principal place of business and GSTIN on the name board.",
            "Issue GST-compliant tax invoices with valid HSN/SAC codes and applicable CGST/SGST/IGST breakup.",
            "File periodic GSTR-1 and GSTR-3B returns (monthly or under QRMP) even for nil-turnover periods.",
            "Maintain proper sales, purchase, and ITC registers as prescribed under GST rules.",
          ],
        },
      ],
      timeline: [
        "Document check & TRN generation: Same day (within hours of receiving complete documents)",
        "Part-B submission & Aadhaar authentication: 1–2 working days",
        "Standard GSTIN approval (with Aadhaar authentication): 3–7 working days",
        "Physical verification / REG-03 query cases: 10–15 working days depending on officer review",
      ],
      faqs: [
        {
          q: "What is the turnover limit for mandatory GST registration?",
          a: "For service providers, the threshold is ₹20 lakhs (₹10 lakhs in Special Category States). For exclusive suppliers of goods, it is ₹40 lakhs in most states, provided you do not make inter-state supplies or deal in excluded goods like tobacco, pan masala, or ice cream.",
        },
        {
          q: "Can I apply for GST registration voluntarily if my turnover is below the threshold?",
          a: "Yes. Voluntary GST registration is permitted and is common among startups and B2B vendors who want to issue tax invoices and claim Input Tax Credit on their purchases.",
        },
        {
          q: "Is a commercial office mandatory for GST registration?",
          a: "No, a residential address or coworking space can be used as the principal place of business if supported by an electricity/utility bill, rent agreement (if rented), and a No Objection Certificate (NOC) from the property owner.",
        },
        {
          q: "What happens if the GST officer raises a query (Form REG-03)?",
          a: "If the officer seeks clarification or additional documents, a reply must be filed in Form GST REG-04 within 7 working days. VK Tax Consultant prepares and submits the response on your behalf.",
        },
      ],
    },
    {
      slug: "gst-return-filing-by-accountant",
      category: "GST",
      icon: "FileCheck",
      title: "GST Return Filing by Accountant",
      short:
        "Dedicated accountant-led monthly or quarterly GSTR-1, GSTR-3B, IFF, and GSTR-2B reconciliation to maximize ITC and avoid late fees.",
      pricing: {
        startingFrom: "₹999",
        billing: "Per month (or quarterly QRMP)",
        govtFeeNote: "Applicable GST tax liability & late fees payable directly via challan",
        turnaround: "Monthly / Quarterly cycle",
      },
      description:
        "Accurate and timely GST return filing is essential to keep your GSTIN active, protect your Input Tax Credit (ITC), and avoid daily late fees and 18% interest. VK Tax Consultant assigns a dedicated GST accountant to reconcile your sales register, purchase bills, and GSTR-2B every cycle and file your GSTR-1, IFF, PMT-06, and GSTR-3B ahead of statutory deadlines.",
      features: [
        "Invoice-level B2B, B2C, export, and credit/debit note preparation for GSTR-1",
        "Automated and manual GSTR-2B vs. purchase register reconciliation for valid ITC",
        "Accurate GSTR-3B tax computation, RCM check, and challan (PMT-06) generation",
        "Support for both Monthly filers and Quarterly (QRMP) / IFF taxpayers",
        "Proactive mismatch alerts to prevent ASMT-10 scrutiny notices",
      ],
      whoFor: [
        "Regular GST-registered businesses filing monthly GSTR-1 and GSTR-3B (turnover above ₹5 crores or voluntary)",
        "Small taxpayers under the QRMP scheme (turnover up to ₹5 crores) using quarterly returns and IFF",
        "E-commerce sellers, traders, and manufacturers with high monthly invoice volumes",
        "Service providers and startups seeking error-free accounting and ITC optimization",
      ],
      documents: [
        "GST portal login credentials and active GSTIN",
        "Monthly / quarterly sales register and B2B/B2C tax invoices",
        "Purchase register and vendor tax invoices for ITC verification",
        "Credit notes, debit notes, and advance receipt details",
        "E-way bills and export shipping bills / LUT details (if applicable)",
        "Bank statements and Reverse Charge Mechanism (RCM) expense details",
      ],
      overview: [
        "Every regular GST taxpayer is required to report outward supplies in GSTR-1 and summarize total sales, eligible Input Tax Credit (ITC), and net tax liability in GSTR-3B. Any discrepancy between GSTR-1 and GSTR-3B, or claiming ITC beyond what reflects in GSTR-2B, can trigger automated scrutiny notices (Form GST ASMT-10) and interest demands.",
        "Under the GST framework, taxpayers with aggregate turnover exceeding ₹5 crores (or those opting for monthly filing) file GSTR-1 by the 11th and GSTR-3B by the 20th of the succeeding month. Businesses with turnover up to ₹5 crores may opt for the Quarterly Return Monthly Payment (QRMP) scheme—uploading B2B invoices via the optional Invoice Furnishing Facility (IFF) by the 13th, paying monthly tax via Form PMT-06 by the 25th, and filing quarterly GSTR-1 (13th) and GSTR-3B (22nd or 24th depending on state).",
        "With VK Tax Consultant, an experienced accountant reviews your books before every filing window, reconciles vendor filings against GSTR-2B, identifies missed credits or RCM liabilities, and completes your filings well before due dates.",
      ],
      eligibility: [
        "All regular GST-registered proprietorships, partnerships, LLPs, and companies",
        "Monthly filers (aggregate turnover > ₹5 crores or opted out of QRMP)",
        "QRMP scheme taxpayers (aggregate turnover ≤ ₹5 crores) needing quarterly filing and monthly PMT-06/IFF",
        "Nil-return taxpayers required to maintain active GSTIN compliance",
      ],
      steps: [
        {
          title: "Monthly Data Collection",
          detail:
            "You share sales invoices, purchase bills, credit/debit notes, and bank statements with your assigned VK Tax Consultant accountant.",
        },
        {
          title: "GSTR-1 / IFF Preparation & Filing",
          detail:
            "We validate GSTINs, HSN summaries, and place-of-supply rules, then file GSTR-1 (or IFF for QRMP) by the 11th/13th.",
        },
        {
          title: "GSTR-2B Reconciliation & ITC Check",
          detail:
            "After GSTR-2B generation on the 14th, we match your purchase register against supplier filings to flag missing invoices and maximize eligible ITC.",
        },
        {
          title: "Tax Computation & Challan Generation",
          detail:
            "We compute net CGST, SGST, IGST, and RCM liability, adjust cash/credit ledgers, and share the PMT-06 payment challan for approval.",
        },
        {
          title: "GSTR-3B Filing & Compliance Report",
          detail:
            "We file GSTR-3B via EVC/DSC before the 20th (or 22nd/24th for QRMP) and send you the filed acknowledgements and ITC summary.",
        },
      ],
      advantages: [
        "Zero missed deadlines—eliminating late fees and 18% p.a. interest on delayed tax payments",
        "Maximum eligible Input Tax Credit recovery through thorough GSTR-2B vendor reconciliation",
        "Clean alignment between GSTR-1, GSTR-3B, and financial books to prevent departmental notices",
        "Dedicated accountant support for day-to-day invoicing, HSN, and RCM queries",
      ],
      compliance: [
        {
          title: "Standard GST Return Due Dates",
          points: [
            "GSTR-1 (Monthly): 11th of the following month; GSTR-3B (Monthly): 20th of the following month.",
            "QRMP IFF (Months 1 & 2): 13th of the following month; PMT-06 tax payment: 25th of the following month.",
            "QRMP GSTR-1 (Quarterly): 13th of the month following the quarter.",
            "QRMP GSTR-3B (Quarterly): 22nd or 24th of the month following the quarter (based on state/UT).",
          ],
        },
      ],
      timeline: [
        "Data intake & validation: 1st–7th of every month",
        "GSTR-1 / IFF filing: By 11th / 13th of every month",
        "GSTR-2B reconciliation & tax challan sharing: 14th–18th of every month",
        "GSTR-3B filing & acknowledgement delivery: By 20th (or 22nd/24th for QRMP)",
      ],
      faqs: [
        {
          q: "Do I still need to file GST returns if there were no sales in a month?",
          a: "Yes. Filing a Nil GSTR-1 and Nil GSTR-3B is mandatory for every active GSTIN. Skipping returns attracts daily late fees and can lead to suo motu cancellation of your GST registration.",
        },
        {
          q: "What is GSTR-2B reconciliation and why does my accountant check it?",
          a: "GSTR-2B is an auto-drafted ITC statement generated on the 14th of every month based on your suppliers' GSTR-1 filings. Under GST law, you can only claim ITC that appears in GSTR-2B; reconciling it prevents excess claims and notices.",
        },
        {
          q: "What is the difference between Monthly filing and the QRMP scheme?",
          a: "Businesses with turnover up to ₹5 crores can opt for QRMP to file GSTR-1 and GSTR-3B quarterly while paying tax monthly via PMT-06. Businesses above ₹5 crores must file both returns monthly.",
        },
        {
          q: "What are the penalties for late GST return filing?",
          a: "Late filing of GSTR-1 and GSTR-3B attracts a statutory late fee per day (capped based on turnover/nil status) plus 18% per annum interest on any unpaid net tax liability.",
        },
      ],
    },
    {
      slug: "gst-lut-form",
      category: "GST",
      icon: "FileCheck",
      title: "GST LUT Form",
      short:
        "File Form GST RFD-11 online to export goods/services or supply to SEZs without paying IGST upfront.",
      pricing: {
        startingFrom: "₹999",
        billing: "Per financial year",
        govtFeeNote: "Zero government fee for Form GST RFD-11",
        turnaround: "1 working day",
      },
      description:
        "A Letter of Undertaking (LUT) in Form GST RFD-11 allows registered exporters and SEZ suppliers to make zero-rated supplies without paying Integrated GST (IGST) at the time of export. VK Tax Consultant prepares, verifies, and files your annual LUT on the GST portal so your working capital stays unlocked.",
      features: [
        "Eligibility check against prosecution/tax-evasion thresholds",
        "Complete preparation and online filing of Form GST RFD-11",
        "Witness details formatting and self-declaration compliance",
        "Instant ARN generation and downloadable LUT certificate for customs/SEZ",
        "Annual financial-year renewal reminders before April 1",
      ],
      whoFor: [
        "Exporters of goods shipping outside India without IGST payment",
        "IT, SaaS, consulting, and freelance service exporters billing overseas clients",
        "Businesses supplying goods or services to Special Economic Zone (SEZ) units or developers",
        "Existing LUT holders renewing their undertaking for the new financial year",
      ],
      documents: [
        "Active GSTIN and GST portal login credentials",
        "PAN card and Aadhaar of authorized signatory",
        "Names, addresses, and occupations of two independent witnesses",
        "Previous financial year LUT copy (if renewing)",
        "IEC (Import Export Code) copy and bank details (if applicable)",
        "DSC (mandatory for Companies/LLPs) or EVC access",
      ],
      overview: [
        "Under Section 16 of the IGST Act, exports of goods and services as well as supplies to Special Economic Zones (SEZs) qualify as zero-rated supplies. Exporters have two options: pay IGST upfront and later claim a refund, or furnish a Letter of Undertaking (LUT) in Form GST RFD-11 to export without paying IGST.",
        "Filing an LUT eliminates cash-flow blockage because you do not have to wait months for IGST refund processing. An LUT is valid for one full financial year (April 1 to March 31) and must be renewed online prior to making export shipments in the new financial year. Virtually all registered taxpayers are eligible unless prosecuted for tax evasion exceeding ₹2.5 crores, in which case an export bond with bank guarantee is required.",
        "VK Tax Consultant ensures your Form GST RFD-11 is filed accurately with proper witness particulars and digital signatures, giving you immediate ARN confirmation to attach with shipping bills and export invoices.",
      ],
      eligibility: [
        "Any GST-registered taxpayer exporting goods or services outside India",
        "Registered suppliers making zero-rated supplies to SEZ units or SEZ developers",
        "Applicant must not have been prosecuted for any offence under CGST/IGST or existing tax laws where tax evaded exceeds ₹2.5 crores",
        "Valid for one financial year; requires fresh filing every new financial year",
      ],
      steps: [
        {
          title: "Eligibility & Previous LUT Check",
          detail:
            "We verify your GSTIN status, export nature, and confirm that no disqualifying prosecution threshold applies.",
        },
        {
          title: "Witness & Declaration Preparation",
          detail:
            "We collect details of two independent witnesses (name, address, occupation) and prepare the statutory self-declaration.",
        },
        {
          title: "Form GST RFD-11 Submission",
          detail:
            "We log into the GST portal (Services > User Services > Furnish Letter of Undertaking), select the financial year, and complete Form RFD-11.",
        },
        {
          title: "DSC / EVC Verification & ARN",
          detail:
            "The form is signed using DSC or EVC, generating an immediate ARN and downloadable LUT acknowledgement for your export records.",
        },
      ],
      advantages: [
        "Prevents working capital blockage by avoiding upfront IGST payment on exports",
        "Eliminates lengthy IGST refund follow-ups and departmental refund scrutiny",
        "Valid for an entire financial year with instant online approval via ARN",
        "Ensures smooth customs clearance and compliant zero-rated export invoicing",
      ],
      compliance: [
        {
          title: "Export Conditions & Validity Rules",
          points: [
            "Goods must be exported out of India within 3 months from the date of the export invoice (unless extended by the Commissioner).",
            "For export of services, convertible foreign exchange payment must be realized within 1 year from the invoice date (or as per RBI/FEMA norms).",
            "If export conditions are not met within stipulated timelines, IGST along with applicable interest becomes payable.",
            "LUT must be renewed every financial year before raising export invoices from April 1.",
          ],
        },
      ],
      timeline: [
        "Document & witness detail collection: Same day",
        "Form GST RFD-11 filing & ARN generation: Within 1 working day",
        "LUT validity: Full financial year (April 1 to March 31)",
      ],
      faqs: [
        {
          q: "How long is a GST LUT valid?",
          a: "An LUT filed in Form GST RFD-11 is valid for the entire financial year in which it is submitted (ending March 31). A fresh LUT must be filed at the start of every new financial year.",
        },
        {
          q: "Who cannot file an LUT?",
          a: "Exporters who have been prosecuted for tax evasion exceeding ₹2.5 crores under the CGST Act, IGST Act, or any erstwhile law cannot file an LUT; they must furnish an Export Bond with a bank guarantee.",
        },
        {
          q: "Is physical submission to the GST department required after filing RFD-11 online?",
          a: "No. Form GST RFD-11 is processed completely online on the GST portal and generates an instant ARN acknowledgement that serves as valid proof of LUT.",
        },
        {
          q: "Can service exporters and freelancers also file an LUT?",
          a: "Yes. Any GST-registered service exporter (such as IT consultants, agencies, or SaaS providers) billing foreign clients in convertible foreign exchange should file an LUT to raise zero-rated invoices without charging 18% IGST.",
        },
      ],
    },
    {
      slug: "gst-notice",
      category: "GST",
      icon: "FileCheck",
      title: "GST Notice",
      short:
        "Expert drafting and portal filing of replies to ASMT-10 scrutiny notices, DRC-01 Show Cause Notices, and ITC mismatch demands.",
      pricing: {
        startingFrom: "₹2,499",
        billing: "Per notice reply",
        govtFeeNote: "Any admitted tax, interest or penalty payable directly via DRC-03",
        turnaround: "3–5 working days",
      },
      description:
        "Receiving a GST notice such as Form ASMT-10, DRC-01, or a Show Cause Notice (SCN) requires a structured, evidence-backed legal and accounting response within strict statutory deadlines. VK Tax Consultant analyses the notice grounds, reconciles your GSTR-1, GSTR-3B, GSTR-2B, and books, and files authoritative replies in Form ASMT-11 or DRC-06.",
      features: [
        "Detailed review of ASMT-10, DRC-01, DRC-01A, REG-03, and SCN notices",
        "Comprehensive GSTR-1 vs. GSTR-3B and GSTR-2B vs. books reconciliation",
        "Drafting of legal and factual rejoinders with supporting invoice/ledger packs",
        "Online reply filing in Form GST ASMT-11 or Form GST DRC-06",
        "Representation support for Personal Hearings and DRC-03 voluntary tax payment if required",
      ],
      whoFor: [
        "Businesses that received Form GST ASMT-10 for return or ITC discrepancies",
        "Taxpayers served with Form GST DRC-01 / Show Cause Notice under Section 73, 74, or 74A",
        "Entities facing ITC reversal notices due to supplier non-filing or Section 16(2)(c) issues",
        "Businesses needing representation for delayed return notices (GSTR-3A) or registration queries",
      ],
      documents: [
        "Copy of the GST Notice / Order (ASMT-10, DRC-01, SCN, or REG-17) with DIN",
        "GST portal login credentials and past filed GSTR-1, GSTR-3B, and GSTR-2B returns",
        "Sales register, purchase register, and general ledger / audited financials",
        "Tax invoices, e-way bills, transport receipts, and bank payment proofs",
        "Previous reconciliation statements or DRC-03 challans (if any tax was paid)",
      ],
      overview: [
        "GST authorities issue notices electronically on the GST portal when automated risk engines or tax officers detect discrepancies—such as turnover mismatches between GSTR-1 and GSTR-3B, excess Input Tax Credit (ITC) claimed compared to GSTR-2B, non-payment under Reverse Charge Mechanism (RCM), or e-way bill gaps.",
        "Common notices include Form GST ASMT-10 (a preliminary scrutiny notice under Section 61 seeking clarification within 30 days via Form ASMT-11, leading to acceptance in ASMT-12 if resolved) and Form GST DRC-01 (the electronic summary of a formal Show Cause Notice under Section 73, 74, or 74A proposing tax, interest, and penalty, which must be defended via Form DRC-06 and a personal hearing).",
        "Ignoring a scrutiny notice can quickly escalate a simple reconciliation difference into an ex-parte adjudication order (Form GST DRC-07) and bank account attachment. VK Tax Consultant steps in immediately to build a rock-solid reconciliation and legal defence, protecting your business from unwarranted demands.",
      ],
      eligibility: [
        "Any GST-registered taxpayer who has received an ASMT-10 scrutiny notice",
        "Businesses served with DRC-01 / DRC-01A / Show Cause Notice under Sections 73, 74, or 74A",
        "Taxpayers facing GSTR-3A notice for non-filing of returns or REG-17 notice for cancellation",
        "Businesses seeking review of an adverse DRC-07 order for rectification or appeal",
      ],
      steps: [
        {
          title: "Notice Analysis & Deadline Mapping",
          detail:
            "We examine the notice type, sections invoked, tax period, and statutory due date (typically 30 days) on the GST portal.",
        },
        {
          title: "Data & Ledger Reconciliation",
          detail:
            "Our team reconciles GSTR-1, GSTR-3B, GSTR-2B, e-way bills, and your accounting books to pinpoint the exact cause of the discrepancy.",
        },
        {
          title: "Drafting Legal & Factual Reply",
          detail:
            "We prepare a point-by-point written submission citing relevant CGST provisions, circulars, and attaching organized documentary evidence.",
        },
        {
          title: "Portal Filing (ASMT-11 / DRC-06)",
          detail:
            "We upload the signed reply and annexures on the GST portal in Form ASMT-11 or DRC-06 (and request a Personal Hearing where needed).",
        },
        {
          title: "Closure / Hearing Follow-up",
          detail:
            "We track the officer's response through to acceptance order (ASMT-12) or adjudication closure, advising on DRC-03 or appeals if required.",
        },
      ],
      advantages: [
        "Prevents ASMT-10 scrutiny discrepancies from escalating into heavy penalty SCNs",
        "Protects legitimate Input Tax Credit with invoice, e-way bill, and payment trail evidence",
        "Saves management time with CA/tax-expert drafted replies and portal submissions",
        "Minimizes interest and penalty exposure through timely, legally compliant responses",
      ],
      compliance: [
        {
          title: "Key Notice Timelines & Forms",
          points: [
            "Form GST ASMT-10 (Scrutiny): Reply in Form ASMT-11 within 30 days (officer closes via ASMT-12 if satisfied).",
            "Form GST DRC-01 (Show Cause Notice): Reply in Form DRC-06 within 30 days and attend Personal Hearing if requested.",
            "Appeal against DRC-07 Order: Must be filed within 90 days (3 months) with mandatory pre-deposit of disputed tax.",
          ],
        },
      ],
      timeline: [
        "Notice evaluation & document checklist: Within 24 hours",
        "Reconciliation & draft reply preparation: 3–5 working days",
        "Portal submission (ASMT-11 / DRC-06): Well before the 30-day statutory deadline",
        "Departmental acceptance / order tracking: As per officer adjudication schedule",
      ],
      faqs: [
        {
          q: "Is Form GST ASMT-10 a tax demand?",
          a: "No. ASMT-10 is a scrutiny notice under Section 61 asking for an explanation or reconciliation of return discrepancies. If you file a satisfactory reply in Form ASMT-11 within 30 days, the officer drops the proceedings via Form ASMT-12.",
        },
        {
          q: "What happens if I ignore a GST notice?",
          a: "Ignoring an ASMT-10 can lead to a formal Show Cause Notice (DRC-01), and ignoring a DRC-01 can result in an ex-parte demand order (DRC-07) with penalties, interest, and potential bank/ITC blocking.",
        },
        {
          q: "Can I pay the admitted tax difference before adjudication to save penalty?",
          a: "Yes. Where a discrepancy is genuine, voluntary payment of tax and interest via Form GST DRC-03 before or within 30 days of an SCN (under Section 73/74A) can significantly reduce or waive penalties.",
        },
        {
          q: "How do I check if a GST notice has been issued to my business?",
          a: "Log in to the GST portal and navigate to Services > User Services > View Notices and Orders, as well as Additional Notices and Orders.",
        },
      ],
    },
    {
      slug: "gst-annual-return-filing-gstr-9",
      category: "GST",
      icon: "FileCheck",
      title: "GST Annual Return Filing (GSTR-9)",
      short:
        "Complete annual GST consolidation, books-to-portal reconciliation, and filing of GSTR-9 and GSTR-9C before December 31.",
      pricing: {
        startingFrom: "₹2,999",
        billing: "Per financial year",
        govtFeeNote: "GSTR-9C reconciliation & any differential DRC-03 tax extra as applicable",
        turnaround: "4–6 working days",
      },
      description:
        "Form GSTR-9 is the annual GST return summarizing all outward supplies, inward supplies, Input Tax Credit (ITC) availed/reversed, and taxes paid during a financial year. VK Tax Consultant performs a thorough 12-month reconciliation between your financial books, GSTR-1, GSTR-3B, and GSTR-2B, and files GSTR-9 (and GSTR-9C reconciliation statement where turnover exceeds ₹5 crores).",
      features: [
        "12-month reconciliation of GSTR-1, GSTR-3B, and GSTR-2B with audited books",
        "Table-wise verification of ITC availed, reversed (Rules 37/42/43), and lapsed",
        "HSN-wise outward and inward supply summary preparation",
        "Preparation and filing of Form GSTR-9 and self-certified Form GSTR-9C",
        "Identification of short-paid tax or RCM liabilities for DRC-03 settlement",
      ],
      whoFor: [
        "Regular GST taxpayers with aggregate annual turnover exceeding ₹2 crores",
        "Businesses with aggregate turnover exceeding ₹5 crores requiring GSTR-9C reconciliation",
        "Companies, LLPs, and firms wanting clean year-end GST audit readiness",
        "Taxpayers voluntarily filing GSTR-9 to rectify annual reporting disclosures",
      ],
      documents: [
        "GST portal login credentials and all monthly/quarterly GSTR-1 & GSTR-3B filings",
        "GSTR-2B annual summary and purchase register",
        "Audited financial statements (Balance Sheet and Profit & Loss Account)",
        "Sales register with HSN-wise breakup and credit/debit notes",
        "Details of ITC reversals, blocked credits (Section 17(5)), and RCM payments",
        "DRC-03 challans paid during or after the financial year (if any)",
      ],
      overview: [
        "Form GSTR-9 is an annual compilation of all monthly or quarterly GST returns filed during a financial year. It consolidates outward taxable, exempt, and export supplies, Input Tax Credit claimed and reversed, HSN-wise summaries, and tax demands or refunds. Taxpayers with aggregate PAN-based turnover up to ₹2 crores are generally exempted by notification from mandatory GSTR-9 filing, while those exceeding ₹2 crores must file it.",
        "Additionally, taxpayers whose aggregate annual turnover exceeds ₹5 crores are required to file Form GSTR-9C—a self-certified reconciliation statement comparing the figures reported in GSTR-9 against the audited annual financial statements, accompanied by a copy of the audited accounts. The statutory due date for both GSTR-9 and GSTR-9C is December 31 following the close of the financial year.",
        "VK Tax Consultant bridges the gap between your GST portal data and your accounting books, ensuring every table in GSTR-9 and GSTR-9C is reconciled, any differential tax is settled cleanly via DRC-03, and your annual return is filed well before the December 31 deadline.",
      ],
      eligibility: [
        "Regular GST-registered taxpayers with aggregate PAN-India turnover exceeding ₹2 crores",
        "Taxpayers with aggregate turnover exceeding ₹5 crores (mandated to file both GSTR-9 and GSTR-9C)",
        "Voluntary filers below ₹2 crores seeking formal annual reconciliation",
        "Excludes composition taxpayers (GSTR-9A/4), ISD, casual taxable persons, NRTPs, and TDS/TCS deductors",
      ],
      steps: [
        {
          title: "Annual Data & Financial Statement Intake",
          detail:
            "We collect your audited financial statements, trial balance, and full-year GSTR-1, GSTR-3B, and GSTR-2B data.",
        },
        {
          title: "Three-Way Reconciliation",
          detail:
            "We reconcile turnover, taxes paid, and ITC across your books of accounts, GSTR-1, and GSTR-3B, including next-year adjustments made up to November 30.",
        },
        {
          title: "Table-Wise GSTR-9 & HSN Preparation",
          detail:
            "We populate all outward, ITC, tax-paid, and HSN tables accurately, flagging any differential liability for DRC-03 payment if needed.",
        },
        {
          title: "GSTR-9C Reconciliation (If Turnover > ₹5 Cr)",
          detail:
            "For businesses above ₹5 crores, we prepare the GSTR-9C reconciliation statement tying audited financials to GSTR-9.",
        },
        {
          title: "Portal Filing & Acknowledgement",
          detail:
            "After your review and approval, we file GSTR-9 (and GSTR-9C) using DSC/EVC and deliver the final filed copies.",
        },
      ],
      advantages: [
        "Eliminates year-end discrepancies between GST returns and audited financial statements",
        "Avoids daily late fees for delayed GSTR-9/9C filing past December 31",
        "Provides audit-ready documentation in case of future departmental audits (Section 65)",
        "Identifies unclaimed ITC or excess tax paid before statutory cut-off dates",
      ],
      compliance: [
        {
          title: "Annual Return Deadlines & Late Fee Rules",
          points: [
            "Due Date: December 31 of the year following the relevant financial year (e.g., Dec 31, 2026 for FY 2025–26).",
            "GSTR-9 threshold: Mandatory if aggregate turnover exceeds ₹2 crores.",
            "GSTR-9C threshold: Mandatory if aggregate turnover exceeds ₹5 crores (self-certified).",
            "Late Fee: Daily statutory penalty (CGST + SGST) applies for delayed filing, capped as a percentage of state turnover.",
          ],
        },
      ],
      timeline: [
        "Data & audited accounts review: 2–3 working days",
        "Full-year reconciliation & draft GSTR-9/9C sharing: 4–6 working days",
        "Client approval & portal filing: Within 1–2 working days after sign-off",
      ],
      faqs: [
        {
          q: "Who is required to file GSTR-9 and GSTR-9C?",
          a: "Regular taxpayers with aggregate PAN-India turnover exceeding ₹2 crores must file GSTR-9. Those with aggregate turnover exceeding ₹5 crores must also file the GSTR-9C reconciliation statement along with audited financial statements.",
        },
        {
          q: "What is the due date for filing GSTR-9?",
          a: "The statutory due date is December 31 following the end of the financial year.",
        },
        {
          q: "Can I revise GSTR-9 after it is filed?",
          a: "No. Once filed on the GST portal, GSTR-9 cannot be revised. Therefore, thorough reconciliation prior to submission is critical.",
        },
        {
          q: "Can additional Input Tax Credit (ITC) be claimed through GSTR-9?",
          a: "No. GSTR-9 is a consolidation and disclosure return; fresh ITC cannot be claimed through GSTR-9, though previously missed outward tax liabilities can be paid via Form GST DRC-03.",
        },
      ],
    },
    {
      slug: "gst-registration-for-foreigners",
      category: "GST",
      icon: "FileCheck",
      title: "GST Registration for Foreigners",
      short:
        "End-to-end Non-Resident Taxable Person (NRTP) GST registration in Form REG-09 with advance tax deposit and Indian authorized signatory setup.",
      pricing: {
        startingFrom: "₹7,999",
        billing: "One-time professional fee",
        govtFeeNote: "Mandatory estimated advance tax deposit payable into Electronic Cash Ledger",
        turnaround: "3–7 working days",
      },
      description:
        "Foreign individuals, companies, or organizations occasionally supplying goods or services in India without a fixed place of business must obtain GST registration as a Non-Resident Taxable Person (NRTP) via Form GST REG-09 at least 5 days before commencing operations. VK Tax Consultant manages the entire process—including authorized signatory documentation, advance tax challan estimation, and ongoing GSTR-5 compliance.",
      features: [
        "Compulsory NRTP eligibility review and 5-day pre-commencement filing",
        "Indian Authorized Signatory onboarding and resolution documentation",
        "Part-A TRN generation and Form GST REG-09 application filing",
        "Estimated advance tax deposit calculation and Electronic Cash Ledger payment support",
        "Registration extension support (Form GST REG-11) and monthly GSTR-5 return filing",
      ],
      whoFor: [
        "Foreign companies participating in Indian trade fairs, exhibitions, or short-term events",
        "Overseas consultants, speakers, or service providers executing temporary contracts in India",
        "Foreign entities importing and selling goods temporarily in India without a local subsidiary",
        "Non-resident businesses needing GSTIN validity extension via Form REG-11",
      ],
      documents: [
        "Self-attested copy of valid Passport (for foreign individuals)",
        "Certificate of Incorporation and Tax Identification Number (TIN) / home-country unique ID (for foreign entities)",
        "Board Resolution / Authorization Letter appointing an Indian resident as Authorized Signatory",
        "PAN card, Aadhaar/ID proof, photograph, Indian mobile number, and email of the Indian Authorized Signatory",
        "Proof of temporary place of business in India (exhibition contract, hotel/venue agreement, or lease NOC)",
        "Details of estimated outward/inward supplies for advance tax deposit computation",
      ],
      overview: [
        "Under the GST Act, a Non-Resident Taxable Person (NRTP) is any foreign individual or business entity that occasionally undertakes taxable supplies of goods or services in India, whether as a principal or agent, without having a fixed place of business or residence in India. Unlike domestic taxpayers, NRTPs enjoy no turnover threshold exemption—even a single taxable transaction requires mandatory GST registration.",
        "An NRTP must apply for registration in Form GST REG-09 at least 5 days prior to the commencement of business in India and appoint an Indian resident with a valid PAN as its Authorized Signatory. Crucially, the applicant must deposit an advance tax equal to the estimated tax liability for the intended period of registration into the Electronic Cash Ledger before the registration certificate (Form GST REG-06) is issued.",
        "NRTP registration is granted for a maximum initial period of 90 days (or the requested duration, whichever is shorter) and can be extended by up to 90 more days via Form GST REG-11 before expiry. VK Tax Consultant handles every regulatory detail—from Form REG-09 filing and advance tax challan generation to monthly GSTR-5 returns and refund of any unutilized cash ledger balance upon closure.",
      ],
      eligibility: [
        "Foreign individuals or entities making occasional taxable supplies in India with no fixed Indian establishment",
        "No minimum turnover exemption—mandatory from the first rupee of taxable supply",
        "Must appoint an Indian resident holding a valid PAN as Authorized Signatory",
        "Application must be submitted at least 5 days before commencing business in India",
        "Not eligible to opt for the GST Composition Scheme",
      ],
      steps: [
        {
          title: "Authorized Signatory & Document Setup",
          detail:
            "We verify the foreign entity's TIN/passport and incorporation docs, and prepare the authorization letter for the Indian resident signatory.",
        },
        {
          title: "TRN Generation & Form GST REG-09 Filing",
          detail:
            "We initiate New Registration as a Non-Resident Taxable Person on the GST portal, validate Indian OTPs, and complete Form REG-09.",
        },
        {
          title: "Advance Tax Estimation & Deposit",
          detail:
            "We calculate the estimated GST liability for your Indian activity period, generate the challan, and assist with payment into the Electronic Cash Ledger.",
        },
        {
          title: "Officer Verification & REG-06 Issuance",
          detail:
            "Once the advance deposit reflects and the proper officer verifies the application, your temporary GSTIN is issued in Form GST REG-06.",
        },
        {
          title: "GSTR-5 Filing & Extension / Closure",
          detail:
            "We file monthly GSTR-5 returns, handle Form REG-11 extensions if needed, and assist with refund of unused advance tax on closure.",
        },
      ],
      advantages: [
        "100% compliant entry into Indian exhibitions, events, and short-term commercial contracts",
        "Seamless handling of Indian PAN/OTP requirements through authorized signatory structuring",
        "Accurate advance tax estimation to prevent excess cash lock-up",
        "End-to-end support for monthly GSTR-5 returns and post-event balance refunds",
      ],
      compliance: [
        {
          title: "NRTP Validity & Return Obligations",
          points: [
            "Initial validity: Maximum 90 days (or period specified in application, whichever is shorter).",
            "Extension: File Form GST REG-11 before expiry for up to an additional 90 days.",
            "Monthly Return: File Form GSTR-5 detailing all supplies and tax liability.",
            "ITC Restriction: NRTPs cannot claim ITC on domestic purchases except IGST paid on goods imported by them.",
          ],
        },
      ],
      timeline: [
        "Document verification & signatory setup: 1–2 working days",
        "Form REG-09 submission & advance tax challan payment: 1–2 working days",
        "GSTIN issuance (apply at least 5 days prior to business): 3–7 working days",
      ],
      faqs: [
        {
          q: "Is there any turnover exemption for foreign businesses under GST?",
          a: "No. Non-Resident Taxable Persons have zero threshold exemption and must obtain GST registration at least 5 days before making any taxable supply in India.",
        },
        {
          q: "Does a foreign applicant need an Indian PAN to register?",
          a: "A foreign entity can apply using its home-country Tax Identification Number (TIN) or Passport, but it must appoint an Indian resident with a valid PAN as its Authorized Signatory.",
        },
        {
          q: "Why is an advance tax deposit required for NRTP registration?",
          a: "Under GST rules, an NRTP must deposit an amount equivalent to its estimated tax liability for the registration period in advance into the Electronic Cash Ledger before the GSTIN is granted.",
        },
        {
          q: "What happens to unused advance tax after my India event or contract ends?",
          a: "Once all GSTR-5 returns are filed and the registration is concluded, any unutilized balance in the Electronic Cash Ledger can be claimed as a refund.",
        },
      ],
    },
    {
      slug: "gst-amendment",
      category: "GST",
      icon: "FileCheck",
      title: "GST Amendment",
      short:
        "Update core and non-core GST registration details (business name, address, partners, bank, HSN/SAC) via Form GST REG-14.",
      pricing: {
        startingFrom: "₹999",
        billing: "Per amendment filing",
        govtFeeNote: "Zero government fee for Form GST REG-14",
        turnaround: "1–2 working days (non-core same day)",
      },
      description:
        "Whenever your business changes its trade/legal name, principal or additional place of business, directors/partners, bank accounts, contact details, or HSN/SAC codes, you must update your GST profile within 15 days using Form GST REG-14. VK Tax Consultant handles both auto-approved non-core updates and officer-verified core amendments.",
      features: [
        "Core field amendments (Legal Name, Principal Address within state, Partners/Directors)",
        "Non-core field updates (Additional places, Bank accounts, Email/Mobile, HSN/SAC codes)",
        "Filing of Form GST REG-14 within the statutory 15-day window",
        "Supporting document formatting and REG-03 query handling for core changes",
        "Guidance on fresh registration when PAN or State changes",
      ],
      whoFor: [
        "Businesses shifting their office, shop, or warehouse within the same state",
        "Companies and firms adding or removing directors, partners, or authorized signatories",
        "Taxpayers updating bank account details, mobile number, email, or business trade name",
        "Businesses expanding product/service lines and adding new HSN/SAC codes",
      ],
      documents: [
        "Active GSTIN and GST portal login credentials",
        "Address proof for new principal or additional place of business (electricity bill, rent agreement, NOC)",
        "Board Resolution / Partnership Deed amendment (for addition/deletion of directors/partners)",
        "PAN, Aadhaar, and photograph of newly added promoter or authorized signatory",
        "Cancelled cheque or bank statement (for bank account updates)",
        "Certificate of Incorporation / Name Change Certificate (for legal name updates)",
      ],
      overview: [
        "Keeping your GST registration records current is a statutory requirement under Section 28 of the CGST Act, 2017. Any change in registration particulars must be intimated on the GST portal via Form GST REG-14 within 15 days of the event.",
        "The GST portal divides amendments into two categories: Core Fields and Non-Core Fields. Core fields—such as changes to the legal name of the business, principal place of business (within the same state), or addition/deletion of stakeholders (partners, directors, promoters)—require supporting documents and formal approval from the jurisdictional tax officer (reflected on Form GST REG-06). Non-core fields—such as additional places of business, bank accounts, email/mobile numbers, authorized signatories, and HSN/SAC codes—are auto-approved immediately upon OTP/DSC validation.",
        "Note that changes involving a new PAN, change in business constitution (e.g., proprietorship to private limited), or inter-state relocation cannot be done via REG-14 and require a fresh GST registration. VK Tax Consultant advises you on the right path and executes your amendment seamlessly.",
      ],
      eligibility: [
        "Any active GST-registered taxpayer needing to update business or promoter details",
        "Core amendments: Legal name change, intra-state principal address change, or partner/director changes",
        "Non-core amendments: Additional places of business, bank details, contact info, or HSN/SAC updates",
        "Application must be filed within 15 days of the change event",
      ],
      steps: [
        {
          title: "Change Classification & Advisory",
          detail:
            "We verify whether your update is Core, Non-Core, or requires a fresh GSTIN (e.g., PAN or state change) and share the exact document list.",
        },
        {
          title: "Document Verification",
          detail:
            "We check rent agreements, NOCs, board resolutions, or bank proofs to ensure they meet GST officer standards.",
        },
        {
          title: "Form GST REG-14 Preparation",
          detail:
            "We fill out the Core or Non-Core amendment form on the GST portal, upload proofs, and map effective dates.",
        },
        {
          title: "DSC / EVC Verification & Tracking",
          detail:
            "Non-core changes update instantly; for core changes, we track the ARN and respond to any REG-03 notice until the updated REG-06 is issued.",
        },
      ],
      advantages: [
        "Keeps your GSTIN records 100% aligned with ROC, bank, and physical premises",
        "Prevents GST suspension or cancellation during physical verification drives",
        "Instant processing for non-core updates and expert handling for officer-reviewed core changes",
        "Avoids rejections caused by incomplete rent agreements or NOCs",
      ],
      compliance: [
        {
          title: "Amendment Rules & Non-Editable Fields",
          points: [
            "Statutory timeline: File Form GST REG-14 within 15 days of the change.",
            "Draft expiry: Unsaved/unsubmitted amendment drafts on the GST portal expire after 15 days.",
            "Cannot be amended via REG-14: Change in PAN, change in constitution altering PAN, or shifting principal place of business to another state (requires fresh registration).",
          ],
        },
      ],
      timeline: [
        "Non-core field updates: Same day (auto-approved upon submission)",
        "Core field amendment filing: 1–2 working days",
        "Core field officer approval & updated REG-06: 7–15 working days",
      ],
      faqs: [
        {
          q: "What is the difference between Core and Non-Core GST amendments?",
          a: "Core amendments (legal name, principal address, addition/deletion of partners/directors) require tax officer approval. Non-core amendments (additional addresses, bank accounts, email/phone, HSN/SAC) are auto-approved immediately.",
        },
        {
          q: "Can I change my state or PAN through GST Amendment?",
          a: "No. Because GSTIN is based on your state code and PAN, shifting to another state or changing your PAN (e.g., proprietorship to company) requires obtaining a new GST registration and cancelling the old one.",
        },
        {
          q: "What is the time limit for filing Form GST REG-14?",
          a: "Taxpayers are required to file Form GST REG-14 within 15 days from the date of occurrence of the change.",
        },
        {
          q: "How do I update my mobile number or email on the GST portal?",
          a: "Updating the primary authorized signatory's email or mobile number is a non-core amendment in Form REG-14, verified via OTPs sent to the new contact details.",
        },
      ],
    },
    {
      slug: "gst-revocation",
      category: "GST",
      icon: "FileCheck",
      title: "GST Revocation",
      short:
        "Restore your suo motu cancelled GSTIN by filing Form GST REG-21 within 90 days after clearing pending returns and dues.",
      pricing: {
        startingFrom: "₹2,499",
        billing: "One-time professional fee",
        govtFeeNote: "Pending returns, tax, interest & late fees payable separately at actuals",
        turnaround: "15–30 working days",
      },
      description:
        "If a GST officer has cancelled your registration suo motu (typically for non-filing of returns), you can apply for restoration using Form GST REG-21 within 90 days of the cancellation order (Form REG-19). VK Tax Consultant clears your pending GSTR-1/GSTR-3B returns, computes late fees and interest, completes Aadhaar authentication, and files your revocation application.",
      features: [
        "Review of Cancellation Order (Form GST REG-19) and eligibility window check",
        "Filing of all pending GSTR-1 and GSTR-3B returns prior to revocation",
        "Computation and payment of pending tax, interest, and late fees",
        "Drafting of revocation justification and filing Form GST REG-21",
        "Reply to Show Cause Notice (Form REG-23) in Form REG-24 until REG-22 restoration",
      ],
      whoFor: [
        "Businesses whose GSTIN was cancelled suo motu by the proper officer due to non-filing of returns",
        "Taxpayers who received Form GST REG-19 within the last 90 days (or seeking condonation up to 270 days)",
        "Traders and service providers whose buyers' ITC or e-way bills are blocked due to cancellation",
        "Businesses needing expert representation against Form REG-23 rejection notices",
      ],
      documents: [
        "GST Cancellation Order copy (Form GST REG-19) and GST portal credentials",
        "Sales and purchase data for all pending return periods up to cancellation",
        "Tax payment challans (PMT-06 / DRC-03) clearing all tax, interest, and late fees",
        "Written explanation / reason for non-compliance and request for revocation",
        "Aadhaar authentication access of the primary authorized signatory",
        "Supporting business continuity proofs (bank statements, utility bills, or invoices)",
      ],
      overview: [
        "A GST officer may cancel a taxpayer's registration suo motu (on their own motion) via Form GST REG-19 for reasons such as continuous non-filing of returns (6 months for regular monthly filers or 2 quarters for QRMP), non-commencement of business within 6 months of voluntary registration, or violation of GST rules. Once cancelled, the taxpayer cannot issue tax invoices, generate e-way bills, or pass on Input Tax Credit.",
        "To restore a suo motu cancelled GSTIN, the taxpayer must file Form GST REG-21 within 90 days from the date of service of the cancellation order (extendable by up to an additional 180 days by the Additional/Joint Commissioner on sufficient cause). Before the portal permits REG-21 submission, all pending returns up to the effective date of cancellation must be filed and all outstanding taxes, interest, and late fees must be paid.",
        "VK Tax Consultant manages the entire restoration sequence—filing backlog returns, calculating exact dues, completing e-KYC/Aadhaar verification, submitting Form GST REG-21, and replying to any Form REG-23 notice via Form REG-24 until your GSTIN is reactivated in Form GST REG-22.",
      ],
      eligibility: [
        "Applies ONLY when GST registration was cancelled suo motu by the tax officer (not for voluntary cancellations)",
        "Application in Form GST REG-21 must be filed within 90 days of the REG-19 cancellation order (extendable up to 180 more days on sufficient cause)",
        "All pending returns (GSTR-1, GSTR-3B) must be filed and dues paid before submitting REG-21",
        "Mandatory Aadhaar authentication / e-KYC of the authorized signatory must be completed",
      ],
      steps: [
        {
          title: "Cancellation Order & Backlog Assessment",
          detail:
            "We review Form GST REG-19 to confirm the cancellation date, reason, and 90-day revocation window, and list all pending returns.",
        },
        {
          title: "Clearance of Pending Returns & Dues",
          detail:
            "We prepare and file all overdue GSTR-1 and GSTR-3B returns and generate challans for pending tax, interest, and late fees.",
        },
        {
          title: "Aadhaar Authentication & Form REG-21 Filing",
          detail:
            "We complete mandatory e-KYC, draft a clear justification letter, attach payment proofs, and submit Form GST REG-21 via DSC/EVC.",
        },
        {
          title: "REG-23 Query Reply & Restoration (REG-22)",
          detail:
            "If the officer issues a notice in Form REG-23, we file a reply in Form REG-24 within 7 working days. Upon satisfaction, Form REG-22 restores your GSTIN.",
        },
      ],
      advantages: [
        "Reactivates your existing 15-digit GSTIN without losing historical vendor/client registrations",
        "Restores e-way bill generation and uninterrupted B2B invoicing",
        "Resolves supplier/buyer ITC blocks caused by cancelled GSTIN status",
        "Prevents the need for fresh GST registration and GSTR-10 final return closure",
      ],
      compliance: [
        {
          title: "Revocation Deadlines & Post-Restoration Rules",
          points: [
            "Standard window: 90 days from service of Form GST REG-19.",
            "Condonation window: Up to 180 additional days (total 270 days) with Additional/Joint Commissioner approval.",
            "REG-23 / REG-24 timeline: Reply to any rejection Show Cause Notice within 7 working days.",
            "Post-revocation: File any returns due for the period between cancellation and restoration within 30 days of REG-22.",
          ],
        },
      ],
      timeline: [
        "Pending returns filing & challan payment: 2–5 working days (depending on backlog)",
        "Form GST REG-21 submission: Within 1 working day after return clearance",
        "Officer review & Form REG-22 restoration order: Typically 15–30 working days",
      ],
      faqs: [
        {
          q: "Can I apply for GST revocation if I voluntarily cancelled my registration?",
          a: "No. Form GST REG-21 can only be filed if your GST registration was cancelled suo motu by a tax officer. Voluntary cancellations cannot be revoked.",
        },
        {
          q: "What is the time limit to file Form GST REG-21?",
          a: "The standard time limit is 90 days from the date of service of the cancellation order (Form REG-19). Upon showing sufficient cause, the Additional/Joint Commissioner can extend this by up to 180 more days.",
        },
        {
          q: "Why does the portal block me from submitting REG-21?",
          a: "If your GSTIN was cancelled for non-filing of returns, the GST portal restricts REG-21 submission until all pending GSTR-1 and GSTR-3B returns are filed and all tax, interest, and late fees are paid.",
        },
        {
          q: "What if the officer issues Form GST REG-23 after I apply for revocation?",
          a: "Form REG-23 is a Show Cause Notice seeking clarification before rejecting revocation. You must file a reply in Form GST REG-24 within 7 working days.",
        },
      ],
    },
    {
      slug: "gstr-10",
      category: "GST",
      icon: "FileCheck",
      title: "GSTR-10",
      short:
        "File your mandatory Final Return (GSTR-10) within 3 months of GST cancellation or surrender to avoid ₹200/day late fees.",
      pricing: {
        startingFrom: "₹1,499",
        billing: "One-time professional fee",
        govtFeeNote: "ITC reversal on closing stock (if any) payable via GST challan",
        turnaround: "1–3 working days",
      },
      description:
        "GSTR-10 is the one-time Final Return required from every regular taxpayer whose GST registration has been cancelled or surrendered. It must be filed within 3 months of the cancellation order or effective cancellation date, whichever is later. VK Tax Consultant reconciles your closing stock, computes required ITC reversals, and files GSTR-10 cleanly so your closure is penalty-free.",
      features: [
        "Closing stock valuation (inputs, semi-finished, finished, and capital goods)",
        "Calculation of Input Tax Credit (ITC) reversal on stock held at cancellation",
        "Verification that all GSTR-1 and GSTR-3B returns up to cancellation are filed",
        "Preparation and filing of Form GSTR-10 on the GST portal",
        "CA/Cost Accountant certificate coordination (where closing stock invoices are unavailable)",
      ],
      whoFor: [
        "Businesses that voluntarily surrendered their GST registration",
        "Entities whose GSTIN was cancelled due to business closure, merger, or amalgamation",
        "Taxpayers whose registration was cancelled by the department and who are not seeking revocation",
        "Proprietors, firms, and companies migrating to a new entity structure requiring old GSTIN closure",
      ],
      documents: [
        "GST Cancellation Order (Form GST REG-19) showing effective date and order date",
        "GST portal login credentials",
        "Details of closing stock of inputs, semi-finished, finished goods, and capital goods on cancellation date",
        "Purchase invoices corresponding to closing stock (for ITC reversal calculation)",
        "Copies of all GSTR-1 and GSTR-3B returns filed up to the date of cancellation",
        "CA certificate (only if purchase invoices for closing stock are not available)",
      ],
      overview: [
        "Under Section 45 of the CGST Act, 2017, every registered regular taxpayer whose GST registration is cancelled or surrendered must file a Final Return in Form GSTR-10. Unlike regular monthly returns, GSTR-10 is filed only once upon closure of registration to declare closing stock held on the date of cancellation and pay back any Input Tax Credit (ITC) attributable to that stock.",
        "GSTR-10 must be filed within three months from the date of the cancellation order or the effective date of cancellation, whichever is later. Missing this deadline triggers a steep late fee of ₹200 per day (₹100 CGST + ₹100 SGST), subject to statutory caps, and invites a formal notice (Form GSTR-3A) from the GST department. Note that Input Service Distributors (ISD), Non-Resident Taxable Persons, Composition taxpayers, and TDS/TCS deductors are exempt from filing GSTR-10.",
        "VK Tax Consultant ensures your closing stock and capital goods ITC reversals are calculated accurately, all prior returns are cleared, and your GSTR-10 is filed within the 3-month window so your PAN remains free of pending GST liabilities.",
      ],
      eligibility: [
        "Mandatory for all regular GST taxpayers whose registration is cancelled (voluntarily or suo motu)",
        "Applicable to businesses shutting down, merging, amalgamating, or transferring ownership",
        "All pending regular returns (GSTR-1 and GSTR-3B) up to the cancellation date must be filed first",
        "Exempt categories: Composition dealers (Section 10), Input Service Distributors (ISD), Non-Resident Taxable Persons, and TDS/TCS deductors",
      ],
      steps: [
        {
          title: "Cancellation Order & Return Check",
          detail:
            "We verify your Form REG-19 cancellation order, calculate the exact 3-month due date, and confirm all prior GSTR-1/3B returns are filed.",
        },
        {
          title: "Closing Stock & ITC Reversal Computation",
          detail:
            "We assess inputs, finished goods, and capital goods held on the cancellation date and compute the statutory ITC reversal or tax payable.",
        },
        {
          title: "Challan Payment (If Liability Arises)",
          detail:
            "If tax/ITC reversal is payable after adjusting Electronic Credit/Cash Ledgers, we generate the payment challan for settlement.",
        },
        {
          title: "GSTR-10 Filing & Acknowledgement",
          detail:
            "We complete Form GSTR-10 on the GST portal, verify via DSC/EVC, and deliver the final ARN acknowledgement for your permanent records.",
        },
      ],
      advantages: [
        "Prevents ₹200/day late fees (₹100 CGST + ₹100 SGST) and GSTR-3A departmental notices",
        "Ensures accurate ITC reversal on closing stock without overpayment",
        "Completes legal closure of your GSTIN so future registrations on the same PAN face no blocks",
        "Zero-hassle filing even for nil-stock closures",
      ],
      compliance: [
        {
          title: "GSTR-10 Due Date & Late Fee Rules",
          points: [
            "Due Date: Within 3 months from the date of cancellation order OR effective date of cancellation, whichever is later.",
            "Late Fee: ₹200 per day (₹100 CGST + ₹100 SGST) for delayed filing, subject to statutory maximum cap.",
            "Prerequisite: All pending GSTR-1 and GSTR-3B returns up to cancellation must be filed first.",
          ],
        },
      ],
      timeline: [
        "Order review & prior return verification: 1 working day",
        "Closing stock & ITC reversal calculation: 1–2 working days",
        "GSTR-10 portal filing & acknowledgement: Within 1 working day after approval",
      ],
      faqs: [
        {
          q: "What is the due date for filing GSTR-10?",
          a: "GSTR-10 must be filed within 3 months from the date of the cancellation order or the effective date of cancellation, whichever is later.",
        },
        {
          q: "Do I have to file GSTR-10 even if I had zero closing stock?",
          a: "Yes. Even if you hold nil stock on the date of cancellation, filing a Nil GSTR-10 is mandatory for all regular cancelled GST registrations.",
        },
        {
          q: "What is the penalty for not filing GSTR-10 on time?",
          a: "Late filing attracts a late fee of ₹200 per day (₹100 under CGST + ₹100 under SGST) up to the prescribed cap, along with a notice in Form GSTR-3A.",
        },
        {
          q: "Who is exempt from filing GSTR-10?",
          a: "Composition scheme taxpayers, Input Service Distributors (ISD), Non-Resident Taxable Persons (NRTP), and TDS/TCS deductors/collectors are not required to file GSTR-10.",
        },
      ],
    },
  ],
};
