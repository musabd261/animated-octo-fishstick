/* Test Request ERP — rendering and interaction logic. */

const LS_LEVISEDIT_KEY = "tre_levisproto_v1";
let levisProtos = (function () {
  try {
    const raw = localStorage.getItem(LS_LEVISEDIT_KEY);
    if (raw) { const a = JSON.parse(raw); if (Array.isArray(a) && a.length) return a; }
  } catch (e) {}
  return (typeof LEVIS_PROTOCOLS !== "undefined") ? JSON.parse(JSON.stringify(LEVIS_PROTOCOLS)) : [];
})();
function saveLevisProtos() { try { localStorage.setItem(LS_LEVISEDIT_KEY, JSON.stringify(levisProtos)); return true; } catch (e) { return false; } }
function levisProtoNames() { return levisProtos.map(function (p) { return p.name; }); }

const LS_GSTAREDIT_KEY = "tre_gstarproto_v1";
let gstarProtos = (function () {
  try {
    const raw = localStorage.getItem(LS_GSTAREDIT_KEY);
    if (raw) { const a = JSON.parse(raw); if (Array.isArray(a) && a.length) return a; }
  } catch (e) {}
  return (typeof GSTAR_PROTOCOLS !== "undefined") ? JSON.parse(JSON.stringify(GSTAR_PROTOCOLS)) : [];
})();
function saveGstarProtos() { try { localStorage.setItem(LS_GSTAREDIT_KEY, JSON.stringify(gstarProtos)); return true; } catch (e) { return false; } }

/* ---------- Roles & Users (Access Panel) ---------- */
const LS_USERS_KEY = "tre_users_v1";
const ROLES = [
  { id: "superadmin", name: "Owner", level: 6, access: "All Access", desc: "\u09b8\u09ae\u09cd\u09aa\u09c2\u09b0\u09cd\u09a3 \u09a8\u09bf\u09af\u09bc\u09a8\u09cd\u09a4\u09cd\u09b0\u09a3 \u2014 Settings, Access Panel, Role Management, \u09b8\u09ac \u09ae\u09a1\u09bf\u0989\u09b2, TRF + Lab Entry + Override" },
  { id: "admin", name: "Admin", level: 5, access: "Full (no Access Panel)", desc: "\u09b8\u09ac \u09ae\u09a1\u09bf\u0989\u09b2 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0 \u0993 \u09aa\u09b0\u09bf\u099a\u09be\u09b2\u09a8\u09be \u2014 Access Panel (Field Manager / Roles) \u099b\u09be\u09dc\u09be" },
  { id: "managerrole", name: "Manager Role", level: 4, access: "TRF Submit + Lab Result Entry", desc: "TRF Submitter \u0993 In-house Lab test result entry \u2014 \u09a6\u09c1\u099f\u09cb\u0987 \u0995\u09b0\u09a4\u09c7 \u09aa\u09be\u09b0\u09ac\u09c7" },
  { id: "userrole", name: "User Role", level: 3, access: "TRF Submit only", desc: "\u09b6\u09c1\u09a7\u09c1 TRF Submitter \u2014 Test Entry view \u09a6\u09c7\u0996\u09be\u09ac\u09c7 \u09a8\u09be" },
  { id: "usertrf", name: "User Role TRF", level: 3, access: "TRF Submit only", desc: "\u09b6\u09c1\u09a7\u09c1 TRF Submitter \u2014 Test Entry view \u09a6\u09c7\u0996\u09be\u09ac\u09c7 \u09a8\u09be" },
  { id: "manager", name: "Buyer Manager", level: 4, access: "All Reports + Override", desc: "\u09b8\u09ac test report \u09a6\u09c7\u0996\u09be \u0993 Override: Pass / Fail / Concessions / Protocol Update" },
  { id: "user", name: "Buyer User", level: 3, access: "All Reports + Download + TRF Submit", desc: "\u09b8\u09ac test report \u09a6\u09c7\u0996\u09be \u0993 \u09b6\u09c1\u09a7\u09c1 report download \u0993 TRF submit" },
  { id: "labtech", name: "In-house Lab", level: 2, access: "Lab Results", desc: "In-house Lab Test Result Entry \u2014 result \u09a6\u09be\u0996\u09b2, status update, lab documents" },
  { id: "supplier", name: "Supplier", level: 1, access: "Own TRF + In-house Entry", desc: "\u09a8\u09bf\u099c\u09c7\u09b0 Supplier-\u098f\u09b0 TRF Submitter \u0993 In-house Lab result entry \u2014 \u09b6\u09c1\u09a7\u09c1 \u09a8\u09bf\u099c\u09c7\u09b0 Supplier-\u098f\u09b0 report \u09a6\u09c7\u0996\u09ac\u09c7 (\u0985\u09a8\u09cd\u09af Supplier/3rd Party Lab-\u09b0 \u09a8\u09be)" },
  { id: "supsub", name: "Supplier TRF Submitter", level: 1, access: "Own TRF Submit only", desc: "\u09b6\u09c1\u09a7\u09c1 \u09a8\u09bf\u099c\u09c7\u09b0 Supplier-\u098f\u09b0 TRF submit \u2014 test entry view \u09a6\u09c7\u0996\u09be\u09ac\u09c7 \u09a8\u09be, \u09b6\u09c1\u09a7\u09c1 \u09a8\u09bf\u099c\u09c7\u09b0 Supplier-\u098f\u09b0 report" },
  { id: "thirdlab", name: "3rd Party Lab", level: 1, access: "Assigned Lab Results", desc: "Submitter \u09af\u09c7 TRF-\u0987 \u09a4\u09be\u09a6\u09c7\u09b0 lab \u09b8\u09bf\u09b2\u09c7\u0995\u09cd\u099f \u0995\u09b0\u09c7\u099b\u09c7 \u09b6\u09c1\u09a7\u09c1 \u09b8\u09c7\u0987 TRF-\u098f Test Result Entry \u2014 \u0985\u09a8\u09cd\u09af Supplier-\u09b0 report \u09a6\u09c7\u0996\u09ac\u09c7 \u09a8\u09be" }
];
let usersList = (function () {
  try {
    const raw = localStorage.getItem(LS_USERS_KEY);
    if (raw) { const a = JSON.parse(raw); if (Array.isArray(a) && a.length) return a; }
  } catch (e) {}
  return [
    { username: "superadmin", password: "super123", name: "Owner", role: "superadmin" },
    { username: "admin", password: "admin123", name: "Administrator", role: "admin" }
  ];
})();
/* v1.30.0: demo accounts for the new roles (added if missing) */
(function ensureDemoAccounts() {
  const demos = [
    { username: "manager", password: "mgr123", name: "Buyer Manager (Demo)", role: "manager" },
    { username: "buyeruser", password: "buyer123", name: "Buyer User (Demo)", role: "user" },
    { username: "inhouse", password: "lab123", name: "In-house Lab (Demo)", role: "labtech" },
    { username: "supplier", password: "sup123", name: "MBM Supplier (Demo)", role: "supplier", supplier: "MBM Garments Ltd." },
    { username: "supsubmit", password: "sup123", name: "MBM TRF Submitter (Demo)", role: "supsub", supplier: "MBM Garments Ltd." },
    { username: "thirdlab", password: "lab123", name: "SGS 3rd Party Lab (Demo)", role: "thirdlab", lab: "SGS Bangladesh Ltd." },
    { username: "managerrole", password: "mgr123", name: "Manager Role (Demo)", role: "managerrole" },
    { username: "userrole", password: "user123", name: "User Role (Demo)", role: "userrole" },
    { username: "usertrf", password: "user123", name: "User Role TRF (Demo)", role: "usertrf" }
  ];
  let added = false;
  demos.forEach(function (d) {
    if (!usersList.filter(function (u) { return u.username === d.username; }).length) { usersList.push(d); added = true; }
  });
  if (added) saveUsers();
})();
function saveUsers() { try { localStorage.setItem(LS_USERS_KEY, JSON.stringify(usersList)); return true; } catch (e) { return false; } }
const LS_SUPUSERS_KEY = "tre_supusers_v1";
let supUsersList = (function () {
  try { const s = JSON.parse(localStorage.getItem(LS_SUPUSERS_KEY) || "null"); if (Array.isArray(s) && s.length) return s; } catch (e) {}
  return SUPPLIER_USERS.slice();
})();
function saveSupUsers() { try { localStorage.setItem(LS_SUPUSERS_KEY, JSON.stringify(supUsersList)); return true; } catch (e) { return false; } }
function sessionUser() {
  const s = localStorage.getItem(LS_SESSION_KEY);
  if (!s) return null;
  return usersList.filter(function (u) { return u.username === s; })[0] || null;
}
/* v1.36.0: Role Wise View — সুমু Super Admin/Admin preview করতে পারবেন;
   sessionRole() preview role দিলে পুরো app ওই role-র মত দেখাবে */
function realRole() {
  const u = sessionUser();
  if (u) return u.role;
  const s = localStorage.getItem(LS_SESSION_KEY) || "";
  return (s === "superadmin" || s === "admin") ? s : "";
}
function isRealAdmin() { const r = realRole(); return r === "superadmin" || r === "admin"; }
function sessionRole() {
  if (typeof state !== "undefined" && state && state.roleView && isRealAdmin()) return state.roleView;
  const u = sessionUser();
  if (u) return u.role;
  const s = localStorage.getItem(LS_SESSION_KEY);
  if (s === "superadmin") return "superadmin";
  if (s === "admin") return "admin";
  return null;
}
function roleName(id) { const r = ROLES.filter(function (x) { return x.id === id; })[0]; return r ? r.name : (id || ""); }
function peSet(el) {
  const d = state.protoEdit;
  if (!d) return;
  const s = +el.getAttribute("data-s"), r = +el.getAttribute("data-r"), c = +el.getAttribute("data-c");
  if (d.draft.sections[s] && d.draft.sections[s].rows[r]) d.draft.sections[s].rows[r].c[c] = el.value;
}
function peSetTitle(el) {
  const d = state.protoEdit;
  if (!d) return;
  const s = +el.getAttribute("data-s");
  if (d.draft.sections[s]) d.draft.sections[s].title = el.value;
}
if (typeof window !== "undefined") { window.peSet = peSet; window.peSetTitle = peSetTitle; }

function filteredRequests() {
  let rows = state.requests.filter(function (r) { return r.division === state.division; });
  const f = state.specialFilter;
  if (f === "dueWeek") {
    rows = rows.filter(function (r) { return r.reportNeededBy && new Date(r.reportNeededBy) <= new Date(Date.now() + 7 * 864e5); });
  } else if (f === "overdue") {
    rows = rows.filter(function (r) { return r.reportNeededBy && new Date(r.reportNeededBy) < new Date(new Date().toISOString().slice(0, 10)); });
  } else if (f === "issues") {
    rows = rows.filter(function (r) { return (r.issues || "").trim() !== ""; });
  } else if (state.filter !== "All Test Requests") {
    rows = rows.filter(function (r) { return r.status === state.filter; });
  }
  const q = state.search.trim().toLowerCase();
  if (q) {
    /* v1.43.0: GAL Training slides 17-18 — multiple values in the same search field, no exact
       match required: every space/comma separated token is matched as a substring on any field */
    const tokens = q.split(/[\s,]+/).filter(Boolean);
    rows = rows.filter(function (r) {
      const hay = [r.id, r.supplier, r.testPlan, r.specification, r.category, r.status, r.faCode, r.millStyle, r.sampleStyle, r.poNumber, r.productCode, r.assignee]
        .map(function (v) { return String(v == null ? "" : v).toLowerCase(); });
      return tokens.some(function (t) { return hay.some(function (h) { return h.indexOf(t) !== -1; }); });
    });
  }
  return rows.sort(function (a, b) { return b.id - a.id; });
}

/* v1.44.0: Division অনুযায়ী Test Plan — G-Star Raw division/program-এ G-Star Protocol গুলো দেখাবে
   (আগে সবসময় LS&Co plans আসত; G-Star protocol কখনো আসত না)। Manual protocols সব division-এ যোগ হয়। */
function testPlansForDivision(division) {
  const dv = String(division || state.division || "");
  const manual = (typeof manualProtos !== "undefined" ? manualProtos : []).map(function (p) { return p.name; });
  if (dv.indexOf("G-Star") !== -1) {
    const g = (typeof GSTAR_PROTOCOL_NAMES !== "undefined" && GSTAR_PROTOCOL_NAMES.length) ? GSTAR_PROTOCOL_NAMES.slice() : TEST_PLANS.slice();
    return g.concat(manual);
  }
  return TEST_PLANS.concat(manual);
}

/* v1.46.0: Division-অনুযায়ী ড্রপডাউন তালিকা — G-Star Raw হলে G-Star related মান,
   বাকি সব Division-এ LS&Co মান */
function optionsForDivision(key, division) {
  const dv = String(division || state.division || "");
  const isG = dv.indexOf("G-Star") !== -1;
  if (key === "program") return (isG ? GSTAR_PROGRAMS : PROGRAMS).slice();
  if (key === "specification") return (isG ? GSTAR_SPECIFICATIONS : SPECIFICATIONS).slice();
  if (key === "category") return (isG ? GSTAR_CATEGORIES : CATEGORIES).slice();
  if (key === "subBrand") return (isG ? GSTAR_SUB_BRANDS : SUB_BRANDS).slice();
  return [];
}
function newWizardData() {
  return {
      division: state.division,
      /* v1.46.0: Division-অনুযায়ী default — G-Star হলে G-Star মান */
      program: (function () { const po = optionsForDivision("program", state.division); return po.indexOf(state.program) !== -1 ? state.program : po[0]; })(),
      supplier: "",
      assignee: ASSIGN_TO[0],
      reportCategory: REPORT_CATEGORIES[0],
      subBrand: optionsForDivision("subBrand", state.division)[0],
      /* v1.47.0: G-Star SAMPLE INFORMATION - only these details are needed for a G-Star TRF */
      buyerNo: "G-Star Raw C.V.",
      sampleDate: "",
      sfc: "",
      fabricNature: "Non-denim",
      styleName: "",
      mainFabric: "",
      testPackageG: "",
      washInfo: "",
      revisionRemark: "",
      fullTest: true,
      faCode: "",
      market: MARKETS[0],
      marketRemarks: "",
      testType: "Full Test",
      testNature: "Routine",
      consumerGroup: "Men's",
      fabricType: FABRIC_TYPES[0],
      fabricPurchWt: "",
      fabric3hlWt: "",
      fiberContent: "",
      elongation: "",
      modulus: "",
      garmentVendor: "",
      finishName: "",
      fabricWidth: "",
      sampleStyle: "",
      millStyle: "",
      sampleQty: "1",
      sampleDescription: "",
      testPlan: testPlansForDivision(state.division)[0],
      specification: optionsForDivision("specification", state.division)[0],
      category: optionsForDivision("category", state.division)[0],
      labType: "Independent/Third-party Lab",
      lab: "",
      labSite: "",
      serviceLevel: SERVICE_LEVELS[0],
      reportNeededBy: "",
      labContact: "",
      partialTest: false,
      includeDataSheet: true,
      relatedTrfs: "",
      specificTesting: "",
      notes: "",
      productCode: "",
      colorName: "",
      ffcLookCode: "",
      season: "",
      endUse: "",
      poNumber: "",
      poQty: "",
      sampleCount: "1",
      sampleSize: "",
      manufactureDate: "",
      fabricFinish: "Regular Finish",
      dyeingMethod: "Piece Dye (fabric)",
      dyeType: "Reactive",
      weaveType: "2/2 RHT",
      endsWales: "",
      picksCourses: "",
      yarnCountWarp: "",
      yarnCountWeft: "",
      yarnType: "",
      nominatedSupplier: "",
      supplierType: "",
      supplierTypeRemarks: "",
      recycledMaterials: "No",
      recycledRemarks: "",
      productCategory: "",
      vendorsSourced: "",
      vendorsSourcedRemarks: "",
      cpscCertType: "",
      sundryDescription: "",
      sundryRefCode: "",
      sundryItemLocation: "",
      awbNumber: "",
      courier: "",
      awbDateReceived: "",
      launderException: "",
      certificates: [],
      testPackages: [],
      photos: [],
      packages: [],
      documents: []
  };
}

/* v1.35.0: একটি নাম একটি অপশন — একই শব্ল কভি দুইবার থাকবে না
   (exact + case/whitespace-insensitive duplicate বাদ) — dropdown-এ কভি একই নাম দুইবার দেখাবে না */
function dedupeOpts(arr) {
  const seen = {};
  const out = [];
  (arr || []).forEach(function (o) {
    if (o === "" || o === null || o === undefined) return;
    const k = String(o).replace(/\s+/g, " ").trim().toLowerCase();
    if (seen[k]) return;
    seen[k] = true;
    out.push(o);
  });
  return out;
}

function startWizard() {
  /* v1.41.0: Related Test Request — মূল request-এর তথ্য দিয়ে wizard শুরু হবে;
     Submit করলে Report Number হবে <original>.1, .2, .3 ... (যেমন 111212 → 111212.1) */
  const relId = state.relatedOf;
  const d = newWizardData();
  let boxes = [];
  if (relId) {
    const orig = state.requests.find(function (r) { return r.id === relId; });
    if (orig) {
      Object.keys(d).forEach(function (k) { if (orig[k] !== undefined && orig[k] !== null) d[k] = orig[k]; });
      d.fullTest = orig.testType !== "Partial Test";
      if (orig.customData) Object.keys(orig.customData).forEach(function (k) { d[k] = orig.customData[k]; });
      boxes = (orig.customFields || []).map(function (b) { return { id: b.id, label: b.label, step: b.step || 0 }; });
      d.testPackages = (orig.testPackages || []).map(function (x) { return JSON.parse(JSON.stringify(x)); });
    }
  }
  state.wizard = { step: 0, tab: "REQUEST", data: d, errors: {}, boxes: boxes };
  state.editId = null;
  state.view = "new";
  render();
}

/* Submit lock — একবার Submit হয়ে গেলে (Draft ছাড়া যেকোনো status) request আর Edit করা যাবে না */
function isReqLocked(req) {
  return !!req && !!req.status && req.status !== "Draft";
}

/* Full-information edit: reopen an existing Test Request in the wizard (Settings → Test Requests) */
function startEditWizard(id, allowLocked) {
  const req = state.requests.find(function (r) { return r.id === id; });
  if (!req) { toast("Request not found", "error"); render(); return; }
  /* Submit lock: Draft ছাড়া অন্য status-এর request আর Edit করা যাবে না */
  if (isReqLocked(req) && !allowLocked) { toast("\u098f\u0987 Test Request Submit \u09b9\u09df\u09c7 \u0997\u09c7\u099b\u09c7 \u2014 \u098f\u0996\u09a8 \u0986\u09b0 Edit \u0995\u09b0\u09be \u09af\u09be\u09ac\u09c7 \u09a8\u09be", "error"); render(); return; }
  state.editUnlock = !!allowLocked; /* v1.39.0: pencil path unlocks submit-lock */
  const d = newWizardData();
  Object.keys(d).forEach(function (k) { if (req[k] !== undefined && req[k] !== null) d[k] = req[k]; });
  d.fullTest = req.testType !== "Partial Test";
  if (req.customData) Object.keys(req.customData).forEach(function (k) { d[k] = req.customData[k]; });
  state.wizard = { step: 0, tab: "REQUEST", data: d, errors: {}, boxes: (req.customFields || []).map(function (b) { return { id: b.id, label: b.label, step: b.step || 0 }; }) };
  state.editId = id;
  state.view = "new";
  render();
}

/* Apply wizard edits back onto the existing request, preserving id/status/history/results */
function wizardApplyEdit() {
  const d = state.wizard.data;
  const req = state.requests.find(function (r) { return r.id === state.editId; });
  if (!req) { state.wizard = null; state.editId = null; state.view = "list"; render(); return; }
  /* defense: Submit হয়ে গেছে request আর সেভ হবে না */
  if (isReqLocked(req) && !state.editUnlock) { state.editUnlock = false; toast("এই Test Request Submit হয়ে গেছে — এখন আর Edit করা যাবে না", "error"); state.wizard = null; state.editId = null; state.view = "list"; render(); return; }
  state.editUnlock = false; /* one-shot unlock */
  const upd = buildRequestFromWizard(d, req.status);
  ["id", "status", "conclusion", "validUntil", "createdAt", "history", "testSel", "testSelSaved", "testSelSavedAt",
   "testSetupComp", "testSetupPkg", "results", "attachments", "resultData", "labResults"].forEach(function (k) { upd[k] = req[k]; });
  Object.keys(upd).forEach(function (k) { req[k] = upd[k]; });
  (req.history = req.history || []).push({ at: new Date().toLocaleString(), action: "Full information updated (Settings \u2192 Test Requests)" });
  saveRequests();
  toast("Test Request #" + req.id + " updated", "success");
  state.wizard = null;
  state.editId = null;
  state.view = "detail";
  state.detailId = req.id;
  state.detailTab = "APPLICANT CONTACT";
  render();
}

/* v1.45.0: একই শব্দ একই রূপে — নাম মেলানোর সময় স্পেস ও বড়-ছোট হরফ উপেক্ষা করা হয় */
function normOptKey(s) { return String(s == null ? "" : s).replace(/\s+/g, " ").trim().toLowerCase(); }
/* v1.45.0: select/input-এ যা দেখা যাচ্ছে ঠিক সেটাই wizard state-এ থাকবে —
   ব্রাউজার change event কোনভাবেই মিস হলে NEXT/সাবমিট-এ ভুয়া "Supplier is required" আর দেখাবে না */
function syncWizardFieldsFromDom() {
  if (!state.wizard) return false;
  const d = state.wizard.data;
  const root = document.getElementById("main");
  if (!root || !root.querySelectorAll) return false;
  let changed = false;
  Array.prototype.slice.call(root.querySelectorAll("[data-bind]")).forEach(function (el) {
    const key = el.getAttribute("data-bind");
    if (!key || key === "includeDataSheet" || key === "fullTestSelect") return;
    /* শুধু আসল input/select/textarea সিঙ্ক হবে — wizard-set chip button-এর মত বাটন (data-bind থাকে) বাদ */
    if (el.tagName !== "SELECT" && el.tagName !== "INPUT" && el.tagName !== "TEXTAREA") return;
    if (el.disabled) return;
    if (!(key in d)) return;
    if (el.value === "__edit__") return;
    let v = String(el.value == null ? "" : el.value).trim();
    /* ক্যানোনিকাল ম্যাপিং: তালিকার একটি এনট্রির সাথে (স্পেস/কেস উপেক্ষা করে) মিললে ঠিক সেই এনট্রি ব্যবহার হবে — একটি নাম একটি রূপ */
    if (v && el.tagName === "SELECT") {
      const m = Array.prototype.filter.call(el.options, function (o) { return o.value !== "__edit__" && normOptKey(o.value) === normOptKey(v); })[0];
      if (m) v = String(m.value).trim();
    }
    if (d[key] !== v) { d[key] = v; changed = true; }
  });
  return changed;
}

function wizardValidate(step) {
  const d = state.wizard.data;
  const e = {};
  if (step === 0) {
    if (!d.division || !String(d.division).trim()) e.division = "Select a Division to create a new Test Request";
    if (!d.supplier || !String(d.supplier).trim()) e.supplier = "Supplier is required";
  }
  if (step === 1) {
    if (!d.testPlan) e.testPlan = "Test Plan is required";
    if (!d.specification) e.specification = "Specification is required";
  }
  if (step === 2) {
    /* v1.47.0: G-Star division - SAMPLE INFORMATION is captured at step 0; no LS&Co style validation */
    if (String(d.division || state.division || "").indexOf("G-Star") === -1) {
    if (!d.millStyle) e.millStyle = "Mill Style is required";
    /* v1.43.0: GAL Training slide 9 — Mill style/Sample Style: alphanumeric only, without spaces */
    else if (!/^[A-Za-z0-9]+$/.test(String(d.millStyle).trim())) e.millStyle = "Alphanumeric characters only, without spaces. Correct: ABC123 \u2014 Incorrect: ABC 123, ABC-123, ABC/123";
    if (d.sampleStyle && !/^[A-Za-z0-9]+$/.test(String(d.sampleStyle).trim())) e.sampleStyle = "Alphanumeric characters only, without spaces. Correct: ABC123";
    }
  }
  if (step === 3 && d.labType !== "Schedule Later") {
    if (!d.lab) e.lab = "Testing Lab is required";
    if (!d.labSite) e.labSite = "Testing Lab Site is required";
    if (!d.reportNeededBy) e.reportNeededBy = "Report Needed by is required";
  }
  if (step === 4 && !d.fullTest && !d.partialTest) e.testing = "Select Full Test or Partial Test";
  state.wizard.errors = e;
  return Object.keys(e).length === 0;
}

function buildRequestFromWizard(d, status) {
  return {
    id: state.nextId++,
    division: d.division,
    program: d.program,
    status: status,
    conclusion: "-",
    validUntil: "",
    testPlan: d.testPlan,
    specification: d.specification,
    category: d.category,
    supplier: d.supplier,
    assignee: d.assignee,
    reportCategory: d.reportCategory,
    subBrand: d.subBrand,
    /* v1.47.0: G-Star SAMPLE INFORMATION fields */
    buyerNo: d.buyerNo,
    sampleDate: d.sampleDate,
    sfc: d.sfc,
    fabricNature: d.fabricNature,
    styleName: d.styleName,
    mainFabric: d.mainFabric,
    testPackageG: d.testPackageG,
    washInfo: d.washInfo,
    revisionRemark: d.revisionRemark,
    faCode: d.faCode,
    market: d.market,
    marketRemarks: d.marketRemarks,
    testType: d.testType || (d.fullTest ? "Full Test" : "Partial Test"),
    testNature: d.testNature,
    consumerGroup: d.consumerGroup,
    fabricType: d.fabricType,
    fabricPurchWt: d.fabricPurchWt,
    fabric3hlWt: d.fabric3hlWt,
    fiberContent: d.fiberContent,
    elongation: d.elongation,
    modulus: d.modulus,
    garmentVendor: d.garmentVendor,
    finishName: d.finishName,
    fabricWidth: d.fabricWidth,
    sampleStyle: d.sampleStyle,
    millStyle: d.millStyle,
    sampleQty: d.sampleQty,
    sampleDescription: d.sampleDescription,
    labType: d.labType,
    lab: d.lab,
    labSite: d.labSite,
    serviceLevel: d.serviceLevel,
    reportNeededBy: d.reportNeededBy,
    labContact: d.labContact,
    partialTest: d.partialTest,
    includeDataSheet: d.includeDataSheet,
    relatedTrfs: d.relatedTrfs,
    specificTesting: d.specificTesting,
    notes: d.notes,
    productCode: d.productCode,
    colorName: d.colorName,
    season: d.season,
    endUse: d.endUse,
    certificates: d.certificates,
    packages: d.packages,
    testPackages: d.testPackages || [],
    photos: d.photos || [],
    documents: d.documents,
    customData: (function () { const o = {}; Object.keys(d || {}).forEach(function (k) { if (k.indexOf("cf_") === 0) o[k] = d[k]; }); return o; })(),
    customFields: (function () {
      const out = (state.wizard && state.wizard.boxes ? state.wizard.boxes.map(function (b) { return { id: b.id, label: b.label, step: b.step || 0 }; }) : []);
      /* boxes added from Settings → Access Panel (Field Manager) save with the request too */
      ["w0", "w1", "w2", "w3", "w4", "w5"].forEach(function (sec) {
        (fieldCfg.custom[sec] || []).forEach(function (cf) {
          if (out.some(function (b) { return b.id === cf.id; })) return;
          const v = d["cf_" + cf.id];
          if (v !== undefined && String(v).trim() !== "") out.push({ id: cf.id, label: cf.label, step: Number(sec.slice(1)) });
        });
      });
      return out;
    })(),
    issues: "",
    createdAt: new Date().toISOString().slice(0, 10),
    history: [{ at: new Date().toLocaleString(), action: status === "Draft" ? "Created as Draft" : "Created and Submitted" }]
  };
}

function isSuperAdmin() { return sessionRole() === "superadmin"; }
/* ---- Role permission matrix (v1.30.0) ---- */
/* v1.37.0: Role matrix — user-এর নিজের spec অনুযায়ী:
   Owner = সব; Admin = সব (Access Panel ছাড়া); Manager Role = TRF+Lab entry;
   User Role / User Role TRF = শুধু TRF submit; Buyer Manager = সব report + Override;
   Buyer User = সব report + download + TRF submit; In-house Lab/Supplier/3rd Party = আগের মত */
function canSubmitTrf() { return ["superadmin", "admin", "managerrole", "userrole", "usertrf", "user", "supplier", "supsub"].indexOf(sessionRole()) !== -1; }
function canLabEntry() { return ["superadmin", "admin", "managerrole", "labtech", "supplier", "thirdlab"].indexOf(sessionRole()) !== -1; }
function canOverrideConc() { return ["superadmin", "admin", "manager"].indexOf(sessionRole()) !== -1; }
function userSupplier() { const u = sessionUser(); if (u && u.supplier) return u.supplier; return (typeof state !== "undefined" && state && state.roleView) ? SUPPLIERS[0] : ""; }
function userLab() { const u = sessionUser(); if (u && u.lab) return u.lab; return (typeof state !== "undefined" && state && state.roleView) ? LABS[0] : ""; }
function canSeeReq(r) {
  const role = sessionRole();
  if (role === "supplier" || role === "supsub") return (r.supplier || "") === userSupplier();
  if (role === "thirdlab") return (r.lab || "") === userLab();
  return true;
}
function scopedRequests(list) { return list.filter(function (r) { return canSeeReq(r); }); }

function syncFieldMgrNav() {
  /* Access Panel moved into the Settings page — sidebar ADMIN section removed */
}

/* ---------- v1.32.0: Profile & Preferences (user menu upgrade) ---------- */
const LS_PREFS_KEY = "tre_prefs_v1";
let prefs = (function () {
  try { const s = JSON.parse(localStorage.getItem(LS_PREFS_KEY) || "null"); if (s && typeof s === "object") return s; } catch (e) {}
  return { defaultDivision: "", landing: "list", emailDigest: false, notifTrf: true, notifResults: true, notifApprovals: true };
})();
function savePrefs() { try { localStorage.setItem(LS_PREFS_KEY, JSON.stringify(prefs)); return true; } catch (e) { return false; } }
function applyPrefs() {
  if (prefs.defaultDivision && DIVISIONS.indexOf(prefs.defaultDivision) > -1 && state.division !== prefs.defaultDivision) setDivision(prefs.defaultDivision);
  if (prefs.landing && ["list", "dashboard", "reports"].indexOf(prefs.landing) > -1) state.view = prefs.landing;
}
function userInitials(u) {
  const n = ((u && u.name) ? u.name : "U").trim();
  const parts = n.split(/\s+/).map(function (x) { return x.replace(/^[^A-Za-z0-9]+|[^A-Za-z0-9]+$/g, ""); }).filter(function (x) { return x; });
  if (!parts.length) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
function userEmail(u) {
  if (!u) return "admin@lsco.com";
  if (u.username.indexOf("@") > -1) return u.username;
  return u.username.replace(/[^a-zA-Z0-9._-]/g, "") + "@lsco.com";
}
function syncUserMenu() {
  const head = document.getElementById("userMenuHead");
  if (!head) return;
  const u = sessionUser();
  const av = document.getElementById("userMenuAvatar");
  if (av) av.textContent = userInitials(u);
  const nm = document.getElementById("userMenuName");
  if (nm) nm.textContent = u ? u.name : "Administrator";
  const em = document.getElementById("userMenuEmail");
  if (em) em.textContent = userEmail(u);
  const rl = document.getElementById("userMenuRole");
  if (rl) rl.textContent = u ? roleName(u.role) : "Owner";
  const ab = document.getElementById("avatarBtn");
  if (ab) ab.textContent = userInitials(u);
}
/* v1.36.0: Role Wise View — topbar menu + banner */
function syncRoleView() {
  const wrap = document.getElementById("roleViewWrap");
  const menu = document.getElementById("roleViewMenu");
  const bar = document.getElementById("roleViewBar");
  if (!wrap || !menu) return;
  if (!isRealAdmin()) { wrap.style.display = "none"; if (bar) bar.style.display = "none"; return; }
  wrap.style.display = "";
  const rv = state.roleView || "";
  const btn = document.getElementById("roleViewBtn");
  if (btn) btn.innerHTML = "&#128065; Role View" + (rv ? ": <b>" + esc(roleName(rv)) + "</b>" : "") + ' <span class="caret">\u25be</span>';
  menu.innerHTML = '<div class="drop-head">Role Wise View</div>' +
    ROLES.map(function (r) {
      return '<button class="drop-item" data-action="roleview-set" data-role="' + esc(r.id) + '">' +
        (rv === r.id ? "&#9989; " : "&#128100; ") + esc(r.name) +
        ' <span class="drop-sub">' + esc(r.access) + "</span></button>";
    }).join("") +
    (rv ? '<div class="drop-sep"></div><button class="drop-item drop-danger" data-action="roleview-exit">&#10060; Exit Role View</button>' : "");
  if (bar) {
    if (rv) {
      const r0 = ROLES.filter(function (x) { return x.id === rv; })[0];
      bar.innerHTML = '<span>&#128065;</span> <b>Role Wise View:</b> ' + esc(r0 ? r0.name : rv) +
        ' <span style="opacity:.85">— ' + esc(r0 ? r0.access : "") + '</span>' +
        ' <button class="btn btn-outline" style="margin-left:12px;padding:2px 10px;font-size:12px;background:transparent;border-color:#fff;color:#fff" data-action="roleview-exit">❌ Exit</button>';
      bar.style.display = "flex";
    } else bar.style.display = "none";
  }
}

function viewProfile() {
  const u = sessionUser();
  if (!u) { state.view = "list"; return viewList(); }
  const parts = (u.name || "").trim().split(/\s+/).filter(function (x) { return x; });
  const first = parts[0] || "";
  const last = parts.length > 1 ? parts[parts.length - 1] : "";
  const middle = parts.length > 2 ? parts.slice(1, parts.length - 1).join(" ") : "";
  const mgrs = usersList.filter(function (x) { return x.role === "manager"; }).map(function (x) { return esc(x.name); }).join(", ") || "&#8212;";
  const company = u.supplier || u.lab || "Levi Strauss & Co.";
  const pw = function (id, label, val) {
    return '<div class="field"><label>' + label + "</label>" +
      '<div style="display:flex;gap:6px;align-items:center"><input id="' + id + '" type="password" placeholder="&#9679;&#9679;&#9679;&#9679;&#9679;&#9679;&#9679;&#9679;" value="' + esc(val || "") + '" style="flex:1">' +
      '<button class="btn btn-outline btn-sm" type="button" data-action="pf-eye" data-target="' + id + '" title="Show / Hide">&#128065;</button></div></div>';
  };
  const notif = function (key, label, desc) {
    return '<label class="pf-notif"><input type="checkbox" data-pref="' + key + '"' + (prefs[key] ? " checked" : "") + "> <span><b>" + label + "</b>" + (desc ? '<br><span class="doc-meta">' + desc + "</span>" : "") + "</span></label>";
  };
  return '<div class="page-head"><div><div class="page-title">&#128100; Profile</div>' +
    '<div class="page-sub">USER PROFILE &amp; NOTIFICATION PREFERENCES</div></div>' +
    '<div class="toolbar"><span class="chip chip-blue">' + esc(roleName(u.role)) + "</span></div></div>" +
    '<div class="pf-grid">' +
    /* ---- left: USER PROFILE ---- */
    '<div class="section-block"><div class="section-title">USER PROFILE</div>' +
    '<div class="doc-meta" style="margin-bottom:6px">Please contact your manager for corrections needed in non-editable fields.</div>' +
    '<div class="doc-meta" style="margin-bottom:12px">If you use multiple brand/retailer sites, your email and password are the same for all sites.</div>' +
    '<div class="pf-form">' +
    '<div class="field"><label>Email</label><input type="email" value="' + esc(userEmail(u)) + '" readonly disabled title="Email is not editable &#8212; contact your manager" style="background:var(--gray-light);color:var(--gray)"></div>' +
    pw("pfPass", "Password", "") + pw("pfPass2", "Confirm Password", "") +
    '<div class="field"><label>First Name <span style="color:var(--red)">*</span></label><input id="pfFirst" value="' + esc(first) + '"></div>' +
    '<div class="field"><label>Middle Name</label><input id="pfMiddle" value="' + esc(middle) + '"></div>' +
    '<div class="field"><label>Last Name</label><input id="pfLast" value="' + esc(last) + '"></div>' +
    '<div class="field"><label>Phone Number</label><input id="pfPhone" value="' + esc(u.phone || "") + '" placeholder="+880 ..."></div>' +
    '<button class="btn btn-primary" style="margin-top:4px" data-action="pf-save">SAVE CHANGES</button>' +
    "</div>" +
    '<div class="section-block" style="margin-top:14px;background:var(--gray-light);border-style:dashed"><div class="section-title" style="font-size:13px">COMPANY INFORMATION</div>' +
    '<div style="font-weight:700;margin-bottom:2px">' + esc(company) + "</div>" +
    '<div class="doc-meta">Associated Managers</div>' +
    '<div style="font-size:13.5px">' + mgrs + "</div>" +
    (u.alias ? '<div class="doc-meta" style="margin-top:6px">Organization Alias: ' + esc(u.alias) + "</div>" : "") +
    "</div></div>" +
    /* ---- right: NOTIFICATION PREFERENCES ---- */
    '<div class="section-block"><div class="section-title">NOTIFICATION PREFERENCES</div>' +
    '<div class="doc-meta" style="margin-bottom:10px">Choose which events send you notifications. \\u09aa\\u09cd\\u09b0\\u09a4\\u09bf\\u099f\\u09bf \\u09aa\\u09b0\\u09bf\\u09ac\\u09b0\\u09cd\\u09a4\\u09a8 \\u09b8\\u09be\\u09a5\\u09c7 \\u09b8\\u09be\\u09a5\\u09c7 \\u09b8\\u09be\\u09ad \\u09b9\\u09af\\u09bc\\u0964</div>' +
    notif("notifTrf", "TRF Submitted", "\\u09a8\\u09a4\\u09c1\\u09a8 Test Request submit \\u09b9\\u09b2\\u09c7 \\u099c\\u09be\\u09a8\\u09be\\u09a8")
    + notif("notifResults", "Results Published", "Lab \\u09b0\\u09c7\\u099c\\u09b2\\u09cd\\u099f \\u09aa\\u09be\\u0993\\u09af\\u09bc\\u09be \\u0997\\u09c7\\u09b2\\u09c7 \\u099c\\u09be\\u09a8\\u09be\\u09a8")
    + notif("notifApprovals", "Approvals &amp; Concessions", "\\u0985\\u09a8\\u09c1\\u09ae\\u09cb\\u09a6\\u09a8 \\u0993 Concession \\u0986\\u09aa\\u09a1\\u09c7\\u099f \\u09b9\\u09b2\\u09c7 \\u099c\\u09be\\u09a8\\u09be\\u09a8")
    + notif("emailDigest", "Weekly Summary Email", "\\u09aa\\u09cd\\u09b0\\u09a4\\u09bf \\u09b8\\u09aa\\u09cd\\u09a4\\u09be\\u09b9 \\u0986\\u09ae\\u09be\\u09b0 Test Request-\\u09c7\\u09b0 \\u09b8\\u09be\\u09b0\\u09be\\u0982\\u09b6 (demo)") +
    '<div class="doc-meta" style="margin-top:10px">&#9432; \\u098f\\u0987 \\u09aa\\u09be\\u0993\\u09af\\u09bc\\u09be \\u09ac\\u09cd\\u09b0\\u09be\\u0989\\u099c\\u09be\\u09b0-\\u09c7 \\u09b8\\u0987\\u09ad \\u09b9\\u09af\\u09bc \\u098f\\u09ac\\u0982 \\u09aa\\u09b0\\u09c7\\u09b0 login-\\u098f\\u0993 \\u09a5\\u09be\\u0995\\u09ac\\u09c7\\u0964</div>' +
    "</div>" +
    "</div>";
}

function viewPrefs() {
  const u = sessionUser();
  if (!u) { state.view = "list"; return viewList(); }
  const divOpts = '<option value="">&#8212; All Divisions &#8212;</option>' + DIVISIONS.map(function (dv) { return '<option value="' + esc(dv) + '"' + (prefs.defaultDivision === dv ? " selected" : "") + ">" + esc(dv) + "</option>"; }).join("");
  const landOpts = [["list", "Test Requests list"], ["dashboard", "Dashboard"], ["reports", "Reports"]].map(function (o) { return '<option value="' + o[0] + '"' + (prefs.landing === o[0] ? " selected" : "") + ">" + o[1] + "</option>"; }).join("");
  return '<div class="page-head"><div><div class="page-title">&#9881; Preferences</div>' +
    '<div class="page-sub">Personal defaults \\u2014 \\u098f\\u0996\\u09be\\u09a8\\u09c7 \\u09b8\\u09c7\\u099f \\u0995\\u09b0\\u09b2\\u09c7 \\u09aa\\u09cd\\u09b0\\u09a4\\u09bf\\u09ac\\u09be\\u09b0 login-\\u098f \\u09b8\\u09c7\\u0987 \\u0985\\u09ac\\u09b8\\u09cd\\u09a5\\u09be\\u09af\\u09bc \\u0996\\u09c1\\u09b2\\u09ac\\u09c7\\u0964</div></div></div>' +
    '<div class="section-block"><div class="section-title">Workspace Defaults</div>' +
    '<div class="summary-grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr))">' +
    '<div class="field"><label>Default Division</label><select data-pref="defaultDivision">' + divOpts + '</select><div class="doc-meta">Login-\\u098f\\u09b0 \\u09aa\\u09b0 \\u098f\\u0987 division \\u0986\\u0997\\u09c7 \\u09b8\\u09c7\\u09b2\\u09c7\\u0995\\u09cd\\u099f \\u09a5\\u09be\\u0995\\u09ac\\u09c7\\u0964</div></div>' +
    '<div class="field"><label>Landing Page</label><select data-pref="landing">' + landOpts + '</select><div class="doc-meta">Login-\\u098f\\u09b0 \\u09aa\\u09b0 \\u09af\\u09c7 \\u09aa\\u09c7\\u099c\\u09c7 \\u09a2\\u09c1\\u0995\\u09ac\\u09c7\\u0964</div></div>' +
    "</div></div>" +
    '<div class="section-block"><div class="section-title">Notifications</div>' +
    '<label style="display:flex;gap:8px;align-items:center;font-size:13.5px"><input type="checkbox" data-pref="emailDigest"' + (prefs.emailDigest ? " checked" : "") + "> Email me a weekly summary of my Test Requests (demo)</label></div>" +
    '<div class="doc-meta">Preferences \\u09b6\\u09c1\\u09a7\\u09c1 \\u098f\\u0987 browser-\\u098f \\u09b8\\u0987\\u09ad \\u09b9\\u09af\\u09bc\\u0964</div>';
}

function discoverWizardFields() {
  const oldW = state.wizard;
  [0, 1, 2, 3, 4, 5].forEach(function (i) {
    try {
      state.wizard = { step: i, tab: "REQUEST", data: { division: DIVISIONS[0], program: PROGRAMS[0], certificates: [], packages: [], documents: [] }, errors: {} };
      const html = viewWizard();
      const known = fieldCfg.known["w" + i] || {};
      const re = /<label>([^<]+)</g; let m;
      while ((m = re.exec(html))) { const lb = normLb(m[1]); if (lb) known[lb] = 1; }
      fieldCfg.known["w" + i] = known;
    } catch (e) {}
  });
  state.wizard = oldW;
  saveFieldCfg();
}

function postProcessWizardFields() {
  if (!state.wizard) return;
  const sec = "w" + state.wizard.step;
  const main = document.getElementById("main");
  if (!main || !main.querySelectorAll) return;
  /* 1. apply saved box renames (✏ Edit box name) — template labels are always seed names */
  const ren = (fieldCfg.renamed = fieldCfg.renamed || {})[sec] || {};
  Array.prototype.forEach.call(main.querySelectorAll(".field"), function (el) {
    const lab = el.querySelector("label");
    if (!lab) return;
    const span = lab.querySelector(".req");
    const orig = normLb(lab.textContent);
    let fin = ren[orig] || orig, guard = 0;
    while (ren[fin] && guard++ < 5) fin = ren[fin];
    if (fin !== orig) {
      lab.textContent = fin + (span ? " " : "");
      if (span) lab.appendChild(span);
    }
    el.setAttribute("data-orig", orig);
  });
  const known = fieldCfg.known[sec] || {};
  let allFields = main.querySelectorAll(".field");
  Array.prototype.forEach.call(allFields, function (el) {
    const lab = el.querySelector("label");
    if (!lab) return;
    const lb = normLb(lab.textContent);
    if (lb) known[lb] = 1;
  });
  fieldCfg.known[sec] = known;
  saveFieldCfg();
  Array.prototype.forEach.call(allFields, function (el) {
    const lab = el.querySelector("label");
    if (!lab) return;
    if (fieldHidden(sec, lab.textContent)) el.parentNode.removeChild(el);
  });
  /* Box-structure Edit options (✕ delete, ✏ rename) live ONLY inside Settings →
     Access Panel (Field Manager) — the wizard stays clean for information entry. */
  const customs = fieldCfg.custom[sec] || [];
  if (customs.length) {
    let grid = null;
    Array.prototype.forEach.call(main.querySelectorAll(".form-grid"), function (g) { grid = g; });
    if (!grid) {
      const wb = main.querySelector(".wizard-body");
      if (wb) {
        const sb = document.createElement("div");
        sb.className = "section-block";
        sb.innerHTML = '<div class="section-title">Custom Fields</div><div class="form-grid"></div>';
        wb.appendChild(sb);
        grid = sb.querySelector(".form-grid");
      }
    }
    if (grid) {
      const d = state.wizard.data || {};
      const boxIds = (state.wizard && state.wizard.boxes ? state.wizard.boxes.map(function (b) { return b.id; }) : []);
      customs.forEach(function (cf) {
        /* already rendered as a request-level box (Additional Information) — avoid duplicate input */
        if (boxIds.indexOf(cf.id) !== -1) return;
        const div = document.createElement("div");
        div.className = "field";
        const lab = document.createElement("label");
        lab.textContent = cf.label;
        const inpEl = document.createElement("input");
        inpEl.setAttribute("data-bind", "cf_" + cf.id);
        inpEl.value = d["cf_" + cf.id] || "";
        div.appendChild(lab);
        div.appendChild(inpEl);
        grid.appendChild(div);
      });
    }
  }
}

function viewSettings() {
  const u = sessionUser() || { name: "Administrator", username: "admin" };
  const role = sessionRole() || "admin";
  const rmeta = ROLES.filter(function (r) { return r.id === role; })[0] || { name: role, access: "", desc: "" };
  const accRow = function (k, v) { return "<tr><td>" + esc(k) + "</td><td><b>" + esc(v) + "</b></td></tr>"; };
  return '<div class="page-head"><div><div class="page-title">&#9881; Settings</div>' +
    '<div class="page-sub">Account, access level and application information.</div></div></div>' +
    /* Edit & Delete hub — everything editable/deletable lives here, on top of Settings */
    '<div class="section-block" style="border-color:var(--blue);border-width:2px"><div class="section-title">&#9998; Edit &amp; &#10005; Delete &mdash; প্রয়োজন হলে এখান থেকে করুন</div>' +
    '<div class="doc-meta" style="margin-bottom:10px">Edit বা Delete করার প্রয়োজন হলে নিচের বাটন থেকে করুন — এই তিনটি জায়গাই Settings-এর ভিতরে:' +
    (isSuperAdmin() ? "" : " (Box/Dropdown Edit শুধু <b>Super Admin / Owner</b> দেখবে)") + '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px">' +
    '<div class="editcard"><b>&#128221; Test Requests</b><div class="doc-meta">যেকোনো Test Request-এর ফুল information Edit বা পুরো Request Delete</div>' +
    '<button class="btn btn-primary btn-sm" data-action="goto-reqmgmt">Edit / Delete Requests</button></div>' +
    (isSuperAdmin()
      ? '<div class="editcard"><b>&#128230; Field Boxes (Form)</b><div class="doc-meta">Box Rename (✏), Delete (✕), Add, Restore — New Request form ও Report-এর সব box</div>' +
        '<button class="btn btn-primary btn-sm" data-action="goto-fieldmgr">Edit / Delete Boxes</button></div>' +
        '<div class="editcard"><b>&#128203; Dropdown Lists</b><div class="doc-meta">Division, Supplier, Lab ইত্যাদি dropdown-এর option Edit / Delete / Add</div>' +
        '<button class="btn btn-primary btn-sm" data-action="goto-lists">Edit / Delete Options</button></div>'
      : '<div class="editcard"><b>&#128274; Field Boxes &amp; Dropdown Lists</b><div class="doc-meta">Box ও Dropdown option Edit/Delete শুধু Super Admin / Owner করতে পারবে</div></div>') +
    '</div></div>' +
    '<div class="section-block"><div class="section-title">&#128100; Account &amp; Access</div>' +
    '<div class="table-wrap"><table class="data"><tbody>' +
    accRow("Name", u.name) + accRow("Username", u.username) + accRow("Role", rmeta.name) +
    accRow("Access Level", rmeta.access || "-") + accRow("Description", rmeta.desc || "-") +
    "</tbody></table></div>" +
    (isSuperAdmin() ? '<div style="margin-top:10px"><button class="btn btn-primary" data-action="goto-fieldmgr">&#128101; Open Access Panel (Roles, Users, Field Manager)</button></div>' : '<div class="doc-meta" style="margin-top:8px">&#128274; Access Panel (Roles &amp; Users, Field Manager) শুধু Super Admin / Owner দেখতে পাবে।</div>') +
    "</div>" +
    '<div class="section-block"><div class="section-title">&#128187; Application</div>' +
    '<div class="table-wrap"><table class="data"><tbody>' +
    accRow("Application", "Test Request ERP") + accRow("Version", APP_VERSION) +
    accRow("Current Division", state.division) + accRow("Current Program", state.program) +
    "</tbody></table></div></div>" +
    '<div class="section-block"><div class="section-title">&#128194; Modules (Settings-এর ভিতরে)</div>' +
    '<div class="doc-meta" style="margin-bottom:8px">এই মডিউলগুলো এখন Settings-এর ভিতরে — নিচের বাটন থেকে খুলুন।</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
    '<button class="btn btn-outline" data-action="goto-approvals">&#128203; Approvals</button>' +
    '<button class="btn btn-outline" data-action="goto-docs">&#128193; Documents</button>' +
    '<button class="btn btn-outline" data-action="goto-protocols">&#128213; Protocols</button>' +
    '<button class="btn btn-outline" data-action="goto-testpkg">&#128230; Test Package Search</button>' +
    '<button class="btn btn-outline" data-action="goto-reqmgmt">&#128221; Test Requests (Edit / Delete)</button>' +
    (isSuperAdmin() ? '<button class="btn btn-outline" data-action="goto-lists">&#128203; Dropdown Lists (Edit)</button>' : '<div class="doc-meta">&#128274; Dropdown Lists (Edit) &mdash; শুধু Super Admin / Owner দেখতে পাবে</div>') +
    '<button class="btn btn-outline" data-action="goto-supplierusers">&#129485; Supplier Users</button>' +
    '<button class="btn btn-outline" data-action="goto-products">&#128085; Products/Materials</button>' +
    '<button class="btn btn-outline" data-action="goto-orders">&#129534; Orders</button>' +
    '<button class="btn btn-outline" data-action="goto-contacts">&#128101; Contacts</button>' +
    '<button class="btn btn-outline" data-action="goto-lab">&#129514; Laboratory</button>' +
    "</div></div>" +
    '<div class="section-block"><div class="section-title">&#128279; Quick Links</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
    '<button class="btn btn-outline" data-action="goto-dashboard">&#128202; Dashboard</button>' +
    '<button class="btn btn-outline" data-action="goto-protocols">&#128196; Protocols</button>' +
    '<button class="btn btn-outline" data-action="goto-new">+ New Test Request</button>' +
    "</div></div>";
}

/* resolve a box label through the rename chain (Settings → Field Manager renames) */
function renamedLabel(sec, orig) {
  const ren = (fieldCfg.renamed && fieldCfg.renamed[sec]) || {};
  let fin = ren[orig] || orig, guard = 0;
  while (ren[fin] && guard++ < 5) fin = ren[fin];
  return fin;
}

function viewFieldMgr() {
  if (!isSuperAdmin()) return '<div class="section-block"><div class="section-title">&#128274; Super Admin Only</div><div class="doc-meta">Access Panel (Field Manager) শুধু Super Admin / Owner ব্যবহার করতে পারবে।<br><b>কীভাবে ঢুকবেন:</b> Sign Out করে <b>superadmin / super123</b> দিয়ে লগইন করুন — তারপর বাম sidebar-এর ADMIN সেকশনে &#9881; Access Panel দেখা যাবে।</div></div>';
  const secs = [];
  WIZARD_STEPS.forEach(function (t, i) { secs.push({ key: "w" + i, title: "New Request — Step " + (i + 1) + ": " + t }); });
  Object.keys(REPORT_SECTIONS).forEach(function (k) { secs.push({ key: k, title: REPORT_SECTIONS[k].title }); });
  const cards = secs.map(function (s) {
    const known = Object.keys(fieldCfg.known[s.key] || {});
    const base = REPORT_SECTIONS[s.key] ? REPORT_SECTIONS[s.key].fields.slice() : [];
    const labels = [];
    base.concat(known).forEach(function (lb) { if (labels.indexOf(lb) === -1) labels.push(lb); });
    const customs = fieldCfg.custom[s.key] || [];
    const rows = labels.map(function (lb) {
      const hidden = fieldHidden(s.key, lb);
      const disp = renamedLabel(s.key, normLb(lb));
      return "<tr><td>" + esc(disp) + "</td>" +
        '<td style="width:60px;text-align:center"><button class="btn btn-outline btn-sm" title="Edit box name" data-action="fm-edit-field" data-sec="' + esc(s.key) + '" data-orig="' + esc(normLb(lb)) + '" data-cur="' + esc(disp) + '">&#9998;</button></td>' +
        '<td style="width:110px;text-align:center"><input type="checkbox"' + (hidden ? "" : " checked") + ' data-action="fm-toggle" data-sec="' + esc(s.key) + '" data-label="' + esc(lb) + '"></td></tr>';
    }).join("");
    const crows = customs.map(function (cf) {
      return "<tr><td><b>" + esc(cf.label) + '</b> <span class="doc-meta">(custom)</span></td>' +
        '<td style="width:60px;text-align:center"><button class="btn btn-outline btn-sm" title="Edit box name" data-action="fm-edit-field" data-sec="' + esc(s.key) + '" data-cid="' + esc(cf.id) + '" data-cur="' + esc(cf.label) + '">&#9998;</button></td>' +
        '<td style="width:110px;text-align:center"><button class="btn btn-outline btn-sm" data-action="fm-delcustom" data-sec="' + esc(s.key) + '" data-id="' + esc(cf.id) + '">&#10005; Remove</button></td></tr>';
    }).join("");
    return '<div class="section-block"><div class="section-title">' + esc(s.title) + "</div>" +
      (rows || crows
        ? '<div class="table-wrap"><table class="data"><thead><tr><th>Field Box</th><th style="width:60px">Edit</th><th style="width:110px">Visible</th></tr></thead><tbody>' + rows + crows + "</tbody></table></div>"
        : '<div class="doc-meta">No field boxes discovered for this section yet.</div>') + "</div>";
  }).join("");
  const secOpts = secs.map(function (s) { return '<option value="' + esc(s.key) + '">' + esc(s.title) + "</option>"; }).join("");
  const protoRows = manualProtos.map(function (p) {
    return "<tr><td><b>" + esc(p.name) + "</b><div class=\"doc-meta\">" + esc(p.standard) + " &middot; " + esc(p.fileName) + " &middot; " + (Math.round(p.size / 1024) || 0) + " KB &middot; " + esc(p.addedAt) + "</div></td>" +
      '<td style="width:220px;text-align:right"><button class="btn btn-outline btn-sm" data-action="mp-dl" data-id="' + esc(p.id) + '">&#11015; Download</button> ' +
      '<button class="btn btn-outline btn-sm" data-action="mp-view" data-name="' + esc(p.name) + '">&#128065; View</button> ' +
      '<button class="btn btn-outline btn-sm" data-action="mp-del" data-id="' + esc(p.id) + '">&#10005; Remove</button></td></tr>';
  }).join("");
  const curSess = localStorage.getItem(LS_SESSION_KEY);
  const roleRows = ROLES.map(function (r) {
    const cnt = usersList.filter(function (u) { return u.role === r.id; }).length;
    return "<tr><td><b>" + esc(r.name) + "</b></td><td>" + esc(r.access) + "</td><td>" + esc(r.desc) + "</td><td style=\"text-align:center\">" + cnt + "</td></tr>";
  }).join("");
  const userRows = usersList.map(function (u, i) {
    const uOpts = ROLES.map(function (r) { return '<option value="' + esc(r.id) + '"' + (u.role === r.id ? " selected" : "") + ">" + esc(r.name) + "</option>"; }).join("");
    const isSelf = curSess === u.username;
    const isOwner = u.username === "superadmin";
    const scopeInfo = (u.supplier ? '<div class="doc-meta">Supplier: ' + esc(u.supplier) + "</div>" : "") + (u.lab ? '<div class="doc-meta">Lab: ' + esc(u.lab) + "</div>" : "");
    return "<tr><td><b>" + esc(u.name) + "</b>" + (isSelf ? ' <span class="chip chip-blue">You</span>' : "") + scopeInfo + "</td><td>" + esc(u.username) + "</td>" +
      '<td><select data-action="ru-role" data-i="' + i + '"' + (isOwner || isSelf ? " disabled" : "") + ">" + uOpts + "</select></td>" +
      '<td style="text-align:right">' + (isOwner || isSelf ? '<span class="doc-meta">' + (isOwner ? "Owner" : "Logged in") + "</span>" : '<button class="btn btn-outline btn-sm" data-action="ru-del" data-i="' + i + '">&#10005; Remove</button>') + "</td></tr>";
  }).join("");
  return '<div class="page-head"><div><div class="page-title">&#9881; Access Panel</div>' +
    '<div class="page-sub">Super Admin / Owner &mdash; Roles &amp; User Access, Manual Protocol Upload এবং সব field box নিয়ন্ত্রণ (Field Manager)। পরিবর্তন সাথে সাথে New Request form ও report PDF-এ প্রযোজ্য হয়।</div></div></div>' +
    '<div class="section-block"><div class="section-title">&#128228; Manual Protocol Upload</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input id="mpName" placeholder="Protocol name (e.g. Wash Protocol v2)" style="min-width:260px">' +
    '<input id="mpStd" placeholder="Standard (e.g. ISO / Internal)" style="min-width:180px">' +
    '<input id="mpFile" type="file" accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.png,.jpg,.jpeg" style="min-width:240px">' +
    '<button class="btn btn-primary" data-action="mp-upload">&#11014; Upload Protocol</button></div>' +
    '<div class="doc-meta" style="margin-top:6px">Uploaded manual protocols appear as tabs on the G-Star Protocols page and can be viewed or downloaded from there. PDF files open directly in the browser. Max file size ~3.5 MB (browser storage limit).</div>' +
    (protoRows ? '<div class="table-wrap" style="margin-top:10px"><table class="data"><thead><tr><th>Uploaded Manual Protocols</th><th style="width:220px"></th></tr></thead><tbody>' + protoRows + "</tbody></table></div>" : '<div class="doc-meta" style="margin-top:8px">No manual protocols uploaded yet.</div>') +
    "</div>" +
    '<div class="section-block"><div class="section-title">&#127912; Logo Manager</div>' +
    '<div class="section-desc">TRF and Report PDF header logos. LS&Co divisions use the LS&amp;Co logo; G-Star division uses the G-Star logo below.</div>' +
    '<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start">' +
    '<div><div class="doc-meta" style="margin-bottom:4px">LS&amp;Co Logo (default)</div><img src="' + (typeof APP_LOGO_JPEG !== "undefined" ? APP_LOGO_JPEG : "") + '" alt="LS&amp;Co" style="width:120px;height:60px;object-fit:contain;border:1px solid var(--line);background:#fff;border-radius:6px;padding:4px"></div>' +
    '<div><div class="doc-meta" style="margin-bottom:4px">G-Star Logo (TRF &amp; Report)</div><img src="' + getGstarLogo() + '" alt="G-Star" style="width:120px;height:60px;object-fit:contain;border:1px solid var(--line);background:#fff;border-radius:6px;padding:4px"></div>' +
    '<div style="display:flex;flex-direction:column;gap:8px;justify-content:center">' +
    '<input id="gstarLogoFile" type="file" accept="image/png,image/jpeg,image/jpg,image/webp" style="display:none">' +
    '<button class="btn btn-primary" data-action="glogo-pick">&#11014; Update G-Star Logo</button>' +
    '<button class="btn btn-outline" data-action="glogo-reset">&#8635; Reset to Default</button>' +
    '</div></div>' +
    '<div class="doc-meta" style="margin-top:6px">Upload a PNG/JPG &mdash; it is auto-fitted to a 480&times;240 white canvas and saved in the browser. Every new G-Star TRF and Report PDF will carry it.</div>' +
    '</div>' +
    '<div class="section-block"><div class="section-title">&#128101; Roles &amp; User Access</div>' +
    '<div class="table-wrap"><table class="data"><thead><tr><th>Role</th><th style="width:190px">Access Level</th><th>Description</th><th style="width:70px">Users</th></tr></thead><tbody>' + roleRows + "</tbody></table></div>" +
    '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px"><button class="btn btn-primary" data-action="ru-open">&#65291; New User Account</button>' +
    '<span class="doc-meta">New Account Create \u0995\u09b0\u09a4\u09c7 \u0995\u09b2\u09bf\u0995 \u0995\u09b0\u09b2\u09c7 "New User" \u09ab\u09b0\u09ae \u0996\u09c1\u09b2\u09ac\u09c7 \u2014 Email, Password, Phone, Name, Organization Alias, Role, Supplier, Send Welcome Email</span></div>' +
    (userRows ? '<div class="table-wrap" style="margin-top:10px"><table class="data"><thead><tr><th>User</th><th style="width:150px">Username</th><th style="width:230px">Role</th><th style="width:120px"></th></tr></thead><tbody>' + userRows + "</tbody></table></div>" : '<div class="doc-meta" style="margin-top:8px">No users yet.</div>') +
    '<div class="doc-meta" style="margin-top:6px">Super Admin / Owner has All Access. Role পরিবর্তন করলে সাথে সাথে সেই user-এর পারমিশন বদলে যাবে। Owner (superadmin) account-এর role বদলানো যায় না এবং মুছে ফেলাও যায় না।</div>' +
    "</div>" +
    '<div class="section-block"><div class="section-title">Add a New Box (Custom Field)</div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><select id="fmSec" style="min-width:280px">' + secOpts + '</select>' +
    '<input id="fmLabel" placeholder="New box label (e.g. Order No)" style="min-width:220px">' +
    '<button class="btn btn-primary" data-action="fm-addcustom">+ Add Box</button>' +
    '<button class="btn btn-outline" data-action="fm-reset">Reset All to Default</button></div>' +
    '<div class="doc-meta" style="margin-top:6px">Untick a box below to remove (hide) it from the software. Tick it again to restore. Custom boxes added to a New Request step appear in the form and their values are saved with the request and printed in the PDF report (Sample Information). Custom boxes added to a Report section appear in that section of the PDF.</div></div>' + cards;
}

function wizardSaveDraft() {
  if (state.editId) { wizardApplyEdit(); return; }
  const req = buildRequestFromWizard(state.wizard.data, "Draft");
  state.requests.unshift(req);
  saveRequests();
  toast("Test Request saved as Draft (#" + req.id + ")", "success");
  state.wizard = null;
  state.view = "detail";
  state.detailId = req.id;
  render();
}

/* v1.38.0: TRF Review — নতুন Test Request submit করলে "Test Request Created" প্রিভিউ পেজ দেখাবে:
   এম্বেডেড PDF viewer-এ TRF প্রিভিউ + নিচে CANCEL ও SUBMIT TO LAB বাটন (user-এর স্ক্রিনশট অনুয়ায়ী) */
function cleanupTrfReview() {
  try { if (state.trfReviewUrl && window.URL && window.URL.revokeObjectURL) window.URL.revokeObjectURL(state.trfReviewUrl); } catch (e) {}
  state.trfReviewUrl = null;
  state.trfReviewUrlFor = null;
}
function viewTrfReview() {
  const req = getReq(state.trfReviewId);
  if (!req) { cleanupTrfReview(); state.view = "list"; return viewList(); }
  if (state.trfReviewUrlFor !== req.id || !state.trfReviewUrl) {
    cleanupTrfReview();
    try { state.trfReviewUrl = window.URL.createObjectURL(buildTrfPdf(req)); state.trfReviewUrlFor = req.id; }
    catch (e) { state.trfReviewUrl = null; }
  }
  const canSub = canSubmitTrf();
  return '<div class="page-head"><div><div class="page-title">Test Request Created</div>' +
    '<div class="page-sub">Review and submit this Test Request Form to the laboratory.</div></div>' +
    '<div style="text-align:right"><div style="font-size:22px;font-weight:700;color:var(--blue)">#' + req.id + '</div>' +
    '<div class="doc-meta">' + esc(req.division || "") + (req.program ? " &middot; " + esc(req.program) : "") +
    (req.requestedDate ? " &middot; " + esc(req.requestedDate) : "") + '</div></div></div>' +
    '<div class="card">' +
    (state.trfReviewUrl
      ? '<iframe src="' + state.trfReviewUrl + '" style="width:100%;height:680px;border:1px solid #c9d4de;background:#fff" title="TRF PDF Preview"></iframe>'
      : '<div class="doc-meta">PDF preview দেখানো যাচ্ছে না — নীচের বাটন দিয়ে Submit করতে পারবেন।</div>') +
    '</div>' +
    '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap">' +
    '<button class="btn btn-outline" data-action="trfreview-cancel">Cancel</button>' +
    (canSub ? '<button class="btn btn-primary" data-action="trfreview-submit">Submit to Lab</button>' : '') +
    '</div>';
}
/* v1.40.0: DONE র পর — "Reported" প্রিভিউ পেজ: report/TRF preview + download, তারপর window বন্ধ */
function viewReportDone() {
  const req = getReq(state.reportDoneId);
  if (!req) { cleanupTrfReview(); state.view = "list"; return viewList(); }
  if (state.trfReviewUrlFor !== "R" + req.id || !state.trfReviewUrl) {
    cleanupTrfReview();
    try { state.trfReviewUrl = window.URL.createObjectURL(buildReportPdf(req)); state.trfReviewUrlFor = "R" + req.id; }
    catch (e) { state.trfReviewUrl = null; }
  }
  return '<div class="page-head"><div><div class="page-title">✅ Reported &mdash; Test Report Submitted</div>' +
    '<div class="page-sub">Test Request #' + req.id + ' রপর্ট সাবমিট হয়েছে — প্রিভিউ দেখুন ও ডাউনলোড করুন, তারপর Done চাপলে window বন্ধ হয়ে যাবে।</div></div>' +
    '<div style="text-align:right"><div style="font-size:22px;font-weight:700;color:var(--blue)">#' + req.id + '</div>' +
    '<div class="doc-meta">' + esc(req.status) + (req.conclusion ? " &middot; " + esc(req.conclusion) : "") + '</div></div></div>' +
    '<div class="card">' +
    (state.trfReviewUrl
      ? '<iframe src="' + state.trfReviewUrl + '" style="width:100%;height:680px;border:1px solid #c9d4de;background:#fff" title="Report PDF Preview"></iframe>'
      : '<div class="doc-meta">PDF preview দেখানো যাচ্ছে না — নীচের বাটন থেখে ডাউনলোড করতে পারবেন।</div>') +
    '</div>' +
    '<div style="display:flex;gap:10px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap">' +
    '<button class="btn btn-outline" data-action="download-report-done">&#11015; Download Report (PDF)</button>' +
    '<button class="btn btn-outline" data-action="download-trf-done">&#128196; Download TRF (PDF)</button>' +
    '<button class="btn btn-primary" data-action="reportdone-close">DONE — Close Window</button>' +
    '</div>';
}
function wizardSubmit() {
  syncWizardFieldsFromDom(); /* v1.45.0: সাবমিটের আগে দেখা মান state-এ সিঙ্ক */
  if (!wizardValidate(state.wizard.step)) { render(); return; }
  if (state.editId) { wizardApplyEdit(); return; }
  /* v1.38.0: প্রথমে Draft হিসেবে সেভ হয় — TRF Review পেজে প্রিভিউ দেখে "Submit to Lab" চাপলে সাবমিট হবে */
  const req = buildRequestFromWizard(state.wizard.data, "Draft");
  /* v1.41.0: Related Test Request — Report Number হবে <original>.N (যেমন 111212 → 111212.1, পরেরগুলো .2, .3) */
  if (state.relatedOf) {
    const rBase = Number(state.relatedOf);
    const rN = state.requests.filter(function (x) { return String(x.id).indexOf(rBase + ".") === 0; }).length + 1;
    req.id = Number(rBase + "." + rN); /* numeric — সব তুলনা Number()-এর সাথে মিলবে, দেখাবে "112573.1" */
    req.relatedOf = state.relatedOf;
    state.relatedOf = null;
  }
  state.requests.unshift(req);
  saveRequests();
  state.wizard = null;
  cleanupTrfReview();
  state.view = "trfreview";
  state.trfReviewId = req.id;
  render();
}

/* Settings (এবং এর সব সাব-পেজ) শুধু Super Admin ও Admin-এর জন্য */
function isSettingsAllowed() {
  const r = sessionRole();
  return r === "superadmin" || r === "admin";
}

function render() {
  const main = document.getElementById("main");
  syncFieldMgrNav();
  syncUserMenu();
  syncRoleView();
  /* Settings permission gate — Manager / User / Lab Technician can never open it */
  if (!isSettingsAllowed() && (state.view === "settings" || state.view === "fieldmgr" || state.view === "lists" || state.view === "reqmgmt")) {
    state.view = "dashboard";
    toast("⚙ Settings শুধু Super Admin এবং Admin এর জন্য প্রযোজ্য", "error");
  }
  if (state.view === "list") main.innerHTML = viewList();
  else if (state.view === "new") { if (!state.wizard) { try { state.wizard = { step: 0, tab: "REQUEST", data: newWizardData(), errors: {}, boxes: [] }; } catch (e2) { state.view = "list"; main.innerHTML = viewList(); return; } } main.innerHTML = viewWizard(); }
  else if (state.view === "detail") main.innerHTML = viewDetail();
  else if (state.view === "trfreview") main.innerHTML = viewTrfReview();
  else if (state.view === "reportdone") main.innerHTML = viewReportDone();
  else if (state.view === "lab") main.innerHTML = viewLab();
  else if (state.view === "reports") main.innerHTML = viewReports();
  else if (state.view === "docs") main.innerHTML = viewDocs();
  else if (state.view === "approvals") main.innerHTML = viewApprovals();
  else if (state.view === "contacts") main.innerHTML = viewContacts();
  else if (state.view === "track") main.innerHTML = viewTrack();
  else if (state.view === "compliance") main.innerHTML = viewCompliance();
  else if (state.view === "surveys") main.innerHTML = viewSurveys();
  else if (state.view === "shareddocs") main.innerHTML = viewSharedDocs();
  else if (state.view === "orders") main.innerHTML = viewOrders();
  else if (state.view === "products") main.innerHTML = viewProducts();
  else if (state.view === "inventory") main.innerHTML = viewInventory();
  else if (state.view === "suppliers") main.innerHTML = viewSuppliers();
  else if (state.view === "supplierusers") main.innerHTML = viewSupplierUsers();
  else if (state.view === "testpkg") main.innerHTML = viewTestPackage();
  else if (state.view === "notifications") main.innerHTML = viewNotifications();
  else if (state.view === "partnerplan") main.innerHTML = viewPartnerPlan();
  else if (state.view === "protocols") main.innerHTML = viewProtocols();
  else if (state.view === "fieldmgr") main.innerHTML = viewFieldMgr();
  else if (state.view === "reqmgmt") main.innerHTML = viewReqMgmt();
  else if (state.view === "lists") main.innerHTML = viewLists();
  else if (state.view === "profile") main.innerHTML = viewProfile();
  else if (state.view === "prefs") main.innerHTML = viewPrefs();
  else if (state.view === "settings") main.innerHTML = viewSettings();
  else main.innerHTML = viewDashboard();
  if (state.view === "new") {
    try { postProcessWizardFields(); } catch (e) {
      /* সেভ করা box data-তে সমস্যা থাকলেও ফর্ম খালি ভাঙবে না */
      if (window.console && console.error) console.error("[TRE] wizard post-process:", e);
    }
  }
  syncDivisionMenu();
  syncSettingsAccess();
  renderRail();
  renderModuleNav();
  if (state.view === "list" || state.view === "new" || state.view === "detail" || state.view === "trfreview" || state.view === "dashboard" || state.view === "lab" || state.view === "reports" || state.view === "docs" || state.view === "approvals" || state.view === "contacts" || state.view === "track") renderSidebarStatus();
  document.getElementById("divisionCurrent").textContent = state.division;
  document.getElementById("programCurrent").textContent = state.program;
  /* Reference layout: sidebar Division + Program are dropdown filters (list view) */
  const dSel = document.getElementById("divSelect");
  if (dSel) {
    dSel.innerHTML = DIVISIONS.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("");
    dSel.value = state.division;
    if (dSel.value !== state.division) dSel.value = DIVISIONS[0];
  }
  const pSel = document.getElementById("progSelect");
  if (pSel) {
    /* v1.51.0: Program select-ও Division select অনুযায়ী */
    const pOpts = optionsForDivision("program", state.division);
    pSel.innerHTML = pOpts.map(function (v) { return '<option value="' + esc(v) + '">' + esc(v) + "</option>"; }).join("");
    pSel.value = state.program;
    if (pSel.value !== state.program) { pSel.value = pOpts[0]; state.program = pOpts[0]; }
    const pc = document.getElementById("programCurrent");
    if (pc) pc.textContent = state.program;
  }
}

/* hide every Settings entry (topbar dropdown + icon rail) for non-Admin roles */
function syncSettingsAccess() {
  const ok = isSettingsAllowed();
  const drop = document.getElementById("settingsDrop");
  if (drop) drop.style.display = ok ? "" : "none";
  const rail = document.getElementById("settingsRailBtn");
  if (rail) rail.style.display = ok ? "" : "none";
}

function renderRail() {
  const group = state.view === "new" || state.view === "detail" || state.view === "trfreview" ? "list" : state.view;
  const btns = document.querySelectorAll(".icon-rail .rail-btn");
  Array.prototype.forEach.call(btns, function (b) {
    b.classList.toggle("active", b.getAttribute("data-view") === group);
  });
  const sidebar = document.querySelector ? document.querySelector(".layout .sidebar") : null;
  if (sidebar) sidebar.style.display = state.sidebarOpen ? "block" : "none";
}

function chip(status) {
  const m = STATUS_META[status] || { cls: "chip-draft" };
  return '<span class="chip ' + m.cls + '"><span class="dot"></span>' + esc(status) + "</span>";
}

function conclusionHtml(c) {
  if (c === "Pass") return '<span class="conclusion-pass">Pass</span>';
  if (c === "Fail") return '<span class="conclusion-fail">Fail</span>';
  return '<span class="conclusion-na">-</span>';
}

/* Reference layout: STATUS filters are checkboxes in the sidebar */
function renderSidebarStatus() {
  const nav = document.getElementById("statusNav");
  if (!nav) return;
  const base = state.requests.filter(function (r) { return r.division === state.division; });
  nav.innerHTML = STATUS_FILTERS.map(function (f) {
    const count = f === "All Test Requests" ? base.length : base.filter(function (r) { return r.status === f; }).length;
    const active = !state.specialFilter && state.filter === f;
    return '<label class="sb-check' + (active ? " active" : "") + '" data-action="set-filter" data-filter="' + esc(f) + '">' +
      '<input type="checkbox"' + (active ? " checked" : "") + "><span>" + esc(f) + '</span><span class="sb-count">' + count + "</span></label>";
  }).join("");
}

function kebabMenu(r) {
  const items = [
    ["summary", "&#8505;", "Report Summary"],
    ["open", "&#128065;", "Open Test Request"],
    ["pdf", "&#11015;", "Download Report (PDF)"],
    ["newtab", "&#8599;", "Open in New Tab"],
    ["trf", "&#128196;", "View TRF"],
    ["lab", "&#8645;", "Laboratory Interface"],
    ["tech", "&#128196;", "View Technical Report"],
    ["master", "&#128196;", "View Master Report"],
    ["issue", "&#9888;", "Create an Issue"],
    ["retest", "&#8635;", "Create Retest"],
    ["related", "&#128196;", "Create Related Test Request"],
    ["cancel", "&#10005;", "Cancel Test Request"],
    ["hold", "&#9995;", "Put on Hold"]
  ];
  return '<div class="kebab-menu">' + items.map(function (it) {
    return '<button class="kebab-item" data-action="kebab-item" data-opt="' + it[0] + '" data-id="' + r.id + '"><span class="ki-icon">' + it[1] + "</span>" + it[2] + "</button>";
  }).join("") + "</div>";
}

function kebabCell(r) {
  return '<td class="kebab-td"><button class="kebab-btn" data-action="kebab-open" data-id="' + r.id + '">&#8942;</button>' + (state.kebabId === r.id ? kebabMenu(r) : "") + "</td>";
}

/* v1.39.0: এক্টিভ স্ট্যাটাস পিল — double-click করলে মেনু খুলবে:
   Submitted By Requester এ "Received by Lab", তারপর "Laboratory Interface" ও Pencil ✎ (Edit Info) */
function statusCell(r) {
  const active = ["Submitted By Requester", "Received By Lab", "Started Testing", "Scheduled", "Reopened"].indexOf(r.status) !== -1;
  if (!active) return "<td>" + esc(r.status) + "</td>";
  let menu = "";
  if (state.statusMenuId === r.id) {
    const opts = [];
    if (r.status === "Submitted By Requester" && canLabEntry()) opts.push(["status-lab-recv", "&#128228;", "Received by Lab"]);
    if (canLabEntry()) opts.push(["status-lab-ui", "&#128300;", "Laboratory Interface"]);
    if (canLabEntry() || canSubmitTrf()) opts.push(["status-edit", "&#9999;&#65039;", "Edit Info"]);
    menu = opts.length
      ? '<div class="kebab-menu">' + opts.map(function (o) {
          return '<button class="kebab-item" data-action="' + o[0] + '" data-id="' + r.id + '"><span class="ki-icon">' + o[1] + "</span>" + o[2] + "</button>";
        }).join("") + "</div>"
      : "";
  }
  return '<td class="kebab-td"><button class="kebab-btn status-pill" data-action="status-pill" data-id="' + r.id + '">' + esc(r.status) + "</button>" + menu + "</td>";
}

/* v1.43.0: Custom Column Settings (GAL Training slide 5) — gear icon → SHOW/HIDE columns,
   ▲▼ reorder, named saved settings (e.g. "Testing"), CANCEL/SAVE; persisted in localStorage */
const LIST_COLUMNS = [
  { key: "status", label: "STATUS" },
  { key: "conclusion", label: "CONCLUSION" },
  { key: "validUntil", label: "VALID UNTIL" },
  { key: "testPlan", label: "TEST PLAN" },
  { key: "specification", label: "SPECIFICATION" },
  { key: "category", label: "CATEGORY" },
  { key: "supplier", label: "SUPPLIER" },
  { key: "assignee", label: "ASSIGNEE" },
  { key: "millStyle", label: "MILL STYLE / SAMPLE STYLE" },
  { key: "reportCategory", label: "REPORT CATEGORY" },
  { key: "colorName", label: "COLOR NAME" },
  { key: "faCode", label: "FA CODE" },
  { key: "lab", label: "TESTING LAB" },
  { key: "serviceLevel", label: "SERVICE LEVEL" },
  { key: "fullTest", label: "FULL TEST" }
];
const LIST_DEFAULT_SHOWN = ["status", "conclusion", "validUntil", "testPlan", "specification", "category"];
function colCfgLoad() {
  try {
    const raw = localStorage.getItem("tre_colcfg_v1");
    if (raw) {
      const o = JSON.parse(raw);
      if (o && Array.isArray(o.shown)) state.colCfg = o;
    }
  } catch (e) {}
  if (!state.colCfg || !Array.isArray(state.colCfg.shown)) state.colCfg = { shown: LIST_DEFAULT_SHOWN.slice(), saved: {} };
  state.colCfg.shown = state.colCfg.shown.filter(function (k) { return LIST_COLUMNS.some(function (c) { return c.key === k; }); });
  if (!state.colCfg.shown.length) state.colCfg.shown = LIST_DEFAULT_SHOWN.slice();
  if (!state.colCfg.saved || typeof state.colCfg.saved !== "object") state.colCfg.saved = {};
}
function colCfgSave() { try { localStorage.setItem("tre_colcfg_v1", JSON.stringify(state.colCfg)); } catch (e) {} }
function colCell(key, r) {
  const v = key === "fullTest" ? (r.fullTest ? "Yes" : "No") : r[key];
  const s = v == null ? "" : String(v);
  return '<td><span class="cell-clip" title="' + esc(s) + '">' + esc(s === "" ? "-" : s) + "</span></td>";
}
function openColCfgModal() {
  if (!state.colCfg) colCfgLoad();
  state.colCfgModal = { shown: state.colCfg.shown.slice(), saved: JSON.parse(JSON.stringify(state.colCfg.saved || {})), name: "" };
  renderColCfgModal();
}
function colCfgCloseModal() { state.colCfgModal = null; closeModal(); }
function renderColCfgModal() {
  const m = state.colCfgModal;
  if (!m) return;
  const root = document.getElementById("modalRoot");
  root.style.display = "flex";
  const lbl = function (k) { const c = LIST_COLUMNS.filter(function (x) { return x.key === k; })[0]; return c ? c.label : k; };
  const shownItems = m.shown.map(function (k, i) {
    return '<div class="cc-row"><span class="cc-label">' + esc(lbl(k)) + '</span>' +
      '<span class="cc-btns">' +
      '<button class="btn btn-outline btn-sm" data-action="cc-up" data-i="' + i + '"' + (i === 0 ? " disabled" : "") + ">&#9650;</button>" +
      '<button class="btn btn-outline btn-sm" data-action="cc-down" data-i="' + i + '"' + (i === m.shown.length - 1 ? " disabled" : "") + ">&#9660;</button>" +
      '<button class="btn btn-outline btn-sm" style="color:var(--red);border-color:var(--red)" data-action="cc-hide" data-i="' + i + '">&#10005;</button>' +
      "</span></div>";
  }).join("");
  const avail = LIST_COLUMNS.filter(function (c) { return m.shown.indexOf(c.key) === -1; });
  const availItems = avail.map(function (c) {
    return '<div class="cc-row"><span class="cc-label">' + esc(c.label) + '</span>' +
      '<span class="cc-btns"><button class="btn btn-outline btn-sm" data-action="cc-add" data-k="' + c.key + '">&#10133;</button></span></div>';
  }).join("") || '<div class="doc-meta">All fields are shown.</div>';
  const savedNames = Object.keys(m.saved);
  const savedSel = savedNames.length
    ? '<select id="ccSavedSel">' + savedNames.map(function (n) { return '<option value="' + esc(n) + '">' + esc(n) + "</option>"; }).join("") + "</select>" +
      '<button class="btn btn-outline btn-sm" data-action="cc-load">LOAD</button>' +
      '<button class="btn btn-outline btn-sm" style="color:var(--red);border-color:var(--red)" data-action="cc-del">DELETE</button>'
    : '<div class="doc-meta">No saved settings yet.</div>';
  root.innerHTML = '<div class="modal modal-wide"><div class="pkg-head"><span class="chip chip-new">VIEW</span><h3 style="margin:0">Custom Column Settings</h3></div>' +
    '<div class="section-desc" style="padding:0 18px">Select the field you want to move &mdash; use the arrow buttons to adjust the column order. Click Save to apply.</div>' +
    '<div class="pkg-grid two" style="padding:12px 18px">' +
    '<div><div class="pkg-title">SHOW (columns in the table, in order)</div>' + (shownItems || '<div class="doc-meta">No columns &mdash; add fields from the right.</div>') + "</div>" +
    '<div><div class="pkg-title">HIDE (available fields)</div>' + availItems + "</div>" +
    "</div>" +
    '<div style="padding:0 18px 6px"><div class="pkg-title">Saved Settings</div>' +
    '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
    '<input id="ccName" placeholder="Setting name (e.g. Testing)" value="' + esc(m.name) + '">' +
    '<button class="btn btn-primary btn-sm" data-action="cc-create">Create "' + esc(m.name || "...") + '"</button>' +
    "</div><div style='display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px'>" + savedSel + "</div></div>" +
    '<div class="pkg-foot"><button class="btn btn-outline" data-action="cc-close">CANCEL</button>' +
    '<button class="btn btn-primary" data-action="cc-save">SAVE</button></div>' +
    "</div>";
  const bindBtn = function (act, fn) { const b = root.querySelector('[data-action="' + act + '"]'); if (b) b.onclick = function (ev2) { ev2.stopPropagation(); fn(); }; };
  const move = function (i, dir) {
    const j = i + dir;
    if (j < 0 || j >= m.shown.length) return;
    const t = m.shown[i]; m.shown[i] = m.shown[j]; m.shown[j] = t;
    renderColCfgModal();
  };
  root.querySelectorAll('[data-action="cc-up"]').forEach(function (b) { b.onclick = function (ev2) { ev2.stopPropagation(); move(+b.getAttribute("data-i"), -1); }; });
  root.querySelectorAll('[data-action="cc-down"]').forEach(function (b) { b.onclick = function (ev2) { ev2.stopPropagation(); move(+b.getAttribute("data-i"), 1); }; });
  root.querySelectorAll('[data-action="cc-hide"]').forEach(function (b) { b.onclick = function (ev2) { ev2.stopPropagation(); m.shown.splice(+b.getAttribute("data-i"), 1); renderColCfgModal(); }; });
  root.querySelectorAll('[data-action="cc-add"]').forEach(function (b) { b.onclick = function (ev2) { ev2.stopPropagation(); if (m.shown.indexOf(b.getAttribute("data-k")) === -1) { m.shown.push(b.getAttribute("data-k")); renderColCfgModal(); } }; });
  const nmEl = root.querySelector("#ccName");
  if (nmEl) nmEl.oninput = function () { m.name = nmEl.value; const cb = root.querySelector('[data-action="cc-create"]'); if (cb) cb.textContent = 'Create "' + m.name + '"'; };
  bindBtn("cc-create", function () {
    const nm = (m.name || "").trim();
    if (!nm) { toast("Enter a name for your Custom Setting (e.g. Testing)", "error"); return; }
    m.saved[nm] = m.shown.slice();
    toast('Custom Setting "' + nm + '" created', "success");
    renderColCfgModal();
  });
  bindBtn("cc-load", function () {
    const sel = root.querySelector("#ccSavedSel");
    const nm = sel ? sel.value : "";
    if (nm && m.saved[nm]) { m.shown = m.saved[nm].slice(); toast('Setting "' + nm + '" loaded', "success"); renderColCfgModal(); }
  });
  bindBtn("cc-del", function () {
    const sel = root.querySelector("#ccSavedSel");
    const nm = sel ? sel.value : "";
    if (nm) { delete m.saved[nm]; toast('Setting "' + nm + '" deleted', "success"); renderColCfgModal(); }
  });
  bindBtn("cc-close", colCfgCloseModal);
  bindBtn("cc-save", function () {
    if (!m.shown.length) { toast("Show at least one column", "error"); return; }
    state.colCfg.shown = m.shown.slice();
    state.colCfg.saved = m.saved;
    colCfgSave();
    colCfgCloseModal();
    toast("Custom column settings saved", "success");
    render();
  });
}
function viewList() {
  const rows = scopedRequests(filteredRequests());
  if (!state.colCfg) colCfgLoad();
  const shownCols = state.colCfg.shown;
  const cellFor = function (k, r) {
    if (k === "status") return statusCell(r);
    if (k === "conclusion") return "<td>" + conclusionHtml(r.conclusion) + "</td>";
    return colCell(k, r);
  };
  /* Reference layout: checkbox | # | triangle | ...custom columns... | kebab (v1.43.0: columns configurable) */
  const tableRows = rows.map(function (r) {
    const tri = (r.issues || "").trim() !== ""
      ? '<span class="row-warn" title="' + esc(r.issues) + '">&#9888;</span>'
      : '<span class="row-tri">&#9656;</span>';
    return "<tr>" +
      '<td><input type="checkbox"></td>' +
      '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a></td>" +
      "<td>" + tri + "</td>" +
      shownCols.map(function (k) { return cellFor(k, r); }).join("") +
      kebabCell(r) +
      "</tr>";
  }).join("");

  const empty = '<div class="empty-state"><div class="big">&#128203;</div>No Test Requests found for this filter.<br>Create one with the <b>+ NEW</b> button.</div>';

  return '<div class="page-head"><div><div class="page-title">Test Requests</div>' +
    '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Program: <b>" + esc(state.program) + "</b> &middot; " + rows.length + " request(s)</div></div>" +
    '<div class="toolbar"><button class="btn btn-primary" data-action="goto-new">+ NEW</button></div></div>' +
    (state.specialFilter ? '<div class="page-sub" style="margin-bottom:10px">Special filter active: <b>' + esc(state.specialFilter) + '</b> &mdash; <a href="#" data-action="clear-special">clear</a></div>' : "") +
    /* "Current Settings: My Default View" preset dropdown, like the reference */
    '<div class="list-tools"><span class="ls-label">Current Settings:</span>' +
    '<select id="viewPreset" class="preset-select">' +
    (function () {
      const preset = state.specialFilter || "default";
      const pOpt = function (v, label) { return '<option value="' + v + '"' + (preset === v ? " selected" : "") + ">" + label + "</option>"; };
      return pOpt("default", "My Default View") + pOpt("dueWeek", "Due This Week") + pOpt("overdue", "Overdue") + pOpt("issues", "Has Issues");
    })() +
    "</select>" +
    '<input class="search-input" id="searchBox" placeholder="Search TR#, Mill style, FA code, PC9, supplier... (multiple values OK)" value="' + esc(state.search) + '">' +
    '<button class="btn btn-outline" data-action="colcfg-open" title="Custom Column Settings">&#9881; COLUMNS</button></div>' +
    '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>#</th><th></th>' +
    shownCols.map(function (k) { const c = LIST_COLUMNS.filter(function (x) { return x.key === k; })[0]; return "<th>" + (c ? c.label : k) + "</th>"; }).join("") +
    "<th></th></tr></thead><tbody>" +
    (rows.length ? tableRows : '<tr><td colspan="' + (4 + shownCols.length) + '">' + empty + "</td></tr>") + "</tbody></table></div>";
}

/* Custom information boxes inside the wizard: Add Box / Delete Box + add/delete information.
   Values are saved with the request (customData) and printed in the PDF report. */
function wizardCustomBoxes(step) {
  const w = state.wizard;
  const boxes = w.boxes || [];
  const mine = boxes.filter(function (b) { return (b.step || 0) === step; });
  const sa = isSuperAdmin();
  const rows = mine.map(function (b) {
    const key = "cf_" + b.id;
    return '<div class="field" style="display:flex;gap:6px;align-items:flex-end">' +
      '<div style="flex:1"><label>' + esc(b.label) + '</label>' +
      '<input data-bind="' + key + '" value="' + esc(w.data[key] || "") + '" placeholder="Information..."></div>' +
      (sa ? '<button class="btn btn-outline btn-sm" style="color:var(--red);border-color:var(--red)" title="Delete box" data-action="wizard-delbox" data-id="' + esc(b.id) + '">&#10005;</button>' : "") +
      "</div>";
  }).join("");
  return '<div class="section-block" style="border-style:dashed"><div class="section-title">Additional Information (Custom Boxes)</div>' +
    '<div class="section-desc">Box-এ তথ্য লিখুন — তথ্য রিকোয়েস্টের সাথে সেভ হবে এবং PDF Report-এ ছাপা হবে।' +
    (sa ? " Box যোগ/ডিলিট/রিনেম করতে ⚙ Settings → Access Panel (Field Manager) ব্যবহার করুন।" : " (Box যোগ/ডিলিট/রিনেম শুধু Super Admin / Owner — Settings → Access Panel থেকে)") + "</div>" +
    '<div class="cbox-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px">' + rows + "</div>" +
    (sa ? '<div style="margin-top:10px"><button class="btn btn-primary btn-sm" data-action="wizard-addbox" data-step="' + step + '">+ ADD BOX</button></div>' : "") +
    "</div>";
}

function viewWizard() {
  const w = state.wizard;
  const d = w.data;
  const step = w.step;
  const err = function (k) { return w.errors[k] ? '<div style="color:var(--red);font-size:12px;margin-top:3px">' + esc(w.errors[k]) + "</div>" : ""; };
  const fe = function (k) { return w.errors[k] ? " field-error" : ""; };
  const sel = function (opts, val) {
    return opts.map(function (o) { return '<option value="' + esc(o) + '"' + (o === val ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("");
  };
  const inp = function (key, ph, type) {
    return '<input type="' + (type || "text") + '" data-bind="' + key + '" placeholder="' + esc(ph || "") + '" value="' + esc(d[key]) + '">';
  };
  const dropdown = function (key, opts) {
    let cur = d[key];
    /* v1.35.0: একই নাম একবার — duplicate option দেখাবে না */
    const uniq = dedupeOpts(opts);
    /* v1.45.0: একটি নাম একটি রূপ — স্পেস/হরফ সামান্য হলে তালিকার মূল নামটিই option হবে,
       একই শব্দ কোনোভাবেই দুই রকম এনট্রি হিসেবে দেখাবে না */
    if (cur) {
      const canon = uniq.filter(function (o) { return normOptKey(o) === normOptKey(cur); })[0];
      if (canon) { cur = canon; if (d[key] !== canon) d[key] = canon; }
    }
    /* first option clears the value (information delete); "Edit value..." lets the user
       type a custom text into the box (information edit) — custom values are kept and saved */
    const list = (cur && uniq.indexOf(cur) === -1) ? uniq.concat([cur]) : uniq;
    /* v1.35.0 fix: placeholder কভি disabled হবে না — কিছু ব্রাউজারে disabled+selected option থাকলে
       select-এ প্রথম enabled option (যেমন Supplier নাম) দেখায় কিন্তু state খালি থাকে
       → ভুয়া "Supplier is required" error দেখায়। placeholder selected-ই থাকবে, disabled না */
    return '<select data-bind="' + key + '">' +
      '<option value=""' + (cur ? "" : " selected") + ">— Select —</option>" +
      '<option value="__edit__"' + (cur ? "" : " disabled") + '>&#9998; Edit value...</option>' +
      sel(list, cur) + "</select>";
  };

  let body = "";
  let foot = "";

  if (step === 0) {
    const isContact = w.tab === "CONTACT";
    body = '<div class="form-tabs">' +
      '<button class="ftab ' + (isContact ? "" : "active") + '" data-action="wizard-tab" data-tab="REQUEST">REQUEST</button>' +
      '<button class="ftab ' + (isContact ? "active" : "") + '" data-action="wizard-tab" data-tab="CONTACT">CONTACT</button></div>';
    if (isContact) {
      body += '<div class="section-block"><div class="section-title">Supplier Contact</div>' +
        '<div class="section-desc">Contact details are pulled from the supplier master record.</div>' +
        '<div class="summary-grid">' +
        '<div class="summary-item"><div class="k">Supplier</div><div class="v">' + esc(d.supplier || "-") + "</div></div>" +
        '<div class="summary-item"><div class="k">Contact Person</div><div class="v">Md. Ibrahim</div></div>' +
        '<div class="summary-item"><div class="k">Email</div><div class="v">contact@example.com</div></div>' +
        '<div class="summary-item"><div class="k">Phone</div><div class="v">+880 17xx-xxxxxx</div></div>' +
        '<div class="summary-item"><div class="k">Country</div><div class="v">Bangladesh</div></div>' +
        '<div class="summary-item"><div class="k">Assignee</div><div class="v">' + esc(d.assignee) + "</div></div>" +
        "</div></div>";
    } else if (String(d.division || state.division || "").indexOf("G-Star") !== -1) {
      /* v1.47.0: G-Star division - compact form with only G-Star SAMPLE INFORMATION fields */
      body += '<div class="section-block"><div class="section-title">Request Basics</div>' +
        '<div class="section-desc">Select a Division to create a new Test Request.</div>' +
        (w.errors.division ? '<div style="color:var(--red);font-size:12.5px;margin-bottom:10px">' + esc(w.errors.division) + "</div>" : "") +
        '<div class="form-grid">' +
        '<div class="field' + fe("division") + '"><label>Division <span class="req">*</span></label>' + dropdown("division", DIVISIONS) + "</div>" +
        '<div class="field"><label>Program <span class="req">*</span></label>' + dropdown("program", optionsForDivision("program", d.division || state.division)) + "</div>" +
        '<div class="field' + fe("supplier") + '"><label>Supplier <span class="req">*</span></label>' + dropdown("supplier", SUPPLIERS) + err("supplier") + "</div>" +
        '<div class="field"><label>Assignee</label>' + dropdown("assignee", ASSIGN_TO) + "</div>" +
        "</div></div>" +
        '<div class="section-block"><div class="section-title">Sample Information</div>' +
        '<div class="section-desc">These details are sufficient for a G-Star TRF.</div>' +
        '<div class="form-grid">' +
        '<div class="field"><label>BUYER#</label>' + inp("buyerNo") + "</div>" +
        '<div class="field"><label>SEASON</label>' + inp("season") + "</div>" +
        '<div class="field"><label>DATE</label>' + inp("sampleDate", "", "date") + "</div>" +
        '<div class="field"><label>SFC</label>' + inp("sfc") + "</div>" +
        '<div class="field"><label>COLOR</label>' + inp("colorName") + "</div>" +
        '<div class="field"><label>NATURE OF FABRIC</label>' + dropdown("fabricNature", GSTAR_FABRIC_NATURES) + "</div>" +
        '<div class="field"><label>Style Name</label>' + inp("styleName") + "</div>" +
        '<div class="field"><label>MAIN FABRIC NAME</label>' + inp("mainFabric") + "</div>" +
        '<div class="field"><label>COMPOSITION</label>' + inp("fiberContent") + "</div>" +
        '<div class="field"><label>TEST PACKAGE</label>' + inp("testPackageG", "e.g. Production Mandatory") + "</div>" +
        '<div class="field"><label>WASH INFORMATION</label>' + inp("washInfo") + "</div>" +
        '<div class="field"><label>REVISION REMARK</label>' + inp("revisionRemark") + "</div>" +
        "</div></div>";
    } else {
      body += '<div class="section-block"><div class="section-title">Request Basics</div>' +
        '<div class="section-desc">Select a Division to create a new Test Request.</div>' +
        (w.errors.division ? '<div style="color:var(--red);font-size:12.5px;margin-bottom:10px">' + esc(w.errors.division) + "</div>" : "") +
        '<div class="form-grid">' +
        '<div class="field' + fe("division") + '"><label>Division <span class="req">*</span></label>' + dropdown("division", DIVISIONS) + "</div>" +
        '<div class="field"><label>Program <span class="req">*</span></label>' + dropdown("program", optionsForDivision("program", d.division || state.division)) + "</div>" +
        '<div class="field' + fe("supplier") + '"><label>Supplier <span class="req">*</span></label>' + dropdown("supplier", SUPPLIERS) + err("supplier") + "</div>" +
        '<div class="field"><label>Assignee</label>' + dropdown("assignee", ASSIGN_TO) + "</div>" +
        '<div class="field"><label>Sub-Brand</label>' + dropdown("subBrand", optionsForDivision("subBrand", d.division || state.division)) + "</div>" +
        '<div class="field"><label>Full Test</label><select data-bind="fullTestSelect">' + sel(["Yes", "No"], d.fullTest ? "Yes" : "No") + "</select></div>" +
        '<div class="field"><label>Market</label>' + dropdown("market", MARKETS) + "</div>" +
        '<div class="field"><label>Market Remarks</label>' + inp("marketRemarks") + "</div>" +
        '<div class="field"><label>Consumer Group</label>' + dropdown("consumerGroup", CONSUMER_GROUPS) + "</div>" +
        '<div class="field"><label>Fabric 3HL Wt. (Declared)</label>' + inp("fabric3hlWt", "oz/yd2") + "</div>" +
        "</div></div>" +
        '<div class="section-block"><div class="section-title">Fabric &amp; Finish Details</div><div class="form-grid">' +
        '<div class="field"><label>Modulus (Declared)</label>' + inp("modulus") + "</div>" +
        '<div class="field"><label>Garment Vendor</label>' + inp("garmentVendor") + "</div>" +
        '<div class="field"><label>Product Code</label>' + inp("productCode", "e.g. 00DG5-0003") + "</div>" +
        '<div class="field"><label>Color Name</label>' + inp("colorName", "e.g. HARVEY THRUSH 18-1030") + "</div>" +
        "</div></div>";
    }
    foot = '<div class="left"><button class="btn btn-outline" data-action="wizard-cancel">CANCEL</button></div>' +
      '<div class="right">' + (state.editId ? "" : '<button class="btn btn-outline" data-action="wizard-draft">SAVE AS DRAFT</button>' +
      '<button class="btn btn-outline" data-action="wizard-from-product">CREATE FROM PRODUCT/MATERIAL</button>') +
      '<button class="btn btn-primary" data-action="wizard-next">NEXT</button></div>';
  } else {
    if (step === 1) {
      body = '<div class="section-block"><div class="section-title">Program &amp; Test Plan</div>' +
        '<div class="section-desc">Define the test plan and specification this request will be evaluated against.</div>' +
        '<div class="form-grid">' +
        '<div class="field' + fe("testPlan") + '"><label>Test Plan <span class="req">*</span></label>' + dropdown("testPlan", testPlansForDivision(d.division || state.division)) + err("testPlan") + "</div>" +
        '<div class="field' + fe("specification") + '"><label>Specification <span class="req">*</span></label>' + dropdown("specification", optionsForDivision("specification", d.division || state.division)) + err("specification") + "</div>" +
        '<div class="field"><label>Category</label>' + dropdown("category", optionsForDivision("category", d.division || state.division)) + "</div>" +
        '<div class="field"><label>Report Category</label>' + dropdown("reportCategory", REPORT_CATEGORIES) + "</div>" +
        '<div class="field"><label>Test Type</label>' + dropdown("testType", TEST_TYPES) + "</div>" +
        '<div class="field"><label>Test Nature</label>' + dropdown("testNature", TEST_NATURES) + "</div>" +
        '<div class="field"><label>FA Code</label>' + inp("faCode") + "</div>" +
        "</div></div>";
    } else if (step === 2 && String(d.division || state.division || "").indexOf("G-Star") !== -1) {
      /* v1.47.0: G-Star - sample details already captured in SAMPLE INFORMATION; only optional qty/description */
      body = '<div class="section-block"><div class="section-title">Sample</div>' +
        '<div class="section-desc">G-Star sample details are already captured in the SAMPLE INFORMATION step. Optionally add quantity and description.</div>' +
        '<div class="form-grid">' +
        '<div class="field"><label>Sample Quantity</label>' + inp("sampleQty", "pcs / yards", "number") + "</div>" +
        "</div>" +
        '<div class="field" style="margin-top:12px"><label>Sample Description</label><textarea rows="3" data-bind="sampleDescription">' + esc(d.sampleDescription) + "</textarea></div>" +
        "</div>";
    } else if (step === 2) {
      body = '<div class="section-block"><div class="section-title">Sample</div>' +
        '<div class="section-desc">Describe the sample that will be shipped to the laboratory.</div>' +
        '<div class="form-grid">' +
        '<div class="field' + fe("millStyle") + '"><label>Mill Style <span class="req">*</span></label>' + inp("millStyle", "e.g. ABC123") + err("millStyle") + "</div>" +
        '<div class="field' + fe("sampleStyle") + '"><label>Sample Style</label>' + inp("sampleStyle", "e.g. ABC123") + err("sampleStyle") + "</div>" +
        '<div class="field"><label>Sample Quantity</label>' + inp("sampleQty", "pcs / yards", "number") + "</div>" +
        '<div class="field"><label>Fabric Type</label>' + dropdown("fabricType", FABRIC_TYPES) + "</div>" +
        '<div class="field"><label>Fiber Content</label>' + inp("fiberContent") + "</div>" +
        '<div class="field"><label>Fabric Purch. Wt. (Declared)</label>' + inp("fabricPurchWt", "oz/yd2") + "</div>" +
        '<div class="field"><label>Fabric Width (Declared)</label>' + inp("fabricWidth") + "</div>" +
        '<div class="field"><label>Finish Name/Look Name</label>' + inp("finishName") + "</div>" +
        '<div class="field"><label>Elongation (Declared)</label>' + inp("elongation") + "</div>" +
        "</div>" +
        '<div class="field" style="margin-top:12px"><label>Sample Description</label><textarea rows="3" data-bind="sampleDescription">' + esc(d.sampleDescription) + "</textarea></div>" +
        "</div>" +
        '<div class="section-block"><div class="section-title">Product &amp; Construction Details</div><div class="form-grid">' +
        '<div class="field"><label>FFC (5 digit)/Look Code</label>' + inp("ffcLookCode") + "</div>" +
        '<div class="field"><label>Season</label>' + dropdown("season", SEASONS) + "</div>" +
        '<div class="field"><label>End Use</label>' + dropdown("endUse", END_USES) + "</div>" +
        '<div class="field"><label>PO Number</label>' + inp("poNumber") + "</div>" +
        '<div class="field"><label>PO Quantity</label>' + inp("poQty") + "</div>" +
        '<div class="field"><label># of samples</label>' + inp("sampleCount", "", "number") + "</div>" +
        '<div class="field"><label>Size</label>' + inp("sampleSize") + "</div>" +
        '<div class="field"><label>Manufacture Date</label>' + inp("manufactureDate", "", "date") + "</div>" +
        '<div class="field"><label>Fabric Finish</label>' + dropdown("fabricFinish", FABRIC_FINISHES) + "</div>" +
        '<div class="field"><label>Dyeing Method</label>' + dropdown("dyeingMethod", DYE_METHODS) + "</div>" +
        '<div class="field"><label>Dye Type</label>' + dropdown("dyeType", DYE_TYPES) + "</div>" +
        '<div class="field"><label>Weave Type</label>' + dropdown("weaveType", WEAVE_TYPES) + "</div>" +
        '<div class="field"><label>Ends/Wales</label>' + inp("endsWales") + "</div>" +
        '<div class="field"><label>Picks/Courses</label>' + inp("picksCourses") + "</div>" +
        '<div class="field"><label>Yarn Count (Size) Warp</label>' + inp("yarnCountWarp") + "</div>" +
        '<div class="field"><label>Yarn Count (Size) Weft</label>' + inp("yarnCountWeft") + "</div>" +
        '<div class="field"><label>Yarn Type</label>' + inp("yarnType", "e.g. 100% Linen") + "</div>" +
        "</div></div>";
    } else if (step === 3) {
      const labTypes = ["Independent/Third-party Lab", "In-house/Internal Lab", "Schedule Later"];
      const descMap = {
        "Independent/Third-party Lab": "Outsource testing to an accredited third-party lab.",
        "In-house/Internal Lab": "Test within a company-owned laboratory.",
        "Schedule Later": "Create the request now and schedule the laboratory later."
      };
      const cards = labTypes.map(function (t) {
        return '<div class="radio-card ' + (d.labType === t ? "selected" : "") + '" data-action="wizard-set" data-bind="labType" data-value="' + esc(t) + '">' +
          "<strong>" + esc(t) + "</strong><span>" + esc(descMap[t]) + "</span></div>";
      }).join("");
      const later = d.labType === "Schedule Later";
      /* v1.48.0: G-Star does not need Supplier & Sundry Details - Laboratory only */
      const gstarLab = String(d.division || state.division || "").indexOf("G-Star") !== -1;
      body = (gstarLab ? "" : '<div class="section-block"><div class="section-title">Supplier &amp; Sundry Details</div><div class="form-grid">' +
        '<div class="field"><label>Nominated Supplier</label>' + inp("nominatedSupplier") + "</div>" +
        '<div class="field"><label>Supplier Type</label>' + inp("supplierType") + "</div>" +
        '<div class="field"><label>Supplier Type Remarks</label>' + inp("supplierTypeRemarks") + "</div>" +
        '<div class="field"><label>Recycled Materials</label>' + sel(["No", "Yes"], d.recycledMaterials || "No") + "</div>" +
        '<div class="field"><label>Recycled Materials Remarks</label>' + inp("recycledRemarks") + "</div>" +
        '<div class="field"><label>Product Category/Type</label>' + inp("productCategory") + "</div>" +
        '<div class="field"><label>Vendors Sourced Sundry/Fabric</label>' + inp("vendorsSourced") + "</div>" +
        '<div class="field"><label>Vendor Sourced Sundry/Fabric Remarks</label>' + inp("vendorsSourcedRemarks") + "</div>" +
        '<div class="field"><label>CPSC Certificate Type</label>' + dropdown("cpscCertType", CERT_TYPES) + "</div>" +
        '<div class="field"><label>Description</label>' + inp("sundryDescription") + "</div>" +
        '<div class="field"><label>Sundry Reference Code</label>' + inp("sundryRefCode") + "</div>" +
        '<div class="field"><label>Sundry Item Location</label>' + inp("sundryItemLocation") + "</div>" +
        '<div class="field"><label>AWB #</label>' + inp("awbNumber") + "</div>" +
        '<div class="field"><label>Courier</label>' + inp("courier") + "</div>" +
        '<div class="field"><label>AWB Date Received</label>' + inp("awbDateReceived", "", "date") + "</div>" +
        '<div class="field"><label>Launder Condition Exception</label>' + inp("launderException") + "</div>" +
        "</div></div>") +
        '<div class="section-block"><div class="section-title">Laboratory</div>' +
        '<div class="section-desc">Select the lab type for processing this sample.</div>' +
        '<div class="form-grid two" style="margin-bottom:14px">' + cards + "</div>" +
        '<div class="form-grid">' +
        '<div class="field' + fe("lab") + '"><label>Testing Lab ' + (later ? "" : '<span class="req">*</span>') + "</label>" + dropdown("lab", later ? [""] : LABS) + err("lab") + "</div>" +
        '<div class="field' + fe("labSite") + '"><label>Testing Lab Site ' + (later ? "" : '<span class="req">*</span>') + "</label>" + dropdown("labSite", later ? [""] : LAB_SITES) + err("labSite") + "</div>" +
        '<div class="field"><label>Lab Service Level</label>' + dropdown("serviceLevel", SERVICE_LEVELS) +
        '<div class="section-desc" style="margin-top:4px">1 Working Day (Emergency) &middot; 3 Working Days (Express) &middot; 5 Working Days (Regular) &mdash; Emergency and Express services will incur a surcharge.</div></div>' +
        '<div class="field' + fe("reportNeededBy") + '"><label>Report Needed by ' + (later ? "" : '<span class="req">*</span>') + "</label>" + inp("reportNeededBy", "", "date") + err("reportNeededBy") + "</div>" +
        '<div class="field"><label>Lab Contact/Email (External)</label>' + inp("labContact", "lab@example.com") + "</div>" +
        "</div></div>";
    } else if (step === 4) {
      body = '<div class="section-block"><div class="section-title">Testing</div>' +
        '<div class="section-desc">Select the testing requirements and packages for this request.</div>' +
        (w.errors.testing ? '<div style="color:var(--red);font-size:12.5px;margin-bottom:10px">' + esc(w.errors.testing) + "</div>" : "") +
        '<div class="form-grid two" style="margin-bottom:14px">' +
        '<div class="radio-card ' + (d.fullTest ? "selected" : "") + '" data-action="wizard-check" data-bind="fullTest"><strong>' + (d.fullTest ? "&#9745;" : "&#9744;") + " Full Test</strong><span>Run the complete package defined by the selected Test Plan.</span></div>" +
        '<div class="radio-card ' + (d.partialTest ? "selected" : "") + '" data-action="wizard-check" data-bind="partialTest"><strong>' + (d.partialTest ? "&#9745;" : "&#9744;") + " Partial Test</strong><span>Only run specific required testing listed below.</span></div>" +
        "</div>" +
        '<div class="form-grid">' +
        '<div class="field"><label>Include Test Package Data Sheet in TRF</label><select data-bind="includeDataSheet">' + sel(["Yes", "No"], d.includeDataSheet ? "Yes" : "No") + "</select></div>" +
        '<div class="field"><label>Related TRFs</label>' + inp("relatedTrfs", "e.g. 112488, 112465") + "</div>" +
        '<div class="field"><label>Specific Required Testing</label>' + inp("specificTesting", "e.g. Colorfastness to washing only") + "</div>" +
        "</div>" +
        '<div class="field" style="margin-top:12px"><label>Notes <span class="chip chip-scheduled" style="margin-left:8px">Max Characters ' + (d.notes || "").length + '/3000</span></label><textarea rows="3" data-bind="notes">' + esc(d.notes) + "</textarea></div>" +
        "</div>" +
        '<div class="section-block"><div class="section-title">Certificates</div>' +
        '<div class="section-desc">Attach existing certificate details for this request.</div>' +
        '<div class="form-grid">' +
        '<div class="field"><label>Certificate Type</label>' + dropdown("certType", CERT_TYPES) + "</div>" +
        '<div class="field"><label>Certificate ID</label>' + inp("certId", "e.g. 19.HBD.84073") + "</div>" +
        '<div class="field"><label>Certificate Expiration Date</label>' + inp("certExpDate", "", "date") + "</div>" +
        "</div>" +
        '<button class="btn btn-primary btn-sm" style="margin-top:4px" data-action="wizard-add-cert">+ Add</button>' +
        d.certificates.map(function (c, i) {
          return '<div class="doc-row"><div><div class="doc-name">' + esc(c.type) + " &mdash; " + esc(c.id) + '</div><div class="doc-meta">Expires ' + esc(c.exp) + "</div></div>" +
            '<button class="btn btn-outline btn-sm" data-action="wizard-rm-cert" data-index="' + i + '">Remove</button></div>';
        }).join("") +
        "</div>";
    } else {
      const fileRows = function (arr, kind) {
        return arr.map(function (p, i) {
          return '<div class="doc-row"><div><div class="doc-name">' + esc(p.name) + '</div><div class="doc-meta">' + esc(p.size) + " &middot; uploaded just now</div></div>" +
            '<button class="btn btn-outline btn-sm" data-action="wizard-rm-file" data-kind="' + kind + '" data-index="' + i + '">Remove</button></div>';
        }).join("");
      };
      /* v1.53.0: Test Package cascading selection Lab Received-er por — wizard theke sorano hoyeche */
      /* v1.54.0: G-Star TRF-te Test Package Data Sheet nai */
      const gstarStep5 = String(d.division || state.division || "").indexOf("G-Star") !== -1;
      body = (gstarStep5 ? "" : '<div class="section-block"><div class="section-title">Test Package Data Sheet</div>' +
        '<div class="section-desc">Attach the test package data sheet file for this Test Request.</div>' +
        '<div class="upload-zone"><div class="big">&#128230;</div><button class="btn btn-outline" data-action="wizard-add-package">ADD DATA SHEET FILE</button></div>' +
        fileRows(d.packages, "packages") + "</div>") +
        '<div class="section-block"><div class="section-title">Sample Photos <span class="chip-new">Report-এ ছবি যুক্ত হবে</span></div>' +
        '<div class="section-desc">Upload sample/product photos — এগুলো Technical Report PDF-এ embedded অবস্থায় আসবে (reference report-এর মতো)। Max 12 photos, 4 MB each.</div>' +
        '<div class="upload-zone"><div class="big">&#128247;</div><button class="btn btn-outline" data-action="wiz-photos">ADD SAMPLE PHOTO(S)</button>' +
        '<input type="file" id="wizPhotoFile" accept="image/*" multiple style="display:none"></div>' +
        photoRows(d.photos) + "</div>" +
        '<div class="section-block"><div class="section-title">Documents</div>' +
        '<div class="section-desc">Upload the Documents related to this Test Request. Image files (JPEG/PNG, e.g. an Oeko-Tex certificate) should be added under Sample Photos — they will be printed on the Tested Report.</div>' +
        '<div class="upload-zone"><div class="big">&#128206;</div><button class="btn btn-outline" data-action="wizard-add-document">ADD DOCUMENT(S)</button></div>' +
        fileRows(d.documents, "documents") + "</div>";
    }

    const isLast = step === WIZARD_STEPS.length - 1;
    foot = '<div class="left"><button class="btn btn-outline" data-action="wizard-cancel">CANCEL</button></div>' +
      '<div class="right">' + (state.editId ? "" : '<button class="btn btn-outline" data-action="wizard-draft">SAVE AS DRAFT</button>') +
      (step > 0 ? '<button class="btn btn-outline" data-action="wizard-back">BACK</button>' : "") +
      '<button class="btn btn-primary" data-action="' + (isLast ? "wizard-submit" : "wizard-next") + '">' + (isLast ? (state.editId ? "SAVE CHANGES" : "SUBMIT REQUEST") : "NEXT") + "</button></div>";
  }

  /* Add Box / Delete Box + information add/delete section on every wizard step */
  body += wizardCustomBoxes(step);

  const stepsHtml = '<div class="sb-title" style="padding:0 12px 6px">RELATED TEST REQUEST</div>' + WIZARD_STEPS.map(function (s, i) {
    return '<button class="wstep ' + (i === step ? "active" : i < step ? "done" : "") + '" data-action="wizard-goto" data-step="' + i + '">' +
      '<span class="num">' + (i < step ? "&#10003;" : i + 1) + "</span> " + s + "</button>";
  }).join("");

  return '<div class="page-head"><div><div class="page-title">' + (state.editId ? "Edit Test Request #" + state.editId : (state.relatedOf ? "Related Test Request (from #" + state.relatedOf + ")" : "New Test Request")) + '</div>' +
    '<div class="page-sub">Division: <b>' + esc(d.division) + "</b> &middot; Program: <b>" + esc(d.program) + "</b>" +
    (state.relatedOf ? ' &middot; <span style="color:var(--blue)">Submit করলে Report Number হবে #' + state.relatedOf + ".1, .2, .3 ...</span>" : "") + "</div></div></div>" +
    '<div class="wizard"><div class="wizard-steps">' + stepsHtml + '</div><div class="wizard-body">' + body +
    '<div class="wizard-foot">' + foot + "</div></div></div>";
}

function timeline(status) {
  const cur = (STATUS_META[status] || {}).step || 0;
  return '<div class="timeline">' + FLOW.map(function (s, i) {
    const cls = i < cur ? "done" : i === cur ? "current" : "";
    return '<div class="tl-step ' + cls + '"><span class="tl-dot">' + (i < cur ? "&#10003;" : i + 1) + '</span><span class="tl-label">' + s + "</span></div>";
  }).join("") + "</div>";
}

function viewDetail() {
  const r = getReq(state.detailId);
  if (!r) return '<div class="empty-state">Request not found.</div>';
  const item = function (k, v) { return '<div class="summary-item"><div class="k">' + esc(k) + '</div><div class="v">' + esc(v || "-") + "</div></div>"; };

  const actions = [];
  /* v1.36.1: Test Entry role fix — status action buttons role-অনুযায়ী */
  if (r.status === "Draft" && canSubmitTrf()) actions.push('<button class="btn btn-primary" data-action="advance" data-to="Submitted By Requester">Submit to Lab</button>');
  if (canLabEntry()) {
    if (r.status === "Submitted By Requester") actions.push('<button class="btn btn-primary" data-action="advance" data-to="Received By Lab">Mark Received By Lab</button>');
    /* v1.40.0: Received By Lab র পর NEXT বাটন — Test Setup ধাপে নিয়ে যাবে */
    if (r.status === "Received By Lab") actions.push('<button class="btn btn-primary" data-action="advance" data-to="Started Testing">NEXT</button>');
    if (r.status === "Started Testing" || r.status === "Reopened") actions.push('<button class="btn btn-success" data-action="complete-prompt">Complete - Record Result</button>');
    /* v1.40.0: Complete র পর DONE বাটন — Reported + TRF preview/download + window বন্ধ */
    if (r.status === "Completed") actions.push('<button class="btn btn-primary" data-action="report-done">DONE</button>');
    if (r.status === "Completed" || r.status === "Reported") actions.push('<button class="btn btn-danger" data-action="reopen">Reopen Request</button>');
  }

  /* v1.39.0: এক্টিভ রিকুয়েস্টে পেনসিল ✎ বাটন — যেকোনো তথ্য সংশোধন (submit lock override) */
  if (isReqLocked(r) && (canLabEntry() || canSubmitTrf())) {
    actions.push('<button class="btn btn-outline" data-action="edit-info" data-id="' + r.id + '">✎️ Edit Info</button>');
  }
  actions.push('<button class="btn btn-outline" data-action="back-to-list">Back to List</button>');
  const tabs = ["APPLICANT CONTACT", "REQUEST", "SAMPLE", "TEST SETUP", "TEST RESULT ENTRY", "REPORTED"];
  const selTests = r.testSel || [];
  const selSaved = !!r.testSelSaved;
  const started = ["Started Testing", "Completed", "Reported", "Reopened", "Expiration Alert"].indexOf(r.status) !== -1;
  const stageStep = r.resultsSavedAt ? 4 : selSaved ? 3 : started ? 2 : r.status === "Received By Lab" ? 1 : 0;
  const stageFlow = (function () {
    const stages = ["Lab Received", "Test Setup", "Test Result Entry", "Reported"];
    return '<div class="stage-flow">' + stages.map(function (s, i) {
      const cls = i < stageStep ? " done" : i === stageStep && stageStep < 4 ? " current" : "";
      return '<div class="stage-step' + cls + '"><span class="stage-dot">' + (i < stageStep ? "&#10003;" : i + 1) + '</span><span>' + s + "</span></div>";
    }).join("") + "</div>";
  })();
  const tgDetail = testGroupsFor(r.division);
  const selParams = tgDetail.filter(function (g) { return selTests.indexOf(g.name) !== -1; })
    .reduce(function (s, g) { return s + g.params; }, 0);
  const selTableRows = tgDetail.filter(function (g) { return selTests.indexOf(g.name) !== -1; }).map(function (g) {
    return "<tr><td><b>" + esc(g.name) + "</b> (" + g.params + ")</td><td>" + esc(g.method) + "</td></tr>";
  }).join("");
  if (!state.detailTab || tabs.indexOf(state.detailTab) === -1) state.detailTab = "APPLICANT CONTACT";
  const files = (r.packages || []).concat(r.documents || []).map(function (f) {
    return '<div class="doc-row"><div><div class="doc-name">' + esc(f.name) + '</div><div class="doc-meta">' + esc(f.size) + "</div></div></div>";
  }).join("");
  const sections = {
    "CONTACT": '<div class="section-block"><div class="section-title">Contacts</div><div class="summary-grid">' +
      item("Supplier", r.supplier) + item("Assignee", r.assignee) + item("Garment Vendor", r.garmentVendor) +
      item("Testing Lab", r.lab) + item("Lab Site", r.labSite) + item("Lab Contact", r.labContact) +
      item("Lab Type", r.labType) + item("Service Level", r.serviceLevel) + "</div></div>",
    "REQUEST": '<div class="section-block"><div class="section-title">Request Summary</div><div class="summary-grid">' +
      item("Supplier", r.supplier) + item("Assignee", r.assignee) + item("Report Category", r.reportCategory) +
      item("Sub-Brand", r.subBrand) + item("FA Code", r.faCode) + item("Market", r.market) +
      item("Market Remarks", r.marketRemarks) + item("Test Type", r.testType) + item("Test Nature", r.testNature) +
      item("Consumer Group", r.consumerGroup) + item("Conclusion", r.conclusion) + item("Valid Until", r.validUntil) +
      "</div></div>" +
      (String(r.division || "").indexOf("G-Star") !== -1 ? '<div class="section-block"><div class="section-title">G-Star Sample Information</div><div class="summary-grid">' +
        item("BUYER#", r.buyerNo) + item("SEASON", r.season) + item("DATE", r.sampleDate) +
        item("SFC", r.sfc) + item("COLOR", r.colorName) + item("NATURE OF FABRIC", r.fabricNature) +
        item("Style Name", r.styleName) + item("MAIN FABRIC NAME", r.mainFabric) + item("COMPOSITION", r.fiberContent) +
        item("TEST PACKAGE", r.testPackageG) + item("WASH INFORMATION", r.washInfo) + item("REVISION REMARK", r.revisionRemark) +
        "</div></div>" : "") +
      ((r.customFields || []).length ? '<div class="section-block"><div class="section-title">Additional Information</div><div class="summary-grid">' +
        r.customFields.map(function (b) { return item(b.label, (r.customData || {})["cf_" + b.id]); }).join("") + "</div></div>" : "") +
      ((r.testPackages || []).length ? '<div class="section-block"><div class="section-title">Test Packages</div><div class="table-wrap"><table class="data"><thead><tr><th>Test Plan</th><th>Specification</th><th>Type</th><th>Category</th><th>Weight</th><th>Finish</th><th>Docs</th></tr></thead><tbody>' +
        r.testPackages.map(function (p) {
          return "<tr><td>" + esc(p.plan) + "</td><td>" + esc(p.spec) + "</td><td>" + esc(p.type) + "</td><td>" + esc(p.category) + "</td><td>" + esc(p.weight) + "</td><td>" + esc(p.finish || "-") + "</td><td>" + ((p.docs || []).length ? p.docs.map(esc).join(", ") : "-") + "</td></tr>";
        }).join("") + "</tbody></table></div></div>" : "") +
      ((r.photos || []).length ? '<div class="section-block"><div class="section-title">Sample Photos</div><div class="photo-grid">' +
        r.photos.map(function (p) { return '<div class="photo-item"><img src="' + p.dataUrl + '" alt=""><div class="photo-name">' + esc(truncStr(p.name || "photo", 28)) + '</div></div>'; }).join("") + "</div></div>" : "") +
      (r.issues ? '<div class="section-block" style="border-color:#f3c1bf;background:#fff8f7"><div class="section-title" style="color:var(--red)">Issues</div><div>' + esc(r.issues) + "</div></div>" : ""),
    "SAMPLE": '<div class="section-block"><div class="section-title">Sample &amp; Fabric</div><div class="summary-grid">' +
      item("Mill Style", r.millStyle) + item("Sample Style", r.sampleStyle) + item("Sample Quantity", r.sampleQty) +
      item("Fabric Type", r.fabricType) + item("Fiber Content", r.fiberContent) + item("Fabric Purch. Wt.", r.fabricPurchWt) +
      item("Fabric 3HL Wt.", r.fabric3hlWt) + item("Fabric Width", r.fabricWidth) + item("Finish Name/Look", r.finishName) +
      item("Elongation (Declared)", r.elongation) + item("Modulus (Declared)", r.modulus) + item("Garment Vendor", r.garmentVendor) +
      "</div></div>",
    "TEST SETUP": (function () {
      const sel = r.testSel || [];
      const comp = r.testSetupComp || TEST_PKG_COMPONENTS[0];
      /* v1.52.0: TRF-er Test Package Lab-er kache transfer — Lab Test Setup-e seguloi dekhabe */
      const pkgs = r.testPackages || [];
      const pkgIdx = Math.min(Math.max(r.testSetupPkg || 0, 0), Math.max(pkgs.length - 1, 0));
      const pkg = pkgs[pkgIdx] || null;
      const pkgSub = pkg
        ? (pkg.plan + " - " + pkg.spec + " - " + pkg.type + " - " + pkg.category + " - " + pkg.weight + " oz/yd2: " + (pkg.finish || "Others"))
        : (r.testPlan + " (February 2026) [1.11.0] - Garment/Production, FOP/FOS - " + r.category + " - Finished Product - 11.5 - 12.9 oz/yd2: Others");
      const pkgItems = pkgs.map(function (p, i) {
        return '<button class="drop-item" data-action="set-testsetup-pkg" data-value="' + i + '">' + (i + 1) + " - " + esc(p.plan) + "</button>";
      }).join("");
      /* v1.53.0: Test Package select Lab Received-er PORE — lab role-ei */
      const pkgEdit = (r.status === "Received By Lab" || started) && canLabEntry();
      const reqTpRows = pkgs.map(function (p, i) {
        return '<div class="doc-row"><div><div class="doc-name">' + esc(p.spec) + '</div><div class="doc-meta">' +
          esc(p.plan) + ' &middot; ' + esc(p.type) + ' &middot; ' + esc(p.category) + ' &middot; ' + esc(p.weight) +
          (p.finish ? ' &middot; ' + esc(p.finish) : '') + '</div></div>' +
          '<button class="btn btn-outline btn-sm" style="color:var(--red);border-color:var(--red)" data-action="pkg-rm" data-i="' + i + '">&#10005;</button></div>';
      }).join("");
      const rows = testGroupsFor(r.division).map(function (g) {
        const on = sel.indexOf(g.name) !== -1;
        return '<tr' + (on ? ' style="background:#f5f9ff"' : "") + ">" +
          '<td style="width:36px;text-align:center"><input type="checkbox"' + (on ? " checked" : "") + (started ? "" : " disabled") +
          ' data-action="toggle-testsel" data-name="' + esc(g.name) + '"></td>' +
          "<td><b>" + esc(g.name) + "</b> (" + g.params + ")</td><td>" + esc(g.method) + "</td></tr>";
      }).join("");
      const compItems = TEST_PKG_COMPONENTS.map(function (c, i) {
        return '<button class="drop-item" data-action="set-testsetup-component" data-value="' + esc(c) + '">' + (i + 1) + " - " + esc(c) + "</button>";
      }).join("");
      return '<div class="section-block"><div class="ts-head"><div>' +
        '<div class="page-title" style="font-size:17px">Test Package #' + (pkgs.length ? pkgIdx + 1 : 1) + (pkgs.length ? " of " + pkgs.length : "") + '</div>' +
        '<div class="page-sub">' + esc(pkgSub) + "</div></div>" +
        '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
        (pkgs.length ? '<div class="dropdown"><button class="drop-toggle" data-action="toggle-dropdown" data-target="testsetupPkgMenu"><span class="drop-label">Test Packages:</span><strong>' + (pkgIdx + 1) + " - " + esc(pkg ? pkg.plan : "") + '</strong><span class="caret">&#9662;</span></button>' +
        '<div class="drop-menu" id="testsetupPkgMenu" style="display:none"><div class="drop-head">Test Packages (from TRF)</div>' + pkgItems + "</div></div>" : "") +
        '<div class="dropdown"><button class="drop-toggle" data-action="toggle-dropdown" data-target="testsetupCompMenu"><span class="drop-label">Components:</span><strong>' +
        (TEST_PKG_COMPONENTS.indexOf(comp) + 1) + " - " + esc(comp) + '</strong><span class="caret">&#9662;</span></button>' +
        '<div class="drop-menu" id="testsetupCompMenu" style="display:none"><div class="drop-head">Components</div>' + compItems + "</div></div>" +
        (!started ? '<span class="doc-meta" style="color:var(--red)">&#128274; Selection opens after Started Testing</span>' : "") +
        (selSaved ? '<span class="doc-meta" style="color:var(--green)">&#10003; Saved</span>' : "") + "</div></div>" +
        (!started
          ? '<div class="table-wrap" style="margin-top:10px"><table class="data"><thead><tr><th></th><th style="width:45%">Test Groups (# of Parameters)</th><th>Method</th></tr></thead><tbody>' +
            rows + "</tbody></table></div>"
          : "") + "</div>" +
        (pkgEdit
          ? '<div class="section-block"><div class="section-title">Test Package</div>' +
            '<div class="section-desc">Select the Test Package for this Test Request &mdash; cascading selection (Test Plan, Specification, Type, Category, Weight).</div>' +
            '<div class="upload-zone" style="border-style:dashed"><button class="btn btn-primary" data-action="pkg-open">ADD PACKAGE +</button></div>' +
            (reqTpRows || "") + "</div>"
          : "") +
        '<div class="section-block"><div class="section-title">Test Plan &amp; Laboratory</div><div class="summary-grid">' +
        item("Test Plan", r.testPlan) + item("Specification", r.specification) + item("Category", r.category) +
        item("Lab Type", r.labType) + item("Testing Lab", r.lab) + item("Lab Site", r.labSite) +
        item("Service Level", r.serviceLevel) + item("Report Needed by", r.reportNeededBy) + item("Lab Contact", r.labContact) +
        "</div></div>" +
        '<div class="section-block"><div class="section-title">Testing Notes &amp; Related</div><div class="summary-grid">' +
        item("Related TRFs", r.relatedTrfs) + item("Specific Required Testing", r.specificTesting) + item("Data Sheet in TRF", r.includeDataSheet ? "Yes" : "No") +
        "</div>" +
        (r.notes ? '<div class="field" style="margin-top:10px"><label>Notes</label><div>' + esc(r.notes) + "</div></div>" : "") + "</div>";
    })(),
    "TEST SELECTION": !started
      ? '<div class="section-block" style="border-color:#f3c1bf;background:#fff8f7"><div class="section-title" style="color:var(--red)">&#128274; Test Selection Locked</div>' +
        '<div class="doc-meta">Test Selection will open after the lab starts testing. Click <b>Start Testing</b> once the sample is received and testing begins.</div>' + stageFlow + "</div>"
      : (function () {
      const sel = r.testSel || [];
      const labEdit = canLabEntry();
      const rows = testGroupsFor(r.division).map(function (g) {
        const on = sel.indexOf(g.name) !== -1;
        return '<tr' + (on ? ' style="background:#f5f9ff"' : "") + ">" +
          '<td style="width:36px;text-align:center">' + (labEdit ? '<input type="checkbox"' + (on ? " checked" : "") +
          ' data-action="toggle-testsel" data-name="' + esc(g.name) + '">' : (on ? "&#10003;" : "—")) + '</td>' +
          "<td><b>" + esc(g.name) + "</b> (" + g.params + ")</td><td>" + esc(g.method) + "</td></tr>";
      }).join("");
      const totalParams = testGroupsFor(r.division).filter(function (g) { return sel.indexOf(g.name) !== -1; })
        .reduce(function (s, g) { return s + g.params; }, 0);
      const pkgsSel = r.testPackages || [];
      const pkgIdxSel = Math.min(Math.max(r.testSetupPkg || 0, 0), Math.max(pkgsSel.length - 1, 0));
      const pkgSel = pkgsSel[pkgIdxSel] || null;
      return '<div class="section-block"><div class="section-title">Test Selection &mdash; ' + (pkgSel ? "Test Package #" + (pkgIdxSel + 1) + " &middot; " + esc(pkgSel.plan) : esc(state.testPkgComponent || TEST_PKG_COMPONENTS[0])) + "</div>" +
        '<div style="display:flex;gap:8px;margin:10px 0">' +
        (labEdit
          ? '<button class="btn btn-outline btn-sm" data-action="testsel-all" data-on="1">Select All</button>' +
        '<button class="btn btn-outline btn-sm" data-action="testsel-all" data-on="0">Clear All</button>' +
        '<button class="btn btn-primary btn-sm" data-action="testsel-save">Save and Next</button>'
          : '<span class="doc-meta" style="color:var(--red)">&#128274; Test Selection শুকে Lab পারবে — আপনার role-এ Test Selection/Edit নেই</span>') +
        (selSaved ? '<span class="doc-meta" style="align-self:center;color:var(--green)">&#10003; Saved' + (r.testSelSavedAt ? " &mdash; " + esc(r.testSelSavedAt) : "") + "</span>" : "") +
        '<span class="doc-meta" style="align-self:center;margin-left:8px">Selected: <b>' + sel.length + "</b> of " + testGroupsFor(r.division).length + " test groups &middot; <b>" + totalParams + "</b> parameters</span></div>" +
        '<div class="doc-meta" style="margin-bottom:8px">Only the saved selection will be tested and included in the report.</div>' +
        '<div class="table-wrap"><table class="data"><thead><tr><th></th><th style="width:45%">Test Groups (# of Parameters)</th><th>Method</th></tr></thead><tbody>' +
        rows + "</tbody></table></div></div>";
      })(),
    "RESULTS": (function () {
      const pr = r.paramResults || {};
      const groupsForEntry = selTests.map(function (name) {
        const g = testGroupsFor(r.division).filter(function (x) { return x.name === name; })[0] || { method: "" };
        const params = testParamsMapFor(r.division)[name] || [{ p: name, ref: "", cond: "manual", limit: "-", rl: "N/A" }];
        return { name: name, method: g.method, params: params };
      });
      const entryBlocks = groupsForEntry.map(function (g, gi) {
        const rows = g.params.map(function (pa, i) {
          const key = g.name + "::" + i;
          const saved = pr[key] || {};
          const conc = saved.conclusion || concludeFromLimit(pa.limit, saved.result) || "None";
          const concStyle = conc === "Pass" ? " style=\"font-weight:700;color:var(--green)\"" : conc === "Fail" ? " style=\"font-weight:700;color:var(--red)\"" : "";
          return "<tr>" +
            "<td><b>" + esc(pa.p) + "</b></td>" +
            '<td class="td-muted">' + esc(pa.ref || "N/A") + "</td>" +
            '<td class="td-muted">' + esc(pa.cond || "N/A") + "</td>" +
            '<td class="td-muted">' + esc(pa.limit || "N/A") + "</td>" +
            '<td class="td-muted">' + esc(pa.rl || "N/A") + "</td>" +
            '<td><input type="text" data-pk="' + esc(key) + '" data-f="notes" value="' + esc(saved.notes || "") + '"></td>' +
            '<td style="text-align:center"><button class="clip-btn' + (saved.labNote ? " has" : "") + '" data-action="param-labnote" data-pk="' + esc(key) + '" title="Lab Notes">&#128206;</button></td>' +
            '<td><input type="text" data-pk="' + esc(key) + '" data-f="result" data-limit="' + esc(pa.limit || "") + '" value="' + esc(saved.result || "") + '" oninput="treResultChanged(this)" onchange="treResultChanged(this)"></td>' +
            '<td><select data-pk="' + esc(key) + '" data-f="conclusion"' + concStyle + '>' +
              ["None", "Pass", "Fail"].map(function (c) { return '<option' + (conc === c ? " selected" : "") + ">" + c + "</option>"; }).join("") +
            "</select></td>" +
            "</tr>";
        }).join("");
        return '<div class="section-block entry-group">' +
          '<div class="tg-bar">Test Group: <b>' + esc(g.name) + "</b></div>" +
          '<div class="tp-box"><div class="tp-label">TestPackages</div>' +
          '<div class="tp-line"><span class="tp-bullet"></span>' + esc(r.testPlan) + " (February 2026) [1.11.0] - Garment/Production, FOP/FOS - " + esc(r.category) + " - Finished Product - 11.5 - 12.9 oz/yd2: Others</div></div>" +
          '<div class="method-line">Method' + (gi + 1) + ": " + esc(g.method) + "</div>" +
          '<div class="table-wrap"><table class="data entry-table"><thead><tr><th>Parameter</th><th>Reference ID</th><th>Condition</th><th>Limit</th><th>RL</th><th>Parameter Notes</th><th>Lab Notes</th><th>Result</th><th>Conclusion</th></tr></thead><tbody>' +
          rows + "</tbody></table></div></div>";
      }).join("");
      const concItem = canOverrideConc()
        ? '<div class="summary-item"><div class="k">Conclusion (Override)</div><div class="v"><select data-oc="' + r.id + '">' +
          ["", "Pass", "Fail"].map(function (c) { return '<option value="' + c + '"' + ((r.conclusion || "") === c ? " selected" : "") + ">" + (c || "None") + "</option>"; }).join("") +
          '</select></div></div><div class="summary-item"><div class="k">Concession</div><div class="v"><input type="text" data-conc="' + r.id + '" placeholder="Concession note" value="' + esc(r.concession || "") + '" style="max-width:190px"></div></div>'
        : item("Conclusion", r.conclusion);
      return '<div class="section-block"><div class="section-title">Results</div><div class="summary-grid">' +
        concItem + item("Valid Until", r.validUntil) + item("Report Needed by", r.reportNeededBy) +
        "</div>" +
        (["Completed", "Reported"].indexOf(r.status) !== -1
          ? '<div class="doc-meta" style="margin-top:10px">Testing completed. See REPORTED tab for attachments.</div>'
          : '<div class="doc-meta" style="margin-top:10px">&#9203; Results will be recorded once testing is completed.</div>') +
        "</div>" +
        (selSaved && selTests.length
          ? (canLabEntry() ? '<div class="section-block" style="background:#f5f9ff"><div class="section-title">Test Result Entry &mdash; enter results per parameter</div>' + stageFlow +
            '<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap">' +
            '<button class="btn btn-primary btn-sm" data-action="save-results">Save</button>' +
            (r.status !== "Completed" && r.status !== "Reported" ? '<button class="btn btn-success btn-sm" data-action="complete-prompt">Complete - Record Result</button>' : '<button class="btn btn-primary btn-sm" data-action="report-done">DONE</button>') +
            '<button class="btn btn-outline btn-sm" data-action="view-report">&#128065; View Report</button> <button class="btn btn-outline btn-sm" data-action="download-report">&#11015; Download Report (PDF)</button>' +
            (r.resultsSavedAt ? '<span class="doc-meta" style="color:var(--green)">&#10003; Results saved &mdash; ' + esc(r.resultsSavedAt) + "</span>" : "") +
            "</div>" + entryBlocks +
            '<div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap"><button class="btn btn-primary btn-sm" data-action="save-results">Save</button>' +
            (r.status !== "Completed" && r.status !== "Reported" ? '<button class="btn btn-success btn-sm" data-action="complete-prompt">Complete - Record Result</button>' : '<button class="btn btn-primary btn-sm" data-action="report-done">DONE</button>') +
            '<button class="btn btn-outline btn-sm" data-action="view-report">&#128065; View Report</button> <button class="btn btn-outline btn-sm" data-action="download-report">&#11015; Download Report (PDF)</button>' +
            (r.resultsSavedAt ? '<span class="doc-meta" style="color:var(--green)">&#10003; Results saved &mdash; ' + esc(r.resultsSavedAt) + "</span>" : "") + "</div></div>" : '<div class="section-block" style="border-color:#f3c1bf;background:#fff8f7"><div class="section-title" style="color:var(--red)">&#128274; Test Result Entry &mdash; Not Permitted</div><div class="doc-meta">আপনার role-এ Test Result Entry নেই — শুধু report দেখা ও download করা যাবে।</div><div style="margin-top:8px"><button class="btn btn-outline btn-sm" data-action="view-report">&#128065; View Report</button> <button class="btn btn-outline btn-sm" data-action="download-report">&#11015; Download Report (PDF)</button></div>' + stageFlow + "</div></div>")
          : (canLabEntry()
            ? '<div class="section-block" style="border-color:#f3c1bf;background:#fff8f7"><div class="section-title" style="color:var(--red)">&#128274; Test Result Entry Locked</div>' +
              '<div class="doc-meta">Result entry opens after Test Selection is saved. Open the TEST SETUP tab, choose the tests and click <b>Save and Next</b>.</div>' + stageFlow + "</div>"
            : '<div class="section-block"><div class="section-title">&#9203; Results Not Recorded Yet</div>' +
              '<div class="doc-meta">Lab এখনো result record করেনি। Testing সম্পূর্ণ হলে result ও report এখানে দেখা যাবে।</div>' +
              '<div style="margin-top:8px"><button class="btn btn-outline btn-sm" data-action="view-report">&#128065; View Report</button> <button class="btn btn-outline btn-sm" data-action="download-report">&#11015; Download Report (PDF)</button></div>' + stageFlow + "</div>")) +
        '<div class="section-block"><div class="section-title">History</div>' +
        ((r.history || []).map(function (h) {
          return '<div class="doc-row"><div class="doc-meta">' + esc(h.action) + " &mdash; " + esc(h.at) + "</div></div>";
        }).join("") || '<div class="doc-meta">No history yet.</div>') + "</div>";
    })(),
    "REPORTS": '<div class="section-block"><div class="section-title">Reports &amp; Attachments</div>' +
      '<div style="display:flex;gap:8px;align-items:center;margin-bottom:10px;flex-wrap:wrap"><button class="btn btn-outline btn-sm" data-action="view-report">&#128065; View Report</button> <button class="btn btn-primary btn-sm" data-action="download-report">&#11015; Download Report (PDF)</button>' +
      '<span class="doc-meta">PDF covers the saved test selection with parameter results and Pass/Fail summary.</span></div>' +
      (files || '<div class="doc-meta">No reports or attachments uploaded yet.</div>') +
      '<div class="summary-grid" style="margin-top:12px">' + item("Report Category", r.reportCategory) + item("Report Needed by", r.reportNeededBy) + "</div>" +
      (selSaved && selTests.length
        ? '<div class="doc-meta" style="margin-top:8px">&#128196; Report will cover only the <b>' + selTests.length + "</b> saved test group(s) &middot; " + selParams + " parameters.</div></div>"
        : '<div class="doc-meta" style="margin-top:8px;color:var(--red)">&#9888; No saved test selection &mdash; open the TEST SETUP tab and save before testing.</div></div>')
  };
  const tabBar = '<div class="detail-tabs">' + tabs.map(function (t) {
    return '<button class="dtab' + (state.detailTab === t ? " active" : "") + '" data-action="detail-tab" data-value="' + t + '">' + t + "</button>";
  }).join("") + "</div>";
  return '<div class="detail-head"><div>' +
    '<div class="page-title">Test Request #' + r.id + " " + chip(r.status) + "</div>" +
    '<div class="page-sub">Division: <b>' + esc(r.division) + "</b> &middot; Program: <b>" + esc(r.program) + "</b> &middot; Created: " + esc(r.createdAt) + "</div>" +
    timeline(r.status) + "</div>" +
    '<div class="toolbar">' + actions.join("") + "</div></div>" +
    tabBar + (function () {
    const key = { "APPLICANT CONTACT": "CONTACT", "REQUEST": "REQUEST", "SAMPLE": "SAMPLE", "TEST SETUP": "TEST SETUP", "TEST RESULT ENTRY": "RESULTS", "REPORTED": "REPORTS" }[state.detailTab];
    let html = sections[key] || "";
    if (state.detailTab === "TEST SETUP") html += sections["TEST SELECTION"] || "";
    return html;
  })();

}

function viewLab() {
  const rows = state.requests.filter(function (r) { return ["Received By Lab", "Started Testing", "Reopened"].indexOf(r.status) !== -1; })
    .sort(function (a, b) { return String(a.reportNeededBy) < String(b.reportNeededBy) ? -1 : 1; });
  const tableRows = rows.map(function (r) {
    return "<tr>" +
      kebabCell(r) +
      '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a></td>" +
      "<td>" + chip(r.status) + "</td>" +
      "<td>" + esc(r.division) + "</td>" +
      '<td><span class="cell-clip" title="' + esc(r.lab) + '">' + esc(r.lab) + "</span></td>" +
      "<td>" + esc(r.labSite || "-") + "</td>" +
      '<td class="td-muted">' + esc(r.serviceLevel || "-") + "</td>" +
      '<td class="td-muted">' + esc(r.reportNeededBy || "-") + "</td>" +
      '<td><button class="btn btn-outline btn-sm" data-action="open-detail" data-id="' + r.id + '">View</button></td>' +
      "</tr>";
  }).join("");
  const empty = '<div class="empty-state"><div class="big">&#129514;</div>No samples are currently in the laboratory workflow.</div>';
  return '<div class="page-head"><div><div class="page-title">Laboratory</div>' +
    '<div class="page-sub">Samples in the lab workflow &middot; " + rows.length + " in progress</div></div>' +
    (canSubmitTrf() ? '<div class="toolbar"><button class="btn btn-primary" data-action="goto-new">+ NEW TEST REQUEST</button></div></div>' : '</div>') +
    '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>#</th><th>Status</th><th>Division</th><th>Testing Lab</th><th>Lab Site</th><th>Service Level</th><th>Report Due</th><th></th></tr></thead><tbody>' +
    (rows.length ? tableRows : '<tr><td colspan="9">' + empty + "</td></tr>") + "</tbody></table></div>";
}

function viewReports() {
  const rows = scopedRequests(state.requests.filter(function (r) { return r.status === "Completed" || r.status === "Reported"; })).sort(function (a, b) { return b.id - a.id; });
  const pass = rows.filter(function (r) { return r.conclusion === "Pass"; }).length;
  const fail = rows.filter(function (r) { return r.conclusion === "Fail"; }).length;
  const tableRows = rows.map(function (r) {
    return "<tr>" +
      kebabCell(r) +
      '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a></td>" +
      "<td>" + conclusionHtml(r.conclusion) + "</td>" +
      '<td class="td-muted">' + esc(r.validUntil || "-") + "</td>" +
      "<td>" + esc(r.division) + "</td>" +
      '<td><span class="cell-clip" title="' + esc(r.supplier) + '">' + esc(r.supplier) + "</span></td>" +
      '<td><span class="cell-clip" title="' + esc(r.testPlan) + '">' + esc(r.testPlan) + "</span></td>" +
      "<td>" + esc(r.category) + "</td>" +
      '<td><button class="btn btn-outline btn-sm" data-action="open-detail" data-id="' + r.id + '">Report</button></td>' +
      "</tr>";
  }).join("");
  const empty = '<div class="empty-state"><div class="big">&#128196;</div>No completed test reports yet.</div>';
  return '<div class="page-head"><div><div class="page-title">Reports</div>' +
    '<div class="page-sub">Completed test reports &middot; <b style="color:var(--green)">' + pass + " Pass</b> &middot; <b style=\"color:var(--red)\">" + fail + " Fail</b>" +
    (sessionRole() === "manager" ? ' &middot; <a href="#" data-action="goto-protocols">&#128213; Protocol Update</a>' : "") + "</div></div></div>" +
    '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>#</th><th>Conclusion</th><th>Valid Until</th><th>Division</th><th>Supplier</th><th>Test Plan</th><th>Category</th><th></th></tr></thead><tbody>' +
    (rows.length ? tableRows : '<tr><td colspan="9">' + empty + "</td></tr>") + "</tbody></table></div>";
}

function viewDocs() {
  const items = [];
  scopedRequests(state.requests).forEach(function (r) {
    (r.packages || []).forEach(function (p) { items.push({ id: r.id, kind: "Test Package", name: p.name, size: p.size }); });
    (r.documents || []).forEach(function (p) { items.push({ id: r.id, kind: "Document", name: p.name, size: p.size }); });
  });
  const tableRows = items.map(function (p, i) {
    return "<tr>" +
      '<td><span class="cell-clip" title="' + esc(p.name) + '">' + esc(p.name) + "</span></td>" +
      "<td>" + esc(p.kind) + "</td>" +
      '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + p.id + '">#' + p.id + "</a></td>" +
      '<td class="td-muted">' + esc(p.size) + "</td>" +
      '<td><button class="btn btn-outline btn-sm" data-action="open-detail" data-id="' + p.id + '">Open</button></td>' +
      "</tr>";
  }).join("");
  const empty = '<div class="empty-state"><div class="big">&#128193;</div>No documents uploaded yet.<br>Attach files in the Documents step of a new request.</div>';
  return '<div class="page-head"><div><div class="page-title">Documents</div>' +
    '<div class="page-sub">All test packages and documents &middot; " + items.length + " file(s)</div></div></div>' +
    '<div class="card table-wrap"><table class="data"><thead><tr><th>File Name</th><th>Type</th><th>Request</th><th>Size</th><th></th></tr></thead><tbody>' +
    (items.length ? tableRows : '<tr><td colspan="5">' + empty + "</td></tr>") + "</tbody></table></div>";
}

/* Settings → Dropdown Lists: add / edit / delete options for every dropdown */
function viewLists() {
  const cards = Object.keys(LIST_DEFS).map(function (k) {
    const def = LIST_DEFS[k];
    const rows = def.arr.map(function (o, i) {
      return '<div style="display:flex;gap:6px;align-items:center;padding:5px 0;border-bottom:1px solid var(--border)">' +
        '<span style="flex:1">' + esc(o) + "</span>" +
        '<button class="btn btn-outline btn-sm" data-action="ls-rename" data-list="' + k + '" data-i="' + i + '">&#9998; Edit</button> ' +
        '<button class="btn btn-outline btn-sm" style="color:var(--red);border-color:var(--red)" data-action="ls-del" data-list="' + k + '" data-i="' + i + '">&#128465; Delete</button></div>';
    }).join("");
    return '<div class="section-block"><div class="section-title">' + esc(def.title) + ' <span class="doc-meta">(' + def.arr.length + " options)</span></div>" + rows +
      '<div style="margin-top:8px"><button class="btn btn-outline btn-sm" data-action="ls-add" data-list="' + k + '">&#10133; Add Option</button></div></div>';
  }).join("");
  return '<div class="page-head"><div><div class="page-title">Dropdown Lists (Edit)</div>' +
    '<div class="page-sub">Division, Program, Supplier \u09b8\u09b9 \u09b8\u09ac \u09a1\u09cd\u09b0\u09aa\u09a1\u09be\u0989\u09a8\u09c7\u09b0 \u0985\u09aa\u09b6\u09a8 \u09af\u09cb\u0997 / Edit / Delete \u0995\u09b0\u09c1\u09a8 \u2014 \u09aa\u09b0\u09bf\u09ac\u09b0\u09cd\u09a4\u09a8 \u09b8\u09ac \u09ab\u09b0\u09cd\u09ae\u09c7 \u09b8\u09be\u09a5\u09c7 \u09b8\u09be\u09a5\u09c7 \u09a6\u09c7\u0996\u09be \u09af\u09be\u09ac\u09c7</div></div></div>' +
    '<div class="toolbar"><button class="btn btn-outline" data-action="goto-settings">&#9881; Back to Settings</button>' +
    '<button class="btn btn-outline" data-action="ls-reset">&#9851; Restore Default Lists</button></div>' +
    '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:14px">' + cards + "</div>";
}

/* Settings → Test Requests: full-information Edit / Delete management */
function viewReqMgmt() {
  const q = (state.reqMgmtSearch || "").toLowerCase();
  const list = state.requests.filter(function (r) {
    if (!q) return true;
    return String(r.id).indexOf(q) !== -1 || (r.supplier || "").toLowerCase().indexOf(q) !== -1 ||
      (r.status || "").toLowerCase().indexOf(q) !== -1 || (r.division || "").toLowerCase().indexOf(q) !== -1;
  });
  const rows = list.map(function (r) {
    return "<tr>" +
      '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a></td>" +
      "<td>" + chip(r.status) + "</td>" +
      '<td><span class="cell-clip" title="' + esc(r.supplier) + '">' + esc(r.supplier) + "</span></td>" +
      "<td>" + esc(r.division) + "</td>" +
      "<td>" + esc(r.category) + "</td>" +
      '<td class="td-muted">' + esc(r.createdAt || "-") + "</td>" +
      '<td style="white-space:nowrap">' +
      (isReqLocked(r)
        ? '<span title="এই request Submit হয়ে গেছে — Edit করা যাবে না" style="color:var(--gray);font-size:12px;font-weight:600">&#128274; Locked</span> '
        : '<button class="btn btn-outline btn-sm" data-action="reqmgmt-edit" data-id="' + r.id + '">&#9998; Edit</button> ') +
      '<button class="btn btn-outline btn-sm" style="color:var(--red);border-color:var(--red)" data-action="reqmgmt-del" data-id="' + r.id + '">&#128465; Delete</button></td>' +
      "</tr>";
  }).join("");
  return '<div class="page-head"><div><div class="page-title">Test Requests &mdash; Edit / Delete</div>' +
    '<div class="page-sub">যেকোনো Test Request-এর সম্পূর্ণ তথ্য Edit করুন (সব ধাপ খুলবে) অথবা Delete করুন &mdash; শুধুমাত্র <b>Draft</b> Edit করা যায়; একবার Submit হলে request আর Edit করা যাবে না (&#128274; Locked)</div></div></div>' +
    '<div class="toolbar"><input id="reqMgmtSearch" placeholder="Search by ID, Supplier, Status, Division..." value="' + esc(state.reqMgmtSearch || "") + '" style="max-width:340px">' +
    '<button class="btn btn-outline" data-action="goto-settings">&#9881; Back to Settings</button></div>' +
    '<div class="card table-wrap"><table class="data"><thead><tr><th>#</th><th>Status</th><th>Supplier</th><th>Division</th><th>Category</th><th>Created</th><th>Actions</th></tr></thead><tbody>' +
    (rows || '<tr><td colspan="7"><div class="empty-state">No Test Requests found</div></td></tr>') +
    "</tbody></table></div>";
}

function viewApprovals() {
  const drafts = state.requests.filter(function (r) { return r.status === "Draft"; }).sort(function (a, b) { return b.id - a.id; });
  const submitted = state.requests.filter(function (r) { return r.status === "Submitted By Requester"; }).sort(function (a, b) { return b.id - a.id; });
  const rowHtml = function (r) {
    return "<tr>" +
      kebabCell(r) +
      '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a></td>" +
      "<td>" + chip(r.status) + "</td>" +
      '<td><span class="cell-clip" title="' + esc(r.supplier) + '">' + esc(r.supplier) + "</span></td>" +
      "<td>" + esc(r.category) + "</td>" +
      '<td class="td-muted">' + esc(r.reportNeededBy || "-") + "</td>" +
      '<td><button class="btn btn-outline btn-sm" data-action="open-detail" data-id="' + r.id + '">Review</button></td>' +
      "</tr>";
  };
  const section = function (title, arr, emptyText) {
    return '<div class="section-block"><div class="section-title">' + title + '</div><div class="section-desc">' + arr.length + " item(s)</div>" +
      '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>#</th><th>Status</th><th>Supplier</th><th>Category</th><th>Report Due</th><th></th></tr></thead><tbody>' +
      (arr.length ? arr.map(rowHtml).join("") : '<tr><td colspan="7"><div class="empty-state">' + emptyText + "</div></td></tr>") +
      "</tbody></table></div></div>";
  };
  return '<div class="page-head"><div><div class="page-title">Approvals</div>' +
    '<div class="page-sub">Requests waiting for your action</div></div></div>' +
    section("To Submit", drafts, "No drafts waiting for submission.") +
    section("Awaiting Lab Acceptance", submitted, "No requests pending lab acceptance.");
}

function viewContacts() {
  const dirRow = function (name, role, extra) {
    return "<tr><td><b>" + esc(name) + "</b></td><td>" + esc(role) + '</td><td class="td-muted">' + esc(extra) + "</td></tr>";
  };
  const suppliers = SUPPLIERS.map(function (s) {
    const n = state.requests.filter(function (r) { return r.supplier === s; }).length;
    return dirRow(s, "Supplier", n + " request(s)");
  }).join("");
  const labs = LABS.map(function (l, i) { return dirRow(l, "Testing Lab", LAB_SITES[i % LAB_SITES.length]); }).join("");
  const team = ASSIGN_TO.map(function (a) { return dirRow(a.split(" - ")[0], a.indexOf(" - ") > -1 ? a.split(" - ")[1] : "Administrator", "LS&Co Global Standards"); }).join("");
  const block = function (title, desc, rowsHtml) {
    return '<div class="section-block"><div class="section-title">' + title + '</div><div class="section-desc">' + desc + "</div>" +
      '<div class="card table-wrap"><table class="data"><thead><tr><th>Name</th><th>Role</th><th>Details</th></tr></thead><tbody>' + rowsHtml + "</tbody></table></div></div>";
  };
  return '<div class="page-head"><div><div class="page-title">Contacts</div>' +
    '<div class="page-sub">Suppliers, laboratories and team directory</div></div></div>' +
    block("Suppliers", "Vendors submitting samples for testing", suppliers) +
    block("Laboratories", "Accredited testing laboratories", labs) +
    block("LS&Co Team", "Coordinators and lab liaisons", team);
}

function viewTrack() {
  const q = (state.trackQuery || "").trim().toLowerCase();
  let rows = state.requests.slice();
  if (q) {
    rows = rows.filter(function (r) {
      return [r.id, r.supplier, r.status, r.faCode, r.division, r.testPlan, r.category, r.lab, r.validUntil]
        .some(function (v) { return String(v).toLowerCase().indexOf(q) !== -1; });
    });
  }
  rows.sort(function (a, b) { return b.id - a.id; });
  const tableRows = rows.map(function (r) {
    return "<tr>" +
      kebabCell(r) +
      '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a></td>" +
      "<td>" + esc(r.division) + "</td>" +
      "<td>" + chip(r.status) + "</td>" +
      "<td>" + conclusionHtml(r.conclusion) + "</td>" +
      '<td><span class="cell-clip" title="' + esc(r.supplier) + '">' + esc(r.supplier) + "</span></td>" +
      '<td class="td-muted">' + esc(r.faCode || "-") + "</td>" +
      '<td class="td-muted">' + esc(r.validUntil || "-") + "</td>" +
      '<td><button class="btn btn-outline btn-sm" data-action="open-detail" data-id="' + r.id + '">View</button></td>' +
      "</tr>";
  }).join("");
  const empty = '<div class="empty-state"><div class="big">&#128269;</div>Nothing found. Search across ALL divisions by #, supplier, FA code, lab or status.</div>';
  return '<div class="page-head"><div><div class="page-title">Track</div>' +
    '<div class="page-sub">Search every test request across all divisions &middot; " + rows.length + " result(s)</div></div></div>' +
    '<div style="margin-bottom:14px"><input class="search-input" id="trackBox" style="width:360px" placeholder="Track by request #, supplier, FA code, lab..." value="' + esc(state.trackQuery || "") + '"></div>' +
    '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>#</th><th>Division</th><th>Status</th><th>Conclusion</th><th>Supplier</th><th>FA Code</th><th>Valid Until</th><th></th></tr></thead><tbody>' +
    (rows.length ? tableRows : '<tr><td colspan="9">' + empty + "</td></tr>") + "</tbody></table></div>";
}

function renderModuleNav() {
  const wrap = document.getElementById("moduleNav");
  const listWrap = document.getElementById("listFilters");
  const isModule = ["surveys", "shareddocs", "products", "inventory", "testpkg", "notifications", "partnerplan", "protocols"].indexOf(state.view) !== -1;
  listWrap.style.display = isModule ? "none" : "block";
  if (!isModule) { wrap.style.display = "none"; wrap.innerHTML = ""; return; }
  wrap.style.display = "block";
  const cfgs = {
    surveys:    { sections: [{ title: "SURVEY STATUS", items: SURVEY_FILTERS.concat(["Open Issues (0)", "Late Issues (0)"]) }] },
    shareddocs: { sections: [{ title: "FILTER BY TYPE", items: SHARED_DOC_TYPES }] },
    products:   { sections: [{ title: "PRODUCTS/MATERIALS", items: PRODUCT_FILTERS }] },
    inventory:  { sections: [{ title: "INVENTORY", items: INVENTORY_FILTERS }] },
    testpkg:    { sections: [{ title: "SEARCH TYPE", items: ["Test Package", "Parameter / Test Group"] }] },
    notifications: { sections: [
      { title: "ISSUES", items: ["All Issues", "Needs Attention", "No Action Needed", "Closed Issues"] },
      { title: "NOTIFICATIONS AND MESSAGES", items: ["All", "Unread", "Read"] },
      { title: "TASKS", items: ["All Tasks", "Open Tasks", "Closed Tasks"] }
    ] },
    partnerplan: { sections: [{ title: "PARTNER PLAN", items: PARTNER_PLAN_TABS }] },
    protocols: { sections: [{ title: "LEVI'S PROTOCOLS", items: levisProtoNames() },
      { title: "G-STAR PROTOCOLS", items: GSTAR_PROTOCOL_NAMES }].concat(manualProtos.length ? [{ title: "MANUAL PROTOCOLS", items: manualProtos.map(function (p) { return p.name; }) }] : []) }
  };
  const cfg = cfgs[state.view];
  const cur = state.moduleFilter[state.view] || (state.view === "protocols" ? (levisProtos[0] ? levisProtos[0].name : GSTAR_PROTOCOL_NAMES[0]) : "");
  const item = function (label) {
    const active = cur === label;
    return '<button class="sb-item' + (active ? " active" : "") + '" data-action="module-filter" data-view="' + state.view + '" data-value="' + esc(label) + '">' + esc(label) + "</button>";
  };
  wrap.innerHTML = cfg.sections.map(function (sec) {
    return '<div class="sb-section"><div class="sb-title">' + sec.title + '</div><nav class="sb-nav">' +
      sec.items.map(item).join("") + "</nav></div>";
  }).join("");
  if (state.view === "testpkg") {
    const opt = function (arr) { return arr.map(function (o) { return '<option>' + esc(o) + "</option>"; }).join(""); };
    wrap.innerHTML += '<div class="sb-section"><div class="sb-title">TEST PLAN</div>' +
      '<select class="sb-item" style="border:1px solid var(--border);border-radius:6px;background:#fff"><option>LS&Co Performance and RSL</option><option>LS&Co Fiber Analysis</option><option>LS&Co Colorfastness Package</option></select>' +
      '<div class="sb-title" style="margin-top:10px">TEST SPECIFICATION</div>' +
      '<select class="sb-item" style="border:1px solid var(--border);border-radius:6px;background:#fff">' + opt(SPECIFICATIONS) + "</select>" +
      '<div class="sb-title" style="margin-top:10px">TYPE</div>' +
      '<select class="sb-item" style="border:1px solid var(--border);border-radius:6px;background:#fff"><option>Any</option><option>Physical</option><option>Chemical</option></select>' +
      '<div class="sb-title" style="margin-top:10px">TESTING CATEGORY</div>' +
      '<select class="sb-item" style="border:1px solid var(--border);border-radius:6px;background:#fff">' + opt(CATEGORIES) + "</select>" +
      '<label class="sb-item" style="cursor:pointer"><input type="checkbox"> Exact Match</label>' +
      '<button class="btn btn-primary btn-sm" style="margin-top:8px" data-action="search-testpkg">SEARCH TEST PACKAGES</button>' +
      '<button class="btn btn-outline btn-sm" style="margin-top:6px" data-action="goto-list">CLOSE</button></div>';
  }
}

function pager(total) {
  return '<div class="pager"><span>Showing 1 - ' + total + " of " + total + "</span><span class=\"spacer\"></span>" +
    "<span>Rows per page:</span><select><option>10</option><option>25</option><option>50</option></select>" +
    '<span>Page: 1</span></div>';
}

function viewCompliance() {
  const rows = COMPLIANCE_RECORDS.map(function (c) {
    return "<tr>" +
      '<td><input type="checkbox"></td>' +
      '<td class="td-id">#' + c.id + "</td>" +
      '<td class="td-muted">' + esc(c.certificateAppl) + "</td>" +
      "<td>" + esc(c.effectiveDate) + "</td>" +
      '<td class="td-id">' + esc(c.testRequest) + "</td>" +
      '<td><span class="cell-clip" title="' + esc(c.productStyle) + '">' + esc(c.productStyle) + "</span></td>" +
      "<td>" + esc(c.supplier) + "</td>" +
      "</tr>";
  }).join("");
  return '<div class="page-head"><div><div class="page-title">Compliance Records</div>' +
    '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Program: <b>" + esc(state.program) + "</b></div></div>" +
    '<div class="toolbar"><button class="btn btn-primary" data-action="new-record" data-what="Compliance Record">+ NEW</button></div></div>' +
    '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>#</th><th>Certificate Appl.</th><th>Effective Date</th><th>Test Request</th><th>Product Style</th><th>Supplier</th></tr></thead><tbody>' +
    rows + "</tbody></table>" + pager(COMPLIANCE_RECORDS.length) + "</div>";
}

function viewSurveys() {
  const f = state.moduleFilter.surveys || "All";
  return '<div class="page-head"><div><div class="page-title">All Surveys/Assessments</div>' +
    '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Program: <b>" + esc(state.program) + "</b> &middot; Filter: <b>" + esc(f) + "</b></div></div>" +
    '<div class="toolbar"><select class="search-input" id="surveySelect" style="width:280px"><option value="">Survey Name</option><option>Factory CAP Assessment</option><option>Mill Compliance Survey</option><option>Chemical Management Survey</option></select>' +
    '<button class="btn btn-primary" data-action="new-record" data-what="Survey">+ NEW</button></div></div>' +
    '<div class="card"><div class="no-data"><div class="big">&#128269;</div>No Data Found<div class="sub">No surveys or assessments match the selected division, program and filter.</div></div></div>';
}

function viewSharedDocs() {
  const f = state.moduleFilter.shareddocs || "All Shared Documents";
  const rows = SHARED_DOCS.filter(function (d) { return f === "All Shared Documents" || d.type === (f === "Product Certificates" ? "Product Certificate" : f === "Safety Data Sheet" ? "Safety Data Sheet" : f); });
  const tableRows = rows.map(function (d) {
    return "<tr>" +
      '<td><input type="checkbox"></td>' +
      '<td>&#128196;</td>' +
      '<td><span class="cell-clip" style="max-width:220px" title="' + esc(d.name) + '">' + esc(d.name) + "</span></td>" +
      '<td class="td-muted">' + esc(d.docId) + "</td>" +
      '<td class="td-muted"><span class="cell-clip" style="max-width:160px">' + esc(d.url) + "</span></td>" +
      "<td>" + esc(d.type) + "</td>" +
      '<td class="td-muted">' + esc(d.certificate) + "</td>" +
      "<td>" + (d.approval === "Approved" ? '<span class="conclusion-pass">Approved</span>' : d.approval === "Pending" ? '<span class="conclusion-fail">Pending</span>' : "-") + "</td>" +
      '<td class="td-muted">' + esc(d.validUntil) + "</td>" +
      "<td>" + esc(d.visibility) + "</td>" +
      "</tr>";
  }).join("");
  const empty = '<div class="no-data"><div class="big">&#128193;</div>No Data Found<div class="sub">No documents of this type shared yet.</div></div>';
  return '<div class="page-head"><div><div class="page-title">All Shared Documents</div>' +
    '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Program: <b>" + esc(state.program) + "</b> &middot; " + rows.length + " file(s)</div></div>" +
    '<div class="toolbar"><input class="search-input" placeholder="Advanced Search">' +
    '<button class="btn btn-primary" data-action="new-record" data-what="Shared Document">+ NEW</button></div></div>' +
    '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th></th><th>File Name</th><th>Doc ID</th><th>File URL</th><th>Type</th><th>Certificate</th><th>Approval</th><th>Valid Until</th><th>Visibility</th></tr></thead><tbody>' +
    (rows.length ? tableRows : '<tr><td colspan="10">' + empty + "</td></tr>") + "</tbody></table></div>";
}

function viewOrders() {
  return '<div class="page-head"><div><div class="page-title">Orders</div>' +
    '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Program: <b>" + esc(state.program) + "</b></div></div>" +
    '<div class="toolbar"><select class="search-input" style="width:220px"><option value="">PO Number</option><option>PO-45007812</option><option>PO-45007813</option></select>' +
    '<button class="btn btn-primary" data-action="new-record" data-what="Order">+ NEW</button></div></div>' +
    '<div class="card"><div class="no-data"><div class="big">&#128533;</div>No Data Found<div class="sub">No orders match the selected PO number.</div></div></div>';
}

function viewProducts() {
  const f = state.moduleFilter.products || "All";
  const rows = PRODUCT_MATERIALS.filter(function (p) {
    if (f === "All") return true;
    if (f === "Untested Material") return p.type === "Raw Material" && !p.conclusion;
    if (f === "Untested Product") return p.type === "Finished Product" && !p.conclusion;
    if (f === "Failed Material") return p.type === "Raw Material" && p.conclusion === "Fail";
    if (f === "Failed Product") return p.type === "Finished Product" && p.conclusion === "Fail";
    return false;
  });
  const tableRows = rows.map(function (p) {
    return "<tr>" +
      '<td><input type="checkbox"></td>' +
      '<td class="td-id">' + p.id + "</td>" +
      "<td>" + conclusionHtml(p.conclusion || "-") + "</td>" +
      '<td class="td-muted">' + esc(p.validUntil || "-") + "</td>" +
      "<td>" + esc(p.status) + "</td>" +
      "<td>" + esc(p.type) + "</td>" +
      '<td><span class="cell-clip" title="' + esc(p.supplier) + '">' + esc(p.supplier) + "</span></td>" +
      '<td class="td-muted">' + esc(p.sku) + "</td>" +
      "<td>" + esc(p.name) + "</td>" +
      '<td class="td-muted"><span class="cell-clip" title="' + esc(p.description) + '">' + esc(p.description) + "</span></td>" +
      "</tr>";
  }).join("");
  const empty = '<div class="no-data"><div class="big">&#128085;</div>No Data Found<div class="sub">No products/materials match this filter.</div></div>';
  return '<div class="page-head"><div><div class="page-title">Products/Materials</div>' +
    '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Program: <b>" + esc(state.program) + "</b> &middot; Filter: <b>" + esc(f) + "</b></div></div>" +
    '<div class="toolbar"><button class="btn btn-outline" data-action="new-record" data-what="Settings">&#9881; Settings</button>' +
    '<button class="btn btn-primary" data-action="new-record" data-what="Product/Material">+ New</button></div></div>' +
    '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>#</th><th>Latest Conclusion</th><th>Valid Until</th><th>Status</th><th>Type</th><th>Supplier</th><th>Material/Article/SKU #</th><th>Product/Material Name</th><th>Description</th></tr></thead><tbody>' +
    (rows.length ? tableRows : '<tr><td colspan="10">' + empty + "</td></tr>") + "</tbody></table>" + pager(rows.length) + "</div>";
}

function viewInventory() {
  const f = state.moduleFilter.inventory || "Inventory Lists";
  return '<div class="page-head"><div><div class="page-title">Inventory</div>' +
    '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Section: <b>" + esc(f) + "</b></div></div>" +
    '<div class="toolbar"><button class="btn btn-primary" data-action="new-record" data-what="Inventory Item">NEW</button></div></div>' +
    '<div class="card"><div class="no-data"><div class="big">&#128269;</div>No results found. Please refresh.<div class="sub">Inventory lists will appear here once constituents are added.</div></div></div>';
}

function viewSuppliers() {
  const rows = SUPPLIER_DIR.map(function (s) {
    return "<tr>" +
      '<td><input type="checkbox"></td>' +
      '<td><b>' + esc(s.name) + "</b></td>" +
      "<td>" + esc(s.partnerStatus) + "</td>" +
      "<td>" + esc(s.type) + "</td>" +
      "<td>" + esc(s.status) + "</td>" +
      '<td class="td-muted">' + esc(s.score) + "</td>" +
      '<td class="td-muted">' + esc(s.brandId) + "</td>" +
      '<td><span class="cell-clip" style="max-width:200px" title="' + esc(s.address) + '">' + esc(s.address) + "</span></td>" +
      "<td>" + esc(s.city) + "</td>" +
      '<td class="td-muted">' + esc(s.state) + "</td>" +
      '<td class="td-muted">' + esc(s.postal) + "</td>" +
      "<td>" + esc(s.country) + "</td>" +
      "</tr>";
  }).join("");
  return '<div class="page-head"><div><div class="page-title">Suppliers</div>' +
    '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Program: <b>" + esc(state.program) + "</b></div></div>" +
    '<div class="toolbar"><button class="btn btn-primary" data-action="new-record" data-what="Supplier">+ NEW</button></div></div>' +
    '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>NAME</th><th>PARTNER STATUS</th><th>TYPE</th><th>STATUS</th><th>SCORE</th><th>BRAND SUPPLIER ID</th><th>ADDRESS</th><th>CITY</th><th>STATE/PROVINCE</th><th>POSTAL CODE</th><th>COUNTRY</th></tr></thead><tbody>' +
    rows + "</tbody></table>" + pager(SUPPLIER_DIR.length) + "</div>";
}

function viewSupplierUsers() {
  const rows = supUsersList.map(function (u) {
    return "<tr>" +
      '<td><input type="checkbox"></td>' +
      '<td><b>' + esc(u.fullName) + "</b></td>" +
      '<td class="td-muted">' + esc(u.email) + "</td>" +
      "<td>" + esc(u.status) + "</td>" +
      "<td>" + esc(u.role) + "</td>" +
      '<td class="td-muted">' + esc(u.notified) + "</td>" +
      "<td>" + esc(u.company) + "</td>" +
      '<td class="td-muted">' + esc(u.org) + "</td>" +
      "</tr>";
  }).join("");
  return '<div class="page-head"><div><div class="page-title">Supplier Users</div></div>' +
    '<div class="toolbar"><button class="btn btn-primary" data-action="su-new">+ NEW</button></div></div>' +
    '<div class="page-sub" style="margin-bottom:12px">Use the Brand, Supplier or Lab grids to export the organizational data, including Users.</div>' +
    '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>Full Name</th><th>Email</th><th>Status</th><th>Role</th><th>Notified?</th><th>Supplier Company</th><th>Organization AU</th></tr></thead><tbody>' +
    rows + "</tbody></table>" + pager(supUsersList.length) + "</div>";
}

function viewProtocols() {
  const sel = state.moduleFilter.protocols || (levisProtos[0] ? levisProtos[0].name : "");
  const mproto = manualProtos.filter(function (p) { return p.name === sel; })[0];
  const lproto = levisProtos.filter(function (p) { return p.name === sel; })[0];
  const gproto = gstarProtos.filter(function (p) { return p.name === sel; })[0];
  const proto = gproto || lproto || levisProtos[0] || gstarProtos[0] || GSTAR_PROTOCOLS[0];
  const isLevis = !mproto && !!lproto && proto === lproto;
  const isGstar = !mproto && !isLevis && !!gproto && proto === gproto;
  if ((isLevis || isGstar) && state.protoEdit && state.protoEdit.id === proto.id && ((isLevis && state.protoEdit.src === "levis") || (isGstar && state.protoEdit.src === "gstar"))) return viewProtoEdit(proto);
  const lTabs = levisProtos.map(function (p) {
    const active = !mproto && p === lproto;
    return '<button class="proto-tab proto-tab-levis' + (active ? " active" : "") + '" data-action="module-filter" data-view="protocols" data-value="' + esc(p.name) + '">' +
      '<span class="proto-tab-id">' + esc(p.id) + '</span>' + esc(p.name.replace(/^[\dA-Z]+\s*/, "")) + "</button>";
  });
  const gTabs = gstarProtos.map(function (p) {
    const active = !mproto && !isLevis && p === proto;
    return '<button class="proto-tab' + (active ? " active" : "") + '" data-action="module-filter" data-view="protocols" data-value="' + esc(p.name) + '">' +
      '<span class="proto-tab-id">' + esc(p.id) + '</span>' + esc(p.name.split(" - ")[0].replace(/^[\d.]+\s*/, "")) + "</button>";
  });
  const mTabs = manualProtos.map(function (p) {
    const active = p === mproto;
    return '<button class="proto-tab proto-tab-manual' + (active ? " active" : "") + '" data-action="module-filter" data-view="protocols" data-value="' + esc(p.name) + '">' +
      '<span class="proto-tab-id">MANUAL</span>' + esc(p.name) + "</button>";
  });
  const tabs = lTabs.concat(gTabs).concat(mTabs).join("");
  if (mproto) {
    const isPdf = (mproto.fileType || "").indexOf("pdf") !== -1 || /\.pdf$/i.test(mproto.fileName || "");
    const viewer = isPdf
      ? '<object data="' + mproto.dataUrl + '" type="application/pdf" style="width:100%;height:680px;border:1px solid #c9d4de;background:#fff"><div class="doc-meta">Your browser cannot display this PDF inline. Use the download button below.</div></object>'
      : '<div class="doc-meta">This file type cannot be displayed inline. Use the download button below to open it.</div>';
    return '<div class="page-head"><div><div class="page-title">' + esc(mproto.name) + ' <span class="chip chip-blue">MANUAL</span></div>' +
      '<div class="page-sub">' + esc(mproto.standard) + " &middot; " + esc(mproto.fileName) + " &middot; " + (Math.round(mproto.size / 1024) || 0) + " KB &middot; Uploaded: " + esc(mproto.addedAt) + "</div></div>" +
      '<div class="toolbar">' +
      '<button class="btn btn-primary" data-action="mp-dl" data-id="' + esc(mproto.id) + '">&#11015; Download</button> ' +
      '<button class="btn btn-outline" data-action="mp-del" data-id="' + esc(mproto.id) + '">&#10005; Remove</button>' +
      '</div></div>' + tabs +
      '<div class="card">' + viewer + "</div>";
  }
  const secs = proto.sections.map(function (sec) {
    const head = sec.headers.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") +
      '<th class="th-ms">Mandatory</th><th class="th-ms">Specific</th>';
    const body = sec.rows.map(function (r) {
      const cells = r.c.map(function (cell) { return "<td>" + esc(cell).replace(/\n/g, "<br>") + "</td>"; }).join("");
      return "<tr>" + cells + '<td class="td-ms">' + (r.m ? "&#10004;" : "") + "</td>" +
        '<td class="td-ms">' + (r.s ? "&#10004;" : "") + "</td></tr>";
    }).join("");
    const note = sec.note ? '<div class="proto-note">' + esc(sec.note).replace(/\n/g, "<br>") + "</div>" : "";
    return '<div class="card table-wrap proto-card"><div class="proto-sec">' + esc(sec.title) + "</div>" +
      '<table class="data proto-table"><thead><tr>' + head + "</tr></thead><tbody>" + body + "</tbody></table>" + note + "</div>";
  }).join("");
  return '<div class="page-head"><div><div class="page-title">' + (isLevis ? "Levi&#39;s Protocols" : "G-Star Protocols") + "</div>" +
    '<div class="page-sub">' + esc(proto.name) + " (" + esc(proto.standard) + ") &middot; " + esc(proto.source) + "</div></div>" +
    '<div class="toolbar">' +
    ((isLevis || isGstar) ? '<button class="btn btn-primary" data-action="proto-edit" data-id="' + esc(proto.id) + '">&#9998; Edit Protocol</button> ' : "") +
    '<button class="btn btn-outline" data-action="mp-goto-upload">&#11014; Upload Manual Protocol</button>' +
    ((isLevis && hasLevisEdits()) || (isGstar && hasGstarEdits()) ? '<button class="btn btn-outline" data-action="proto-reset" data-id="' + esc(proto.id) + '">&#8635; Reset to Default</button>' : "") +
    '</div></div>' +
    '<div class="proto-tabs">' + tabs + "</div>" + secs;
}

function hasLevisEdits() {
  try { return !!localStorage.getItem(LS_LEVISEDIT_KEY); } catch (e) { return false; }
}
function hasGstarEdits() {
  try { return !!localStorage.getItem(LS_GSTAREDIT_KEY); } catch (e) { return false; }
}

function viewProtoEdit(proto) {
  const d = state.protoEdit;
  const sectionsHtml = d.draft.sections.map(function (sec, si) {
    const headCells = sec.headers.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + '<th style="width:60px"></th>';
    const bodyRows = sec.rows.map(function (r, ri) {
      const cells = r.c.map(function (c, ci) {
        return '<td style="padding:2px"><input class="pe-cell" style="width:100%;box-sizing:border-box;font-size:11.5px;padding:3px 5px;border:1px solid #c9d4de;border-radius:4px" data-s="' + si + '" data-r="' + ri + '" data-c="' + ci + '" value="' + esc(c) + '" oninput="peSet(this)"></td>';
      }).join("");
      return "<tr>" + cells + '<td style="text-align:center"><button class="btn btn-outline btn-sm" title="Delete row" data-action="pe-delrow" data-s="' + si + '" data-r="' + ri + '">&#10005;</button></td></tr>';
    }).join("");
    return '<div class="card table-wrap proto-card"><div class="proto-sec" style="display:flex;align-items:center;gap:10px">' +
      '<input class="pe-title" style="flex:1;font-weight:700;border:1px solid #c9d4de;border-radius:4px;padding:4px 8px" data-s="' + si + '" value="' + esc(sec.title) + '" oninput="peSetTitle(this)">' +
      '<button class="btn btn-outline btn-sm" data-action="pe-delsec" data-s="' + si + '">&#10005; Remove Section</button></div>' +
      '<table class="data proto-table"><thead><tr>' + headCells + "</tr></thead><tbody>" + bodyRows + "</tbody></table>" +
      '<div style="padding:8px"><button class="btn btn-outline btn-sm" data-action="pe-addrow" data-s="' + si + '">+ Add Row</button></div></div>';
  }).join("");
  return '<div class="page-head"><div><div class="page-title">&#9998; Editing: ' + esc(proto.name) + "</div>" +
    '<div class="page-sub">Change any cell, add or remove rows/sections, then press <b>Save Changes</b>.</div></div>' +
    '<div class="toolbar"><button class="btn btn-primary" data-action="pe-save">&#10004; Save Changes</button> ' +
    '<button class="btn btn-outline" data-action="pe-cancel">Cancel</button></div></div>' +
    '<div style="margin-bottom:10px"><button class="btn btn-outline btn-sm" data-action="pe-addsec">+ Add Section</button></div>' +
    sectionsHtml;
}

function viewTestPackage() {
  const isParam = state.moduleFilter.testpkg === "Parameter / Test Group";
  const searched = state.testPkgSearched;
  const comp = state.testPkgComponent || TEST_PKG_COMPONENTS[0];
  let result;
  if (!searched) {
    result = '<div class="card"><div class="no-data"><div class="big">&#128230;</div>Search for Test Packages<div class="sub">Select the criteria on the left and press SEARCH TEST PACKAGES.</div></div></div>';
  } else {
    const body = testGroupsFor(state.division).map(function (g) {
      return "<tr><td><b>" + esc(g.name) + "</b> (" + g.params + ")</td><td>" + esc(g.method) + "</td></tr>";
    }).join("");
    result = '<div class="card table-wrap"><table class="data"><thead><tr><th style="width:45%">Test Groups (# of Parameters)</th><th>Method</th></tr></thead><tbody>' + body + "</tbody></table></div>";
  }
  const compItems = TEST_PKG_COMPONENTS.map(function (c, i) {
    return '<button class="drop-item" data-action="set-testpkg-component" data-value="' + esc(c) + '">' + (i + 1) + " - " + esc(c) + "</button>";
  }).join("");
  return '<div class="page-head"><div><div class="page-title">Test Package</div>' +
    '<div class="page-sub">Search the test package library &middot; Search Type: <b>' + esc(state.moduleFilter.testpkg) + "</b></div></div>" +
    '<div class="toolbar"><div class="dropdown"><button class="drop-toggle" data-action="toggle-dropdown" data-target="testpkgCompMenu"><span class="drop-label">Components</span><strong>' +
    (TEST_PKG_COMPONENTS.indexOf(comp) + 1) + " - " + esc(comp) + '</strong><span class="caret">&#9662;</span></button>' +
    '<div class="drop-menu" id="testpkgCompMenu" style="display:none"><div class="drop-head">Components</div>' + compItems + "</div></div></div></div>" +
    result;
}

function viewNotifications() {
  const f = state.moduleFilter.notifications || "All";
  let content = "";
  if (["All Issues", "Needs Attention", "No Action Needed", "Closed Issues"].indexOf(f) !== -1) {
    const rows = state.requests.filter(function (r) { return (r.issues || "").trim() !== ""; });
    const body = rows.map(function (r) {
      return "<tr>" +
        '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a></td>" +
        "<td>" + chip(r.status) + "</td>" +
        '<td><span class="cell-clip" style="max-width:320px" title="' + esc(r.issues) + '">' + esc(r.issues) + "</span></td>" +
        '<td class="td-muted">' + esc(r.supplier) + "</td>" +
        '<td><button class="btn btn-outline btn-sm" data-action="open-detail" data-id="' + r.id + '">Open</button></td>' +
        "</tr>";
    }).join("");
    content = '<div class="card table-wrap"><table class="data"><thead><tr><th>Request</th><th>Status</th><th>Issue</th><th>Supplier</th><th></th></tr></thead><tbody>' +
      (rows.length ? body : '<tr><td colspan="5"><div class="no-data"><div class="big">&#9989;</div>No issues in this category.</div></td></tr>') + "</tbody></table></div>";
  } else if (["All Tasks", "Open Tasks", "Closed Tasks"].indexOf(f) !== -1) {
    const open = f !== "Closed Tasks";
    const rows = state.requests.filter(function (r) { return open ? (r.status === "Draft" || r.status === "Submitted By Requester") : (r.status === "Completed" || r.status === "Reported"); });
    const body = rows.map(function (r) {
      return "<tr>" +
        '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a></td>" +
        "<td>" + chip(r.status) + "</td>" +
        '<td><span class="cell-clip">' + esc(r.testPlan) + "</span></td>" +
        '<td class="td-muted">' + esc(r.reportNeededBy || "-") + "</td>" +
        '<td><button class="btn btn-outline btn-sm" data-action="open-detail" data-id="' + r.id + '">Open</button></td>' +
        "</tr>";
    }).join("");
    content = '<div class="card table-wrap"><table class="data"><thead><tr><th>Request</th><th>Status</th><th>Test Plan</th><th>Report Due</th><th></th></tr></thead><tbody>' +
      (rows.length ? body : '<tr><td colspan="5"><div class="no-data"><div class="big">&#9989;</div>No tasks in this category.</div></td></tr>') + "</tbody></table></div>";
  } else {
    const rows = NOTIFICATIONS_SEED.filter(function (n) { return f === "All" || (f === "Unread" ? !n.read : n.read); });
    const body = rows.map(function (n) {
      return '<tr' + (n.read ? '' : ' style="font-weight:600;background:#f5f9ff"') + ">" +
        "<td>" + (n.read ? "&#128338;" : "&#128276; <b>New</b>") + "</td>" +
        "<td>" + esc(n.kind) + "</td>" +
        '<td><span class="cell-clip" style="max-width:260px" title="' + esc(n.subject) + '">' + esc(n.subject) + "</span></td>" +
        '<td class="td-muted"><span class="cell-clip" style="max-width:280px">' + esc(n.body) + "</span></td>" +
        '<td class="td-muted">' + esc(n.date) + "</td>" +
        "</tr>";
    }).join("");
    content = '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>Type</th><th>Subject</th><th>Body</th><th>Date</th></tr></thead><tbody>' +
      (rows.length ? body : '<tr><td colspan="5"><div class="no-data"><div class="big">&#128276;</div>No notifications in this category.</div></td></tr>') + "</tbody></table></div>";
  }
  return '<div class="page-head"><div><div class="page-title">Notifications and Messages</div>' +
    '<div class="page-sub">Category: <b>' + esc(f) + "</b></div></div>" +
    '<div class="toolbar"><button class="btn btn-primary" data-action="new-record" data-what="Message">+ NEW</button></div></div>' +
    '<div class="page-sub" style="margin-bottom:12px"><b>&#8505;</b> Notifications are auto-deleted after 30 days from create date.</div>' +
    content;
}

function viewPartnerPlan() {
  const tab = state.moduleFilter.partnerplan || "Partner Plan Overview";
  let body = "";
  if (tab === "Partner Plan Overview") {
    const rows = PARTNER_SECTIONS.map(function (s) {
      return '<div class="doc-row" data-action="partner-toggle"><div class="doc-name">&#9662; ' + esc(s) + '</div><div class="doc-meta">Included in plan</div></div>';
    }).join("");
    body = '<div class="page-head"><div><div class="page-title">Advanced Automation - Partner Plan Overview</div>' +
      '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Program: <b>Not Applicable</b></div></div></div>" +
      '<div class="section-block"><div class="section-title">Partner Plan</div><div class="section-desc">Everything included in your Green Arrow Labs partner plan.</div>' + rows + "</div>" +
      '<button class="btn btn-success" data-action="partner-tab" data-value="Subscribe">CONTINUE TO SUBSCRIBE &#8594;</button>' +
      '<div class="page-sub" style="margin-top:22px">&copy; 2026 GREEN ARROW LABS</div>';
  } else if (tab === "Subscribe") {
    body = '<div class="page-head"><div><div class="page-title">Subscribe</div>' +
      '<div class="page-sub">Choose a partner plan</div></div></div>' +
      '<div class="section-block"><div class="section-title">Submitter with In-House Lab</div>' +
      '<div class="section-desc">Full test request workflow with in-house lab processing.</div>' +
      '<div class="page-title" style="font-size:26px">$2,400.00 <span style="font-size:12px;color:var(--gray)">/ year</span></div>' +
      '<div style="margin-top:14px"><button class="btn btn-success" data-action="partner-subscribe">SUBSCRIBE NOW &#8594;</button></div></div>' +
      '<div class="page-sub">&copy; 2026 GREEN ARROW LABS</div>';
  } else if (tab === "Manage Subscription") {
    body = '<div class="page-head"><div><div class="page-title">Manage Subscription</div>' +
      '<div class="page-sub">Current plan: <b>Submitter with In-House Lab</b> &middot; Term: 12/19/2026 - 12/18/2027</div></div></div>' +
      '<div class="section-block"><div class="section-title">Subscription</div><div class="section-desc">Status: <b style="color:var(--orange)">Awaiting wire, due December 24, 2026</b></div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-outline" data-action="partner-tab" data-value="Invoices">VIEW INVOICES</button>' +
      '<button class="btn btn-danger" data-action="partner-cancel">CANCEL SUBSCRIPTION</button></div></div>' +
      '<div class="page-sub">&copy; 2026 GREEN ARROW LABS</div>';
  } else if (tab === "Invoices") {
    const selCount = Object.keys(state.invoiceSel).filter(function (k) { return state.invoiceSel[k]; }).length;
    const rows = INVOICES.map(function (inv, i) {
      return "<tr>" +
        '<td><input type="checkbox" data-invoice="' + i + '"' + (state.invoiceSel[i] ? " checked" : "") + "></td>" +
        '<td class="td-id">' + esc(inv.no) + "</td>" +
        "<td>" + esc(inv.date) + "</td>" +
        "<td>" + esc(inv.type) + "</td>" +
        "<td>" + esc(inv.plan) + "</td>" +
        '<td class="td-muted">' + esc(inv.term) + "</td>" +
        "<td>" + esc(inv.amount) + "</td>" +
        '<td>' + (inv.status === "Paid" ? '<span class="conclusion-pass">Paid</span>' : inv.status.indexOf("Void") === 0 ? '<span class="conclusion-na">' + esc(inv.status) + "</span>" : esc(inv.status)) + "</td>" +
        '<td class="td-muted">' + esc(inv.prev) + "</td>" +
        "</tr>";
    }).join("");
    body = '<div class="page-head"><div><div class="page-title">Invoices</div></div>' +
      '<div class="toolbar"><input class="search-input" placeholder="Search invoices...">' +
      '<button class="btn btn-outline" data-action="inv-select-all">SELECT ALL</button>' +
      '<button class="btn btn-outline" data-action="inv-download">DOWNLOAD SELECTED (' + selCount + ")</button></div></div>" +
      '<div class="card table-wrap"><table class="data"><thead><tr><th></th><th>INVOICE #</th><th>INVOICE DATE</th><th>TYPE</th><th>PLAN</th><th>TERM</th><th>AMOUNT</th><th>STATUS</th><th>PREVIOUS INVOICE</th></tr></thead><tbody>' +
      rows + "</tbody></table></div>" +
      '<div class="page-sub" style="margin-top:16px">&copy; 2026 GREEN ARROW LABS</div>';
  } else {
    body = '<div class="page-head"><div><div class="page-title">Business Records - Green Arrow Labs, Inc</div></div></div>' +
      '<div class="section-block"><div class="section-title">Corporate Records</div>' +
      '<div class="section-desc">W-9, Certificate of Insurance and banking forms are available on request.</div>' +
      '<div class="doc-row"><div class="doc-name">&#128196; W-9 Form (2026)</div><div class="doc-meta">PDF</div></div>' +
      '<div class="doc-row"><div class="doc-name">&#128196; Certificate of Insurance</div><div class="doc-meta">PDF</div></div>' +
      '<div class="doc-row"><div class="doc-name">&#128196; Wire Transfer Instructions</div><div class="doc-meta">PDF</div></div>' +
      "</div>" +
      '<div class="page-sub">Requests for completing corporate/accounting forms or records not included above may be submitted to partnerplan@greenarrowlabs.com. Additional charges may apply.</div>' +
      '<div class="page-sub" style="margin-top:12px">&copy; 2026 GREEN ARROW LABS</div>';
  }
  return body;
}

function viewDashboard() {
  const rows = scopedRequests(state.requests.filter(function (r) { return r.division === state.division; }));
  const total = rows.length;
  const inProgress = rows.filter(function (r) { return ["Submitted By Requester", "Received By Lab", "Started Testing", "Scheduled"].indexOf(r.status) >= 0; }).length;
  const completed = rows.filter(function (r) { return r.status === "Completed" || r.status === "Reported"; }).length;
  const passed = rows.filter(function (r) { return r.conclusion === "Pass"; }).length;
  const passRate = completed ? Math.round(passed / completed * 100) : 0;

  const bars = STATUSES.map(function (s) {
    const n = rows.filter(function (r) { return r.status === s; }).length;
    const pct = total ? Math.round(n / total * 100) : 0;
    return '<div class="bar-row"><div class="bar-label">' + esc(s) + '</div><div class="bar-track"><div class="bar-fill" style="width:' + pct + '%"></div></div><div class="bar-count">' + n + "</div></div>";
  }).join("");

  const recent = rows.slice().sort(function (a, b) { return b.id - a.id; }).slice(0, 6).map(function (r) {
    return "<tr>" +
      '<td class="td-id"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a></td>" +
      "<td>" + chip(r.status) + "</td>" +
      "<td>" + conclusionHtml(r.conclusion) + "</td>" +
      '<td><span class="cell-clip">' + esc(r.supplier) + "</span></td>" +
      '<td class="td-muted">' + esc(r.createdAt) + "</td></tr>";
  }).join("");

  const expiring = rows.filter(function (r) { return r.validUntil && new Date(r.validUntil) <= new Date(Date.now() + 45 * 864e5); })
    .sort(function (a, b) { return new Date(a.validUntil) - new Date(b.validUntil); }).slice(0, 5);

  return '<div class="page-head"><div><div class="page-title">Dashboard</div>' +
    '<div class="page-sub">Division: <b>' + esc(state.division) + "</b> &middot; Program: <b>" + esc(state.program) + "</b></div></div>" +
    (canSubmitTrf() ? '<div class="toolbar"><button class="btn btn-primary" data-action="goto-new">+ NEW TEST REQUEST</button></div></div>' : '</div>') +
    '<div class="stat-grid">' +
    '<div class="stat-card"><div class="label">Total Requests</div><div class="value">' + total + '</div><div class="hint">in current division</div></div>' +
    '<div class="stat-card"><div class="label">In Progress</div><div class="value">' + inProgress + '</div><div class="hint">scheduled to testing</div></div>' +
    '<div class="stat-card"><div class="label">Completed</div><div class="value">' + completed + '</div><div class="hint">' + passed + " passed</div></div>" +
    '<div class="stat-card"><div class="label">Pass Rate</div><div class="value">' + passRate + '%</div><div class="hint">of completed tests</div></div>' +
    "</div>" +
    '<div class="section-block"><div class="section-title">Requests by Status</div>' + bars + "</div>" +
    '<div class="section-block"><div class="section-title">Recent Requests</div><div class="table-wrap"><table class="data">' +
    "<thead><tr><th>#</th><th>Status</th><th>Conclusion</th><th>Supplier</th><th>Created</th></tr></thead><tbody>" +
    (recent || '<tr><td colspan="5" class="empty-state">No requests yet.</td></tr>') + "</tbody></table></div></div>" +
    '<div class="section-block"><div class="section-title">Validity Expiring Soon (45 days)</div>' +
    (expiring.length ? expiring.map(function (r) {
      return '<div class="doc-row"><div><div class="doc-name"><a href="#" data-action="open-detail" data-id="' + r.id + '">#' + r.id + "</a> &mdash; " + esc(r.supplier) + '</div><div class="doc-meta">Valid until ' + esc(r.validUntil) + "</div></div>" + chip(r.status) + "</div>";
    }).join("") : '<div class="doc-meta">No certificates expiring soon.</div>') + "</div>";
}

function asciiOnly(s) { return String(s == null ? "" : s).replace(/[\u2013\u2014]/g, "-").replace(/\u2265/g, ">=").replace(/\u2264/g, "<=").replace(/\u00b1/g, "+/-").replace(/[^\x20-\x7E]/g, "?"); }
function pdfEsc(s) { return asciiOnly(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"); }
function truncStr(s, n) { s = asciiOnly(s); return s.length > n ? s.slice(0, n - 1) + "..." : s; }
/* v1.49.0: division-aware PDF logo - G-Star requests get the G-Star logo (updatable in Access Panel) */
function getGstarLogo() {
  try { const c = localStorage.getItem("tre_gstarlogo_v1"); if (c) return c; } catch (e) {}
  return typeof GSTAR_LOGO_JPEG !== "undefined" ? GSTAR_LOGO_JPEG : "";
}
/* v1.49.0: Access Panel logo upload - auto-fit to a 480x240 white canvas, save as JPEG data URL */
function handleGstarLogoFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (file.size > 4 * 1024 * 1024) { toast("Image too large (max ~4 MB)", "error"); return; }
  const rd = new FileReader();
  rd.onload = function () {
    const img = new Image();
    img.onload = function () {
      try {
        const cw = 480, ch = 240;
        const cv = document.createElement("canvas");
        cv.width = cw; cv.height = ch;
        const cx = cv.getContext("2d");
        if (!cx) { toast("Canvas not supported in this browser.", "error"); return; }
        cx.fillStyle = "#ffffff"; cx.fillRect(0, 0, cw, ch);
        const sc = Math.min(cw / img.width, ch / img.height);
        const dw = img.width * sc, dh = img.height * sc;
        cx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
        localStorage.setItem("tre_gstarlogo_v1", cv.toDataURL("image/jpeg", 0.92));
        toast("G-Star logo updated - new TRF and Report PDFs will use it.", "success");
        render();
      } catch (e5) { toast("Logo save failed: " + e5.message, "error"); }
    };
    img.onerror = function () { toast("Could not read this image file.", "error"); };
    img.src = rd.result;
  };
  rd.readAsDataURL(file);
}
function reportLogoFor(div) {
  if (String(div || "").indexOf("G-Star") !== -1) return getGstarLogo();
  return typeof APP_LOGO_JPEG !== "undefined" ? APP_LOGO_JPEG : "";
}
/* v1.50.0: Division-ভিত্তিক Test Groups/Params — G-Star রিকোয়েস্টে G-Star protocol থেকে আসবে */
function isGstarDiv(div) { return String(div || "").indexOf("G-Star") !== -1; }
function testGroupsFor(div) { return isGstarDiv(div) && typeof GSTAR_TEST_GROUPS !== "undefined" ? GSTAR_TEST_GROUPS : (typeof TEST_GROUPS !== "undefined" ? TEST_GROUPS : []); }
function testParamsMapFor(div) { return isGstarDiv(div) && typeof GSTAR_TEST_PARAMS !== "undefined" ? GSTAR_TEST_PARAMS : (typeof TEST_PARAMS !== "undefined" ? TEST_PARAMS : {}); }
function buildReportPdf(req) {
  const pr = req.paramResults || {};
  const selTests = (req.testSelSaved ? (req.testSel || []) : []);
  const comp = (typeof TEST_PKG_COMPONENTS !== "undefined" && (req.testSetupComp || TEST_PKG_COMPONENTS[0])) || "Component 1";
  const repNo = req.id + ".1";
  const today = new Date().toISOString().slice(0, 10);
  /* v1.52.0: Report-eo TRF theke transfer howa Test Package-i asbe */
  const rpkgs = req.testPackages || [];
  const apkg = rpkgs[Math.min(Math.max(req.testSetupPkg || 0, 0), Math.max(rpkgs.length - 1, 0))] || null;
  const pkgLine = apkg
    ? asciiOnly(apkg.plan) + " - " + asciiOnly(apkg.spec) + " - " + asciiOnly(apkg.type) + " - " + asciiOnly(apkg.category) + " - " + asciiOnly(apkg.weight) + " oz/yd2: " + asciiOnly(apkg.finish || "Others")
    : asciiOnly(req.testPlan || "") + " (February 2026) [1.11.0] - Garment/Production, FOP/FOS - " + asciiOnly(req.category || "") + " - Finished Product - 11.5 - 12.9 oz/yd2: Others";
  function groupParams(name) { const tp = testParamsMapFor(req.division); return tp[name] || [{ p: name, ref: "", cond: "", limit: "-", rl: "" }]; }
  /* শুধুমাত্র যে গ্রুপে রেজল্ট বস\u09be\u09a8\u09cb \u09b9\u09df\u09c7\u099b\u09c7 \u09b8\u09c7\u0987 \u0997\u09c1\u09b2\u09cb \u09b0\u09bf\u09aa\u09cb\u09b0\u09cd\u099f\u09c7 \u0986\u09b8\u09ac\u09c7 */
  function groupHasResult(name) {
    return groupParams(name).some(function (pa, i) {
      const sv = pr[name + "::" + i] || {};
      return (sv.result || "").trim() !== "" || (sv.labNote || sv.notes || "").trim() !== "" || ((sv.conclusion || "") !== "" && sv.conclusion !== "None");
    });
  }
  function paramHasResult(name, i) {
    const sv = pr[name + "::" + i] || {};
    return (sv.result || "").trim() !== "" || (sv.labNote || sv.notes || "").trim() !== "" || ((sv.conclusion || "") !== "" && sv.conclusion !== "None");
  }
  function groupConc(name) {
    let anyF = false, anyP = false;
    groupParams(name).forEach(function (pa, i) {
      const c = (pr[name + "::" + i] || {}).conclusion;
      if (c === "Fail") anyF = true;
      if (c === "Pass") anyP = true;
    });
    return anyF ? "FAIL" : anyP ? "PASS" : "NONE";
  }
  const overall = selTests.length ? (selTests.some(function (n) { return groupConc(n) === "FAIL"; }) ? "FAIL" : "PASS") : "NONE";
  const pages = [];
  let cur = [], y = 758;
  let kvSec = "";
  function newPageF() { pages.push(cur.join("\n")); cur = []; y = 758; }
  /* v1.42.0: Report-এ ছবি — JPEG XObject (DCTDecode) এমবেড সাপোর্ট */
  const pdfImgs = [];
  function jpegBytesFromDataUrl(dataUrl) {
    const s = String(dataUrl || "");
    if (s.indexOf("data:image/jpeg;base64,") !== 0) return null;
    try {
      const raw = atob(s.slice(23));
      const bytes = new Uint8Array(raw.length);
      for (let bi = 0; bi < raw.length; bi++) bytes[bi] = raw.charCodeAt(bi);
      return bytes;
    } catch (e) { return null; }
  }
  function addReportImg(dataUrl, pw, ph) {
    if (pdfImgs.length >= 24) return null; /* v1.54.0: logo + full 12 photos */
    const bytes = jpegBytesFromDataUrl(dataUrl);
    if (!bytes || !bytes.length) return null;
    const im = { name: "Im" + (pdfImgs.length + 1), bytes: bytes, pw: pw || 480, ph: ph || 240 };
    pdfImgs.push(im);
    return im;
  }
  function drawReportImg(im, x, by, w, h) {
    if (im) cur.push("q " + w + " 0 0 " + h + " " + x + " " + by + " cm /" + im.name + " Do Q");
  }
  function cell(x, size, bold, str, by, col) { cur.push((col ? col + " rg " : "") + "BT /" + (bold ? "F2" : "F1") + " " + size + " Tf 1 0 0 1 " + x + " " + by + " Tm (" + pdfEsc(str) + ") Tj ET" + (col ? " 0 0 0 rg" : "")); }
  function wrapText(s, maxChars) {
    /* v1.49.0: break overlong unbroken words so nothing overflows the box (premium layout) */
    const words = [];
    asciiOnly(s).split(/\s+/).forEach(function (w) { while (w.length > maxChars) { words.push(w.slice(0, maxChars)); w = w.slice(maxChars); } if (w) words.push(w); });
    const out = []; let line = "";
    words.forEach(function (w) {
      if ((line + " " + w).trim().length > maxChars) { if (line) out.push(line.trim()); line = w; }
      else line = (line ? line + " " : "") + w;
    });
    if (line.trim()) out.push(line.trim());
    return out.length ? out : [""];
  }
  function section(title) {
    flushCustomKv();
    if (y < 95) newPageF();
    cur.push("0.87 0.87 0.87 rg 40 " + (y - 4) + " 532 16 re f 0 0 0 rg 0.55 0.55 0.55 RG 0.6 w 40 " + (y - 4) + " 532 0.6 re S 40 " + (y + 12) + " 532 0.6 re S 0 0 0 RG");
    cell(46, 9, true, title, y + 1);
    y -= 26;
  }
  function kvRow(pairs) {
    pairs = pairs.filter(function (p) { return !fieldHidden(kvSec, p.label); });
    if (!pairs.length) return;
    kvRowBase(pairs);
  }
  function flushCustomKv() {
    const cd = (req && req.customData) || {};
    const cs = fieldCfg.custom[kvSec] || [];
    cs.forEach(function (cf) { kvRowBase([{ x: 46, w: 160, label: cf.label, value: cd["cf_" + cf.id] || "" }]); });
    if (kvSec === "rep_sample") {
      // custom boxes added to New Request form sections are also printed in the report
      Object.keys(fieldCfg.custom).forEach(function (k) {
        if (k.charAt(0) !== "w") return;
        (fieldCfg.custom[k] || []).forEach(function (cf) {
          if ((fieldCfg.custom.rep_sample || []).some(function (x) { return x.id === cf.id; })) return;
          kvRowBase([{ x: 46, w: 160, label: cf.label, value: cd["cf_" + cf.id] || "" }]);
        });
      });
      // boxes added inside the wizard (Add Box) also print in SAMPLE INFORMATION
      ((req && req.customFields) || []).forEach(function (bx) {
        kvRowBase([{ x: 46, w: 160, label: bx.label, value: cd["cf_" + bx.id] || "" }]);
      });
    }
  }
  function kvRowBase(pairs) {
    if (y < 95) newPageF();
    let maxL = 1;
    const cols = pairs.map(function (p) { return { x: p.x, w: p.w, label: p.label, lines: wrapText(p.value || " ", Math.max(4, Math.floor(p.w / 4.2))) }; });
    cols.forEach(function (c) { maxL = Math.max(maxL, c.lines.length); });
    /* v1.49.0: premium padding + value block vertically centered in the box (middle position) */
    const lh = 13, ah = Math.max(maxL * 10 + 6, 22), bh = lh + ah;
    cur.push("0.87 0.87 0.87 rg 40 " + (y + 4 - lh) + " 532 " + lh + " re f 0 0 0 rg");
    cur.push("0.55 0.55 0.55 RG 0.6 w 40 " + (y + 4 - bh) + " 532 " + bh + " re S 40 " + (y + 4 - lh) + " 532 0.6 re S 0 0 0 RG");
    [210, 380].forEach(function (sx) { cur.push("0.55 0.55 0.55 RG " + sx + " " + (y + 4 - bh) + " 0.6 " + bh + " re S 0 0 0 RG"); });
    cols.forEach(function (c) {
      cell(c.x, 6.5, true, c.label, y - 7);
      let by = y + 4 - lh - (ah - c.lines.length * 10) / 2 - 3.5;
      c.lines.forEach(function (ln) { cell(c.x, 8, false, ln, by); by -= 10; });
    });
    y -= bh + 4;
  }
  function tableRow(cols, header) {
    if (y < 95) newPageF();
    const wrapped = cols.map(function (c) { return wrapText(c.text || "", Math.max(3, Math.floor(c.w / 4.0))); });
    let maxL = 1;
    wrapped.forEach(function (l) { maxL = Math.max(maxL, l.length); });
    const rh = maxL * 9 + 8;
    if (header) cur.push("0.88 0.88 0.88 rg " + cols[0].x + " " + (y + 4 - rh) + " " + (cols[cols.length - 1].x + cols[cols.length - 1].w - cols[0].x) + " " + rh + " re f 0 0 0 rg");
    cols.forEach(function (c) {
      cur.push("0.55 0.55 0.55 RG 0.6 w " + c.x + " " + (y + 4 - rh) + " " + c.w + " " + rh + " re S 0 0 0 RG");
    });
    wrapped.forEach(function (lines, ci) {
      const c = cols[ci];
      /* v1.49.0: text vertically centered in the row box (middle position) */
      let by = y - 4 - (rh - lines.length * 9) / 2 - 4.5;
      lines.forEach(function (ln) { cell(c.x, 7.5, header || c.bold, ln, by); by -= 9; });
    });
    y -= rh;
  }
  function labelValue(label, value, vsize) {
    if (y < 95) newPageF();
    cell(46, 8, true, label, y - 6);
    cell(190, vsize || 8, false, value || "", y - 6);
    y -= 13;
  }
  cell(40, 14, true, "TECHNICAL REPORT #" + repNo, y - 8);
  /* v1.42.0: পেজ 1-এর উপরে ডানদিকে লোগো ছবি (reference report-এর মতো) */
  const isGstarRep = String(req.division || "").indexOf("G-Star") !== -1;
  const logoIm = addReportImg(reportLogoFor(req.division), 480, 240);
  if (logoIm) drawReportImg(logoIm, 462, 732, 100, 50);
  else cell(430, 10, true, isGstarRep ? "G-STAR RAW" : "LEVI STRAUSS & CO.", y - 8, isGstarRep ? "0 0 0" : "0.79 0.06 0.18");
  const badgeCol = overall === "PASS" ? "0.13 0.62 0.29" : overall === "FAIL" ? "0.78 0.16 0.16" : "0.55 0.55 0.55";
  cur.push(badgeCol + " rg 430 " + (y - 46) + " 130 20 re f 1 1 1 rg");
  cell(466, 10, true, overall, y - 40);
  cur.push("0 0 0 rg");
  let hy = y - 28;
  ["Division: " + (req.division || state.division || "Levi's"), "Program: " + (req.program || state.program || "Global Standards"), "Requested By: " + (req.requestedBy || req.labContact || req.assignee || ""), "Reported Date: " + today, "Valid Until: " + (req.validUntil || "")].forEach(function (l) { cell(40, 8, false, l, hy); hy -= 12; });
  y = hy - 6;
  cur.push("0.55 0.55 0.55 RG 0.8 w 40 " + y + " 532 0.8 re S 0 0 0 RG");
  y -= 12;
  section("APPLICANT CONTACT");
  kvSec = "rep_contact";
  kvRow([{ x: 46, w: 160, label: "FULL NAME", value: req.assignee }, { x: 216, w: 160, label: "COMPANY", value: req.supplier }, { x: 386, w: 176, label: "EMAIL", value: req.labContact }]);
  kvRow([{ x: 46, w: 160, label: "PHONE NUMBER", value: "" }, { x: 216, w: 160, label: "ADDRESS LINE 1", value: "" }, { x: 386, w: 176, label: "ADDRESS LINE 2", value: "" }]);
  kvRow([{ x: 46, w: 160, label: "CITY", value: "" }, { x: 216, w: 160, label: "STATE/PROVINCE/TERRITORY", value: "" }, { x: 386, w: 176, label: "POSTAL CODE", value: "" }]);
  kvRow([{ x: 46, w: 160, label: "COUNTRY", value: "Bangladesh" }, { x: 216, w: 160, label: "LATITUDE", value: "" }, { x: 386, w: 176, label: "LONGITUDE", value: "" }]);
  kvRow([{ x: 46, w: 160, label: "REGION", value: "Southern Asia" }]);
  section("SAMPLE INFORMATION");
  kvSec = "rep_sample";
  kvRow([{ x: 46, w: 160, label: "SUPPLIER", value: req.supplier }, { x: 216, w: 160, label: "ASSIGNEE", value: req.assignee }, { x: 386, w: 176, label: "MILL STYLE / SAMPLE STYLE", value: (req.millStyle || "") + (req.sampleStyle ? " / " + req.sampleStyle : "") }]);
  kvRow([{ x: 46, w: 160, label: "REPORT CATEGORY", value: req.reportCategory }, { x: 216, w: 160, label: "SUB-BRAND", value: req.subBrand || "" }, { x: 386, w: 176, label: "FULL TEST", value: req.fullTest ? "Yes" : "No" }]);
  kvRow([{ x: 46, w: 160, label: "FA CODE", value: req.faCode }, { x: 216, w: 160, label: "MARKET", value: req.market }, { x: 386, w: 176, label: "MARKET REMARKS", value: req.marketRemarks }]);
  kvRow([{ x: 46, w: 160, label: "TEST TYPE", value: req.testType }, { x: 216, w: 160, label: "TEST NATURE", value: req.testNature }, { x: 386, w: 176, label: "CONSUMER GROUP", value: req.consumerGroup }]);
  kvRow([{ x: 46, w: 160, label: "FABRIC TYPE", value: req.fabricType }, { x: 216, w: 160, label: "FABRIC PURCH. WT. (DECLARED)", value: req.fabricPurchWt }, { x: 386, w: 176, label: "FABRIC 3HL WT. (DECLARED)", value: req.fabric3hlWt }]);
  kvRow([{ x: 46, w: 160, label: "FIBER CONTENT", value: req.fiberContent }, { x: 216, w: 160, label: "ELONGATION (DECLARED)", value: req.elongation }, { x: 386, w: 176, label: "MODULUS (DECLARED)", value: req.modulus }]);
  kvRow([{ x: 46, w: 160, label: "GARMENT VENDOR", value: req.garmentVendor }, { x: 216, w: 160, label: "FINISH NAME/LOOK NAME", value: req.finishName }, { x: 386, w: 176, label: "FABRIC WIDTH (DECLARED)", value: req.fabricWidth }]);
  kvRow([{ x: 46, w: 160, label: "PRODUCT CODE", value: req.productCode || "" }, { x: 216, w: 160, label: "FFC (5 DIGIT)/LOOK CODE", value: req.ffcLookCode || "" }, { x: 386, w: 176, label: "COLOR NAME", value: req.colorName || "" }]);
  kvRow([{ x: 46, w: 160, label: "GARMENT FINISH CATEGORY", value: req.garmentFinishCategory || "" }, { x: 216, w: 160, label: "GARMENT FINISH DETAIL", value: req.garmentFinishDetail || "" }, { x: 386, w: 176, label: "SEASON", value: req.season || "" }]);
  kvRow([{ x: 46, w: 160, label: "PO NUMBER", value: req.poNumber || "" }, { x: 216, w: 160, label: "PO QUANTITY", value: req.poQty || "" }, { x: 386, w: 176, label: "END USE", value: req.endUse || "" }]);
  kvRow([{ x: 46, w: 160, label: "# OF SAMPLES", value: req.sampleCount || req.sampleQty || "" }, { x: 216, w: 160, label: "SIZE", value: req.sampleSize || "" }, { x: 386, w: 176, label: "MANUFACTURE DATE", value: req.manufactureDate || "" }]);
  kvRow([{ x: 46, w: 160, label: "FABRIC FINISH", value: req.fabricFinish || "" }, { x: 216, w: 160, label: "DYEING METHOD", value: req.dyeingMethod || "" }, { x: 386, w: 176, label: "DYE TYPE", value: req.dyeType || "" }]);
  kvRow([{ x: 46, w: 160, label: "WEAVE TYPE", value: req.weaveType || "" }, { x: 216, w: 160, label: "ENDS/WALES", value: req.endsWales || "" }, { x: 386, w: 176, label: "PICKS/COURSES", value: req.picksCourses || "" }]);
  kvRow([{ x: 46, w: 160, label: "YARN COUNT (SIZE) WARP", value: req.yarnCountWarp || "" }, { x: 216, w: 160, label: "YARN COUNT (SIZE) WEFT", value: req.yarnCountWeft || "" }, { x: 386, w: 176, label: "YARN TYPE", value: req.yarnType || "" }]);
  if (String(req.division || "").indexOf("G-Star") === -1) {
  /* v1.48.0: G-Star reports skip the Supplier & Sundry Details rows */
  kvRow([{ x: 46, w: 160, label: "NOMINATED SUPPLIER", value: req.nominatedSupplier || "" }, { x: 216, w: 160, label: "SUPPLIER TYPE", value: req.supplierType || "" }, { x: 386, w: 176, label: "SUPPLIER TYPE REMARKS", value: req.supplierTypeRemarks || "" }]);
  kvRow([{ x: 46, w: 160, label: "RECYCLED MATERIALS", value: req.recycledMaterials || "" }, { x: 216, w: 160, label: "RECYCLED MATERIALS REMARKS", value: req.recycledMaterialsRemarks || "" }, { x: 386, w: 176, label: "PRODUCT CATEGORY/TYPE", value: req.productCategoryType || "" }]);
  kvRow([{ x: 46, w: 160, label: "VENDOR SOURCED SUNDRY/FABRIC", value: req.vendorSourcedSundry || "" }, { x: 216, w: 160, label: "VENDORS SOURCED SUNDRY/FABRIC", value: req.vendorsSourcedSundry || "" }, { x: 386, w: 176, label: "CPSC********TYPE", value: req.cpscType || "" }]);
  kvRow([{ x: 46, w: 160, label: "DESCRIPTION", value: req.description || "" }, { x: 216, w: 160, label: "REMARKS", value: req.remarks || "" }, { x: 386, w: 176, label: "SUNDRY REFERENCE CODE", value: req.sundryRefCode || "" }]);
  kvRow([{ x: 46, w: 160, label: "SUNDRY ITEM LOCATION", value: req.sundryItemLocation || "" }, { x: 216, w: 160, label: "AWB#", value: req.awbNumber || "" }, { x: 386, w: 176, label: "COURIER", value: req.courier || "" }]);
  kvRow([{ x: 46, w: 160, label: "AWB DATE RECEIVED", value: req.awbDateReceived || "" }, { x: 216, w: 160, label: "LAUNDER CONDITION EXCEPTION", value: req.launderConditionException || "" }]);
  }
  section("LABORATORY");
  kvSec = "rep_lab";
  kvRow([{ x: 46, w: 160, label: "TESTING LAB", value: req.lab }, { x: 216, w: 160, label: "TESTING LAB SITE", value: req.labSite }, { x: 386, w: 176, label: "REPORT NEEDED BY", value: req.reportNeededBy }]);
  kvRow([{ x: 46, w: 160, label: "LAB SERVICE LEVEL", value: req.serviceLevel }, { x: 216, w: 160, label: "LAB CONTACT/EMAIL (EXTERNAL)", value: req.labContact }, { x: 386, w: 176, label: "LAB CONTACT/EMAIL (INTERNAL)", value: "" }]);
  kvRow([{ x: 46, w: 160, label: "DATE OF TESTING", value: (req.resultsSavedAt || "").split(",")[0] }, { x: 216, w: 160, label: "RECEIVED BY DATE", value: req.receivedByLabAt || "" }, { x: 386, w: 176, label: "RELATED LAB REPORT", value: "-" }]);
  kvRow([{ x: 46, w: 160, label: "INTERNAL LAB REPORT NO", value: "BGDT" + String(req.id) }]);
  /* v1.42.0: SAMPLE PHOTOS — আপলোড করা ছবিগুলো রিপোর্টে এমবেড হবে (reference-এর page 2-এর মতো) */
  section("SAMPLE PHOTOS");
  const repPhotos = (req.photos || []).filter(function (p) { return p && p.dataUrl; });
  if (!repPhotos.length) {
    tableRow([{ x: 46, w: 526, text: "No sample photos uploaded." }]);
  } else {
    let pcol = 0;
    repPhotos.forEach(function (p, pidx) {
      if (y < 240) { newPageF(); pcol = 0; }
      const pim = addReportImg(p.dataUrl, p.w || 480, p.h || 360);
      if (!pim) return;
      const px = pcol === 0 ? 46 : 306;
      /* v1.54.0: full photo — aspect-fit inside the 240x150 box */
      const pbw = 240, pbh = 150, prw = p.w || 480, prh = p.h || 360;
      const prat = Math.min(pbw / prw, pbh / prh);
      const pdw = Math.max(40, prw * prat), pdh = Math.max(24, prh * prat);
      drawReportImg(pim, px + (pbw - pdw) / 2, y - 150 + (pbh - pdh) / 2, pdw, pdh);
      cell(px, 7, true, "Photo " + (pidx + 1) + " - " + truncStr(asciiOnly(p.name || "Sample"), 40), y - 163);
      if (pcol === 1) { y -= 190; pcol = 0; } else { pcol = 1; }
    });
    if (pcol === 1) y -= 190;
  }
  section("TEST GUIDELINES");
  kvSec = "";
  labelValue("TEST PACKAGES REQUESTED", selTests.length ? "" : "No Test Packages Requested");
  if (selTests.length) { const pl = wrapText(pkgLine, 120); pl.forEach(function (ln) { cell(52, 8, false, ln, y - 6); y -= 11; }); y -= 4; }
  /* v1.43.0: GAL Training slide 22 — Test Guidelines include Certificate Type, Certificate ID etc. */
  (req.certificates || []).forEach(function (c) {
    if (!c || (!c.type && !c.id)) return;
    labelValue("CERTIFICATE", truncStr(asciiOnly((c.type || "Certificate") + (c.id ? " - ID: " + c.id : "") + (c.exp && c.exp !== "-" ? " - Expiration: " + c.exp : "")), 90));
  });
  section("COMPONENT LIST");
  tableRow([{ x: 46, w: 120, text: "COMPONENT # / NAME" }, { x: 170, w: 80, text: "COLOR" }, { x: 254, w: 318, text: "TEST PACKAGES SELECTED" }], true);
  tableRow([{ x: 46, w: 120, text: "1 / " + comp }, { x: 170, w: 80, text: "" }, { x: 254, w: 318, text: pkgLine }]);
  section("COMPONENT RESULTS SUMMARY");
  tableRow([{ x: 46, w: 160, text: "COMPONENT # / NAME" }, { x: 210, w: 250, text: "FAILING TEST GROUPS/PARAMETERS" }, { x: 464, w: 108, text: "COMPONENT CONCLUSION" }], true);
  const failing = selTests.filter(function (n) { return groupConc(n) === "FAIL"; }).join(", ");
  tableRow([{ x: 46, w: 160, text: "1 / " + comp }, { x: 210, w: 250, text: failing }, { x: 464, w: 108, text: overall }]);
  section("TEST GROUP RESULTS SUMMARY");
  tableRow([{ x: 46, w: 250, text: "TEST GROUP" }, { x: 300, w: 210, text: "FAILING COMPONENTS/PARAMETERS" }, { x: 514, w: 58, text: "CONCLUSION" }], true);
  selTests.filter(function (n) { return groupHasResult(n); }).forEach(function (name) {
    tableRow([{ x: 46, w: 250, text: name }, { x: 300, w: 210, text: groupConc(name) === "FAIL" ? "1 / " + comp : "" }, { x: 514, w: 58, text: groupConc(name) }]);
  });
  if (!selTests.some(function (n) { return groupHasResult(n); })) {
    tableRow([{ x: 46, w: 526, text: "No results entered yet." }]);
  }
  selTests.filter(function (n) { return groupHasResult(n); }).forEach(function (name) {
    if (y < 160) newPageF();
    y -= 6;
    cell(46, 10, true, "TEST GROUP " + name, y - 6); y -= 16;
    labelValue("METHOD", (testGroupsFor(req.division).filter(function (g) { return g.name === name; })[0] || {}).method || "");
    labelValue("COMPONENT # / NAME / DESCRIPTION", "1 / " + comp + " /");
    labelValue("TEST GROUP CONCLUSION", groupConc(name));
    tableRow([{ x: 46, w: 110, text: "PARAMETER" }, { x: 160, w: 42, text: "PARAM ID" }, { x: 206, w: 96, text: "LIMIT" }, { x: 306, w: 52, text: "RESULT" }, { x: 362, w: 28, text: "RL" }, { x: 394, w: 110, text: "LAB NOTES" }, { x: 508, w: 64, text: "CONCLUSION" }], true);
    groupParams(name).forEach(function (pa, i) {
      /* শুধু যে প্যারামিটারে রেজল্ট বস\u09be\u09a8\u09cb \u09b9\u09df\u09c7\u099b\u09c7 \u09b8\u09c7\u0987 \u09b0\u09bf\u09aa\u09cb\u09b0\u09cd\u099f\u09c7 \u0986\u09b8\u09ac\u09c7 */
      if (!paramHasResult(name, i)) return;
      const sv = pr[name + "::" + i] || {};
      tableRow([
        { x: 46, w: 110, text: pa.p },
        { x: 160, w: 42, text: pa.ref },
        { x: 206, w: 96, text: pa.limit },
        { x: 306, w: 52, text: sv.result || "" },
        { x: 362, w: 28, text: sv.rl || pa.rl },
        { x: 394, w: 110, text: sv.labNote || sv.notes || "" },
        { x: 508, w: 64, text: (sv.conclusion || concludeFromLimit(pa.limit, sv.result) || "NONE").toUpperCase() }
      ]);
    });
    y -= 8;
  });
  if (y < 200) newPageF();
  section("PREPARED BY");
  tableRow([{ x: 46, w: 200, text: "REPORT PREPARED BY" }, { x: 250, w: 180, text: "PREPARER SIGNATURE" }, { x: 434, w: 138, text: "DATE" }], true);
  tableRow([{ x: 46, w: 200, text: req.assignee || "" }, { x: 250, w: 180, text: "" }, { x: 434, w: 138, text: today }]);
  tableRow([{ x: 46, w: 200, text: "ORIGINAL TEST REQUEST" }, { x: 250, w: 180, text: "ORIGINAL TEST REQUEST CONCLUSION" }, { x: 434, w: 138, text: "ORIGINAL TEST REQUEST DATE" }], true);
  tableRow([{ x: 46, w: 200, text: String(req.id) }, { x: 250, w: 180, text: overall }, { x: 434, w: 138, text: today }]);
  y -= 8;
  wrapText("The conclusion and results on this test report apply only to the items tested and the requirements specified on the date of testing.", 125).forEach(function (ln) { cell(46, 7.5, false, ln, y - 6); y -= 10; });
  pages.push(cur.join("\n"));
  const np = pages.length;
  const kids = pages.map(function (_, i) { return (5 + 2 * i) + " 0 R"; }).join(" ");
  const objs = [];
  objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objs[2] = "<< /Type /Pages /Kids [" + kids + "] /Count " + np + " >>";
  objs[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objs[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
  const xobjs = pdfImgs.map(function (im, ii) { return "/" + im.name + " " + (5 + 2 * np + ii) + " 0 R"; }).join(" ");
  pages.forEach(function (content, i) {
    const footer = "BT /F2 8 Tf 1 0 0 1 40 26 Tm (" + pdfEsc("TECHNICAL REPORT #" + repNo) + ") Tj ET\nBT /F1 8 Tf 1 0 0 1 490 26 Tm (" + pdfEsc("Page " + (i + 1) + " of " + np) + ") Tj ET";
    const full = content + "\n" + footer;
    objs[5 + 2 * i] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> " + (xobjs ? "/XObject << " + xobjs + " >> " : "") + ">> /Contents " + (6 + 2 * i) + " 0 R >>";
    objs[6 + 2 * i] = "<< /Length " + full.length + " >>\nstream\n" + full + "\nendstream";
  });
  pdfImgs.forEach(function (im, ii) { objs[5 + 2 * np + ii] = { img: im }; });
  /* v1.42.0: বাইনারি JPEG (Uint8Array) স্ট্রিং-এর সাথে মিশিয়ে Blob — ছবির বাইট নষ্ট হবে না */
  const parts = [];
  let bufLen = 0;
  function pStr(s) { parts.push(s); bufLen += s.length; }
  pStr("%PDF-1.4\n");
  const offs = [];
  const total = 4 + 2 * np + pdfImgs.length;
  for (let i = 1; i <= total; i++) {
    offs[i] = bufLen;
    const o = objs[i];
    if (o && o.img) {
      pStr(i + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + o.img.pw + " /Height " + o.img.ph + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + o.img.bytes.length + " >>\nstream\n");
      parts.push(o.img.bytes);
      bufLen += o.img.bytes.length;
      pStr("\nendstream\nendobj\n");
    } else {
      pStr(i + " 0 obj\n" + o + "\nendobj\n");
    }
  }
  const xref = bufLen;
  pStr("xref\n0 " + (total + 1) + "\n0000000000 65535 f \n");
  for (let i = 1; i <= total; i++) pStr(String(offs[i]).padStart(10, "0") + " 00000 n \n");
  pStr("trailer\n<< /Size " + (total + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF");
  return new Blob(parts, { type: "application/pdf" });
}
function downloadBlob(blob, name) {
  if (window.URL && window.URL.createObjectURL) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { window.URL.revokeObjectURL(url); }, 2000);
    return true;
  }
  toast("PDF download is not supported in this browser.", "");
  return false;
}
/* v1.37.1: View PDF in the browser's built-in viewer (new tab) instead of forcing a download.
   Popup block হলে fallback হিসেবে download করবে। */
function viewBlobPdf(blob, name) {
  if (window.URL && window.URL.createObjectURL && window.open) {
    const url = window.URL.createObjectURL(blob);
    const w = window.open(url, "_blank");
    if (!w) {
      toast("Popup blocked — PDF download করা হলো।", "");
      downloadBlob(blob, name);
      setTimeout(function () { window.URL.revokeObjectURL(url); }, 60000);
      return true;
    }
    toast("PDF নতুন ট্যাবে খোলা হয়েছে — সেখান থেকে চাইলে download-ও করতে পারবেন।", "success");
    setTimeout(function () { window.URL.revokeObjectURL(url); }, 60000);
    return true;
  }
  return downloadBlob(blob, name);
}
function downloadReportPdf(req, fname) {
  const blob = buildReportPdf(req);
  if (downloadBlob(blob, fname || ("TestReport_" + req.id + ".pdf"))) toast("Report PDF downloaded.", "success");
}
function positionKebabMenu(br) {
  const menu = document.querySelector(".kebab-menu");
  if (!menu || !br) return;
  const mw = menu.offsetWidth || 240, mh = menu.offsetHeight || 320;
  let left = Math.min(br.left, window.innerWidth - mw - 8);
  if (left < 8) left = 8;
  let top = br.bottom + 4;
  if (top + mh > window.innerHeight - 8) top = Math.max(8, br.top - mh - 4);
  menu.style.left = left + "px";
  menu.style.top = top + "px";
}
function buildTrfPdf(req) {
  const today = new Date().toISOString().slice(0, 10);
  const selTests = (req.testSelSaved ? (req.testSel || []) : []);
  const pages = [];
  let cur = [], y = 758;
  /* v1.49.0: TRF header now embeds the division logo image (JPEG XObject, same as the report) */
  const pdfImgs = [];
  function jpegBytesFromDataUrl(dataUrl) {
    const s = String(dataUrl || "");
    if (s.indexOf("data:image/jpeg;base64,") !== 0) return null;
    try {
      const raw = atob(s.slice(23));
      const bytes = new Uint8Array(raw.length);
      for (let bi = 0; bi < raw.length; bi++) bytes[bi] = raw.charCodeAt(bi);
      return bytes;
    } catch (e) { return null; }
  }
  function addReportImg(dataUrl, pw, ph) {
    if (pdfImgs.length >= 24) return null; /* v1.54.0: logo + full 12 photos */
    const bytes = jpegBytesFromDataUrl(dataUrl);
    if (!bytes || !bytes.length) return null;
    const im = { name: "Im" + (pdfImgs.length + 1), bytes: bytes, pw: pw || 480, ph: ph || 240 };
    pdfImgs.push(im);
    return im;
  }
  function drawReportImg(im, x, by, w, h) {
    if (im) cur.push("q " + w + " 0 0 " + h + " " + x + " " + by + " cm /" + im.name + " Do Q");
  }
  function newPageF() { pages.push(cur.join("\n")); cur = []; y = 758; }
  function cell(x, size, bold, str, by, col) { cur.push((col ? col + " rg " : "") + "BT /" + (bold ? "F2" : "F1") + " " + size + " Tf 1 0 0 1 " + x + " " + by + " Tm (" + pdfEsc(str) + ") Tj ET" + (col ? " 0 0 0 rg" : "")); }
  function wrapText(s, maxChars) {
    /* v1.49.0: break overlong unbroken words so nothing overflows the box (premium layout) */
    const words = [];
    asciiOnly(s).split(/\s+/).forEach(function (w) { while (w.length > maxChars) { words.push(w.slice(0, maxChars)); w = w.slice(maxChars); } if (w) words.push(w); });
    const out = []; let line = "";
    words.forEach(function (w) {
      if ((line + " " + w).trim().length > maxChars) { if (line) out.push(line.trim()); line = w; }
      else line = (line ? line + " " : "") + w;
    });
    if (line.trim()) out.push(line.trim());
    return out.length ? out : [""];
  }
  function section(title) {
    if (y < 95) newPageF();
    cur.push("0.87 0.87 0.87 rg 40 " + (y - 4) + " 532 16 re f 0 0 0 rg 0.55 0.55 0.55 RG 0.6 w 40 " + (y - 4) + " 532 0.6 re S 40 " + (y + 12) + " 532 0.6 re S 0 0 0 RG");
    cell(46, 9, true, title, y + 1);
    y -= 26;
  }
  function kvRow(pairs) {
    if (y < 95) newPageF();
    let maxL = 1;
    const cols = pairs.map(function (p) { return { x: p.x, w: p.w, label: p.label, lines: wrapText(p.value || " ", Math.max(4, Math.floor(p.w / 4.2))) }; });
    cols.forEach(function (c) { maxL = Math.max(maxL, c.lines.length); });
    /* v1.49.0: premium padding + value block vertically centered in the box (middle position) */
    const lh = 13, ah = Math.max(maxL * 10 + 6, 22), bh = lh + ah;
    cur.push("0.87 0.87 0.87 rg 40 " + (y + 4 - lh) + " 532 " + lh + " re f 0 0 0 rg");
    cur.push("0.55 0.55 0.55 RG 0.6 w 40 " + (y + 4 - bh) + " 532 " + bh + " re S 40 " + (y + 4 - lh) + " 532 0.6 re S 0 0 0 RG");
    [210, 380].forEach(function (sx) { cur.push("0.55 0.55 0.55 RG " + sx + " " + (y + 4 - bh) + " 0.6 " + bh + " re S 0 0 0 RG"); });
    cols.forEach(function (c) {
      cell(c.x, 6.5, true, c.label, y - 7);
      let by = y + 4 - lh - (ah - c.lines.length * 10) / 2 - 3.5;
      c.lines.forEach(function (ln) { cell(c.x, 8, false, ln, by); by -= 10; });
    });
    y -= bh + 4;
  }
  function tableRow(cols, header) {
    const wrapped = cols.map(function (c) { return wrapText(c.text || "", Math.max(3, Math.floor(c.w / 4.0))); });
    let maxL = 1;
    wrapped.forEach(function (l) { maxL = Math.max(maxL, l.length); });
    const rh = maxL * 9 + 8;
    if (y + 4 - rh < 60) newPageF();
    if (header) cur.push("0.88 0.88 0.88 rg " + cols[0].x + " " + (y + 4 - rh) + " " + (cols[cols.length - 1].x + cols[cols.length - 1].w - cols[0].x) + " " + rh + " re f 0 0 0 rg");
    cols.forEach(function (c) { cur.push("0.55 0.55 0.55 RG 0.6 w " + c.x + " " + (y + 4 - rh) + " " + c.w + " " + rh + " re S 0 0 0 RG"); });
    wrapped.forEach(function (lines, ci) {
      const c = cols[ci];
      /* v1.49.0: text vertically centered in the row box (middle position) */
      let by = y - 4 - (rh - lines.length * 9) / 2 - 4.5;
      lines.forEach(function (ln) { cell(c.x, 7.5, header || c.bold, ln, by); by -= 9; });
    });
    y -= rh;
  }
  /* full-width label + wrapped value row (no column separators) */
  function fullRow(label, value) {
    const lines = wrapText(value || " ", 108);
    const lh = 13, ah = Math.max(lines.length * 10 + 6, 22), bh = lh + ah;
    if (y + 4 - bh < 60) newPageF();
    cur.push("0.87 0.87 0.87 rg 40 " + (y + 4 - lh) + " 532 " + lh + " re f 0 0 0 rg");
    cur.push("0.55 0.55 0.55 RG 0.6 w 40 " + (y + 4 - bh) + " 532 " + bh + " re S 40 " + (y + 4 - lh) + " 532 0.6 re S 0 0 0 RG");
    cell(46, 6.5, true, label, y - 7);
    let by = y + 4 - lh - (ah - lines.length * 10) / 2 - 3.5;
    lines.forEach(function (ln) { cell(46, 8, false, ln, by); by -= 10; });
    y -= bh + 4;
  }
  cell(40, 14, true, "TEST REQUEST FORM #" + req.id, y - 8);
  const isGstarTrf = String(req.division || "").indexOf("G-Star") !== -1;
  const trfLogo = addReportImg(reportLogoFor(req.division), 480, 240);
  if (trfLogo) drawReportImg(trfLogo, 462, 732, 100, 50);
  else cell(430, 10, true, isGstarTrf ? "G-STAR RAW" : "LEVI STRAUSS & CO.", y - 8, isGstarTrf ? "0 0 0" : "0.79 0.06 0.18");
  let hy = y - 28;
  ["Status: " + (req.status || ""), "Division: " + (req.division || state.division || "Levi's"), "Program: " + (req.program || ""), "Requested By: " + (req.assignee || ""), "Date Issued: " + today].forEach(function (l) { cell(40, 8, false, l, hy); hy -= 12; });
  y = hy - 6;
  cur.push("0.55 0.55 0.55 RG 0.8 w 40 " + y + " 532 0.8 re S 0 0 0 RG");
  y -= 12;
  section("APPLICANT CONTACT");
  kvRow([{ x: 46, w: 160, label: "FULL NAME", value: req.assignee }, { x: 216, w: 160, label: "COMPANY", value: req.supplier }, { x: 386, w: 176, label: "EMAIL", value: req.labContact }]);
  kvRow([{ x: 46, w: 160, label: "DIVISION", value: req.division }, { x: 216, w: 160, label: "PROGRAM", value: req.program }, { x: 386, w: 176, label: "DATE ISSUED", value: today }]);
  section("REQUEST");
  kvRow([{ x: 46, w: 160, label: "TEST TYPE", value: req.testType }, { x: 216, w: 160, label: "TEST NATURE", value: req.testNature }, { x: 386, w: 176, label: "REPORT CATEGORY", value: req.reportCategory }]);
  kvRow([{ x: 46, w: 160, label: "RELATED TRFS", value: req.relatedTrfs }, { x: 216, w: 160, label: "DATA SHEET IN TRF", value: req.includeDataSheet ? "Yes" : "No" }, { x: 386, w: 176, label: "STATUS", value: req.status }]);
  if ((req.specificTesting || "").trim()) fullRow("SPECIFIC REQUIRED TESTING", req.specificTesting);
  if ((req.notes || "").trim()) fullRow("COMMENTS / NOTES", req.notes);
  section("SAMPLE INFORMATION");
  if (String(req.division || "").indexOf("G-Star") !== -1) {
    /* v1.47.0: G-Star TRF shows only the G-Star SAMPLE INFORMATION fields */
    kvRow([{ x: 46, w: 160, label: "BUYER#", value: req.buyerNo }, { x: 216, w: 160, label: "SEASON", value: req.season }, { x: 386, w: 176, label: "DATE", value: req.sampleDate }]);
    kvRow([{ x: 46, w: 160, label: "SFC", value: req.sfc }, { x: 216, w: 160, label: "COLOR", value: req.colorName }, { x: 386, w: 176, label: "NATURE OF FABRIC", value: req.fabricNature }]);
    if ((req.styleName || "").trim()) fullRow("STYLE NAME", req.styleName);
    if ((req.mainFabric || "").trim()) fullRow("MAIN FABRIC NAME", req.mainFabric);
    if ((req.fiberContent || "").trim()) fullRow("COMPOSITION", req.fiberContent);
    kvRow([{ x: 46, w: 160, label: "TEST PACKAGE", value: req.testPackageG }, { x: 216, w: 160, label: "WASH INFORMATION", value: req.washInfo }, { x: 386, w: 176, label: "REVISION REMARK", value: req.revisionRemark }]);
  } else {
  kvRow([{ x: 46, w: 160, label: "DIVISION", value: req.division }, { x: 216, w: 160, label: "CATEGORY", value: req.category }, { x: 386, w: 176, label: "TEST PLAN", value: req.testPlan }]);
  kvRow([{ x: 46, w: 160, label: "SPECIFICATION", value: req.specification }, { x: 216, w: 160, label: "SUB BRAND", value: req.subBrand }, { x: 386, w: 176, label: "FA CODE", value: req.faCode }]);
  kvRow([{ x: 46, w: 160, label: "MARKET", value: req.market }, { x: 216, w: 160, label: "MARKET REMARKS", value: req.marketRemarks }, { x: 386, w: 176, label: "CONSUMER GROUP", value: req.consumerGroup }]);
  kvRow([{ x: 46, w: 160, label: "FABRIC TYPE", value: req.fabricType }, { x: 216, w: 160, label: "FABRIC PURCH WT", value: req.fabricPurchWt }, { x: 386, w: 176, label: "FABRIC 3HL WT", value: req.fabric3hlWt }]);
  kvRow([{ x: 46, w: 160, label: "FIBER CONTENT", value: req.fiberContent }, { x: 216, w: 160, label: "ELONGATION", value: req.elongation }, { x: 386, w: 176, label: "MODULUS", value: req.modulus }]);
  kvRow([{ x: 46, w: 160, label: "MILL/SAMPLE STYLE", value: (req.millStyle || "") + (req.sampleStyle ? " / " + req.sampleStyle : "") }, { x: 216, w: 160, label: "SAMPLE QTY", value: req.sampleQty }, { x: 386, w: 176, label: "FABRIC WIDTH", value: req.fabricWidth }]);
  kvRow([{ x: 46, w: 160, label: "PRODUCT CODE", value: req.productCode }, { x: 216, w: 160, label: "COLOR NAME", value: req.colorName }, { x: 386, w: 176, label: "SEASON", value: req.season }]);
  kvRow([{ x: 46, w: 160, label: "END USE", value: req.endUse }, { x: 216, w: 160, label: "GARMENT VENDOR", value: req.garmentVendor }, { x: 386, w: 176, label: "FINISH NAME", value: req.finishName }]);
  if ((req.sampleDescription || "").trim()) fullRow("SAMPLE DESCRIPTION", req.sampleDescription);
  }
  section("LABORATORY");
  kvRow([{ x: 46, w: 160, label: "LAB TYPE", value: req.labType }, { x: 216, w: 160, label: "TESTING LAB", value: req.lab }, { x: 386, w: 176, label: "LAB SITE", value: req.labSite }]);
  kvRow([{ x: 46, w: 160, label: "SERVICE LEVEL", value: req.serviceLevel }, { x: 216, w: 160, label: "REPORT NEEDED BY", value: req.reportNeededBy }, { x: 386, w: 176, label: "RECEIVED BY DATE", value: req.receivedByLabAt || "" }]);
  kvRow([{ x: 46, w: 160, label: "LAB CONTACT", value: req.labContact }, { x: 216, w: 160, label: "CREATED", value: req.createdAt || "" }, { x: 386, w: 176, label: "VALID UNTIL", value: req.validUntil || "" }]);
  section("TEST SELECTION");
  if (!selTests.length) { cell(46, 8, false, "No Test Packages Selected yet.", y - 6); y -= 16; }
  else {
    tableRow([{ x: 46, w: 260, text: "TEST GROUP" }, { x: 310, w: 130, text: "METHOD" }, { x: 444, w: 128, text: "SELECTED" }], true);
    selTests.forEach(function (name) {
      const g = testGroupsFor(req.division).filter(function (x) { return x.name === name; })[0] || {};
      tableRow([{ x: 46, w: 260, text: name }, { x: 310, w: 130, text: g.method || "" }, { x: 444, w: 128, text: "Yes" }]);
    });
  }
  /* Test Packages (cascading selections) */
  if ((req.testPackages || []).length) {
    section("TEST PACKAGES");
    tableRow([{ x: 46, w: 150, text: "TEST PLAN" }, { x: 200, w: 130, text: "SPECIFICATION" }, { x: 334, w: 110, text: "TYPE/CATEGORY" }, { x: 448, w: 124, text: "WEIGHT / FINISH" }], true);
    (req.testPackages || []).forEach(function (p) {
      tableRow([{ x: 46, w: 150, text: p.plan }, { x: 200, w: 130, text: p.spec }, { x: 334, w: 110, text: p.type + " / " + p.category }, { x: 448, w: 124, text: p.weight + (p.finish ? ", " + p.finish : "") }]);
      if ((p.docs || []).length) tableRow([{ x: 46, w: 526, text: "Docs: " + p.docs.join(", ") }]);
    });
  }
  /* Full information: custom boxes + attached documents */
  if ((req.customFields || []).length) {
    section("ADDITIONAL INFORMATION (CUSTOM BOXES)");
    (req.customFields || []).forEach(function (f) {
      fullRow(String(f.label || "Box").toUpperCase(), (req.customData || {})["cf_" + f.id] || "");
    });
  }
  section("DOCUMENTS");
  const trfDocs = [].concat(req.certificates || [], req.packages || [], req.documents || []).filter(Boolean);
  if (!trfDocs.length) { cell(46, 8, false, "No documents attached.", y - 6); y -= 16; }
  else trfDocs.forEach(function (d) {
    if (y < 95) newPageF();
    wrapText("- " + d, 100).forEach(function (ln) { cell(46, 8, false, ln, y - 6); y -= 12; });
  });
  if (y < 200) newPageF();
  section("REQUESTED BY");
  tableRow([{ x: 46, w: 200, text: "REQUESTED BY" }, { x: 250, w: 180, text: "SIGNATURE" }, { x: 434, w: 138, text: "DATE" }], true);
  tableRow([{ x: 46, w: 200, text: req.assignee || "" }, { x: 250, w: 180, text: "" }, { x: 434, w: 138, text: today }]);
  pages.push(cur.join("\n"));
  const np = pages.length;
  const kids = pages.map(function (_, i) { return (5 + 2 * i) + " 0 R"; }).join(" ");
  const objs = [];
  objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objs[2] = "<< /Type /Pages /Kids [" + kids + "] /Count " + np + " >>";
  objs[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objs[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
  /* v1.49.0: logo image XObjects referenced from every page's resources */
  const xobjs = pdfImgs.map(function (im, ii) { return "/" + im.name + " " + (5 + 2 * np + ii) + " 0 R"; }).join(" ");
  pages.forEach(function (content, i) {
    const footer = "BT /F2 8 Tf 1 0 0 1 40 26 Tm (" + pdfEsc("TEST REQUEST FORM #" + req.id) + ") Tj ET\nBT /F1 8 Tf 1 0 0 1 490 26 Tm (" + pdfEsc("Page " + (i + 1) + " of " + np) + ") Tj ET";
    const full = content + "\n" + footer;
    objs[5 + 2 * i] = "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> " + (xobjs ? "/XObject << " + xobjs + " >> " : "") + ">> /Contents " + (6 + 2 * i) + " 0 R >>";
    objs[6 + 2 * i] = "<< /Length " + full.length + " >>\nstream\n" + full + "\nendstream";
  });
  pdfImgs.forEach(function (im, ii) { objs[5 + 2 * np + ii] = { img: im }; });
  /* v1.49.0: binary-safe assembly (JPEG bytes stay intact, same as the report) */
  const parts = [];
  let bufLen = 0;
  function pStr(s) { parts.push(s); bufLen += s.length; }
  pStr("%PDF-1.4\n");
  const offs = [];
  const total = 4 + 2 * np + pdfImgs.length;
  for (let i = 1; i <= total; i++) {
    offs[i] = bufLen;
    const o = objs[i];
    if (o && o.img) {
      pStr(i + " 0 obj\n<< /Type /XObject /Subtype /Image /Width " + o.img.pw + " /Height " + o.img.ph + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + o.img.bytes.length + " >>\nstream\n");
      parts.push(o.img.bytes);
      bufLen += o.img.bytes.length;
      pStr("\nendstream\nendobj\n");
    } else {
      pStr(i + " 0 obj\n" + o + "\nendobj\n");
    }
  }
  const xref = bufLen;
  pStr("xref\n0 " + (total + 1) + "\n0000000000 65535 f \n");
  for (let i = 1; i <= total; i++) pStr(String(offs[i]).padStart(10, "0") + " 00000 n \n");
  pStr("trailer\n<< /Size " + (total + 1) + " /Root 1 0 R >>\nstartxref\n" + xref + "\n%%EOF");
  return new Blob(parts, { type: "application/pdf" });
}

function toast(msg, kind) {
  const root = document.getElementById("toastRoot");
  const el = document.createElement("div");
  el.className = "toast " + (kind || "");
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(function () { el.remove(); }, 3200);
}

/* ===== Select Test Packages modal (LS&Co reference) ===== */
function openPkgModal() {
  /* v1.53.0: Lab (detail) theke open korle request-er testPackages-e jabe */
  state.pkgTarget = state.view === "detail" ? "req" : "wizard";
  state.pkgModal = { plan: "", spec: "", type: "", category: "", weight: "", finish: "", docs: [] };
  renderPkgModal();
}
function renderPkgModal() {
  const m = state.pkgModal;
  if (!m) return;
  const root = document.getElementById("modalRoot");
  root.style.display = "flex";
  const opts = function (list, cur, ph) {
    return '<option value=""' + (cur ? "" : " selected") + ">" + (ph || "-- Select --") + "</option>" +
      list.map(function (o) { return '<option value="' + esc(o) + '"' + (o === cur ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("");
  };
  const types = m.spec ? tpTypesFor(m.spec) : [];
  root.innerHTML = '<div class="modal modal-wide">' +
    '<div class="pkg-head"><span class="chip chip-new">NEW</span><h3 style="margin:0">Select Test Packages</h3></div>' +
    '<div class="pkg-grid">' +
    '<div class="field"><label>Test Plan <span class="req">*</span></label>' +
    '<select data-action="pkg-field" data-f="plan">' + opts(TP_PLANS, m.plan) + "</select></div>" +
    '<div class="field"><label>Test Specification <span class="req">*</span></label>' +
    '<select data-action="pkg-field" data-f="spec">' + opts(TP_SPECS, m.spec) + "</select></div>" +
    '<div class="field"><label>Type <span class="req">*</span></label>' +
    '<select data-action="pkg-field" data-f="type"' + (types.length ? "" : " disabled") + ">" + opts(types, m.type, types.length ? "-- Select --" : "Select Specification first") + "</select></div>" +
    "</div>" +
    '<div class="pkg-grid two">' +
    '<div class="field"><label>Testing Category <span class="req">*</span></label>' +
    '<select data-action="pkg-field" data-f="category"' + (m.type ? "" : " disabled") + ">" + opts(TP_CATEGORIES, m.category) + "</select></div>" +
    '<div class="field"><label>Weight/Classification <span class="req">*</span></label>' +
    '<select data-action="pkg-field" data-f="weight"' + (m.category ? "" : " disabled") + ">" + opts(TP_WEIGHTS, m.weight) + "</select></div>" +
    "</div>" +
    '<div class="field" style="margin-top:6px"><label>Special Content/Finish <span style="font-weight:400;color:var(--gray)">(select one, if applicable)</span></label>' +
    '<div class="pkg-checks">' +
    TP_FINISHES.map(function (f) {
      return '<label class="pkg-check"><input type="checkbox" data-action="pkg-finish" data-v="' + esc(f) + '"' + (m.finish === f ? " checked" : "") + "> " + esc(f) + "</label>";
    }).join("") +
    "</div></div>" +
    ((m.docs || []).length ? '<div class="pkg-docs">' + m.docs.map(function (n, i) {
      return '<div class="doc-row"><div><div class="doc-name">' + esc(n) + '</div></div><button class="btn btn-outline btn-sm" data-action="pkg-rm-doc" data-i="' + i + '">Remove</button></div>';
    }).join("") + "</div>" : "") +
    '<div class="pkg-foot">' +
    '<button class="btn btn-outline" data-action="pkg-docs">&#128196; ADD DOCUMENT(S)</button>' +
    '<span style="flex:1"></span>' +
    '<button class="btn btn-outline" data-action="pkg-clear">CLEAR</button>' +
    '<button class="btn btn-primary" data-action="pkg-select">SELECT</button>' +
    '<button class="btn btn-outline" data-action="pkg-select-another">SELECT AND ADD ANOTHER</button>' +
    '<button class="btn btn-outline" data-action="pkg-close">CLOSE</button>' +
    "</div></div>";
  /* direct listeners — বাটনগুলো সবসময় কাজ করবে (delegation ব্যর্থ হলেও) */
  const bindBtn = function (act, fn) {
    const b = root.querySelector('[data-action="' + act + '"]');
    if (b) b.onclick = function (ev2) { ev2.stopPropagation(); fn(); };
  };
  bindBtn("pkg-select", function () { pkgSelectAnd(false); });
  bindBtn("pkg-select-another", function () { pkgSelectAnd(true); });
  bindBtn("pkg-clear", pkgClearModal);
  bindBtn("pkg-close", pkgCloseModal);
  bindBtn("pkg-docs", pkgDocsAdd);
  root.querySelectorAll('[data-action="pkg-rm-doc"]').forEach(function (b, idx) {
    b.onclick = function (ev2) { ev2.stopPropagation(); const m5 = state.pkgModal; if (m5) { m5.docs.splice(Number(b.getAttribute("data-i")), 1); renderPkgModal(); } };
  });
}
function pkgClearModal() {
  const m3 = state.pkgModal;
  if (m3) { m3.plan = ""; m3.spec = ""; m3.type = ""; m3.category = ""; m3.weight = ""; m3.finish = ""; renderPkgModal(); }
}
function pkgCloseModal() {
  state.pkgModal = null;
  closeModal();
}
function pkgSelectAnd(addAnother) {
  const m = state.pkgModal;
  if (!m) return;
  const missing = [];
  if (!m.plan) missing.push("Test Plan");
  if (!m.spec) missing.push("Test Specification");
  if (!m.type) missing.push("Type");
  if (!m.category) missing.push("Testing Category");
  if (!m.weight) missing.push("Weight/Classification");
  if (missing.length) {
    toast("\u09a8\u09bf\u09b0\u09cd\u09ac\u09be\u099a\u09a8 \u0995\u09b0\u09c1\u09a8: " + missing.join(", "), "error");
    return;
  }
  const np = { plan: m.plan, spec: m.spec, type: m.type, category: m.category, weight: m.weight, finish: m.finish, docs: (m.docs || []).slice() };
  let cnt = 0;
  if (state.pkgTarget === "req") {
    /* v1.53.0: Lab Received-er por select — request-er testPackages-e save */
    const req = getReq(state.detailId);
    if (req) {
      req.testPackages = req.testPackages || [];
      req.testPackages.push(np);
      saveRequests();
      cnt = req.testPackages.length;
    }
  } else {
    state.wizard.data.testPackages = state.wizard.data.testPackages || [];
    state.wizard.data.testPackages.push(np);
    cnt = state.wizard.data.testPackages.length;
  }
  toast("Test Package added (" + cnt + ")", "success");
  if (addAnother) {
    state.pkgModal = { plan: "", spec: "", type: "", category: "", weight: "", finish: "", docs: [] };
    renderPkgModal();
  } else {
    state.pkgModal = null;
    closeModal();
  }
  render();
}
/* v1.42.0: Sample Photos — রিপোর্টে ছবি যুক্ত করার জন্য আপলোড (JPEG-এ কনভার্ট করে সেভ হয়) */
function photoRows(photos) {
  const ph = photos || [];
  if (!ph.length) return "";
  return '<div class="photo-grid">' + ph.map(function (p, i) {
    return '<div class="photo-item"><img src="' + p.dataUrl + '" alt=""><div class="photo-name">' + esc(truncStr(p.name || "photo", 24)) + '</div><button class="btn btn-outline btn-sm photo-rm" data-action="wiz-photo-rm" data-i="' + i + '">&#10005;</button></div>';
  }).join("") + "</div>";
}
function wizardPhotosAdd() {
  const inp = document.getElementById("wizPhotoFile");
  if (!inp || !state.wizard || !state.wizard.data) return;
  const files = Array.prototype.slice.call(inp.files || []);
  if (!files.length) return;
  if (state.wizard.data.photos.length + files.length > 12) { toast("Max 12 photos per request", "error"); render(); return; }
  let done = 0;
  function fin() { done++; if (done >= files.length) { toast("Photo(s) added — রিপোর্টে যুক্ত হবে", "success"); render(); } }
  files.forEach(function (f) {
    if (!/^image\//.test(f.type || "")) { toast(f.name + " is not an image file", "error"); fin(); return; }
    if (f.size > 4 * 1024 * 1024) { toast(f.name + " too large (max 4 MB)", "error"); fin(); return; }
    const rd = new FileReader();
    rd.onload = function () {
      const du = rd.result;
      const img = new Image();
      img.onload = function () {
        let out = du;
        const w = img.naturalWidth || 480, h = img.naturalHeight || 360;
        if (!/^data:image\/jpeg;base64,/.test(du)) {
          try {
            const cv = document.createElement("canvas");
            cv.width = w; cv.height = h;
            cv.getContext("2d").drawImage(img, 0, 0);
            out = cv.toDataURL("image/jpeg", 0.85);
          } catch (e) { toast("Could not process " + f.name, "error"); fin(); return; }
        }
        state.wizard.data.photos.push({ name: f.name, dataUrl: out, w: w, h: h });
        fin();
      };
      img.onerror = function () { toast("Could not read " + f.name, "error"); fin(); };
      img.src = du;
    };
    rd.onerror = function () { toast("Could not read " + f.name, "error"); fin(); };
    rd.readAsDataURL(f);
  });
}
function pkgDocsAdd() {
  const inp = document.createElement("input");
  inp.type = "file";
  inp.multiple = true;
  inp.style.display = "none";
  document.body.appendChild(inp);
  inp.addEventListener("change", function () {
    const m = state.pkgModal;
    if (m && inp.files && inp.files.length) {
      for (let i = 0; i < inp.files.length; i++) m.docs.push(inp.files[i].name);
      renderPkgModal();
      toast(inp.files.length + " document(s) attached to package", "success");
    }
    document.body.removeChild(inp);
  });
  inp.click();
}

/* ---------- v1.31.0: New User Account modal (LS&Co "New Supplier User" form) ---------- */
function openUserModal(defaultRole, from) {
  state.userModal = { email: "", password: "", phone: "", first: "", middle: "", last: "", alias: "", role: defaultRole || "supplier", supplier: "", lab: "", welcome: true, errors: {}, from: from || "access" };
  umRender();
}
function umSync() {
  const m = state.userModal;
  if (!m) return;
  const g = function (id) { const el = document.getElementById(id); return el ? el.value : ""; };
  m.email = g("umEmail"); m.password = g("umPass"); m.phone = g("umPhone");
  m.first = g("umFirst"); m.middle = g("umMiddle"); m.last = g("umLast");
  m.alias = g("umAlias"); m.role = g("umRole") || m.role; m.supplier = g("umSup"); m.lab = g("umLab");
  const wc = document.getElementById("umWelcome"); if (wc) m.welcome = wc.checked;
}
function umRoleChanged() { umSync(); umRender(); }
function umRender() {
  const m = state.userModal;
  if (!m) return;
  const root = document.getElementById("modalRoot");
  root.style.display = "flex";
  const err = function (k) { return m.errors && m.errors[k] ? '<div style="color:var(--red);font-size:12px;margin-top:4px">' + esc(m.errors[k]) + "</div>" : ""; };
  const roleOpts = ROLES.map(function (r) { return '<option value="' + esc(r.id) + '"' + (m.role === r.id ? " selected" : "") + ">" + esc(r.name) + "</option>"; }).join("");
  const supOpts = '<option value="">&#8212; Select Supplier &#8212;</option>' + dedupeOpts(SUPPLIERS).map(function (s) { return '<option value="' + esc(s) + '"' + (m.supplier === s ? " selected" : "") + ">" + esc(s) + "</option>"; }).join("");
  const labOpts = '<option value="">&#8212; Select Lab &#8212;</option>' + LABS.map(function (s) { return '<option value="' + esc(s) + '"' + (m.lab === s ? " selected" : "") + ">" + esc(s) + "</option>"; }).join("");
  const isSup = m.role === "supplier" || m.role === "supsub";
  const isLab = m.role === "thirdlab";
  const req = '<span style="color:var(--red)">*</span>';
  root.innerHTML = '<div class="modal modal-wide">' +
    '<div class="pkg-head"><span class="chip chip-new">NEW</span><h3 style="margin:0">New User Account</h3><button class="btn btn-outline btn-sm" style="margin-left:auto" data-action="um-cancel">&#10005;</button></div>' +
    '<div class="pkg-grid">' +
    '<div class="field"><label>Email ' + req + '</label><input id="umEmail" type="email" placeholder="name@company.com" value="' + esc(m.email) + '">' + err("email") + "</div>" +
    '<div class="field"><label>Password ' + req + '</label><input id="umPass" type="password" placeholder="Password" value="' + esc(m.password) + '">' + err("password") + "</div>" +
    '<div class="field"><label>Phone</label><input id="umPhone" placeholder="+880 1XXXXXXXXX" value="' + esc(m.phone) + '"></div>' +
    '<div class="field"><label>First Name ' + req + '</label><input id="umFirst" placeholder="First Name" value="' + esc(m.first) + '">' + err("first") + "</div>" +
    '<div class="field"><label>Middle Name</label><input id="umMiddle" placeholder="Middle Name" value="' + esc(m.middle) + '"></div>' +
    '<div class="field"><label>Last Name</label><input id="umLast" placeholder="Last Name" value="' + esc(m.last) + '"></div>' +
    '<div class="field"><label>Organization Alias <span title="Organization Alias \u2014 এই user-এর company/team alias, list-এ দেখাবে" style="cursor:help">&#9432;</span></label><input id="umAlias" placeholder="e.g. MBM Compliance Team" value="' + esc(m.alias) + '"></div>' +
    '<div class="field"><label>Role ' + req + '</label><select id="umRole" onchange="umRoleChanged()">' + roleOpts + "</select>" + err("role") + "</div>" +
    (isSup ? '<div class="field"><label>Supplier ' + req + '</label><select id="umSup">' + supOpts + "</select>" + err("supplier") + "</div>" : "") +
    (isLab ? '<div class="field"><label>Lab ' + req + '</label><select id="umLab">' + labOpts + "</select>" + err("lab") + "</div>" : "") +
    "</div>" +
    '<label style="display:flex;gap:8px;align-items:center;margin:12px 0 4px;font-size:13.5px"><input type="checkbox" id="umWelcome"' + (m.welcome ? " checked" : "") + "> Send Welcome Email</label>" +
    '<div class="pkg-foot" style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px">' +
    '<button class="btn btn-outline" data-action="um-cancel">CANCEL</button>' +
    '<button class="btn btn-primary" data-action="um-save">SAVE</button></div>' +
    "</div>";
  const bindBtn = function (act, fn) { const b = root.querySelector('[data-action="' + act + '"]'); if (b) b.onclick = function (ev2) { ev2.stopPropagation(); fn(); }; };
  bindBtn("um-save", umSave);
  bindBtn("um-cancel", umCancel);
}
function umCancel() { state.userModal = null; closeModal(); }
function umSave() {
  const m = state.userModal;
  if (!m) return;
  umSync();
  m.errors = {};
  const email = (m.email || "").trim();
  if (!email) m.errors.email = "Email is required";
  else if (email.indexOf("@") < 1 || email.indexOf(" ") > -1) m.errors.email = "Enter a valid email address";
  else if (usersList.some(function (x) { return x.username.toLowerCase() === email.toLowerCase(); })) m.errors.email = "An account with this email already exists";
  if (!m.password) m.errors.password = "Password is required";
  else if (m.password.length < 4) m.errors.password = "Password must be at least 4 characters";
  if (!(m.first || "").trim()) m.errors.first = "First Name is required";
  if ((m.role === "supplier" || m.role === "supsub") && !m.supplier) m.errors.supplier = "Supplier is required";
  if (m.role === "thirdlab" && !m.lab) m.errors.lab = "Lab is required";
  if (Object.keys(m.errors).length) { umRender(); return; }
  const name = [m.first.trim(), m.middle.trim(), m.last.trim()].filter(function (x) { return x; }).join(" ");
  const nu = { username: email, password: m.password, name: name, role: m.role };
  if ((m.phone || "").trim()) nu.phone = m.phone.trim();
  if ((m.alias || "").trim()) nu.alias = m.alias.trim();
  if (m.supplier) nu.supplier = m.supplier;
  if (m.lab) nu.lab = m.lab;
  usersList.push(nu);
  if (!saveUsers()) { usersList.pop(); toast("Storage full - user could not be saved", "error"); return; }
  /* Supplier Users page থেকে হলে সেই টেবিলেও যোগ হবে */
  if (m.from === "supplierusers") {
    supUsersList.unshift({ fullName: name, email: email, status: "Invited", role: roleName(m.role), notified: m.welcome ? "Yes" : "No", company: m.supplier || m.lab || "-", org: (m.alias || "").trim() || "-" });
    saveSupUsers();
  }
  state.userModal = null;
  closeModal();
  toast("User account created: " + name + " (" + roleName(m.role) + ")", "success");
  if (m.welcome) toast("Welcome email sent to " + email + " (demo)", "");
  render();
}

function confirmModal(title, text, okLabel, onOk) {
  const root = document.getElementById("modalRoot");
  root.style.display = "flex";
  root.innerHTML = '<div class="modal"><h3>' + esc(title) + "</h3><p>" + esc(text) + "</p>" +
    '<div class="actions"><button class="btn btn-outline" data-action="modal-cancel">Cancel</button>' +
    '<button class="btn btn-primary" id="modalOk">' + esc(okLabel) + "</button></div></div>";
  document.getElementById("modalOk").onclick = function () { closeModal(); onOk(); };
}

function closeModal() {
  const root = document.getElementById("modalRoot");
  root.style.display = "none";
  root.innerHTML = "";
}

function setDivision(v) {
  state.division = v;
  state.filter = "All Test Requests";
  state.specialFilter = null;
  /* v1.51.0: Division select করলে পরবর্তী select (Program) সেই Division-এর মানে ঠিক হবে */
  const po = optionsForDivision("program", v);
  if (po.length && po.indexOf(state.program) === -1) state.program = po[0];
  const cur = state.view === "detail" ? getReq(state.detailId) : null;
  if (cur && cur.division !== v) state.view = "list";
  render();
}

function advance(id, to) {
  const r = getReq(id);
  if (!r) return;
  r.status = to;
  r.history = r.history || [];
  r.history.push({ at: new Date().toLocaleString(), action: "Status changed to " + to });
  saveRequests();
  toast("#" + id + " > " + to, "success");
  render();
}

function fakeFile(kind) {
  const names = {
    packages: ["LS&Co Physical Test Package v4.2.pdf", "RSL Package Data Sheet.pdf", "Colorfastness Package v1.8.pdf"],
    documents: ["Fabric Mill Certificate.pdf", "Sample Photos.zip", "PO Reference.pdf", "Previous TRF Report.pdf"]
  };
  const pool = names[kind];
  return { name: pool[Math.floor(Math.random() * pool.length)], size: (Math.random() * 3 + 0.2).toFixed(1) + " MB" };
}

function parseLimitRange(limit) {
  const m = String(limit || "").match(/-?\d+(?:\.\d+)?/g);
  if (!m || !m.length) return null;
  if (m.length >= 2) {
    const a = parseFloat(m[0]), b = parseFloat(m[1]);
    return isNaN(a) || isNaN(b) ? null : { min: Math.min(a, b), max: Math.max(a, b) };
  }
  const t = parseFloat(m[0]);
  return isNaN(t) ? null : { min: t, max: null };
}
function concludeFromLimit(limit, value) {
  const range = parseLimitRange(limit);
  if (!range || String(value).trim() === "") return null;
  const v = parseFloat(String(value).replace(",", "."));
  if (isNaN(v)) return null;
  if (range.max === null) return v >= range.min ? "Pass" : "Fail";
  return v >= range.min && v <= range.max ? "Pass" : "Fail";
}
function treResultChanged(el) {
  try { persistEntryField(el); } catch (e) { /* keep typing working even if persistence fails */ }
}
function autoConclusion(el) {
  if (!el.getAttribute || el.getAttribute("data-f") !== "result") return;
  const conc = concludeFromLimit(el.getAttribute("data-limit"), el.value);
  if (!conc) return;
  const row = el.closest ? el.closest("tr") : null;
  const sel = row ? row.querySelector('select[data-f="conclusion"]') : null;
  if (sel) {
    sel.value = conc;
    sel.style.fontWeight = "700";
    sel.style.color = conc === "Pass" ? "var(--green)" : "var(--red)";
  }
  const req = getReq(state.detailId);
  if (req) {
    const key = el.getAttribute("data-pk");
    if (req.paramResults && req.paramResults[key]) req.paramResults[key].conclusion = conc;
  }
}
function persistEntryField(el) {
  if (!el.getAttribute || !el.getAttribute("data-pk")) return;
  const req = getReq(state.detailId);
  if (!req) return;
  const key = el.getAttribute("data-pk");
  req.paramResults = req.paramResults || {};
  req.paramResults[key] = req.paramResults[key] || {};
  req.paramResults[key][el.getAttribute("data-f")] = el.value;
  autoConclusion(el);
  saveRequests();
}
document.addEventListener("input", function (ev) { persistEntryField(ev.target); });
/* v1.32.0 preferences binding */
document.addEventListener("change", function (evp) {
  const t2 = evp.target;
  if (t2 && t2.getAttribute && t2.getAttribute("data-pref")) {
    const k = t2.getAttribute("data-pref");
    if (t2.type === "checkbox") prefs[k] = t2.checked; else prefs[k] = t2.value;
    savePrefs();
    toast("Preference saved", "success");
  }
});
document.addEventListener("change", function (ev) { persistEntryField(ev.target); });
/* v1.30.0: Buyer Manager override — conclusion (Pass/Fail) + concession note */
document.addEventListener("change", function (ev) {
  const t = ev.target;
  if (!t || !t.getAttribute) return;
  if (t.getAttribute("data-oc")) {
    if (!canOverrideConc()) { toast("Override not permitted for your role", "error"); return; }
    const oreq = state.requests.filter(function (x) { return x.id === Number(t.getAttribute("data-oc")); })[0];
    if (!oreq) return;
    oreq.conclusion = t.value;
    oreq.history = oreq.history || [];
    oreq.history.push({ action: "Conclusion override — " + (t.value || "None") + " by " + (sessionUser() ? sessionUser().name : ""), at: new Date().toLocaleString() });
    saveRequests(); render(); toast("Conclusion overridden: " + (t.value || "None"), "success");
    return;
  }
  if (t.getAttribute("data-conc")) {
    if (!canOverrideConc()) { toast("Override not permitted for your role", "error"); return; }
    const creq = state.requests.filter(function (x) { return x.id === Number(t.getAttribute("data-conc")); })[0];
    if (!creq) return;
    creq.concession = t.value;
    saveRequests(); toast("Concession saved", "success");
  }
});

document.addEventListener("change", function (ev) {
  const t = ev.target;
  if (!t || !t.getAttribute || t.getAttribute("data-action") !== "ru-role") return;
  if (!isSuperAdmin()) { toast("Super Admin only", "error"); return; }
  const i = +t.getAttribute("data-i");
  const u = usersList[i];
  if (!u || u.username === "superadmin") return;
  u.role = t.value;
  if (!saveUsers()) { toast("Storage full - role not saved", "error"); return; }
  toast("Role updated: " + u.name + " → " + roleName(u.role), "success");
  render();
});
document.addEventListener("keyup", function (ev) {
  if (ev.target && ev.target.getAttribute && ev.target.getAttribute("data-f") === "result") persistEntryField(ev.target);
});

/* Select Test Packages modal: selects fire "change", not "click" */
document.addEventListener("change", function (ev) {
  const t = ev.target;
  /* v1.49.0: G-Star logo upload input (Access Panel Logo Manager) */
  if (t && t.id === "gstarLogoFile") { handleGstarLogoFile(t); return; }
  if (!t || !t.getAttribute || !t.getAttribute("data-action")) return;
  const act = t.getAttribute("data-action");
  if (act === "pkg-field") {
    const m = state.pkgModal;
    if (!m) return;
    const f = t.getAttribute("data-f");
    m[f] = t.value;
    if (f === "plan") { m.spec = ""; m.type = ""; m.category = ""; m.weight = ""; }
    if (f === "spec") { m.type = ""; m.category = ""; m.weight = ""; }
    if (f === "type") { m.category = ""; m.weight = ""; }
    if (f === "category") { m.weight = ""; }
    renderPkgModal();
  } else if (act === "pkg-finish") {
    const m2 = state.pkgModal;
    if (!m2) return;
    /* "select one" — আগেরটা uncheck হবে */
    m2.finish = t.checked ? t.getAttribute("data-v") : "";
    renderPkgModal();
  }
});

/* v1.39.0: স্ট্যাটাস পিলে double-click করলে Lab Received / Laboratory / Pencil মেনু খুলবে */
document.addEventListener("dblclick", function (ev) {
  const t = ev.target.closest ? ev.target.closest('[data-action="status-pill"]') : null;
  if (!t) return;
  ev.preventDefault();
  const id = Number(t.getAttribute("data-id"));
  state.statusMenuId = state.statusMenuId === id ? null : id;
  const br = t.getBoundingClientRect();
  render();
  positionKebabMenu(br);
});
document.addEventListener("click", function (ev) {
  const t = ev.target.closest("[data-action]");
  if (!t) {
    document.querySelectorAll(".drop-menu").forEach(function (m) { if (!m.contains(ev.target)) m.style.display = "none"; });
    if (state.kebabId) { state.kebabId = null; render(); }
    return;
  }
  const a = t.getAttribute("data-action");
  if (a !== "kebab-open" && a !== "kebab-item" && state.kebabId) { state.kebabId = null; render(); }
  /* v1.39.0: status pill মেনু বাইরে ক্লিক করলে বন্ধ */
  if (a !== "status-pill" && a !== "status-lab-recv" && a !== "status-lab-ui" && a !== "status-edit" && state.statusMenuId) { state.statusMenuId = null; render(); }
  if (a !== "toggle-dropdown") {
    document.querySelectorAll(".drop-menu").forEach(function (m) { if (!m.contains(t)) m.style.display = "none"; });
  }

  try {
  switch (a) {
    case "toggle-dropdown": {
      const menu = document.getElementById(t.getAttribute("data-target"));
      menu.style.display = menu.style.display === "none" ? "block" : "none";
      break;
    }
    case "set-division": setDivision(t.getAttribute("data-value")); break;
    case "set-program":
      state.program = t.getAttribute("data-value");
      render();
      break;
    case "goto-new":
      if (!canSubmitTrf()) { toast("Your role cannot submit TRF", "error"); break; }
      startWizard();
      break;
    case "goto-import": toast("Schedule Import - upload a spreadsheet of requests (demo)", ""); break;
    case "toggle-sidebar": state.sidebarOpen = !state.sidebarOpen; render(); break;
    case "goto-dashboard": state.view = "dashboard"; render(); break;
    case "goto-settings":
      if (!isSettingsAllowed()) { toast("⚙ Settings শুধু Super Admin এবং Admin এর জন্য প্রযোজ্য", "error"); break; }
      state.view = "settings"; render(); break;
    case "goto-list": state.view = "list"; state.specialFilter = null; render(); break;
    case "goto-lab": state.view = "lab"; render(); break;
    case "goto-reports": state.view = "reports"; render(); break;
    case "goto-docs": state.view = "docs"; render(); break;
    case "goto-approvals": state.view = "approvals"; render(); break;
    case "goto-contacts": state.view = "contacts"; render(); break;
    case "pf-save": {
      const u2 = sessionUser();
      if (!u2) break;
      const g2 = function (id) { const el = document.getElementById(id); return el ? el.value : ""; };
      const pwv = g2("pfPass"), pw2v = g2("pfPass2");
      const fv = g2("pfFirst").trim(), mv = g2("pfMiddle").trim(), lv = g2("pfLast").trim(), phv = g2("pfPhone").trim();
      if (!fv) { toast("First Name is required", "error"); break; }
      if ((pwv || pw2v) && pwv.length < 4) { toast("Password must be at least 4 characters", "error"); break; }
      if ((pwv || pw2v) && pwv !== pw2v) { toast("Password and Confirm Password do not match", "error"); break; }
      const lu = usersList.filter(function (x) { return x.username === u2.username; })[0];
      if (lu) {
        lu.name = [fv, mv, lv].filter(function (x) { return x; }).join(" ");
        if (phv) lu.phone = phv; else delete lu.phone;
        if (pwv) lu.password = pwv;
        if (!saveUsers()) { toast("Storage full - could not save", "error"); break; }
      }
      syncUserMenu();
      toast("Profile updated successfully", "success");
      render();
      break;
    }
    case "pf-eye": {
      const tgt = document.getElementById(t.getAttribute("data-target"));
      if (tgt) tgt.type = tgt.type === "password" ? "text" : "password";
      break;
    }
    case "goto-profile": state.view = "profile"; render(); break;
    case "goto-preferences": state.view = "prefs"; render(); break;
    case "goto-track": state.view = "track"; render(); break;
    case "goto-compliance": state.view = "compliance"; render(); break;
    case "goto-surveys": state.view = "surveys"; render(); break;
    case "goto-shareddocs": state.view = "shareddocs"; render(); break;
    case "goto-orders": state.view = "orders"; render(); break;
    case "goto-products": state.view = "products"; render(); break;
    case "goto-inventory": state.view = "inventory"; render(); break;
    case "goto-suppliers": state.view = "suppliers"; render(); break;
    case "goto-supplierusers": state.view = "supplierusers"; render(); break;
    case "goto-testpkg": state.view = "testpkg"; render(); break;
    case "goto-reqmgmt": state.view = "reqmgmt"; render(); break;
    case "goto-lists":
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      state.view = "lists"; render(); break;
    case "ls-rename": {
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      const lrK = t.getAttribute("data-list"), lrI = +t.getAttribute("data-i");
      const lrOld = LIST_DEFS[lrK].arr[lrI];
      const lrNv = window.prompt("Edit option (\u0985\u09aa\u09b6\u09a8 Edit \u0995\u09b0\u09c1\u09a8):", lrOld);
      if (lrNv && lrNv.trim() && lrNv.trim() !== lrOld) { LIST_DEFS[lrK].arr[lrI] = lrNv.trim(); saveLists(); toast("Option updated", "success"); }
      render();
      break;
    }
    case "ls-del": {
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      const ldK = t.getAttribute("data-list"), ldI = +t.getAttribute("data-i");
      const ldVal = LIST_DEFS[ldK].arr[ldI];
      confirmModal("Delete Option?", '"' + ldVal + '" will be removed from the ' + LIST_DEFS[ldK].title + ' dropdown.', "Delete", function () {
        if (LIST_DEFS[ldK].arr.length <= 1) { toast("At least one option is required", "error"); render(); return; }
        LIST_DEFS[ldK].arr.splice(ldI, 1);
        saveLists();
        toast("Option deleted", "success");
        render();
      });
      break;
    }
    case "ls-add": {
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      const laK = t.getAttribute("data-list");
      const laNv = window.prompt("New option (\u09a8\u09a4\u09c1\u09a8 \u0985\u09aa\u09b6\u09a8 \u09b2\u09bf\u0996\u09c1\u09a8):", "");
      if (laNv && laNv.trim()) { LIST_DEFS[laK].arr.push(laNv.trim()); saveLists(); toast("Option added", "success"); }
      render();
      break;
    }
    case "ls-reset": {
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      confirmModal("Restore Default Lists?", "All custom dropdown changes will be discarded and the default option lists restored.", "Restore", function () {
        Object.keys(LIST_DEFS).forEach(function (k) {
          const arr = LIST_DEFS[k].arr;
          arr.splice.apply(arr, [0, arr.length].concat(LIST_DEFAULTS[k]));
        });
        try { localStorage.removeItem(LS_LISTS_KEY); } catch (e) {}
        toast("Default lists restored", "success");
        render();
      });
      break;
    }
    case "reqmgmt-edit": startEditWizard(Number(t.getAttribute("data-id"))); break;
    case "reqmgmt-del": {
      const delId = Number(t.getAttribute("data-id"));
      const delReq = state.requests.find(function (r) { return r.id === delId; });
      confirmModal("Delete Test Request?", "Request #" + delId + (delReq ? " (" + delReq.supplier + ")" : "") + " and all its information will be permanently deleted.", "Delete", function () {
        state.requests = state.requests.filter(function (r) { return r.id !== delId; });
        saveRequests();
        toast("Test Request #" + delId + " deleted", "success");
        render();
      });
      break;
    }
    case "goto-fieldmgr": state.view = "fieldmgr"; render(); break;
    case "fm-toggle": {
      const fsec = t.getAttribute("data-sec"), flb = normLb(t.getAttribute("data-label"));
      if (!fieldCfg.hidden[fsec]) fieldCfg.hidden[fsec] = {};
      if (t.checked) delete fieldCfg.hidden[fsec][flb]; else fieldCfg.hidden[fsec][flb] = 1;
      saveFieldCfg();
      toast('Box "' + flb + '" ' + (t.checked ? "restored" : "removed"), "success");
      render();
      break;
    }
    case "fm-addcustom": {
      const csec = document.getElementById("fmSec") ? document.getElementById("fmSec").value : "";
      const clb = normLb(document.getElementById("fmLabel") ? document.getElementById("fmLabel").value : "");
      if (!clb) { toast("Enter a label for the new box", "error"); break; }
      if (!fieldCfg.custom[csec]) fieldCfg.custom[csec] = [];
      fieldCfg.custom[csec].push({ id: Date.now().toString(36) + Math.floor(Math.random() * 1000), label: clb });
      saveFieldCfg();
      toast('Box "' + clb + '" added', "success");
      render();
      break;
    }
    case "fm-delcustom": {
      const dsec = t.getAttribute("data-sec"), did = t.getAttribute("data-id");
      fieldCfg.custom[dsec] = (fieldCfg.custom[dsec] || []).filter(function (cf) { return cf.id !== did; });
      saveFieldCfg();
      render();
      break;
    }
    case "fm-reset":
      fieldCfg = { hidden: {}, custom: {}, known: fieldCfg.known };
      saveFieldCfg();
      toast("All boxes restored to default", "success");
      render();
      break;
    case "ru-open": {
      if (!isSuperAdmin()) { toast("Super Admin only", "error"); break; }
      openUserModal("supplier", "access");
      break;
    }
    case "su-new": {
      if (!isSettingsAllowed()) { toast("Settings \u0995\u09c7\u09ac\u09b2 Super Admin \u098f\u09ac\u0982 Admin \u098f\u09b0 \u099c\u09a8\u09cd\u09af", "error"); break; }
      openUserModal("supplier", "supplierusers");
      break;
    }
    case "ru-del": {
      if (!isSuperAdmin()) { toast("Super Admin only", "error"); break; }
      const di = +t.getAttribute("data-i");
      const du = usersList[di];
      if (!du || du.username === "superadmin") { toast("Owner account cannot be removed", "error"); break; }
      confirmModal("Remove User", "Remove user \"" + du.name + "\" (" + du.username + ")? They will no longer be able to log in.", "REMOVE", function () {
        usersList.splice(di, 1); saveUsers(); toast("User removed", "success"); render();
      });
      break;
    }
    case "mp-upload": {
      if (!isSuperAdmin()) { toast("Super Admin only", "error"); break; }
      const nm = document.getElementById("mpName") ? document.getElementById("mpName").value.trim() : "";
      const std = document.getElementById("mpStd") ? document.getElementById("mpStd").value.trim() : "";
      const fileEl = document.getElementById("mpFile");
      const f = fileEl && fileEl.files && fileEl.files[0];
      if (!nm) { toast("Enter a protocol name", "error"); break; }
      if (!f) { toast("Choose a file to upload", "error"); break; }
      if (f.size > 3.5 * 1024 * 1024) { toast("File too large (max ~3.5 MB)", "error"); break; }
      if (manualProtos.some(function (p) { return p.name === nm; })) { toast('A protocol named "' + nm + '" already exists', "error"); break; }
      const rd = new FileReader();
      rd.onload = function () {
        manualProtos.push({ id: Date.now().toString(36) + Math.floor(Math.random() * 1000), name: nm, standard: std || "Manual", fileName: f.name, fileType: f.type || "application/octet-stream", size: f.size, dataUrl: rd.result, addedAt: new Date().toLocaleString() });
        if (!saveManualProtos()) { manualProtos.pop(); toast("Storage full - could not save this file", "error"); render(); return; }
        toast('Manual protocol "' + nm + '" uploaded', "success");
        state.moduleFilter.protocols = nm;
        state.view = "protocols";
        render();
      };
      rd.onerror = function () { toast("Could not read the file", "error"); };
      rd.readAsDataURL(f);
      break;
    }
    case "mp-del": {
      if (!isSuperAdmin()) { toast("Super Admin only", "error"); break; }
      const pid = t.getAttribute("data-id");
      const pdel = manualProtos.filter(function (p) { return p.id === pid; })[0];
      manualProtos = manualProtos.filter(function (p) { return p.id !== pid; });
      saveManualProtos();
      if (pdel && state.moduleFilter.protocols === pdel.name) state.moduleFilter.protocols = (levisProtos[0] ? levisProtos[0].name : GSTAR_PROTOCOL_NAMES[0]);
      toast('Protocol "' + (pdel ? pdel.name : "") + '" removed', "success");
      render();
      break;
    }
    case "mp-dl": {
      const pdl = manualProtos.filter(function (p) { return p.id === t.getAttribute("data-id"); })[0];
      if (!pdl) break;
      const a = document.createElement("a");
      a.href = pdl.dataUrl;
      a.download = pdl.fileName || (pdl.name + ".pdf");
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      break;
    }
    case "mp-view":
      state.moduleFilter.protocols = t.getAttribute("data-name");
      state.view = "protocols";
      render();
      break;
    case "proto-edit": {
      const epid = t.getAttribute("data-id");
      const ep = levisProtos.filter(function (p) { return p.id === epid; })[0];
      let esrc = "levis";
      if (!ep) { const eg = gstarProtos.filter(function (p) { return p.id === epid; })[0]; if (eg) { state.protoEdit = { id: eg.id, name: eg.name, src: "gstar", draft: JSON.parse(JSON.stringify(eg)) }; render(); break; } }
      else { state.protoEdit = { id: ep.id, name: ep.name, src: esrc, draft: JSON.parse(JSON.stringify(ep)) }; render(); break; }
      toast("Protocol not found", "error");
      break;
    }
    case "pe-save": {
      const d = state.protoEdit;
      if (!d) break;
      if (d.src === "gstar") {
        const gidx = gstarProtos.findIndex(function (p) { return p.id === d.id; });
        if (gidx !== -1) gstarProtos[gidx] = d.draft;
        if (!saveGstarProtos()) { toast("Storage full - changes could not be saved", "error"); break; }
      } else {
        const idx = levisProtos.findIndex(function (p) { return p.id === d.id; });
        if (idx !== -1) levisProtos[idx] = d.draft;
        if (!saveLevisProtos()) { toast("Storage full - changes could not be saved", "error"); break; }
      }
      state.protoEdit = null;
      toast("Protocol changes saved", "success");
      render();
      break;
    }
    case "pe-cancel": state.protoEdit = null; render(); break;
    case "pe-addrow": {
      const d = state.protoEdit, s = +t.getAttribute("data-s");
      if (!d || !d.draft.sections[s]) break;
      d.draft.sections[s].rows.push({ c: d.draft.sections[s].headers.map(function () { return ""; }), m: false, s: false });
      render();
      break;
    }
    case "pe-delrow": {
      const d = state.protoEdit, s = +t.getAttribute("data-s"), r = +t.getAttribute("data-r");
      if (!d || !d.draft.sections[s]) break;
      d.draft.sections[s].rows.splice(r, 1);
      render();
      break;
    }
    case "pe-addsec": {
      const d = state.protoEdit;
      if (!d) break;
      const last = d.draft.sections[d.draft.sections.length - 1];
      d.draft.sections.push({ title: "NEW SECTION", headers: last ? last.headers.slice() : ["TEST", "REQUIREMENTS", "UOM", "TEST METHOD", "TEST AS", "TEST NOTES"], rows: [], note: "" });
      render();
      break;
    }
    case "pe-delsec": {
      const d = state.protoEdit, s = +t.getAttribute("data-s");
      if (!d) break;
      d.draft.sections.splice(s, 1);
      render();
      break;
    }
    case "proto-reset": {
      const rid = t.getAttribute("data-id");
      confirmModal("Reset Protocol", "Reset this protocol to the original data? Your edits to this protocol will be lost.", "RESET", function () {
        const lbase = (typeof LEVIS_PROTOCOLS !== "undefined") ? LEVIS_PROTOCOLS.filter(function (p) { return p.id === rid; })[0] : null;
        const gbase = GSTAR_PROTOCOLS.filter(function (p) { return p.id === rid; })[0];
        if (lbase) {
          const idx = levisProtos.findIndex(function (p) { return p.id === rid; });
          if (idx !== -1) levisProtos[idx] = JSON.parse(JSON.stringify(lbase));
          saveLevisProtos();
          toast("Protocol reset to default", "success");
        } else if (gbase) {
          const gidx = gstarProtos.findIndex(function (p) { return p.id === rid; });
          if (gidx !== -1) gstarProtos[gidx] = JSON.parse(JSON.stringify(gbase));
          saveGstarProtos();
          toast("Protocol reset to default", "success");
        }
        render();
      });
      render();
      break;
    }
    case "mp-goto-upload":
      if (!isSuperAdmin()) { toast("Manual protocol upload is a Super Admin option (login: superadmin)", "error"); break; }
      state.view = "fieldmgr";
      render();
      break;
    case "goto-notifications": state.view = "notifications"; render(); break;
    case "goto-partnerplan": state.view = "partnerplan"; render(); break;
    case "goto-protocols": state.view = "protocols"; render(); break;
    case "module-filter":
      state.moduleFilter[t.getAttribute("data-view")] = t.getAttribute("data-value");
      if (t.getAttribute("data-view") === "protocols") state.protoEdit = null;
      render();
      break;
    case "new-record": toast(t.getAttribute("data-what") + " creation - use + NEW > Test Request for the full flow (demo)", ""); break;
    case "search-testpkg": state.testPkgSearched = true; render(); break;
    case "detail-tab": state.detailTab = t.getAttribute("data-value"); render(); break;
    case "toggle-testsel": {
      const req = getReq(state.detailId);
      if (req) {
        const name = t.getAttribute("data-name");
        req.testSel = req.testSel || [];
        const i = req.testSel.indexOf(name);
        if (i === -1) req.testSel.push(name); else req.testSel.splice(i, 1);
        saveRequests();
      }
      render();
      break;
    }
    case "testsel-all": {
      const req = getReq(state.detailId);
      if (req) {
        req.testSel = t.getAttribute("data-on") === "1" ? testGroupsFor(req.division).map(function (g) { return g.name; }) : [];
        saveRequests();
      }
      render();
      break;
    }
    case "set-testpkg-component": state.testPkgComponent = t.getAttribute("data-value"); render(); break;
    case "param-labnote": {
      const req = getReq(state.detailId);
      const pk = t.getAttribute("data-pk");
      if (req && pk) {
        const cur = (req.paramResults && req.paramResults[pk] && req.paramResults[pk].labNote) || "";
        const v = window.prompt("Lab note for this parameter:", cur);
        if (v !== null) {
          req.paramResults = req.paramResults || {};
          req.paramResults[pk] = req.paramResults[pk] || {};
          req.paramResults[pk].labNote = v;
          saveRequests();
          render();
        }
      }
      break;
    }
    case "view-report": {
      const req = getReq(state.detailId);
      if (req) viewBlobPdf(buildReportPdf(req), "TestReport_" + req.id + ".pdf");
      break;
    }
    case "trfreview-cancel": {
      const id = state.trfReviewId;
      cleanupTrfReview();
      toast("Test Request #" + id + " Draft হিসেবে সেভ আছে — পরে Submit করতে পারবেন।", "");
      state.view = "detail";
      state.detailId = id;
      state.detailTab = "APPLICANT CONTACT";
      render();
      break;
    }
    case "trfreview-submit": {
      if (!canSubmitTrf()) { toast("Your role cannot submit TRF", "error"); break; }
      const rreq = getReq(state.trfReviewId);
      if (rreq && rreq.status === "Draft") {
        rreq.status = "Submitted By Requester";
        rreq.history.push({ at: new Date().toLocaleString(), action: "Status changed to Submitted By Requester" });
        saveRequests();
      }
      const sid = state.trfReviewId;
      cleanupTrfReview();
      toast("Test Request #" + sid + " submitted to laboratory", "success");
      state.view = "detail";
      state.detailId = sid;
      state.detailTab = "APPLICANT CONTACT";
      render();
      break;
    }
    case "download-report": {
      const req = getReq(state.detailId);
      if (req) downloadReportPdf(req);
      break;
    }
    case "save-results": {
      const req = getReq(state.detailId);
      if (req) {
        document.querySelectorAll('#main input[data-f="result"]').forEach(function (inp) { autoConclusion(inp); });
        const pr = {};
        const els = document.querySelectorAll("#main [data-pk]");
        for (let i = 0; i < els.length; i++) {
          const key = els[i].getAttribute("data-pk");
          pr[key] = pr[key] || {};
          pr[key][els[i].getAttribute("data-f")] = els[i].value;
        }
        req.paramResults = pr;
        req.resultsSavedAt = new Date().toLocaleString();
        saveRequests();
        toast("Test results saved for " + (req.testSel || []).length + " test group(s).", "success");
      }
      const sy = window.scrollY;
      render();
      window.scrollTo(0, sy);
      break;
    }
    case "testsel-save": {
      if (!canLabEntry()) { toast("Test Selection শুকে Lab পারবে — আপনার role-এ অনুমতি নেই", "error"); break; }
      const req = getReq(state.detailId);
      if (req) {
        const sel = req.testSel || [];
        if (!sel.length) { toast("Please select at least one test group before saving.", "error"); render(); break; }
        req.testSelSaved = true;
        req.testSelSavedAt = new Date().toLocaleString();
        saveRequests();
        toast("Test selection saved - only the selected " + sel.length + " test group(s) will be tested and reported.", "success");
        /* v1.40.0: Save and Next — Test Entry ধাপে যাওয়া */
        state.detailTab = "TEST RESULT ENTRY";
      }
      const sy2 = window.scrollY;
      render();
      window.scrollTo(0, sy2);
      break;
    }
    case "set-testsetup-pkg": {
      const req = getReq(state.detailId);
      if (req) {
        req.testSetupPkg = parseInt(t.getAttribute("data-value"), 10) || 0;
        saveRequests();
      }
      render();
      break;
    }
    case "set-testsetup-component": {
      const req = getReq(state.detailId);
      if (req) {
        req.testSetupComp = t.getAttribute("data-value");
        saveRequests();
      }
      render();
      break;
    }
    case "partner-toggle": break;
    case "partner-tab":
      state.moduleFilter.partnerplan = t.getAttribute("data-value");
      render();
      break;
    case "partner-subscribe": toast("Subscription checkout - demo only, no payment is processed", "success"); break;
    case "partner-cancel": toast("Subscription cancellation - demo only", ""); break;
    case "inv-select-all": {
      const all = INVOICES.every(function (inv, i) { return state.invoiceSel[i]; });
      INVOICES.forEach(function (inv, i) { state.invoiceSel[i] = !all; });
      render();
      break;
    }
    case "inv-download": {
      const n = Object.keys(state.invoiceSel).filter(function (k) { return state.invoiceSel[k]; }).length;
      toast(n ? "Downloading " + n + " invoice(s) (demo)" : "Select at least one invoice first", n ? "success" : "");
      break;
    }
    case "logout":
      state.roleView = "";
      localStorage.removeItem(LS_SESSION_KEY);
      document.getElementById("app").style.display = "none";
      document.getElementById("loginScreen").style.display = "flex";
      break;
    case "roleview-set": {
      if (!isRealAdmin()) { toast("Role Wise View \u09b6\u09c1\u0995\u09c7 \u09ac\u09cd\u09af\u09ac\u09b9\u09be\u09b0 \u0995\u09b0\u09be \u09af\u09be\u09ac\u09c7 \u09a8\u09be", "error"); break; }
      const rv0 = t.getAttribute("data-role");
      if (!ROLES.filter(function (x) { return x.id === rv0; })[0]) break;
      state.roleView = rv0;
      state.view = "list";
      document.querySelectorAll(".drop-menu").forEach(function (m) { m.style.display = "none"; });
      render();
      toast("Role Wise View: " + roleName(rv0) + " \u2014 \u099a\u09be\u09b2\u09c1 \u0995\u09b0\u09be \u09b9\u09b2\u09cb", "success");
      break;
    }
    case "roleview-exit":
      state.roleView = "";
      render();
      toast("\u09ac\u09c7\u09b0 \u09b9\u09df\u09c7 \u0997\u09c7\u099b\u09c7 \u2014 \u0986\u09aa\u09a8\u09be\u09b0 \u09a8\u09bf\u099c\u09c7\u09b0 role-\u098f \u09ab\u09c7\u09b0\u09c7 \u098f\u09b8\u09c7\u099b\u09c7\u09a8", "success");
      break;
    case "set-filter": {
      const f = t.getAttribute("data-filter");
      if (f === "dueWeek" || f === "overdue" || f === "issues") { state.specialFilter = f; state.filter = "All Test Requests"; }
      else { state.filter = f; state.specialFilter = null; }
      state.view = "list";
      render();
      break;
    }
    case "clear-special": state.specialFilter = null; render(); break;
    case "kebab-open": {
      const kid = Number(t.getAttribute("data-id"));
      state.kebabId = state.kebabId === kid ? null : kid;
      const br = t.getBoundingClientRect();
      render();
      positionKebabMenu(br);
      break;
    }
    case "kebab-item": {
      const kopt = t.getAttribute("data-opt");
      const kid2 = Number(t.getAttribute("data-id"));
      state.kebabId = null;
      const kreq = getReq(kid2);
      if (kopt === "summary" || kopt === "open") { state.view = "detail"; state.detailId = kid2; render(); break; }
      if (kopt === "pdf") { if (kreq) downloadReportPdf(kreq, "TestReport_" + kid2 + ".pdf"); else toast("Request not found", "error"); render(); break; }
      if (kopt === "newtab") { window.open(location.href.split("#")[0] + "#" + kid2, "_blank"); toast("Opened request #" + kid2 + " in a new tab", "success"); render(); break; }
      if (kopt === "trf") { if (kreq && viewBlobPdf(buildTrfPdf(kreq), "TRF_" + kid2 + ".pdf")) toast("TRF নতুন ট্যাবে view হচ্ছে।", "success"); render(); break; }
      if (kopt === "lab") { state.view = "detail"; state.detailId = kid2; state.detailTab = "TEST SETUP"; render(); break; }
      if (kopt === "tech") { if (kreq && viewBlobPdf(buildReportPdf(kreq), "TechnicalReport_" + kid2 + ".pdf")) toast("Technical Report নতুন ট্যাবে view হচ্ছে।", "success"); render(); break; }
      if (kopt === "master") { if (kreq && viewBlobPdf(buildReportPdf(kreq), "MasterReport_" + kid2 + ".pdf")) toast("Master Report নতুন ট্যাবে view হচ্ছে।", "success"); render(); break; }
      if (kopt === "issue") {
        const itxt = window.prompt("Describe the issue for request #" + kid2 + ":", (kreq && kreq.issues) || "");
        if (itxt && itxt.trim() && kreq) { kreq.issues = itxt.trim(); saveRequests(); toast("Issue created for request #" + kid2, "success"); }
        render();
        break;
      }
      if (kopt === "retest") {
        if (kreq) {
          const nid = Math.max.apply(null, state.requests.map(function (r) { return r.id; })) + 1;
          const copy = JSON.parse(JSON.stringify(kreq));
          copy.id = nid; copy.status = "Received By Lab"; copy.retestOf = kid2;
          copy.paramResults = {}; copy.conclusion = ""; copy.testSel = copy.testSel || []; copy.testSelSaved = false;
          copy.issues = "Retest of #" + kid2;
          state.requests.unshift(copy); saveRequests();
          state.view = "detail"; state.detailId = nid;
          toast("Retest request #" + nid + " created from #" + kid2, "success");
        }
        render();
        break;
      }
      if (kopt === "related") { state.relatedOf = kid2; startWizard(); break; }
      if (kopt === "cancel") { confirmModal("Cancel Test Request", "Cancel request #" + kid2 + "? This cannot be undone.", "CANCEL", function () { if (kreq) { kreq.status = "Cancelled"; saveRequests(); toast("Request #" + kid2 + " cancelled", "success"); } render(); }); render(); break; }
      if (kopt === "hold") { if (kreq) { kreq.status = "On Hold"; saveRequests(); toast("Request #" + kid2 + " put on hold", "success"); } render(); break; }
      toast("Action (demo)", "");
      render();
      break;
    }
    case "status-pill": {
      /* single click — কিছু করবে না; double-click এ মেনু খুলে */
      break;
    }
    case "status-lab-recv": {
      const slrId = Number(t.getAttribute("data-id"));
      state.statusMenuId = null;
      if (!canLabEntry()) { toast("Test Entry আপনার role-এ নেই", "error"); break; }
      advance(slrId, "Received By Lab");
      break;
    }
    case "status-lab-ui": {
      const sluId = Number(t.getAttribute("data-id"));
      state.statusMenuId = null;
      if (!canLabEntry()) { toast("Test Entry আপনার role-এ নেই", "error"); break; }
      state.view = "detail";
      state.detailId = sluId;
      state.detailTab = "TEST SETUP";
      render();
      break;
    }
    case "status-edit": {
      const seId = Number(t.getAttribute("data-id"));
      state.statusMenuId = null;
      if (!canLabEntry() && !canSubmitTrf()) { toast("Edit আপনার role-এ নেই", "error"); break; }
      startEditWizard(seId, true);
      break;
    }
    case "edit-info": {
      if (!canLabEntry() && !canSubmitTrf()) { toast("Edit আপনার role-এ নেই", "error"); break; }
      startEditWizard(Number(t.getAttribute("data-id")), true);
      break;
    }
    case "report-done": {
      /* v1.40.0: DONE — status হবে Reported, তারপর প্রিভিউ পেজ খুলবে */
      if (!canLabEntry()) { toast("Test Entry আপনার role-এ নেই", "error"); break; }
      const rdReq = getReq(state.detailId);
      if (rdReq && rdReq.status === "Completed") {
        rdReq.status = "Reported";
        rdReq.history.push({ at: new Date().toLocaleString(), action: "Report submitted - Done (Reported)" });
        saveRequests();
      }
      state.reportDoneId = state.detailId;
      cleanupTrfReview();
      state.view = "reportdone";
      render();
      break;
    }
    case "download-report-done": {
      const rdrReq = getReq(state.reportDoneId);
      if (rdrReq) downloadReportPdf(rdrReq, "TestReport_" + rdrReq.id + ".pdf");
      break;
    }
    case "download-trf-done": {
      const dtdReq = getReq(state.reportDoneId);
      if (dtdReq && viewBlobPdf(buildTrfPdf(dtdReq), "TRF_" + dtdReq.id + ".pdf")) toast("TRF নতুন ট্যাবে view হচ্ছে।", "success");
      break;
    }
    case "reportdone-close": {
      /* window বন্ধ — list-ে ফিরে যাবে, status Reported দেখাবে */
      const rid = state.reportDoneId;
      cleanupTrfReview();
      state.reportDoneId = null;
      state.view = "list";
      toast("Test Request #" + rid + " Reported — window বন্ধ হয়ে গেছে।", "success");
      render();
      break;
    }
    case "open-detail": {
      ev.preventDefault();
      const odReq = state.requests.filter(function (x) { return x.id === Number(t.getAttribute("data-id")); })[0];
      if (odReq && !canSeeReq(odReq)) { toast("You do not have permission to view this report", "error"); break; }
      state.detailId = Number(t.getAttribute("data-id"));
      state.view = "detail";
      render();
      break;
    }
    case "back-to-list": state.view = "list"; render(); break;
    case "wizard-tab":
      state.wizard.tab = t.getAttribute("data-tab");
      render();
      break;
    case "wizard-goto": {
      const target = Number(t.getAttribute("data-step"));
      if (target > state.wizard.step) { syncWizardFieldsFromDom(); if (!wizardValidate(state.wizard.step)) { render(); toast("Please complete the required fields", "error"); break; } }
      state.wizard.step = target;
      render();
      break;
    }
    case "wizard-next": {
      /* v1.45.0: NEXT-এর আগে select-এ দেখা মান state-এ সিঙ্ক হয় */
      syncWizardFieldsFromDom();
      if (!wizardValidate(state.wizard.step)) { render(); toast("Please complete the required fields", "error"); break; }
      state.wizard.step = Math.min(state.wizard.step + 1, WIZARD_STEPS.length - 1);
      render();
      break;
    }
    case "wizard-back":
      state.wizard.step = Math.max(state.wizard.step - 1, 0);
      render();
      break;
    case "wizard-draft": wizardSaveDraft(); break;
    case "wizard-submit": wizardSubmit(); break;
    case "wizard-cancel":
      confirmModal(state.editId ? "Discard Changes?" : "Discard Test Request?", state.editId ? "All changes to Test Request #" + state.editId + " will be lost. The original request stays unchanged." : "All entered information for this new Test Request will be lost.", "Discard", function () {
        const backId = state.editId;
        state.wizard = null;
        state.editId = null;
        if (backId) { state.view = "detail"; state.detailId = backId; state.detailTab = "APPLICANT CONTACT"; }
        else state.view = "list";
        render();
      });
      break;
    case "wizard-from-product": toast("Product/Material picker - select a product to prefill the request (demo)", ""); break;
    case "wizard-addbox": {
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      const nbLabel = window.prompt("New box name (Box-এর নাম লিখুন):", "");
      if (nbLabel && nbLabel.trim()) {
        state.wizard.boxes = state.wizard.boxes || [];
        state.wizard.boxes.push({ id: "b" + Date.now().toString(36) + Math.floor(Math.random() * 90 + 10), label: nbLabel.trim(), step: Number(t.getAttribute("data-step")) || 0 });
        toast("Box added: " + nbLabel.trim(), "success");
      }
      render();
      break;
    }
    case "fm-hide-field": {
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      const hxSec = t.getAttribute("data-sec");
      const hxLabel = t.getAttribute("data-label");
      confirmModal("Delete Box?", '"' + hxLabel + '" box will be removed from this form. You can restore it anytime with \u267b Restore Deleted Boxes or from Access Panel \u2192 Field Manager.', "Delete Box", function () {
        fieldCfg.hidden[hxSec] = fieldCfg.hidden[hxSec] || {};
        fieldCfg.hidden[hxSec][normLb(hxLabel)] = 1;
        saveFieldCfg();
        toast("Box deleted: " + hxLabel, "success");
        render();
      });
      break;
    }
    case "fm-edit-field": {
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      const efSec = t.getAttribute("data-sec");
      const efOrig = t.getAttribute("data-orig");
      const efCid = t.getAttribute("data-cid");
      const curLab = t.parentNode.querySelector("label");
      const curName = t.getAttribute("data-cur") || (curLab ? curLab.textContent.replace(/\s*\*+\s*$/, "").trim() : efOrig);
      const nv = window.prompt("Edit box name (\u09ac\u0995\u09cd\u09b8\u09c7\u09b0 \u09a8\u09be\u09ae \u09aa\u09b0\u09bf\u09ac\u09b0\u09cd\u09a4\u09a8 \u0995\u09b0\u09c1\u09a8):", curName);
      if (nv && nv.trim() && nv.trim() !== curName) {
        if (efCid) {
          const cArr = fieldCfg.custom[efSec] || [];
          const cf = cArr.filter(function (c) { return c.id === efCid; })[0];
          if (cf) cf.label = nv.trim();
        } else {
          fieldCfg.renamed = fieldCfg.renamed || {};
          fieldCfg.renamed[efSec] = fieldCfg.renamed[efSec] || {};
          if (nv.trim() === efOrig) delete fieldCfg.renamed[efSec][efOrig];
          else fieldCfg.renamed[efSec][efOrig] = nv.trim();
        }
        saveFieldCfg();
        toast("Box renamed: " + nv.trim(), "success");
      }
      render();
      break;
    }
    case "fm-restore-step": {
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      const rsSec = t.getAttribute("data-sec");
      if (fieldCfg.hidden[rsSec]) { delete fieldCfg.hidden[rsSec]; saveFieldCfg(); }
      toast("All deleted boxes restored on this step", "success");
      render();
      break;
    }
    case "wizard-delbox": {
      if (!isSuperAdmin()) { toast("শুধু Super Admin / Owner এই কাজটি করতে পারবে", "error"); break; }
      const dbId = t.getAttribute("data-id");
      state.wizard.boxes = (state.wizard.boxes || []).filter(function (b) { return b.id !== dbId; });
      delete state.wizard.data["cf_" + dbId];
      toast("Box and its information deleted", "success");
      render();
      break;
    }
    case "wizard-set":
      state.wizard.data[t.getAttribute("data-bind")] = t.getAttribute("data-value");
      render();
      break;
    case "wizard-check": {
      const d = state.wizard.data;
      const key = t.getAttribute("data-bind");
      d[key] = !d[key];
      if (key === "fullTest" && d.fullTest) d.partialTest = false;
      if (key === "partialTest" && d.partialTest) d.fullTest = false;
      render();
      break;
    }
    case "wizard-add-package": state.wizard.data.packages.push(fakeFile("packages")); render(); break;
    case "wizard-add-document": state.wizard.data.documents.push(fakeFile("documents")); render(); break;
    case "wizard-add-cert": {
      const cd = state.wizard.data;
      if (!cd.certId) { toast("Enter a Certificate ID first", "error"); break; }
      cd.certificates.push({ type: cd.certType || "Oeko-Tex", id: cd.certId, exp: cd.certExpDate || "-" });
      cd.certId = "";
      cd.certExpDate = "";
      render();
      break;
    }
    case "wizard-rm-cert":
      state.wizard.data.certificates.splice(Number(t.getAttribute("data-index")), 1);
      render();
      break;
    case "wizard-rm-file": {
      const kind = t.getAttribute("data-kind");
      state.wizard.data[kind].splice(Number(t.getAttribute("data-index")), 1);
      render();
      break;
    }
    case "advance": {
      const toS = t.getAttribute("data-to");
      /* v1.40.0: NEXT এ Test Setup ধাপে নিয়ে যাওয়া */
      if (toS === "Started Testing") { state.detailTab = "TEST SETUP"; }
      /* v1.36.1: TRF submit সবাই পারবে; বাকি স্টেটাস lab-side — canLabEntry() লাগবে */
      if (toS === "Submitted By Requester") { if (!canSubmitTrf()) { toast("Your role cannot submit TRF", "error"); break; } }
      else if (!canLabEntry()) { toast("Test Entry আপনার role-এ নেই", "error"); break; }
      advance(state.detailId, toS);
      break;
    }
    case "complete-prompt": {
      if (!canLabEntry()) { toast("Test Entry আপনার role-এ নেই", "error"); break; }
      const id = state.detailId;
      confirmModal("Record Testing Result", "Set the conclusion for Test Request #" + id + ". Use OK for Pass.", "Pass", function () {
        const r = getReq(id);
        r.status = "Completed";
        r.conclusion = "Pass";
        r.validUntil = daysFromNow(365);
        r.history.push({ at: new Date().toLocaleString(), action: "Testing completed - Conclusion: Pass" });
        saveRequests();
        toast("#" + id + " completed - Pass", "success");
        render();
      });
      break;
    }
    case "reopen": {
      if (!canLabEntry()) { toast("Test Entry আপনার role-এ নেই", "error"); break; }
      const id = state.detailId;
      confirmModal("Reopen Test Request", "Request #" + id + " will be reopened for additional testing.", "Reopen", function () {
        const r = getReq(id);
        r.status = "Reopened";
        r.issues = "Reopened - additional testing required.";
        r.conclusion = "-";
        r.history.push({ at: new Date().toLocaleString(), action: "Status changed to Reopened" });
        saveRequests();
        toast("#" + id + " reopened", "success");
        render();
      });
      break;
    }
    case "pkg-open": openPkgModal(); break;
    /* pkg-field / pkg-finish — change event-এ হ্যান্ডল হয় (click-এ re-render করলে native dropdown বন্ধ হয়ে যায়) */
    case "pkg-select": pkgSelectAnd(false); break;
    case "pkg-select-another": pkgSelectAnd(true); break;
    case "pkg-clear": {
      const m3 = state.pkgModal;
      if (m3) { m3.plan = ""; m3.spec = ""; m3.type = ""; m3.category = ""; m3.weight = ""; m3.finish = ""; renderPkgModal(); }
      break;
    }
    case "pkg-close": state.pkgModal = null; closeModal(); break;
    case "pkg-docs": pkgDocsAdd(); break;
    /* v1.49.0: Access Panel logo manager */
    case "glogo-pick": { if (!isSuperAdmin()) { toast("Super Admin only", "error"); break; } const gli = document.getElementById("gstarLogoFile"); if (gli) gli.click(); break; }
    case "glogo-reset": { if (!isSuperAdmin()) { toast("Super Admin only", "error"); break; } try { localStorage.removeItem("tre_gstarlogo_v1"); } catch (e6) {} toast("G-Star logo reset to default.", "success"); render(); break; }
    /* v1.43.0: Custom Column Settings (gear icon on Test Requests list) */
    case "colcfg-open": openColCfgModal(); break;
    /* v1.42.0: sample photo upload (report-এ ছবি) */
    case "wiz-photos": { const wpi = document.getElementById("wizPhotoFile"); if (wpi) wpi.click(); break; }
    case "wiz-photo-rm": { const wpri = +t.getAttribute("data-i"); if (state.wizard && state.wizard.data && state.wizard.data.photos) { state.wizard.data.photos.splice(wpri, 1); render(); } break; }
    case "pkg-rm-doc": {
      const m4 = state.pkgModal;
      if (m4) { m4.docs.splice(Number(t.getAttribute("data-i")), 1); renderPkgModal(); }
      break;
    }
    case "pkg-rm": {
      /* v1.53.0: detail (Lab) theke remove korle request theke hobe */
      if (state.view === "detail") {
        const req = getReq(state.detailId);
        if (req && req.testPackages) {
          req.testPackages.splice(Number(t.getAttribute("data-i")), 1);
          saveRequests();
        }
      } else {
        const arr = state.wizard.data.testPackages || [];
        arr.splice(Number(t.getAttribute("data-i")), 1);
        state.wizard.data.testPackages = arr;
      }
      toast("Test Package removed", "success");
      render();
      break;
    }
    case "modal-cancel": closeModal(); break;
  }
  } catch (err) {
    /* কোনো action-এ error হলে চুপচাপ না থেকে ইউজারকে জানানো হয় — বাকি সব বাটন কাজ করা বন্ধ হয় না */
    toast("Error: " + err.message, "error");
    if (window.console && console.error) console.error("[TRE] action error:", a, err);
    try { render(); } catch (e2) {}
  }
});

document.addEventListener("input", function (ev) {
  if (ev.target.id === "searchBox") {
    state.search = ev.target.value;
    render();
    const box = document.getElementById("searchBox");
    box.focus();
    box.setSelectionRange(box.value.length, box.value.length);
  }
  if (ev.target.id === "reqMgmtSearch") {
    state.reqMgmtSearch = ev.target.value;
    render();
    const mbox = document.getElementById("reqMgmtSearch");
    mbox.focus();
    mbox.setSelectionRange(mbox.value.length, mbox.value.length);
  }
  if (ev.target.id === "trackBox") {
    state.trackQuery = ev.target.value;
    render();
    const tbox = document.getElementById("trackBox");
    tbox.focus();
    tbox.setSelectionRange(tbox.value.length, tbox.value.length);
  }
});

document.addEventListener("change", function (ev) {
  /* v1.42.0: sample photo upload */
  if (ev.target.id === "wizPhotoFile") { wizardPhotosAdd(); return; }
  /* Reference layout: sidebar Division/Program dropdowns + "My Default View" preset */
  if (ev.target.id === "divSelect") { setDivision(ev.target.value); return; }
  if (ev.target.id === "progSelect") { state.program = ev.target.value; render(); return; }
  if (ev.target.id === "viewPreset") {
    const pv = ev.target.value;
    if (pv === "default") { state.specialFilter = null; state.filter = "All Test Requests"; }
    else { state.specialFilter = pv; state.filter = "All Test Requests"; }
    render();
    return;
  }
  if (ev.target.matches && ev.target.matches('#main input[type="checkbox"][data-invoice]')) {
    state.invoiceSel[ev.target.getAttribute("data-invoice")] = ev.target.checked;
    const n = Object.keys(state.invoiceSel).filter(function (k) { return state.invoiceSel[k]; }).length;
    const btn = document.getElementById("main");
    const dl = Array.prototype.filter.call(btn.querySelectorAll("button"), function (b) { return b.getAttribute("data-action") === "inv-download"; })[0];
    if (dl) dl.textContent = "DOWNLOAD SELECTED (" + n + ")";
    return;
  }
  if (!state.wizard || state.view !== "new") return;
  if (!ev.target.matches || !ev.target.matches("#main [data-bind]")) return;
  const key = ev.target.getAttribute("data-bind");
  const d = state.wizard.data;
  if (key === "includeDataSheet") d[key] = ev.target.value === "Yes";
  else if (key === "fullTestSelect") {
    d.fullTest = ev.target.value === "Yes";
    if (d.testType === "Full Test" || d.testType === "Partial Test") d.testType = d.fullTest ? "Full Test" : "Partial Test";
  }
  else if (key === "certType") d.certType = ev.target.value;
  else if (ev.target.value === "__edit__") {
    /* "Edit value..." chosen — type a custom text for this box */
    const nv = window.prompt("Box-\u098f\u09b0 \u09ad\u09bf\u09a4\u09b0\u09c7\u09b0 \u09b2\u09c7\u0996\u09be Edit \u0995\u09b0\u09c1\u09a8:", d[key] || "");
    if (nv && nv.trim()) {
      let t = nv.trim();
      /* v1.45.0: লেখা নামটি তালিকায় আগে থাকলে (স্পেস/হরফ পার্থক্য হলেও) সেই ক্যানোনিকাল নাম ব্যবহার হবে */
      const cm = Array.prototype.filter.call(ev.target.options, function (o) { return o.value !== "__edit__" && normOptKey(o.value) === normOptKey(t); })[0];
      if (cm) t = cm.value;
      d[key] = t;
    }
    if (state.wizard.errors && state.wizard.errors[key]) delete state.wizard.errors[key];
    render();
    return;
  }
  else d[key] = ev.target.value;
  /* v1.45.0: নির্বাচিত নাম তালিকার ক্যানোনিকাল রূপে মেপে নেওয়া হয় (একটি নাম একটি রূপ) */
  if (d[key] && ev.target.tagName === "SELECT") {
    const cm2 = Array.prototype.filter.call(ev.target.options, function (o) { return o.value !== "__edit__" && normOptKey(o.value) === normOptKey(d[key]); })[0];
    if (cm2) d[key] = cm2.value;
  }
  /* v1.44.0: Division পাল্টালে আগের Test Plan নতুন division-এর প্রোটোকল লিস্টে না থাকলে মুছে দাও */
  /* v1.44.0: Division পাল্টালে আগের Test Plan নতুন division-এর প্রোটোকল লিস্টে না থাকলে মুছে দাও */
  /* v1.46.0: Division পাল্টালে Program/Specification/Category/Sub-Brand-এর বিভিন্ন division-র মানও মুছে যায় */
  if (key === "division") {
    if (d.testPlan && testPlansForDivision(d.division).indexOf(d.testPlan) === -1) d.testPlan = "";
    ["program", "specification", "category", "subBrand"].forEach(function (k) {
      if (d[k] && optionsForDivision(k, d.division).indexOf(d[k]) === -1) d[k] = "";
    });
    /* v1.46.0: Division পাল্টালে সাথে সাথে পুরো ফোর্ম নতুন করে আঁকে — সব ড্রপডাউন এখন নতুন Division-র মান দেখাবে */
    state.wizard.errors = {};
    render();
    return;
  }
  /* মান দেয়া হলে ওই Box-এর লাল এরর সাথে সাথে মুছে ফেলা হয় ("Supplier is required" ইত্যাদি) */
  if (state.wizard.errors && state.wizard.errors[key]) { delete state.wizard.errors[key]; render(); }
});

document.addEventListener("submit", function (ev) {
  if (ev.target.id !== "loginForm") return;
  ev.preventDefault();
  const u = document.getElementById("loginUser").value.trim();
  const p = document.getElementById("loginPass").value;
  const mu = usersList.filter(function (x) { return x.username.toLowerCase() === u.toLowerCase() && x.password === p; })[0];
  if (mu) {
    localStorage.setItem(LS_SESSION_KEY, mu.username);
    document.getElementById("loginError").style.display = "none";
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("app").style.display = "block";
    state.roleView = "";
    state.view = "list";
    loadRequests();
    applyPrefs();
    syncUserMenu();
    render();
  } else {
    document.getElementById("loginError").style.display = "block";
  }
});

/* Rebuild the topbar Division menu from the (editable) DIVISIONS list */
function syncDivisionMenu() {
  const menu = document.getElementById("divisionMenu");
  if (!menu || !menu.querySelectorAll) return;
  Array.prototype.slice.call(menu.querySelectorAll('.drop-item[data-action="set-division"]')).forEach(function (b) { b.parentNode.removeChild(b); });
  DIVISIONS.forEach(function (d) {
    const b = document.createElement("button");
    b.className = "drop-item";
    b.setAttribute("data-action", "set-division");
    b.setAttribute("data-value", d);
    b.textContent = d;
    menu.appendChild(b);
  });
  /* v1.51.0: Program menu-ও Division select অনুযায়ী — G-Star হলে G-Star program */
  const pmenu = document.getElementById("programMenu");
  if (pmenu) {
    Array.prototype.slice.call(pmenu.querySelectorAll('.drop-item[data-action="set-program"]')).forEach(function (b) { b.parentNode.removeChild(b); });
    optionsForDivision("program", state.division).forEach(function (p) {
      const b = document.createElement("button");
      b.className = "drop-item";
      b.setAttribute("data-action", "set-program");
      b.setAttribute("data-value", p);
      b.textContent = p;
      pmenu.appendChild(b);
    });
  }
}

(function boot() {
  syncDivisionMenu();
  loadRequests();
  document.querySelectorAll(".app-version").forEach(function (el) { el.textContent = "Version " + APP_VERSION; });
  try { discoverWizardFields(); } catch (e) {
    if (window.console && console.error) console.error("[TRE] wizard discovery:", e);
  }
  syncFieldMgrNav();
  if (sessionRole()) {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("app").style.display = "block";
    const hm = (location.hash || "").match(/^#(\d+)$/);
    if (hm && getReq(Number(hm[1]))) { state.view = "detail"; state.detailId = Number(hm[1]); }
    render();
  }
})();
