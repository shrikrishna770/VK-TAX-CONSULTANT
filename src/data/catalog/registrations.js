/**
 * Registrations category service catalog for VK Tax Consultant.
 * Exports REGISTRATIONS_CATEGORY with full detail data for `/services/[slug]` pages.
 */

export const REGISTRATIONS_CATEGORY = {
  id: "registrations",
  title: "Registrations",
  icon: "BadgeCheck",
  items: [
    {
      slug: "pf-registration",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "PF Registration",
      short: "EPFO employer registration and employee UAN onboarding.",
      pricing: {
        startingFrom: "₹2,499",
        billing: "One-time professional fee",
        govtFeeNote: "No EPFO registration fee; Class 3 DSC extra if not already held",
        turnaround: "3–7 working days",
      },
      description:
        "Provident Fund (PF) Registration under the Employees' Provident Funds and Miscellaneous Provisions Act, 1952 is mandatory for establishments employing 20 or more persons and optional for smaller businesses. VK Tax Consultant manages your complete EPFO Unified Portal registration, DSC mapping, employee UAN onboarding and Establishment Code allotment.",
      features: [
        "Eligibility & threshold assessment under the EPF Act, 1952",
        "EPFO Unified Portal establishment signup & DSC registration",
        "Preparation of employee wage register & UAN onboarding data",
        "Online Form filing & follow-up with the jurisdictional EPFO office",
        "Digital PF Establishment Code Letter & login handover",
        "Guidance on monthly ECR challan & contribution structure",
      ],
      whoFor: [
        "Companies, LLPs, partnerships and proprietorships with 20+ employees",
        "Growing startups opting for voluntary PF coverage under 20 staff",
        "Factories and commercial establishments onboarding contract workers",
        "Employers seeking structured retirement & social security benefits",
      ],
      documents: [
        "PAN Card of the business entity / proprietor",
        "Certificate of Incorporation / Partnership Deed / LLP Agreement",
        "GST Registration, Shops & Establishments or Factory Licence",
        "Address proof of establishment (electricity bill, rent agreement & NOC)",
        "PAN, Aadhaar and address proof of Directors / Partners / Proprietor",
        "Cancelled cheque and current bank account details of the business",
        "Class 3 Digital Signature Certificate (DSC) of authorized signatory",
        "Employee details (name, Aadhaar, PAN, joining date, salary & bank details)",
      ],
      overview: [
        "Employees' Provident Fund (EPF) is India's primary statutory retirement and social security scheme administered by the Employees' Provident Fund Organisation (EPFO). Any factory or notified establishment employing 20 or more persons—including permanent, temporary, part-time and contract workers—must register with EPFO within one month of reaching the threshold.",
        "Under the EPF scheme, both employer and employee contribute 12% of basic wages plus dearness allowance (subject to the ₹15,000 statutory wage ceiling for mandatory coverage, or higher on voluntary basis). Once an establishment is covered under the EPF Act, it remains covered even if the headcount later drops below 20 ('Once Covered, Always Covered').",
        "Establishments with fewer than 20 employees can also opt for voluntary PF registration to strengthen employee retention and build statutory credibility. VK Tax Consultant handles end-to-end EPFO portal filing, document verification and post-registration UAN setup.",
      ],
      eligibility: [
        "Any factory or commercial establishment employing 20 or more persons must register mandatorily within 1 month.",
        "Establishments with fewer than 20 employees may apply for voluntary EPF registration with mutual consent.",
        "Permanent, temporary, casual and contract workers on the premises are counted toward the 20-employee threshold.",
        "Employees earning up to ₹15,000/month basic wages are mandatorily covered from day one of joining.",
        "The employer must possess a valid PAN, business address proof and an active Class 3 DSC.",
      ],
      steps: [
        {
          title: "Step 1: Eligibility & Document Review",
          detail: "Verify entity structure, headcount, wage structure and collect KYC, bank and establishment proofs.",
        },
        {
          title: "Step 2: EPFO Unified Portal Signup",
          detail: "Create the employer account on the EPFO Unified Portal and map the authorized signatory's Class 3 DSC.",
        },
        {
          title: "Step 3: Establishment & Activity Entry",
          detail: "Enter business constitution, NIC/activity code, date of crossing threshold and branch/factory particulars.",
        },
        {
          title: "Step 4: Employee & Wage Data Upload",
          detail: "Compile employee particulars, salary split and KYC details required for Universal Account Number (UAN) linking.",
        },
        {
          title: "Step 5: DSC Authentication & Submission",
          detail: "Upload supporting documents, digitally sign the application using DSC and generate the reference number.",
        },
        {
          title: "Step 6: EPFO Verification & Code Allotment",
          detail: "Respond to any EPFO officer queries and download the official PF Establishment Code allotment letter.",
        },
      ],
      advantages: [
        "Builds long-term retirement corpus with tax-exempt interest for employees",
        "Includes Pension (EPS) and Life Insurance (EDLI) benefits at no extra setup cost",
        "Enhances employer credibility for enterprise contracts, tenders and hiring",
        "Avoids heavy EPFO statutory penalties, damages and interest on delayed registration",
        "Employer PF contributions are deductible as a legitimate business expense",
      ],
      compliance: [
        {
          title: "Monthly & Ongoing EPF Compliance",
          points: [
            "File monthly Electronic Challan-cum-Return (ECR) and remit PF contributions by the 15th of the following month.",
            "Generate UANs for new joiners and complete Aadhaar, PAN and bank KYC seeding.",
            "Update exit dates on the EPFO portal for departing employees and maintain statutory wage registers.",
          ],
        },
      ],
      timeline: [
        "Completeness of entity KYC, address proof and bank verification",
        "Availability of an active Class 3 DSC for the authorized signatory",
        "Accuracy of employee Aadhaar, PAN and salary records",
        "Jurisdictional EPFO officer review (typically 3–7 working days)",
      ],
      faqs: [
        {
          q: "When is PF registration mandatory for a business?",
          a: "PF registration is mandatory within one month of an establishment employing 20 or more persons, including permanent, part-time and contract staff. Smaller businesses with fewer than 20 employees can register voluntarily.",
        },
        {
          q: "What happens if our employee count later falls below 20?",
          a: "Under the 'Once Covered, Always Covered' rule of the EPF Act, an establishment continues to remain under PF compliance even if the headcount subsequently drops below 20.",
        },
        {
          q: "How long does it take to get the PF Establishment Code?",
          a: "Once the application and DSC authentication are submitted on the EPFO Unified Portal, the PF Establishment Code is typically allotted within 3 to 7 working days, subject to officer verification.",
        },
        {
          q: "Is a Digital Signature Certificate (DSC) mandatory for PF registration?",
          a: "Yes. Registering and authenticating the employer's Class 3 DSC on the EPFO portal is mandatory to finalize the registration and approve employee KYC requests.",
        },
      ],
    },
    {
      slug: "esi-registration",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "ESI Registration",
      short: "ESIC registration for eligible establishments and employees.",
      pricing: {
        startingFrom: "₹1,999",
        billing: "One-time professional fee",
        govtFeeNote: "No ESIC portal registration fee",
        turnaround: "1–2 working days",
      },
      description:
        "Employees' State Insurance (ESI) Registration under the ESI Act, 1948 provides comprehensive medical, sickness, maternity and disablement benefits to workers. VK Tax Consultant handles end-to-end ESIC Form-1 filing, 17-digit Employer Code generation and employee Insurance Number onboarding.",
      features: [
        "ESIC applicability & state-wise threshold verification",
        "Complete online Form-1 preparation on the ESIC Employer Portal",
        "Document compilation & digital upload without physical office visits",
        "Generation of 17-digit ESIC Employer Code & Form C-11 registration letter",
        "Employee registration & Temporary Identity Card (TIC) guidance",
        "Support for monthly ESIC challan & contribution calculation",
      ],
      whoFor: [
        "Non-seasonal factories and commercial units with 10+ employees",
        "Shops, hotels, restaurants, hospitals and educational institutions",
        "Employers with staff earning up to ₹21,000/month (₹25,000 for PwDs)",
        "Contractors and service agencies supplying manpower to enterprises",
      ],
      documents: [
        "Certificate of Incorporation / Partnership Deed / Proprietorship proof",
        "Shops & Establishments Registration or Factory Licence",
        "PAN Card of the business entity and Directors / Partners / Proprietor",
        "GST Registration or Udyam Certificate (if applicable)",
        "Address proof of business premises (electricity/water bill & rent agreement/NOC)",
        "Cancelled cheque of the company's current bank account",
        "Employee register with names, DOB, joining date, wages and nominee details",
      ],
      overview: [
        "The Employees' State Insurance (ESI) scheme is a self-financing social security and health insurance program managed by the Employees' State Insurance Corporation (ESIC). Establishments employing 10 or more persons (20 in select states for certain categories) in ESIC-notified areas must register within 15 days of crossing the threshold.",
        "Employees drawing a monthly gross wage of up to ₹21,000 (₹25,000 for Persons with Disabilities) are covered under ESI. The current total statutory contribution is 4% of wages—3.25% contributed by the employer and 0.75% deducted from the employee.",
        "Registration is completely digital via the ESIC portal and results in a unique 17-digit Employer Code and Form C-11 registration letter. VK Tax Consultant ensures error-free filing and smooth employee IP number generation.",
      ],
      eligibility: [
        "Factories, shops, hotels, restaurants, cinemas, road transport and private medical/educational units with 10+ employees.",
        "Must be located in an ESIC-implemented / notified geographical area.",
        "Registration must be completed within 15 days of the ESI Act becoming applicable.",
        "Covers employees earning gross wages up to ₹21,000 per month (₹25,000/month for Persons with Disabilities).",
        "Establishments below the threshold may opt for voluntary registration where permitted.",
      ],
      steps: [
        {
          title: "Step 1: Threshold & Area Check",
          detail: "Confirm ESIC applicability based on your state, employee count and wage ceiling of ₹21,000/month.",
        },
        {
          title: "Step 2: ESIC Portal Signup",
          detail: "Register as a New Employer on the official ESIC portal to receive your employer login credentials.",
        },
        {
          title: "Step 3: Form-1 Application Filing",
          detail: "Enter business nature, promoter particulars, commencement date and employee wage details in Form-1.",
        },
        {
          title: "Step 4: Document Upload & Submission",
          detail: "Upload scanned entity, address and bank documents and submit the online application.",
        },
        {
          title: "Step 5: 17-Digit Code & Form C-11",
          detail: "Download the system-generated 17-digit Employer Code and Form C-11 Registration Letter.",
        },
        {
          title: "Step 6: Employee IP Onboarding",
          detail: "Register eligible employees on the ESIC portal to generate Insurance Numbers and Temporary Identity Cards.",
        },
      ],
      advantages: [
        "Full cashless medical care for employees and their dependent family members",
        "Sickness, maternity, temporary/permanent disablement and dependent cash benefits",
        "Protects employers from direct liability under the Employees' Compensation Act",
        "100% online registration with instant 17-digit Employer Code generation",
        "Employer contribution of 3.25% is an allowable business tax deduction",
      ],
      compliance: [
        {
          title: "Monthly & Half-Yearly ESIC Compliance",
          points: [
            "Deposit monthly ESIC contributions (3.25% employer + 0.75% employee) by the 15th of the next month.",
            "Maintain the statutory Accident Book, Inspection Book and Attendance/Wage Registers.",
            "Update new employee joinings and exits promptly on the ESIC portal.",
          ],
        },
      ],
      timeline: [
        "Immediate 17-digit Employer Code & Form C-11 generation upon valid portal submission",
        "Document preparation and employee data verification (1–2 working days)",
        "Employee IP number and Temporary Identity Card generation post-allotment",
      ],
      faqs: [
        {
          q: "What is the employee and salary limit for ESI registration?",
          a: "ESI registration is mandatory for establishments with 10 or more employees (20 in a few states) in notified areas, covering employees earning up to ₹21,000 per month (₹25,000/month for Persons with Disabilities).",
        },
        {
          q: "What are the current ESI contribution rates?",
          a: "The employer contributes 3.25% and the employee contributes 0.75% of the monthly wages, making a total contribution of 4%.",
        },
        {
          q: "Within how many days must an employer apply for ESI registration?",
          a: "An establishment must register under ESIC within 15 days from the date on which the ESI Act becomes applicable to it.",
        },
        {
          q: "What is Form C-11 in ESI registration?",
          a: "Form C-11 is the official registration letter generated by the ESIC portal containing your unique 17-digit Employer Code, serving as statutory proof of ESI coverage.",
        },
      ],
    },
    {
      slug: "professional-tax-registration",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "Professional Tax Registration",
      short: "State-level Professional Tax (PTEC / PTRC) registration.",
      pricing: {
        startingFrom: "₹2,499",
        billing: "One-time professional fee",
        govtFeeNote: "State enrollment/registration fees & annual PT challan extra as applicable",
        turnaround: "3–10 working days",
      },
      description:
        "Professional Tax is a state-level tax levied on professions, trades, callings and employment, capped at ₹2,500 per annum. VK Tax Consultant assists businesses, employers and self-employed professionals with both PTEC (entity/individual enrollment) and PTRC (employer deduction registration) across applicable Indian states.",
      features: [
        "Assessment of PTEC and PTRC applicability for your state",
        "Preparation of state-specific registration forms and annexures",
        "Online submission on the respective State Commercial Tax portal",
        "Coordinate challan payment, verification and query resolution",
        "Delivery of official PTEC / PTRC Registration Certificate",
        "Guidance on state salary slabs and monthly/annual return cycles",
      ],
      whoFor: [
        "Companies, LLPs and partnerships operating in PT-levying states",
        "Employers deducting Professional Tax from salaried staff (PTRC)",
        "Sole proprietors, freelancers, doctors, CAs and consultants (PTEC)",
        "Businesses opening branches in Maharashtra, Karnataka, Gujarat, WB or TN",
      ],
      documents: [
        "PAN Card of the company, firm or individual applicant",
        "Certificate of Incorporation / Partnership Deed / LLP Agreement",
        "MOA and AOA (for Private / Public Limited Companies)",
        "GST Registration Certificate (where mandated by state portal)",
        "PAN, Aadhaar and photographs of Directors / Partners / Proprietor",
        "Registered office address proof (utility bill, rent agreement & NOC)",
        "Cancelled cheque and business bank account details",
        "Employee headcount and salary slab register (for PTRC)",
      ],
      overview: [
        "Professional Tax is governed by individual State Governments under Article 276 of the Constitution of India, which caps the maximum annual tax at ₹2,500 per person. It applies in major commercial states including Maharashtra, Karnataka, West Bengal, Tamil Nadu, Gujarat, Telangana, Andhra Pradesh and Madhya Pradesh.",
        "Registration is divided into two distinct certificates: PTEC (Professional Tax Enrollment Certificate), required for businesses, directors, partners and self-employed professionals to pay tax on their own entity/profession; and PTRC (Professional Tax Registration Certificate), required for employers who deduct Professional Tax from employee salaries and remit it to the state.",
        "Because rules, slab rates, due dates and portals vary by state, non-compliance can trigger interest and daily penalties. VK Tax Consultant handles state-specific PTEC and PTRC registration and sets up your recurring filing schedule.",
      ],
      eligibility: [
        "Mandatory for Companies, LLPs, Partnerships and Proprietorships in states that levy Professional Tax.",
        "Employers hiring salaried staff above state-prescribed wage slabs must obtain PTRC.",
        "Self-employed professionals (doctors, lawyers, architects, CAs, freelancers) require PTEC.",
        "Separate registration may be required if a business has offices across multiple PT-applicable states.",
        "Note: States such as Delhi, Haryana, Rajasthan and Uttar Pradesh do not currently levy Professional Tax.",
      ],
      steps: [
        {
          title: "Step 1: State & Certificate Assessment",
          detail: "Determine whether your business requires PTEC, PTRC, or both based on state law and employee count.",
        },
        {
          title: "Step 2: Document Compilation",
          detail: "Collect entity incorporation proofs, promoter KYC, GST details, bank cheque and salary register.",
        },
        {
          title: "Step 3: State Portal Application",
          detail: "File the prescribed online application form on the State Commercial / Profession Tax portal.",
        },
        {
          title: "Step 4: Fee & Challan Payment",
          detail: "Pay any applicable state enrollment or registration fees online.",
        },
        {
          title: "Step 5: Departmental Verification",
          detail: "Respond to any state tax officer scrutiny or document clarification requests.",
        },
        {
          title: "Step 6: PTEC / PTRC Certificate Issuance",
          detail: "Download the official PTEC / PTRC registration certificate with your unique PT identification number.",
        },
      ],
      advantages: [
        "Ensures full compliance with state commercial tax and labour regulations",
        "Professional Tax paid is 100% deductible under the Income Tax Act",
        "Avoids interest, late fees and per-day penalties from state tax departments",
        "Required for corporate vendor onboarding, audits and municipal renewals",
      ],
      compliance: [
        {
          title: "Periodic PT Return & Payment Compliance",
          points: [
            "File PTRC returns monthly, quarterly or annually depending on state turnover/tax liability rules.",
            "Pay annual PTEC dues on or before the state-notified due date (e.g. 31st March or 30th April).",
            "Maintain salary deduction records and Form-16 PT deduction summaries for employees.",
          ],
        },
      ],
      timeline: [
        "State Commercial Tax portal processing speed",
        "Completeness of GST, incorporation and address proof documents",
        "Typical turnaround of 3 to 10 working days depending on the state",
      ],
      faqs: [
        {
          q: "What is the difference between PTEC and PTRC?",
          a: "PTEC (Enrollment Certificate) is for the business entity or self-employed professional to pay their own annual Professional Tax. PTRC (Registration Certificate) is for employers who deduct Professional Tax from employee salaries and deposit it with the state.",
        },
        {
          q: "What is the maximum Professional Tax payable in a year?",
          a: "Under Article 276 of the Constitution of India, Professional Tax cannot exceed ₹2,500 per person per financial year.",
        },
        {
          q: "Is Professional Tax applicable in Uttar Pradesh or Delhi?",
          a: "No. Uttar Pradesh and Delhi do not currently levy Professional Tax. However, if your company employs staff or opens a branch in states like Maharashtra, Karnataka, West Bengal, Gujarat or Tamil Nadu, you must register there.",
        },
        {
          q: "Is Professional Tax deductible from taxable income?",
          a: "Yes. Professional Tax deducted from an employee's salary is allowed as a deduction under Section 16(iii) of the Income Tax Act, and business PT is deductible as a business expense.",
        },
      ],
    },
    {
      slug: "darpan-registration",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "Darpan Registration",
      short: "NGO Darpan registration on NITI Aayog portal for trusts and societies.",
      pricing: {
        startingFrom: "₹1,499",
        billing: "One-time professional fee",
        govtFeeNote: "No NITI Aayog portal fee",
        turnaround: "3–7 working days",
      },
      description:
        "NGO Darpan Registration on the NITI Aayog portal grants a Unique Darpan ID to Trusts, Societies and Section 8 Companies in India. VK Tax Consultant manages complete profile creation, PAN/key-functionary verification and Darpan ID issuance for grant and CSR readiness.",
      features: [
        "Eligibility check & registration document verification for your NGO",
        "Account setup & OTP verification on the NITI Aayog NGO Darpan portal",
        "Mapping of key functionaries, governing body & Aadhaar/PAN records",
        "Accurate entry of operational sectors, states and funding details",
        "Submission & Unique Darpan ID certificate generation",
      ],
      whoFor: [
        "Registered Charitable Trusts under the Indian Trusts Act or state laws",
        "Registered Societies under the Societies Registration Act, 1860",
        "Non-profit Section 8 Companies under the Companies Act, 2013",
        "NGOs applying for government grants, FCRA or CSR partnerships",
      ],
      documents: [
        "Registration Certificate of the Trust, Society or Section 8 Company",
        "PAN Card of the NGO / Trust / Society",
        "Trust Deed or Memorandum of Association (MoA) & Rules/Regulations",
        "PAN and Aadhaar Cards of at least 3 key office bearers / trustees",
        "Contact details (mobile & email) of President, Secretary and Treasurer",
        "NGO bank account number, IFSC code and branch details",
        "Audited financial statements & annual activity report (if available)",
      ],
      overview: [
        "NGO Darpan is a centralized portal managed by NITI Aayog in collaboration with the National Informatics Centre (NIC) to foster transparent partnership between the Government of India and Voluntary Organizations (VOs) / NGOs. Registration generates a mandatory Unique Darpan ID.",
        "Possessing a valid Darpan ID is now a prerequisite for applying to Central and State Ministry grant-in-aid schemes, obtaining FCRA registration/renewal, and completing 12A/80G and CSR-1 filings smoothly. It establishes institutional authenticity across government departments.",
        "Incomplete or mismatched governing body PAN details are the most common reason for Darpan rejections. VK Tax Consultant verifies every trustee/member credential and delivers your Unique Darpan ID cleanly.",
      ],
      eligibility: [
        "Must be a legally registered Trust, Society or Section 8 Company in India (individuals cannot register).",
        "The organization must hold a valid PAN Card in its registered legal name.",
        "Minimum 3 governing body members / trustees with valid PAN and Aadhaar details.",
        "Active email ID and mobile number for portal OTP authentication.",
      ],
      steps: [
        {
          title: "Step 1: Verify NGO Legal & PAN Records",
          detail: "Check that the NGO registration certificate, PAN and trustee PAN/Aadhaar details match accurately.",
        },
        {
          title: "Step 2: Portal Signup & OTP Verification",
          detail: "Create an account on ngodarpan.gov.in and authenticate email and mobile via OTP.",
        },
        {
          title: "Step 3: Enter Organization & Act Details",
          detail: "Fill in registration number, registering authority, date of formation and registered address.",
        },
        {
          title: "Step 4: Add Governing Body Members",
          detail: "Enter names, designations, PAN, Aadhaar and contact details of key office bearers.",
        },
        {
          title: "Step 5: Sector & Grant Details Submission",
          detail: "Select working sectors, operational districts and submit the application for verification.",
        },
        {
          title: "Step 6: Receive Unique Darpan ID",
          detail: "Upon portal validation, download the official NGO Darpan Unique ID profile.",
        },
      ],
      advantages: [
        "Mandatory prerequisite for applying to Central & State Government grants",
        "Required for FCRA registration/renewal and key Income Tax NGO filings",
        "Enhances credibility with corporate CSR donors and institutional funders",
        "Provides real-time alerts on relevant Ministry schemes and grant windows",
      ],
      compliance: [
        {
          title: "Ongoing NGO Darpan Profile Upkeep",
          points: [
            "Update governing body / trustee changes promptly on the Darpan portal.",
            "Keep operational sectors, bank details and annual grant disclosures current to avoid profile suspension.",
          ],
        },
      ],
      timeline: [
        "Document & trustee PAN/Aadhaar verification (1–2 working days)",
        "Online submission and NITI Aayog portal validation (3–7 working days)",
        "Re-submission turnaround if any member PAN mismatch is flagged",
      ],
      faqs: [
        {
          q: "Is NGO Darpan registration mandatory for all NGOs?",
          a: "While voluntary for general operations, Darpan registration is mandatory for any Trust, Society or Section 8 Company seeking Central or State Government grants, FCRA registration, or specific CSR/ministry collaborations.",
        },
        {
          q: "Can an unregistered NGO or individual apply for Darpan ID?",
          a: "No. Only legally registered Trusts, Societies or Section 8 Companies possessing a valid organization PAN card can register on the NGO Darpan portal.",
        },
        {
          q: "Does the Darpan ID expire or require renewal?",
          a: "The Unique Darpan ID does not expire annually, but the NGO must keep its office bearer, address and grant details updated on the portal whenever changes occur.",
        },
        {
          q: "How long does it take to receive the NGO Darpan Unique ID?",
          a: "Once all member PANs and registration details are accurately submitted, the Unique ID is typically approved within 3 to 7 working days.",
        },
      ],
    },
    {
      slug: "12a-and-80g-registration",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "12A and 80G Registration",
      short: "Combined 12A tax exemption and 80G donor deduction registration for NGOs.",
      pricing: {
        startingFrom: "₹6,999",
        billing: "One-time professional fee",
        govtFeeNote: "No Income Tax Department filing fee for Form 10A/10AB",
        turnaround: "15–30 working days (provisional)",
      },
      description:
        "Combined 12A (Section 12AB) and 80G Registration under the Income Tax Act, 1961 enables NGOs to enjoy tax-exempt surplus income while offering 50% tax deductions to donors. VK Tax Consultant handles Trust Deed/MoA review, Form 10A/10AB filing and CIT (Exemption) representation.",
      features: [
        "Trust Deed / MoA object clause review for Income Tax Act compliance",
        "Combined filing of Form 10A (provisional) or Form 10AB (regular/renewal)",
        "Activity report, financial statement & attachment preparation",
        "DSC / EVC verification on the Income Tax e-filing portal",
        "Drafting replies to CIT (Exemption) notices and queries",
        "Delivery of both 12AB and 80G approval orders (Form 10AC / 10AD)",
      ],
      whoFor: [
        "Newly formed Charitable Trusts, Societies and Section 8 Companies",
        "Operational NGOs transitioning from provisional to 5-year regular status",
        "Non-profits preparing for CSR funding and high-value individual donations",
        "Existing NGOs due for 5-year renewal of 12A and 80G certificates",
      ],
      documents: [
        "Trust Deed / Society Registration Certificate / Section 8 COI with MoA & AoA",
        "PAN Card of the NGO / Trust / Society",
        "Registered office address proof (electricity bill, rent agreement & NOC)",
        "List of Trustees / Directors / Members with PAN, Aadhaar and contact details",
        "Audited financial statements for the last 3 years (if operational)",
        "Detailed activity / progress report of charitable programs conducted",
        "NGO Darpan ID & FCRA registration details (if applicable)",
        "Cancelled cheque / bank account statement of the organization",
      ],
      overview: [
        "Obtaining both Section 12A (now governed by Section 12AB) and Section 80G registrations together is the gold standard for Indian non-profits. Section 12AB exempts the NGO's surplus income from income tax, provided at least 85% of receipts are applied toward charitable or religious objectives.",
        "Simultaneously, Section 80G empowers donors—individuals, HUFs and companies—to claim a 50% tax deduction on eligible donations (made via non-cash modes above ₹2,000), making your organization far more attractive to philanthropists and corporate CSR teams.",
        "Under the current Income Tax regime, new NGOs first apply via Form 10A for a 3-year provisional registration, and later convert to a 5-year regular registration via Form 10AB. VK Tax Consultant manages both filings seamlessly and handles departmental scrutiny.",
      ],
      eligibility: [
        "Must be legally constituted as a Public Charitable Trust, Registered Society or Section 8 Company.",
        "Governing charter (Trust Deed / MoA) must specify purely charitable objects without private profit motives.",
        "No part of income or assets may be applied for the personal benefit of trustees or founders.",
        "Regular books of accounts must be maintained and audited where required.",
        "Valid PAN of the NGO and Class 3 DSC of the authorized signatory.",
      ],
      steps: [
        {
          title: "Step 1: Charter & Object Clause Audit",
          detail: "Review your Trust Deed or MoA to ensure charitable objects and dissolution clauses meet Income Tax norms.",
        },
        {
          title: "Step 2: Document & Activity Compilation",
          detail: "Prepare financial statements, activity reports, trustee KYC and self-certified incorporation proofs.",
        },
        {
          title: "Step 3: Form 10A / 10AB Filing",
          detail: "File Form 10A (for provisional 3-year status) or Form 10AB (for 5-year regular/renewal) on incometax.gov.in.",
        },
        {
          title: "Step 4: DSC / EVC Authentication",
          detail: "Verify and submit both 12A and 80G applications electronically using DSC or EVC.",
        },
        {
          title: "Step 5: CIT (Exemption) Scrutiny Support",
          detail: "Respond to any questionnaires or document verification notices issued by the Income Tax Department.",
        },
        {
          title: "Step 6: Certificate Issuance",
          detail: "Receive official registration orders in Form 10AC / Form 10AD with unique 12AB and 80G URN numbers.",
        },
      ],
      advantages: [
        "Dual benefit: 100% tax exemption for the NGO and 50% tax deduction for donors",
        "Unlocks corporate CSR funding and institutional grant eligibility",
        "Saves filing time and effort by processing both registrations concurrently",
        "Strengthens public trust, transparency and donor confidence",
      ],
      compliance: [
        {
          title: "Annual Income Tax & Donor Compliance",
          points: [
            "File annual Form 10BD donation statement and issue Form 10BE certificates to donors by 31st May.",
            "File ITR-7 annually and obtain Form 10B / 10BB audit report where income exceeds exemption threshold.",
          ],
        },
        {
          title: "Renewal & Application of Income",
          points: [
            "Apply at least 85% of annual income toward charitable objects (or file Form 9A/10 for accumulation).",
            "File Form 10AB at least 6 months prior to expiry of provisional/5-year registration.",
          ],
        },
      ],
      timeline: [
        "Provisional registration (Form 10A): typically issued within 15–30 days",
        "Regular / conversion registration (Form 10AB): up to 3–6 months depending on CIT (Exemption) scrutiny",
        "Time taken to respond to departmental clarification notices",
      ],
      faqs: [
        {
          q: "Can a newly registered NGO apply for 12A and 80G together?",
          a: "Yes. Newly formed Trusts, Societies and Section 8 Companies can apply for both 12A and 80G provisional registration concurrently using Form 10A.",
        },
        {
          q: "What is the validity of 12A and 80G registrations?",
          a: "Provisional registration under Form 10A is valid for 3 years. Regular registration and renewals granted via Form 10AB are valid for 5 years.",
        },
        {
          q: "Are cash donations eligible for 80G deduction?",
          a: "No. Cash donations exceeding ₹2,000 are not eligible for Section 80G deduction. Donors must pay via cheque, UPI, NEFT/RTGS or card.",
        },
        {
          q: "What is Form 10BD and Form 10BE?",
          a: "80G-registered NGOs must file an annual statement of donations received in Form 10BD and issue Form 10BE certificates to donors by 31st May so donors can claim deductions in their ITR.",
        },
      ],
    },
    {
      slug: "12a-registration",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "12A Registration",
      short: "Section 12A income tax exemption registration for charitable trusts and NGOs.",
      pricing: {
        startingFrom: "₹3,999",
        billing: "One-time professional fee",
        govtFeeNote: "No Income Tax Department filing fee for Form 10A/10AB",
        turnaround: "15–30 working days (provisional)",
      },
      description:
        "Section 12A (Section 12AB) Registration exempts the surplus income of Charitable Trusts, Societies and Section 8 Companies from income tax. VK Tax Consultant provides end-to-end Form 10A/10AB filing, deed review and Income Tax Exemption representation.",
      features: [
        "Review of Trust Deed / MoA for Section 12AB compliance",
        "Selection & filing of Form 10A (provisional) or Form 10AB (regular)",
        "Compilation of financials, trustee KYC and charitable activity reports",
        "Portal submission via DSC / EVC on incometax.gov.in",
        "Handling CIT (Exemption) notices and verification queries",
      ],
      whoFor: [
        "Charitable and religious Trusts seeking income tax exemption",
        "Registered Societies running educational, medical or relief programs",
        "Section 8 non-profit companies applying for tax-exempt status",
        "Existing 12A-registered NGOs due for 5-year Section 12AB renewal",
      ],
      documents: [
        "Trust Deed / Society Registration Certificate / Section 8 COI with MoA & AoA",
        "PAN Card of the Trust, Society or Section 8 Company",
        "Registered office address proof (utility bill, rent agreement & landlord NOC)",
        "List of Trustees / Governing Body Members with PAN and Aadhaar copies",
        "Audited Balance Sheet & Income-Expenditure statements (up to 3 years, if applicable)",
        "Activity note detailing past or proposed charitable programs",
        "Bank account details / cancelled cheque of the organization",
      ],
      overview: [
        "Without Section 12A/12AB registration, an NGO's surplus income (excess of receipts over expenditure) is taxed like a regular commercial entity. Registering under Section 12AB of the Income Tax Act, 1961 grants tax exemption on income applied for charitable or religious purposes.",
        "To retain the exemption, the institution must apply at least 85% of its income toward its stated charitable objects during the financial year (with options to accumulate up to 15% or file Form 10 for specific projects). Government grants and corpus donations also receive favorable tax treatment.",
        "Under the current framework, provisional registration (Form 10A) is valid for 3 years for new entities, while regular registration/renewal (Form 10AB) is valid for 5 years. VK Tax Consultant ensures accurate documentation so your application clears scrutiny smoothly.",
      ],
      eligibility: [
        "Entity must be a Charitable Trust, Registered Society or Section 8 Company.",
        "Objectives must fall under 'charitable purpose' (relief of poor, education, medical relief, yoga, environment, etc.).",
        "Must not operate for the private profit or benefit of founders, trustees or relatives.",
        "Must maintain proper books of accounts and possess a valid organization PAN.",
      ],
      steps: [
        {
          title: "Step 1: Legal Charter Verification",
          detail: "Verify that your Trust Deed or MoA contains irrevocable charitable clauses compliant with Section 12AB.",
        },
        {
          title: "Step 2: Portal Login & Form Selection",
          detail: "Log in to the Income Tax e-filing portal and select Form 10A (new/provisional) or Form 10AB (conversion/renewal).",
        },
        {
          title: "Step 3: Application & Trustee Details",
          detail: "Enter registration details, founder/trustee particulars and charitable object classifications.",
        },
        {
          title: "Step 4: Upload Supporting Documents",
          detail: "Attach self-certified PDFs of Trust Deed, PAN, address proof, financials and activity report.",
        },
        {
          title: "Step 5: DSC Verification & Scrutiny",
          detail: "Submit via DSC/EVC and address any queries raised by the Commissioner of Income Tax (Exemptions).",
        },
        {
          title: "Step 6: 12AB Order Issuance",
          detail: "Download the 12AB registration order (Form 10AC / 10AD) bearing your unique registration number.",
        },
      ],
      advantages: [
        "Exempts NGO surplus income from corporate/trust income tax",
        "Protects corpus donations and government grants from tax erosion",
        "Essential prerequisite for obtaining Section 80G and FCRA approvals",
        "Allows accumulation of up to 15% of income freely for future charitable use",
      ],
      compliance: [
        {
          title: "Section 12AB Annual & Renewal Obligations",
          points: [
            "Apply at least 85% of annual income to charitable objects and file ITR-7 every year.",
            "Obtain Form 10B / 10BB audit report from a Chartered Accountant when applicable.",
            "File Form 10AB for conversion or 5-year renewal at least 6 months before expiry.",
          ],
        },
      ],
      timeline: [
        "Form 10A provisional approval: 15–30 working days",
        "Form 10AB regular / renewal approval: 3–6 months depending on CIT scrutiny",
        "Promptness in replying to departmental verification notices",
      ],
      faqs: [
        {
          q: "What is the difference between Section 12A and Section 12AB?",
          a: "Section 12A was the original section for perpetual NGO tax exemption. Under the amended law, Section 12AB governs all fresh registrations, conversions and 5-year periodic renewals.",
        },
        {
          q: "Is 12A registration permanent?",
          a: "No. Under Section 12AB, provisional registration is valid for 3 years and regular registration is valid for 5 years, requiring timely renewal via Form 10AB.",
        },
        {
          q: "Can a newly formed trust without financial history apply for 12A?",
          a: "Yes. Newly formed trusts can apply for a 3-year provisional registration using Form 10A even before commencing full-scale activities.",
        },
        {
          q: "What happens if an NGO does not have 12A registration?",
          a: "Without 12A/12AB registration, the NGO's entire net surplus is subject to normal income tax rates, and it cannot avail 80G donor tax benefits.",
        },
      ],
    },
    {
      slug: "80g-registration",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "80G Registration",
      short: "Section 80G certification enabling tax deductions for your donors.",
      pricing: {
        startingFrom: "₹3,999",
        billing: "One-time professional fee",
        govtFeeNote: "No Income Tax Department filing fee for Form 10A/10AB",
        turnaround: "15–30 working days (provisional)",
      },
      description:
        "Section 80G Registration allows individuals, companies and HUFs to claim income tax deductions on donations made to your NGO. VK Tax Consultant handles Form 10A/10AB filing, 12AB alignment, CIT (Exemption) representation and Form 10BD/10BE compliance setup.",
      features: [
        "Eligibility check & 12AB registration alignment review",
        "Preparation & filing of Form 10A / Form 10AB for 80G approval",
        "Activity report & financial statement compilation for CIT scrutiny",
        "Follow-up on Income Tax Exemption queries and verification notices",
        "Guidance on Form 10BD annual return & Form 10BE donor certificates",
      ],
      whoFor: [
        "12A-registered Charitable Trusts, Societies and Section 8 Companies",
        "NGOs actively fundraising from individual and HUF donors",
        "Non-profits seeking Corporate Social Responsibility (CSR) grants",
        "Existing 80G-certified NGOs renewing their 5-year approval",
      ],
      documents: [
        "Trust Deed / Society Registration Certificate / Section 8 COI with MoA & AoA",
        "PAN Card of the NGO / Trust",
        "Copy of existing 12A / 12AB Registration Certificate (or concurrent application)",
        "Audited financial statements for the preceding 3 financial years",
        "Comprehensive progress report of past and ongoing charitable activities",
        "Registered office address proof (utility bill, rent agreement & NOC)",
        "Bank account details and list of trustees/members with PAN & Aadhaar",
      ],
      overview: [
        "Section 80G of the Income Tax Act, 1961 is one of the strongest fundraising catalysts for Indian NGOs. When an organization holds valid 80G certification, donors can typically deduct 50% of their donated amount from their gross taxable income (subject to qualifying limits and non-cash payment rules).",
        "To qualify, the NGO must have purely charitable objectives, maintain regular audited accounts, avoid any non-exempt business mixing, and hold (or concurrently apply for) Section 12A/12AB registration. Corporate donors also prefer 80G-certified partners for CSR initiatives.",
        "Post-approval, 80G-registered NGOs must file an annual Statement of Donations in Form 10BD and issue Form 10BE certificates to donors. VK Tax Consultant handles your 80G registration and sets up your annual donor reporting workflow.",
      ],
      eligibility: [
        "Must be a registered Public Charitable Trust, Society or Section 8 Company.",
        "Must hold valid 12A/12AB registration (or apply concurrently).",
        "Income and assets must be used exclusively for charitable purposes, not private religious or commercial benefit.",
        "Must maintain regular books of accounts and separate books if any incidental business exists.",
        "Donations above ₹2,000 must be received via non-cash banking/digital channels to qualify.",
      ],
      steps: [
        {
          title: "Step 1: Verify 12AB & Financial Readiness",
          detail: "Confirm valid 12A/12AB status, charitable objects and audited accounts.",
        },
        {
          title: "Step 2: Compile Activity & Donor Records",
          detail: "Prepare a clear summary of charitable programs, beneficiaries and utilization of funds.",
        },
        {
          title: "Step 3: File Form 10A / 10AB",
          detail: "Submit the 80G application on the Income Tax e-filing portal under Form 10A (provisional) or 10AB (regular).",
        },
        {
          title: "Step 4: Authenticate via DSC / EVC",
          detail: "Digitally sign and submit the application along with self-certified PDFs.",
        },
        {
          title: "Step 5: CIT (Exemption) Verification",
          detail: "Address any departmental queries or field verification requests from the Exemption wing.",
        },
        {
          title: "Step 6: 80G Certificate & Form 10BD Setup",
          detail: "Download the 80G approval order and configure your receipt format and Form 10BD tracking.",
        },
      ],
      advantages: [
        "Attracts more individual and corporate donors through 50% income tax deductions",
        "Boosts credibility and eligibility for CSR partnerships and grants",
        "Donors receive verifiable Form 10BE certificates reflected in AIS/26AS",
        "Demonstrates transparent financial governance to regulators and funders",
      ],
      compliance: [
        {
          title: "Mandatory Donor Reporting & Renewal",
          points: [
            "File Form 10BD annually and issue Form 10BE certificates to every donor on or before 31st May.",
            "Issue serially numbered donation receipts displaying NGO PAN and 80G URN.",
            "Renew 80G registration via Form 10AB every 5 years (or convert provisional within 6 months of commencing activities).",
          ],
        },
      ],
      timeline: [
        "Provisional 80G approval (Form 10A): 15–30 working days",
        "Regular / renewal 80G approval (Form 10AB): 3–6 months subject to CIT (Exemption) review",
        "Timely submission of clarifications if notices are issued",
      ],
      faqs: [
        {
          q: "Is 12A registration required before applying for 80G?",
          a: "Yes, 12A/12AB status is closely linked to 80G approval. You can apply for both concurrently or apply for 80G after obtaining 12A.",
        },
        {
          q: "How much tax deduction do donors get under Section 80G?",
          a: "For most registered NGOs, donors can claim a 50% deduction on the donated amount, subject to 10% of their adjusted gross total income.",
        },
        {
          q: "What is the cash donation limit under Section 80G?",
          a: "Cash donations exceeding ₹2,000 do not qualify for Section 80G tax deduction. All higher donations must be made via cheque, bank transfer, UPI or card.",
        },
        {
          q: "What happens if an NGO fails to file Form 10BD?",
          a: "Late filing of Form 10BD attracts a fee of ₹200 per day under Section 234G and potential penalty under Section 271K, and donors will not see the deduction in their AIS.",
        },
      ],
    },
    {
      slug: "digital-signature",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "Digital Signature",
      short: "Class 3 Digital Signature Certificate (DSC) issuance and renewal.",
      pricing: {
        startingFrom: "₹1,499",
        billing: "Per DSC (1–3 year validity)",
        govtFeeNote: "Certifying Authority fee included; USB crypto token extra if required",
        turnaround: "Same day – 24 hours",
      },
      description:
        "A Class 3 Digital Signature Certificate (DSC) is the highest-assurance electronic signature under the Information Technology Act, 2000, mandatory for MCA/ROC, GST, Income Tax, EPFO and e-tendering. VK Tax Consultant arranges fast Class 3 DSC issuance, Aadhaar/video KYC and FIPS USB token setup.",
      features: [
        "Individual & Organization Class 3 DSC (Signing / Signing + Encryption)",
        "Flexible 1-year, 2-year or 3-year validity options",
        "Guided Aadhaar paperless e-KYC & short video verification",
        "FIPS-compliant USB crypto token (ePass) provisioning & driver setup",
        "Portal mapping support for MCA, Income Tax, GST, EPFO & DGFT",
      ],
      whoFor: [
        "Company Directors, LLP Designated Partners & Authorized Signatories",
        "Proprietors, CAs and taxpayers filing audited ITRs & GST forms",
        "Contractors and vendors participating in GeM & government e-tenders",
        "Exporters/importers filing DGFT (IEC) and ICEGATE customs documents",
      ],
      documents: [
        "PAN Card of the applicant (mandatory)",
        "Aadhaar Card linked with an active mobile number for OTP",
        "Passport-size photograph (soft copy)",
        "Address proof (Passport, Voter ID, Driving Licence or utility bill if different)",
        "Certificate of Incorporation / Partnership Deed (for Organization DSC)",
        "Board Resolution / Authorization Letter & GST Certificate (for Organization DSC)",
      ],
      overview: [
        "A Digital Signature Certificate (DSC) is a secure cryptographic key pair issued by licensed Certifying Authorities (CAs) under the Controller of Certifying Authorities (CCA), India. Following CCA guidelines, Class 3 DSC is now the unified standard for all statutory filings, corporate approvals and high-security e-tendering.",
        "Class 3 DSCs are available in two variants: Signing-only (used for MCA/ROC, GST, Income Tax, EPFO and Trademark filings) and Signing + Encryption Combo (mandatory for government e-tenders, GeM, railways and defence procurement portals).",
        "The certificate is securely downloaded onto a password-protected FIPS-compliant USB token and can be issued for 1, 2 or 3 years. VK Tax Consultant completes paperless KYC, video verification and token download quickly with zero hassle.",
      ],
      eligibility: [
        "Any Indian citizen, director, partner, proprietor or authorized representative with valid PAN & Aadhaar.",
        "Foreign nationals / NRIs can obtain DSC with apostilled/notarized passport and address proof.",
        "Organization DSCs require valid entity registration proof and an authorization letter.",
        "Active mobile number and email ID are required for OTP and video verification.",
      ],
      steps: [
        {
          title: "Step 1: Select DSC Variant & Validity",
          detail: "Choose Individual or Organization Class 3 DSC (Signing or Combo) and 1, 2 or 3 years validity.",
        },
        {
          title: "Step 2: Submit KYC Details",
          detail: "Share PAN, Aadhaar, email, mobile number and organization documents (if applicable).",
        },
        {
          title: "Step 3: Aadhaar OTP & Video Verification",
          detail: "Complete the quick 30-second mobile/webcam video verification and OTP confirmation per CCA norms.",
        },
        {
          title: "Step 4: Certifying Authority Approval",
          detail: "The licensed Certifying Authority validates your KYC and approves the DSC application.",
        },
        {
          title: "Step 5: USB Token Download & Setup",
          detail: "Download the DSC onto a FIPS-compliant USB token and register it on MCA, GST or Income Tax portals.",
        },
      ],
      advantages: [
        "Legally equivalent to handwritten signatures under the Information Technology Act, 2000",
        "Mandatory for MCA V3 filings, company incorporation, audit reports and EPFO",
        "Tamper-proof cryptographic security protects sensitive financial & tender documents",
        "Paperless Aadhaar e-KYC enables same-day DSC issuance",
      ],
      compliance: [
        {
          title: "DSC Security & Renewal Best Practices",
          points: [
            "Keep your USB token PIN confidential and renew the DSC before its 1/2/3-year expiry to avoid filing disruptions.",
            "Re-register the renewed DSC on MCA, Income Tax, GST and EPFO portals immediately after issuance.",
          ],
        },
      ],
      timeline: [
        "Aadhaar paperless KYC & video verification (15–30 minutes)",
        "CA approval & digital certificate generation (same day / within 24 hours)",
        "Physical USB token delivery (1–3 days if a new hardware token is required)",
      ],
      faqs: [
        {
          q: "Which DSC is required for MCA, GST and Income Tax filings?",
          a: "A Class 3 Individual Signing DSC is required for MCA/ROC, Income Tax, GST and EPFO filings. For government e-tendering, a Class 3 Organization Combo (Signing + Encryption) DSC is recommended.",
        },
        {
          q: "What is the validity of a Class 3 DSC?",
          a: "Class 3 DSCs can be issued for 1 year, 2 years or 3 years. Once expired, a fresh KYC and renewal must be completed.",
        },
        {
          q: "Can I reuse my existing USB token for DSC renewal?",
          a: "Yes. If you already own a working FIPS-compliant USB token (such as ePass2003), we can download the renewed DSC onto the same token without buying a new one.",
        },
        {
          q: "Is video verification mandatory for DSC?",
          a: "Yes. Per Controller of Certifying Authorities (CCA) guidelines, a short automated or live video verification is mandatory for issuing every Class 3 DSC.",
        },
      ],
    },
    {
      slug: "udyam-registration",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "Udyam Registration",
      short: "MSME Udyam registration certificate for micro, small and medium enterprises.",
      pricing: {
        startingFrom: "₹799",
        billing: "One-time professional fee",
        govtFeeNote: "Zero government fee on udyamregistration.gov.in",
        turnaround: "1–2 working days",
      },
      description:
        "Udyam Registration is the official Government of India MSME recognition replacing the older Udyog Aadhaar system. VK Tax Consultant helps businesses select accurate NIC codes, link PAN/GST records and obtain their QR-coded Udyam Registration Certificate quickly.",
      features: [
        "MSME category assessment (Micro, Small or Medium) based on investment & turnover",
        "Accurate NIC activity code mapping for manufacturing and services",
        "Paperless Aadhaar OTP & PAN validation on udyamregistration.gov.in",
        "Integration with Income Tax & GSTIN turnover data",
        "Instant delivery of QR-coded Udyam Registration Certificate (URN)",
      ],
      whoFor: [
        "Sole proprietors, partnerships, LLPs and Private Limited Companies",
        "Manufacturers, traders, wholesalers and service providers",
        "Startups opening current bank accounts or applying for MUDRA/CGTMSE loans",
        "Suppliers seeking delayed-payment protection & tender preferences",
      ],
      documents: [
        "Aadhaar Card of proprietor / managing partner / authorized director (mobile-linked)",
        "PAN Card of the individual and/or business entity",
        "GSTIN (mandatory if business is required to register under GST)",
        "Business bank account number and IFSC code",
        "Registered office / plant address, commencement date and employee count",
        "Previous year investment & turnover figures (auto-fetched via ITR/GST)",
      ],
      overview: [
        "Udyam Registration, administered by the Ministry of Micro, Small and Medium Enterprises (MSME), provides a permanent Udyam Registration Number (URN) and a verifiable QR-coded certificate. The process is 100% online, paperless and based on self-declaration integrated with Income Tax and GST databases.",
        "Enterprises are classified on composite criteria of investment in plant & machinery/equipment and annual turnover (excluding export turnover): Micro (Investment up to ₹1 Cr, Turnover up to ₹5 Cr), Small (Investment up to ₹10 Cr, Turnover up to ₹50 Cr), and Medium (Investment up to ₹50 Cr, Turnover up to ₹250 Cr).",
        "Udyam Registration unlocks collateral-free loans under CGTMSE, lower interest rates, MSME Samadhaan protection against delayed buyer payments (mandatory 45-day payment rule under Section 43B(h) of the Income Tax Act), and 50% fee rebates on trademark and patent filings.",
      ],
      eligibility: [
        "Any manufacturing, trading or service enterprise operating as Proprietorship, Partnership, LLP, Company, HUF or Society.",
        "Must satisfy MSME composite investment (up to ₹50 Cr) and turnover (up to ₹250 Cr) ceilings.",
        "Valid Aadhaar of the authorized signatory linked to an active mobile number for OTP.",
        "Valid PAN of the business entity (and GSTIN if applicable under GST law).",
      ],
      steps: [
        {
          title: "Step 1: Aadhaar & PAN Verification",
          detail: "Validate the entrepreneur's Aadhaar via OTP and link the entity PAN on the Udyam portal.",
        },
        {
          title: "Step 2: Business & Address Entry",
          detail: "Enter enterprise name, organization type, plant/office address and date of commencement.",
        },
        {
          title: "Step 3: NIC Code & Activity Selection",
          detail: "Select the exact 2-digit, 4-digit and 5-digit NIC codes covering your manufacturing or service activities.",
        },
        {
          title: "Step 4: Bank & Financial Details",
          detail: "Input bank account details, employee count and verify auto-populated investment/turnover figures.",
        },
        {
          title: "Step 5: Final OTP & URN Generation",
          detail: "Submit the self-declaration via final Aadhaar OTP to generate your Udyam Registration Number.",
        },
        {
          title: "Step 6: Download Udyam Certificate",
          detail: "Download the official QR-coded Udyam Registration Certificate with lifetime validity.",
        },
      ],
      advantages: [
        "Priority sector lending, collateral-free CGTMSE loans and interest rate subsidies",
        "Statutory protection against delayed payments from buyers (45-day rule)",
        "50% subsidy on government fees for Trademark and Patent registrations",
        "Waiver of Earnest Money Deposit (EMD) and preference in government tenders",
        "Serves as primary business proof for opening current bank accounts",
      ],
      compliance: [
        {
          title: "Udyam Profile & Classification Upkeep",
          points: [
            "Investment and turnover figures auto-update annually from ITR and GST portals.",
            "Update the Udyam certificate promptly if you add new branches, NIC activities or change bank details.",
          ],
        },
      ],
      timeline: [
        "Document verification and NIC code mapping (same day)",
        "Aadhaar OTP & PAN-GSTIN portal validation (real-time)",
        "Udyam Registration Number (URN) & Certificate generation (1–2 working days)",
      ],
      faqs: [
        {
          q: "What are the turnover and investment limits for Udyam (MSME) Registration?",
          a: "Micro: Investment up to ₹1 Cr & Turnover up to ₹5 Cr; Small: Investment up to ₹10 Cr & Turnover up to ₹50 Cr; Medium: Investment up to ₹50 Cr & Turnover up to ₹250 Cr (export turnover is excluded).",
        },
        {
          q: "Does Udyam Registration require renewal?",
          a: "No. Udyam Registration has lifetime validity and does not require periodic renewal, though details should be updated if business activities or addresses change.",
        },
        {
          q: "Is Udyam Registration valid for traders and retailers?",
          a: "Yes. Wholesale and retail traders are eligible for Udyam Registration primarily for priority sector lending benefits.",
        },
        {
          q: "Can I get Udyam Registration without GST?",
          a: "Yes, if your business is not mandatorily required to obtain GST registration under the GST Act, you can still register under Udyam using your PAN and Aadhaar.",
        },
      ],
    },
    {
      slug: "legal-name-change",
      category: "Registrations",
      icon: "BadgeCheck",
      title: "Legal Name Change",
      short: "Gazette notification, affidavit and statutory record updates for name change.",
      pricing: {
        startingFrom: "₹3,499",
        billing: "One-time professional fee",
        govtFeeNote: "Bharatkosh Gazette fee, stamp paper & newspaper ad costs extra at actuals",
        turnaround: "30–45 days",
      },
      description:
        "Changing your legal name in India requires a structured three-step procedure: a notarized Name Change Affidavit, publication in two newspapers, and Central Gazette Notification. VK Tax Consultant drafts your affidavit, coordinates newspaper ads and handles complete Department of Publication Gazette filing.",
      features: [
        "Custom drafting of Name Change Affidavit on non-judicial stamp paper",
        "Notarization / Magistrate attestation coordination",
        "Drafting & publishing name change notices in English and vernacular dailies",
        "Complete Central Gazette application, proforma & CD preparation",
        "Post-Gazette guidance for updating PAN, Aadhaar, Passport & bank records",
      ],
      whoFor: [
        "Individuals changing names after marriage, divorce or adoption",
        "Applicants correcting spelling errors across birth, school or KYC records",
        "Individuals changing names for numerology, astrology or personal preference",
        "Parents executing a legal name change for a minor child",
      ],
      documents: [
        "Notarized Name Change Affidavit on non-judicial stamp paper",
        "Original pages of two newspapers (1 English + 1 regional) carrying the ad",
        "Prescribed Gazette Proforma in duplicate signed by applicant and 2 witnesses",
        "Digital CD containing the name change matter in MS Word format",
        "Self-attested identity & address proofs (Aadhaar, PAN, Passport or Voter ID)",
        "Two recent passport-size photographs and signed undertaking",
        "Supporting proof if applicable (Marriage Certificate, Divorce Decree or Birth Certificate)",
      ],
      overview: [
        "In India, simply using a new name informally does not make it legally valid across government databases, banks or passports. To establish an indisputable legal identity, you must complete the three-tier statutory process: Affidavit, Newspaper Publication, and Official Gazette Notification.",
        "While state gazettes exist, publishing in the Central Gazette of India (Part IV) through the Department of Publication, Ministry of Housing and Urban Affairs (Civil Lines, Delhi) is accepted nationwide by Passport Seva, UIDAI (Aadhaar), Income Tax (PAN), universities and foreign embassies.",
        "Gazette applications are frequently rejected due to formatting errors in the proforma, missing witness signatures, or improper MS Word CD text. VK Tax Consultant prepares every document accurately and tracks your Gazette publication end-to-end.",
      ],
      eligibility: [
        "Any Indian citizen above 18 years of age can apply for a name change for lawful reasons.",
        "For minors (under 18), the application must be executed by parents/legal guardians with birth proof.",
        "Must possess valid existing government ID proof (Aadhaar, PAN, Voter ID or Passport).",
        "Government employees require a Deed / Departmental NOC as per service rules.",
      ],
      steps: [
        {
          title: "Step 1: Draft & Notarize Affidavit",
          detail: "Draft the Name Change Affidavit stating old name, new name, address and reason on stamp paper and get it notarized.",
        },
        {
          title: "Step 2: Newspaper Publication",
          detail: "Publish the name change notice in two local newspapers—one English daily and one regional language daily.",
        },
        {
          title: "Step 3: Prepare Gazette Application Bundle",
          detail: "Compile the duplicate Proforma with 2 witness signatures, undertaking, MS Word CD, photos and ID proofs.",
        },
        {
          title: "Step 4: Gazette Fee & Submission",
          detail: "Pay the prescribed Bharatkosh government fee and submit the package to the Department of Publication.",
        },
        {
          title: "Step 5: Gazette Notification Publication",
          detail: "Download the official Gazette of India (Part IV) PDF copy once published online.",
        },
        {
          title: "Step 6: Update Statutory Records",
          detail: "Use the Gazette copy to update your Aadhaar, PAN, Passport, bank accounts and educational certificates.",
        },
      ],
      advantages: [
        "Central Gazette Notification is legally recognized by all Indian & foreign authorities",
        "Eliminates mismatches between Aadhaar, PAN, Passport and educational records",
        "Prevents visa, immigration, property and banking KYC rejections",
        "Expert drafting avoids Gazette office rejection and re-submission delays",
      ],
      compliance: [
        {
          title: "Post-Gazette Record Updates",
          points: [
            "Update Aadhaar first using the Gazette copy, followed by PAN (NSDL/UTIITSL), Passport and Voter ID.",
            "Submit the Gazette notification to banks, employers, EPFO, insurance providers and property registries.",
          ],
        },
      ],
      timeline: [
        "Affidavit drafting, notarization & newspaper publication (3–5 working days)",
        "Department of Publication Gazette processing & e-Gazette release (30–45 days)",
        "Subsequent Aadhaar, PAN and Passport updates (7–21 days per authority)",
      ],
      faqs: [
        {
          q: "Is Gazette notification mandatory for updating Passport and PAN?",
          a: "Yes. For a complete name change (not just minor spelling/surname addition after marriage), Passport Seva and most government departments mandatorily require an Official Gazette Notification.",
        },
        {
          q: "Can I publish the name change ad in only one newspaper?",
          a: "No. Standard Gazette rules require publication in two newspapers—typically one in a local/vernacular language and one in an English daily—and the full original newspaper pages must be submitted.",
        },
        {
          q: "How long does the Central Gazette name change process take?",
          a: "Affidavit and newspaper publication take about 3–5 working days, while Gazette verification and publication by the Department of Publication typically take 30 to 45 days.",
        },
        {
          q: "Can a minor's name be changed through Gazette?",
          a: "Yes. Parents or legal guardians can apply for a minor's name change by executing the affidavit and Gazette proforma on the child's behalf along with the birth certificate.",
        },
      ],
    },
  ],
};
