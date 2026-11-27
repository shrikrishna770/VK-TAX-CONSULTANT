/**
 * Compliance category catalog for `/services/[slug]` pages and navigation.
 */

export const COMPLIANCE_CATEGORY = {
  id: "compliance",
  title: "Compliance",
  icon: "ShieldCheck",
  items: [
    {
      slug: "fssai-renewal",
      category: "Compliance",
      icon: "ShieldCheck",
      title: "FSSAI Renewal",
      short:
        "Renew your Basic FSSAI Registration or State/Central FSSAI License on the FoSCoS portal before expiry to avoid late penalties.",
      pricing: {
        startingFrom: "₹1,999",
        billing: "One-time",
        govtFeeNote: "Govt FoSCoS renewal fee (₹100–₹7,500/year) extra at actuals",
        turnaround: "7–30 working days",
      },
      description:
        "Every Food Business Operator (FBO) in India must renew their FSSAI Registration or License before its validity period (1 to 5 years) expires. Timely FSSAI Renewal through the FoSCoS portal ensures uninterrupted food business operations and avoids daily late fees of ₹100 or license cancellation.",
      features: [
        "Eligibility & license tier check (Basic, State, or Central FSSAI)",
        "Form A & Form B renewal application preparation on FoSCoS",
        "FSMS plan and modification/declaration review",
        "Timely filing 30+ days prior to expiry to avoid ₹100/day penalty",
        "Query resolution and renewed FSSAI certificate delivery",
      ],
      whoFor: [
        "Restaurants, cafes, cloud kitchens and catering businesses",
        "Food manufacturers, processors, repackers and relabellers",
        "Grocery stores, wholesalers, distributors and transporters",
        "Food importers, exporters and e-commerce food sellers",
      ],
      documents: [
        "Copy of existing FSSAI Registration or License certificate",
        "PAN and Aadhaar card of the proprietor, partners or directors",
        "Updated Food Safety Management System (FSMS) plan or declaration",
        "Proof of business premises (electricity bill, rent agreement & NOC)",
        "Form A (for Basic Registration) or Form B (for State/Central License)",
        "List of food categories, products and installed capacity details",
        "Supporting documents on letterhead for any business modifications",
      ],
      overview: [
        "Under the Food Safety and Standards Act, 2006, an FSSAI Registration or License is issued for a validity period ranging from 1 to 5 years. Once the validity nears completion, the Food Business Operator (FBO) must apply for FSSAI Renewal on the Food Safety Compliance System (FoSCoS) portal to continue operating legally.",
        "FSSAI regulations allow renewal applications to be submitted starting 120 to 180 days prior to the expiry date, and mandate filing at least 30 days before expiry. For State and Central FSSAI Licenses, applying within the last 30 days attracts a statutory late fee of ₹100 per day of delay.",
        "If an FSSAI License or Registration expires without a renewal application, the license ceases to be valid, requiring the business to halt food operations and apply for a fresh registration. VK Tax Consultant manages the entire FoSCoS renewal workflow, document verification and departmental follow-up so your food business stays compliant without interruption.",
      ],
      eligibility: [
        "Food Business Operators holding an active Basic FSSAI Registration (turnover up to ₹12 lakh)",
        "FBOs holding an active State FSSAI License (turnover ₹12 lakh to ₹20 crore)",
        "FBOs holding an active Central FSSAI License (turnover above ₹20 crore, importers, or multi-state operators)",
        "Renewal application should be initiated 30 to 180 days before the license expiry date",
        "All business premises, food category and ownership details must be up to date",
      ],
      steps: [
        {
          title: "Step 1: License & Expiry Review",
          detail:
            "VK Tax Consultant reviews your existing FSSAI number, validity period, turnover slab and any changes in business activity or premises.",
        },
        {
          title: "Step 2: Document & FSMS Verification",
          detail:
            "Collect KYC, premises proof, product list and updated FSMS declaration required for Form A or Form B renewal.",
        },
        {
          title: "Step 3: FoSCoS Renewal Filing",
          detail:
            "Submit the renewal application on the FoSCoS portal along with the chosen validity period (1–5 years) and applicable government fee.",
        },
        {
          title: "Step 4: Inspection & Query Support",
          detail:
            "Respond to any clarification or inspection queries raised by the Food Safety Officer during verification.",
        },
        {
          title: "Step 5: Renewed Certificate Issuance",
          detail:
            "Receive the renewed FSSAI certificate with the same 14-digit license number and extended validity.",
        },
      ],
      advantages: [
        "Prevents ₹100/day late fee penalties on State and Central licenses",
        "Retains your existing 14-digit FSSAI registration/license number",
        "Avoids business disruption or forced closure due to an expired license",
        "Maintains customer trust, food aggregator listings and vendor eligibility",
        "Hassle-free end-to-end handling on the FoSCoS portal by VK Tax Consultant",
      ],
      compliance: [
        {
          title: "Renewal Windows & Penalties",
          points: [
            "Renewal window opens 120–180 days before the expiry date on FoSCoS.",
            "Mandatory to apply at least 30 days before expiry; delayed State/Central license renewals attract ₹100 per day late fee.",
            "Post-expiry, the license cannot be renewed and a fresh FSSAI application is required.",
          ],
        },
        {
          title: "Ongoing Food Safety Obligations",
          points: [
            "Display the valid FSSAI License/Registration prominently at the business premises.",
            "Print the 14-digit FSSAI number on food packaging, bills and online listings.",
          ],
        },
      ],
      timeline: [
        "7–15 working days for Basic FSSAI Registration renewal",
        "15–30 working days for State FSSAI License renewal",
        "30–45 working days for Central FSSAI License renewal (subject to FSO inspection)",
      ],
      faqs: [
        {
          q: "When should I apply for FSSAI Renewal?",
          a: "You should apply at least 30 days before your license expiry date. The FoSCoS portal allows renewal applications 120 to 180 days in advance.",
        },
        {
          q: "What is the late fee for delayed FSSAI License renewal?",
          a: "For State and Central FSSAI Licenses, filing within the 30-day window before expiry attracts a late penalty of ₹100 per day in addition to the standard renewal fee.",
        },
        {
          q: "Can I renew my FSSAI License after it expires?",
          a: "Once the expiry date passes, the license expires permanently and cannot be renewed. You will have to apply for a brand-new FSSAI License or Registration.",
        },
        {
          q: "Will my 14-digit FSSAI number change after renewal?",
          a: "No, when renewed on time, you retain the exact same 14-digit FSSAI Registration or License number with extended validity.",
        },
      ],
    },
    {
      slug: "fssai-return-filing",
      category: "Compliance",
      icon: "ShieldCheck",
      title: "FSSAI Return Filing",
      short:
        "Mandatory annual Form D1 filing on the FoSCoS portal for FSSAI-licensed food manufacturers, repackers and importers before 31st May.",
      pricing: {
        startingFrom: "₹1,499",
        billing: "Per year",
        govtFeeNote: "No govt filing fee; late fee (₹100/day) if delayed at actuals",
        turnaround: "1–2 working days",
      },
      description:
        "Food Business Operators (FBOs) holding a State or Central FSSAI License for manufacturing, processing, repacking, relabelling or importing food products are required to file an Annual Return in Form D1 by 31st May each year. VK Tax Consultant prepares and files accurate Form D1 returns to prevent ₹100/day late penalties.",
      features: [
        "Applicability check for Form D1 annual return filing",
        "Product-wise quantity, unit (MT/KL) and value compilation",
        "Raw material, import/export and distribution data reconciliation",
        "Online Form D1 preparation and submission on FoSCoS portal",
        "Acknowledgement receipt and compliance record archiving",
      ],
      whoFor: [
        "Food manufacturers, processors and bottling units",
        "Food repackers and relabellers holding State or Central FSSAI License",
        "Importers and exporters of packaged or raw food products",
        "Dairy, beverage and edible oil processing businesses",
      ],
      documents: [
        "Active State or Central FSSAI License copy and FoSCoS login credentials",
        "Product-wise list of food items manufactured, handled or imported",
        "Quantity of food products in Metric Tonnes (MT) or Kilolitres (KL)",
        "Sale value and purchase/import value details for the financial year (April–March)",
        "Raw material consumption and packaging details",
        "Bill of Entry / Customs details (for food importers)",
        "Previous year's Form D1 return acknowledgement (if filed earlier)",
      ],
      overview: [
        "Under the Food Safety and Standards (Licensing and Registration of Food Businesses) Regulations, eligible Food Business Operators must submit an annual return in Form D1 reporting all food manufacturing, handling, import and export activities conducted during the preceding financial year (1st April to 31st March).",
        "Form D1 must be filed online through the FoSCoS portal on or before 31st May every year. Previously, milk and milk product units filed half-yearly Form D2 returns, which have since been consolidated into the annual Form D1 framework for streamlined compliance.",
        "Basic FSSAI Registration holders, petty food businesses, restaurants, retail shops and canteens are generally exempt from filing Form D1. However, for licensed manufacturers, repackers, relabellers and importers, missing the 31st May deadline attracts a strict penalty of ₹100 per day of delay.",
      ],
      eligibility: [
        "FBOs holding a valid State or Central FSSAI License",
        "Food manufacturers, processors, repackers and relabellers",
        "Food importers bringing food items into India",
        "Every separate FSSAI License requires an independent Form D1 filing",
        "Basic FSSAI Registration holders and standalone retailers/restaurants are exempt",
      ],
      steps: [
        {
          title: "Step 1: License & Product Mapping",
          detail:
            "Verify your State/Central FSSAI License category and list all approved food products covered under the license.",
        },
        {
          title: "Step 2: Annual Data Compilation",
          detail:
            "Collect April–March production, import, handling and sales quantities (in MT/KL) along with monetary values.",
        },
        {
          title: "Step 3: Form D1 Preparation",
          detail:
            "VK Tax Consultant prepares the Form D1 return schedule and reconciles figures with your sales/purchase books.",
        },
        {
          title: "Step 4: FoSCoS Portal Submission",
          detail:
            "File Form D1 electronically on the FoSCoS portal before the 31st May statutory due date.",
        },
        {
          title: "Step 5: Acknowledgement & Record Keeping",
          detail:
            "Download and share the filed Form D1 acknowledgement receipt for your annual compliance records.",
        },
      ],
      advantages: [
        "Avoids ₹100 per day statutory late fee for delayed Form D1 filing",
        "Ensures smooth FSSAI License renewal without compliance flags",
        "Accurate reconciliation between financial accounts and food quantity reports",
        "Prevents notices or suspension risks during Food Safety Officer audits",
      ],
      compliance: [
        {
          title: "Annual Return Due Date & Penalty",
          points: [
            "Form D1 is due on or before 31st May every year for the previous financial year (1st April – 31st March).",
            "Late filing attracts a penalty of ₹100 per day of delay from 1st June onwards.",
            "Separate Form D1 must be filed for each licensed unit/premises.",
          ],
        },
      ],
      timeline: [
        "1–2 working days for data compilation and Form D1 preparation",
        "Same-day online submission once product quantities and values are confirmed",
        "Instant FoSCoS acknowledgement upon filing",
      ],
      faqs: [
        {
          q: "Who is required to file FSSAI Annual Return (Form D1)?",
          a: "All food manufacturers, processors, repackers, relabellers and importers holding a State or Central FSSAI License must file Form D1 annually.",
        },
        {
          q: "What is the due date for filing FSSAI Form D1?",
          a: "The due date is 31st May every year, covering food business activity for the preceding financial year (1st April to 31st March).",
        },
        {
          q: "Do restaurants and small retailers need to file FSSAI returns?",
          a: "No, petty food businesses with Basic FSSAI Registration, restaurants, fast-food outlets, retailers and canteens are generally exempt from Form D1.",
        },
        {
          q: "What is the penalty for late filing of FSSAI Return?",
          a: "Delayed filing of Form D1 attracts a late fee of ₹100 per day of delay.",
        },
      ],
    },
    {
      slug: "business-plan",
      category: "Compliance",
      icon: "BarChart3",
      title: "Business Plan",
      short:
        "Investor-ready and bank-compliant Business Plans, CMA data, financial projections and pitch decks tailored for MSMEs and startups.",
      pricing: {
        startingFrom: "₹4,999",
        billing: "One-time",
        govtFeeNote: "No govt fee; CA certification (if required by bank) charged separately",
        turnaround: "3–7 working days",
      },
      description:
        "Whether you are applying for a bank term loan, Mudra/CGTMSE MSME credit, or pitching to angel and venture capital investors, a structured Business Plan with realistic financial projections is essential. VK Tax Consultant prepares bank-ready project reports, CMA data and investor pitch decks.",
      features: [
        "Comprehensive executive summary, market & competitor analysis",
        "3 to 5-year projected P&L, Balance Sheet and Cash Flow statements",
        "CMA (Credit Monitoring Arrangement) data & DSCR/ratio analysis for banks",
        "Investor pitch deck (10–18 slides) with unit economics & funding ask",
        "Customized operational roadmap, CapEx & working capital breakdown",
      ],
      whoFor: [
        "MSMEs and proprietors applying for bank term loans or working capital",
        "Startups raising seed, angel or venture capital funding",
        "Founders applying under PMEGP, Mudra, Stand-Up India or CGTMSE schemes",
        "Existing businesses planning expansion, new product lines or franchising",
      ],
      documents: [
        "Brief profile of promoters, directors or partners (education & experience)",
        "Business entity details (Incorporation certificate, Partnership Deed or Udyam)",
        "Historical financial statements & ITRs for last 2–3 years (for existing businesses)",
        "Details of proposed project, machinery/CapEx quotations and cost estimates",
        "Product/service pricing, target market and revenue model inputs",
        "Existing loan sanctions and bank statements (for last 6–12 months)",
      ],
      overview: [
        "A Business Plan is a formal strategic and financial blueprint that demonstrates the commercial viability, operational readiness and repayment capacity of a venture. Banks, NBFCs and government subsidy portals mandate a detailed Project Report and financial projections before sanctioning credit facilities.",
        "For equity fundraising, angel investors and venture capital firms evaluate a sharp Investor Pitch Deck alongside a bottom-up financial model covering unit economics, customer acquisition cost, burn rate, break-even timeline and use of funds.",
        "VK Tax Consultant combines financial, tax and compliance expertise to build customized Business Plans, CMA reports and pitch decks that align with Indian banking norms and investor due-diligence standards.",
      ],
      eligibility: [
        "New entrepreneurs launching a manufacturing, trading or service enterprise",
        "Existing Proprietorships, Partnerships, LLPs or Private Limited Companies",
        "Applicants seeking MSME loans, Mudra loans, CGTMSE or subsidy schemes",
        "Startups preparing for angel, seed or institutional investor pitches",
      ],
      steps: [
        {
          title: "Step 1: Discovery & Objective Mapping",
          detail:
            "Understand whether the plan is for a bank loan, government scheme or equity investors, and finalize scope.",
        },
        {
          title: "Step 2: Business & Financial Data Collection",
          detail:
            "Gather promoter profiles, CapEx/OpEx estimates, historical financials (if any) and market assumptions.",
        },
        {
          title: "Step 3: Financial Modelling & Projections",
          detail:
            "Build 3–5 year projected P&L, Balance Sheet, Cash Flow, break-even, IRR and DSCR calculations.",
        },
        {
          title: "Step 4: Narrative & Pitch Deck Drafting",
          detail:
            "Draft the complete project report or visual pitch deck covering market size, strategy and risk mitigation.",
        },
        {
          title: "Step 5: Review & Bank/Investor Finalization",
          detail:
            "Incorporate your feedback and deliver editable and PDF versions ready for bank or investor submission.",
        },
      ],
      advantages: [
        "Improves bank loan approval chances with realistic CMA ratios and DSCR",
        "Clearly articulates revenue model, unit economics and break-even point",
        "Identifies working capital gaps and funding requirements early",
        "Saves promoter time with professionally formatted financial statements",
        "Aligned with Indian banking, MSME and investor evaluation standards",
      ],
      compliance: [
        {
          title: "Banking & Financial Readiness",
          points: [
            "Ensure projected turnover and ratios align with past ITRs, GST returns and bank statements.",
            "Include accurate GST, depreciation (Companies Act / Income Tax Act) and tax assumptions.",
            "CA-certified project reports / CMA data can be arranged where specifically required by lenders.",
          ],
        },
      ],
      timeline: [
        "3–5 working days for standard MSME Bank Loan Project Report",
        "5–7 working days for comprehensive Business Plan & 5-year Financial Model",
        "5–8 working days for Investor Pitch Deck & financial projections",
      ],
      faqs: [
        {
          q: "What is the difference between a Business Plan for a bank loan and an Investor Pitch Deck?",
          a: "A bank loan Business Plan (Project Report / CMA) focuses on collateral, working capital, DSCR and loan repayment capacity, whereas an Investor Pitch Deck highlights market opportunity, traction, scalability and equity returns.",
        },
        {
          q: "How many years of financial projections are included?",
          a: "Typically 3 to 5 years of projected Profit & Loss, Balance Sheet and Cash Flow statements are included, depending on the bank or investor requirement.",
        },
        {
          q: "Can existing businesses get a Business Plan for expansion?",
          a: "Yes. For existing businesses, we incorporate the last 2–3 years of audited/filed financials alongside future expansion projections.",
        },
      ],
    },
    {
      slug: "hr-and-payroll",
      category: "Compliance",
      icon: "Users",
      title: "HR & Payroll",
      short:
        "End-to-end monthly payroll processing, payslips, TDS/PF/ESI/PT calculations, Form 16 generation and HR compliance management.",
      pricing: {
        startingFrom: "₹2,499",
        billing: "Per month",
        govtFeeNote: "Statutory PF, ESI, PT & TDS challan dues payable at actuals",
        turnaround: "1–2 working days/month",
      },
      description:
        "Managing monthly payroll in India involves accurate salary structuring, attendance/leave tracking, and strict adherence to statutory deductions like EPF, ESIC, Professional Tax and TDS on salaries. VK Tax Consultant provides reliable, confidential HR & Payroll outsourcing for growing businesses.",
      features: [
        "Monthly gross-to-net salary calculation & automated payslip generation",
        "Statutory deduction computation (PF, ESI, PT, LWF and Salary TDS)",
        "Employee onboarding, exit & Full and Final (F&F) settlement support",
        "Quarterly TDS Form 24Q filing & annual Form 16 (Part A & B) generation",
        "Bank salary transfer sheet & monthly payroll MIS reports",
      ],
      whoFor: [
        "Startups and SMEs without a dedicated in-house payroll team",
        "Factories, shops and service firms with 10 to 500+ employees",
        "Businesses registered under PF, ESI, Professional Tax and TAN",
        "Companies seeking error-free Form 16 and TDS compliance",
      ],
      documents: [
        "Employee master data (name, PAN, Aadhaar, UAN, ESIC IP number, bank details)",
        "Salary structure breakup (Basic, HRA, allowances, bonus, incentives)",
        "Monthly attendance, leave, overtime and new joinee/exit inputs",
        "Employer TAN, EPFO, ESIC and Professional Tax portal credentials",
        "Employee tax regime choice (Old vs New) and investment declarations (Form 12BB)",
      ],
      overview: [
        "Payroll is one of the most compliance-sensitive functions in any organization. Every month, employers must accurately compute earnings, leaves, reimbursements and statutory deductions before disbursing salaries and depositing PF, ESI, PT and TDS within strict government deadlines.",
        "Errors in salary TDS computation, delayed statutory deposits or missing Form 24Q filings can lead to interest, late fees (₹200/day under Section 234E for TDS) and employee dissatisfaction. Additionally, maintaining proper leave, attendance and F&F settlement records is essential under Indian labour laws.",
        "VK Tax Consultant acts as your outsourced payroll desk—handling monthly salary processing, statutory challans, quarterly TDS returns and annual Form 16 issuance seamlessly so your team can focus on core business growth.",
      ],
      eligibility: [
        "Any Proprietorship, Partnership, LLP, Pvt Ltd Company or NGO with salaried staff",
        "Employers with active TAN (for Salary TDS) or PF/ESI/PT registrations",
        "Businesses looking to structure CTC tax-efficiently for employees",
        "Organizations transitioning from manual spreadsheets to compliant payroll",
      ],
      steps: [
        {
          title: "Step 1: Payroll Setup & Salary Structuring",
          detail:
            "Onboard employee master records, configure CTC components and verify PF, ESI, PT and TDS applicability.",
        },
        {
          title: "Step 2: Monthly Input Collection",
          detail:
            "Receive monthly attendance, leaves, overtime, incentives, new joinees and exit details by your cut-off date.",
        },
        {
          title: "Step 3: Payroll Processing & Approval",
          detail:
            "Compute gross-to-net salaries, statutory deductions and share the payroll register for your review and approval.",
        },
        {
          title: "Step 4: Payslips & Bank Advice",
          detail:
            "Deliver bank transfer sheets for salary disbursement and individual PDF payslips for all employees.",
        },
        {
          title: "Step 5: Statutory Filings & Form 16",
          detail:
            "Prepare monthly PF/ESI/PT/TDS challans, file quarterly Form 24Q and issue annual Form 16 certificates.",
        },
      ],
      advantages: [
        "100% accurate statutory deductions and zero missed due dates",
        "Saves management hours every month on calculations and queries",
        "Tax-optimized CTC structures that improve employee take-home pay",
        "Timely Form 24Q filings and TRACES-verified Form 16 for staff",
        "Strict confidentiality and audit-ready payroll registers",
      ],
      compliance: [
        {
          title: "Monthly Payroll Deadlines",
          points: [
            "Salary TDS payment: 7th of the following month (30th April for March).",
            "PF & ESI monthly payment/ECR: 15th of the following month.",
            "Professional Tax: Monthly/half-yearly/annual as per state PT rules.",
          ],
        },
        {
          title: "Quarterly & Annual Filings",
          points: [
            "Quarterly TDS Return (Form 24Q): 31st July, 31st October, 31st January and 31st May.",
            "Annual Form 16 issuance to employees: On or before 15th June.",
          ],
        },
      ],
      timeline: [
        "2–3 working days for initial employee master onboarding and payroll setup",
        "1–2 working days monthly turnaround after receiving attendance inputs",
        "Quarterly Form 24Q & annual Form 16 delivered within statutory timelines",
      ],
      faqs: [
        {
          q: "Are PF, ESI and TDS filings included in HR & Payroll support?",
          a: "Yes, we compute all monthly PF, ESI, Professional Tax and Salary TDS deductions, generate payment challans, and manage periodic return filings.",
        },
        {
          q: "Can you handle small teams of 5–10 employees?",
          a: "Yes, our HR & Payroll packages scale flexibly for startups and small businesses with as few as 5 employees up to 500+ staff.",
        },
        {
          q: "Do you issue Form 16 to employees at year-end?",
          a: "Yes, we file all four quarterly Form 24Q returns and generate TRACES-verified Form 16 (Part A and Part B) for every employee before 15th June.",
        },
      ],
    },
    {
      slug: "pf-return-filing",
      category: "Compliance",
      icon: "Users",
      title: "PF Return Filing",
      short:
        "Monthly EPFO Electronic Challan cum Return (ECR) preparation, UAN seeding, challan generation and Form 5A compliance by the 15th.",
      pricing: {
        startingFrom: "₹999",
        billing: "Per month",
        govtFeeNote: "Monthly EPFO contribution challan payable at actuals",
        turnaround: "1–2 working days",
      },
      description:
        "Every establishment registered under the Employees' Provident Funds & Miscellaneous Provisions Act, 1952 must file a monthly Electronic Challan cum Return (ECR) and deposit PF contributions by the 15th of the following month. VK Tax Consultant ensures timely, error-free EPFO compliance.",
      features: [
        "Monthly ECR text/upload preparation and EPFO portal filing",
        "EPF, EPS and EDLI contribution split calculation (12% + 12%)",
        "New employee UAN generation, KYC seeding & exit date marking",
        "Form 5A ownership return updates on change of directors/partners",
        "NIL return filing support for months with zero active PF members",
      ],
      whoFor: [
        "Establishments employing 20 or more employees (mandatory EPF)",
        "Smaller businesses registered voluntarily under EPFO",
        "Factories, shops, IT firms, schools and contractors with UAN staff",
        "Employers needing UAN KYC, transfer or Form 5A corrections",
      ],
      documents: [
        "EPFO Establishment Code and Employer Portal login credentials",
        "Active Digital Signature Certificate (DSC) of authorized signatory",
        "Monthly salary/wage register (Basic + DA details)",
        "Employee UAN list, Aadhaar, PAN and bank details",
        "Details of new joinees and resigned/exited employees for the month",
        "Form 5A details (for ownership or signatory updates)",
      ],
      overview: [
        "Under the EPF & MP Act, 1952, establishments with 20 or more employees (or voluntarily registered entities) must deduct 12% of Basic + Dearness Allowance from eligible employees (mandatory up to ₹15,000 wage ceiling) and contribute a matching 12% employer share split across EPF, EPS (8.33%) and EDLI (0.5%) plus administrative charges.",
        "Every month, the employer must upload the Electronic Challan cum Return (ECR) on the EPFO Unified Employer Portal and remit the generated challan on or before the 15th of the following month. Even if no wages are paid in a month, a NIL ECR or compliance update is required to avoid default notices.",
        "Delayed PF filing or payment attracts statutory interest at 12% per annum under Section 7Q and penal damages ranging from 5% to 25% per annum under Section 14B. VK Tax Consultant manages your monthly ECR, UAN onboarding and Form 5A updates so you never miss the 15th deadline.",
      ],
      eligibility: [
        "Factories and establishments with 20 or more employees",
        "Establishments with fewer than 20 employees that opted for voluntary EPF",
        "Mandatory coverage for employees drawing Basic + DA up to ₹15,000/month",
        "Optional coverage for employees earning above ₹15,000 with joint consent",
      ],
      steps: [
        {
          title: "Step 1: Monthly Wage & Employee Data Review",
          detail:
            "Collect the monthly salary sheet, Basic + DA breakup, new joinees and exit dates from your HR/payroll team.",
        },
        {
          title: "Step 2: UAN & KYC Verification",
          detail:
            "Generate UANs for new joinees, verify Aadhaar/PAN seeding and update exit dates for separated staff.",
        },
        {
          title: "Step 3: ECR Preparation & Upload",
          detail:
            "Prepare the member-wise ECR file, validate EPF/EPS/EDLI calculations and upload it on the EPFO portal.",
        },
        {
          title: "Step 4: Challan Generation & Payment",
          detail:
            "Generate the TRRN/payment challan and share it for net banking payment on or before the 15th of the month.",
        },
        {
          title: "Step 5: Payment Receipt & Compliance Archive",
          detail:
            "Download the ECR acknowledgement and payment confirmation receipt for your statutory records.",
        },
      ],
      advantages: [
        "Avoids 12% interest (Section 7Q) and 5%–25% damages (Section 14B)",
        "Accurate EPF, EPS and EDLI bifurcation for every employee",
        "Smooth UAN KYC & Aadhaar linking so employees can withdraw or transfer PF easily",
        "Timely filing even for NIL months to prevent EPFO show-cause notices",
      ],
      compliance: [
        {
          title: "EPFO Statutory Deadlines",
          points: [
            "Monthly ECR upload & PF payment due date: 15th of every following month.",
            "Form 5A must be updated whenever there is a change in owners, directors, partners or managers.",
            "New joinee UANs and exit dates must be updated promptly on the Unified Portal.",
          ],
        },
      ],
      timeline: [
        "1–2 working days monthly after receiving salary and attendance data",
        "Same-day ECR upload and challan generation for urgent deadlines",
        "1–2 working days for new employee UAN generation or Form 5A updates",
      ],
      faqs: [
        {
          q: "What is the due date for PF Return (ECR) filing?",
          a: "The monthly PF ECR upload and contribution payment are both due on or before the 15th of the following month.",
        },
        {
          q: "Is PF return filing mandatory if there are no employees or zero salary in a month?",
          a: "Yes, once registered under EPFO, you must file a NIL return or submit the required update to avoid non-compliance notices.",
        },
        {
          q: "What are the penalties for late PF payment or filing?",
          a: "Late PF deposits attract 12% p.a. simple interest under Section 7Q plus penal damages of 5% to 25% p.a. under Section 14B depending on the period of delay.",
        },
        {
          q: "What is Form 5A in EPFO?",
          a: "Form 5A is the ownership return detailing the establishment's legal name, address and particulars of all owners, directors, partners or persons in charge.",
        },
      ],
    },
    {
      slug: "esi-return-filing",
      category: "Compliance",
      icon: "Users",
      title: "ESI Return Filing",
      short:
        "Monthly ESIC contribution challan filing (by the 15th) and half-yearly ESI compliance management for eligible establishments.",
      pricing: {
        startingFrom: "₹999",
        billing: "Per month",
        govtFeeNote: "Monthly ESIC contribution challan payable at actuals",
        turnaround: "1–2 working days",
      },
      description:
        "Establishments registered under the Employees' State Insurance Act, 1948 must calculate and deposit monthly ESI contributions (0.75% employee + 3.25% employer) by the 15th of every month and maintain half-yearly contribution records. VK Tax Consultant handles end-to-end ESIC filings and IP onboarding.",
      features: [
        "Monthly ESI contribution calculation (0.75% employee, 3.25% employer)",
        "ESIC portal monthly challan generation & filing before the 15th",
        "Half-yearly contribution period reconciliation (Apr–Sep & Oct–Mar)",
        "New employee IP (Insurance Number) & Pehchan card registration",
        "NIL return filing for months with zero eligible employees",
      ],
      whoFor: [
        "Non-seasonal factories and shops employing 10 or more persons",
        "Hotels, restaurants, cinemas, hospitals and educational institutions",
        "Establishments with employees earning gross wages up to ₹21,000/month",
        "Contractors and service providers registered on the ESIC portal",
      ],
      documents: [
        "ESIC 17-digit Employer Code and portal login credentials",
        "Monthly attendance and gross salary register for covered employees",
        "List of Insured Persons (IPs) with Aadhaar, mobile and family details",
        "Details of new joinees and exited employees during the month",
        "Previous ESIC challan and contribution history",
      ],
      overview: [
        "The Employees' State Insurance (ESI) scheme provides comprehensive medical, sickness, maternity and disablement benefits to workers earning gross monthly wages up to ₹21,000 (₹25,000 for persons with disabilities). Under current ESIC rates, the employer contributes 3.25% and the employee contributes 0.75% of gross wages.",
        "Registered employers must upload monthly employee-wise wage details and pay the ESI contribution challan on the ESIC portal by the 15th of the following month. Once an employee is covered at the start of a contribution period (April–September or October–March), they remain covered for the entire 6-month period even if their salary crosses ₹21,000 mid-period.",
        "ESIC also tracks half-yearly contribution periods ending 30th September (due 12th November) and 31st March (due 12th May). VK Tax Consultant manages your monthly ESIC filings, IP registrations and contribution period reconciliations accurately.",
      ],
      eligibility: [
        "Factories and notified establishments employing 10 or more persons (20 in certain states)",
        "Employees earning gross monthly wages up to ₹21,000 (₹25,000 for PwD)",
        "Employers already holding an active ESIC Employer Code",
        "Establishments required to file NIL returns during lean/inactive months",
      ],
      steps: [
        {
          title: "Step 1: Wage & IP Eligibility Check",
          detail:
            "Review monthly gross wages, attendance days and identify employees within the ₹21,000 ESI threshold.",
        },
        {
          title: "Step 2: IP Registration & Exit Updates",
          detail:
            "Register new joinees to generate ESIC Insurance Numbers (IP) and mark exit dates for resigned employees.",
        },
        {
          title: "Step 3: Monthly Contribution Upload",
          detail:
            "Upload employee-wise wage and working-day data on the ESIC Employer Portal.",
        },
        {
          title: "Step 4: Challan Generation & Payment",
          detail:
            "Generate the ESI payment challan (4% total contribution) and complete payment on or before the 15th.",
        },
        {
          title: "Step 5: Half-Yearly Reconciliation",
          detail:
            "Verify and reconcile all 6 monthly filings for the April–September and October–March contribution periods.",
        },
      ],
      advantages: [
        "Avoids 12% p.a. interest and escalating damages (5%–25%) on late ESI deposits",
        "Ensures uninterrupted medical & cash benefits for your employees",
        "Accurate handling of mid-period salary increases under ESIC rules",
        "Prompt IP generation and NIL filing support",
      ],
      compliance: [
        {
          title: "ESIC Contribution & Return Deadlines",
          points: [
            "Monthly ESI payment & filing: Due by the 15th of the following month.",
            "Contribution Period 1 (1st April – 30th September): Half-yearly compliance due by 12th November.",
            "Contribution Period 2 (1st October – 31st March): Half-yearly compliance due by 12th May.",
          ],
        },
      ],
      timeline: [
        "1–2 working days monthly after receiving attendance and gross wage sheets",
        "Same-day IP registration for new joinees",
        "Half-yearly contribution period reconciliation completed within 2–3 working days",
      ],
      faqs: [
        {
          q: "What are the current ESI contribution rates?",
          a: "The employer contributes 3.25% and the employee contributes 0.75% of gross monthly wages, making a total contribution of 4%.",
        },
        {
          q: "What is the due date for ESI monthly return and payment?",
          a: "Monthly ESI contributions and wage uploads must be completed on or before the 15th of the following month.",
        },
        {
          q: "What happens if an employee's salary crosses ₹21,000 during the year?",
          a: "Under ESIC rules, if an employee's salary exceeds ₹21,000 during an ongoing contribution period (Apr–Sep or Oct–Mar), ESI deductions continue until the end of that 6-month period.",
        },
        {
          q: "Is ESI filing mandatory if there are zero covered employees in a month?",
          a: "Yes, an employer with an active ESIC code must file a NIL monthly update on the ESIC portal to avoid non-compliance notices.",
        },
      ],
    },
    {
      slug: "professional-tax-return-filing",
      category: "Compliance",
      icon: "Users",
      title: "Professional Tax Return Filing",
      short:
        "State-wise Professional Tax (PTRC & PTEC) return filing, slab-wise employee deduction calculation and challan payment.",
      pricing: {
        startingFrom: "₹799",
        billing: "Per return",
        govtFeeNote: "State PT challan tax & any late fee payable at actuals",
        turnaround: "1–2 working days",
      },
      description:
        "Professional Tax (PT) is a state-level tax levied on salaried employees, professionals, traders and business entities in applicable Indian states. Employers holding a PTRC (Registration Certificate) must deduct PT from employee salaries and file periodic returns, while business owners/partners pay annual PTEC. VK Tax Consultant manages state-specific PT filings accurately.",
      features: [
        "State-specific PT slab verification (Maharashtra, Karnataka, Gujarat, WB, etc.)",
        "Monthly, quarterly or annual PTRC return preparation & filing",
        "Annual PTEC tax payment for proprietors, partners and directors",
        "Challan generation, interest/late fee calculation & reconciliation",
        "Salary register alignment with state Professional Tax rules",
      ],
      whoFor: [
        "Employers deducting Professional Tax from staff salaries (PTRC)",
        "Proprietors, partners, directors and professionals paying PTEC",
        "Companies with branches across multiple Indian states",
        "Businesses needing to clear pending PT returns or notices",
      ],
      documents: [
        "Professional Tax Registration Certificate (PTRC) and/or Enrollment Certificate (PTEC)",
        "State PT portal login credentials and previous return copies",
        "Monthly employee salary register showing gross salary and PT deducted",
        "PAN of the entity, proprietor, partners or directors",
        "Bank challan receipts for PT taxes already paid",
      ],
      overview: [
        "Professional Tax is governed by individual state governments under Article 276 of the Constitution of India, with a maximum cap of ₹2,500 per year per person. States such as Maharashtra, Karnataka, West Bengal, Gujarat, Tamil Nadu, Telangana and Madhya Pradesh levy PT, whereas states like Delhi, Haryana and Uttar Pradesh currently do not.",
        "There are two components to PT compliance: PTEC (Professional Tax Enrollment Certificate), paid annually by the business entity, proprietor, partners or directors; and PTRC (Professional Tax Registration Certificate), under which an employer deducts PT from employees' salaries based on state-defined slabs and files periodic returns.",
        "Due dates and filing frequencies vary by state and tax liability—ranging from monthly (e.g., by the 10th, 15th or end of the following month) to quarterly or annual returns. VK Tax Consultant tracks your state's exact PT calendar, computes slab-wise deductions and files returns on time.",
      ],
      eligibility: [
        "Employers with staff working in states where Professional Tax is applicable",
        "Businesses holding active PTRC and/or PTEC numbers",
        "Self-employed professionals, directors, partners and proprietors in PT states",
        "Multi-state employers managing branch-level PT registrations",
      ],
      steps: [
        {
          title: "Step 1: State Applicability & Slab Check",
          detail:
            "Verify your registered state's PT slabs, exemption thresholds (including gender/seniority rules) and filing frequency.",
        },
        {
          title: "Step 2: Salary & Deduction Reconciliation",
          detail:
            "Reconcile monthly employee salary registers against state PT slabs and verify any PTEC dues.",
        },
        {
          title: "Step 3: Challan Payment & Return Filing",
          detail:
            "Generate the state PT payment challan and file the PTRC return on the respective state commercial tax portal.",
        },
        {
          title: "Step 4: Acknowledgement & Compliance Log",
          detail:
            "Share the filed PT return acknowledgement and paid challan for audit and income tax deduction records.",
        },
      ],
      advantages: [
        "Avoids state-specific late fees (such as ₹1,000 flat penalty or 1.25%–2% monthly interest)",
        "Eliminates confusion across different state PT slabs and due dates",
        "PT paid by employees/business is deductible under the Income Tax Act",
        "Keeps state labour & commercial tax records clean during inspections",
      ],
      compliance: [
        {
          title: "State-Specific Filing Rules",
          points: [
            "PTRC return frequency (monthly, quarterly or annual) depends on the state and annual tax liability.",
            "PTEC is typically payable annually (e.g., by 30th April or 30th June depending on the state).",
            "Even if PT liability is NIL for a period, NIL return filing is required in most states.",
          ],
        },
      ],
      timeline: [
        "1–2 working days per filing cycle after receiving monthly salary registers",
        "Annual PTEC renewal/payment completed within 1 working day",
        "Same-day challan generation for state PT portal payments",
      ],
      faqs: [
        {
          q: "What is the difference between PTEC and PTRC?",
          a: "PTEC (Enrollment Certificate) is for the business/owner/partners to pay their own annual Professional Tax, whereas PTRC (Registration Certificate) is for employers to deduct and deposit PT from employees' salaries.",
        },
        {
          q: "Is Professional Tax applicable in all states of India?",
          a: "No. PT is levied only by specific states (like Maharashtra, Karnataka, West Bengal, Gujarat, Tamil Nadu, Telangana, etc.). States like Delhi, UP and Haryana do not levy Professional Tax.",
        },
        {
          q: "What is the maximum Professional Tax payable in a year?",
          a: "Under Article 276 of the Indian Constitution, Professional Tax cannot exceed ₹2,500 per financial year per individual.",
        },
      ],
    },
    {
      slug: "partnership-compliance",
      category: "Compliance",
      icon: "ShieldCheck",
      title: "Partnership Compliance",
      short:
        "Complete annual and event-based compliance for Partnership Firms including ITR-5, Tax Audit, GST, TDS and Partnership Deed updates.",
      pricing: {
        startingFrom: "₹3,999",
        billing: "Per year",
        govtFeeNote: "Govt taxes, stamp duty & tax audit (if applicable) extra at actuals",
        turnaround: "Ongoing / 5–7 working days",
      },
      description:
        "Partnership firms governed by the Indian Partnership Act, 1932 do not have annual ROC filings like companies or LLPs, but they must fulfill critical Income Tax (ITR-5), Tax Audit, Advance Tax, GST, TDS and Partner-level tax compliances every year. VK Tax Consultant offers end-to-end annual upkeep for Partnership Firms.",
      features: [
        "Financial statement preparation (P&L, Balance Sheet & Partner Capital Accounts)",
        "Partnership Firm Income Tax Return (ITR-5) & Tax Audit support",
        "Partner remuneration & interest on capital computation (Section 40(b))",
        "Monthly/quarterly GST, TDS returns & quarterly Advance Tax calculations",
        "Supplementary Partnership Deed drafting for partner or ratio changes",
      ],
      whoFor: [
        "Registered and unregistered Partnership Firms across India",
        "Trading, manufacturing, retail and service partnership businesses",
        "Firms needing Section 40(b) partner salary & interest optimization",
        "Partnerships adding/retiring partners or amending profit-sharing ratios",
      ],
      documents: [
        "Partnership Deed (and any supplementary/amended deeds)",
        "PAN and TAN of the Partnership Firm",
        "Bank statements of all current/business accounts for the financial year",
        "Sales invoices, purchase bills and expense vouchers",
        "Previous year's ITR-5, Balance Sheet and Audit Report (if applicable)",
        "GST portal credentials, TDS challans and Advance Tax receipts",
        "Partner KYC (PAN, Aadhaar) and capital contribution/drawing details",
      ],
      overview: [
        "Unlike Private Limited Companies or LLPs, a traditional Partnership Firm is not required to file annual accounts with the Registrar of Companies (ROC). However, it is treated as a separate taxable entity under the Income Tax Act and is taxed at a flat 30% rate plus surcharge and 4% cess.",
        "Every Partnership Firm must maintain proper books of accounts, compute partner remuneration and interest on capital within Section 40(b) limits, and file its Income Tax Return in Form ITR-5—by 31st July (for non-audit cases) or 31st October (if Tax Audit under Section 44AB applies).",
        "In addition to ITR-5, firms must stay compliant with quarterly Advance Tax, monthly/quarterly GST returns, TDS deductions/filings and event-based updates such as executing a Supplementary Deed whenever a partner joins, retires or changes profit-sharing ratios. VK Tax Consultant manages your firm's complete compliance calendar under one roof.",
      ],
      eligibility: [
        "All Partnership Firms formed under the Indian Partnership Act, 1932",
        "Firms with active PAN (ITR-5 is mandatory regardless of profit or loss)",
        "Firms crossing Tax Audit turnover thresholds under Section 44AB",
        "GST-registered or TDS-deducting partnership businesses",
      ],
      steps: [
        {
          title: "Step 1: Compliance Calendar & Deed Review",
          detail:
            "Review your Partnership Deed clauses (remuneration, interest on capital, profit ratio) and active tax registrations.",
        },
        {
          title: "Step 2: Bookkeeping & Partner Account Finalization",
          detail:
            "Close monthly/annual books, reconcile GST/TDS/bank statements and prepare Partner Capital Accounts.",
        },
        {
          title: "Step 3: Tax Computation & Audit (if applicable)",
          detail:
            "Compute taxable income after Section 40(b) deductions and coordinate Tax Audit (Form 3CB-3CD) if turnover limits are crossed.",
        },
        {
          title: "Step 4: ITR-5 & Statutory Return Filing",
          detail:
            "File ITR-5 for the firm, align individual ITRs for partners, and file ongoing GST/TDS/PT returns.",
        },
      ],
      advantages: [
        "Maximizes lawful tax savings through Section 40(b) partner salary & interest",
        "Prevents late filing penalties (Section 234F) and audit penalties (Section 271B)",
        "Keeps partner capital accounts and profit distributions dispute-free",
        "Ensures seamless bank loan renewals with audited/finalized financials",
      ],
      compliance: [
        {
          title: "Income Tax & Audit Deadlines",
          points: [
            "ITR-5 due date: 31st July (non-audit) or 31st October (tax audit under Section 44AB).",
            "Advance Tax installments: 15th June, 15th September, 15th December and 15th March.",
            "Tax Audit Report (Form 3CB-3CD): Due by 30th September (one month before ITR due date).",
          ],
        },
        {
          title: "GST, TDS & Event-Based Compliance",
          points: [
            "Monthly/quarterly GSTR-1 and GSTR-3B returns plus annual GSTR-9 (if applicable).",
            "Quarterly TDS returns (24Q/26Q) and supplementary deed execution for any partner/capital changes.",
          ],
        },
      ],
      timeline: [
        "Ongoing monthly/quarterly retainer for GST, TDS and bookkeeping",
        "5–7 working days for annual finalization and ITR-5 filing (after books are ready)",
        "2–3 working days for supplementary Partnership Deed drafting",
      ],
      faqs: [
        {
          q: "Is ITR filing mandatory for a Partnership Firm even if there is no profit or zero turnover?",
          a: "Yes. Every Partnership Firm must file Form ITR-5 every financial year regardless of income, profit or loss.",
        },
        {
          q: "Do Partnership Firms need to file annual ROC returns?",
          a: "No. Traditional Partnership Firms governed by the Partnership Act, 1932 do not have ROC filings (unlike LLPs or Private Limited Companies).",
        },
        {
          q: "What is the tax rate for a Partnership Firm in India?",
          a: "A Partnership Firm is taxed at a flat rate of 30% on taxable income (after allowable partner remuneration and interest under Section 40(b)), plus applicable surcharge and 4% Health & Education Cess.",
        },
      ],
    },
    {
      slug: "proprietorship-compliance",
      category: "Compliance",
      icon: "ShieldCheck",
      title: "Proprietorship Compliance",
      short:
        "Complete annual and monthly compliance for Sole Proprietorships including ITR-3/ITR-4, GST returns, Advance Tax, TDS and licence renewals.",
      pricing: {
        startingFrom: "₹2,499",
        billing: "Per year",
        govtFeeNote: "Income tax, GST dues & licence renewal fees extra at actuals",
        turnaround: "Ongoing / 2–4 working days",
      },
      description:
        "While a Sole Proprietorship is easy to start without ROC filings, staying compliant with Income Tax (ITR-3 or ITR-4), GST returns, Advance Tax, TDS and local/state licences is essential to avoid penalties and keep bank credit lines active. VK Tax Consultant provides end-to-end Proprietorship Compliance management.",
      features: [
        "Annual Income Tax Return (ITR-3 / ITR-4) & presumptive tax (44AD/44ADA) filing",
        "Preparation of Trading, P&L Account and Balance Sheet",
        "Monthly or quarterly GST return filing (GSTR-1, GSTR-3B) & ITC reconciliation",
        "Advance Tax calculation, TDS compliance & Tax Audit support",
        "Renewal of FSSAI, Shops & Establishments, Trade Licence and Udyam updates",
      ],
      whoFor: [
        "Retail shops, traders, wholesalers and local service businesses",
        "Freelancers, doctors, architects and independent consultants",
        "E-commerce sellers on Amazon, Flipkart and Meesho",
        "Proprietors seeking clean financial statements for home or business loans",
      ],
      documents: [
        "PAN and Aadhaar card of the proprietor",
        "Bank statements of all business current and savings accounts",
        "Sales invoices, purchase bills and business expense receipts",
        "Form 26AS, AIS / TIS and TDS certificates (Form 16A)",
        "GST portal credentials, Udyam certificate and local licence copies",
        "Investment & deduction proofs (80C, 80D, housing loan, etc.)",
      ],
      overview: [
        "A Sole Proprietorship does not have a separate legal identity from its owner—all business income is reported under the proprietor's personal PAN. Consequently, proprietors must file their Income Tax Return using ITR-3 (when maintaining detailed books) or ITR-4 (when opting for presumptive taxation under Section 44AD/44ADA).",
        "The ITR due date for a proprietorship is 31st July if a Tax Audit is not required, and 31st October if accounts are subject to a Tax Audit under Section 44AB. If total tax liability exceeds ₹10,000 in a year, the proprietor must also pay quarterly Advance Tax.",
        "If the proprietorship is GST-registered, timely GSTR-1 and GSTR-3B filings and GSTR-2B input tax credit reconciliation are mandatory—even for NIL months. VK Tax Consultant handles your entire proprietorship tax, GST and licence renewal calendar so you can run your business stress-free.",
      ],
      eligibility: [
        "All Sole Proprietors running commercial, trading, manufacturing or service businesses",
        "Freelancers and professionals earning above the basic tax exemption limit",
        "GST-registered proprietorships (mandatory monthly/quarterly returns)",
        "Proprietors opting for Section 44AD (up to ₹2 Cr / ₹3 Cr) or 44ADA (up to ₹50L / ₹75L)",
      ],
      steps: [
        {
          title: "Step 1: Registration & Tax Regime Review",
          detail:
            "Review active registrations (GST, Udyam, FSSAI, PT) and evaluate Old vs New tax regime and presumptive eligibility.",
        },
        {
          title: "Step 2: Monthly GST & Bookkeeping",
          detail:
            "Record sales, purchases and bank transactions, reconcile GSTR-2B ITC and file GSTR-1/GSTR-3B on time.",
        },
        {
          title: "Step 3: Advance Tax & TDS Management",
          detail:
            "Compute quarterly Advance Tax installments and file TDS returns if the proprietorship is subject to tax audit.",
        },
        {
          title: "Step 4: Annual Financials & ITR Filing",
          detail:
            "Finalize P&L and Balance Sheet (or presumptive computation) and file ITR-3/ITR-4 before the due date.",
        },
      ],
      advantages: [
        "Saves tax legally using Section 44AD/44ADA presumptive schemes & deductions",
        "Avoids GST late fees, ITC blocks and Income Tax Section 234F/234B/234C interest",
        "Builds strong 3-year ITR & Balance Sheet history for bank loans and visas",
        "Single point of contact at VK Tax Consultant for all tax and licence renewals",
      ],
      compliance: [
        {
          title: "Income Tax & Audit Deadlines",
          points: [
            "ITR-3 / ITR-4 due date: 31st July (non-audit) or 31st October (tax audit).",
            "Advance Tax: 15th June (15%), 15th Sep (45%), 15th Dec (75%), 15th Mar (100%).",
          ],
        },
        {
          title: "GST & Local Licence Upkeep",
          points: [
            "File GSTR-1 & GSTR-3B monthly or under QRMP quarterly scheme.",
            "Renew FSSAI, Trade Licence and Shops & Establishments before expiry.",
          ],
        },
      ],
      timeline: [
        "Monthly/quarterly ongoing support for GST and bookkeeping",
        "2–4 working days for annual ITR-3 / ITR-4 preparation and filing",
        "1–2 working days for quarterly Advance Tax computation and challan",
      ],
      faqs: [
        {
          q: "Which ITR form should a Sole Proprietor file?",
          a: "Proprietors opting for presumptive taxation (Section 44AD/44ADA) file ITR-4, while those maintaining regular books of accounts or subject to tax audit file ITR-3.",
        },
        {
          q: "Is Tax Audit mandatory for every Sole Proprietorship?",
          a: "No. Tax Audit under Section 44AB applies only if business turnover exceeds prescribed thresholds (₹1 crore, or ₹10 crore where 95%+ transactions are digital) or if profit declared is below presumptive limits.",
        },
        {
          q: "Do I need to file GST returns if there were no sales in a month?",
          a: "Yes. Once GST-registered, filing NIL GSTR-1 and GSTR-3B returns is mandatory to avoid daily late fees.",
        },
      ],
    },
    {
      slug: "bookkeeping",
      category: "Compliance",
      icon: "BarChart3",
      title: "Bookkeeping",
      short:
        "Dedicated monthly accounting, bank reconciliation, ledger management, GST/TDS reconciliation and MIS financial reporting.",
      pricing: {
        startingFrom: "₹2,999",
        billing: "Per month",
        govtFeeNote: "No govt fee; software subscription (if any) borne by client",
        turnaround: "5–7 working days/month",
      },
      description:
        "Accurate, up-to-date bookkeeping is the backbone of tax compliance, cash-flow visibility and audit readiness. VK Tax Consultant provides structured monthly Bookkeeping services—recording every sale, purchase, expense and bank entry while keeping your ledgers reconciled with GST and TDS portals.",
      features: [
        "Day-to-day recording of sales, purchases, expenses, receipts & payments",
        "Monthly bank, credit card and payment gateway reconciliation",
        "Accounts receivable (debtors) & payable (creditors) ageing tracking",
        "GST (GSTR-2B/GSTR-1) & Form 26AS / AIS ledger reconciliation",
        "Monthly MIS reports (Profit & Loss, Balance Sheet & Cash Flow)",
      ],
      whoFor: [
        "Proprietorships, Partnerships, LLPs and Private Limited Companies",
        "Traders, manufacturers, e-commerce sellers and service agencies",
        "Businesses required to maintain books under Section 44AA of the Income Tax Act",
        "Founders wanting real-time visibility into profits, receivables and taxes",
      ],
      documents: [
        "Monthly bank statements for all business current and savings accounts",
        "Sales invoices, credit/debit notes and e-way/e-invoice records",
        "Purchase bills, vendor invoices and operational expense vouchers",
        "Opening balance sheet / trial balance (for ongoing businesses)",
        "Cashbook details, loan statements and fixed asset purchase bills",
        "GST and TDS challan/return acknowledgements",
      ],
      overview: [
        "Bookkeeping is the systematic recording and classification of all financial transactions of a business. Under Section 44AA of the Income Tax Act, 1961 and the Companies Act, 2013, businesses crossing prescribed income or turnover limits are legally required to maintain proper books of accounts.",
        "Without regular bookkeeping, businesses often face last-minute year-end chaos, missed Input Tax Credit (ITC), unreconciled bank balances, and inaccurate tax estimates. Clean books ensure that your GST returns, TDS filings and Income Tax Returns are backed by verifiable vouchers and reconciled ledgers.",
        "VK Tax Consultant assigns an experienced accounting team to manage your books on Tally, Zoho Books or cloud accounting software—delivering monthly reconciled ledgers, debtor/creditor summaries and audit-ready financial statements.",
      ],
      eligibility: [
        "Any business entity (Proprietorship, Partnership, LLP, Pvt Ltd or NGO)",
        "Businesses crossing Section 44AA mandatory book-maintenance thresholds",
        "GST-registered businesses needing monthly ITC and turnover reconciliation",
        "Startups and SMEs preparing for audits, bank loans or investor due diligence",
      ],
      steps: [
        {
          title: "Step 1: Chart of Accounts & Opening Balance Setup",
          detail:
            "Configure your accounting software (Tally/Zoho/cloud) and import opening balances and GST/TDS ledgers.",
        },
        {
          title: "Step 2: Document & Bank Feed Collection",
          detail:
            "Share monthly bank statements, sales/purchase invoices and expense bills via WhatsApp, email or shared drive.",
        },
        {
          title: "Step 3: Transaction Entry & Reconciliation",
          detail:
            "Record all vouchers, reconcile bank accounts, match GSTR-2B ITC and verify TDS deductions.",
        },
        {
          title: "Step 4: Monthly MIS & Year-End Finalization",
          detail:
            "Deliver monthly P&L, Balance Sheet and receivables/payables reports, culminating in audit-ready annual accounts.",
        },
      ],
      advantages: [
        "Eliminates year-end accounting rush and reduces tax/audit penalties",
        "Protects 100% of eligible GST Input Tax Credit via monthly GSTR-2B matching",
        "Gives clear visibility into cash flow, margins and overdue customer payments",
        "More cost-effective than hiring a full-time in-house senior accountant",
        "Seamless coordination with your GST, TDS and Income Tax filings",
      ],
      compliance: [
        {
          title: "Statutory Book Maintenance Rules",
          points: [
            "Section 44AA mandates books of accounts for specified professions and businesses exceeding income/turnover limits.",
            "Companies must maintain accrual-based books under the Companies Act, 2013 for statutory audit.",
            "Books and supporting vouchers should be preserved for at least 6 to 8 years.",
          ],
        },
      ],
      timeline: [
        "3–5 working days for initial setup and opening balance migration",
        "Monthly books closed and MIS shared within 5–7 working days of receiving statements",
        "5–7 working days for year-end trial balance and audit-ready finalization",
      ],
      faqs: [
        {
          q: "What is the difference between bookkeeping and accounting/tax filing?",
          a: "Bookkeeping covers daily/monthly recording of transactions and bank reconciliation, while accounting and tax filing use those reconciled books to prepare financial statements, GST/TDS returns and ITRs.",
        },
        {
          q: "Which accounting software do you support?",
          a: "We work with TallyPrime, Zoho Books, QuickBooks and other standard cloud accounting platforms, and can also migrate your existing data.",
        },
        {
          q: "How often will I receive financial reports?",
          a: "We provide monthly Profit & Loss, Balance Sheet, bank reconciliation and debtor/creditor ageing reports, or weekly updates for high-volume businesses.",
        },
      ],
    },
  ],
};
