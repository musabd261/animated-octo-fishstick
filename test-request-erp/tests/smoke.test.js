/* Smoke test for Test Request ERP. Run with: node tests/smoke.test.js (from test-request-erp/) */
const fs = require("fs");
const path = require("path");

const el = () => ({ style: {}, innerHTML: "", textContent: "", appendChild() {}, remove() {}, focus() {}, setSelectionRange() {} });
global.document = {
  getElementById: () => el(),
  querySelectorAll: () => [],
  addEventListener() {},
  createElement: () => el()
};
global.localStorage = {
  _s: {},
  getItem(k) { return this._s[k] || null; },
  setItem(k, v) { this._s[k] = v; },
  removeItem(k) { delete this._s[k]; }
};

const code = fs.readFileSync(path.join(__dirname, "..", "js", "data.js"), "utf8") + "\n" +
  fs.readFileSync(path.join(__dirname, "..", "js", "app.js"), "utf8") + "\n" +
  `
loadRequests();
localStorage.setItem(LS_SESSION_KEY, "superadmin"); /* v1.30.0: role-gated views need a session */
assert(state.requests.length === 14, "seed should load 14 requests, got " + state.requests.length);
assert(DIVISIONS.includes("G-Star Raw"), "divisions should include G-Star Raw");
assert(GSTAR_PROTOCOLS.length === 4, "should load 4 G-Star protocols");
GSTAR_PROTOCOLS.forEach(p => {
  assert(p.sections.length >= 4, "protocol " + p.id + " should have at least 4 sections");
  p.sections.forEach(s => {
    assert(s.rows.length > 0, "protocol " + p.id + " section " + s.title + " should have rows");
    s.rows.forEach(r => assert(r.c.length === s.headers.length, "row cells must match headers in " + p.id + " " + s.title));
  });
});
assert(viewProtocols().includes("G-Star Protocols"), "protocol view should render");
state.moduleFilter.protocols = GSTAR_PROTOCOL_NAMES[3];
assert(viewProtocols().includes("3.3 Denim - Product Test Parameters"), "protocol tabs should switch to 3.3");
assert(viewProtocols().includes("Tensile force - grab method on beltloops"), "3.3 protocol should list beltloop tensile test");
state.moduleFilter.protocols = GSTAR_PROTOCOL_NAMES[0];

const list = viewList();
assert(list.includes("#112573"), "list should show request #112573");
assert(list.includes("TEST PLAN"), "list should have TEST PLAN column");

startWizard();
state.wizard.data.supplier = SUPPLIERS[0];
state.wizard.step = 3;
assert(viewWizard().includes("Laboratory"), "wizard step 3 should render Laboratory");

state.wizard.data.lab = LABS[0];
state.wizard.data.labSite = LAB_SITES[0];
state.wizard.data.reportNeededBy = daysFromNow(10);
wizardSubmit();
/* v1.38.0: final step lands on the TRF Review page with the request as Draft; Submit to Lab submits it */
assert(state.view === "trfreview", "wizardSubmit should land on TRF Review page");
assert(state.requests[0].status === "Draft", "new request should start as Draft on Review page");
state.trfReviewId = state.requests[0].id;
state.requests[0].status = "Submitted By Requester";
state.requests[0].history.push({ at: new Date().toLocaleString(), action: "Status changed to Submitted By Requester" });
saveRequests();
assert(state.requests[0].status === "Submitted By Requester", "submitted request should be in Submitted status");
assert(state.requests[0].id === 112574, "new request id should be 112574");
assert(JSON.parse(localStorage.getItem(LS_REQ_KEY)).length === 15, "localStorage should persist 15 requests");

state.detailId = 112574;
assert(viewDetail().includes("Test Request #112574"), "detail view should render request #112574");
assert(viewDashboard().includes("Pass Rate"), "dashboard should render Pass Rate");

advance(112574, "Received By Lab");
assert(getReq(112574).status === "Received By Lab", "advance should change status");
assert(getReq(112574).history.length > 0, "advance should append history");

state.filter = "Completed";
assert(filteredRequests().every(r => r.status === "Completed"), "status filter should only return Completed");

state.division = "G-Star Raw";
state.filter = "All Test Requests";
state.specialFilter = null;
state.search = "";
assert(filteredRequests().length === 2, "G-Star Raw division should show 2 seeded requests");
state.division = "Dockers";
renderSidebarStatus();
state.specialFilter = "issues";
assert(filteredRequests().every(r => (r.issues || "").trim() !== ""), "issues filter should only return requests with issues");

state.testPkgSearched = true;
const tp = viewTestPackage();
assert(tp.includes("Bettany WB"), "test package view should show component Bettany WB");
assert(tp.includes("CF Washing</b> (42)"), "CF Washing (42) should render");
assert(tp.includes("Per- and Polyfluoroalkyl Substances (PFAS)</b> (76)"), "PFAS (76) should render");
assert(tp.includes("Tensile Strength</b> (10)"), "Tensile Strength (10) should render");
assert(tp.includes("ASTM D3107 (modified)"), "Stretch method should render");
assert(TEST_GROUPS.length === 45, "should have 45 test groups, got " + TEST_GROUPS.length);
TEST_GROUPS.forEach(g => assert(g.name && g.method && g.params > 0, "test group fields complete: " + g.name));

state.detailId = 112574;
advance(112574, "Received By Lab");
state.detailTab = null;
let dv = viewDetail();
assert(dv.includes("detail-tabs"), "lab-phase detail should render tabs");
["APPLICANT CONTACT","REQUEST","SAMPLE","TEST SETUP","TEST RESULT ENTRY","REPORTED"].forEach(t => assert(dv.includes(">" + t + "</button>"), "tab " + t + " present"));
assert(dv.includes("Lab Contact"), "default tab APPLICANT CONTACT shows contact info");
state.detailTab = "TEST SETUP";
state.detailTab = "TEST SETUP";
dv = viewDetail();
assert(dv.includes("Test Package #1"), "TEST SETUP tab shows Test Package #1 header");
assert(dv.includes("(February 2026) [1.11.0] - Garment/Production, FOP/FOS"), "TEST SETUP package description line");
assert(dv.includes("testsetupCompMenu"), "TEST SETUP has COMPONENTS dropdown");
assert((dv.match(/toggle-testsel/g) || []).length === 45, "TEST SETUP has 45 selectable test groups");
assert(dv.includes("CF Crocking"), "library name updated to CF Crocking");
assert(dv.includes("Test Plan &amp; Laboratory"), "TEST SETUP keeps lab info below package");
state.detailTab = "TEST RESULT ENTRY";
dv = viewDetail();
assert(dv.includes("Results will be recorded once testing is completed"), "RESULTS tab shows pending note");
state.detailTab = "REPORTED";
dv = viewDetail();
assert(dv.includes("Reports &amp; Attachments"), "REPORTS tab renders");
state.detailTab = "APPLICANT CONTACT";
dv = viewDetail();
assert(dv.includes("Lab Contact"), "CONTACT tab renders lab contact");

state.detailTab = "TEST SETUP";
dv = viewDetail();
assert(dv.includes("Test Selection Locked"), "TEST SELECTION locked before Started Testing");
assert(dv.includes("stage-flow"), "stage flow shown on locked selection");
advance(112574, "Started Testing");
dv = viewDetail();
assert(dv.includes("Test Selection &mdash; Bettany WB"), "TEST SELECTION tab renders with component");
assert(dv.includes("Select All") && dv.includes("Clear All"), "select/clear buttons present");
assert((dv.match(/toggle-testsel/g) || []).length === 45, "45 test group checkboxes");
assert(dv.includes("Selected: <b>0</b> of 45"), "selection count starts at 0");
assert(dv.includes("Save Test Selection"), "Save Test Selection button present");

state.detailId = 112524;
state.detailTab = null;
dv = viewDetail();
assert(dv.includes(">TEST SETUP</button>"), "TEST SETUP tab appears for Draft requests too");
assert(dv.includes("detail-tabs"), "Draft detail uses tabbed layout");
state.detailTab = "TEST RESULT ENTRY";
dv = viewDetail();
assert(dv.includes("Test Result Entry Locked"), "RESULTS entry locked until selection saved");
state.detailTab = "REPORTED";
dv = viewDetail();
assert(dv.includes("No saved test selection"), "REPORTS warns when selection not saved");

const draftReq = state.requests.find(r => r.id === 112524);
draftReq.testSel = ["CF Washing", "Tensile Strength"];
draftReq.testSelSaved = true;
state.detailTab = "TEST RESULT ENTRY";
dv = viewDetail();
assert(dv.includes("Test Result Entry &mdash; enter results per parameter"), "RESULTS shows test entry area");
assert(dv.includes("Test Group: <b>CF Washing</b>"), "RESULTS entry block per selected test group");
assert(dv.includes("TestPackages") && dv.includes("Method1: "), "RESULTS entry block shows TestPackages and Method1 lines");
assert(dv.indexOf("Parameter Notes") < dv.indexOf("Lab Notes") && dv.indexOf("Lab Notes") < dv.indexOf("<th>Result</th>"), "RESULTS column order matches screenshot");
assert(dv.includes("clip-btn"), "RESULTS Lab Notes paperclip column");
assert(dv.includes("data-limit="), "RESULT input carries limit for auto Pass/Fail");
assert(JSON.stringify(parseLimitRange("4.0 | 7.5 pH unit")) === '{"min":4,"max":7.5}', "parseLimitRange parses range limits");
assert(JSON.stringify(parseLimitRange("3.5 Rating")) === '{"min":3.5,"max":null}', "parseLimitRange treats single-value limit as threshold");
assert(parseLimitRange("N/A") === null && parseLimitRange("") === null, "parseLimitRange ignores non-numeric limits");
assert(concludeFromLimit("4.0 | 7.5 pH unit", "6.0") === "Pass" && concludeFromLimit("4.0 | 7.5 pH unit", "9.5") === "Fail", "concludeFromLimit range Pass/Fail");
assert(concludeFromLimit("3.5 Rating", "4") === "Pass" && concludeFromLimit("3.5 Rating", "3") === "Fail", "concludeFromLimit threshold Pass/Fail");
assert(dv.includes("Save Results"), "Save Results button present");
assert(dv.includes("Reference ID"), "entry table has Reference ID column");
assert(dv.includes("CF Washing"), "selected test names listed in RESULTS");
state.detailTab = "REPORTED";
dv = viewDetail();
assert(dv.includes("Report will cover only the <b>2</b>"), "REPORTS limits report to saved selection");
assert(dv.includes("Download Report (PDF)"), "REPORTS shows PDF download button");
const pdfBlob = buildReportPdf(draftReq);
assert(pdfBlob && pdfBlob.size > 1000, "buildReportPdf produces a PDF blob (" + (pdfBlob && pdfBlob.size) + " bytes)");
assert(pdfEsc("a(b)c").length === 7 && asciiOnly("x" + String.fromCharCode(0x2014) + "y") === "x-y", "PDF escaping helpers work");

console.log("All smoke tests passed (" + state.requests.length + " requests).");



`;

function assert(cond, msg) {
  if (!cond) { console.error("FAIL: " + msg); process.exit(1); }
}
eval(code);
