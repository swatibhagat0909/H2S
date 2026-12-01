"use strict";

const clusters = [
  {
    id: "water-supply",
    title: "पेयजल आपूर्ति में रुकावट",
    service: "ग्रामीण पेयजल सेवा",
    department: "लोक स्वास्थ्य यांत्रिकी",
    enTitle: "Disruptions in drinking water supply",
    enService: "Rural drinking water service",
    enDepartment: "Public Health Engineering",
    trend: "+28%",
    period: "पिछले 30 दिन बनाम पिछली अवधि",
    enPeriod: "Last 30 days vs. previous period",
    complaints: 184,
    repeatRate: 31,
    confidence: 86,
    hypothesis: "चुने गए क्षेत्रों में पंप/लाइन रखरखाव या शिकायत के बाद follow-up में देरी संभावित योगदानकर्ता हो सकती है। यह केवल समीक्षा योग्य परिकल्पना है।",
    enHypothesis: "Pump or pipeline maintenance and delayed follow-up after a complaint may be contributing factors in these areas. This is a hypothesis for review, not a confirmed cause.",
    evidence: "“तीन दिन से नल में पानी नहीं आ रहा, पहले भी शिकायत की थी।”",
    enEvidence: "“There has been no water from the tap for three days; I had complained about this before too.”",
    districts: [
      { name: "जबलपुर", count: 72 },
      { name: "रीवा", count: 58 },
      { name: "सागर", count: 54 }
    ],
    review: "review"
  },
  {
    id: "certificate-delay",
    title: "प्रमाण-पत्र जारी होने में देरी",
    service: "लोक सेवा केंद्र",
    department: "लोक सेवा प्रबंधन",
    enTitle: "Delays in certificate issuance",
    enService: "Public Service Centre",
    enDepartment: "Public Service Management",
    trend: "+17%",
    period: "पिछले 30 दिन बनाम पिछली अवधि",
    enPeriod: "Last 30 days vs. previous period",
    complaints: 126,
    repeatRate: 24,
    confidence: 79,
    hypothesis: "सत्यापन या आवेदन की स्थिति के बारे में आवेदक को सूचना मिलने में देरी एक संभावित कारण हो सकती है। विभागीय प्रक्रिया से पुष्टि आवश्यक है।",
    enHypothesis: "A delay in notifying applicants about verification or application status may be a contributing factor. The department should validate this against its process.",
    evidence: "“आवेदन जमा किए कई दिन हो गए, स्थिति की जानकारी नहीं मिली।”",
    enEvidence: "“It has been several days since I submitted the application, but I have not received a status update.”",
    districts: [
      { name: "सागर", count: 51 },
      { name: "जबलपुर", count: 43 },
      { name: "रीवा", count: 32 }
    ],
    review: "review"
  },
  {
    id: "pension-payment",
    title: "पेंशन भुगतान की स्थिति स्पष्ट नहीं",
    service: "सामाजिक सुरक्षा पेंशन",
    department: "सामाजिक न्याय",
    enTitle: "Unclear pension payment status",
    enService: "Social Security Pension",
    enDepartment: "Social Justice",
    trend: "+9%",
    period: "पिछले 30 दिन बनाम पिछली अवधि",
    enPeriod: "Last 30 days vs. previous period",
    complaints: 93,
    repeatRate: 18,
    confidence: 72,
    hypothesis: "भुगतान स्थिति और लंबित सत्यापन की जानकारी के बीच अंतर शिकायतों में योगदान दे सकता है। व्यक्तिगत भुगतान मामलों की पहचान या निर्णय इस डेमो में नहीं किया जाता।",
    enHypothesis: "A gap between payment-status information and pending verification updates may contribute to complaints. This demo does not identify or make decisions on individual payment cases.",
    evidence: "“इस महीने की पेंशन नहीं आई, कारण पता नहीं चल रहा।”",
    enEvidence: "“My pension has not arrived this month, and I cannot find out why.”",
    districts: [
      { name: "रीवा", count: 39 },
      { name: "सागर", count: 31 },
      { name: "जबलपुर", count: 23 }
    ],
    review: "review"
  }
];

