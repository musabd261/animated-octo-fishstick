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
assert(state.requests.length === 12, "seed should load 12 requests, got " + state.requests.length);

const list = viewList();
assert(list.includes("#112573"), "list should show request #112573");
assert(list.includes("Test Plan"), "list should have Test Plan column");

startWizard();
state.wizard.data.supplier = SUPPLIERS[0];
state.wizard.step = 3;
assert(viewWizard().includes("Laboratory"), "wizard step 3 should render Laboratory");

state.wizard.data.lab = LABS[0];
state.wizard.data.labSite = LAB_SITES[0];
state.wizard.data.reportNeededBy = daysFromNow(10);
wizardSubmit();
assert(state.requests[0].status === "Submitted By Requester", "submitted request should be in Submitted status");
assert(state.requests[0].id === 112574, "new request id should be 112574");
assert(JSON.parse(localStorage.getItem(LS_REQ_KEY)).length === 13, "localStorage should persist 13 requests");

state.detailId = 112574;
assert(viewDetail().includes("Test Request #112574"), "detail view should render request #112574");
assert(viewDashboard().includes("Pass Rate"), "dashboard should render Pass Rate");

advance(112574, "Received By Lab");
assert(getReq(112574).status === "Received By Lab", "advance should change status");
assert(getReq(112574).history.length > 0, "advance should append history");

state.filter = "Completed";
assert(filteredRequests().every(r => r.status === "Completed"), "status filter should only return Completed");

state.division = "Dockers";
renderSidebarStatus();
state.specialFilter = "issues";
assert(filteredRequests().every(r => (r.issues || "").trim() !== ""), "issues filter should only return requests with issues");

console.log("All smoke tests passed (" + state.requests.length + " requests).");
`;

function assert(cond, msg) {
  if (!cond) { console.error("FAIL: " + msg); process.exit(1); }
}
eval(code);
