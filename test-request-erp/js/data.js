/* Test Request ERP — constants, dropdown options and seed data. */

const LS_REQ_KEY = "tre_requests_v1";
const APP_VERSION = "1.52.0";

/* v1.42.0: Report-এর পেজ 1-এ ব্যবহৃত লোগো (JPEG, base64 data URL) — reference Technical Report-এর মতো উপরে ডানদিকে বসে */
const APP_LOGO_JPEG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAQDAwMDAgQDAwMEBAQFBgoGBgUFBgwICQcKDgwPDg4MDQ0PERYTDxAVEQ0NExoTFRcYGRkZDxIbHRsYHRYYGRj/2wBDAQQEBAYFBgsGBgsYEA0QGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBj/wAARCADwAeADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD7+ooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiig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DPw78U/CkOgeI5L2GGG4W6jmsnRJUcKy8FlYYIY5GPT0rH+F/wAD/B/wn1DUL7w9c6rd3F9GkTyajLG5jRSThNiLjJIznP3R0r0qik6cXLmtqaQzTFwwzwcajVJ7x6dwrnfHXgzS/iD4Av8AwhrM93BY33l+ZJZsqyjZIsg2llYdUGcg8ZroqKppNWZyUa06NSNWm7Si00+zWqOL+Gfwx0H4VeFrnQfD13qNzbXF014738iO4coiEAoijGEHb15rtKKKElFWReJxNXE1ZVq0rye77hRRRTMAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKK8K139oma98YXXhb4U+CL7xre2hK3F3C/l20ZBxwwB3DIxuJUHsTWYf2j/ABR4R1q1tPi18Lb/AMO2Vy+xNRtpDKin6Yw2OpAbIHY1i68O578OGMxnFNU1zNXUeaKk1/hvzfhc+iKK4jxx471TQPAWn+JfBfhK58bC9mjWO306Ur+5eNnEwZUfK/Ko6fxjn18xvP2hfiXp+nXF/ffs7+ILe1t42mmmlvJFSNFGWZibbgAAkmqlVjHRnPhMixuLhz0Yq17azhF39JST/A+haK+bNB/ae8a+KdNfUPDfwI1fVbWOUwvPZ6g8qK4AJUkW/XDKce4r0T4cfEzxr4z8U3Gl+JPhLq/hK1jtGuEvryZ3SRw6KIgDCnJDM3X+E8eijWhLb8ma4vhzH4SMp14pcu/vwb+5Sv8Agen0V863f7TXiB/iZr3gzw38Ir7X7rSLu4t3NnqLM7pFKYjIUEB2gnHc43AZNWJv2hPiNZQtc6l+zv4ot7ZBmSVZpH2DuT/o4/U0vbw7/gzX/VXM1a8ErpNXnBOz205rn0FRXnfwu+M3hD4rWk66G89pqNsoe4067AWVFzjeuCQy54yOmRkDIr0StIyUldHjYvCVsJVdHERcZLdMKK+eviH+1NZ+BfiZqPhW18GyaxBpzxx3F+l/5QV2UFlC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TVozi1fl6RaejS6P+n4d8aPi7b/FLT4/hN8JI7jXrvU5UF5dwxssSxqwbaCwHG4KWc4UAdTk49z8IfDzTfDvwQsvhzeBbu0Wwe0uyOBMZdxlI9AWdyPTIrc0Hwr4a8LWjW3hvQNN0mJvvrZW6Rb/AHYqMsfc1r1UKbu5S1Zhj83pyw9PB4KDhTg+bV3lKW3M7WSstEkfIXgXxJqv7MPxC1LwR47tbuXwjqM5nstVhiLKGwB5gA65UKHQZZSowCOvuk/x++D1vpR1BvHmmvHt3bIw7yn28sLuz+Fd9qelaXrWnPp+sabaahaSfft7uFZY2+qsCDXHR/BT4TRXn2pPh9oJfOcNaqy/98n5f0qY05w0g9PM7MTmmW5lNYjHU5qrpzODjaVutmtG+trryPn8rq/7Unx00/UU0u6svh9oL48y4XHn8hnX0LybVBAJ2qATz1+iPid8R9G+FfgQeJNXtLm5ia4S0ht7UDc7sGIGSQAMIxz7V11raWtjZx2llbQ21vEu2OGFAiIPQAcAVT13w/onifRZNI8Q6Xa6lYyEM1vcxh1JHIPPQj1FONNxTafvM5sXnFDF16MKlO2Hp6KCetr3bv8AzPq9P1KXgnxdpvjzwDpvi3SI547O/jLpHOoDoVYoynBI4ZSOOtb9VdO03T9H0m30zSrKCzsrdBHDbwIESNR2AHSrVaq9tTw67pyqSdJWjd2T3S6X+QUUUUzIKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/Z";
const GSTAR_LOGO_JPEG = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRT/2wBDAQMEBAUEBQkFBQkUDQsNFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBT/wAARCADwAeADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD9U6KKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKK8u+KH7UHwo+DFy1r4z8e6Nol+oy1g8/m3SjsTDGGkAPrtoA9Ror5t0f/AIKNfs5a5dpbW3xPsY5GbaGvLG8tkz7vLCqge5Ne++GfFWi+NdGt9X8P6vY65pVwMxX2nXKTwyfR0JB/OgDVooooAKKKKACivGPiV+2V8FPhFqkum+KfiLpFjqUJ2zWVuz3k8LejxwK7IfZgDVX4e/tvfAv4parDpnh34k6RPqE7BIba9EtjJKx6KguETcT6DJoA9xooriPEfxy+G/g7WbjSNf8AiB4W0PVrbb51hqWtW1vPFuUMu6N3DDKsrDI5BB70AdvRXm3/AA0x8IP+ireCP/Cis/8A45R/w0x8IP8Aoq3gj/worP8A+OUAek0V5t/w0x8IP+ireCP/AAorP/45XSeDfiZ4P+Iv2z/hFPFeieJ/sez7T/Y2ow3fkb92zf5bNt3bWxnrtOOhoA6WiiuV8b/FfwR8M2s18YeMfD/hRr0ObYa5qkFmZwmN+zzWXdt3LnGcbh60AdVRWB4M8f8Ahf4jaXJqXhPxJpHijTopjbveaNfRXcKSgBiheNmAYBlOM5ww9a36ACiqmq6rZaFpd5qep3lvp2nWcL3NzeXcqxQwRIpZ5HdiAqqoJLE4ABJrzj/hqr4Kf9Fg8Bf+FPZf/HaAPUqK8uX9qf4LOwVfi94DYnoB4msj/wC1a7fwx428O+N7Vrrw7r+l6/bLjdNpd5HcoPTJRiKANqiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKyvFfiG38I+F9Y128z9k0uzmvZsHB2RoXb9FNAH5+f8FJv28tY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bwr/AMFE/wBnvxt4o0fw7ovxA+26zq95Dp9lbf2LqEfmzyuI403PbhVyzAZYgDPJAr6Pr4o+H/8AwSY+EXw48eeG/FumeI/G0+o6DqVtqttFd31m0LywSrKgcLaqSpZACAQcZwR1r7XoAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKAP/2Q==";

