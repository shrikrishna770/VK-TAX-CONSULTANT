/**
 * MCA / Corporate Compliance category catalog for `/services/[slug]` pages and navigation.
 */

export const MCA_CATEGORY = {
  id: "mca",
  title: "MCA",
  icon: "Landmark",
  items: [
    {
      slug: "company-annual-filing",
      category: "MCA",
      icon: "Landmark",
      title: "Company Annual Filing (AOC-4 & MGT-7)",
      short:
        "Complete annual ROC compliance for Private Limited, OPC, and Public companies including AOC-4 financial statements and MGT-7 / MGT-7A annual returns.",
      description:
        "Every company registered under the Companies Act, 2013 must file its audited financial statements (Form AOC-4) and annual return (Form MGT-7 or MGT-7A) with the Registrar of Companies (ROC) every financial year. Timely filing keeps your company active, prevents ₹100/day additional fees, and protects directors from disqualification.",
      pricing: {
        startingFrom: "₹4,999",
        billing: "per year",
        govtFeeNote: "ROC filing fee extra based on authorized capital",
        turnaround: "5–7 working days",
      },
      features: [
        "Preparation and filing of Form AOC-4 / AOC-4 XBRL for financial statements",
        "Preparation and filing of Form MGT-7 or MGT-7A (OPC & Small Companies)",
        "Board Report, Notice of AGM, and MGT-9 / shareholding extract drafting",
        "ADT-1 auditor appointment or re-appointment verification",
        "DSC validation and MCA V3 portal SRN challan & acknowledgment delivery",
      ],
      whoFor: [
        "Private Limited Companies (including Small Companies & Startups)",
        "One Person Companies (OPCs) filing Form AOC-4 and MGT-7A",
        "Section 8 (Non-Profit) Companies registered under the Companies Act",
        "Unlisted Public Limited Companies with mandatory annual ROC obligations",
      ],
      documents: [
        "Audited Balance Sheet, Profit & Loss Account, and Cash Flow Statement",
        "Independent Auditor's Report and Notes to Accounts",
        "Signed Directors' / Board Report and Notice of Annual General Meeting (AGM)",
        "Updated Register of Members, Shareholding Pattern, and Director details",
        "Digital Signature Certificate (DSC) of the signing Director and Practising Professional",
        "Previous year's AOC-4, MGT-7, and ADT-1 filing copies (if applicable)",
      ],
      overview: [
        "Under Sections 137 and 92 of the Companies Act, 2013, all registered companies in India are legally required to hold an Annual General Meeting (AGM) within six months from the close of the financial year (generally by 30th September) and file their annual disclosures with the Ministry of Corporate Affairs (MCA).",
        "Form AOC-4 captures the company's Balance Sheet, Profit & Loss account, Auditor's Report, and Board Report within 30 days of the AGM. Form MGT-7 (or MGT-7A for One Person Companies and Small Companies) reports shareholding structure, directorships, indebtedness, and governance details within 60 days of the AGM.",
        "Even if a company had zero turnover or no business transactions during the year, annual ROC filing is mandatory. VK Tax Consultant manages end-to-end drafting, statutory pre-certification, and MCA V3 portal submission so your company stays compliant without incurring ₹100 per day late fees.",
      ],
      eligibility: [
        "Every Private Limited Company, OPC, Public Company, and Section 8 Company active on MCA",
        "Companies incorporated on or before 31st December of the relevant financial year",
        "Statutory audit completed and financial statements approved at the AGM",
        "Active Class-3 DSC of at least one Director and Practising CA/CS/CMA (where applicable)",
      ],
      steps: [
        {
          title: "Step 1: Financial & AGM Review",
          detail:
            "VK Tax Consultant reviews your audited financial statements, shareholding register, and AGM dates to determine applicable forms (AOC-4, MGT-7, or MGT-7A).",
        },
        {
          title: "Step 2: Secretarial Drafting",
          detail:
            "We prepare the Board Report, AGM Notice, Minutes, and List of Shareholders/Directors in accordance with the Companies Act, 2013.",
        },
        {
          title: "Step 3: Form Preparation & Verification",
          detail:
            "Form AOC-4 and Form MGT-7/MGT-7A are populated, cross-checked against MCA master data, and shared with you for sign-off.",
        },
        {
          title: "Step 4: DSC Affixing & Pre-Certification",
          detail:
            "Forms are digitally signed by the authorized Director and certified by a Practising Professional before uploading on the MCA portal.",
        },
        {
          title: "Step 5: ROC Filing & SRN Delivery",
          detail:
            "Government fees are paid online and approved SRN challans and filed form copies are delivered to you for permanent records.",
        },
      ],
      advantages: [
        "Prevents steep ₹100 per day additional ROC late fee (with no upper cap)",
        "Protects directors from DIN disqualification under Section 164(2)",
        "Maintains Active company status on MCA for bank loans, tenders, and investor due diligence",
        "Ensures clean secretarial records and alignment with Income Tax & GST filings",
        "Dedicated professional support from VK Tax Consultant for MCA V3 portal nuances",
      ],
      compliance: [
        {
          title: "Statutory Due Dates & Penalties",
          points: [
            "Form AOC-4 must be filed within 30 days of the AGM (generally by 29th October; for OPCs, within 180 days from FY close).",
            "Form MGT-7 / MGT-7A must be filed within 60 days of the AGM (generally by 28th November).",
            "Late filing attracts ₹100 per day per form with no maximum ceiling, plus potential adjudication penalties.",
          ],
        },
        {
          title: "Additional Annual Governance",
          points: [
            "Form DPT-3 (Return of Deposits/Exempted Loans) is due by 30th June each year if applicable.",
            "DIR-3 KYC for all directors must be completed annually by 30th September.",
          ],
        },
      ],
      timeline: [
        "1–2 working days for document review and secretarial drafting",
        "2–3 working days for AOC-4 and MGT-7/MGT-7A preparation and DSC signing",
        "5–7 working days overall for complete ROC filing and SRN acknowledgment",
      ],
      faqs: [
        {
          q: "Is annual ROC filing mandatory even if my company had zero turnover?",
          a: "Yes. Every active company must file Form AOC-4 and Form MGT-7/MGT-7A annually regardless of turnover, profit, or operational activity.",
        },
        {
          q: "What is the difference between MGT-7 and MGT-7A?",
          a: "Form MGT-7A is a simplified annual return exclusively for One Person Companies (OPCs) and Small Companies (companies with paid-up capital up to ₹4 crore and turnover up to ₹40 crore). Other companies file Form MGT-7.",
        },
        {
          q: "What happens if AOC-4 or MGT-7 is not filed on time?",
          a: "MCA levies an additional fee of ₹100 per day per form from the day after the due date. Continuous non-filing for 2–3 years can lead to company strike-off and director disqualification.",
        },
      ],
    },
    {
      slug: "llp-annual-filing",
      category: "MCA",
      icon: "Landmark",
      title: "LLP Annual Filing (Form 8 & 11)",
      short:
        "Mandatory annual ROC compliance for Limited Liability Partnerships covering Form 11 (Annual Return) and Form 8 (Statement of Account & Solvency).",
      description:
        "Every Limited Liability Partnership (LLP) registered in India must file two annual statutory forms with the Registrar of Companies: Form 11 by 30th May and Form 8 by 30th October. VK Tax Consultant handles accurate preparation, partner DSC verification, and timely MCA filing to avoid ₹100/day penalties.",
      pricing: {
        startingFrom: "₹2,999",
        billing: "per year",
        govtFeeNote: "ROC fee extra based on LLP contribution",
        turnaround: "3–5 working days",
      },
      features: [
        "Preparation and filing of LLP Form 11 (Annual Return of LLP)",
        "Preparation and filing of LLP Form 8 (Statement of Account & Solvency)",
        "Review of partner contribution, designated partner details, and solvency declaration",
        "Verification of statutory audit applicability (turnover > ₹40L or contribution > ₹25L)",
        "MCA V3 portal submission and SRN challan acknowledgment",
      ],
      whoFor: [
        "Active Limited Liability Partnerships (LLPs) across all industries",
        "Newly incorporated LLPs (registered on or before 30th September of the FY)",
        "Nil-turnover or dormant LLPs that have not been formally struck off",
        "Professional service firms, consultancies, and trading LLPs",
      ],
      documents: [
        "LLP Incorporation Certificate and LLP Agreement (with any supplementary deeds)",
        "Balance Sheet and Profit & Loss Account for the financial year",
        "Details of total partner contribution and any changes in partners",
        "Auditor's Report (mandatory only if turnover exceeds ₹40 lakh or contribution exceeds ₹25 lakh)",
        "Digital Signature Certificate (DSC) of two Designated Partners",
        "Previous year's Form 8 and Form 11 acknowledgments (if applicable)",
      ],
      overview: [
        "Under the Limited Liability Partnership Act, 2008, every LLP is required to maintain proper books of account and submit annual statutory filings to the Ministry of Corporate Affairs (MCA), irrespective of whether it conducted business or generated revenue during the year.",
        "Form 11 is the Annual Return summarizing the number of partners, total contribution received, and details of body corporate partners, due within 60 days of the financial year close (30th May). Form 8 is the Statement of Account and Solvency declaring the LLP's financial position and solvency status, due within 30 days from the end of six months of the financial year (30th October).",
        "Missing either deadline triggers an automatic late fee of ₹100 per day per form without any upper limit. VK Tax Consultant ensures both Form 11 and Form 8 are reconciled with your Income Tax Return (ITR-5) and filed smoothly on the MCA V3 portal.",
      ],
      eligibility: [
        "All LLPs incorporated in India under the LLP Act, 2008",
        "LLPs incorporated on or before 30th September must file for the current financial year",
        "LLPs incorporated between 1st October and 31st March can file their first return for an extended 18-month period",
        "Valid DSC of at least two Designated Partners for signing Form 8 and Form 11",
      ],
      steps: [
        {
          title: "Step 1: LLP Master Data & Accounts Check",
          detail:
            "We verify your LLPIN, partner contributions, and financial statements to confirm audit thresholds and form requirements.",
        },
        {
          title: "Step 2: Form 11 / Form 8 Preparation",
          detail:
            "Draft Form 11 (Annual Return) and Form 8 (Statement of Account & Solvency) aligned with your LLP Agreement and Balance Sheet.",
        },
        {
          title: "Step 3: Partner Review & DSC Signing",
          detail:
            "Share the draft forms for partner approval and affix DSCs of two Designated Partners along with professional certification.",
        },
        {
          title: "Step 4: MCA V3 Filing & Acknowledgment",
          detail:
            "Submit the forms on the MCA portal, pay the slab-based ROC fee, and deliver the approved SRN receipt and filed PDFs.",
        },
      ],
      advantages: [
        "Eliminates ₹100/day per form unlimited late penalty risk",
        "Keeps LLP status Active and compliant for banking, tenders, and credit",
        "Lower compliance burden compared to Private Limited companies when turnover is under ₹40 lakh",
        "Seamless reconciliation between MCA filings and LLP Income Tax Return (ITR-5)",
      ],
      compliance: [
        {
          title: "LLP Statutory Deadlines & Late Fees",
          points: [
            "Form 11 (Annual Return) is due by 30th May every year.",
            "Form 8 (Statement of Account & Solvency) is due by 30th October every year.",
            "Late filing attracts ₹100 per day per form with no maximum cap.",
          ],
        },
        {
          title: "Audit & Tax Alignment",
          points: [
            "Statutory audit is required only if annual turnover exceeds ₹40 lakh or partner contribution exceeds ₹25 lakh.",
            "LLPs must also file Income Tax Return (Form ITR-5) and Designated Partner DIR-3 KYC annually.",
          ],
        },
      ],
      timeline: [
        "1–2 working days for financial and partner data verification",
        "1–2 working days for Form 8 / Form 11 preparation and DSC signing",
        "3–5 working days total for complete filing and SRN delivery",
      ],
      faqs: [
        {
          q: "Do I need to file Form 8 and Form 11 if my LLP has no bank transactions?",
          a: "Yes. Both Form 8 and Form 11 are mandatory for every active LLP even with nil turnover or zero transactions.",
        },
        {
          q: "When is an audit mandatory for an LLP?",
          a: "An LLP requires a statutory audit by a Chartered Accountant only if its annual turnover exceeds ₹40 lakh or its total partner contribution exceeds ₹25 lakh.",
        },
        {
          q: "What is the ROC government fee for LLP Form 8 and Form 11?",
          a: "The normal ROC filing fee ranges from ₹50 to ₹200 per form depending on the LLP's total contribution slab, provided it is filed before the due date.",
        },
      ],
    },
    {
      slug: "din-ekyc",
      category: "MCA",
      icon: "Landmark",
      title: "DIN eKYC (DIR-3 KYC)",
      short:
        "Annual KYC verification for every Director Identification Number (DIN) holder via Form DIR-3 KYC or DIR-3 KYC Web before 30th September.",
      description:
        "Every individual holding an approved Director Identification Number (DIN) as of 31st March must complete their annual DIN eKYC with the MCA by 30th September. Failure to file results in DIN deactivation and a flat ₹5,000 government penalty for reactivation.",
      pricing: {
        startingFrom: "₹499",
        billing: "per director",
        govtFeeNote: "Zero govt fee before 30 Sep; ₹5,000 late penalty",
        turnaround: "Same day / 1 working day",
      },
      features: [
        "DIN status check on MCA V3 portal (Active vs. Deactivated due to non-filing)",
        "Web-based DIR-3 KYC (OTP verification) for repeat filers with unchanged details",
        "Full Form DIR-3 KYC with DSC and professional certification for first-time filers or updates",
        "Mobile number & email OTP coordination for instant approval",
        "Reactivation support for previously deactivated DINs",
      ],
      whoFor: [
        "Directors of Private Limited, Public Limited, and OPC companies",
        "Designated Partners of Limited Liability Partnerships (LLPs) holding a DIN/DPIN",
        "Disqualified or resigned directors whose DIN status is still active/allotted",
        "First-time DIN holders allotted a DIN on or before 31st March of the financial year",
      ],
      documents: [
        "Director Identification Number (DIN) / DPIN",
        "PAN Card and Aadhaar Card (for full DIR-3 KYC filing)",
        "Passport (mandatory if the director is a foreign national or holds one)",
        "Personal Mobile Number and Personal Email ID (for MCA OTP verification)",
        "Active Class-3 DSC of the Director (required for first-time DIR-3 KYC or detail changes)",
      ],
      overview: [
        "Introduced by the Ministry of Corporate Affairs under Rule 12A of the Companies (Appointment and Qualification of Directors) Rules, 2014, DIR-3 KYC is an annual identity and contact verification exercise for every DIN holder in India.",
        "If you are filing DIR-3 KYC for the first time—or if your mobile number, email address, or residential address has changed—you must file the full e-Form DIR-3 KYC using your Digital Signature Certificate (DSC) and professional certification. If you filed in the previous year and have no changes, a quick OTP-based DIR-3 KYC Web filing suffices.",
        "Missing the 30th September deadline marks your DIN as 'Deactivated due to non-filing of DIR-3 KYC', blocking you from signing any ROC forms until you pay a flat ₹5,000 penalty. VK Tax Consultant completes your DIN eKYC the same day so your directorship remains uninterrupted.",
      ],
      eligibility: [
        "Every individual allotted an approved DIN on or before 31st March of the relevant financial year",
        "Applies even if the individual is not currently a director in any active company",
        "Unique personal mobile number and email address required for OTP authentication",
        "Valid DSC required for first-time filers or any modification of KYC particulars",
      ],
      steps: [
        {
          title: "Step 1: DIN Status & Mode Check",
          detail:
            "VK Tax Consultant checks your DIN status on the MCA portal to determine whether DIR-3 KYC Web or full e-Form DIR-3 KYC applies.",
        },
        {
          title: "Step 2: Detail & Document Verification",
          detail:
            "Verify PAN, Aadhaar, passport, residential address, and personal contact details against MCA records.",
        },
        {
          title: "Step 3: OTP & DSC Authentication",
          detail:
            "Trigger and verify mobile/email OTPs and affix Director DSC and professional certification (where required).",
        },
        {
          title: "Step 4: Instant Approval & Receipt",
          detail:
            "Submit on the MCA V3 portal and share the approved SRN acknowledgment confirming Active DIN status.",
        },
      ],
      advantages: [
        "Saves the flat ₹5,000 MCA late reactivation penalty",
        "Prevents DIN deactivation that blocks AOC-4, MGT-7, and other ROC filings",
        "Same-day turnaround with zero government fee when filed before 30th September",
        "Seamless handling for both Indian residents and NRI / Foreign Directors",
      ],
      compliance: [
        {
          title: "Annual Deadline & Reactivation Fee",
          points: [
            "Due date is 30th September every year for all DINs allotted up to 31st March of that year.",
            "Government fee is ₹0 if filed on or before 30th September.",
            "Filing after 30th September attracts a mandatory ₹5,000 MCA fee to reactivate the DIN.",
          ],
        },
      ],
      timeline: [
        "1–2 hours for DIR-3 KYC Web (OTP-based repeat filing)",
        "Same day / 1 working day for full e-Form DIR-3 KYC with DSC",
        "Immediate DIN status restoration upon SRN approval",
      ],
      faqs: [
        {
          q: "Do I need to file DIR-3 KYC if I am not a director in any company right now?",
          a: "Yes. DIR-3 KYC is mandatory for every individual who holds an approved DIN, even if they are not currently associated with any company or LLP.",
        },
        {
          q: "What is the difference between DIR-3 KYC Web and Form DIR-3 KYC?",
          a: "DIR-3 KYC Web is a quick OTP-based confirmation for directors who already filed DIR-3 KYC previously and have no changes to their mobile, email, or address. Full Form DIR-3 KYC (with DSC) is required for first-time filers or when updating details.",
        },
        {
          q: "Can a deactivated DIN be reactivated?",
          a: "Yes. You can reactivate a deactivated DIN anytime by filing Form DIR-3 KYC along with the statutory late fee of ₹5,000.",
        },
      ],
    },
    {
      slug: "director-change",
      category: "MCA",
      icon: "Landmark",
      title: "Director Change (Add / Resign)",
      short:
        "Seamless appointment of a new Director or resignation/removal of an existing Director on the MCA portal via Form DIR-12.",
      description:
        "Changes in a company's Board of Directors—whether appointing an additional/regular director or recording a resignation—must be filed with the Registrar of Companies (ROC) in Form DIR-12 within 30 days. VK Tax Consultant manages board resolutions, consent letters, DIN allotment (if needed), and ROC filing.",
      pricing: {
        startingFrom: "₹1,999",
        billing: "per change",
        govtFeeNote: "ROC DIR-12 fee extra (₹300–₹600)",
        turnaround: "3–5 working days",
      },
      features: [
        "Drafting of Board Resolution, Appointment Letter, or Resignation Acceptance",
        "Preparation of Form DIR-2 (Consent to act as Director) & Form DIR-8 (Non-disqualification)",
        "Filing of Form DIR-12 with ROC within the 30-day statutory window",
        "Guidance on Form DIR-11 (optional/advisory filing by resigning director)",
        "Updated MCA Company Master Data verification post-approval",
      ],
      whoFor: [
        "Private Limited Companies onboarding a new co-founder, investor nominee, or executive director",
        "Companies recording the voluntary resignation of an existing director",
        "One Person Companies (OPCs) or Small Companies needing board restructuring",
        "Companies regularizing an Additional Director at the Annual General Meeting",
      ],
      documents: [
        "PAN, Aadhaar, and passport-size photograph of the incoming/outgoing director",
        "Signed Consent Letter (Form DIR-2) and Declaration (Form DIR-8) for new appointment",
        "Resignation Letter and acknowledgment copy (in case of director resignation)",
        "Board Resolution / General Meeting Resolution approving the change",
        "Active DIN and DSC of the incoming director (we assist with DIN if not allotted)",
        "DSC of an existing authorized Director (other than the resigning director) for DIR-12",
      ],
      overview: [
        "Under Sections 152, 161, and 168 of the Companies Act, 2013, any appointment, resignation, or change in designation of a director must be formally approved by the Board of Directors (or shareholders) and reported to the Registrar of Companies in Form DIR-12 within 30 days of the effective date.",
        "For a new appointment, the incoming individual must hold a valid Director Identification Number (DIN) and provide written consent in Form DIR-2 along with a declaration of non-disqualification in Form DIR-8. For a resignation, the outgoing director submits a written resignation letter, which the Board takes on record.",
        "While a Private Limited Company must maintain a minimum of two directors at all times (one for OPC), timely DIR-12 filing ensures the outgoing director is relieved of future statutory liability and the incoming director is officially reflected on MCA Master Data. VK Tax Consultant handles every resolution, consent, and filing cleanly.",
      ],
      eligibility: [
        "Incoming director must be a natural person aged 18+ with a valid PAN and DIN",
        "Company must continue to meet minimum director count (2 for Pvt Ltd, 3 for Public, 1 for OPC)",
        "Incoming director must not be disqualified under Section 164 of the Companies Act, 2013",
        "At least one continuing director's DSC must be active to sign Form DIR-12",
      ],
      steps: [
        {
          title: "Step 1: Eligibility & DIN Verification",
          detail:
            "Verify the incoming director's DIN/PAN status (or apply for a new DIN if needed) and check minimum board strength.",
        },
        {
          title: "Step 2: Secretarial Documentation",
          detail:
            "VK Tax Consultant drafts the Board Resolution, DIR-2 consent, DIR-8 declaration, or resignation acceptance documents.",
        },
        {
          title: "Step 3: Form DIR-12 Filing",
          detail:
            "Prepare Form DIR-12, attach signed resolutions/letters, affix DSC and professional certification, and submit on MCA V3.",
        },
        {
          title: "Step 4: Master Data Confirmation",
          detail:
            "Deliver the approved SRN challan and verify that the MCA Company Master Data reflects the updated Board of Directors.",
        },
      ],
      advantages: [
        "Avoids progressive ROC late penalties (up to 12x normal fee for delayed DIR-12)",
        "Protects resigning directors from future compliance or cheque-bounce liabilities",
        "Legally drafted DIR-2, DIR-8, and Board Resolutions ready for statutory registers",
        "Fast 3–5 working day execution with complete MCA Master Data verification",
      ],
      compliance: [
        {
          title: "30-Day Filing Rule & Penalties",
          points: [
            "Form DIR-12 must be filed within 30 days of the Board/AGM resolution date.",
            "Delays beyond 30 days attract escalating additional ROC fees ranging from 2x to 12x of the normal fee.",
            "Update the Statutory Register of Directors (MBP-1 / DIR-12 entries) after approval.",
          ],
        },
      ],
      timeline: [
        "1–2 working days for drafting Board Resolutions, DIR-2, and DIR-8",
        "1–2 working days for document signing and Form DIR-12 submission",
        "3–5 working days total (STP / ROC approval) for Master Data update",
      ],
      faqs: [
        {
          q: "Can a director be appointed if they do not have a DIN?",
          a: "Yes, an individual without a DIN can apply for one via Form DIR-3 (requires board resolution of the appointing company) before filing Form DIR-12.",
        },
        {
          q: "What if the company refuses to file DIR-12 after I resign?",
          a: "A resigning director can independently file Form DIR-11 on the MCA portal along with a copy of the resignation letter and proof of dispatch to notify the ROC.",
        },
        {
          q: "Can a Private Limited Company have only one director after a resignation?",
          a: "No. A Private Limited Company must maintain at least two directors at all times. A new director must be appointed before or simultaneously with the resignation.",
        },
      ],
    },
    {
      slug: "registered-office-change",
      category: "MCA",
      icon: "Landmark",
      title: "Registered Office Change",
      short:
        "Official change of company or LLP registered office address on the MCA portal via Form INC-22 (within city) or Form 15.",
      description:
        "Whenever a company or LLP shifts its registered office—whether within the same city, to another city in the same state, or across states—it must notify the Registrar of Companies within 30 days. VK Tax Consultant handles Board/Special Resolutions, utility bill verification, and Form INC-22 / Form 15 filing.",
      pricing: {
        startingFrom: "₹1,999",
        billing: "within city",
        govtFeeNote: "ROC INC-22 fee extra; state change quoted separately",
        turnaround: "3–7 working days",
      },
      features: [
        "Drafting of Board Resolution (and Special Resolution / MGT-14 if outside city limits)",
        "Verification of premises proof (utility bill not older than 2 months + Rent Agreement & NOC)",
        "Filing of Form INC-22 (for Companies) or Form 15 (for LLPs) on MCA V3",
        "Guidance on updating GST, PAN, Bank, and statutory letterheads post-change",
        "End-to-end support for inter-ROC or inter-state (INC-23) shifts on custom quote",
      ],
      whoFor: [
        "Companies shifting office within the same city, town, or village",
        "Companies relocating to a different city within the same state / ROC jurisdiction",
        "LLPs updating their registered office address via Form 15",
        "Startups moving from a home/coworking address to a commercial office",
      ],
      documents: [
        "Latest Utility Bill of the new premises (Electricity, Gas, Water, or Telephone bill not older than 2 months)",
        "Registered or notarized Rent / Lease Agreement in the company's name (if rented)",
        "No Objection Certificate (NOC) from the property owner allowing registered office use",
        "Ownership proof (Sale Deed / Property Tax receipt) if premises are owned by the company/director",
        "Board Resolution (and Special Resolution if outside local city limits)",
        "DSC of the authorized Director or Designated Partner",
      ],
      overview: [
        "Under Section 12 of the Companies Act, 2013, every company must maintain a physical registered office capable of receiving official communications and notices from the MCA and other authorities. Any change in this address must be reported to the Registrar of Companies.",
        "For shifts within the local limits of the same city, town, or village, a Board Resolution followed by Form INC-22 within 30 days is sufficient. If the office moves outside local city limits (within the same state), a Special Resolution (Form MGT-14) is also required. Shifting across states requires Regional Director approval via Form INC-23.",
        "MCA scrutinizes address proofs strictly—utility bills older than 2 months or mismatched owner names on the NOC often cause rejections. VK Tax Consultant pre-verifies every document and files Form INC-22 / Form 15 accurately so your MCA Master Data updates smoothly.",
      ],
      eligibility: [
        "Active Company or LLP registered under MCA",
        "Valid commercial or residential premises with utility bill under 2 months old",
        "Clear NOC from the legal owner matching the name on the utility bill",
        "Board approval (and Shareholder approval if shifting outside city limits)",
      ],
      steps: [
        {
          title: "Step 1: Jurisdiction & Proof Check",
          detail:
            "Confirm whether the shift is within the same city, same ROC, or across ROCs/states, and verify utility bill and NOC validity.",
        },
        {
          title: "Step 2: Resolution Drafting",
          detail:
            "Prepare the Board Resolution (and EGM Notice/Special Resolution for MGT-14 if shifting outside local city limits).",
        },
        {
          title: "Step 3: Form INC-22 / Form 15 Filing",
          detail:
            "File Form INC-22 (Companies) or Form 15 (LLPs) on the MCA V3 portal with certified address attachments and DSC.",
        },
        {
          title: "Step 4: MCA Update & Compliance Checklist",
          detail:
            "Deliver the approved SRN and updated Master Data, plus a checklist for updating GST, Bank, and statutory signage.",
        },
      ],
      advantages: [
        "Zero rejection risk through strict pre-verification of utility bills and owner NOCs",
        "Compliant filing within the 30-day statutory window to avoid Section 12 penalties",
        "Clear guidance for GST, Bank, and stationery address updates post-ROC approval",
        "Transparent pricing for within-city shifts and custom quotes for state-to-state moves",
      ],
      compliance: [
        {
          title: "Section 12 Rules & Post-Change Updates",
          points: [
            "Form INC-22 must be filed within 30 days of the registered office change.",
            "Company name, CIN, and new registered office address must be painted/affixed outside the new premises and updated on letterheads and invoices.",
            "Update the new address on the GST portal (REG-14) and company bank accounts promptly.",
          ],
        },
      ],
      timeline: [
        "1–2 working days for document verification and Board Resolution drafting",
        "1–2 working days for Form INC-22 / Form 15 preparation and filing",
        "3–7 working days overall for MCA Master Data update (within city)",
      ],
      faqs: [
        {
          q: "Can I use a coworking space or residential address as my registered office?",
          a: "Yes, provided you have a valid rent/coworking agreement, a utility bill not older than 2 months, and a signed NOC from the property owner.",
        },
        {
          q: "What if the utility bill is in the landlord's name and not the company's?",
          a: "That is completely normal. You just need the landlord's utility bill (under 2 months old) along with a Rent Agreement and a signed NOC from that same landlord.",
        },
        {
          q: "How is a state-to-state registered office change different?",
          a: "Moving a registered office to another state requires altering the Memorandum of Association (MOA), passing a Special Resolution, publishing newspaper notices, and obtaining Regional Director approval (Form INC-23), which takes 45–60 days and is quoted separately.",
        },
      ],
    },
    {
      slug: "company-name-change",
      category: "MCA",
      icon: "Landmark",
      title: "Company Name Change",
      short:
        "End-to-end MCA name change process including RUN name reservation, Special Resolution (MGT-14), and fresh Certificate of Incorporation (INC-24).",
      description:
        "Changing your company's legal name requires MCA name availability approval via RUN, shareholder approval through a Special Resolution (Form MGT-14), and Central Government approval via Form INC-24. VK Tax Consultant manages the entire process until you receive your fresh Certificate of Incorporation.",
      pricing: {
        startingFrom: "₹4,999",
        billing: "one-time",
        govtFeeNote: "ROC RUN & MGT-14/INC-24 govt fees extra",
        turnaround: "10–15 working days",
      },
      features: [
        "Comprehensive name availability & trademark conflict check before applying",
        "Filing of RUN (Reserve Unique Name) application on the MCA portal",
        "Drafting of Board Resolution, EGM Notice, and Special Resolution for MOA/AOA alteration",
        "Filing of Form MGT-14 and Form INC-24 with altered Memorandum & Articles of Association",
        "Delivery of fresh Certificate of Incorporation (COI) with the new company name",
      ],
      whoFor: [
        "Companies rebranding or pivoting to a new business vertical or product line",
        "Businesses resolving a trademark conflict or aligning legal name with brand name",
        "Companies undergoing acquisition, merger, or leadership transition",
        "Entities converting or restructuring requiring a name update",
      ],
      documents: [
        "Current Certificate of Incorporation, MOA, and AOA",
        "Proposed new company name options (1–2 preferences) with significance/justification",
        "Board Resolution approving the proposed name change and EGM",
        "Special Resolution passed by shareholders in Extraordinary General Meeting (EGM)",
        "Altered Memorandum of Association (MOA) and Articles of Association (AOA)",
        "DSC of the authorized Director",
      ],
      overview: [
        "Under Section 13 of the Companies Act, 2013, a company may change its legal name by passing a Special Resolution and obtaining approval from the Registrar of Companies (ROC). Importantly, a name change does not affect the company's existing CIN, PAN, assets, liabilities, or legal contracts.",
        "The process begins with reserving the proposed name through the MCA's RUN (Reserve Unique Name) web service, which remains valid for 60 days. Once reserved, the company convenes an Extraordinary General Meeting (EGM) to pass a Special Resolution altering the Name Clause of the MOA and AOA.",
        "Following the EGM, Form MGT-14 is filed within 30 days, and Form INC-24 is submitted for Central Government approval. Upon approval, the ROC issues a fresh Certificate of Incorporation reflecting the new name. VK Tax Consultant handles trademark screening, resolutions, and all MCA filings seamlessly.",
      ],
      eligibility: [
        "Company must be Active and compliant with all overdue AOC-4 / MGT-7 annual filings",
        "Proposed name must comply with the Companies (Incorporation) Rules and avoid existing trademarks",
        "Approval of the Board of Directors and 75% majority of shareholders (Special Resolution)",
        "Valid DSC of the authorized Director",
      ],
      steps: [
        {
          title: "Step 1: Name Search & RUN Filing",
          detail:
            "Check MCA and IP India trademark databases for conflicts, then file the RUN application to reserve your new company name.",
        },
        {
          title: "Step 2: Board & Shareholder Approval",
          detail:
            "Draft the Board Resolution, EGM Notice, and Special Resolution to alter the Name Clause in the MOA and AOA.",
        },
        {
          title: "Step 3: MGT-14 & INC-24 Filing",
          detail:
            "File Form MGT-14 (registering the Special Resolution) followed by Form INC-24 with the altered MOA/AOA on the MCA portal.",
        },
        {
          title: "Step 4: Fresh COI & Post-Change Guide",
          detail:
            "Receive the fresh Certificate of Incorporation in the new name, along with guidance to update PAN, TAN, GST, and Bank accounts.",
        },
      ],
      advantages: [
        "Protects against RUN rejection through thorough MCA and trademark pre-screening",
        "Preserves your existing CIN, incorporation date, contracts, and credit history",
        "Complete drafting of EGM notices, minutes, and altered MOA/AOA included",
        "Clear post-approval roadmap for PAN, GST, and bank name updates",
      ],
      compliance: [
        {
          title: "Statutory Conditions & Post-Approval Updates",
          points: [
            "Form MGT-14 must be filed within 30 days of passing the Special Resolution.",
            "All overdue ROC annual returns (AOC-4 / MGT-7) must be cleared before filing INC-24.",
            "Post-COI, update the company name on PAN, TAN, GST, Bank accounts, and official stationery (mentioning the former name for 2 years if required).",
          ],
        },
      ],
      timeline: [
        "2–3 working days for RUN name reservation approval",
        "3–5 working days for EGM documentation, MGT-14, and INC-24 submission",
        "10–15 working days total to receive the fresh Certificate of Incorporation",
      ],
      faqs: [
        {
          q: "Does changing the company name change the CIN or PAN number?",
          a: "No. Your Corporate Identity Number (CIN) and PAN number remain the same; only the company name linked to them is updated.",
        },
        {
          q: "Can we change our company name if our annual ROC filings are pending?",
          a: "No. As per MCA rules, a company that has defaulted in filing its annual returns (MGT-7) or financial statements (AOC-4) is not permitted to change its name until the defaults are cleared.",
        },
        {
          q: "How long is an approved RUN name valid for a name change?",
          a: "A name reserved via RUN for an existing company's name change is valid for 60 days from the date of approval.",
        },
      ],
    },
    {
      slug: "increase-authorized-capital",
      category: "MCA",
      icon: "Landmark",
      title: "Increase Authorized Capital",
      short:
        "Increase your company's authorized share capital on the MCA portal via Ordinary Resolution and Form SH-7 to enable fresh share allotments.",
      description:
        "Before a company can issue new shares to founders, angel investors, or venture funds beyond its existing limit, it must increase its Authorized Share Capital by altering its Memorandum of Association (MOA) and filing Form SH-7 with the ROC. VK Tax Consultant manages the entire process end-to-end.",
      pricing: {
        startingFrom: "₹3,499",
        billing: "one-time",
        govtFeeNote: "ROC SH-7 fee & stamp duty extra based on capital slab",
        turnaround: "5–7 working days",
      },
      features: [
        "Authorized capital slab & ROC fee / state stamp duty calculation upfront",
        "Review of Articles of Association (AOA) for capital alteration authority",
        "Drafting of Board Resolution, EGM Notice, and Ordinary Resolution",
        "Alteration of the Capital Clause in the Memorandum of Association (MOA)",
        "Filing of Form SH-7 on the MCA V3 portal and Master Data verification",
      ],
      whoFor: [
        "Startups raising angel, seed, or VC funding rounds",
        "Companies planning to issue ESOPs, bonus shares, or rights issues",
        "Growing businesses converting unsecured director loans into equity shares",
        "Companies whose paid-up capital has reached their current authorized capital ceiling",
      ],
      documents: [
        "Current Certificate of Incorporation, MOA, and AOA",
        "Details of existing and proposed Authorized Share Capital",
        "Board Resolution approving the increase and calling an EGM",
        "Ordinary Resolution passed by shareholders in the EGM",
        "Altered Memorandum of Association (MOA) reflecting the new capital",
        "DSC of the authorized Director",
      ],
      overview: [
        "Authorized Share Capital is the maximum value of shares a company is legally permitted to issue to its shareholders, as stated in Clause V of its Memorandum of Association (MOA). A company cannot allot shares exceeding this limit without formally increasing it.",
        "Under Sections 61 and 64 of the Companies Act, 2013, increasing authorized capital requires checking that the Articles of Association (AOA) permit such alteration, passing a Board Resolution to convene an Extraordinary General Meeting (EGM), and obtaining shareholder approval via an Ordinary Resolution.",
        "Within 30 days of passing the resolution, Form SH-7 must be filed with the Registrar of Companies along with the differential ROC filing fee and state-specific stamp duty. VK Tax Consultant calculates the exact government fees upfront and completes the SH-7 filing in 5–7 working days.",
      ],
      eligibility: [
        "Active Private Limited or Public Limited Company registered under the Companies Act, 2013",
        "AOA must authorize the company to increase its share capital (if not, AOA must be amended first via MGT-14)",
        "Approval of shareholders by Ordinary Resolution at a General Meeting",
        "Active DSC of an authorized Director",
      ],
      steps: [
        {
          title: "Step 1: AOA Review & Fee Estimation",
          detail:
            "Verify your AOA provisions and calculate the exact ROC SH-7 fee and state stamp duty for your target capital slab.",
        },
        {
          title: "Step 2: Board & EGM Resolutions",
          detail:
            "Draft the Board Resolution, EGM Notice, Ordinary Resolution, and altered Capital Clause of the MOA.",
        },
        {
          title: "Step 3: Form SH-7 Submission",
          detail:
            "File Form SH-7 on the MCA V3 portal with the signed resolution and altered MOA, and pay the government fees.",
        },
        {
          title: "Step 4: Master Data Confirmation",
          detail:
            "Deliver the approved SRN receipt and confirm that the increased Authorized Capital appears on MCA Master Data.",
        },
      ],
      advantages: [
        "Accurate upfront calculation of ROC slab fees and state stamp duty",
        "Enables immediate subsequent share allotment (Form PAS-3) or rights issue",
        "Avoids ₹500/day penalty (up to ₹5 lakh) for delayed Form SH-7 filing",
        "Clean, investor-ready secretarial records for due diligence",
      ],
      compliance: [
        {
          title: "30-Day Filing Rule & Stamp Duty",
          points: [
            "Form SH-7 must be filed with the ROC within 30 days of passing the Ordinary Resolution.",
            "Government fee and stamp duty depend on the differential increase in authorized capital and the state of incorporation.",
            "Late filing attracts ₹500 per day of default up to ₹5,00,000.",
          ],
        },
      ],
      timeline: [
        "1–2 working days for AOA check, fee calculation, and resolution drafting",
        "2–3 working days for EGM approval and Form SH-7 preparation",
        "5–7 working days total for ROC approval and MCA Master Data update",
      ],
      faqs: [
        {
          q: "Is a Special Resolution (MGT-14) required to increase authorized capital?",
          a: "No, increasing authorized capital only requires an Ordinary Resolution under Section 61, so Form MGT-14 is not required unless you are simultaneously amending the AOA.",
        },
        {
          q: "How is the government fee for Form SH-7 calculated?",
          a: "The ROC fee and stamp duty are calculated on the difference between the new authorized capital and the existing authorized capital, based on MCA slabs and your state's Stamp Act.",
        },
        {
          q: "Can we allot shares immediately after filing Form SH-7?",
          a: "Yes, once Form SH-7 is approved and the new Authorized Capital reflects on the MCA portal, you can proceed with share allotment and file Form PAS-3.",
        },
      ],
    },
    {
      slug: "company-winding-up",
      category: "MCA",
      icon: "Landmark",
      title: "Company Winding Up / Strike Off",
      short:
        "Fast-track voluntary closure of an inactive Private Limited, OPC, or Section 8 company under Section 248(2) via Form STK-2.",
      description:
        "If your company is no longer operating, keeping it open exposes directors to recurring annual ROC compliance costs and late penalties. Fast Track Exit (Strike Off) under Section 248(2) via Form STK-2 is the quickest legal way to close a dormant company with nil assets and liabilities.",
      pricing: {
        startingFrom: "₹6,999",
        billing: "one-time",
        govtFeeNote: "STK-2 govt fee ₹10,000 extra",
        turnaround: "15–30 days for filing",
      },
      features: [
        "Eligibility check & pre-closure compliance review (including pending AOC-4/MGT-7)",
        "Preparation of Statement of Accounts (showing nil assets & liabilities) certified by a CA",
        "Drafting of Indemnity Bond (STK-3), Affidavit (STK-4), and Board/Special Resolutions",
        "Filing of Form MGT-14 and Form STK-2 on the MCA V3 portal",
        "Tracking of ROC public notice (STK-6) and final Gazette Strike-Off order (STK-7)",
      ],
      whoFor: [
        "Inactive Private Limited Companies that have ceased operations for 2+ years or never commenced business",
        "One Person Companies (OPCs) looking to wind up operations cleanly",
        "Startups shutting down operations with zero pending debts or liabilities",
        "Founders wanting to stop recurring annual ROC and audit expenses",
      ],
      documents: [
        "Statement of Accounts showing nil assets and nil liabilities (certified by a CA, not older than 30 days)",
        "Board Resolution and Special Resolution (or consent of 75% members in paid-up capital)",
        "Indemnity Bond in Form STK-3 signed by all directors (notarized/stamped as required)",
        "Affidavit in Form STK-4 signed individually by each director",
        "Bank account closure certificate and PAN/TAN/GST surrender acknowledgment (recommended)",
        "Certificate of Incorporation, MOA, AOA, and DSC of authorized Director",
      ],
      overview: [
        "Closing an inactive company properly is just as important as incorporating one. As long as a company remains 'Active' on the MCA register, it is legally bound to file annual returns (AOC-4, MGT-7) and Income Tax returns every year—even with zero business.",
        "Under Section 248(2) of the Companies Act, 2013, a company that has extinguished all its assets and liabilities can apply for voluntary Strike Off (Fast Track Exit) by filing Form STK-2 with the Registrar of Companies, provided it has obtained shareholder consent (75% majority) and closed its bank accounts.",
        "Before filing STK-2, the company must clear any overdue ROC filings up to the financial year in which it ceased operations. VK Tax Consultant handles the CA-certified Statement of Accounts, STK-3 Indemnity Bonds, STK-4 Affidavits, MGT-14, and STK-2 filing so you achieve a clean, permanent closure.",
      ],
      eligibility: [
        "Company must have nil assets and nil liabilities (all debts and creditors settled)",
        "All corporate bank accounts must be closed prior to filing STK-2",
        "Overdue annual filings (AOC-4 / MGT-7) up to the cessation of business must be completed",
        "Company must not be facing any pending litigation, prosecution, or inspection",
      ],
      steps: [
        {
          title: "Step 1: Closure Readiness & Bank Closure",
          detail:
            "Review pending ROC/tax filings, ensure all liabilities are settled, and guide you on closing the company's bank account.",
        },
        {
          title: "Step 2: CA Statement & Director Affidavits",
          detail:
            "Prepare the CA-certified Statement of Accounts (within 30 days of filing), STK-3 Indemnity Bond, and STK-4 Affidavits.",
        },
        {
          title: "Step 3: Resolutions & MGT-14 Filing",
          detail:
            "Pass the Board and Special Resolution (75% member consent) and file Form MGT-14 with the ROC.",
        },
        {
          title: "Step 4: Form STK-2 Filing & Gazette Tracking",
          detail:
            "Submit Form STK-2 with the ₹10,000 government fee and track the ROC notice period until the final STK-7 Strike-Off order.",
        },
      ],
      advantages: [
        "Permanently stops recurring annual ROC, audit, and tax compliance costs",
        "Protects directors from future non-compliance penalties and DIN disqualification",
        "Much faster and more cost-effective than NCLT liquidation for debt-free companies",
        "Complete handling of CA certification, affidavits, indemnity bonds, and MCA V3 forms",
      ],
      compliance: [
        {
          title: "Pre-Strike Off Requirements",
          points: [
            "Form STK-2 carries a statutory government fee of ₹10,000.",
            "The Statement of Accounts must be certified by a Practising Chartered Accountant not more than 30 days before filing STK-2.",
            "After filing, the ROC publishes a public notice (STK-6) for objections before issuing the final dissolution notice (STK-7), which typically takes 3–6 months.",
          ],
        },
      ],
      timeline: [
        "5–10 working days for bank closure, CA Statement of Accounts, and notarized STK-3/STK-4",
        "5–10 working days for Special Resolution, MGT-14, and STK-2 filing",
        "15–30 days for complete filing; 3–6 months for ROC Gazette Strike-Off (STK-7)",
      ],
      faqs: [
        {
          q: "Can I close my company without filing pending AOC-4 and MGT-7 returns?",
          a: "No. MCA rules require a company to file all overdue financial statements (AOC-4) and annual returns (MGT-7) up to the end of the financial year in which it ceased to carry on business before filing Form STK-2.",
        },
        {
          q: "What if the company still has a balance in its bank account?",
          a: "All liabilities must be paid off, any remaining funds distributed/settled appropriately, and the corporate bank account must be formally closed with a bank closure letter before filing STK-2.",
        },
        {
          q: "How long does the complete strike-off process take?",
          a: "Preparing and filing Form STK-2 takes 15–30 days once documents and bank closure are ready. After filing, the ROC takes approximately 3 to 6 months to publish notices and issue the final STK-7 strike-off order.",
        },
      ],
    },
  ],
};