const translations = {
  hi: {
    brandSubtitle: "CM Helpline 181 · सेवा सुधार डैशबोर्ड",
    role: "विभागीय अधिकारी", eyebrow: "सेवा वितरण · पैटर्न से रोकथाम तक",
    pageTitle: "शिकायतों के पीछे की समस्या पहचानें",
    pageLede: "बार-बार आने वाले मुद्दों की समीक्षा करें और रोकथाम की कार्रवाई ट्रैक करें। सभी उदाहरण काल्पनिक हैं।",
    demoEnvironment: "डेमो वातावरण · कोई लाइव डेटा नहीं", demoData: "डेमो डेटा",
    filters: "दृश्य फ़िल्टर", district: "जिला", allDistricts: "सभी जिले",
    department: "विभाग", allDepartments: "सभी विभाग", resetFilters: "फ़िल्टर साफ़ करें",
    districtFilter: "जिले के अनुसार फ़िल्टर", departmentFilter: "विभाग के अनुसार फ़िल्टर",
    keyMetrics: "मुख्य संकेतक", kpiPatterns: "समीक्षा योग्य पैटर्न",
    currentFilter: "वर्तमान फ़िल्टर में", kpiComplaints: "संबंधित शिकायतें",
    demoRecords: "डेमो रिकॉर्ड का कुल", kpiRepeat: "पुनरावृत्ति संकेत",
    estimatedRate: "समीक्षा हेतु अनुमानित दर", kpiActions: "खुली रोकथाम कार्रवाई",
    demoSession: "इस डेमो सत्र में", emergingPatterns: "उभरते पैटर्न",
    selectPattern: "क्लस्टर चुनकर उसका विवरण देखें", noPatterns: "इन फ़िल्टरों के लिए कोई पैटर्न नहीं मिला।",
    humanReview: "मानव समीक्षा आवश्यक", patternDetails: "पैटर्न विवरण",
    actionTracker: "रोकथाम कार्रवाई ट्रैकर",
    actionTrackerDescription: "कार्रवाई विभागीय अधिकारी द्वारा तय और दर्ज की जाती है",
    actionLabel: "प्रस्तावित कार्रवाई", actionPlaceholder: "उदाहरण: लंबित सत्यापन प्रक्रिया की समीक्षा",
    ownerLabel: "जिम्मेदार इकाई", ownerPlaceholder: "उदाहरण: जिला सेवा नोडल अधिकारी",
    dueDate: "लक्ष्य तारीख", addAction: "कार्रवाई जोड़ें",
    columnPattern: "पैटर्न", columnAction: "रोकथाम कार्रवाई", columnOwner: "जिम्मेदार इकाई",
    columnDue: "लक्ष्य तारीख", columnStatus: "स्थिति", columnUpdate: "अपडेट",
    noActions: "अभी कोई कार्रवाई दर्ज नहीं है। ऊपर फ़ॉर्म से कार्रवाई जोड़ें।",
    disclaimer: "जिम्मेदार उपयोग: यह केवल कृत्रिम डेटा वाला UI prototype है। यह मूल कारण सिद्ध नहीं करता और किसी शिकायत या व्यक्ति के विरुद्ध निर्णय नहीं लेता। वास्तविक उपयोग से पहले विभागीय डेटा अनुमति, पहचान हटाना, भूमिका-आधारित पहुँच, audit और सुरक्षा समीक्षा अनिवार्य है।",
    patternCount: (count) => `${count} शिकायतें`,
    review: "समीक्षा बाकी", accepted: "समीक्षित", rejected: "अस्वीकृत",
    noDetail: "बाएँ से कोई दूसरा पैटर्न चुनें या फ़िल्टर बदलें।",
    modelSignal: (value) => `मॉडल संकेत ${value}%`,
    complaints: "शिकायतें", repeatSignal: "repeat संकेत", change: "बदलाव",
    hypothesis: "संभावित कारण · पुष्टि आवश्यक", syntheticExample: "सिंथेटिक उदाहरण",
    districtComplaints: "क्षेत्रवार शिकायतें", recordedReview: "समीक्षा दर्ज है",
    acceptPattern: "पैटर्न स्वीकार करें", recordedRejection: "अस्वीकृति दर्ज है",
    rejectPattern: "पैटर्न अस्वीकार करें",
    reviewNote: "यह समीक्षा केवल इस ब्राउज़र सत्र में रहती है; अभी कोई backend या विभागीय रिकॉर्ड नहीं जुड़ा है।",
    actionStatusLabel: (title) => `${title} की स्थिति`,
    planned: "योजना", inProgress: "प्रगति में", done: "पूर्ण", closed: "बंद", open: "खुला",
    missingFields: "कृपया कार्रवाई, जिम्मेदार इकाई और लक्ष्य तारीख भरें।",
    actionAdded: "डेमो कार्रवाई इस सत्र के लिए जोड़ दी गई।"
  },
  en: {
    brandSubtitle: "CM Helpline 181 · Service Improvement Dashboard",
    role: "Department Officer", eyebrow: "Service delivery · From patterns to prevention",
    pageTitle: "Find the service issues behind complaints",
    pageLede: "Review recurring issues and track preventive actions. All examples are fictional.",
    demoEnvironment: "Demo environment · No live data", demoData: "Demo data",
    filters: "Dashboard filters", district: "District", allDistricts: "All districts",
    department: "Department", allDepartments: "All departments", resetFilters: "Clear filters",
    districtFilter: "Filter by district", departmentFilter: "Filter by department",
    keyMetrics: "Key indicators", kpiPatterns: "Patterns for review",
    currentFilter: "Within current filters", kpiComplaints: "Related complaints",
    demoRecords: "Total in demo records", kpiRepeat: "Repeat signal",
    estimatedRate: "Estimated rate for review", kpiActions: "Open preventive actions",
    demoSession: "In this demo session", emergingPatterns: "Emerging patterns",
    selectPattern: "Select a cluster to view details", noPatterns: "No patterns found for these filters.",
    humanReview: "Human review required", patternDetails: "Pattern details",
    actionTracker: "Preventive action tracker",
    actionTrackerDescription: "Actions are chosen and recorded by department officers",
    actionLabel: "Proposed action", actionPlaceholder: "e.g. Review the pending verification process",
    ownerLabel: "Responsible unit", ownerPlaceholder: "e.g. District service nodal officer",
    dueDate: "Target date", addAction: "Add action",
    columnPattern: "Pattern", columnAction: "Preventive action", columnOwner: "Responsible unit",
    columnDue: "Target date", columnStatus: "Status", columnUpdate: "Update",
    noActions: "No actions recorded yet. Add one using the form above.",
    disclaimer: "Responsible use: This is a UI prototype with synthetic data only. It does not establish root causes or make decisions about complaints or people. Departmental data approval, de-identification, role-based access, audit logging, and security review are required before real-world use.",
    patternCount: (count) => `${count} complaints`,
    review: "Needs review", accepted: "Reviewed", rejected: "Rejected",
    noDetail: "Select another pattern on the left or change the filters.",
    modelSignal: (value) => `Model signal ${value}%`,
    complaints: "Complaints", repeatSignal: "Repeat signal", change: "Change",
    hypothesis: "Possible cause · Validation required", syntheticExample: "Synthetic example",
    districtComplaints: "Complaints by district", recordedReview: "Review recorded",
    acceptPattern: "Accept pattern", recordedRejection: "Rejection recorded",
    rejectPattern: "Reject pattern",
    reviewNote: "This review exists only in this browser session; no backend or departmental records are connected.",
    actionStatusLabel: (title) => `Status for ${title}`,
    planned: "Planned", inProgress: "In progress", done: "Complete", closed: "Closed", open: "Open",
    missingFields: "Please enter an action, responsible unit, and target date.",
    actionAdded: "Demo action added for this session."
  }
};
const districtNames = {
  "जबलपुर": "Jabalpur",
  "रीवा": "Rewa",
  "सागर": "Sagar"
};
let language = "hi";
const actions = [];
let selectedClusterId = clusters[0].id;