/* ===== Super Admin Field Manager =====
   fieldCfg lets the Super Admin show/hide any field box and add custom boxes.
   hidden: { sectionKey: { label: 1 } }  |  custom: { sectionKey: [{ id, label }] }
   known:  { sectionKey: { label: 1 } }  (discovered field labels for the manager list) */
const LS_FIELD_KEY = "tre_fieldcfg_v1";
let fieldCfg = (function () {
  try {
    const raw = localStorage.getItem(LS_FIELD_KEY);
    if (raw) { const c = JSON.parse(raw); return { hidden: c.hidden || {}, custom: c.custom || {}, known: c.known || {}, renamed: c.renamed || {} }; }
  } catch (e) {}
  return { hidden: {}, custom: {}, known: {}, renamed: {} };
})();
function saveFieldCfg() { try { localStorage.setItem(LS_FIELD_KEY, JSON.stringify(fieldCfg)); } catch (e) {} }
function normLb(s) { return (s || "").replace(/\s+/g, " ").replace(/\s*\*+\s*$/, "").trim(); }
function fieldHidden(sec, label) { const h = fieldCfg.hidden[sec]; return !!(h && h[normLb(label)]); }
const REPORT_SECTIONS = {
  rep_contact: { title: "Report — APPLICANT CONTACT", fields: ["FULL NAME", "COMPANY", "EMAIL", "PHONE NUMBER", "ADDRESS LINE 1", "ADDRESS LINE 2", "CITY", "STATE/PROVINCE/TERRITORY", "POSTAL CODE", "COUNTRY", "LATITUDE", "LONGITUDE", "REGION"] },
  rep_sample: { title: "Report — SAMPLE INFORMATION", fields: ["SUPPLIER", "ASSIGNEE", "MILL STYLE / SAMPLE STYLE", "REPORT CATEGORY", "SUB-BRAND", "FULL TEST", "FA CODE", "MARKET", "MARKET REMARKS", "TEST TYPE", "TEST NATURE", "CONSUMER GROUP", "FABRIC TYPE", "FABRIC PURCH. WT. (DECLARED)", "FABRIC 3HL WT. (DECLARED)", "FIBER CONTENT", "ELONGATION (DECLARED)", "MODULUS (DECLARED)", "GARMENT VENDOR", "FINISH NAME/LOOK NAME", "FABRIC WIDTH (DECLARED)", "PRODUCT CODE", "FFC (5 DIGIT)/LOOK CODE", "COLOR NAME", "GARMENT FINISH CATEGORY", "GARMENT FINISH DETAIL", "SEASON", "PO NUMBER", "PO QUANTITY", "END USE", "# OF SAMPLES", "SIZE", "MANUFACTURE DATE", "FABRIC FINISH", "DYEING METHOD", "DYE TYPE", "WEAVE TYPE", "ENDS/WALES", "PICKS/COURSES", "YARN COUNT (SIZE) WARP", "YARN COUNT (SIZE) WEFT", "YARN TYPE", "NOMINATED SUPPLIER", "SUPPLIER TYPE", "SUPPLIER TYPE REMARKS", "RECYCLED MATERIALS", "RECYCLED MATERIALS REMARKS", "PRODUCT CATEGORY/TYPE", "VENDOR SOURCED SUNDRY/FABRIC", "VENDORS SOURCED SUNDRY/FABRIC", "CPSC********TYPE", "DESCRIPTION", "REMARKS", "SUNDRY REFERENCE CODE", "SUNDRY ITEM LOCATION", "AWB#", "COURIER", "AWB DATE RECEIVED", "LAUNDER CONDITION EXCEPTION"] },
  rep_lab: { title: "Report — LABORATORY", fields: ["TESTING LAB", "TESTING LAB SITE", "REPORT NEEDED BY", "LAB SERVICE LEVEL", "LAB CONTACT/EMAIL (EXTERNAL)", "LAB CONTACT/EMAIL (INTERNAL)", "DATE OF TESTING", "RECEIVED BY DATE", "RELATED LAB REPORT"] }
};
const LS_SESSION_KEY = "tre_session_v1";

const STATUSES = ["Draft","Scheduled","Submitted By Requester","Received By Lab","Started Testing","Completed","Reported","Reopened","Expiration Alert"];

const DIVISIONS = ["Levi's", "Dockers", "Beyond Yoga", "Signature by Levi Strauss", "dENiZEN", "Competitor", "G-Star Raw"];
const PROGRAMS = ["Global Standards", "Product Integrity", "Sandbox"];
const SUPPLIERS = ["MBM Garments Ltd.", "VARDHMAN Textiles", "BHASKAR Industries", "Arvind Mills", "Noman Group", "Vertex Garments", "Ha-Meem Group"];
/* v1.43.0: GAL Training slide 10 — appointed third-party labs: Intertek + Textile Testing International */
const LABS = ["SGS Bangladesh Ltd.", "Intertek Testing Services", "Textile Testing International", "Bureau Veritas", "TUV SUD South Asia", "In-house Lab - Chittagong"];
const LAB_SITES = ["Dhaka Site", "Chittagong Site", "Hong Kong Site", "Guangzhou Site"];
/* v1.43.0: GAL Training slide 11 — Lab Service Level: 1 working day (Emergency), 3 (Express), 5 (Regular) */
const SERVICE_LEVELS = ["1 Working Day (Emergency)", "3 Working Days (Express)", "5 Working Days (Regular)"];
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

/* ===== Editable Dropdown Lists (Settings → Dropdown Lists) =====
   Options can be added/renamed/deleted from the Settings page; changes are stored
   in localStorage and spliced into these arrays in place, so every dropdown in the
   app (wizard, filters, PDFs) reflects them immediately. */
