/* Test Request ERP — constants, dropdown options and seed data. */

const LS_REQ_KEY = "tre_requests_v1";
const LS_SESSION_KEY = "tre_session_v1";

const STATUSES = ["Draft","Scheduled","Submitted By Requester","Received By Lab","Started Testing","Completed","Reopened","Expiration Alert"];

const DIVISIONS = ["Levi's", "Dockers", "Beyond Yoga", "Signature by Levi Strauss", "dENiZEN", "Competitor"];
const PROGRAMS = ["Global Standards", "Product Integrity", "Sandbox"];
const SUPPLIERS = ["MBM Garments Ltd.", "VARDHMAN Textiles", "BHASKAR Industries", "Arvind Mills", "Noman Group", "Vertex Garments", "Ha-Meem Group"];
const LABS = ["SGS Bangladesh Ltd.", "Intertek Testing Services", "Bureau Veritas", "TUV SUD South Asia", "In-house Lab - Chittagong"];
const LAB_SITES = ["Dhaka Site", "Chittagong Site", "Hong Kong Site", "Guangzhou Site"];
const SERVICE_LEVELS = ["Standard (10 working days)", "Expedited (5 working days)", "Rush (3 working days)"];
const TEST_PLANS = ["LS&Co Physical Testing", "LS&Co Fiber Analysis", "LS&Co RSL Testing", "LS&Co Colorfastness Package", "LS&Co Dimensional Stability"];
const SPECIFICATIONS = ["Fabric/Production - FOP/Finish", "Fabric/Development - FDP", "Garment/Production - GOP", "Garment/Development - GDP"];
const CATEGORIES = ["Denim", "Woven Non-Denim", "Knits", "Bottomweight", "Lightweight Wovens"];
const MARKETS = ["US Retail", "Europe", "Asia Pacific", "Latin America", "Middle East"];
const TEST_TYPES = ["Full Test", "Partial Test", "Retest", "Delta"];
const TEST_NATURES = ["Routine", "Development", "Investigation", "Complaint Follow-up"];
const CONSUMER_GROUPS = ["Men's", "Women's", "Kids", "Unisex"];
const FABRIC_TYPES = ["100% Cotton", "Cotton/Spandex 98/2", "Cotton/Poly 60/40", "Cotton/Modal 55/45", "Tencel/Cotton 50/50"];
const ASSIGN_TO = ["admin (You)", "S. Rahman - Coordinator", "P. Chowdhury - Coordinator", "M. Fernandes - Lab Liaison"];
const REPORT_CATEGORIES = ["Annual Requirement", "Seasonal - SS", "Seasonal - FW", "Ad-hoc / Project"];
const SUB_BRANDS = ["Levi's Mainline", "Made & Crafted", "Levi's Vintage Clothing", "-"];

const STATUS_META = {
  "Draft":               { cls: "chip-draft",      step: 0 },
  "Scheduled":           { cls: "chip-scheduled",  step: 0 },
  "Submitted By Requester":           { cls: "chip-submitted",  step: 1 },
  "Received By Lab":     { cls: "chip-received",   step: 2 },
  "Started Testing": { cls: "chip-testing",    step: 3 },
  "Completed":           { cls: "chip-completed",  step: 4 },
  "Reopened":            { cls: "chip-reopened",   step: 3 },
  "Expiration Alert":    { cls: "chip-expiration", step: 4 }
};

const STATUS_FILTERS = ["All Test Requests"].concat(STATUSES);
const FLOW = ["Draft", "Submitted By Requester", "Received By Lab", "Started Testing", "Completed"];
const WIZARD_STEPS = ["Division", "Program", "Sample", "Laboratory", "Testing", "Documents"];

function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