const districtFilter = document.getElementById("district-filter");
const departmentFilter = document.getElementById("department-filter");
const patternList = document.getElementById("pattern-list");
const detail = document.getElementById("cluster-detail");
const form = document.getElementById("action-form");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function t(key, ...args) {
  const value = translations[language][key];
  return typeof value === "function" ? value(...args) : value;
}

function localizedCluster(cluster, field) {
  if (language === "en") {
    const englishField = `en${field.charAt(0).toUpperCase()}${field.slice(1)}`;
    return cluster[englishField];
  }
  return cluster[field];
}

function applyLanguage() {
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  const toggle = document.getElementById("language-toggle");
  toggle.textContent = language === "hi" ? "English" : "हिंदी";
  toggle.setAttribute("aria-label", language === "hi" ? "Switch to English" : "हिंदी में बदलें");
  document.querySelector(".avatar").textContent = language === "hi" ? "अ" : "O";
  populateFilters();
}

function addOptions(select, values, labelForValue) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = labelForValue(value);
    select.appendChild(option);
  });
}

function populateFilters() {
  const districtValue = districtFilter.value || "all";
  const departmentValue = departmentFilter.value || "all";
  const districts = [...new Set(clusters.flatMap((cluster) => cluster.districts.map((district) => district.name)))].sort();
  const departments = [...new Set(clusters.map((cluster) => cluster.department))].sort();

  districtFilter.replaceChildren();
  const allDistricts = document.createElement("option");
  allDistricts.value = "all";
  allDistricts.textContent = t("allDistricts");
  districtFilter.appendChild(allDistricts);
  addOptions(districtFilter, districts, (name) => language === "en" ? districtNames[name] : name);

  departmentFilter.replaceChildren();
  const allDepartments = document.createElement("option");
  allDepartments.value = "all";
  allDepartments.textContent = t("allDepartments");
  departmentFilter.appendChild(allDepartments);
  addOptions(departmentFilter, departments, (name) => {
    const cluster = clusters.find((item) => item.department === name);
    return localizedCluster(cluster, "department");
  });
  districtFilter.value = districts.includes(districtValue) ? districtValue : "all";
  departmentFilter.value = departments.includes(departmentValue) ? departmentValue : "all";
}