const LS_LISTS_KEY = "tre_lists_v1";
const LIST_DEFS = {
  DIVISIONS: { arr: DIVISIONS, title: "Division" },
  PROGRAMS: { arr: PROGRAMS, title: "Program" },
  SUPPLIERS: { arr: SUPPLIERS, title: "Supplier" },
  LABS: { arr: LABS, title: "Testing Lab" },
  LAB_SITES: { arr: LAB_SITES, title: "Lab Site" },
  SERVICE_LEVELS: { arr: SERVICE_LEVELS, title: "Service Level" },
  TEST_PLANS: { arr: TEST_PLANS, title: "Test Plan" },
  SPECIFICATIONS: { arr: SPECIFICATIONS, title: "Specification" },
  CATEGORIES: { arr: CATEGORIES, title: "Category" },
  MARKETS: { arr: MARKETS, title: "Market" },
  TEST_TYPES: { arr: TEST_TYPES, title: "Test Type" },
  TEST_NATURES: { arr: TEST_NATURES, title: "Test Nature" },
  CONSUMER_GROUPS: { arr: CONSUMER_GROUPS, title: "Consumer Group" },
  FABRIC_TYPES: { arr: FABRIC_TYPES, title: "Fabric Type" },
  ASSIGN_TO: { arr: ASSIGN_TO, title: "Assignee" },
  REPORT_CATEGORIES: { arr: REPORT_CATEGORIES, title: "Report Category" },
  SUB_BRANDS: { arr: SUB_BRANDS, title: "Sub-Brand" }
};
const LIST_DEFAULTS = {};
Object.keys(LIST_DEFS).forEach(function (k) { LIST_DEFAULTS[k] = LIST_DEFS[k].arr.slice(); });
function saveLists() {
  try {
    const o = {};
    Object.keys(LIST_DEFS).forEach(function (k) { o[k] = LIST_DEFS[k].arr.slice(); });
    localStorage.setItem(LS_LISTS_KEY, JSON.stringify(o));
  } catch (e) {}
}
(function loadLists() {
  try {
    const raw = localStorage.getItem(LS_LISTS_KEY);
    if (!raw) return;
    const o = JSON.parse(raw);
    Object.keys(LIST_DEFS).forEach(function (k) {
      if (Array.isArray(o[k]) && o[k].length) {
        const arr = LIST_DEFS[k].arr;
        arr.splice.apply(arr, [0, arr.length].concat(o[k]));
      }
    });
  } catch (e) {}
})();

const STATUS_META = {
  "Draft":               { cls: "chip-draft",      step: 0 },
  "Scheduled":           { cls: "chip-scheduled",  step: 0 },
  "Submitted By Requester":           { cls: "chip-submitted",  step: 1 },
  "Received By Lab":     { cls: "chip-received",   step: 2 },
  "Started Testing": { cls: "chip-testing",    step: 3 },
  "Completed":           { cls: "chip-completed",  step: 4 },
  "Reported":            { cls: "chip-completed",  step: 4 },
  "Reopened":            { cls: "chip-reopened",   step: 3 },
  "Expiration Alert":    { cls: "chip-expiration", step: 4 },
  "Cancelled":           { cls: "chip-draft",      step: 0 },
  "On Hold":             { cls: "chip-scheduled",  step: 0 }
};

const STATUS_FILTERS = ["All Test Requests"].concat(STATUSES);
const FLOW = ["Draft", "Submitted By Requester", "Received By Lab", "Started Testing", "Completed", "Reported"];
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
    mk(112431, { status: "Draft", supplier: SUPPLIERS[6], category: "Knits", division: "Beyond Yoga", testPlan: TEST_PLANS[3], createdAt: daysFromNow(0) }),
    mk(112427, { status: "Started Testing", supplier: SUPPLIERS[4], category: "Denim", division: "G-Star Raw", testPlan: TEST_PLANS[0], createdAt: daysFromNow(-4) }),
    mk(112412, { status: "Completed", conclusion: "Pass", validUntil: daysFromNow(300), supplier: SUPPLIERS[5], category: "Woven Non-Denim", division: "G-Star Raw", testPlan: TEST_PLANS[4], createdAt: daysFromNow(-33) })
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
  editId: null,
  reqMgmtSearch: "",
  detailId: null,
  moduleFilter: { surveys: "All", shareddocs: "All Shared Documents", products: "All", inventory: "Inventory Lists", testpkg: "Test Package", notifications: "All", partnerplan: "Partner Plan Overview", protocols: null },
  invoiceSel: {},
  roleView: "",
  detailTab: null,
  testPkgComponent: null,
  sidebarOpen: true
};

