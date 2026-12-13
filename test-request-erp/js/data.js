/* Test Request ERP — constants, dropdown options and seed data. */

const LS_REQ_KEY = "tre_requests_v1";
const LS_SESSION_KEY = "tre_session_v1";

const STATUSES = ["Draft","Scheduled","Submitted","Received By Lab","Testing In Progress","Completed","Reopened","Expiration Alert"];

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
  "Submitted":           { cls: "chip-submitted",  step: 1 },
  "Received By Lab":     { cls: "chip-received",   step: 2 },
  "Testing In Progress": { cls: "chip-testing",    step: 3 },
  "Completed":           { cls: "chip-completed",  step: 4 },
  "Reopened":            { cls: "chip-reopened",   step: 3 },
  "Expiration Alert":    { cls: "chip-expiration", step: 4 }
};

const STATUS_FILTERS = ["All Test Requests"].concat(STATUSES);
const FLOW = ["Draft", "Submitted", "Received By Lab", "Testing In Progress", "Completed"];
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
    mk(112573, { status: "Testing In Progress", validUntil: daysFromNow(300), faCode: "FA-8891", createdAt: daysFromNow(-18) }),
    mk(112560, { status: "Completed", conclusion: "Pass", validUntil: "2027/07/14", supplier: SUPPLIERS[1], category: "Woven Non-Denim", division: "Dockers", testPlan: TEST_PLANS[2], createdAt: daysFromNow(-40) }),
    mk(112548, { status: "Received By Lab", validUntil: daysFromNow(320), supplier: SUPPLIERS[2], createdAt: daysFromNow(-9) }),
    mk(112531, { status: "Submitted", validUntil: daysFromNow(340), supplier: SUPPLIERS[3], category: "Knits", division: "Beyond Yoga", testPlan: TEST_PLANS[3], createdAt: daysFromNow(-6) }),
    mk(112524, { status: "Draft", supplier: SUPPLIERS[4], createdAt: daysFromNow(-2) }),
    mk(112510, { status: "Completed", conclusion: "Fail", supplier: SUPPLIERS[5], category: "Woven Non-Denim", division: "dENiZEN", issues: "Colorfastness to washing below spec.", createdAt: daysFromNow(-55) }),
    mk(112498, { status: "Reopened", supplier: SUPPLIERS[5], category: "Woven Non-Denim", division: "dENiZEN", issues: "Failed test - resubmitted sample required.", createdAt: daysFromNow(-30) }),
    mk(112477, { status: "Expiration Alert", conclusion: "Pass", validUntil: daysFromNow(20), issues: "Test validity expiring soon.", createdAt: daysFromNow(-340) }),
    mk(112466, { status: "Scheduled", supplier: SUPPLIERS[6], division: "Dockers", createdAt: daysFromNow(-1) }),
    mk(112452, { status: "Testing In Progress", validUntil: daysFromNow(280), supplier: SUPPLIERS[1], category: "Bottomweight", testPlan: TEST_PLANS[4], createdAt: daysFromNow(-12) }),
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
  detailId: null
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