function filteredClusters() {
  return clusters.filter((cluster) => {
    const districtMatches = districtFilter.value === "all" ||
      cluster.districts.some((district) => district.name === districtFilter.value);
    const departmentMatches = departmentFilter.value === "all" ||
      cluster.department === departmentFilter.value;
    return districtMatches && departmentMatches;
  });
}

function createTag(text, className) {
  return makeElement("span", `tag ${className || ""}`.trim(), text);
}

function renderPatternList(list) {
  patternList.replaceChildren();
  document.getElementById("pattern-count").textContent = String(list.length);
  document.getElementById("empty-patterns").classList.toggle("hidden", list.length !== 0);

  list.forEach((cluster) => {
    const button = makeElement("button", `pattern-item${cluster.id === selectedClusterId ? " selected" : ""}`);
    button.type = "button";
    button.setAttribute("aria-pressed", String(cluster.id === selectedClusterId));
    button.addEventListener("click", () => {
      selectedClusterId = cluster.id;
      render();
    });

    const titleRow = makeElement("div", "pattern-title-row");
    titleRow.append(makeElement("strong", "", localizedCluster(cluster, "title")), makeElement("span", "trend", cluster.trend));
    const meta = makeElement("div", "pattern-meta", `${localizedCluster(cluster, "service")} · ${localizedCluster(cluster, "department")}`);
    const bottom = makeElement("div", "pattern-bottom");
    bottom.append(createTag(t("patternCount", cluster.complaints)), createTag(t(cluster.review), cluster.review));
    button.append(titleRow, meta, bottom);
    patternList.appendChild(button);
  });
}