function loadRequests() {
  try {
    const raw = localStorage.getItem(LS_REQ_KEY);
    if (raw) {
      state.requests = JSON.parse(raw);
      /* v1.34.0: prevent ID collision after page reload - nextId must be above the highest stored id */
      let mx = 0;
      state.requests.forEach(function (r) { if (r && r.id > mx) mx = r.id; });
      if (mx >= state.nextId) state.nextId = mx + 1;
      return;
    }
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
const CERT_TYPES = ["Oeko-Tex", "REACH", "CPSIA", "GOTS", "BCI"];

/* G-Star Testing Parameters Manual - April 2024, Version 4.2 (ISO Standard). */
const LS_PROTO_KEY = "tre_manualprotos_v1";
let manualProtos = (function () {
  try { const a = JSON.parse(localStorage.getItem(LS_PROTO_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; }
})();
function saveManualProtos() { try { localStorage.setItem(LS_PROTO_KEY, JSON.stringify(manualProtos)); return true; } catch (e) { return false; } }

const GSTAR_PROTOCOLS = [
  {
    id: "2.1",
    name: "2.1 Non Denim Woven - Fabric Test Parameters",
    standard: "ISO Standard",
    source: "G-Star Testing Parameters Manual - April 2024, Version 4.2 (pages 8-10)",
    sections: [
      {
        title: "PHYSICAL PROPERTIES",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["Weight", "EN 12127", "max deviation 5%"], m: true, s: false },
          { c: ["Material composition", "ISO 1833 and AATCC20/20A", "Regulation (EU) No 1007/2011 & Textile and Wool Act (USA)"], m: true, s: false },
          { c: ["Tear strength (Elmendorf)", "ISO 13937-1", "GSM < 80: 0.6 daN\n80 - 150: 0.8 daN\n150 - 250: 1.2 daN\n> 250: 1.5 daN"], m: false, s: true },
          { c: ["Tensile strength", "ISO 13934-2", "GSM < 80: 10 daN\n80 - 150: 14 daN\n150 - 250: 18 daN\n> 250: 23 daN"], m: true, s: false },
          { c: ["Seam slippage (6 mm)", "EN 13936-1", "GSM < 80: 6 daN\n80 - 150: 8 daN\n150 - 250: 10 daN\n> 250: 12 daN"], m: true, s: false },
          { c: ["Pilling (Martindale)", "ISO 12945-2", "2.000 rev.\nAfter 125 revolutions 3-4\nAfter 500 revolutions 3-4\nAfter 1000 revolutions 3-4\nAfter 2000 revolutions 3-4"], m: true, s: false },
          { c: ["Pilling (Martindale) - Raised surface", "ISO 12945-2", "1.000 rev.\nAfter 125 revolutions 3-4\nAfter 500 revolutions 3\nAfter 1000 revolutions 2-3"], m: true, s: false },
          { c: ["Abrasion / Pile retention (Martindale)", "ISO 12947-2 - Specimen breakdown", "Revolutions tops: 10.000\nRevolutions bottoms: 20.000"], m: true, s: false },
          { c: ["Skew/bow", "BS-2819", "5%"], m: false, s: true }
        ],
        note: "GSM: Grams per Square Meter"
      },
      {
        title: "DIMENSIONAL STABILITY",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["To wash for Rigid fabrics", "ISO 5077 + ISO 6330", "+/- 3%"], m: true, s: false },
          { c: ["To wash for Stretch fabrics", "ISO 5077 + ISO 6330", "+/- 2% variability compare to average FTDS"], m: true, s: false },
          { c: ["To dry clean", "ISO 3175-1 to 4", "+/- 2%"], m: false, s: true },
          { c: ["Recovery of stretch (Mandatory on stretch fabrics)", "EN ISO 14704-1", "Load 3 daN, 5 cycles elongation. Recovery time: 30 minutes, recovery 95%. Check for the maximum stretch level the elongation % result"], m: false, s: true }
        ]
      },
      {
        title: "COLOUR FASTNESS",
        headers: ["Test", "Test Method", "Pigment, indigo, sulphur, neon colours, special treated items - Colour change", "Pigment, indigo, sulphur, neon colours, special treated items - Colour staining", "All remaining - Colour change", "All remaining - Colour staining"],
        rows: [
          { c: ["To rubbing dry", "ISO 105-X12", "-", "3 / 4", "-", "4"], m: true, s: false },
          { c: ["To rubbing wet", "ISO 105-X12", "-", "2 / 3", "-", "3"], m: true, s: false },
          { c: ["To light", "ISO 105-B02", "3", "-", "4", "-"], m: true, s: false },
          { c: ["To chlorinated water (a)", "ISO 105-E03", "3 / 4", "3 / 4", "4", "4"], m: false, s: true },
          { c: ["To sea water (a)", "ISO 105-E02", "3 / 4", "3 / 4", "4", "4"], m: false, s: true },
          { c: ["To washing", "ISO 105-C06", "3 / 4", "3 / 4", "4", "4"], m: true, s: false },
          { c: ["To dry cleaning (b)", "ISO 105-D01", "3 / 4", "3 / 4", "4", "4"], m: false, s: true },
          { c: ["To water", "ISO 105-E01", "3 / 4", "3 / 4", "4", "4"], m: true, s: false },
          { c: ["To perspiration (acid / alkaline) (c)", "ISO 105-E04", "3 / 4", "3 / 4", "4", "4"], m: false, s: true }
        ],
        note: "(a) Applicable for fabrics/products which come in contact with sea or pool water\n(b) Applicable for fabrics which stated to be dry cleaned\n(c) Mandatory for all fabrics, all colours with direct skin contact"
      },
      {
        title: "OTHERS",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["Flammability (d)", "16 CFR 1610", "Class 1"], m: false, s: true },
          { c: ["pH value", "ISO 3071", "Skin contact: 4.0 - 7.5\nNo skin contact: 4.0 - 9.0"], m: false, s: true },
          { c: ["Appearance after wash", "EN ISO 15487", "No visible major changes as requirement"], m: false, s: true },
          { c: ["Electrostatic loading (Anti-static)", "DIN 54345-1", "< 10^8 Ohm"], m: false, s: true },
          { c: ["Fibre Shedding of \"Long Pile\" Fabrics (Tape method) - for all faux fur fabrics", "CPSD-SL-31071-MTHD Version: 3", "Grade 4"], m: false, s: true }
        ],
        note: "(d) Specific for all fabrics, except: 1. Plain surface fabrics, regardless of fibre content, weighing 2.6 ounces (>=88 GSM) per square yard or more. 2. All fabrics (both plain surface and raised-fibre surface) regardless of weight, made entirely from any of the following fibres or entirely from a combination of the following fibres: acrylic, modacrylic, nylon, olefin (polyethylene, polypropylene), polyester and wool."
      },
      {
        title: "OTHERS PART 2",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["Spray test before treatment - as sample / before wash (water-repellent fabrics)", "ISO 4920", "4 (90)"], m: false, s: true },
          { c: ["Spray test after treatment after wash - 5x times home wash (water-repellent fabrics)", "ISO 4920", "3 (80)"], m: false, s: true },
          { c: ["Breathability of the fabric (only for fabrics that are marked as breathable)", "ASTM E96 (Inverted Cup method)", "> 3000-4500 GSM/24Hours"], m: false, s: true },
          { c: ["Water Vapour permeance (Waterproof fabrics)", "ISO 811 - Hydrostatic pressure test", "3000mm before wash\n2000mm after 1 wash"], m: false, s: true }
        ]
      }
    ]
  },
  {
    id: "2.3",
    name: "2.3 Non Denim Woven - Product Test Parameters",
    standard: "ISO Standard",
    source: "G-Star Testing Parameters Manual - April 2024, Version 4.2 (pages 15-17)",
    sections: [
      {
        title: "PHYSICAL PROPERTIES",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["Weight", "EN 12127", "Max deviation 5%"], m: true, s: false },
          { c: ["Material composition", "ISO 1833 and AATCC20/20A", "Regulation (EU) No 1007/2011 & Textile and Wool Act (USA)"], m: false, s: true },
          { c: ["Tear strength (Elmendorf)", "ISO 13937-1", "GSM < 80: 0.6 daN\n80 - 150: 0.8 daN\n150 - 250: 1.0 daN\n> 250: 1.4 daN"], m: true, s: false },
          { c: ["Tensile strength", "ISO 13934-2", "GSM < 80: 10 daN\n80 - 150: 12 daN\n150 - 250: 15 daN\n> 250: 18 daN"], m: true, s: false },
          { c: ["Seam slippage (6 mm)", "EN 13936-1", "Tight fit - GSM < 80: 6 daN\n80 - 150: 8 daN\n150 - 250: 10 daN\n> 250: 12 daN\nLoose fit - GSM < 80: 6 daN\n80 - 150: 8 daN\n150 - 250: 8 daN\n> 250: 10 daN"], m: true, s: false },
          { c: ["Pilling (Martindale)", "ISO 12945-2", "2.000 rev.\nAfter 125 revolutions 3-4\nAfter 500 revolutions 3-4\nAfter 1000 revolutions 3-4\nAfter 2000 revolutions 3-4"], m: false, s: true },
          { c: ["Pilling (Martindale) - Raised surface", "ISO 12945-2", "1.000 rev.\nAfter 125 revolutions 3-4\nAfter 500 revolutions 3\nAfter 1000 revolutions 3"], m: true, s: false },
          { c: ["Abrasion (Martindale)", "ISO 12947-2 - Specimen breakdown", "Revolutions tops: 10.000\nRevolutions bottoms: 20.000"], m: true, s: false },
          { c: ["Pile retention (Martindale) > 2 mm pile (only when applicable)", "ISO 12947-2", "Revolutions tops: 10.000\nRevolutions bottoms: 20.000"], m: false, s: true },
          { c: ["Spirality", "ISO 16322-3", "5%"], m: true, s: false },
          { c: ["Snagging (mandatory for all filament yarns & open structures)", "ASTM D3939 - Mace method", "3"], m: false, s: true }
        ],
        note: "GSM: Grams per Square Meter"
      },
      {
        title: "DIMENSIONAL STABILITY",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["To wash", "ISO 5077 + ISO 6330", "+/- 3%"], m: true, s: false },
          { c: ["To dry clean (a)", "ISO 3175-1 to 4", "+/- 2%"], m: false, s: true },
          { c: ["Recovery of stretch (Mandatory on stretch fabrics)", "EN ISO 14704-1", "Load 3 daN, 5 cycles elongation. Recovery time: 30 minutes, recovery 95%. Check for the maximum stretch level the elongation % result"], m: false, s: true }
        ]
      },
      {
        title: "COLOUR FASTNESS",
        headers: ["Test", "Test Method", "Pigment, indigo, sulphur, neon colours, special treated items, over dye & garment dye - Colour change", "Pigment, indigo, sulphur, neon colours, special treated items, over dye & garment dye - Colour staining", "Reactive / disperse - Colour change", "Reactive / disperse - Colour staining"],
        rows: [
          { c: ["To rubbing dry", "ISO 105-X12", "-", "3 / 4", "-", "4"], m: true, s: false },
          { c: ["To rubbing wet", "ISO 105-X12", "-", "2 / 3", "-", "3"], m: true, s: false },
          { c: ["To light", "ISO 105-B02", "3", "-", "4", "-"], m: true, s: false },
          { c: ["To ozone", "ISO 105-G03", "3", "-", "4", "-"], m: false, s: true },
          { c: ["To chlorinated water (a)", "ISO 105-E03", "3 / 4", "3 / 4", "4", "4"], m: false, s: true },
          { c: ["To sea water (a)", "ISO 105-E02", "3 / 4", "3 / 4", "4", "4"], m: false, s: true },
          { c: ["To washing", "ISO 105-C06", "3 / 4", "3 / 4", "4", "4"], m: true, s: false },
          { c: ["To dry cleaning (b)", "ISO 105-D01", "3 / 4", "3 / 4", "4", "4"], m: false, s: true },
          { c: ["To water", "ISO 105-E01", "3 / 4", "3 / 4", "4", "4"], m: true, s: false },
          { c: ["To perspiration (acid / alkaline) (c)", "ISO 105-E04", "3 / 4", "3 / 4", "4", "4"], m: false, s: true }
        ],
        note: "X* required only on garment dye / OD styles / light colours\n(a) Applicable for fabrics/products which come in contact with sea or pool water\n(b) Applicable for fabrics which stated to be dry cleaned\n(c) Mandatory for all fabrics, all colours with direct skin contact"
      },
      {
        title: "OTHERS",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["Flammability (a)", "16 CFR 1610", "Class 1"], m: false, s: true },
          { c: ["pH value (b)", "ISO 3071", "Skin contact: 4.0 - 7.5\nNo skin contact: 4.0 - 9.0"], m: false, s: true },
          { c: ["Attachment strength - Snaps, rivets, jeans buttons, eyelets", "EN71", "Size > 6 mm: 90 N\nSize < 6 mm: 50 N"], m: true, s: false },
          { c: ["Appearance after wash (for all washable products)", "EN ISO 15487", "Review after first and fifth wash (follow C&C label). No visible major changes as requirement"], m: true, s: false },
          { c: ["Electrostatic loading (Anti-static)", "DIN 54345-1", "< 10^8 Ohm"], m: false, s: true },
          { c: ["Fiber Shedding of \"Long Pile\" Fabrics (Tape method) (for all faux fur fabrics)", "CPSD-SL-31071-MTHD Version: 3", "Grade 4"], m: false, s: true },
          { c: ["Spray test before treatment - as sample / before wash (water-repellent fabrics)", "ISO 4920", "4 (90)"], m: false, s: true },
          { c: ["Spray test after treatment after wash - 5x times home wash (water-repellent fabrics)", "ISO 4920", "3 (80)"], m: false, s: true },
          { c: ["Breathability of the fabric (for all products marked as breathable)", "ASTM E96 (Inverted Cup method)", "> 3000-4500 GSM/24Hours"], m: false, s: true },
          { c: ["Resistance to water penetration (Waterproof fabrics)", "ISO 811 - Hydrostatic pressure test", "3000mm before wash\n2000mm after 1 wash"], m: false, s: true }
        ],
        note: "(a) Specific for all fabrics, except: 1. Plain surface fabrics, regardless of fibre content, weighing 2.6 ounces (>=88 GSM) per square yard or more. 2. All fabrics (both plain surface and raised-fibre surface) regardless of weight, made entirely from any of the following fibres or entirely from a combination of the following fibres: acrylic, modacrylic, nylon, olefin (polyethylene, polypropylene), polyester and wool.\n(b) Mandatory for all fabrics"
      }
    ]
  },
  {
    id: "3.1",
    name: "3.1 Denim - Fabric Test Parameters",
    standard: "ISO Standard",
    source: "G-Star Testing Parameters Manual - April 2024, Version 4.2 (pages 18-19)",
    sections: [
      {
        title: "PHYSICAL PROPERTIES",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["Weight", "EN 12127", "Max deviation 5%"], m: true, s: false },
          { c: ["Material composition", "ISO 1833 and AATCC20/20A", "Regulation (EU) No 1007/2011 & Textile and Wool Act (USA)"], m: true, s: false },
          { c: ["Tear strength (Elmendorf)", "ISO 13937-1", "GSM < 150: 1.2 daN\n150 - 200: 1.5 daN\n200 - 270: 2 daN\n> 270: 3 daN\nOZ/Y < 4.5 / < 6 / 6 - 8 / > 8"], m: true, s: false },
          { c: ["Tensile strength", "ISO 13934-2", "OZ/Y < 4.5: 20 daN\n< 6: 23 daN\n6 - 8: 25 daN\n> 8: 30 daN"], m: true, s: false },
          { c: ["Seam slippage (3 mm)", "EN 13936-1", "OZ/Y < 4.5: 10 daN\n< 6: 12 daN\n6 - 8: 16 daN\n> 8: 18 daN"], m: true, s: false },
          { c: ["Pilling (Martindale)", "ISO 12945-2", "2.000 rev.\nAfter 125 revolutions 3-4\nAfter 500 revolutions 3-4\nAfter 1000 revolutions 3-4\nAfter 2000 revolutions 3-4"], m: true, s: false },
          { c: ["Abrasion (Martindale) - Raw Denim", "ISO 12947-2 - Specimen breakdown", "Revolutions tops: 10.000\nRevolutions bottoms: 20.000"], m: true, s: false },
          { c: ["Skew/bow", "BS-2819", "5%"], m: false, s: true }
        ]
      },
      {
        title: "DIMENSIONAL STABILITY",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["To wash for Rigid fabrics", "ISO 5077 + ISO 6330", "+/- 3%"], m: true, s: false },
          { c: ["To wash for Stretch fabrics", "ISO 5077 + ISO 6330", "Check and inform results with G-Star fabric coordinator before proceeding"], m: true, s: false },
          { c: ["To dry clean", "ISO 3175-1 to 4", "+/- 2%"], m: false, s: true },
          { c: ["Recovery of stretch (Mandatory on stretch fabric)", "ISO 14704-1", "Load 3 daN, 5 cycles elongation. Recovery time: 30 minutes, recovery 95%. Check for the maximum stretch level the elongation % result"], m: true, s: false }
        ]
      },
      {
        title: "COLOUR FASTNESS",
        headers: ["Test", "Test Method", "Raw denim - Colour change", "Raw denim - Colour staining", "Treated / coloured denim - Colour change", "Treated / coloured denim - Colour staining"],
        rows: [
          { c: ["To rubbing dry", "ISO 105-X12", "-", "3", "-", "3 / 4"], m: true, s: false },
          { c: ["To rubbing wet", "ISO 105-X12", "-", "-", "-", "2 / 3"], m: true, s: false },
          { c: ["To light", "ISO 105-B02", "3", "-", "3", "-"], m: true, s: false },
          { c: ["To washing", "ISO 105-C06", "3", "3", "3 / 4", "3 / 4"], m: true, s: false },
          { c: ["To dry cleaning (a)", "ISO 105-D01", "3 / 4", "3 / 4", "3 / 4", "3 / 4"], m: false, s: true },
          { c: ["To water", "ISO 105-E01", "3", "3", "3 / 4", "3 / 4"], m: true, s: false },
          { c: ["To perspiration (acid / alkaline) (b)", "ISO 105-E04", "3", "3", "3 / 4", "3 / 4"], m: false, s: true }
        ],
        note: "(a) Applicable for fabrics which stated to be dry cleaned\n(b) Mandatory for all fabrics, all colours with direct skin contact"
      },
      {
        title: "OTHERS",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["Flammability (c)", "16 CFR 1610", "Class 1"], m: false, s: true },
          { c: ["pH value", "ISO 3071", "Skin contact: 4.0 - 7.5\nNo skin contact: 4.0 - 9.0"], m: false, s: true },
          { c: ["Appearance after wash", "EN ISO 15487", "No visible major changes as requirement"], m: false, s: true }
        ],
        note: "(c) Specific for all fabrics, except: 1. Plain surface fabrics, regardless of fibre content, weighing 2.6 ounces (>=88 GSM) per square yard or more. 2. All fabrics (both plain surface and raised-fibre surface) regardless of weight, made entirely from any of the following fibres or entirely from a combination of the following fibres: acrylic, modacrylic, nylon, olefin (polyethylene, polypropylene), polyester and wool."
      }
    ]
  },
  {
    id: "3.3",
    name: "3.3 Denim - Product Test Parameters",
    standard: "ISO Standard",
    source: "G-Star Testing Parameters Manual - April 2024, Version 4.2 (pages 23-24)",
    sections: [
      {
        title: "PHYSICAL PROPERTIES",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["Weight", "EN 12127", "Max deviation 5%"], m: true, s: false },
          { c: ["Material composition", "ISO 1833 and AATCC20/20A", "Regulation (EU) No 1007/2011 & Textile and Wool Act (USA)"], m: true, s: false },
          { c: ["Tear strength (Elmendorf)", "ISO 13937-1", "GSM < 200: 1.8 daN\n200 - 270: 2.0 daN\n> 270: 2.4 daN\nOZ/Y < 6 / 6 - 8 / > 8"], m: true, s: false },
          { c: ["Tensile strength", "ISO 13934-2", "OZ/Y < 6: 15 daN\n6 - 8: 20 daN\n> 8: 25 daN"], m: true, s: false },
          { c: ["Seam slippage (3 mm)", "EN 13936-1", "Tight fit - OZ/Y < 6: 10 daN\n6 - 8: 12 daN\n> 8: 15 daN\nLoose fit - OZ/Y < 6: 10 daN\n6 - 8: 12 daN\n> 8: 15 daN"], m: true, s: false },
          { c: ["Pilling (Martindale)", "ISO 12945-2", "2.000 rev.\nAfter 125 revolutions 3-4\nAfter 500 revolutions 3-4\nAfter 1000 revolutions 3-4\nAfter 2000 revolutions 3-4"], m: true, s: false },
          { c: ["Abrasion (Martindale)", "ISO 12947-2 - Specimen breakdown", "Revolutions tops: 10.000 (-5%)\nRevolutions bottoms: 20.000 (-5%)"], m: true, s: false },
          { c: ["Abrasion (Martindale) - Raw Denim", "ISO 12947-2 - Specimen breakdown", "Revolutions tops: 10.000 (-5%)\nRevolutions bottoms: 20.000 (-5%)"], m: true, s: false },
          { c: ["Spirality", "ISO 16322-3", "5%"], m: true, s: false }
        ]
      },
      {
        title: "DIMENSIONAL STABILITY",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["To wash", "ISO 5077 + ISO 6330", "+/- 3%"], m: true, s: false },
          { c: ["To dry clean (only for fabrics which stated to be dry cleaned)", "ISO 3175-1 to 4", "+/- 2%"], m: false, s: true },
          { c: ["Recovery of stretch (Mandatory on stretch fabric)", "EN ISO 14704-1", "Load 3 daN, 5 cycles elongation. Recovery time: 30 minutes, recovery 95%. Check for the maximum stretch level the elongation % result"], m: false, s: true }
        ],
        note: "** We suggest testing on Hip, thigh and knee for stretch test"
      },
      {
        title: "COLOUR FASTNESS",
        headers: ["Test", "Test Method", "Raw denim - Colour change", "Raw denim - Colour staining", "Treated / coloured denim - Colour change", "Treated / coloured denim - Colour staining"],
        rows: [
          { c: ["To rubbing dry", "ISO 105-X12", "-", "3", "-", "3 / 4"], m: true, s: false },
          { c: ["To rubbing wet", "ISO 105-X12", "-", "2", "-", "2 / 3"], m: true, s: false },
          { c: ["To light", "ISO 105-B02", "3", "-", "3", "-"], m: true, s: false },
          { c: ["To ozone", "ISO 105-G03", "3", "-", "3", "-"], m: false, s: true },
          { c: ["To washing", "ISO 105-C06", "3", "3", "3 / 4", "3 / 4"], m: true, s: false },
          { c: ["To dry cleaning", "ISO 105-D01", "3 / 4", "3 / 4", "3 / 4", "3 / 4"], m: false, s: true },
          { c: ["To water", "ISO 105-E01", "3", "3", "3 / 4", "3 / 4"], m: true, s: false },
          { c: ["To perspiration (acid / alkaline) (a)", "ISO 105-E04", "3", "3", "3 / 4", "3 / 4"], m: false, s: true }
        ],
        note: "X* required only on garment dye / OD styles / light colours\n(a) Mandatory for all fabrics"
      },
      {
        title: "OTHERS",
        headers: ["Test", "Test Method", "Requirement"],
        rows: [
          { c: ["Tensile force - grab method on beltloops", "DIN EN ISO 13934-2", ">= 150N"], m: true, s: false },
          { c: ["Flammability (b)", "16 CFR 1610", "Class 1"], m: false, s: true },
          { c: ["pH value (a)", "ISO 3071", "Skin contact: 4.0 - 7.5\nNo skin contact: 4.0 - 9.0"], m: false, s: true },
          { c: ["Attachment strength - Snaps, rivets, jeans buttons, eyelets", "EN71", "Size > 6 mm: 90 N\nSize < 6 mm: 50 N"], m: true, s: false },
          { c: ["Appearance after wash (for washable products)", "EN ISO 15487", "Review after first and fifth wash (follow C&C label). No visible major changes as requirement (exception raw denim colour change 3)"], m: true, s: false }
        ],
        note: "(a) Mandatory for all fabrics\n(b) Specific for all fabrics, except: 1. Plain surface fabrics, regardless of fibre content, weighing 2.6 ounces (>=88 GSM) per square yard or more. 2. All fabrics (both plain surface and raised-fibre surface) regardless of weight, made entirely from any of the following fibres or entirely from a combination of the following fibres: acrylic, modacrylic, nylon, olefin (polyethylene, polypropylene), polyester and wool."
      }
    ]
  }
];

