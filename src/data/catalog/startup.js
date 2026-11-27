export const STARTUP_CATEGORY = {
  id: "startup",
  title: "Startup",
  icon: "Building2",
  items: [
    {
      slug: "proprietorship",
      category: "Startup",
      icon: "Building2",
      title: "Proprietorship",
      short:
        "Register your Sole Proprietorship firm quickly with GST, Udyam, Shops & Establishments and current bank account support.",
      pricing: {
        startingFrom: "₹1,999",
        billing: "One-time professional fee",
        govtFeeNote: "No incorporation fee; Udyam & GST are free; IEC/FSSAI/state fees extra as applicable",
        turnaround: "3–7 working days",
      },
      description:
        "A Sole Proprietorship is the simplest and most popular business structure in India for solo founders, retail shops, freelancers, traders and service providers. Because a proprietorship has no separate central incorporation certificate, it is established through applicable tax and business registrations such as Udyam (MSME), GST and Shops & Establishments.",
      features: [
        "Expert registration consultation & business name check",
        "MSME Udyam registration certificate support",
        "GST registration & monthly return filing support",
        "Shops & Establishments / trade licence guidance",
        "Current bank account documentation support",
        "Income tax return (ITR) & presumptive tax assistance",
      ],
      whoFor: [
        "Retail shops, traders and local businesses",
        "Freelancers, consultants and independent professionals",
        "Online stores and e-commerce sellers",
        "Solo founders starting with minimal setup cost",
      ],
      documents: [
        "PAN Card of the proprietor (identity and tax identification)",
        "Aadhaar Card (identity verification)",
        "Passport-size photographs (applicant identification)",
        "Business address proof (verification of business location)",
        "Electricity or utility bill (address verification)",
        "Rent agreement & landlord NOC (proof of rented business premises)",
        "Property ownership document (proof of owned premises)",
        "Bank statement / cancelled cheque (supporting financial & KYC details)",
        "Business details (nature of business and activities)",
      ],
      eligibility: [
        "The applicant must be an individual legally capable of entering into business transactions.",
        "The proprietor must have a valid PAN Card.",
        "The applicant must have a suitable business address (commercial or permitted location).",
        "The business must carry out lawful activities.",
        "The proprietor must obtain the registrations and licences applicable to the business.",
        "No minimum capital requirement — you can start with any amount suitable for your business.",
      ],
      overview: [
        "A sole proprietorship is owned, managed and controlled by a single individual. The owner makes all business decisions, receives all profits and is personally responsible for business debts and losses. Unlike a private limited company or LLP, it does not have a separate legal identity from its owner.",
        "Key features include single ownership, easy setup with no separate company incorporation, full operational control, direct taxation at individual slab rates, unlimited liability, and simple ongoing management.",
        "While there is no single central incorporation certificate for a proprietorship, banks and government portals recognize the firm through applicable statutory registrations — typically Udyam Registration, GST Registration, Shops & Establishments Registration, Trade Licence, FSSAI, or Import Export Code (IEC).",
      ],
      timeline: [
        "Completeness of the submitted KYC and address documents",
        "Type of business activity and sector-specific approvals",
        "Number of registrations required (Udyam, GST, FSSAI, Shops & Establishments, etc.)",
        "Verification of the business address",
        "Processing time for individual government applications",
        "Additional clarification or departmental queries during processing",
      ],
      fees: [
        { item: "Sole proprietorship setup", fee: "No separate incorporation fee" },
        { item: "Udyam Registration", fee: "Free" },
        { item: "GST Registration", fee: "No government application fee" },
        { item: "IEC Registration", fee: "₹500" },
        { item: "FSSAI Registration", fee: "Starts at ₹100 per year (basic)" },
        { item: "Shops and Establishments Registration", fee: "Varies by state" },
        { item: "Trade Licence", fee: "Varies by location & business activity" },
      ],
      conversions: [
        {
          title: "Convert Sole Proprietorship to Private Limited Company",
          steps: [
            "Obtain Digital Signature Certificates (DSCs) for proposed directors",
            "Apply for Director Identification Numbers (DINs)",
            "Reserve the company name without trademark conflicts",
            "Prepare MOA, AOA, identity and address proofs",
            "File incorporation application and receive Certificate of Incorporation",
            "Execute business transfer agreement to move assets, liabilities and contracts",
            "Update GST, bank accounts, licences and business records",
            "Review tax implications and complete company compliance formalities",
          ],
        },
        {
          title: "Convert Sole Proprietorship to LLP (Minimum 2 Partners)",
          steps: [
            "Obtain Digital Signature Certificates (DSCs) for designated partners",
            "Obtain Designated Partner Identification Numbers (DPINs)",
            "Reserve the LLP name for approval",
            "Prepare LLP incorporation documents and registered office details",
            "File LLP incorporation application to get Certificate of Incorporation",
            "Draft and file the LLP Agreement within the prescribed time",
            "Transfer proprietorship assets, liabilities and contracts to the LLP",
            "Update GST registration, bank accounts and licences in the LLP's name",
            "Complete tax review and follow LLP accounting and annual compliance",
          ],
        },
      ],
      steps: [
        {
          title: "Step 1: Choose a Business Name",
          detail: "Select a unique trade or brand name for your proprietorship that does not conflict with existing trademarks.",
        },
        {
          title: "Step 2: Keep PAN & Aadhaar Ready",
          detail: "Ensure the proprietor has an active PAN and Aadhaar, as all registrations and tax filings are linked to the owner's PAN.",
        },
        {
          title: "Step 3: Arrange Business Address Proof",
          detail: "Prepare your electricity/utility bill and rent agreement with landlord NOC (or property ownership document).",
        },
        {
          title: "Step 4: Apply for Applicable Registrations",
          detail: "Obtain Udyam (MSME) Registration, GST Registration (if applicable), Shops & Establishments licence, or FSSAI / IEC based on your business activity.",
        },
        {
          title: "Step 5: Open a Current Bank Account",
          detail: "Submit your PAN, Aadhaar and any two business registration certificates (e.g. Udyam + GST) to open a current account in the firm's name.",
        },
        {
          title: "Step 6: Start Operations & Stay Compliant",
          detail: "Maintain proper sales, purchase and expense records and file timely GST returns and individual ITR.",
        },
      ],
      registrations: [
        { name: "GST Registration", detail: "Mandatory when turnover crosses the threshold or for inter-state / e-commerce supply." },
        { name: "Udyam Registration", detail: "Free MSME registration providing official recognition and bank KYC proof." },
        { name: "Shops & Establishments", detail: "State-level municipal registration for commercial premises." },
        { name: "Trade Licence", detail: "Local municipal permission required for specific commercial activities." },
        { name: "FSSAI Registration", detail: "Required for food manufacturing, trading, restaurants or cloud kitchens." },
        { name: "Import Export Code (IEC)", detail: "Required for importing or exporting goods and services." },
      ],
      advantages: [
        "Easy to start with no lengthy company incorporation process",
        "Low setup and ongoing compliance cost",
        "Complete control — single owner makes all business decisions",
        "Direct profits and simple personal-rate taxation",
        "Minimal public disclosure requirements",
      ],
      disadvantages: [
        "Unlimited liability — owner is personally liable for business debts",
        "Limited equity funding options compared to Pvt Ltd or LLP",
        "Business continuity is tied to the individual proprietor",
        "Cannot have multiple owners or partners",
      ],
      compliance: [
        {
          title: "Income Tax Compliance",
          points: [
            "Business income is reported in the proprietor's individual ITR (ITR-3 or ITR-4).",
            "Eligible small businesses can opt for presumptive taxation under Section 44AD / 44ADA.",
            "Pay advance tax and get a tax audit done if turnover exceeds prescribed limits.",
          ],
        },
        {
          title: "GST & Statutory Compliance",
          points: [
            "File monthly or quarterly GSTR-1 and GSTR-3B returns on time if GST registered.",
            "Issue valid GST tax invoices and reconcile input tax credit (GSTR-2B).",
            "Renew state/local licences (FSSAI, Shops & Establishments) before expiry.",
          ],
        },
      ],
      faqs: [
        {
          q: "Is sole proprietorship registration mandatory in India?",
          a: "There is no single central incorporation certificate for a sole proprietorship. However, you must obtain the registrations applicable to your business — such as Udyam, GST, Shops & Establishments, or FSSAI — which also serve as proof to open a current bank account.",
        },
        {
          q: "How long does it take to set up a sole proprietorship?",
          a: "Udyam registration can typically be completed in 1–2 working days, while GST and Shops & Establishments registrations usually take 3–7 working days depending on document verification.",
        },
        {
          q: "What are the government fees for proprietorship registration?",
          a: "There is no government fee for proprietorship incorporation itself. Udyam and GST registrations have zero government application fee, while IEC (₹500), FSSAI (from ₹100/year), and state Shops & Establishments fees vary by licence.",
        },
        {
          q: "Can a sole proprietorship be converted into a Private Limited Company or LLP later?",
          a: "Yes. As your business grows, you can incorporate a Private Limited Company or LLP and transfer the proprietorship's assets, contracts, GST and bank operations to the new entity.",
        },
      ],
    },
    {
      slug: "partnership",
      category: "Startup",
      icon: "Building2",
      title: "Partnership",
      short:
        "Partnership deed drafting, firm registration and PAN/TAN setup for co-founders.",
      pricing: {
        startingFrom: "₹3,499",
        billing: "One-time professional fee",
        govtFeeNote: "Stamp duty & state RoF registration fees extra at actuals",
        turnaround: "7–15 working days",
      },
      description:
        "A Partnership Firm is a classic, easy-to-form business structure governed by the Indian Partnership Act, 1932, ideal for two or more co-founders pooling capital and expertise. VK Tax Consultant assists with custom Partnership Deed drafting, stamp duty execution, Registrar of Firms (RoF) registration, firm PAN/TAN, GST and bank account documentation.",
      features: [
        "Custom Partnership Deed drafting with clear profit-sharing & exit clauses",
        "State Registrar of Firms (RoF) registration support",
        "Firm PAN & TAN application and current account documentation",
        "Udyam (MSME) and GST registration assistance",
        "Dedicated advisory from VK Tax Consultant in Ghaziabad",
      ],
      whoFor: [
        "Co-founders and family businesses starting together with low setup cost",
        "Traders, wholesalers, contractors and local retail ventures",
        "Professionals and service agencies sharing revenue and responsibilities",
        "Small and medium businesses not yet needing corporate equity funding",
      ],
      documents: [
        "Signed & notarized Partnership Deed on appropriate state stamp paper",
        "PAN Card and Aadhaar Card of all partners",
        "Passport-size photographs of all partners",
        "Address proof of partners (bank statement, voter ID, passport or utility bill)",
        "Proof of principal place of business (electricity or water bill)",
        "Rent agreement and landlord NOC (if business premises are rented)",
        "Property ownership document (if business premises are owned)",
      ],
      overview: [
        "A partnership firm is formed when two or more individuals agree to carry on a lawful business together and share profits and losses as defined in a written Partnership Deed. Governed by the Indian Partnership Act, 1932, it combines simple formation with shared management and pooled resources.",
        "While registration with the state Registrar of Firms (RoF) is technically optional, registering the firm is strongly recommended. Under Section 69 of the Act, an unregistered partnership firm cannot file a lawsuit against third parties or enforce contractual rights in court, nor can partners sue each other for deed disputes.",
        "Unlike a company or LLP, a partnership firm does not require annual ROC filings with the Ministry of Corporate Affairs. Once the deed is executed and firm PAN is obtained, the firm can apply for Udyam, GST and a current bank account to begin operations smoothly.",
      ],
      eligibility: [
        "Minimum of 2 partners and maximum of 20 partners (for general business activities).",
        "All partners must be at least 18 years of age and legally competent to contract.",
        "A valid written Partnership Deed must be executed on state-specific stamp paper.",
        "The firm must have a lawful business objective and a valid Indian business address.",
        "Capital contribution and profit-sharing ratios must be mutually agreed upon.",
      ],
      steps: [
        {
          title: "Step 1: Finalize Firm Name & Partner Terms",
          detail: "Choose a unique firm name and agree on capital contribution, roles, remuneration and profit-sharing ratios.",
        },
        {
          title: "Step 2: Draft & Execute Partnership Deed",
          detail: "Prepare the Partnership Deed on non-judicial stamp paper of the applicable state value and get it signed by all partners and witnesses.",
        },
        {
          title: "Step 3: Apply for Firm PAN & TAN",
          detail: "Obtain a separate PAN card in the name of the partnership firm (and TAN if TDS deduction applies).",
        },
        {
          title: "Step 4: Register with Registrar of Firms (RoF)",
          detail: "Submit Form 1 along with the certified Partnership Deed, KYC documents and prescribed state fee to obtain the Registration Certificate.",
        },
        {
          title: "Step 5: Obtain Business Licences & Bank Account",
          detail: "Apply for Udyam, GST and Shops & Establishments registration, then open a current bank account in the firm's name.",
        },
      ],
      advantages: [
        "Quick and inexpensive to establish with minimal statutory formalities",
        "Registered firms gain legal standing to enforce contracts and sue third parties",
        "Higher credibility with banks and vendors than an unregistered setup",
        "Flexible internal management without rigid board meeting rules",
        "No mandatory annual MCA/ROC filing burden",
      ],
      disadvantages: [
        "Unlimited personal liability of partners for business debts and losses",
        "No separate legal entity status distinct from the partners",
        "Unregistered firms face severe legal restrictions under Section 69",
        "Difficulty raising institutional equity or venture capital funding",
      ],
      compliance: [
        {
          title: "Income Tax & Audit Compliance",
          points: [
            "File annual Income Tax Return in Form ITR-5 regardless of profit or loss.",
            "Tax audit under Section 44AB is mandatory if turnover exceeds prescribed limits.",
            "Partner remuneration and interest are deductible subject to Section 40(b) limits.",
          ],
        },
        {
          title: "RoF & Indirect Tax Compliance",
          points: [
            "Notify the Registrar of Firms of any change in name, address, partners or profit ratio.",
            "File timely monthly or quarterly GST returns (GSTR-1, GSTR-3B) if GST registered.",
            "Deposit TDS and file quarterly TDS returns if liable to deduct tax.",
          ],
        },
      ],
      timeline: [
        "Partnership Deed drafting and execution: 1–2 working days",
        "Firm PAN & TAN allotment: 5–7 working days",
        "Registrar of Firms (RoF) registration: 7–15 working days depending on state processing",
        "GST & Udyam registration: 3–7 working days",
      ],
      faqs: [
        {
          q: "Is it mandatory to register a Partnership Firm in India?",
          a: "Registration with the Registrar of Firms is optional under the Indian Partnership Act, 1932, but strongly advised. Without registration, the firm cannot sue third parties or enforce deed rights in court.",
        },
        {
          q: "How many partners are required to form a Partnership Firm?",
          a: "A minimum of 2 partners is required, and a general partnership firm can have up to 20 partners.",
        },
        {
          q: "Does a Partnership Firm need to file annual returns with the ROC?",
          a: "No. Traditional partnership firms are governed by the state Registrar of Firms rather than the Ministry of Corporate Affairs (MCA), so they do not file ROC annual returns.",
        },
        {
          q: "Can a Partnership Firm be converted into an LLP or Private Limited Company later?",
          a: "Yes. A registered partnership firm can be converted into an LLP or Private Limited Company as the business scales and requires limited liability or external funding.",
        },
      ],
    },
    {
      slug: "one-person-company",
      category: "Startup",
      icon: "Building2",
      title: "One Person Company",
      short:
        "OPC incorporation with limited liability for solo founders.",
      pricing: {
        startingFrom: "₹6,999",
        billing: "One-time professional fee",
        govtFeeNote: "MCA stamp duty, DSC & govt filing fees extra as applicable",
        turnaround: "7–12 working days",
      },
      description:
        "A One Person Company (OPC) under the Companies Act, 2013 enables a single entrepreneur to run a corporate entity with limited liability and a separate legal identity. VK Tax Consultant manages end-to-end OPC incorporation via MCA SPICe+, including DSC, DIN, name reservation, nominee consent (INC-3), MOA, AOA, PAN and TAN.",
      features: [
        "100% single-owner corporate structure with limited liability protection",
        "MCA SPICe+ filing with integrated DIN, PAN, TAN & EPFO/ESIC",
        "Nominee appointment documentation (Form INC-3)",
        "Custom MOA and AOA drafting for solo founders",
        "Post-incorporation compliance guidance from VK Tax Consultant",
      ],
      whoFor: [
        "Solo founders wanting corporate credibility without a co-founder",
        "Consultants, IT professionals and agencies seeking limited liability",
        "E-commerce brands and service startups operating independently",
        "Proprietors upgrading to a formal corporate structure",
      ],
      documents: [
        "PAN Card of the sole member/director and the nominee",
        "Aadhaar Card, Passport, Voter ID or Driving Licence for identity proof",
        "Recent bank statement or utility bill (not older than 2 months) for address proof",
        "Passport-size photographs of the director and nominee",
        "Signed Form INC-3 consent from the nominee",
        "Registered office utility bill (electricity/gas/water bill not older than 2 months)",
        "Rent agreement and landlord NOC (or ownership deed if owned)",
      ],
      overview: [
        "Introduced by the Companies Act, 2013, a One Person Company (OPC) bridges the gap between a sole proprietorship and a private limited company. It allows a single Indian citizen to incorporate a company with a separate legal identity, perpetual succession and limited liability protection.",
        "Because an OPC has only one shareholder, it must designate a nominee at the time of incorporation who will step in as the member in the event of the owner's death or incapacity. The sole founder retains complete operational control without needing a second shareholder or boardroom consensus.",
        "OPCs enjoy higher trust with banks, enterprise clients and vendors compared to proprietorships, along with lighter compliance requirements than a full Private Limited Company. If the business grows beyond statutory thresholds, it can smoothly convert into a Private or Public Limited Company.",
      ],
      eligibility: [
        "Only a natural person who is an Indian citizen can incorporate an OPC or act as a nominee.",
        "One individual cannot incorporate more than one OPC or be a nominee in more than one OPC.",
        "A nominee must be appointed during incorporation with written consent in Form INC-3.",
        "An OPC cannot carry out non-banking financial investment activities or invest in securities of other corporates.",
        "Mandatory conversion to Private/Public Limited applies if paid-up capital exceeds ₹50 lakh or average 3-year turnover exceeds ₹2 crore.",
      ],
      steps: [
        {
          title: "Step 1: Obtain DSC & DIN",
          detail: "Apply for a Class-3 Digital Signature Certificate (DSC) for the sole director; DIN is allotted through the SPICe+ form.",
        },
        {
          title: "Step 2: Reserve Company Name",
          detail: "Submit proposed names via SPICe+ Part A ensuring uniqueness and compliance with MCA naming rules (ending with '(OPC) Private Limited').",
        },
        {
          title: "Step 3: Collect Nominee Consent (INC-3)",
          detail: "Obtain signed consent and KYC documents from the designated nominee.",
        },
        {
          title: "Step 4: Draft MOA & AOA",
          detail: "Prepare electronic Memorandum of Association (e-MOA) and Articles of Association (e-AOA) tailored to your business objects.",
        },
        {
          title: "Step 5: File SPICe+ & Receive COI",
          detail: "File SPICe+ Part B with AGILE-PRO-S to receive the Certificate of Incorporation, PAN, TAN and bank account opening support.",
        },
      ],
      advantages: [
        "Limited liability safeguards the founder's personal assets from business debts",
        "Separate legal entity with perpetual succession through the nominee structure",
        "100% ownership and fast decision-making with no co-founder disputes",
        "Stronger corporate credibility with banks, corporates and vendors",
        "Exemptions from several compliance formalities such as holding AGMs",
      ],
      disadvantages: [
        "Cannot raise venture capital or angel equity easily due to single-member restriction",
        "Mandatory conversion triggered if capital exceeds ₹50 lakh or turnover exceeds ₹2 crore",
        "Higher incorporation and annual audit costs than a sole proprietorship",
        "Must suffix '(OPC) Private Limited' to the official company name",
      ],
      compliance: [
        {
          title: "ROC & Statutory Audit Compliance",
          points: [
            "Appoint a statutory auditor (CA) within 30 days of incorporation (Form ADT-1).",
            "File annual financial statements in Form AOC-4 and simplified annual return in Form MGT-7A.",
            "Hold at least one board meeting in each half of the calendar year (with a 90-day gap), or record resolutions if single director.",
          ],
        },
        {
          title: "Tax & Director Compliance",
          points: [
            "File corporate Income Tax Return in Form ITR-6 annually even if there is no profit.",
            "Complete annual DIR-3 KYC for the director's DIN before the due date.",
            "File periodic GST and TDS returns if registered/applicable.",
          ],
        },
      ],
      timeline: [
        "DSC generation and name approval (SPICe+ Part A): 2–3 working days",
        "Document preparation, MOA/AOA & INC-3 signing: 2–3 working days",
        "MCA verification and Certificate of Incorporation: 4–7 working days",
        "Total end-to-end OPC registration: 7–12 working days",
      ],
      faqs: [
        {
          q: "Can an NRI or foreign national start a One Person Company in India?",
          a: "Only a natural person who is an Indian citizen can incorporate an OPC. Foreign nationals and corporate bodies are not eligible to form an OPC.",
        },
        {
          q: "What happens if my OPC turnover crosses ₹2 crore?",
          a: "If the paid-up share capital exceeds ₹50 lakh or average annual turnover over three consecutive financial years crosses ₹2 crore, the OPC must mandatorily convert into a Private or Public Limited Company.",
        },
        {
          q: "Is a statutory audit mandatory for an OPC?",
          a: "Yes. Every OPC must appoint a practicing Chartered Accountant as its statutory auditor and get its annual financial statements audited regardless of turnover.",
        },
        {
          q: "Can I change my OPC nominee later?",
          a: "Yes. The sole member can change the nominee at any time by giving notice to the company and filing the prescribed form with the Registrar of Companies.",
        },
      ],
    },
    {
      slug: "limited-liability-partnership",
      category: "Startup",
      icon: "Building2",
      title: "Limited Liability Partnership",
      short:
        "LLP registration, DPIN, name approval and LLP agreement filing.",
      pricing: {
        startingFrom: "₹5,999",
        billing: "One-time professional fee",
        govtFeeNote: "MCA govt fees, stamp duty & DSC charges extra at actuals",
        turnaround: "8–12 working days",
      },
      description:
        "A Limited Liability Partnership (LLP) under the LLP Act, 2008 combines the limited liability protection of a corporate entity with the operational flexibility of a partnership. VK Tax Consultant handles complete LLP incorporation via MCA FiLLiP, including DSC, DPIN, RUN-LLP name reservation, LLP Agreement drafting and Form 3 filing.",
      features: [
        "MCA FiLLiP incorporation filing with DPIN, PAN & TAN allotment",
        "RUN-LLP name availability check and reservation",
        "Custom LLP Agreement drafting and Form 3 filing within 30 days",
        "Digital Signature Certificates (DSC) for designated partners",
        "Ongoing Form 8 & Form 11 compliance support by VK Tax Consultant",
      ],
      whoFor: [
        "Professional services firms (CAs, architects, consultants, law & tech agencies)",
        "Co-founders wanting limited liability without heavy company compliance",
        "Family businesses and SMEs upgrading from traditional partnerships",
        "Joint ventures and bootstrapped startups not seeking VC equity",
      ],
      documents: [
        "PAN Card of all proposed partners and designated partners",
        "Aadhaar Card, Passport, Voter ID or Driving Licence for identity proof",
        "Recent bank statement or utility bill (not older than 2 months) for address proof",
        "Passport-size photographs of all partners",
        "Registered office utility bill (electricity/gas/water bill not older than 2 months)",
        "Rent agreement and landlord NOC (or property ownership proof)",
        "Executed LLP Agreement (filed via Form 3 post-incorporation)",
      ],
      overview: [
        "Regulated by the Ministry of Corporate Affairs (MCA) under the Limited Liability Partnership Act, 2008, an LLP is a separate legal entity where each partner's liability is limited to their agreed contribution. One partner is not personally liable for another partner's misconduct or negligence.",
        "An LLP offers perpetual succession, meaning changes in partners do not affect its legal existence. Internal rights, duties, capital contributions and profit-sharing ratios are governed flexibly by a mutually drafted LLP Agreement rather than rigid statutory articles.",
        "Unlike a Private Limited Company, an LLP has lower annual compliance costs and does not require a mandatory statutory audit unless its annual turnover exceeds ₹40 lakh or total partner contribution exceeds ₹25 lakh.",
      ],
      eligibility: [
        "Minimum of 2 partners required; there is no upper limit on the maximum number of partners.",
        "At least 2 individuals must be appointed as Designated Partners, and at least one must be an Indian resident.",
        "Both individuals and corporate bodies can be partners, though Designated Partners must be individuals.",
        "No minimum capital contribution is required — an LLP can be started with any agreed amount.",
        "A physical registered office address in India is mandatory.",
      ],
      steps: [
        {
          title: "Step 1: Obtain DSC for Designated Partners",
          detail: "Procure Class-3 Digital Signature Certificates for all proposed designated partners to sign MCA e-forms.",
        },
        {
          title: "Step 2: Reserve LLP Name (RUN-LLP)",
          detail: "Check name availability on the MCA portal and apply for name reservation ending with 'LLP'.",
        },
        {
          title: "Step 3: File FiLLiP Incorporation Form",
          detail: "Submit the integrated FiLLiP form with partner KYC, DPIN request, registered office proof and subscriber sheet.",
        },
        {
          title: "Step 4: Receive COI, PAN & TAN",
          detail: "Upon MCA approval, receive the Certificate of Incorporation along with the LLP's PAN and TAN.",
        },
        {
          title: "Step 5: Execute & File LLP Agreement (Form 3)",
          detail: "Draft the LLP Agreement on stamp paper and file Form 3 with the ROC within 30 days of incorporation.",
        },
      ],
      advantages: [
        "Limited liability protects partners' personal assets from business debts",
        "Separate legal entity with perpetual succession regardless of partner changes",
        "No statutory audit required until turnover exceeds ₹40 lakh or contribution exceeds ₹25 lakh",
        "Flexible profit-sharing and governance via the LLP Agreement",
        "Lower ongoing compliance burden compared to a Private Limited Company",
      ],
      disadvantages: [
        "Cannot issue equity shares, making it unsuitable for VC or angel funding",
        "Mandatory annual filings (Form 8 & Form 11) apply even with zero business activity",
        "Heavy daily penalties apply for delayed ROC annual filings",
        "Higher setup cost than a traditional partnership firm",
      ],
      compliance: [
        {
          title: "MCA / ROC Annual Filings",
          points: [
            "File Annual Return (Form 11) within 60 days of the financial year close (by May 30).",
            "File Statement of Account & Solvency (Form 8) within 30 days of six months from year-end (by October 30).",
            "Get accounts audited by a CA only if turnover exceeds ₹40 lakh or contribution exceeds ₹25 lakh.",
          ],
        },
        {
          title: "Income Tax & GST Compliance",
          points: [
            "File annual Income Tax Return in Form ITR-5.",
            "File periodic GST returns and TDS returns if registered/applicable.",
            "Maintain proper books of accounts at the registered office.",
          ],
        },
      ],
      timeline: [
        "DSC generation and RUN-LLP name reservation: 2–3 working days",
        "FiLLiP preparation and MCA processing: 5–7 working days",
        "LLP Agreement drafting and Form 3 filing: 2–3 working days post-COI",
        "Total end-to-end LLP registration: 8–12 working days",
      ],
      faqs: [
        {
          q: "Is a statutory audit mandatory for an LLP every year?",
          a: "No. An LLP requires a statutory audit only if its annual turnover exceeds ₹40 lakh or total partner contribution exceeds ₹25 lakh.",
        },
        {
          q: "What happens if Form 3 (LLP Agreement) is not filed within 30 days?",
          a: "Filing Form 3 beyond 30 days of incorporation attracts a daily additional government late fee of ₹100 per day with no upper cap, so timely filing is critical.",
        },
        {
          q: "Can a Private Limited Company or foreign entity be a partner in an LLP?",
          a: "Yes, a body corporate can be a partner in an LLP, provided at least two individuals act as Designated Partners and at least one is a resident of India.",
        },
        {
          q: "Can an LLP be converted into a Private Limited Company later?",
          a: "Yes, an LLP can be converted into a Private Limited Company under the Companies Act, 2013 if you later plan to raise venture capital or issue ESOPs.",
        },
      ],
    },
    {
      slug: "private-limited-company",
      category: "Startup",
      icon: "Building2",
      title: "Private Limited Company",
      short:
        "Complete Pvt Ltd incorporation with DIN, DSC, MOA, AOA, PAN and TAN.",
      pricing: {
        startingFrom: "₹7,999",
        billing: "One-time professional fee",
        govtFeeNote: "MCA stamp duty, govt fees & DSC charges extra as applicable",
        turnaround: "7–10 working days",
      },
      description:
        "A Private Limited Company under the Companies Act, 2013 is India's most trusted corporate structure for scalable startups, tech ventures and growing businesses. VK Tax Consultant handles complete SPICe+ incorporation, including DSC, DIN, name approval, MOA, AOA, PAN, TAN, GST and post-incorporation compliance setup.",
      features: [
        "Complete MCA SPICe+ incorporation with Certificate of Incorporation, PAN & TAN",
        "Digital Signature Certificates (DSC) & DIN allotment for directors",
        "Custom e-MOA (INC-33) and e-AOA (INC-34) drafting",
        "Integrated AGILE-PRO-S filing for GST, EPFO, ESIC & bank account",
        "Startup India, auditor appointment (ADT-1) & INC-20A support from VK Tax Consultant",
      ],
      whoFor: [
        "High-growth startups planning to raise angel or venture capital funding",
        "Tech companies, SaaS products and e-commerce brands issuing ESOPs",
        "Manufacturing, trading and service businesses seeking strong corporate credibility",
        "Founders wanting limited liability and easy share transferability",
      ],
      documents: [
        "PAN Card of all proposed directors and shareholders (Passport for foreign nationals)",
        "Aadhaar Card, Voter ID, Passport or Driving Licence for identity proof",
        "Recent bank statement or utility bill (not older than 2 months) for address proof",
        "Passport-size photographs of all directors and subscribers",
        "Registered office utility bill (electricity or gas bill not older than 2 months)",
        "Rent agreement and landlord NOC (or sale deed/property tax receipt if owned)",
      ],
      overview: [
        "Incorporated under the Companies Act, 2013 and regulated by the Ministry of Corporate Affairs (MCA), a Private Limited Company is a separate legal entity with perpetual succession. Shareholders' personal assets are protected, as their liability is strictly limited to the unpaid value of shares they hold.",
        "It is the preferred vehicle for institutional investors, venture capitalists and banks because ownership is divided into transferable shares and governance follows transparent statutory standards. Companies can also offer Employee Stock Option Plans (ESOPs) to attract top talent.",
        "Registration is completed online through the MCA's integrated SPICe+ portal, which simultaneously processes name reservation, DIN allotment, incorporation, PAN, TAN, EPFO, ESIC and bank account opening.",
      ],
      eligibility: [
        "Minimum of 2 directors and maximum of 15 directors (all must be natural persons aged 18+).",
        "At least one director must be an Indian resident (stayed in India for 182+ days in the previous calendar year).",
        "Minimum of 2 shareholders and maximum of 200 shareholders (individuals or corporate bodies).",
        "No minimum paid-up capital requirement; authorized capital can be chosen as needed.",
        "A physical registered office address in India is mandatory.",
      ],
      steps: [
        {
          title: "Step 1: Obtain DSC for Directors",
          detail: "Procure Class-3 Digital Signature Certificates for all proposed directors and subscribers.",
        },
        {
          title: "Step 2: Reserve Company Name (SPICe+ Part A)",
          detail: "Check MCA name and trademark availability and reserve a unique name ending with 'Private Limited'.",
        },
        {
          title: "Step 3: Draft e-MOA & e-AOA",
          detail: "Prepare Form INC-33 (Memorandum of Association) and Form INC-34 (Articles of Association) defining business objects and internal rules.",
        },
        {
          title: "Step 4: File SPICe+ Part B & AGILE-PRO-S",
          detail: "Submit incorporation forms with KYC, DIN application, capital structure and optional GST/EPFO/ESIC registrations.",
        },
        {
          title: "Step 5: Receive COI, PAN & TAN",
          detail: "Obtain Certificate of Incorporation, CIN, PAN and TAN from MCA.",
        },
        {
          title: "Step 6: Post-Incorporation Setup (INC-20A & ADT-1)",
          detail: "Open the corporate bank account, deposit subscription capital, file Commencement of Business (INC-20A) within 180 days and appoint the auditor (ADT-1) within 30 days.",
        },
      ],
      advantages: [
        "Limited liability shields directors' and shareholders' personal wealth",
        "Preferred structure for angel investors, VCs, PE funds and bank credit",
        "Separate legal identity with perpetual succession and easy share transferability",
        "Eligible for Startup India DPIIT recognition and tax benefits",
        "Ability to issue ESOPs to attract and retain key employees",
      ],
      disadvantages: [
        "Higher ongoing statutory compliance, board meeting and audit requirements",
        "Financial statements and annual returns are publicly accessible on the MCA portal",
        "Higher setup and annual maintenance cost than proprietorships or LLPs",
        "More formal and time-consuming closure/winding-up process",
      ],
      compliance: [
        {
          title: "ROC & Corporate Governance Compliance",
          points: [
            "Appoint first statutory auditor within 30 days (Form ADT-1) and file INC-20A within 180 days.",
            "Hold at least 4 Board Meetings per year (max 120-day gap) and 1 Annual General Meeting (AGM).",
            "File annual financial statements (Form AOC-4), annual return (Form MGT-7/MGT-7A) and DIR-3 KYC.",
          ],
        },
        {
          title: "Income Tax & Indirect Tax Compliance",
          points: [
            "Conduct mandatory annual statutory audit by a practicing Chartered Accountant.",
            "File corporate Income Tax Return (Form ITR-6) every year irrespective of profit or loss.",
            "File periodic GST returns and TDS returns as applicable.",
          ],
        },
      ],
      timeline: [
        "DSC generation and name reservation (SPICe+ Part A): 2–3 working days",
        "MOA/AOA drafting and SPICe+ Part B submission: 2–3 working days",
        "MCA scrutiny and Certificate of Incorporation: 3–5 working days",
        "Total end-to-end Private Limited registration: 7–10 working days",
      ],
      faqs: [
        {
          q: "What is the minimum capital required to start a Private Limited Company?",
          a: "There is no minimum paid-up capital requirement under the Companies Act, 2013. You can incorporate with any nominal capital, such as ₹10,000 or ₹1,00,000.",
        },
        {
          q: "Can a salaried employee become a director in a Private Limited Company?",
          a: "Yes, a salaried person can be a director or shareholder unless their employment contract explicitly prohibits holding a directorship.",
        },
        {
          q: "Is a physical office required for Private Limited registration?",
          a: "Yes, a physical address in India is required as the registered office for MCA correspondence. A residential address with utility bill and owner NOC is also permitted.",
        },
        {
          q: "What is Form INC-20A after incorporation?",
          a: "Form INC-20A is the Declaration for Commencement of Business, which must be filed within 180 days of incorporation after shareholders deposit their subscribed share capital into the company's bank account.",
        },
      ],
    },
    {
      slug: "section-8-company",
      category: "Startup",
      icon: "Building2",
      title: "Section 8 Company",
      short:
        "Non-profit company registration under Section 8 of the Companies Act.",
      pricing: {
        startingFrom: "₹9,999",
        billing: "One-time professional fee",
        govtFeeNote: "MCA licence, govt fees & DSC charges extra as applicable",
        turnaround: "12–20 working days",
      },
      description:
        "A Section 8 Company under the Companies Act, 2013 is the most credible legal structure in India for non-profit organizations (NPOs) working in education, social welfare, healthcare, arts, science, sports or environmental protection. VK Tax Consultant handles end-to-end Section 8 licensing, MCA incorporation, NGO Darpan and 12AB/80G tax exemption setup.",
      features: [
        "Central Government / ROC Section 8 licence (Form INC-12) & SPICe+ filing",
        "Specialized non-profit MOA and AOA drafting",
        "3-year projected income & expenditure statement preparation",
        "DSC, DIN, PAN and TAN allotment for promoters and directors",
        "Guidance on 12AB, 80G & NGO Darpan registrations by VK Tax Consultant",
      ],
      whoFor: [
        "Charitable foundations, educational initiatives and healthcare NGOs",
        "Social enterprises reinvesting 100% of surplus into social causes",
        "CSR-funded non-profits seeking high corporate and institutional trust",
        "Research, sports, arts and environmental conservation organizations",
      ],
      documents: [
        "PAN Card and Aadhaar Card of all proposed directors and promoters",
        "Address proof of directors (bank statement, passport, voter ID or utility bill)",
        "Passport-size photographs of all directors",
        "Registered office utility bill (electricity/gas/water bill not older than 2 months)",
        "Rent agreement and landlord NOC (or ownership deed if premises are owned)",
        "Statement of estimated annual income and expenditure for the next 3 years",
        "Declaration by directors and practising CA/CS/Advocate (INC-14 & INC-15)",
      ],
      overview: [
        "Registered under Section 8 of the Companies Act, 2013, a Section 8 Company is established strictly to promote charitable or social objectives such as commerce, art, science, sports, education, research, social welfare, religion or environmental protection. Any profits or surplus must be reinvested solely into promoting these objectives.",
        "Unlike Trusts or Societies, Section 8 Companies are regulated centrally by the Ministry of Corporate Affairs (MCA), giving them the highest level of transparency, governance and credibility among CSR donors, government bodies and international grantmakers. They are also exempt from adding 'Private Limited' or 'Limited' to their name.",
        "Members enjoy limited liability protection and perpetual succession. Once incorporated, a Section 8 Company can apply for Section 12AB and 80G registrations under the Income Tax Act as well as NITI Aayog's NGO Darpan portal.",
      ],
      eligibility: [
        "Primary objective must be non-profit promotion of charitable, educational, social, scientific or environmental causes.",
        "Prohibition on distributing dividends or profits to members; all surplus must be applied to core objects.",
        "Minimum of 2 directors required (for private-style structure) or 3 directors (for public-style structure).",
        "At least one director must be an Indian resident.",
        "No minimum paid-up capital requirement.",
      ],
      steps: [
        {
          title: "Step 1: Obtain DSC & Reserve Name",
          detail: "Acquire Class-3 DSCs for directors and reserve a suitable non-profit name (e.g., ending with Foundation, Association or Forum) via SPICe+ Part A.",
        },
        {
          title: "Step 2: Draft Non-Profit MOA, AOA & Projections",
          detail: "Prepare Section 8 specific MOA/AOA, declarations (INC-14/INC-15) and 3-year income-expenditure projections.",
        },
        {
          title: "Step 3: Apply for Section 8 Licence & Incorporation",
          detail: "Submit SPICe+ integrated forms along with licence application (INC-12) to the Registrar of Companies.",
        },
        {
          title: "Step 4: Receive Licence & Certificate of Incorporation",
          detail: "Upon approval, obtain the Section 8 Licence, Certificate of Incorporation, PAN and TAN.",
        },
        {
          title: "Step 5: Apply for 12AB, 80G & NGO Darpan",
          detail: "Open the NGO bank account and apply for Income Tax 12AB/80G exemptions and NITI Aayog NGO Darpan registration.",
        },
      ],
      advantages: [
        "Highest credibility among CSR partners, donors and government grant agencies",
        "Exempt from using 'Limited' or 'Private Limited' suffix in the organization name",
        "Eligible for Income Tax exemptions (12AB) and donor tax deductions (80G)",
        "Limited liability protection and perpetual succession",
        "No minimum paid-up capital requirement",
      ],
      disadvantages: [
        "Strict prohibition on distributing profits or dividends to founders/members",
        "Higher incorporation and annual MCA compliance cost than Trusts or Societies",
        "Two-stage regulatory approval involving a Section 8 licence",
        "On winding up, remaining assets must be transferred to another Section 8 entity or government fund",
      ],
      compliance: [
        {
          title: "MCA & Statutory Audit Compliance",
          points: [
            "Appoint a statutory auditor within 30 days of incorporation and conduct mandatory annual audits.",
            "File annual financial statements (Form AOC-4) and annual return (Form MGT-7) with the ROC.",
            "Hold at least two Board Meetings per year and an Annual General Meeting (AGM).",
          ],
        },
        {
          title: "Income Tax & NGO Compliance",
          points: [
            "File annual Income Tax Return in Form ITR-7 to maintain charitable exemptions.",
            "File Form 10BD (statement of donations) and issue Form 10BE certificates for 80G donors.",
            "Maintain NGO Darpan and CSR-1 registrations where applicable for grants and CSR funding.",
          ],
        },
      ],
      timeline: [
        "DSC generation and name reservation: 2–4 working days",
        "MOA, AOA and 3-year financial projection drafting: 3–4 working days",
        "MCA / ROC review and Section 8 Licence + COI issuance: 7–12 working days",
        "Total end-to-end Section 8 registration: 12–20 working days",
      ],
      faqs: [
        {
          q: "Can founders take a salary from a Section 8 Company?",
          a: "Founders cannot take dividends or profit shares. However, directors or employees who actively work for the organization may receive reasonable remuneration for genuine services rendered, subject to Income Tax and Companies Act rules.",
        },
        {
          q: "Does a Section 8 Company automatically get 12AB and 80G tax exemptions?",
          a: "No. After incorporation, the Section 8 Company must separately apply to the Income Tax Department for Section 12AB (tax exemption) and Section 80G (donor deduction) registrations.",
        },
        {
          q: "Is a Section 8 Company better than a Trust or Society for CSR funding?",
          a: "Yes. Corporate CSR committees generally prefer Section 8 Companies because they are centrally regulated by the MCA with strict audit and public disclosure standards.",
        },
        {
          q: "Can a Section 8 Company receive foreign donations?",
          a: "To receive foreign contributions, a Section 8 Company must obtain prior permission or registration under FCRA (Foreign Contribution Regulation Act) from the Ministry of Home Affairs.",
        },
      ],
    },
    {
      slug: "trust-registration",
      category: "Startup",
      icon: "Building2",
      title: "Trust Registration",
      short:
        "Charitable or private trust deed drafting and registration.",
      pricing: {
        startingFrom: "₹5,999",
        billing: "One-time professional fee",
        govtFeeNote: "Non-judicial stamp paper & Sub-Registrar fees extra at actuals",
        turnaround: "7–15 working days",
      },
      description:
        "Trust Registration is a simple, widely recognized legal route for charitable organizations, religious institutions, educational bodies and family asset management. VK Tax Consultant assists with drafting a legally sound Trust Deed, stamp duty valuation, Sub-Registrar registration, Trust PAN, bank account setup and 12AB/80G filings.",
      features: [
        "Custom Charitable or Private Trust Deed drafting",
        "Sub-Registrar office registration coordination",
        "Trust PAN & TAN application and bank account documentation",
        "Advisory on settlor, trustee and beneficiary clauses",
        "12AB, 80G & NGO Darpan support from VK Tax Consultant",
      ],
      whoFor: [
        "Charitable, educational, medical and religious institutions",
        "Philanthropists and community groups launching social welfare initiatives",
        "Families setting up private trusts for estate and succession planning",
        "Founders seeking a low-cost non-profit structure with minimal annual MCA overhead",
      ],
      documents: [
        "Trust Deed drafted on non-judicial stamp paper of appropriate state value",
        "PAN Card and Aadhaar Card of the Settlor and all Trustees",
        "Passport-size photographs of Settlor, Trustees and two witnesses",
        "Address proof of Settlor and Trustees",
        "Registered office proof (electricity/water bill) and rent agreement with landlord NOC",
        "Details of initial corpus fund or trust property transferred",
      ],
      overview: [
        "A Trust is a fiduciary arrangement where a Settlor transfers property or initial corpus funds to Trustees to hold and manage for the benefit of specified Beneficiaries or the general public. Private trusts are governed by the Indian Trusts Act, 1882, while public charitable trusts are governed by general law and state-specific public trust acts.",
        "Trust registration is faster and more economical than incorporating a Section 8 Company, with fewer ongoing corporate filings. The Trust Deed serves as the foundational charter detailing the trust's objectives, trustee powers, appointment/removal rules and asset management.",
        "Once registered with the local Sub-Registrar, a charitable trust can obtain its own PAN, open a dedicated bank account and apply for Section 12AB tax exemption, 80G donor deduction benefits and NGO Darpan registration.",
      ],
      eligibility: [
        "Settlor must be an adult of sound mind, legally competent to contract and owning transferable property/corpus.",
        "A minimum of 2 trustees is generally required (no statutory upper limit unless specified in the deed).",
        "Beneficiaries must be clearly identified (for a private trust) or defined as the general public/section of public (for a charitable trust).",
        "The trust's objectives must be lawful and non-profit in the case of charitable trusts.",
        "A valid Indian address is required as the trust's registered office.",
      ],
      steps: [
        {
          title: "Step 1: Finalize Trust Name, Objects & Trustees",
          detail: "Decide the trust's name, charitable or private objectives, initial corpus amount and board of trustees.",
        },
        {
          title: "Step 2: Draft the Trust Deed",
          detail: "Prepare a comprehensive Trust Deed on state-specific non-judicial stamp paper covering governance, powers and dissolution clauses.",
        },
        {
          title: "Step 3: Execute & Register at Sub-Registrar Office",
          detail: "Settlor, trustees and two witnesses appear before the local Sub-Registrar with KYC documents to register the Trust Deed.",
        },
        {
          title: "Step 4: Apply for Trust PAN & Bank Account",
          detail: "Obtain the Trust's PAN card and open a current bank account in the name of the Trust.",
        },
        {
          title: "Step 5: Apply for 12AB, 80G & Darpan (For Charitable Trusts)",
          detail: "Register on NGO Darpan and apply for Income Tax 12AB and 80G certificates to enable tax exemptions and donor deductions.",
        },
      ],
      advantages: [
        "Simple and cost-effective setup compared to Section 8 Companies",
        "Eligible for 12AB income tax exemption and 80G donor tax benefits",
        "Perpetual existence unaffected by changes in trustees",
        "Minimal annual statutory filings with no MCA/ROC compliance burden",
        "Strong asset protection under a dedicated fiduciary legal structure",
      ],
      disadvantages: [
        "Irrevocable trust deeds are difficult to amend once registered",
        "Slightly lower corporate/CSR perception compared to a Section 8 Company",
        "Trustees bear strict fiduciary accountability for fund management",
        "State-specific stamp duty and Sub-Registrar procedures vary across India",
      ],
      compliance: [
        {
          title: "Income Tax & Audit Compliance",
          points: [
            "File annual Income Tax Return in Form ITR-7 to claim exemptions under Sections 11 and 12.",
            "Get annual accounts audited by a CA (Form 10B/10BB) if total income exceeds the basic exemption limit.",
            "File Form 10BD and issue Form 10BE certificates for 80G donations received.",
          ],
        },
        {
          title: "Internal Governance & Statutory Compliance",
          points: [
            "Maintain proper books of accounts, donation receipts and asset registers.",
            "Record minutes of regular Trustee Board meetings and resolutions.",
            "File TDS returns and renew 12AB/80G registrations within prescribed timelines.",
          ],
        },
      ],
      timeline: [
        "Trust Deed drafting and stamp paper arrangement: 2–3 working days",
        "Sub-Registrar appointment and deed registration: 3–7 working days",
        "Trust PAN card allotment: 5–7 working days",
        "Total end-to-end Trust registration: 7–15 working days",
      ],
      faqs: [
        {
          q: "How many trustees are required to register a Trust in India?",
          a: "A minimum of 2 trustees is generally required to register a Trust, along with 1 Settlor (author of the trust) and 2 witnesses.",
        },
        {
          q: "What is the difference between a Public Charitable Trust and a Private Trust?",
          a: "A Public Charitable Trust is created for the welfare of the general public (education, healthcare, poverty relief) and can claim 12AB/80G tax exemptions, whereas a Private Trust benefits specific named individuals or family members.",
        },
        {
          q: "Is physical presence required at the Sub-Registrar office?",
          a: "Yes, in most states the Settlor (and in some jurisdictions, trustees and witnesses) must appear in person at the local Sub-Registrar office for biometric verification and execution.",
        },
        {
          q: "Can a Trust receive government grants and CSR funds?",
          a: "Yes. Registered charitable trusts with active 12AB, 80G, NGO Darpan and CSR-1 registrations can apply for government grants and corporate CSR funding.",
        },
      ],
    },
    {
      slug: "public-limited-company",
      category: "Startup",
      icon: "Building2",
      title: "Public Limited Company",
      short:
        "Public limited company incorporation and statutory compliance setup.",
      pricing: {
        startingFrom: "₹14,999",
        billing: "One-time professional fee",
        govtFeeNote: "MCA govt fees, stamp duty & DSC charges extra as applicable",
        turnaround: "10–15 working days",
      },
      description:
        "A Public Limited Company under the Companies Act, 2013 is designed for large-scale enterprises seeking to raise capital from the general public, issue shares freely or list on stock exchanges (NSE/BSE). VK Tax Consultant provides end-to-end incorporation support via MCA SPICe+, including DSC, DIN, MOA, AOA, PAN, TAN and commencement of business.",
      features: [
        "Complete MCA SPICe+ incorporation for 3+ directors and 7+ shareholders",
        "Name reservation ending with 'Limited' and trademark conflict check",
        "Comprehensive e-MOA and e-AOA drafting for public companies",
        "DSC, DIN, PAN, TAN and Commencement of Business (INC-20A) filing",
        "Corporate governance and statutory compliance advisory by VK Tax Consultant",
      ],
      whoFor: [
        "Large-scale manufacturing, infrastructure and financial enterprises",
        "High-growth companies planning an IPO or stock exchange listing",
        "Businesses raising capital from a wide base of public or institutional investors",
        "Established private companies converting to access public capital markets",
      ],
      documents: [
        "PAN Card of all proposed directors and shareholders (minimum 3 directors, 7 shareholders)",
        "Aadhaar Card, Passport, Voter ID or Driving Licence for identity proof",
        "Recent bank statement or utility bill (not older than 2 months) for address proof",
        "Passport-size photographs of all directors and subscribers",
        "Registered office utility bill (electricity/gas/water bill not older than 2 months)",
        "Rent agreement and landlord NOC (or ownership deed if premises are owned)",
      ],
      overview: [
        "A Public Limited Company is a corporate entity registered under the Companies Act, 2013 that can invite the general public to subscribe to its shares or debentures. Unlike a Private Limited Company, there is no cap on the maximum number of shareholders, and shares are freely transferable.",
        "Because public funds may be involved, Public Limited Companies carry the highest level of regulatory transparency, governance standards and market credibility. They are ideal for capital-intensive industries, large enterprises and businesses preparing for a future Initial Public Offering (IPO).",
        "Incorporation is executed online through the MCA SPICe+ portal. Following incorporation, the company must obtain a Certificate of Commencement of Business (INC-20A) and adhere to rigorous board, audit and ROC disclosure norms.",
      ],
      eligibility: [
        "Minimum of 7 shareholders (members) required, with no upper limit on maximum shareholders.",
        "Minimum of 3 directors required (up to 15 directors, extendable via special resolution).",
        "At least one director must be an Indian resident.",
        "No statutory minimum paid-up capital requirement under the amended Companies Act, 2013.",
        "Company name must end with the word 'Limited' and have a physical registered office in India.",
      ],
      steps: [
        {
          title: "Step 1: Obtain DSC for Directors & Subscribers",
          detail: "Procure Class-3 Digital Signature Certificates for the proposed directors and subscribers.",
        },
        {
          title: "Step 2: Reserve Company Name (SPICe+ Part A)",
          detail: "Apply for a unique name ending with 'Limited' on the MCA portal.",
        },
        {
          title: "Step 3: Draft e-MOA & e-AOA",
          detail: "Prepare Memorandum of Association (INC-33) and Articles of Association (INC-34) structured for a public limited company.",
        },
        {
          title: "Step 4: File SPICe+ Part B & AGILE-PRO-S",
          detail: "Submit incorporation application with KYC of 3+ directors and 7+ shareholders, DIN allotment and registered office proof.",
        },
        {
          title: "Step 5: Receive COI, PAN & TAN",
          detail: "Obtain Certificate of Incorporation, CIN, PAN and TAN from the Registrar of Companies.",
        },
        {
          title: "Step 6: File INC-20A & Appoint Auditor",
          detail: "Open the corporate bank account, deposit share capital, file INC-20A within 180 days and appoint a statutory auditor (ADT-1) within 30 days.",
        },
      ],
      advantages: [
        "Ability to raise large-scale capital from the general public and institutional investors",
        "Free transferability of shares provides high liquidity to shareholders",
        "Maximum market credibility and brand trust with lenders and global partners",
        "Limited liability protection and perpetual succession",
        "Option to list securities on recognized stock exchanges (NSE/BSE)",
      ],
      disadvantages: [
        "Extensive statutory compliance under the Companies Act, 2013 and SEBI rules (if listed)",
        "Higher setup, legal, secretarial and audit costs",
        "Mandatory public disclosure of financial statements and governance records",
        "Potential dilution of promoter control due to wide public shareholding",
      ],
      compliance: [
        {
          title: "ROC & Corporate Governance Compliance",
          points: [
            "Hold at least 4 Board Meetings annually and 1 Annual General Meeting (AGM).",
            "File annual financial statements (Form AOC-4), annual return (Form MGT-7) and MGT-14 resolutions.",
            "Appoint a statutory auditor (ADT-1) and a full-time Company Secretary if paid-up capital meets statutory thresholds.",
          ],
        },
        {
          title: "Tax & Regulatory Compliance",
          points: [
            "Conduct mandatory annual statutory audit and file corporate ITR-6.",
            "Complete annual DIR-3 KYC for all directors and file periodic GST/TDS returns.",
            "Comply with SEBI (LODR) regulations if the company lists on a stock exchange.",
          ],
        },
      ],
      timeline: [
        "DSC generation and name reservation (SPICe+ Part A): 2–4 working days",
        "MOA/AOA drafting and document execution by 7+ members: 3–5 working days",
        "MCA verification and Certificate of Incorporation: 4–7 working days",
        "Total end-to-end Public Limited registration: 10–15 working days",
      ],
      faqs: [
        {
          q: "What is the minimum number of directors and shareholders for a Public Limited Company?",
          a: "A Public Limited Company requires a minimum of 3 directors and 7 shareholders. There is no upper limit on the number of shareholders.",
        },
        {
          q: "Does a Public Limited Company have to list on the stock exchange immediately?",
          a: "No. A Public Limited Company can operate as an unlisted public company and only needs to comply with SEBI listing rules if it chooses to go public via an IPO.",
        },
        {
          q: "Is ₹5 lakh minimum capital still mandatory for a Public Limited Company?",
          a: "No. The Companies (Amendment) Act removed the mandatory ₹5 lakh minimum paid-up capital requirement, allowing companies to start with capital suited to their business plan.",
        },
        {
          q: "Can a Private Limited Company convert into a Public Limited Company?",
          a: "Yes. A Private Limited Company can convert into a Public Limited Company by passing a special resolution, altering its MOA/AOA and filing Form INC-27 with the ROC.",
        },
      ],
    },
    {
      slug: "producer-company",
      category: "Startup",
      icon: "Building2",
      title: "Producer Company",
      short:
        "Producer company registration for farmer and agricultural collectives.",
      pricing: {
        startingFrom: "₹14,999",
        billing: "One-time professional fee",
        govtFeeNote: "MCA govt fees, stamp duty & DSC charges extra as applicable",
        turnaround: "12–18 working days",
      },
      description:
        "A Producer Company (governed under Chapter XXIA of the Companies Act, 2013) empowers farmers, agriculturists, artisans, weavers and fishermen to organize as a formal corporate entity while retaining cooperative principles. VK Tax Consultant manages complete Producer Company (FPO) registration, including DSC, DIN, name approval, MOA, AOA and ROC filings.",
      features: [
        "Complete FPO / Producer Company incorporation via MCA SPICe+",
        "Primary producer verification and subscriber documentation",
        "Custom MOA and AOA aligned with Section 378B/378C objectives",
        "DSC, DIN, PAN and TAN allotment for 5+ directors",
        "NABARD / government scheme readiness & audit guidance by VK Tax Consultant",
      ],
      whoFor: [
        "Farmer Producer Organizations (FPOs) and agricultural collectives",
        "Dairy, poultry, fishery, horticulture and animal husbandry groups",
        "Handloom weavers, handicraft artisans and rural producer clusters",
        "Primary producers aiming to process, brand and sell directly without middlemen",
      ],
      documents: [
        "PAN Card and Aadhaar Card of all directors (minimum 5) and members (minimum 10)",
        "Voter ID, Passport or Driving Licence for identity proof",
        "Recent bank statement or utility bill (not older than 2 months) for address proof",
        "Passport-size photographs of all directors and subscribers",
        "Producer proof / declaration confirming members are active primary producers (e.g., Khasra/Khatauni or artisan ID)",
        "Registered office utility bill, rent agreement and landlord NOC (or ownership proof)",
      ],
      overview: [
        "A Producer Company blends the professional governance and limited liability of a Private Limited Company with the mutual-benefit ethos of a cooperative society. Governed under Chapter XXIA of the Companies Act, 2013, it enables primary producers to pool their produce, access modern machinery, negotiate better market prices and eliminate intermediaries.",
        "Only 'primary producers'—individuals or producer institutions engaged in agriculture, horticulture, animal husbandry, pisciculture, forestry, handloom or handicrafts—can become members. Regardless of the number of shares held, each individual member typically exercises one vote, ensuring democratic control.",
        "Producer Companies are recognized by banks, NABARD and central/state agricultural ministries, making them eligible for FPO grants, credit guarantees, input subsidies and institutional financing.",
      ],
      eligibility: [
        "Minimum of 10 individual primary producers, OR 2 or more producer institutions, OR a combination of both.",
        "Minimum of 5 directors and maximum of 15 directors.",
        "All members must be engaged in primary production activities as defined under the Act.",
        "Company name must end with the words 'Producer Company Limited'.",
        "A physical registered office address in India is mandatory.",
      ],
      steps: [
        {
          title: "Step 1: Verify Producer Status & Collect KYC",
          detail: "Gather KYC documents and primary producer certificates/declarations for at least 10 members and 5 directors.",
        },
        {
          title: "Step 2: Obtain DSC & Reserve Name",
          detail: "Procure Class-3 DSCs for directors and reserve a unique name ending with 'Producer Company Limited' via SPICe+ Part A.",
        },
        {
          title: "Step 3: Draft Producer-Specific MOA & AOA",
          detail: "Prepare MOA and AOA strictly covering primary produce procurement, processing, marketing and member welfare.",
        },
        {
          title: "Step 4: File SPICe+ Part B",
          detail: "Submit the incorporation application with subscriber sheets, DIN requests and registered office proof.",
        },
        {
          title: "Step 5: Receive COI, PAN & TAN",
          detail: "Obtain the Certificate of Incorporation, PAN and TAN from the Registrar of Companies and open the company bank account.",
        },
      ],
      advantages: [
        "Limited liability and separate legal entity status protect members' personal assets",
        "Eligible for NABARD, SFAC and government FPO grants and credit subsidies",
        "Stronger collective bargaining power for bulk input purchase and produce sales",
        "Professional corporate management free from political interference",
        "Tax benefits available on qualifying agricultural income under the Income Tax Act",
      ],
      disadvantages: [
        "Shares are not freely transferable and can only be transferred to active primary producers",
        "Business scope is strictly restricted to primary produce-related activities",
        "Higher corporate compliance and statutory audit requirements than informal groups",
        "One-member-one-vote rule may deter large external equity investors",
      ],
      compliance: [
        {
          title: "ROC & Statutory Audit Compliance",
          points: [
            "Appoint a statutory auditor within 30 days of incorporation and conduct mandatory annual audits.",
            "Hold Board Meetings at least once every 3 months (4 meetings a year) and an Annual General Meeting (AGM).",
            "File annual financial statements (Form AOC-4) and annual return (Form MGT-7) with the ROC.",
          ],
        },
        {
          title: "Tax & Reserve Compliance",
          points: [
            "File annual Income Tax Return (Form ITR-6) and claim eligible agricultural exemptions.",
            "Maintain a General Reserve every financial year as mandated under the Companies Act.",
            "File periodic GST returns (if dealing in taxable processed goods) and TDS returns.",
          ],
        },
      ],
      timeline: [
        "Member KYC verification and DSC generation: 3–4 working days",
        "Name reservation and MOA/AOA drafting: 3–4 working days",
        "MCA verification and Certificate of Incorporation: 5–8 working days",
        "Total end-to-end Producer Company registration: 12–18 working days",
      ],
      faqs: [
        {
          q: "Who can become a member of a Producer Company?",
          a: "Only primary producers—such as farmers, dairy producers, fishermen, weavers or artisans—or producer institutions engaged in primary production activities can become members.",
        },
        {
          q: "How many directors and members are needed to register a Producer Company?",
          a: "You need at least 5 directors and at least 10 individual primary producers (or 2 producer institutions).",
        },
        {
          q: "Can a Producer Company raise venture capital or sell shares to outsiders?",
          a: "No. Shares of a Producer Company are restricted to active primary producers and cannot be transferred to external non-producer investors.",
        },
        {
          q: "Are Producer Companies eligible for government FPO schemes?",
          a: "Yes. Producer Companies are the primary vehicle supported under central and state FPO promotion schemes, NABARD grants and credit guarantee funds.",
        },
      ],
    },
    {
      slug: "indian-subsidiary",
      category: "Startup",
      icon: "Building2",
      title: "Indian Subsidiary",
      short:
        "Indian subsidiary setup for foreign companies entering India.",
      pricing: {
        startingFrom: "₹19,999",
        billing: "One-time professional fee",
        govtFeeNote: "MCA govt fees, stamp duty & apostille/notarization charges extra",
        turnaround: "10–15 working days",
      },
      description:
        "An Indian Subsidiary (structured as a Private Limited Company under the Companies Act, 2013) is the most preferred and compliant entry vehicle for foreign corporations expanding into India. VK Tax Consultant manages end-to-end incorporation, apostilled parent-company documentation, SPICe+ filing, PAN/TAN and RBI/FEMA FC-GPR reporting.",
      features: [
        "Complete Indian Subsidiary incorporation via MCA SPICe+",
        "Guidance on notarization, apostille & consularization of foreign parent documents",
        "Resident Indian director coordination & DIN/DSC setup",
        "RBI FIRMS portal (Form FC-GPR) FDI reporting assistance",
        "GST, transfer pricing & annual ROC compliance support from VK Tax Consultant",
      ],
      whoFor: [
        "Foreign corporations establishing a wholly-owned subsidiary (WOS) in India",
        "Global tech, SaaS and R&D companies setting up Indian development centres",
        "International manufacturers and exporters entering the Indian consumer market",
        "Foreign joint ventures partnering with Indian promoters",
      ],
      documents: [
        "Certificate of Incorporation, Charter/MOA & AOA of the foreign parent company (notarized & apostilled)",
        "Board Resolution of the foreign parent approving the Indian subsidiary and authorizing a signatory (apostilled)",
        "Passport and address proof of foreign directors/shareholders (notarized & apostilled)",
        "PAN Card, Aadhaar Card and address proof of the resident Indian director",
        "Passport-size photographs of all proposed directors",
        "Registered office utility bill in India, rent agreement and landlord NOC",
      ],
      overview: [
        "An Indian Subsidiary is a company incorporated in India under the Companies Act, 2013 in which a foreign parent company holds more than 50% (and often 100%) of the equity share capital. It operates as an independent Indian legal entity, insulating the foreign parent's global assets from local liabilities.",
        "Under India's liberalized Foreign Direct Investment (FDI) policy, up to 100% FDI is permitted under the Automatic Route in most sectors without prior government approval. An Indian Subsidiary enjoys full access to the domestic market, local hiring, banking and Double Taxation Avoidance Agreement (DTAA) benefits.",
        "Because foreign ownership is involved, incorporation requires apostilled or consularized charter documents from the parent company, at least one resident Indian director, and post-incorporation FDI reporting to the Reserve Bank of India (RBI) via the FIRMS portal.",
      ],
      eligibility: [
        "Minimum of 2 directors required; at least one director must be an Indian resident (182+ days stay in India).",
        "Minimum of 2 shareholders required (the foreign parent company can hold up to 99.99% and a nominee holds the remaining share for a WOS).",
        "Business activity must comply with India's FDI sectoral caps (Automatic or Government approval route).",
        "All foreign corporate and individual KYC documents must be notarized and apostilled (or consularized).",
        "A physical registered office address in India is mandatory.",
      ],
      steps: [
        {
          title: "Step 1: Verify FDI Route & Apostille Foreign Documents",
          detail: "Confirm FDI eligibility and get parent company charter documents, board resolution and foreign director KYC notarized and apostilled.",
        },
        {
          title: "Step 2: Obtain DSC & Reserve Company Name",
          detail: "Procure Class-3 DSCs for directors and reserve the subsidiary name via MCA SPICe+ Part A.",
        },
        {
          title: "Step 3: Draft e-MOA, e-AOA & File SPICe+ Part B",
          detail: "Submit incorporation forms along with Indian registered office proof and apostilled parent documents.",
        },
        {
          title: "Step 4: Receive COI, PAN, TAN & Open Bank Account",
          detail: "Obtain Certificate of Incorporation, PAN and TAN, then open a corporate bank account in India.",
        },
        {
          title: "Step 5: Remit Capital & File INC-20A + RBI FC-GPR",
          detail: "Receive FDI subscription remittance via banking channels, file INC-20A with ROC and report share allotment on RBI's FIRMS portal (Form FC-GPR) within 30 days.",
        },
      ],
      advantages: [
        "Separate legal entity shielding the foreign parent's global assets from Indian liabilities",
        "Up to 100% FDI permitted under the Automatic Route in most industries",
        "Full credibility with Indian enterprise clients, banks and government tenders",
        "Easy repatriation of profits and dividends subject to applicable taxes and FEMA norms",
        "Access to India's Double Taxation Avoidance Agreements (DTAA)",
      ],
      disadvantages: [
        "Dual regulatory oversight under the Companies Act, 2013 (MCA) and FEMA/RBI guidelines",
        "Cross-border transactions with the parent company attract strict Transfer Pricing scrutiny",
        "Higher setup time due to notarization and apostille of foreign documents",
        "Mandatory annual statutory audit, ROC filings and RBI FLA return",
      ],
      compliance: [
        {
          title: "RBI / FEMA & Transfer Pricing Compliance",
          points: [
            "Report FDI inflow and share allotment in Form FC-GPR on the RBI FIRMS portal within 30 days of allotment.",
            "File the annual Foreign Liabilities and Assets (FLA) Return with the RBI by July 15.",
            "Maintain Transfer Pricing documentation and Form 3CEB for inter-company transactions with the foreign parent.",
          ],
        },
        {
          title: "MCA & Tax Compliance",
          points: [
            "Appoint statutory auditor (ADT-1), file INC-20A, hold 4 Board Meetings and 1 AGM annually.",
            "File annual financial statements (Form AOC-4), annual return (Form MGT-7) and corporate ITR-6.",
            "File periodic GST returns and TDS returns as applicable.",
          ],
        },
      ],
      timeline: [
        "Apostille of foreign parent & director documents (home country): 5–10 working days",
        "DSC generation and name reservation (SPICe+ Part A): 2–3 working days",
        "SPICe+ Part B filing and MCA Certificate of Incorporation: 5–7 working days",
        "Total incorporation timeline (after apostilled documents): 10–15 working days",
      ],
      faqs: [
        {
          q: "Can a foreign company own 100% of an Indian Subsidiary?",
          a: "Yes. Under the Automatic Route, up to 100% FDI is permitted in most sectors. Since a Private Limited Company requires at least 2 shareholders, the foreign parent typically holds 99.99% and a nominee holds 1 share on its behalf.",
        },
        {
          q: "Do foreign directors need to visit India to incorporate an Indian Subsidiary?",
          a: "No. The entire incorporation process is online, provided the foreign parent and director documents are properly notarized and apostilled (or consularized) in their home country.",
        },
        {
          q: "Is an Indian resident director mandatory?",
          a: "Yes. Under the Companies Act, 2013, at least one director on the board must be an Indian resident (having stayed in India for at least 182 days in the previous calendar year).",
        },
        {
          q: "What is Form FC-GPR after incorporating an Indian Subsidiary?",
          a: "Form FC-GPR is an RBI filing on the FIRMS portal required within 30 days of allotting shares to the foreign parent company against the FDI capital received.",
        },
      ],
    },
  ],
};
