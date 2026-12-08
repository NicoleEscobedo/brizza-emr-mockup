/* v1.2 only: Providers tab and cards, provider block on notes, surgical appointments with resources, OR board.
   Static sample data, kept out of BRIZZA.STAFF so the Current look is untouched. No network. */
(function () {
  "use strict";
  var doc = document;
  var LS = window.LookSurgical = {};
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function B() { return window.BRIZZA || {}; }
  function store() { return B().store || { patients: [], appointments: [], invoices: [], quotes: [] }; }

  /* ---------- people (sample) ---------- */
  var SAMPLE = " · SAMPLE";
  var PEOPLE = [
    { id: "rossi", name: "Dr. Valentina Rossi, MD", short: "Dr. Valentina Rossi", role: "MD / Admin", title: "Owner · face only", cred: "MD", kind: "surgeon", specialty: "Facial aesthetics and plastic surgery (face only)", taxonomy: "208200000X · Plastic Surgery", npi: "0000000001", dea: "XX0000000", license: "NY-SAMPLE-000001", board: "Board certified (sample)", office: "Manhattan Clinic", phone: "(212) 555-0101", fax: "(212) 555-0191", email: "valentina.rossi@brizza.example", locations: ["Manhattan Clinic", "Brizza Surgery Center"], schedule: "Mon–Fri 10:00 a.m.–6:00 p.m.; surgery Fridays", procedures: "Face: neuromodulators, fillers, dissolve, blepharoplasty, facelift", supervises: "Medical director", privileges: "Brizza Surgery Center (sample)", start: "2024-01-08", languages: "English, Italian" },
    { id: "laurent", name: "Dr. Nadia Laurent, MD", short: "Dr. Nadia Laurent", role: "Surgeon", title: "Plastic surgeon", cred: "MD", kind: "surgeon", specialty: "Plastic surgery: breast, body and face", taxonomy: "208200000X · Plastic Surgery", npi: "0000000002", dea: "XX0000000", license: "NY-SAMPLE-000002", board: "Board certified (sample)", office: "Brizza Surgery Center", phone: "(212) 555-0102", fax: "(212) 555-0192", email: "nadia.laurent@brizza.example", locations: ["Brizza Surgery Center", "Manhattan Clinic"], schedule: "Surgery Tue and Thu 10:00 a.m.–6:00 p.m.", procedures: "Breast augmentation, lift and reduction; abdominoplasty; liposuction; face", supervises: "Surgical PA and CRNA", privileges: "Brizza Surgery Center (sample)", start: "2026-01-12", languages: "English, French" },
    { id: "kwan", name: "Dr. Ethan Kwan, MD", short: "Dr. Ethan Kwan", role: "Surgeon", title: "Plastic surgeon", cred: "MD", kind: "surgeon", specialty: "Plastic surgery: breast, body and face", taxonomy: "208200000X · Plastic Surgery", npi: "0000000003", dea: "XX0000000", license: "NY-SAMPLE-000003", board: "Board certified (sample)", office: "Brizza Surgery Center", phone: "(212) 555-0103", fax: "(212) 555-0193", email: "ethan.kwan@brizza.example", locations: ["Brizza Surgery Center", "Manhattan Clinic"], schedule: "Surgery Mon and Wed 10:00 a.m.–6:00 p.m.", procedures: "Breast, body and face procedures; fat transfer; rhinoplasty", supervises: "Surgical PA and CRNA", privileges: "Brizza Surgery Center (sample)", start: "2026-01-12", languages: "English, Mandarin" },
    { id: "costa", name: "Alessia Costa, NP", short: "Alessia Costa", role: "NP Injector", title: "Injector", cred: "NP", kind: "assist", specialty: "Injectables; minor in-office procedures; assists in the OR", taxonomy: "363L00000X · Nurse Practitioner", npi: "0000000004", dea: "XX0000000", license: "NY-SAMPLE-000004", board: "National certification (sample)", office: "Manhattan Clinic", phone: "(212) 555-0104", fax: "(212) 555-0194", email: "alessia.costa@brizza.example", locations: ["Manhattan Clinic", "Brizza Surgery Center"], schedule: "Mon–Fri 10:00 a.m.–6:00 p.m.", procedures: "Neuromodulators, fillers, consultations, minor procedures", supervises: "Collaborating physician: Dr. Valentina Rossi", privileges: "Brizza Surgery Center (sample)", start: "2024-03-04", languages: "English" },
    { id: "bennett", name: "Zara Bennett, PA-C", short: "Zara Bennett", role: "Surgical PA", title: "Surgical PA", cred: "PA-C", kind: "assist", specialty: "Surgical physician assistant: assists in surgery and sees post-op visits", taxonomy: "363AS0400X · Physician Assistant, Surgical", npi: "0000000005", dea: "XX0000000", license: "NY-SAMPLE-000005", board: "National certification (sample)", office: "Brizza Surgery Center", phone: "(212) 555-0105", fax: "(212) 555-0195", email: "zara.bennett@brizza.example", locations: ["Brizza Surgery Center", "Manhattan Clinic"], schedule: "Mon–Fri 10:00 a.m.–6:00 p.m.", procedures: "First assist; post-op visits; wound care", supervises: "Supervising physician: Dr. Nadia Laurent", privileges: "Brizza Surgery Center (sample)", start: "2026-02-02", languages: "English, Spanish" },
    { id: "jensen", name: "Omar Jensen, CRNA", short: "Omar Jensen", role: "Nurse anesthetist", title: "Nurse anesthetist", cred: "CRNA", kind: "crna", specialty: "Anesthesia: general, and IV sedation with local", taxonomy: "367500000X · Nurse Anesthetist, Certified Registered", npi: "0000000006", dea: "XX0000000", license: "NY-SAMPLE-000006", board: "National certification (sample)", office: "Brizza Surgery Center", phone: "(212) 555-0106", fax: "(212) 555-0196", email: "omar.jensen@brizza.example", locations: ["Brizza Surgery Center"], schedule: "Surgery days 10:00 a.m.–7:00 p.m.", procedures: "General anesthesia; IV sedation with local", supervises: "Supervising surgeon on each case", privileges: "Brizza Surgery Center (sample)", start: "2026-02-02", languages: "English" },
    { id: "patel", name: "Mia Patel, RN", short: "Mia Patel", role: "Circulating nurse", title: "Circulating nurse", cred: "RN", kind: "rn", specialty: "Circulating nurse; recovery", taxonomy: "163W00000X · Registered Nurse", npi: "Not applicable", dea: "Not applicable", license: "NY-SAMPLE-000007", board: "—", office: "Brizza Surgery Center", phone: "(212) 555-0107", fax: "(212) 555-0197", email: "mia.patel@brizza.example", locations: ["Brizza Surgery Center"], schedule: "Surgery days 10:00 a.m.–7:00 p.m.", procedures: "Circulating; recovery monitoring", supervises: "Reports to the surgeon on the case", privileges: "—", start: "2026-02-02", languages: "English, Gujarati" },
    { id: "marlowe", name: "Theo Marlowe, CST", short: "Theo Marlowe", role: "Scrub tech", title: "Scrub tech", cred: "CST", kind: "scrub", specialty: "Surgical technologist: instruments and sterile field", taxonomy: "Not applicable", npi: "Not applicable", dea: "Not applicable", license: "Certification SAMPLE-000008", board: "—", office: "Brizza Surgery Center", phone: "(212) 555-0108", fax: "(212) 555-0198", email: "theo.marlowe@brizza.example", locations: ["Brizza Surgery Center"], schedule: "Surgery days 10:00 a.m.–7:00 p.m.", procedures: "Scrub; instrument sets; counts", supervises: "Reports to the circulating RN", privileges: "—", start: "2026-02-02", languages: "English" },
    { id: "hayes", name: "Stella Hayes, LE", short: "Stella Hayes", role: "Aesthetician", title: "Aesthetician", cred: "LE", kind: "other", specialty: "Facials, peels, waxing, brow and lash services", taxonomy: "Not applicable", npi: "Not applicable", dea: "Not applicable", license: "NY-SAMPLE-000009", board: "—", office: "Manhattan Clinic", phone: "(212) 555-0109", fax: "(212) 555-0199", email: "stella.hayes@brizza.example", locations: ["Manhattan Clinic"], schedule: "Mon–Fri 10:00 a.m.–6:00 p.m.", procedures: "Facials, peels, microneedling, waxing", supervises: "Medical director: Dr. Valentina Rossi", privileges: "—", start: "2024-05-13", languages: "English" }
  ];
  function person(id) { return PEOPLE.filter(function (p) { return p.id === id; })[0] || null; }
  function key(name) { return String(name || "").replace(/^Dr\.\s+/i, "").replace(/,.*$/, "").replace(/\s+[A-Z]\.\s+/g, " ").trim().toLowerCase(); }
  function personByName(name) { var k = key(name); return PEOPLE.filter(function (p) { return key(p.name) === k; })[0] || null; }
  function idLine(v) { return /^\d|^XX/.test(v) ? esc(v) + '<span class="lg-fake">SAMPLE</span>' : esc(v); }
  function initials(n) { return String(n).replace(/^Dr\.\s+/, "").replace(/,.*$/, "").split(/\s+/).map(function (w) { return w.charAt(0); }).join("").slice(0, 2); }
  function patientName(id, fb) { var p = store().patients.filter(function (x) { return x.id === id; })[0]; return p ? p.name : (fb || id); }

  /* ---------- surgical appointments (sample) ---------- */
  function etToday() { return new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(new Date()); }
  function addDays(iso, n) { var d = new Date(iso + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function openToday() { var d = etToday(); while (dow(d) === 0 || dow(d) === 6) d = addDays(d, 1); return d; }
  function dow(iso) { return new Date(iso + "T12:00:00Z").getUTCDay(); }
  function fmtLong(iso) { return new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { timeZone: "UTC", weekday: "long", month: "long", day: "numeric", year: "numeric" }); }
  function fmtShort(iso) { return new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { timeZone: "UTC", weekday: "short", month: "short", day: "numeric" }); }
  function hm(m) { var h = Math.floor(m / 60), mm = m % 60; return (h < 10 ? "0" : "") + h + ":" + (mm < 10 ? "0" : "") + mm; }
  function mins(t) { var p = String(t).split(":"); return +p[0] * 60 + +p[1]; }
  function t12(t) { var m = mins(t), h = Math.floor(m / 60), mm = m % 60; return (h % 12 || 12) + ":" + (mm < 10 ? "0" : "") + mm + (h < 12 ? " a.m." : " p.m."); }
  var SETS = {
    breast: ["Breast implant set (sample)", "Cautery unit (sample)"],
    body: ["Body contouring set (sample)", "Cannula set (sample)", "Cautery unit (sample)"],
    face: ["Face set (sample)", "Surgical loupes (sample)"]
  };
  var ALL_SETS = ["Breast implant set (sample)", "Body contouring set (sample)", "Face set (sample)", "Cannula set (sample)", "Cautery unit (sample)", "Surgical loupes (sample)", "Fat transfer set (sample)"];
  var WEEK = [
    [1, "kwan", "10:00", 150, "Breast augmentation", "BZ0008", "General", "breast"], [1, "kwan", "13:30", 150, "Abdominoplasty", "BZ0006", "General", "body"],
    [2, "laurent", "10:00", 150, "Breast lift", "BZ0003", "General", "breast"], [2, "laurent", "13:30", 120, "Liposuction", "BZ0004", "IV sedation and local", "body"],
    [3, "kwan", "10:00", 150, "Rhinoplasty", "BZ0007", "General", "face"], [3, "kwan", "13:30", 120, "Fat transfer", "BZ0001", "IV sedation and local", "body"],
    [4, "laurent", "10:00", 180, "Breast reduction", "BZ0101", "General", "breast"], [4, "laurent", "14:00", 120, "Blepharoplasty", "BZ0102", "IV sedation and local", "face"],
    [5, "rossi", "10:00", 120, "Blepharoplasty", "BZ0103", "IV sedation and local", "face"], [5, "rossi", "13:00", 150, "Facelift", "BZ0104", "General", "face"]
  ];
  /* Round 2: surgeries live in the MAIN appointment store (store.appointments) as appointments of type "Surgery",
     so My Day, Patient flow and the calendar show them, and a reload restores them like every other sample appointment. */
  var SURGERY_PROVIDERS = [
    { id: "laurent", short: "Laurent", name: "Dr. Nadia Laurent, MD", role: "Surgeon", credential: "MD", isProvider: true, calendarName: "Dr. Nadia Laurent, MD" },
    { id: "kwan", short: "Kwan", name: "Dr. Ethan Kwan, MD", role: "Surgeon", credential: "MD", isProvider: true, calendarName: "Dr. Ethan Kwan, MD" }
  ];
  function seedSurgeries() {
    var st = store();
    st.appointments = st.appointments || [];
    var added = false;
    if (!st.appointments.some(function (a) { return a.surgery; })) {
      var t = etToday(), base = t; while (dow(base) === 0 || dow(base) === 6) base = addDays(base, 1);
      var monday = addDays(base, 1 - dow(base)), n = 2001;
      for (var w = 0; w < 2; w++) {
        WEEK.forEach(function (r, i) {
          var date = addDays(monday, w * 7 + r[0] - 1);
          if ((B().HOLIDAYS || {})[date]) return;
          var pid = r[5];
          if (w === 1) { var alt = ["BZ0002", "BZ0005", "BZ0008", "BZ0006", "BZ0003", "BZ0004", "BZ0001", "BZ0007", "BZ0102", "BZ0101"]; pid = alt[i]; }
          var sp = person(r[1]);
          var status = date < t ? "Checked out" : (date === t && i % 2 === 0 ? "Checked in" : (i % 3 === 0 ? "Scheduled" : "Confirmed"));
          st.appointments.push({
            id: "S-" + (n++), time: r[2], patientId: pid, type: "Surgery", reasons: [r[4]], provider: sp.name,
            durationLabel: r[3] + " min", durationMinutes: r[3], status: status, consultation: "", treatment: "",
            date: date, locationId: "LOC-MANHATTAN", suiteId: null, history: [status],
            surgery: true, anesthesia: r[6], group: r[7], recoveryMin: 90,
            resources: { surgeon: r[1], assist: r[1] === "rossi" ? "costa" : "bennett", crna: "jensen", rn: "patel", scrub: "marlowe", or: "OR 1", bay: (i % 2 === 0 ? "Recovery bay 1" : "Recovery bay 2"), sets: SETS[r[7]].slice() }
          });
          added = true;
        });
      }
    }
    return added;
  }
  function cases() {
    return store().appointments.filter(function (a) { return a.surgery; }).map(function (a) {
      var r = a.resources || {};
      return {
        id: a.id, appt: a, date: a.date, start: a.time, end: hm(mins(a.time) + (a.durationMinutes || 60)), minutes: a.durationMinutes,
        procedure: (a.reasons || [])[0] || "Surgery", patientId: a.patientId, anesthesia: a.anesthesia, status: a.status,
        surgeon: r.surgeon, assist: r.assist, crna: r.crna, rn: r.rn, scrub: r.scrub, or: r.or, bay: r.bay,
        sets: r.sets || [], recoveryMin: a.recoveryMin || 90, group: a.group
      };
    });
  }
  function isV12() { return doc.body.classList.contains("look-v12"); }
  /* v1.2 only: Laurent and Kwan become calendar providers (chips + day columns). Current keeps Rossi / Costa / Hayes. */
  var baseStaffLen = null;
  function syncProviders() {
    var P = B().PROVIDERS, S = B().STAFF;
    if (!P || !S) return false;
    if (baseStaffLen === null) baseStaffLen = S.length;
    var changed = false;
    if (isV12()) {
      SURGERY_PROVIDERS.forEach(function (p) {
        if (P.indexOf(p.name) < 0) { P.push(p.name); changed = true; }
        if (!S.some(function (x) { return x.id === p.id; })) { S.push(p); changed = true; }
      });
    } else {
      SURGERY_PROVIDERS.forEach(function (p) {
        var i = P.indexOf(p.name);
        if (i > -1) { P.splice(i, 1); changed = true; }
        for (var j = S.length - 1; j >= 0; j--) if (S[j].id === p.id && j >= baseStaffLen) { S.splice(j, 1); changed = true; }
      });
      var stt = B().state;
      if (stt && stt.providerChips) stt.providerChips = stt.providerChips.filter(function (c) { return c !== "laurent" && c !== "kwan"; });
    }
    return changed;
  }
  function casesOn(date) { return cases().filter(function (c) { return c.date === date; }).sort(function (a, b) { return a.start < b.start ? -1 : 1; }); }
  function caseById(id) { return cases().filter(function (c) { return c.id === id; })[0]; }
  function casesFor(pid) { return cases().filter(function (c) { return c.surgeon === pid || c.assist === pid || c.crna === pid || c.rn === pid || c.scrub === pid; }); }
  function roleOf(c, pid) { return c.surgeon === pid ? "Surgeon" : c.assist === pid ? "Assist" : c.crna === pid ? "CRNA" : c.rn === pid ? "Circulating RN" : "Scrub tech"; }

  /* ---------- helpers: links ---------- */
  function provHref(id, view) { return "#/admin/providers/" + id + (view ? "/" + view : ""); }
  function apptHref(a) { return B().hashFor ? B().hashFor({ page: "schedule", date: a.date, appointmentId: a.id }) : "#/schedule"; }
  function dayHref(date) { return "#/schedule/calendar/day/" + date; }
  function chartHref(pid) { return "#/patients/" + pid + "/snapshot"; }
  function providerAppts(p) { return store().appointments.filter(function (a) { if (a.surgery) return false; var q = personByName(a.provider); return q && q.id === p.id; }); }
  function providerNotes(p) {
    var out = [];
    store().patients.forEach(function (pt) { (pt.notes || []).forEach(function (n) { var q = personByName(n.provider); if (q && q.id === p.id) out.push({ n: n, pt: pt }); }); });
    return out;
  }
  function providerInvoices(p) {
    var ids = {}; providerAppts(p).forEach(function (a) { ids[a.id] = 1; });
    return store().invoices.filter(function (i) { return (i.appointmentIds || []).some(function (x) { return ids[x]; }); });
  }
  function providerQuotes(p) {
    var ids = {}; providerAppts(p).forEach(function (a) { ids[a.id] = a; });
    return store().quotes.filter(function (q) { return q.appointmentId && ids[q.appointmentId]; });
  }
  function surgicalOrders(p) {
    var out = [];
    casesFor(p.id).forEach(function (c) {
      if (c.surgeon !== p.id && c.assist !== p.id) return;
      var nm = patientName(c.patientId);
      ["Pre-op labs", "Medical clearance request", "Implant and supply order (sample)"].forEach(function (t, i) {
        if (i === 2 && c.group === "face") return;
        out.push({ type: t, ref: c.id + "-O" + (i + 1), patient: nm, pid: c.patientId, date: c.date, status: c.date < etToday() ? "Complete" : (i === 0 ? "Placed" : "Pending"), href: dayHref(c.date) + "?or=board" });
      });
    });
    return out;
  }

  /* ---------- Providers tab ---------- */
  function counts(p) {
    var ap = providerAppts(p).length, cs = casesFor(p.id).length;
    return { schedule: cs + ap, appointments: ap + cs, notes: providerNotes(p).length, orders: providerInvoices(p).length + surgicalOrders(p).length, quotes: providerQuotes(p).length };
  }
  function linkRow(p, active) {
    var c = counts(p);
    return '<nav class="lg-prov-links" aria-label="Provider views">' +
      [["", "Card"], ["schedule", "Schedule"], ["appointments", "Appointments"], ["notes", "Notes"], ["orders", "Orders"], ["quotes", "Quotes"]].map(function (x) {
        var n = x[0] ? ' <b>' + c[x[0]] + "</b>" : "";
        return '<a href="' + provHref(p.id, x[0]) + '" class="' + ((active || "") === x[0] ? "on" : "") + '">' + x[1] + n + "</a>";
      }).join("") + "</nav>";
  }
  function listHtml() {
    return '<div class="lg-prov-grid">' + PEOPLE.map(function (p) {
      return '<article class="card lg-prov-card" data-kind="' + p.kind + '"><div class="lg-prov-top"><span class="lg-prov-ava">' + esc(initials(p.name)) + '</span><div><h3>' + esc(p.short) + (p.cred && !/^Dr\./.test(p.short) ? ", " + esc(p.cred) : "") + '</h3><div class="lg-prov-sub">' + esc(p.title) + (p.role !== p.title ? ' · ' + esc(p.role) : "") + '</div></div></div>' +
        '<dl class="lg-dl"><dt>NPI</dt><dd>' + idLine(p.npi) + '</dd><dt>DEA</dt><dd>' + idLine(p.dea) + '</dd><dt>Taxonomy</dt><dd>' + esc(p.taxonomy) + '</dd><dt>Office</dt><dd>' + esc(p.office) + '</dd><dt>Phone</dt><dd>' + esc(p.phone) + '</dd></dl>' +
        '<a class="btn small primary" href="' + provHref(p.id) + '">Open card</a>' + linkRow(p, null) + "</article>";
    }).join("") + "</div>";
  }
  function cardHtml(p) {
    function dl(rows) { return '<dl class="lg-dl lg-dl-wide">' + rows.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + r[1] + "</dd>"; }).join("") + "</dl>"; }
    return '<article class="card lg-prov-full"><div class="lg-prov-top"><span class="lg-prov-ava big">' + esc(initials(p.name)) + '</span><div><h2>' + esc(p.name) + '</h2><div class="lg-prov-sub">' + esc(p.title) + ' · ' + esc(p.role) + '</div></div><span class="lg-sample">Sample · mock</span></div>' +
      '<div class="lg-prov-cols">' +
      '<section><h4>Identifiers</h4>' + dl([["NPI", idLine(p.npi)], ["DEA", idLine(p.dea)], ["Taxonomy", esc(p.taxonomy)], ["License", esc(p.license)], ["Board", esc(p.board)]]) + '</section>' +
      '<section><h4>Contact</h4>' + dl([["Office", esc(p.office)], ["Phone", esc(p.phone)], ["Fax", esc(p.fax)], ["Email", esc(p.email)]]) + '</section>' +
      '<section><h4>Practice</h4>' + dl([["Specialty", esc(p.specialty)], ["Credentials", esc(p.cred)], ["Locations", p.locations.map(function (l) { return '<span class="lg-chip">' + esc(l) + "</span>"; }).join(" ")], ["Procedures", esc(p.procedures)], ["Languages", esc(p.languages)]]) + '</section>' +
      '<section><h4>Role and schedule</h4>' + dl([["Role", esc(p.role)], ["Schedule", esc(p.schedule)], ["Oversight", esc(p.supervises)], ["Privileges", esc(p.privileges)], ["Start date", esc(p.start)], ["Status", '<span class="badge good">Active</span>']]) + '</section>' +
      '</div>' + linkRow(p, "") + "</article>";
  }
  function viewTable(head, rows) {
    return '<div class="card"><div class="cardbody"><table class="table lg-table"><thead><tr>' + head.map(function (h) { return "<th>" + esc(h) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      (rows.length ? rows.join("") : '<tr><td colspan="' + head.length + '" class="lg-empty">Nothing yet</td></tr>') + "</tbody></table></div></div>";
  }
  function surgBadge() { return '<span class="lg-surg-badge">Surgery</span>'; }
  function scheduleView(p) {
    var today = etToday(), days = {}, i;
    for (i = 0; i < 7; i++) days[addDays(today, i)] = [];
    providerAppts(p).forEach(function (a) { if (days[a.date]) days[a.date].push({ time: a.time, html: '<a href="' + apptHref(a) + '">' + esc(t12(a.time)) + " · " + esc(patientName(a.patientId)) + " · " + esc(a.type) + "</a>" }); });
    casesFor(p.id).forEach(function (c) { if (days[c.date]) days[c.date].push({ time: c.start, html: surgBadge() + ' <a href="#" data-lg-case="' + c.id + '">' + esc(t12(c.start)) + " · " + esc(patientName(c.patientId)) + " · " + esc(c.procedure) + " · " + roleOf(c, p.id) + "</a>" }); });
    var rows = Object.keys(days).sort().map(function (d) {
      var it = days[d].sort(function (a, b) { return a.time < b.time ? -1 : 1; });
      return '<tr><th scope="row"><a href="' + dayHref(d) + '">' + esc(fmtShort(d)) + "</a></th><td>" + (it.length ? it.map(function (x) { return "<div>" + x.html + "</div>"; }).join("") : '<span class="lg-empty">—</span>') + "</td></tr>";
    });
    return '<div class="card"><div class="cardhead"><h2>Next 7 days</h2><span class="row-sub">' + esc(p.schedule) + "</span></div>" + '<div class="cardbody"><table class="table lg-table"><tbody>' + rows.join("") + "</tbody></table></div></div>";
  }
  function apptsView(p) {
    var items = [];
    providerAppts(p).forEach(function (a) {
      items.push({ k: a.date + a.time, html: "<tr><td>" + esc(fmtShort(a.date)) + "</td><td>" + esc(t12(a.time)) + '</td><td><a href="' + chartHref(a.patientId) + '">' + esc(patientName(a.patientId)) + "</a></td><td>" + esc(a.type) + '</td><td><span class="badge">' + esc(a.status) + '</span></td><td><a class="btn small" href="' + apptHref(a) + '">Open</a></td></tr>' });
    });
    casesFor(p.id).forEach(function (c) {
      items.push({ k: c.date + c.start, html: "<tr><td>" + esc(fmtShort(c.date)) + "</td><td>" + esc(t12(c.start)) + '</td><td><a href="' + chartHref(c.patientId) + '">' + esc(patientName(c.patientId)) + "</a></td><td>" + surgBadge() + " " + esc(c.procedure) + " · " + roleOf(c, p.id) + '</td><td><span class="badge">' + esc(c.status) + '</span></td><td><button class="btn small" type="button" data-lg-case="' + c.id + '">Open</button></td></tr>' });
    });
    var from = etToday();
    items = items.filter(function (x) { return x.k.slice(0, 10) >= from; }).sort(function (x, y) { return x.k < y.k ? -1 : 1; }).slice(0, 40);
    return viewTable(["Date", "Time", "Patient", "Type", "Status", ""], items.map(function (x) { return x.html; }));
  }
  function notesView(p) {
    return viewTable(["Date", "Patient", "Note", "Status", ""], providerNotes(p).map(function (x) {
      return "<tr><td>" + esc(x.n.date || "") + '</td><td><a href="' + chartHref(x.pt.id) + '">' + esc(x.pt.name) + "</a></td><td>" + esc(x.n.type || "Note") + '</td><td><span class="badge">' + esc(x.n.status || "") + '</span></td><td><button class="btn small" type="button" data-open="note-view" data-pid="' + esc(x.pt.id) + '" data-nid="' + esc(x.n.id) + '">View</button></td></tr>';
    }));
  }
  function ordersView(p) {
    var rows = providerInvoices(p).map(function (i) {
      return "<tr><td>Invoice</td><td>" + esc(i.id) + '</td><td><a href="' + chartHref(i.patientId) + '">' + esc(patientName(i.patientId)) + "</a></td><td></td><td><span class=\"badge\">" + esc(i.status) + '</span></td><td><a class="btn small" href="#/checkout/' + esc(i.id) + '">Open</a></td></tr>';
    });
    surgicalOrders(p).forEach(function (o) {
      rows.push("<tr><td>" + esc(o.type) + "</td><td>" + esc(o.ref) + '</td><td><a href="' + chartHref(o.pid) + '">' + esc(o.patient) + "</a></td><td>" + esc(fmtShort(o.date)) + '</td><td><span class="badge">' + esc(o.status) + '</span></td><td><a class="btn small" href="' + o.href + '">OR board</a></td></tr>');
    });
    return viewTable(["Order", "Ref", "Patient", "Date", "Status", ""], rows);
  }
  function quotesView(p) {
    var rows = providerQuotes(p).map(function (q) {
      return "<tr><td>" + esc(q.id) + '</td><td><a href="' + chartHref(q.patientId) + '">' + esc(patientName(q.patientId)) + "</a></td><td>" + esc(q.name || "Quote") + '</td><td><span class="badge">' + esc(q.status) + '</span></td><td><a class="btn small" href="#/quotes">Open</a></td></tr>';
    });
    casesFor(p.id).forEach(function (c) {
      if (c.surgeon !== p.id) return;
      rows.push("<tr><td>Q-" + esc(c.id.slice(2)) + '</td><td><a href="' + chartHref(c.patientId) + '">' + esc(patientName(c.patientId)) + "</a></td><td>" + esc(c.procedure) + ' quote · financing shown (sample)</td><td><span class="badge">' + (c.date < etToday() ? "Accepted" : "Sent") + '</span></td><td><a class="btn small" href="#/quotes">Open</a></td></tr>');
    });
    return viewTable(["Quote", "Patient", "Name", "Status", ""], rows);
  }
  function crumbText(t) { var c = $(".crumb"); if (c) c.innerHTML = 'Brizza Aesthetics / <a href="#/admin/home">Admin</a> / ' + t; }
  function providersPage() {
    var m = /^#\/admin\/providers(?:\/([a-z]+))?(?:\/([a-z]+))?/.exec(location.hash);
    if (!m) return false;
    var content = $(".content");
    if (!content) return true;
    var k = location.hash.split("?")[0];
    var cur = $("[data-lg-inject=prov-page]", content);
    if (cur && cur.getAttribute("data-key") === k) return true;
    var tabs = $(".admin-tabs", content);
    var p = m[1] ? person(m[1]) : null, view = m[2] || "";
    var head, body;
    if (!m[1]) { head = "Providers"; body = listHtml(); crumbText("Providers"); }
    else if (!p) { head = "Providers"; body = '<div class="card"><div class="cardbody lg-empty">No provider with that id.</div></div>'; }
    else {
      head = p.short;
      var views = { schedule: scheduleView, appointments: apptsView, notes: notesView, orders: ordersView, quotes: quotesView };
      body = (view && views[view]) ? linkRow(p, view) + views[view](p) : cardHtml(p);
      crumbText('<a href="#/admin/providers">Providers</a> / ' + esc(p.short));
    }
    var tabsHtml = tabs ? tabs.outerHTML : "";
    content.innerHTML = '<div class="page-head"><div><h1>' + esc(head) + '</h1></div><div class="actions"></div></div>' + tabsHtml +
      '<div data-lg-inject="prov-page" data-key="' + esc(k) + '">' + (m[1] && p && !view ? "" : "") + body + "</div>";
    addProvidersTab();
    return true;
  }
  function addProvidersTab() {
    var tabs = $(".admin-tabs");
    if (!tabs) return;
    var onProviders = /^#\/admin\/providers/.test(location.hash);
    var a = $("[data-lg-inject=ptab]", tabs);
    if (!a) {
      a = doc.createElement("a");
      a.setAttribute("data-lg-inject", "ptab"); a.setAttribute("role", "tab"); a.href = "#/admin/providers"; a.textContent = "Providers";
      var users = $$("a", tabs).filter(function (x) { return /Users/.test(x.textContent); })[0];
      if (users && users.nextSibling) tabs.insertBefore(a, users.nextSibling); else tabs.appendChild(a);
    }
    if (onProviders) { $$("a", tabs).forEach(function (x) { x.classList.remove("active"); }); a.classList.add("active"); a.setAttribute("aria-selected", "true"); }
  }

  /* ---------- provider block on medical notes ---------- */
  /* Round 3: don't repeat credentials that the name or role already shows (e.g. "Dr. Valentina Rossi, MD" + "MD / Admin"). */
  function credRoleText(p) {
    var toks = function (x) { return String(x || "").split(/[\s,·\/]+/).map(function (t) { return t.replace(/[^A-Za-z-]/g, "").toLowerCase(); }).filter(Boolean); };
    var shown = toks(p.name).concat(toks(p.role)), cred = String(p.cred || "");
    var dup = cred && toks(cred).every(function (t) { return shown.indexOf(t) > -1; });
    return (dup || !cred ? "" : esc(cred) + " · ") + esc(p.role);
  }
  function provBlock(p) {
    var npi = /^\d/.test(p.npi) ? esc(p.npi) + " SAMPLE" : esc(p.npi);
    return '<div class="lg-provblock" data-lg-inject="provblock"><span class="lg-prov-ava">' + esc(initials(p.name)) + '</span><div class="lg-provblock-txt"><strong>' + esc(p.name) + '</strong><span>' + credRoleText(p) + ' · NPI ' + npi + ' · ' + esc(p.office) + '</span></div><a class="btn small" href="' + provHref(p.id) + '">Provider card</a></div>';
  }
  function injectNoteProvider() {
    var modal = $("#modal.open"), bodyEl = modal && $("#modalBody", modal);
    if (!bodyEl || $("[data-lg-inject=provblock]", modal)) return;
    var pid, nid, prov = null, role = "";
    var pr = $("[data-print-note][data-nid]", modal);
    if (pr) {
      pid = pr.getAttribute("data-print-note"); nid = pr.getAttribute("data-nid");
      var pt = store().patients.filter(function (x) { return x.id === pid; })[0];
      var n = pt && (pt.notes || []).filter(function (x) { return x.id === nid; })[0];
      if (n) { prov = personByName(n.provider); role = "Author"; }
    } else if ($("#notePreview", modal) && B().state && B().state.noteDraft) {
      var d = B().state.noteDraft, pt2 = store().patients.filter(function (x) { return x.id === d.pid; })[0];
      var n2 = pt2 && d.noteId && (pt2.notes || []).filter(function (x) { return x.id === d.noteId; })[0];
      var nm = n2 ? n2.provider : (B().state.actingRole ? actingProviderName() : "");
      prov = personByName(nm); role = "Author";
    }
    if (!prov) return;
    var tmp = doc.createElement("div"); tmp.innerHTML = provBlock(prov);
    var first = bodyEl.firstChild; bodyEl.insertBefore(tmp.firstChild, first);
  }
  function actingProviderName() {
    var el = $(".user-who"); return el ? el.textContent : "";
  }

  /* ---------- surgical appointment (resources) ---------- */
  var overlay = null;
  function closeCase() { if (overlay) { overlay.remove(); overlay = null; } }
  function opts(kinds, cur) {
    return PEOPLE.filter(function (p) { return kinds.indexOf(p.id) > -1; }).map(function (p) { return '<option value="' + p.id + '"' + (p.id === cur ? " selected" : "") + ">" + esc(p.name) + "</option>"; }).join("");
  }
  function conflict(c, field, val) {
    if (field === "bay") return cases().some(function (o) { return o.id !== c.id && o.date === c.date && o.bay === val && mins(o.end) < mins(c.end) + c.recoveryMin && mins(c.end) < mins(o.end) + o.recoveryMin; });
    return cases().some(function (o) { return o.id !== c.id && o.date === c.date && o[field] === val && mins(o.start) < mins(c.end) && mins(c.start) < mins(o.end); });
  }
  function caseHtml(c) {
    var nm = patientName(c.patientId), rows = [];
    function pr(label, field, kinds) {
      var p = person(c[field]), warn = conflict(c, field, c[field]) ? '<span class="lg-warn">Also booked at this time</span>' : "";
      rows.push("<tr><th scope=\"row\">" + label + '</th><td><select data-lg-res="' + field + '" aria-label="' + label + '">' + opts(kinds, c[field]) + '</select>' + warn + '</td><td>' + (p ? '<a href="' + provHref(p.id) + '">Card</a>' : "") + "</td></tr>");
    }
    pr("Surgeon", "surgeon", ["rossi", "laurent", "kwan"]);
    pr("Assisting PA / NP", "assist", ["bennett", "costa"]);
    pr("CRNA", "crna", ["jensen"]);
    pr("Circulating RN", "rn", ["patel"]);
    pr("Scrub tech", "scrub", ["marlowe"]);
    rows.push('<tr><th scope="row">OR room</th><td><select data-lg-res="or" aria-label="OR room"><option selected>OR 1</option></select></td><td></td></tr>');
    var bayWarn = conflict(c, "bay", c.bay) ? '<span class="lg-warn">Bay in use at this time</span>' : "";
    rows.push('<tr><th scope="row">Recovery bay</th><td><select data-lg-res="bay" aria-label="Recovery bay">' + ["Recovery bay 1", "Recovery bay 2"].map(function (b) { return "<option" + (b === c.bay ? " selected" : "") + ">" + b + "</option>"; }).join("") + "</select>" + bayWarn + "</td><td></td></tr>");
    rows.push('<tr><th scope="row">Equipment / instrument sets</th><td class="lg-sets">' + ALL_SETS.map(function (s) { return '<label><input type="checkbox" data-lg-set value="' + esc(s) + '"' + (c.sets.indexOf(s) > -1 ? " checked" : "") + "> " + esc(s) + "</label>"; }).join("") + "</td><td></td></tr>");
    return '<div class="lg-overlay-card lg-case" role="dialog" aria-modal="true" aria-label="Surgical appointment"><div class="lg-ov-head"><h2>' + esc(c.procedure) + '</h2><span class="lg-surg-badge">Surgery</span><span class="lg-sample">Sample · mock</span><button type="button" class="btn small" data-lg-close aria-label="Close">✕</button></div>' +
      '<div class="lg-case-body"><div class="lg-case-sum"><div><span>Patient</span><a href="' + chartHref(c.patientId) + '">' + esc(nm) + '</a></div><div><span>Date</span>' + esc(fmtLong(c.date)) + '</div><div><span>Time</span>' + esc(t12(c.start)) + "–" + esc(t12(c.end)) + '</div><div><span>Anesthesia</span>' + esc(c.anesthesia) + '</div><div><span>Location</span>Brizza Surgery Center</div><div><span>Status</span><span class="badge">' + esc(c.status) + '</span></div></div>' +
      '<h3>Resources</h3><table class="table lg-table lg-res"><tbody>' + rows.join("") + '</tbody></table></div></div>';
  }
  function openCase(id) {
    var c = caseById(id); if (!c) return;
    closeCase();
    overlay = doc.createElement("div");
    overlay.className = "lg-overlay"; overlay.setAttribute("data-lg-inject", "case-overlay");
    overlay.innerHTML = caseHtml(c);
    doc.body.appendChild(overlay);
    overlay.addEventListener("click", function (e) { if (e.target === overlay || e.target.closest("[data-lg-close]")) closeCase(); });
    overlay.addEventListener("keydown", function (e) { if (e.key === "Escape") closeCase(); });
    overlay.addEventListener("change", function (e) {
      var s = e.target.getAttribute("data-lg-res");
      if (s) { c[s] = e.target.value; if (c.appt && c.appt.resources) c.appt.resources[s] = e.target.value; }
      if (e.target.hasAttribute("data-lg-set")) {
        c.sets = $$("[data-lg-set]", overlay).filter(function (x) { return x.checked; }).map(function (x) { return x.value; });
      }
      overlay.innerHTML = caseHtml(c);
      var f = overlay.querySelector("[data-lg-close]"); if (f) f.focus();
      repaintSchedule();
    });
    var f = overlay.querySelector("[data-lg-close]"); if (f) f.focus();
  }

  /* ---------- calendar and OR board ---------- */
  function routeDate() {
    var m = /\/(?:day|week|month)\/(\d{4}-\d{2}-\d{2})/.exec(location.hash);
    return m ? m[1] : ((B().state && B().state.date) || etToday());
  }
  function caseChip(c, long) {
    var p = person(c.surgeon);
    return '<button type="button" class="lg-surg-chip" data-lg-case="' + c.id + '" title="' + esc(c.procedure + " · " + patientName(c.patientId)) + '"><b>' + esc(t12(c.start)) + "</b> " + esc(c.procedure) + (long ? " · " + esc(patientName(c.patientId)) : "") + '<span>' + esc(p.short) + "</span></button>";
  }
  function dayStrip(date) {
    var cs = casesOn(date);
    return '<div class="lg-surg-strip" data-lg-inject="surg-strip"><div class="lg-surg-strip-h"><span class="lg-surg-badge">Surgery</span><strong>Brizza Surgery Center</strong><a class="btn small" href="' + dayHref(date) + '?or=board">OR board</a></div>' +
      (cs.length ? '<div class="lg-surg-strip-b">' + cs.map(function (c) { return caseChip(c, true); }).join("") + "</div>" : '<div class="lg-empty">No surgery today</div>') + "</div>";
  }
  function weekStrip(date) {
    var mon = addDays(date, 1 - (dow(date) || 7)), cols = "";
    for (var i = 0; i < 5; i++) {
      var d = addDays(mon, i), cs = casesOn(d);
      cols += '<div class="lg-surg-col"><a href="' + dayHref(d) + '?or=board">' + esc(fmtShort(d)) + "</a>" + (cs.length ? cs.map(function (c) { return caseChip(c, false); }).join("") : '<span class="lg-empty">—</span>') + "</div>";
    }
    return '<div class="lg-surg-strip" data-lg-inject="surg-strip"><div class="lg-surg-strip-h"><span class="lg-surg-badge">Surgery</span><strong>Brizza Surgery Center</strong></div><div class="lg-surg-week">' + cols + "</div></div>";
  }
  function orBoardHtml(date) {
    var cs = casesOn(date), S = 600, E = 1140, span = E - S, hours = "";
    for (var h = 10; h < 19; h++) hours += "<span>" + ((h % 12) || 12) + (h < 12 ? " a" : " p") + "</span>";
    function blk(c, kind) {
      var s = kind === "or" ? mins(c.start) : mins(c.end), e = kind === "or" ? mins(c.end) : mins(c.end) + c.recoveryMin;
      var left = ((s - S) / span * 100).toFixed(2), w = ((Math.min(e, E) - s) / span * 100).toFixed(2);
      return '<button type="button" class="lg-blk ' + kind + '" style="left:' + left + "%;width:" + w + '%" data-lg-case="' + c.id + '"><b>' + esc(kind === "or" ? c.procedure : "Recovery") + "</b><span>" + esc(patientName(c.patientId)) + "</span></button>";
    }
    var rows = [["OR 1", cs.map(function (c) { return blk(c, "or"); }).join("")]];
    ["Recovery bay 1", "Recovery bay 2"].forEach(function (b) { rows.push([b, cs.filter(function (c) { return c.bay === b; }).map(function (c) { return blk(c, "rec"); }).join("")]); });
    var prev = addDays(date, dow(date) === 1 ? -3 : -1), next = addDays(date, dow(date) === 5 ? 3 : 1);
    return '<div class="lg-or" data-lg-inject="orboard"><div class="lg-or-head"><a class="btn small" href="' + dayHref(prev) + '?or=board" aria-label="Previous day">‹</a><h2>' + esc(fmtLong(date)) + '</h2><a class="btn small" href="' + dayHref(next) + '?or=board" aria-label="Next day">›</a><a class="btn small" href="' + dayHref(openToday()) + '?or=board">Today</a><span class="lg-surg-badge">OR board</span><span class="lg-or-place">Brizza Surgery Center</span></div>' +
      '<div class="lg-or-grid"><div class="lg-or-hours"><i></i><div>' + hours + "</div></div>" + rows.map(function (r) { return '<div class="lg-or-row"><label>' + esc(r[0]) + '</label><div class="lg-or-lane">' + r[1] + "</div></div>"; }).join("") + "</div>" +
      '<div class="lg-or-cases">' + (cs.length ? cs.map(function (c) {
        var team = [["Surgeon", c.surgeon], ["Assist", c.assist], ["CRNA", c.crna], ["RN", c.rn], ["Scrub", c.scrub]].map(function (r) { var p = person(r[1]); return '<a class="lg-chip" href="' + provHref(p.id) + '"><em>' + r[0] + "</em> " + esc(p.short) + "</a>"; }).join(" ");
        return '<article class="lg-or-case"><header><span class="lg-surg-badge">Surgery</span><strong>' + esc(t12(c.start)) + "–" + esc(t12(c.end)) + " · " + esc(c.procedure) + '</strong><a href="' + chartHref(c.patientId) + '">' + esc(patientName(c.patientId)) + '</a><span class="badge">' + esc(c.status) + '</span><button class="btn small" type="button" data-lg-case="' + c.id + '">Resources</button></header><div class="lg-or-team">' + team + '</div><div class="lg-or-sets">' + esc(c.anesthesia) + " · " + esc(c.bay) + " · " + c.sets.map(esc).join(", ") + "</div></article>";
      }).join("") : '<div class="lg-empty">No surgery scheduled</div>') + "</div></div>";
  }
  function enhanceSchedule() {
    var card = $(".cal-card"), toggle = $(".mode-toggle");
    if (!card || !toggle) return;
    var date = routeDate(), orMode = /[?&]or=board/.test(location.hash);
    if (!$("[data-lg-inject=orlink]", toggle)) {
      var a = doc.createElement("a"); a.setAttribute("data-lg-inject", "orlink"); a.href = dayHref(date) + "?or=board"; a.textContent = "OR board"; toggle.appendChild(a);
    }
    var link = $("[data-lg-inject=orlink]", toggle);
    link.classList.toggle("active", orMode);
    if (orMode) $$("a", toggle).forEach(function (x) { if (x !== link) x.classList.remove("active"); });
    var board = $(".cal-board", card);
    if (orMode) {
      if (!$("[data-lg-inject=orboard]", card)) {
        $$(".legend,.cardhead", card).forEach(function (l) { l.hidden = true; });
        if (board) board.hidden = true;
        var tmp = doc.createElement("div"); tmp.innerHTML = orBoardHtml(date);
        (board ? board.parentNode : $(".cardbody", card)).appendChild(tmp.firstChild);
      }
      return;
    }
    /* Round 2: surgeries are in the main store, so the calendar draws them itself; v1.2 colors them via .lg-surgery-card. */
  }
  function repaintSchedule() {
    $$("[data-lg-inject=surg-strip],[data-lg-inject=cellchip],[data-lg-inject=orboard]").forEach(function (n) { n.remove(); });
    var card = $(".cal-card"); if (card) { $$(".legend,.cardhead", card).forEach(function (l) { l.hidden = false; }); var b = $(".cal-board", card); if (b) b.hidden = false; }
    enhanceSchedule();
  }

  doc.addEventListener("click", function (e) {
    if (!doc.body.classList.contains("look-v12")) return;
    var c = e.target.closest("[data-lg-case]");
    if (c) { e.preventDefault(); openCase(c.getAttribute("data-lg-case")); }
  });

  /* Round 3: v1.2 calendar (Day/Week/Month) surgery cards open the resources dialog; capture phase so the app's normal appointment modal doesn't open first. */
  doc.addEventListener("click", function (e) {
    if (!doc.body.classList.contains("look-v12")) return;
    var card = e.target.closest("[data-open-appt]");
    if (!card || card.classList.contains("btn") || !card.closest(".cal-card")) return;
    if (e.target.closest("select,input,.status-dd,.status-chip-wrap,#statusChipMenu,.audit-icon")) return;
    if (e.target.closest("button,a") && !e.target.closest("button[data-open-appt]")) return;
    var id = card.getAttribute("data-open-appt");
    if (!caseById(id)) return;
    e.preventDefault(); e.stopPropagation();
    openCase(id);
  }, true);



  /* ---------- OR team filter group (v1.2 Schedule) ---------- */
  var OR_TEAM = [["bennett", "Bennett"], ["jensen", "Jensen"], ["patel", "Patel"], ["marlowe", "Marlowe"]];
  var orPick = [];
  function markOrTeam() {
    var chips = $(".prov-chips");
    if (!chips) return;
    if (!$("[data-lg-inject=orteam]", chips.parentNode)) {
      var g = doc.createElement("div");
      g.className = "lg-orteam"; g.setAttribute("data-lg-inject", "orteam");
      g.setAttribute("role", "group"); g.setAttribute("aria-label", "OR team");
      g.innerHTML = '<span class="lg-orteam-label">OR team</span>' + OR_TEAM.map(function (t) {
        return '<button type="button" class="prov-chip lg-or-chip" data-lg-orteam="' + t[0] + '" aria-pressed="false">' + t[1] + "</button>";
      }).join("");
      chips.parentNode.insertBefore(g, chips.nextSibling);
      g.addEventListener("click", function (e) {
        var b = e.target.closest("[data-lg-orteam]"); if (!b) return;
        var id = b.getAttribute("data-lg-orteam"), i = orPick.indexOf(id);
        if (i > -1) orPick.splice(i, 1); else orPick.push(id);
        applyOrFilter();
      });
    }
    applyOrFilter();
  }
  function applyOrFilter() {
    $$("[data-lg-orteam]").forEach(function (b) {
      var on = orPick.indexOf(b.getAttribute("data-lg-orteam")) > -1;
      b.classList.toggle("active", on); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var surg = {};
    store().appointments.forEach(function (a) { if (a.surgery) surg[a.id] = a.resources || {}; });
    $$("[data-open-appt]").forEach(function (el) {
      if (el.classList.contains("btn")) return;
      var id = el.getAttribute("data-open-appt");
      var hide = false;
      if (orPick.length) {
        var r = surg[id];
        hide = !r || !orPick.some(function (p) { return r.surgeon === p || r.assist === p || r.crna === p || r.rn === p || r.scrub === p; });
      }
      el.classList.toggle("lg-or-hide", hide);
    });
  }

  /* ---------- surgery color on the app's own cards (v1.2 only) ---------- */
  function colorSurgery() {
    var ids = {};
    store().appointments.forEach(function (a) { if (a.surgery) ids[a.id] = 1; });
    $$("[data-open-appt],[data-myday-pick],[data-rooming]").forEach(function (el) {
      var id = el.getAttribute("data-open-appt") || el.getAttribute("data-myday-pick") || el.getAttribute("data-rooming");
      if (!ids[id]) return;
      var card = el.closest(".jewel-card") || el;
      if (el.classList.contains("btn")) return;
      card.classList.add("lg-surgery-card");
      el.classList.add("lg-surgery-card");
    });
    markOrTeam();
    surgeryDaysWorking();
  }

  /* Round 3: v1.2 only. A surgery day counts as a working day for every team member on that surgery, so an "· Off"
     availability line in the Schedule header shows "Surgery <first start>–<last end>" instead. Text is restored in Current. */
  function surgeryDaysWorking() {
    var changed = $$("[data-lg-off-orig]");
    if (!doc.body.classList.contains("look-v12")) {
      changed.forEach(function (l) { l.textContent = l.getAttribute("data-lg-off-orig"); l.removeAttribute("data-lg-off-orig"); });
      return;
    }
    var date = B().state && B().state.date;
    if (!date) return;
    var work = {};
    store().appointments.forEach(function (a) {
      if (!a.surgery || a.date !== date || /cancel/i.test(a.status || "")) return;
      var r = a.resources || {}, s0 = mins(a.time), s1 = s0 + (a.durationMinutes || 60);
      ["surgeon", "assist", "crna", "rn", "scrub"].forEach(function (k) {
        if (!r[k]) return;
        var w = work[r[k]] || (work[r[k]] = [s0, s1]);
        w[0] = Math.min(w[0], s0); w[1] = Math.max(w[1], s1);
      });
    });
    $$(".avail-lines .avail-line").forEach(function (l) {
      var txt = l.getAttribute("data-lg-off-orig") || l.textContent;
      if (!/ · Off$/.test(txt)) return;
      var lbl = txt.split(" · ")[0].split(",")[0].trim().toLowerCase();
      var who = PEOPLE.filter(function (p) { return String(p.short || "").toLowerCase() === lbl || key(p.name) === lbl || key(p.name).split(" ").pop() === lbl; })[0];
      if (!who || !work[who.id]) return;
      l.setAttribute("data-lg-off-orig", txt);
      l.textContent = txt.replace(/ · Off$/, " · Surgery " + compact12(work[who.id][0]) + "–" + compact12(work[who.id][1]));
    });
  }
  function compact12(m) { var h = Math.floor(m / 60), mm = m % 60; return (h % 12 || 12) + (mm ? ":" + (mm < 10 ? "0" : "") + mm : ""); }

  LS.enhance = function () {
    if (!doc.body.classList.contains("look-v12")) return;
    if (!providersPage()) addProvidersTab();
    enhanceSchedule();
    injectNoteProvider();
  };
  LS.cases = cases;
  LS.syncProviders = syncProviders;
  LS.seedSurgeries = seedSurgeries;
  LS.colorSurgery = colorSurgery;
  seedSurgeries();
})();