const GSTAR_PROTOCOL_NAMES = GSTAR_PROTOCOLS.map(function (p) { return p.name; });

/* v1.50.0: G-Star Test Groups / Parameters — G-Star Testing Parameters Manual (April 2024 - V4.2)
   এর ৪টি protocol থেকে derived — G-Star রিকোয়েস্টের Test Setup / Test Selection / Results-এ
   LS&Co TEST_GROUPS নয়, এগুলোই দেখাবে */
const GSTAR_TEST_GROUPS = (function () {
  const out = [];
  GSTAR_PROTOCOLS.forEach(function (p) {
    let n = 0;
    (p.sections || []).forEach(function (s) { n += (s.rows || []).length; });
    out.push({ name: p.name, params: n, method: p.standard || "ISO Standard" });
  });
  return out;
})();
const GSTAR_TEST_PARAMS = (function () {
  const out = {};
  GSTAR_PROTOCOLS.forEach(function (p) {
    const rows = [];
    (p.sections || []).forEach(function (s) {
      (s.rows || []).forEach(function (r) {
        rows.push({ p: r.c[0], ref: r.c[1] || "", cond: "", limit: r.c[2] || "-", rl: "N/A" });
      });
    });
    out[p.name] = rows;
  });
  return out;
})();

/* v1.46.0: Division-ভিত্তিক অপশন — Division হিসেবে G-Star Raw সিলেক্ট করলে Program, Specification,
   Category, Sub-Brand সব জাগায় G-Star related মান আসবে (LS&Co মান নয়) */