function appendDetailStat(parent, label, value) {
  const box = makeElement("div", "detail-stat");
  box.append(makeElement("span", "", label), makeElement("strong", "", value));
  parent.appendChild(box);
}

function renderDetails(cluster) {
  detail.replaceChildren();
  const confidence = document.getElementById("confidence");
  confidence.classList.toggle("visible", Boolean(cluster));

  if (!cluster) {
    confidence.textContent = "";
    detail.appendChild(makeElement("p", "empty-state", t("noDetail")));
    document.getElementById("detail-heading").textContent = t("patternDetails");
    return;
  }

  confidence.textContent = t("modelSignal", cluster.confidence);
  document.getElementById("detail-heading").textContent = t("patternDetails");
  const body = makeElement("div", "detail-body");
  body.append(makeElement("h3", "detail-title", localizedCluster(cluster, "title")));
  body.append(makeElement("p", "detail-subtitle", `${localizedCluster(cluster, "service")} · ${localizedCluster(cluster, "department")} · ${localizedCluster(cluster, "period")}`));

  const stats = makeElement("div", "detail-stats");
  appendDetailStat(stats, t("complaints"), String(cluster.complaints));
  appendDetailStat(stats, t("repeatSignal"), `${cluster.repeatRate}%`);
  appendDetailStat(stats, t("change"), cluster.trend);
  body.appendChild(stats);

  const hypothesis = makeElement("div", "insight-box");
  hypothesis.append(makeElement("span", "hypothesis-label", t("hypothesis")));
  hypothesis.append(makeElement("p", "", localizedCluster(cluster, "hypothesis")));
  body.appendChild(hypothesis);

  const evidence = makeElement("div", "insight-box");
  evidence.append(makeElement("h3", "", t("syntheticExample")));
  evidence.append(makeElement("p", "evidence-quote", localizedCluster(cluster, "evidence")));
  body.appendChild(evidence);

  const districtHeading = makeElement("h3", "", t("districtComplaints"));
  districtHeading.style.fontSize = "11px";
  districtHeading.style.margin = "0";
  body.appendChild(districtHeading);
  const bars = makeElement("div", "district-bars");
  const maxCount = Math.max(...cluster.districts.map((district) => district.count));
  cluster.districts.forEach((district) => {
    if (districtFilter.value !== "all" && district.name !== districtFilter.value) return;
    const row = makeElement("div", "district-bar-row");
    const track = makeElement("div", "bar-track");
    const fill = makeElement("div", "bar-fill");
    fill.style.width = `${Math.max(4, (district.count / maxCount) * 100)}%`;
    track.appendChild(fill);
    row.append(makeElement("span", "", language === "en" ? districtNames[district.name] : district.name), track, makeElement("strong", "", String(district.count)));
    bars.appendChild(row);
  });
  body.appendChild(bars);

  const actionsRow = makeElement("div", "review-actions");
  const accept = makeElement("button", "primary-button", cluster.review === "accepted" ? t("recordedReview") : t("acceptPattern"));
  accept.type = "button";
  accept.disabled = cluster.review === "accepted";
  accept.addEventListener("click", () => setReview(cluster.id, "accepted"));
  const reject = makeElement("button", "reject-button", cluster.review === "rejected" ? t("recordedRejection") : t("rejectPattern"));
  reject.type = "button";
  reject.disabled = cluster.review === "rejected";
  reject.addEventListener("click", () => setReview(cluster.id, "rejected"));
  actionsRow.append(accept, reject);
  body.appendChild(actionsRow);
  body.appendChild(makeElement("p", "review-note", t("reviewNote")));
  detail.appendChild(body);
}