function seedRequests() {
  const mk = (id, o) => Object.assign({
    id: id,
    division: "Levi's",
    program: "Global Standards",
    status: "Draft",
    conclusion: "-",
    validUntil: "",
    testPlan: TEST_PLANS[0],
    specification: SPECIFICATIONS[0],
    category: "Denim",
    supplier: SUPPLIERS[0],
    assignee: ASSIGN_TO[1],
    reportCategory: REPORT_CATEGORIES[0],
    subBrand: SUB_BRANDS[0],
    faCode: "",
    market: MARKETS[0],
    marketRemarks: "",
    testType: "Full Test",
    testNature: "Routine",
    consumerGroup: "Men's",
    fabricType: FABRIC_TYPES[0],
    fabricPurchWt: "12.5",
    fabric3hlWt: "13.1",
    fiberContent: "100% Cotton",
    elongation: "18%",
    modulus: "Standard",
    garmentVendor: "",
    finishName: "",
    fabricWidth: "58/59\"",
    sampleStyle: "502 Regular",
    millStyle: "MX-2104",
    sampleQty: "1",
    sampleDescription: "",
    labType: "Independent/Third-party Lab",
    lab: LABS[0],
    labSite: LAB_SITES[0],
    serviceLevel: SERVICE_LEVELS[0],
    reportNeededBy: daysFromNow(14),
    labContact: "lab.dhaka@sgs.com",
    partialTest: false,
    includeDataSheet: true,
    relatedTrfs: "",
    specificTesting: "",
    notes: "",
    packages: [],
    documents: [],
    issues: "",
    createdAt: daysFromNow(-20),
    history: []
  }, o);

  return [
    mk(112573, { status: "Started Testing", validUntil: daysFromNow(300), faCode: "FA-8891", createdAt: daysFromNow(-18) }),
    mk(112560, { status: "Completed", conclusion: "Pass", validUntil: "2027/07/14", supplier: SUPPLIERS[1], category: "Woven Non-Denim", division: "Dockers", testPlan: TEST_PLANS[2], createdAt: daysFromNow(-40) }),
    mk(112548, { status: "Received By Lab", validUntil: daysFromNow(320), supplier: SUPPLIERS[2], createdAt: daysFromNow(-9) }),
    mk(112531, { status: "Submitted By Requester", validUntil: daysFromNow(340), supplier: SUPPLIERS[3], category: "Knits", division: "Beyond Yoga", testPlan: TEST_PLANS[3], createdAt: daysFromNow(-6) }),
    mk(112524, { status: "Draft", supplier: SUPPLIERS[4], createdAt: daysFromNow(-2) }),
    mk(112510, { status: "Completed", conclusion: "Fail", supplier: SUPPLIERS[5], category: "Woven Non-Denim", division: "dENiZEN", issues: "Colorfastness to washing below spec.", createdAt: daysFromNow(-55) }),
    mk(112498, { status: "Reopened", supplier: SUPPLIERS[5], category: "Woven Non-Denim", division: "dENiZEN", issues: "Failed test - resubmitted sample required.", createdAt: daysFromNow(-30) }),
    mk(112477, { status: "Expiration Alert", conclusion: "Pass", validUntil: daysFromNow(20), issues: "Test validity expiring soon.", createdAt: daysFromNow(-340) }),
    mk(112466, { status: "Scheduled", supplier: SUPPLIERS[6], division: "Dockers", createdAt: daysFromNow(-1) }),
    mk(112452, { status: "Started Testing", validUntil: daysFromNow(280), supplier: SUPPLIERS[1], category: "Bottomweight", testPlan: TEST_PLANS[4], createdAt: daysFromNow(-12) }),
    mk(112440, { status: "Completed", conclusion: "Pass", validUntil: "2028/01/02", supplier: SUPPLIERS[3], division: "Signature by Levi Strauss", createdAt: daysFromNow(-70) }),
    mk(112431, { status: "Draft", supplier: SUPPLIERS[6], category: "Knits", division: "Beyond Yoga", testPlan: TEST_PLANS[3], createdAt: daysFromNow(0) })
  ];
}

let state = {
  view: "list",
  filter: "All Test Requests",
  specialFilter: null,
  search: "",
  division: "Levi's",
  program: "Global Standards",
  requests: [],
  nextId: 112574,
  wizard: null,
  detailId: null,
  moduleFilter: { surveys: "All", shareddocs: "All Shared Documents", products: "All", inventory: "Inventory Lists", testpkg: "Test Package", notifications: "All", partnerplan: "Partner Plan Overview" },
  invoiceSel: {},
  sidebarOpen: true
};

function loadRequests() {
  try {
    const raw = localStorage.getItem(LS_REQ_KEY);
    if (raw) { state.requests = JSON.parse(raw); return; }
  } catch (e) {}
  state.requests = seedRequests();
  saveRequests();
}

function saveRequests() { localStorage.setItem(LS_REQ_KEY, JSON.stringify(state.requests)); }
function getReq(id) { return state.requests.find(function (r) { return r.id === Number(id); }); }