const GSTAR_PROGRAMS = ["G-Star Testing Parameters (April 2024 - V4.2)"];
const GSTAR_SPECIFICATIONS = ["Non Denim Woven", "Denim"];
const GSTAR_CATEGORIES = ["Non Denim Woven", "Denim"];
const GSTAR_SUB_BRANDS = ["G-Star Raw"];
const GSTAR_FABRIC_NATURES = ["Non-denim", "Denim", "Corduroy"];

const TEST_PKG_COMPONENTS = ["Bettany WB"];

/* ===== Test Package (Select Test Packages modal — LS&Co reference) ===== */
const TP_PLANS = [
  "LS&Co Physical Testing (February 2026) [1.11.0]",
  "LS&Co Performance and RSL Testing (February 2026) [2.1.0]"
];
const TP_SPECS = [
  "Accessories [1.0]",
  "Fabric/Development [1.0]",
  "Fabric/Development, OEKO TEX 100 Mill [1.0]",
  "Fabric/Production [1.0]",
  "Fabric/Production, FOP/FOS [1.0]",
  "Garment/Development [1.0]",
  "Garment/Development, OEKO TEX 100 Mill [1.0]",
  "Garment/Production [1.0]"
];
function tpTypesFor(spec) {
  const s = (spec || "").toLowerCase();
  if (s.indexOf("garment") === 0) return ["Finished Product"];
  if (s.indexOf("fabric") === 0) return ["Fabric"];
  if (s.indexOf("accessories") === 0) return ["Accessories"];
  return [];
}
const TP_CATEGORIES = [
  "Corduroy & Velveteen", "Denim", "Knits & Sweaters", "Knits & Sweaters (BY)",
  "Leather Garments", "Lightweight Woven Non-Denim", "Outerwear",
  "Womens Stretch Denim", "Woven Non-Denim"
];
const TP_WEIGHTS = [
  "< 2.6 oz/yd2", "2.6 - 3.4 oz/yd2", "3.5 - 5.9 oz/yd2", "6.0 - 7.9 oz/yd2",
  "8.0 - 9.9 oz/yd2", "10.0 - 11.4 oz/yd2", "11.5 - 12.9 oz/yd2", "13.0+ oz/yd2"
];
const TP_FINISHES = [
  "Bleach & Local Abrasion", "Destructed", "Destructed with Bleach & Local Abrasion",
  "Others", "Rigid", "Rinse"
];

