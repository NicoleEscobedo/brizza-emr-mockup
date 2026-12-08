/* Look switch: Current (default) and v1.2 Luminous Glass. Mock UI only; static data, no network. */
(function () {
  "use strict";
  var KEY = "brizza-look";
  var doc = document, body = doc.body;
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function $(sel, root) { return (root || doc).querySelector(sel); }

  /* ---------- look state ---------- */
  function fromUrl() {
    var m = /[?&]look=([a-z0-9]+)/i.exec(location.search + "&" + location.hash.replace("#", "&").replace("?", "&"));
    if (!m) return "";
    return /^v1?2$/i.test(m[1]) ? "v12" : "current";
  }
  function stored() { try { return localStorage.getItem(KEY) || ""; } catch (e) { return ""; } }
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* ignore */ } }
  var look = fromUrl() || stored() || "current";
  if (fromUrl()) save(look);

  function apply() {
    body.classList.toggle("look-v12", look === "v12");
    var bar = $("#lookSwitch");
    if (bar) Array.prototype.forEach.call(bar.querySelectorAll("button"), function (b) {
      var on = b.getAttribute("data-look") === look;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (look !== "v12") { closeOverlay(); stripV12(); } else enhance();
    if (window.LookSurgical) {
      var changed = window.LookSurgical.syncProviders();
      if (changed) { try { window.dispatchEvent(new HashChangeEvent("hashchange")); } catch (e) { /* ignore */ } }
      window.LookSurgical.colorSurgery();
    }
  }
  function setLook(v) {
    var was = look;
    look = v; save(v); apply();
    if (v !== "v12" && was === "v12" && /or=board|#\/admin\/providers/.test(location.hash)) {
      location.hash = location.hash.replace(/\?or=board.*/, "").replace(/#\/admin\/providers.*/, "#/admin/home");
    }
  }

  function mountSwitch() {
    if ($("#lookSwitch")) return;
    var bar = doc.createElement("div");
    bar.id = "lookSwitch";
    bar.className = "look-switch";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Look");
    bar.innerHTML = '<button type="button" data-look="current">Current</button><button type="button" data-look="v12">v1.2</button>';
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button[data-look]");
      if (b) setLook(b.getAttribute("data-look"));
    });
    body.appendChild(bar);
  }

  /* ---------- v1.2 only: remove injected pieces when switching back ---------- */
  function stripV12() {
    Array.prototype.forEach.call(doc.querySelectorAll("[data-lg-inject]"), function (n) { n.remove(); });
  }

  /* ---------- sample data (static) ---------- */
  function chartPatient() {
    var m = /#\/patients\/([A-Z0-9]+)/.exec(location.hash);
    if (!m || !window.BRIZZA || !BRIZZA.store) return null;
    return (BRIZZA.store.patients || []).find(function (p) { return p.id === m[1]; }) || null;
  }
  function ageOf(dob) {
    if (!dob) return "";
    var d = new Date(dob + "T12:00:00"), n = new Date();
    var a = n.getFullYear() - d.getFullYear();
    if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--;
    return a;
  }

  /* (a) AI chart summary and smart alerts: sample text composed from the chart, no AI call */
  function aiCardHtml(p) {
    var allergies = (p.allergies || []).map(function (a) { return String(a).split(" — ")[0]; });
    var meds = (p.meds || []).map(function (m) { return String(m).split(" · ")[0]; });
    var conds = p.conditions || [];
    var notes = (p.notes || []).length;
    var summary = p.name + ", " + ageOf(p.dob) + ", " + (p.status || "Active").toLowerCase() + " patient with " + notes + " note" + (notes === 1 ? "" : "s") + " on the chart. " +
      (conds.length ? "History: " + conds.join(", ").toLowerCase() + ". " : "No conditions recorded. ") +
      (meds.length ? "Current: " + meds.join(", ").toLowerCase() + "." : "No current medications recorded.");
    var alerts = [];
    if (allergies.length) alerts.push({ k: "alert", t: "Allergy on file: " + allergies.join(", ") });
    if (conds.some(function (c) { return /cold sore|herpes/i.test(c); })) alerts.push({ k: "warn", t: "Cold sore history. Review before lip treatments." });
    if ((p.followups || []).length) alerts.push({ k: "info", t: "Follow-up due " + p.followups[0].due + ": " + p.followups[0].text });
    if (p.credit) alerts.push({ k: "info", t: "Credit on account: $" + Number(p.credit).toFixed(2) });
    if (!alerts.length) alerts.push({ k: "info", t: "No alerts on this chart." });
    return '<div class="card lg-ai" data-lg-inject="ai"><div class="cardhead"><h2>AI summary</h2><span class="lg-sample">Sample · mock</span></div>' +
      '<div class="cardbody"><p class="lg-ai-text">' + esc(summary) + '</p>' +
      '<ul class="lg-alerts" aria-label="Smart alerts">' + alerts.map(function (a) {
        return '<li class="lg-alert ' + a.k + '"><span class="lg-dot" aria-hidden="true"></span>' + esc(a.t) + "</li>";
      }).join("") + "</ul></div></div>";
  }
  function planCardHtml() {
    return '<div class="card lg-plan-card" data-lg-inject="plan"><div class="cardhead"><h2>Surgical planning</h2><button type="button" class="btn small primary" data-lg-open="bodymap">Body map</button></div></div>';
  }
  function injectChart() {
    var notes = $(".content .notes-list");
    if (!notes || $("[data-lg-inject=ai]")) return;
    var p = chartPatient();
    if (!p) return;
    var col = notes.parentNode;
    var tmp = doc.createElement("div");
    tmp.innerHTML = aiCardHtml(p) + planCardHtml();
    var first = col.firstChild;
    while (tmp.firstChild) col.insertBefore(tmp.firstChild, first);
  }

  /* (c) Voice notes: fake waveform and sample transcript */
  var SAMPLE_TRANSCRIPT = "Patient tolerated the procedure well. No immediate adverse reaction. Aftercare reviewed and written instructions given. Return for follow-up in two weeks.";
  var voiceTimer = null, typeTimer = null;
  function injectVoice() {
    var modal = $("#modal.open");
    var prev = modal && $("#notePreview", modal);
    if (!prev) { stopVoice(true); return; }
    if ($("[data-lg-inject=mic]", modal)) return;
    var head = $(".modal-head", modal);
    var btn = doc.createElement("button");
    btn.type = "button"; btn.className = "btn small lg-mic"; btn.setAttribute("data-lg-inject", "mic");
    btn.setAttribute("aria-label", "Dictate note");
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M12 15a3.5 3.5 0 0 0 3.5-3.5v-6a3.5 3.5 0 0 0-7 0v6A3.5 3.5 0 0 0 12 15zm6-3.5a6 6 0 0 1-12 0H4.5a7.5 7.5 0 0 0 6.75 7.46V22h1.5v-3.04A7.5 7.5 0 0 0 19.5 11.5z"/></svg> Dictate';
    head.insertBefore(btn, $("#modalClose", head));
    btn.addEventListener("click", function () { if ($("[data-lg-inject=voice]", modal)) stopVoice(false); else startVoice(modal); });
  }
  function startVoice(modal) {
    stopVoice(true);
    var bars = "";
    for (var i = 0; i < 36; i++) bars += '<i style="--d:' + ((i * 37) % 11) / 10 + 's;--h:' + (30 + ((i * 53) % 60)) + '%"></i>';
    var strip = doc.createElement("div");
    strip.className = "lg-voice"; strip.setAttribute("data-lg-inject", "voice");
    strip.innerHTML = '<div class="lg-voice-row"><span class="lg-rec" aria-hidden="true"></span><strong class="lg-voice-state">Listening</strong><span class="lg-wave" aria-hidden="true">' + bars + '</span><span class="lg-voice-time">0:00</span><button type="button" class="btn small" data-lg-voice-stop>Stop</button></div>' +
      '<div class="lg-transcript" aria-live="polite"></div><span class="lg-sample">Sample · mock</span>';
    var body_ = $("#modalBody", modal);
    body_.insertBefore(strip, body_.firstChild);
    strip.querySelector("[data-lg-voice-stop]").addEventListener("click", function () { finishVoice(modal, strip); });
    var t0 = Date.now();
    voiceTimer = setInterval(function () {
      var s = Math.floor((Date.now() - t0) / 1000);
      var el = $(".lg-voice-time", strip); if (el) el.textContent = "0:0" + Math.min(s, 9);
    }, 250);
    var words = SAMPLE_TRANSCRIPT.split(" "), n = 0, tr = $(".lg-transcript", strip);
    typeTimer = setInterval(function () {
      n++; tr.textContent = words.slice(0, n).join(" ");
      if (n >= words.length) finishVoice(modal, strip);
    }, 140);
  }
  function finishVoice(modal, strip) {
    clearInterval(typeTimer); clearInterval(voiceTimer); typeTimer = voiceTimer = null;
    if (!strip.isConnected) return;
    strip.classList.add("done");
    var st = $(".lg-voice-state", strip); if (st) st.textContent = "Added to note";
    var stop = $("[data-lg-voice-stop]", strip); if (stop) stop.remove();
    var tr = $(".lg-transcript", strip); if (tr) tr.textContent = SAMPLE_TRANSCRIPT;
    var prev = $("#notePreview", modal);
    if (prev && prev.value.indexOf(SAMPLE_TRANSCRIPT) < 0) {
      prev.value = (prev.value ? prev.value.replace(/\s+$/, "") + "\n\n" : "") + SAMPLE_TRANSCRIPT;
      prev.dispatchEvent(new Event("input", { bubbles: true }));
      prev.scrollIntoView({ block: "nearest" });
    }
  }
  function stopVoice(silent) {
    clearInterval(typeTimer); clearInterval(voiceTimer); typeTimer = voiceTimer = null;
    var strip = $("[data-lg-inject=voice]");
    if (strip && !strip.classList.contains("done")) strip.remove();
    else if (strip && !silent) strip.remove();
  }

  /* (b) Body map: faux-3D figure, front/back/rotate, clickable regions with markers */
  var REGIONS = {
    front: [
      ["head", "Head", "M100 14c-13 0-22 10-22 25 0 14 8 27 22 27s22-13 22-27c0-15-9-25-22-25z"],
      ["neck", "Neck", "M88 64h24v18H88z"],
      ["chest", "Chest", "M66 84h68l4 38H62z"],
      ["abdomen", "Abdomen", "M64 124h72l-3 42H67z"],
      ["l-arm", "Left arm", "M136 86l22 6 12 62-14 4-16-52z"],
      ["r-arm", "Right arm", "M64 86L42 92 30 154l14 4 16-52z"],
      ["pelvis", "Hips", "M67 168h66l6 26H61z"],
      ["l-thigh", "Left thigh", "M101 196h38l-4 76h-26z"],
      ["r-thigh", "Right thigh", "M99 196H61l4 76h26z"],
      ["l-leg", "Left lower leg", "M109 274h26l-5 82h-17z"],
      ["r-leg", "Right lower leg", "M91 274H65l5 82h17z"]
    ],
    back: [
      ["head", "Back of head", "M100 14c-13 0-22 10-22 25 0 14 8 27 22 27s22-13 22-27c0-15-9-25-22-25z"],
      ["neck", "Neck", "M88 64h24v18H88z"],
      ["upper-back", "Upper back", "M66 84h68l4 40H62z"],
      ["lower-back", "Lower back", "M64 126h72l-3 40H67z"],
      ["l-arm", "Right arm", "M136 86l22 6 12 62-14 4-16-52z"],
      ["r-arm", "Left arm", "M64 86L42 92 30 154l14 4 16-52z"],
      ["glutes", "Glutes", "M67 168h66l6 28H61z"],
      ["l-thigh", "Right thigh", "M101 198h38l-4 74h-26z"],
      ["r-thigh", "Left thigh", "M99 198H61l4 74h26z"],
      ["l-leg", "Right calf", "M109 274h26l-5 82h-17z"],
      ["r-leg", "Left calf", "M91 274H65l5 82h17z"]
    ]
  };
  var markers = {}; // key "front:chest" -> true (static, session only)
  var bodyAngle = 0;
  function figureSvg(side) {
    var defs = '<defs><linearGradient id="lgBody' + side + '" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfd8e4"/><stop offset=".45" stop-color="#f7f9fc"/><stop offset="1" stop-color="#bcc7d6"/></linearGradient></defs>';
    var paths = REGIONS[side].map(function (r) {
      var key = side + ":" + r[0];
      return '<path class="lg-region' + (markers[key] ? " marked" : "") + '" data-region="' + key + '" data-name="' + esc(r[1]) + '" d="' + r[2] + '" fill="url(#lgBody' + side + ')" tabindex="0" role="button" aria-label="' + esc(r[1]) + '"><title>' + esc(r[1]) + "</title></path>";
    }).join("");
    return '<svg class="lg-fig lg-fig-' + side + '" viewBox="0 0 200 370" aria-label="' + (side === "front" ? "Front" : "Back") + ' view">' + defs + paths + '<g class="lg-pins"></g></svg>';
  }
  function bodyHtml() {
    return '<div class="lg-overlay-card" role="dialog" aria-modal="true" aria-label="Body map">' +
      '<div class="lg-ov-head"><h2>Body map</h2><span class="lg-sample">Sample · mock</span><button type="button" class="btn small" data-lg-close aria-label="Close">✕</button></div>' +
      '<div class="lg-ov-body"><div class="lg-stage"><div class="lg-floor"></div><div class="lg-turn" id="lgTurn">' + figureSvg("front") + figureSvg("back") + '</div></div>' +
      '<div class="lg-side"><div class="seg lg-views" role="group" aria-label="View"><button type="button" class="on" data-lg-view="0">Front</button><button type="button" data-lg-view="180">Back</button></div>' +
      '<label class="lg-rot">Rotate<input type="range" min="-30" max="210" value="0" id="lgRotate" aria-label="Rotate"></label>' +
      '<h3>Planned sites</h3><ol class="lg-sites" id="lgSites"></ol><button type="button" class="btn small" data-lg-clear>Clear markers</button></div></div></div>';
  }
  var overlay = null;
  function openBodyMap() {
    closeOverlay();
    overlay = doc.createElement("div");
    overlay.className = "lg-overlay"; overlay.setAttribute("data-lg-inject", "overlay");
    overlay.innerHTML = bodyHtml();
    body.appendChild(overlay);
    setAngle(0); paintMarkers();
    overlay.addEventListener("click", onOverlayClick);
    overlay.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeOverlay();
      else if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("lg-region")) { e.preventDefault(); toggleRegion(e.target); }
    });
    $("#lgRotate", overlay).addEventListener("input", function (e) { setAngle(+e.target.value); });
    var stage = $(".lg-stage", overlay);
    stage.addEventListener("mousemove", function (e) {
      var r = stage.getBoundingClientRect();
      stage.style.setProperty("--tx", (((e.clientY - r.top) / r.height - 0.5) * -8).toFixed(1) + "deg");
    });
    var close = $("[data-lg-close]", overlay); if (close) close.focus();
  }
  function closeOverlay() { if (overlay) { overlay.remove(); overlay = null; } }
  function setAngle(a) {
    bodyAngle = a;
    var t = $("#lgTurn", overlay);
    if (t) t.style.transform = "rotateY(" + a + "deg)";
    var sl = $("#lgRotate", overlay); if (sl) sl.value = a;
    var f = a > 90 ? "180" : "0";
    Array.prototype.forEach.call(overlay.querySelectorAll("[data-lg-view]"), function (b) { b.classList.toggle("on", b.getAttribute("data-lg-view") === f); });
  }
  function toggleRegion(path) {
    var key = path.getAttribute("data-region");
    if (markers[key]) delete markers[key]; else markers[key] = true;
    paintMarkers();
  }
  function paintMarkers() {
    if (!overlay) return;
    var list = [];
    ["front", "back"].forEach(function (side) {
      var svg = $(".lg-fig-" + side, overlay), pins = $(".lg-pins", svg);
      pins.innerHTML = "";
      Array.prototype.forEach.call(svg.querySelectorAll(".lg-region"), function (path) {
        var key = path.getAttribute("data-region"), on = !!markers[key];
        path.classList.toggle("marked", on);
        if (on) {
          list.push(path.getAttribute("data-name") + (side === "back" ? " (back)" : ""));
          var bb = path.getBBox(), n = list.length;
          pins.insertAdjacentHTML("beforeend", '<g class="lg-pin" transform="translate(' + (bb.x + bb.width / 2).toFixed(1) + " " + (bb.y + bb.height / 2).toFixed(1) + ')"><circle r="8"/><text y="3.6">' + n + "</text></g>");
        }
      });
    });
    var ol = $("#lgSites", overlay);
    ol.innerHTML = list.length ? list.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") : '<li class="empty">None yet</li>';
  }
  function onOverlayClick(e) {
    if (e.target === overlay || e.target.closest("[data-lg-close]")) { closeOverlay(); return; }
    var v = e.target.closest("[data-lg-view]");
    if (v) { setAngle(+v.getAttribute("data-lg-view")); return; }
    if (e.target.closest("[data-lg-clear]")) { markers = {}; paintMarkers(); return; }
    var r = e.target.closest(".lg-region");
    if (r) toggleRegion(r);
  }

  /* ---------- wiring ---------- */
  function enhance() {
    if (look !== "v12") return;
    injectChart();
    injectVoice();
    if (window.LookSurgical) { window.LookSurgical.enhance(); window.LookSurgical.colorSurgery(); }
  }
  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; enhance(); });
  }
  doc.addEventListener("click", function (e) {
    var o = e.target.closest("[data-lg-open]");
    if (o && look === "v12") { e.preventDefault(); openBodyMap(); }
  });
  function boot() {
    mountSwitch();
    apply();
    new MutationObserver(schedule).observe(body, { childList: true, subtree: true });
    window.addEventListener("hashchange", function () { closeOverlay(); schedule(); });
  }
  boot();
})();