function setReview(clusterId, status) {
  const cluster = clusters.find((item) => item.id === clusterId);
  if (!cluster) return;
  cluster.review = status;
  render();
}

function renderActions() {
  const rows = document.getElementById("action-rows");
  rows.replaceChildren();
  document.getElementById("action-count").textContent = String(actions.length);
  document.getElementById("kpi-actions").textContent = String(actions.filter((action) => action.status !== "done").length);
  document.getElementById("empty-actions").classList.toggle("hidden", actions.length !== 0);

  actions.forEach((action) => {
    const row = document.createElement("tr");
    const cluster = clusters.find((item) => item.id === action.clusterId);
    const values = [cluster ? localizedCluster(cluster, "title") : "", action.title, action.owner, action.due];
    values.forEach((value) => row.appendChild(makeElement("td", "", value)));

    const statusCell = document.createElement("td");
    const statusSelect = makeElement("select", "status-select");
    statusSelect.setAttribute("aria-label", t("actionStatusLabel", action.title));
    const statuses = [
      { value: "planned", label: t("planned") },
      { value: "in-progress", label: t("inProgress") },
      { value: "done", label: t("done") }
    ];
    statuses.forEach((status) => {
      const option = document.createElement("option");
      option.value = status.value;
      option.textContent = status.label;
      option.selected = status.value === action.status;
      statusSelect.appendChild(option);
    });
    statusSelect.addEventListener("change", () => {
      action.status = statusSelect.value;
      renderActions();
    });
    statusCell.appendChild(statusSelect);
    row.appendChild(statusCell);

    const updateCell = document.createElement("td");
    updateCell.textContent = action.status === "done" ? t("closed") : t("open");
    row.appendChild(updateCell);
    rows.appendChild(row);
  });
}

function renderMetrics(list) {
  const complaintTotal = list.reduce((sum, cluster) => sum + cluster.complaints, 0);
  const repeatCount = list.reduce((sum, cluster) => sum + Math.round(cluster.complaints * cluster.repeatRate / 100), 0);
  const totalCount = list.reduce((sum, cluster) => sum + cluster.complaints, 0);
  document.getElementById("kpi-patterns").textContent = String(list.length);
  document.getElementById("kpi-complaints").textContent = String(complaintTotal);
  document.getElementById("kpi-repeat").textContent = totalCount ? `${Math.round(repeatCount * 100 / totalCount)}%` : "—";
}

function render() {
  const list = filteredClusters();
  if (!list.some((cluster) => cluster.id === selectedClusterId)) {
    selectedClusterId = list.length ? list[0].id : "";
  }
  renderPatternList(list);
  renderDetails(list.find((cluster) => cluster.id === selectedClusterId));
  renderMetrics(list);
  renderActions();
}

districtFilter.addEventListener("change", render);
departmentFilter.addEventListener("change", render);
document.getElementById("reset-filters").addEventListener("click", () => {
  districtFilter.value = "all";
  departmentFilter.value = "all";
  render();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const cluster = clusters.find((item) => item.id === selectedClusterId);
  const title = document.getElementById("action-title").value.trim();
  const owner = document.getElementById("action-owner").value.trim();
  const due = document.getElementById("action-due").value;
  const message = document.getElementById("form-message");

  if (!cluster || !title || !owner || !due) {
    message.textContent = t("missingFields");
    return;
  }

  actions.unshift({
    clusterId: cluster.id,
    title,
    owner,
    due,
    status: "planned"
  });
  form.reset();
  message.textContent = t("actionAdded");
  renderActions();
});

document.getElementById("language-toggle").addEventListener("click", () => {
  language = language === "hi" ? "en" : "hi";
  applyLanguage();
  render();
});

applyLanguage();
populateFilters();
render();