function esc(s) {
  return String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

const COMPLIANCE_RECORDS = [
  { id: 1, certificateAppl: "-", effectiveDate: "2026/12/12", testRequest: "102891", productStyle: "ARVIND LTD. - 40506", supplier: "ARVIND LTD." },
  { id: 2, certificateAppl: "-", effectiveDate: "2026/12/12", testRequest: "111814", productStyle: "RSWM LIMITED - LNJ", supplier: "RSWM LIMITED" },
  { id: 3, certificateAppl: "-", effectiveDate: "2026/12/12", testRequest: "111696", productStyle: "ARVIND SMART TEX", supplier: "ARVIND SMART TEXTILES" },
  { id: 4, certificateAppl: "-", effectiveDate: "2026/12/12", testRequest: "111540", productStyle: "BHARAT SILKS - S104", supplier: "Bharat Silks Ltd." },
  { id: 5, certificateAppl: "-", effectiveDate: "2026/12/12", testRequest: "111327", productStyle: "ARVIND LTD. - 40506", supplier: "ARVIND LTD." },
  { id: 6, certificateAppl: "-", effectiveDate: "2026/12/11", testRequest: "110982", productStyle: "RSWM LIMITED - LNJ", supplier: "RSWM LIMITED" },
  { id: 7, certificateAppl: "-", effectiveDate: "2026/12/11", testRequest: "110754", productStyle: "KPR MILL - KPR21", supplier: "KPR Mill Ltd." },
  { id: 8, certificateAppl: "-", effectiveDate: "2026/12/11", testRequest: "110493", productStyle: "NAVIN FLUORINE - NFH", supplier: "Navin Fluorine Intl." }
];

const SHARED_DOCS = [
  { name: "Test-Request-112573.pdf", docId: "-", url: "-", type: "Test Request Form", certificate: "-", approval: "-", validUntil: "2126/12/13", visibility: "Owner Organization" },
  { name: "19HBD.84073 Fabric Spec.pdf", docId: "19HBD.84073", url: "-", type: "Documentation", certificate: "-", approval: "Approved", validUntil: "2126/12/13", visibility: "Owner Organization" },
  { name: "Test-Request-112560.pdf", docId: "-", url: "-", type: "Test Request Form", certificate: "-", approval: "-", validUntil: "2126/12/13", visibility: "Owner Organization" },
  { name: "Product-Certificate-405373.pdf", docId: "PC-405373", url: "https://docs.lsco.com/pc/405373", type: "Product Certificate", certificate: "Oeko-Tex Standard 100", approval: "Approved", validUntil: "2027/06/30", visibility: "Owner Organization" },
  { name: "Safety-DataSheet-Enzyme-W40.pdf", docId: "SDS-W40", url: "-", type: "Safety Data Sheet", certificate: "-", approval: "Pending", validUntil: "2126/12/13", visibility: "Owner + Supplier Org" },
  { name: "Style-502-Product-Photo.zip", docId: "-", url: "-", type: "Product Photos", certificate: "-", approval: "-", validUntil: "-", visibility: "Owner Organization" }
];

const PRODUCT_MATERIALS = [
  { id: 1, conclusion: "", validUntil: "", status: "Active", type: "Raw Material", supplier: "SAPPHIRE FINISHING MILLS", sku: "F-0146-PPR", name: "Stretch Easy", description: "12.5 oz stretch denim fabric" },
  { id: 2, conclusion: "Pass", validUntil: "2027/07/14", status: "Active", type: "Raw Material", supplier: "VARDHMAN Textiles", sku: "F-0221-KNK", name: "Soft Touch Knit", description: "Cotton/Spandex 98/2 single jersey" },
  { id: 3, conclusion: "Fail", validUntil: "", status: "Inactive", type: "Finished Product", supplier: "Vertex Garments", sku: "P-502-REG", name: "502 Regular Fit", description: "Failed colorfastness to washing" }
];

const SUPPLIER_DIR = [
  { name: "Cutting Edge Industries Ltd.", partnerStatus: "Subscribed (Guam)", type: "Tier 1 Supplier", status: "Active", score: "85", brandId: "405373", address: "1612 South Saipan, Saipan, Guam", city: "Garapan", state: "-", postal: "96950", country: "Guam" },
  { name: "MBM Garments Ltd.", partnerStatus: "Subscribed (Bangladesh)", type: "Tier 1 Supplier", status: "Active", score: "92", brandId: "401208", address: "Plot 5, DEPZ, Savar", city: "Dhaka", state: "-", postal: "1349", country: "Bangladesh" },
  { name: "VARDHMAN Textiles", partnerStatus: "Subscribed (India)", type: "Tier 2 Supplier", status: "Active", score: "78", brandId: "403911", address: "Chandigarh Road", city: "Ludhiana", state: "Punjab", postal: "141003", country: "India" }
];

const SUPPLIER_USERS = [
  { fullName: "Anf Rooz", email: "anf.rooz@cuttingedgebd.com", status: "Active", role: "Supplier User", notified: "No", company: "Cutting Edge Industries Ltd.", org: "-" },
  { fullName: "Bashudev Kundu", email: "bashudev.kundu@cuttingedgebd.com", status: "Active", role: "Supplier User", notified: "No", company: "Cutting Edge Industries Ltd.", org: "-" },
  { fullName: "Imtiaz Mohammad", email: "lab.wash@cuttingedgebd.com", status: "Active", role: "Supplier Manager", notified: "No", company: "Cutting Edge Industries Ltd.", org: "-" },
  { fullName: "Mahmudul Hasan Riday", email: "mahmudul.riday@cuttingedgebd.com", status: "Active", role: "Supplier User", notified: "No", company: "Cutting Edge Industries Ltd.", org: "-" },
  { fullName: "Admin User", email: "admin@lsco.com", status: "Active", role: "Administrator", notified: "Yes", company: "Levi Strauss & Co.", org: "Global Standards" }
];

const SURVEY_FILTERS = ["All", "Due", "Draft", "Past Due", "Completed"];
const SHARED_DOC_TYPES = ["All Shared Documents", "Product Certificates", "Documentation", "Product Photos", "Test Methods", "Safety Data Sheet"];
const PRODUCT_FILTERS = ["All", "Untested Material", "Untested Product", "Failed Material", "Failed Product", "Bill of Materials"];
const INVENTORY_FILTERS = ["Inventory Lists", "Constituents", "Target List"];

const INVOICES = [
  { no: "SUP00017779-0003", date: "December 10, 2026", type: "Renewal", plan: "Submitter with In-House Lab", term: "12/19/2026 - 12/18/2027", amount: "$2,400.00", status: "Awaiting wire, due December 24, 2026", prev: "-" },
  { no: "SUP00017779-0002", date: "December 6, 2026", type: "Renewal", plan: "Submitter with In-House Lab", term: "12/19/2026 - 12/18/2027", amount: "$2,400.00", status: "Void on December 10, 2026", prev: "-" },
  { no: "SUP00017779-0001", date: "November 15, 2026", type: "Initial", plan: "Submitter with In-House Lab", term: "12/19/2025 - 12/18/2026", amount: "$2,400.00", status: "Paid", prev: "-" }
];

const NOTIFICATIONS_SEED = [
  { id: 1, kind: "Notification", subject: "Report ready for request #112560", body: "SGS Bangladesh Ltd. uploaded the final report.", date: "2026/12/12", read: false },
  { id: 2, kind: "Message", subject: "Lab question on #112548", body: "Bureau Veritas asks for the approved swatch.", date: "2026/12/11", read: false },
  { id: 3, kind: "Notification", subject: "Expiration alert on #112477", body: "Test validity expires in 20 days.", date: "2026/12/10", read: true },
  { id: 4, kind: "Message", subject: "Sample received for #112531", body: "Intertek confirmed sample receipt.", date: "2026/12/09", read: true }
];

const PARTNER_SECTIONS = ["COLLABORATION", "INTEGRATIONS", "PRODUCTIVITY/AUTOMATION", "PRODUCT/MATERIAL AND ORDER MANAGEMENT", "SURVEYS", "CHEMICAL INVENTORY MANAGEMENT (MANAGER ROLE)", "USER MANAGEMENT (MANAGER ROLE)", "DASHBOARD ANALYTICS (MANAGER ROLE)"];
const PARTNER_PLAN_TABS = ["Partner Plan Overview", "Subscribe", "Manage Subscription", "Invoices", "Business Records"];

const SEASONS = ["2026 H2", "2027 H1", "2027 H2", "2028 H1"];
const END_USES = ["Bottoms (Long)", "Bottoms (Short)", "Tops", "Outerwear", "Accessories"];
const FABRIC_FINISHES = ["Regular Finish", "Stone Wash", "Enzyme Wash", "Raw/Rinse"];
const DYE_METHODS = ["Piece Dye (fabric)", "Yarn Dye", "Garment Dye", "Natural"];
const DYE_TYPES = ["Reactive", "Indigo", "Sulfur", "Vat"];
const WEAVE_TYPES = ["2/2 RHT", "3/1 LHT", "Plain", "Twill", "Satin"];
const CERT_TYPES = ["Oeke-Tex", "REACH", "CPSIA", "GOTS", "BCI"];