const TEST_GROUPS = [
  { name: "Acidic and Alkaline Substances", params: 2, method: "ISO 3071" },
  { name: "Alkylphenol (AP) and Alkylphenol Ethoxylates (APEOs), including all isomers", params: 8, method: "AP: EN ISO 21084:2019; APEO: EN ISO 18254-1:2016 with determination of APEO using LC/MS or LC/MS/MS; Down materials (China only): GB/T 23322-2018" },
  { name: "Azo-amines and Arylamine salts", params: 28, method: "EN ISO 14362-1:2017 and p-Aminoazobenzene: EN ISO 14362-3:2017; For Leather Only, EN ISO 17234-1:2020 and p-Aminoazobenzene: EN ISO 17234-2:2011" },
  { name: "Beltloop Attachment Strength", params: 20, method: "LS&Co. 11" },
  { name: "Bisphenols", params: 9, method: "Extraction using 1 g sample/20 ml THF, sonication for 60 minutes at 60 \u00b0C; analysis with LC/MS; For Leather, EN ISO 11936:2023" },
  { name: "CF Crocking", params: 2, method: "AATCC 8" },
  { name: "CF Dry Cleaning", params: 2, method: "AATCC 158 or Commercial Dry Clean" },
  { name: "CF Home Laundering", params: 4, method: "LS&Co. 23A, Appendix 12" },
  { name: "CF Laundering", params: 1, method: "AATCC 61-2A" },
  { name: "CF Light", params: 2, method: "AATCC 16 (Option 3), 20 AFU" },
  { name: "CF Ozone", params: 1, method: "LS&Co. 37" },
  { name: "CF Perspiration - Acid & Alkaline", params: 42, method: "ISO 105-E04" },
  { name: "CF Rubbing", params: 10, method: "ISO 105-X12" },
  { name: "CF Washing", params: 42, method: "ISO 105-C10 A(1)" },
  { name: "CF Water", params: 21, method: "ISO 105-E01" },
  { name: "Chlorinated Paraffins", params: 2, method: "Leather: ISO 18219-1:2021 (SCCP), ISO 18219-2:2021 (MCCP); ISO 22818:2021 (SCCP + MCCP)" },
  { name: "Chlorophenols", params: 10, method: "EN 17134-2:2023" },
  { name: "Diisocyanates", params: 12, method: "Analysis of free isocyanates: Solvent extraction / HPLC; Analysis of releasable (blocked) isocyanates: Solvent extraction / GC-MS with injector block temperature at 300\u00b0C, confirmation at 180\u00b0C" },
  { name: "Dimensional Stability - Dry Clean", params: 54, method: "AATCC 158 or Commercial Dry Clean; LS&Co. 23A; Leather Garments: Professional Leather Clean" },
  { name: "Dimensional Stability - Laundering", params: 54, method: "LS&Co. 23A Appendix 12" },
  { name: "Fabric Weight", params: 1, method: "LS&Co. 21" },
  { name: "Fiber Content", params: 23, method: "AATCC 20/20A" },
  { name: "Flammability (CPSC), Fabric Exemption (plain surface)", params: 1, method: "16 CFR 1610" },
  { name: "Flammability (CPSC), Fiber Content Exemption", params: 1, method: "16 CFR 1610" },
  { name: "Flammability (CPSC & LS&Co.)", params: 44, method: "16 CFR 1610" },
  { name: "Flammability (LS&Co.)", params: 44, method: "16 CFR 1610" },
  { name: "Formaldehyde", params: 2, method: "LS&Co. 51: JIS L 1041-B or ISO 14184-1; Leather: ISO 17226-1" },
  { name: "Garment Appearance after Cleaning", params: 108, method: "LS&Co. 23A, Appendix 12" },
  { name: "Growth", params: 3, method: "ASTM D3107 (modified)" },
  { name: "Heavy Metals, Extractable", params: 12, method: "EN ISO 16711-2:2016" },
  { name: "Heavy Metals, Total", params: 2, method: "All materials except leather, EN 16711-1:2016; Leather, EN ISO 17072-2:2022" },
  { name: "Launder Condition", params: 1, method: "Lab Reported" },
  { name: "Odor", params: 1, method: "GB 18401 Section 6.7" },
  { name: "Organic Fluorine", params: 1, method: "EN 14582:2016 or ASTM D7539:2023 or EN 17813:2023" },
  { name: "Organotins", params: 18, method: "ISO 16719:2025 or EN ISO 22744-1:2020" },
  { name: "Per- and Polyfluoroalkyl Substances (PFAS)", params: 76, method: "Extraction with an organic solvent, GC-MS and LC-MS. Based on EN ISO 23702-1:2023 (leather) or EN 17681-1:2025 (textile) or EN ISO 23702-1:2023 using THF extraction followed by methanol precipitation (polymer)" },
  { name: "Phthalates", params: 27, method: "CPSC-CH-C1001-09.4 GC-MS; confirmation by using HPLC-MS" },
  { name: "Pilling", params: 4, method: "BS EN ISO 12945-1 (18,000 Cycles)" },
  { name: "Print/Embellishment Durability", params: 3, method: "LS&Co. 23, Appendix 12" },
  { name: "Seam Slippage", params: 12, method: "ASTM D1683" },
  { name: "Seam Strength", params: 29, method: "ASTM D1683" },
  { name: "Seam Twist", params: 12, method: "LS&Co. 23, Appendix 12" },
  { name: "Stretch", params: 3, method: "ASTM D3107 (modified)" },
  { name: "Tear Strength", params: 10, method: "ASTM D1424 (modified)" },
  { name: "Tensile Strength", params: 10, method: "ASTM D5034 (modified)" }
];
