/* Synthetic sample data only. No real patients. No pay rates or doses.
   Nicole-given service/product prices may be shown; product costs were not given and stay TBD. */
window.BRIZZA = window.BRIZZA || {};

BRIZZA.SAMPLE_DAY = "2026-11-16";
BRIZZA.DEMO_CLOCK = { date: "2026-11-18", time: "11:25", label: "11:25 a.m. ET" };
BRIZZA.CLINIC = {
  name: "Brizza Aesthetics",
  location: "Manhattan Clinic",
  hours: "Monday–Friday, 10:00 a.m.–6:00 p.m. ET",
  tz: "America/New_York",
  payModel: "Cash-pay",
  address: "Manhattan Clinic (address placeholder)",
  phone: "Phone placeholder"
};

/* Swappable text mark until the final logo arrives. One constant + CSS hook
   (.clinic-logo-mark). Text only — do not ship an emblem image. */
BRIZZA.LOGO = { text: "BRIZZA AESTHETICS", cssClass: "clinic-logo-mark" };

/* Manhattan Clinic is the sourced location. Long Island is a synthetic sample location (Open question 26). */
BRIZZA.LOCATIONS = [
  { id: "LOC-MANHATTAN", name: "Manhattan Clinic", short: "Manhattan", hours: "Monday–Friday, 10:00 a.m.–6:00 p.m. ET", tz: "America/New_York", synthetic: false },
  { id: "LOC-LONGISLAND", name: "Long Island", short: "Long Island", hours: "Open question", hoursOpenQuestion: true, tz: "America/New_York" }
];
BRIZZA.DEFAULT_LOCATION = "LOC-MANHATTAN";
/* ZIP → city/state lives in assets/js/us-zips.js (bundled GeoNames table, loaded after this file). */

BRIZZA.COUNTRIES = ["United States", "Canada", "United Kingdom", "Mexico"];
BRIZZA.US_STATES = [
  ["AL","Alabama"],["AK","Alaska"],["AZ","Arizona"],["AR","Arkansas"],["CA","California"],
  ["CO","Colorado"],["CT","Connecticut"],["DE","Delaware"],["DC","District of Columbia"],
  ["FL","Florida"],["GA","Georgia"],["HI","Hawaii"],["ID","Idaho"],["IL","Illinois"],
  ["IN","Indiana"],["IA","Iowa"],["KS","Kansas"],["KY","Kentucky"],["LA","Louisiana"],
  ["ME","Maine"],["MD","Maryland"],["MA","Massachusetts"],["MI","Michigan"],["MN","Minnesota"],
  ["MS","Mississippi"],["MO","Missouri"],["MT","Montana"],["NE","Nebraska"],["NV","Nevada"],
  ["NH","New Hampshire"],["NJ","New Jersey"],["NM","New Mexico"],["NY","New York"],
  ["NC","North Carolina"],["ND","North Dakota"],["OH","Ohio"],["OK","Oklahoma"],["OR","Oregon"],
  ["PA","Pennsylvania"],["RI","Rhode Island"],["SC","South Carolina"],["SD","South Dakota"],
  ["TN","Tennessee"],["TX","Texas"],["UT","Utah"],["VT","Vermont"],["VA","Virginia"],
  ["WA","Washington"],["WV","West Virginia"],["WI","Wisconsin"],["WY","Wyoming"]
];



BRIZZA.THEMES = {
  "01": { id: "01", name: "Quiet Atelier", short: "01 Atelier", status: "DRAFT", default: true }
};

/* Body-text pairs plus appointment-type chips. WCAG 2.1 AA (≥4.5:1) for body text. */
BRIZZA.CONTRAST_PAIRS = {
  "01": [
    { fg: "#352820", bg: "#F4F0E9", use: "body ink on ivory", min: 4.5 },
    { fg: "#6E6055", bg: "#F4F0E9", use: "muted on ivory", min: 4.5 },
    { fg: "#352820", bg: "#E7D7CC", use: "ink on chalk blush / notices", min: 4.5 },
    { fg: "#352820", bg: "#B8AA9B", use: "ink on taupe — large only if <4.5", min: 3 },
    { fg: "#F4F0E9", bg: "#352820", use: "sidebar and primary button", min: 4.5 },
    { fg: "#352820", bg: "#FBF8F3", use: "ink on paper", min: 4.5 },
    { fg: "#6E6055", bg: "#FBF8F3", use: "muted on paper", min: 4.5 },
    { fg: "#352820", bg: "#FFFCF6", use: "ink on creamy appointment card", min: 4.5 },
    { fg: "#6E6055", bg: "#FFFCF6", use: "muted on creamy appointment card", min: 4.5 },
    { fg: "#352820", bg: "#E4D5C4", use: "Admin block", min: 4.5 },
    { fg: "#352820", bg: "#E8C547", use: "rooming wait timer gold (≥15 min)", min: 4.5 },
    { fg: "#352820", bg: "#F3D8DC", use: "worklist next-pending row (soft blush)", min: 4.5 },
    { fg: "#6B1C1C", bg: "#F6E4E0", use: "worklist Late tag", min: 4.5 },
    { fg: "#8A1F2B", bg: "#FFFCF6", use: "required asterisk on clinical notes", min: 4.5 },
    { fg: "#352820", bg: "#C9C3BA", use: "ink on non-office-hours calendar shading", min: 4.5 },
    { fg: "#FFFCF6", bg: "#5A3510", use: "status dropdown Checked in", min: 4.5 },
    { fg: "#FFFCF6", bg: "#2A5EA8", use: "status dropdown Ready for clinical", min: 4.5 },
    { fg: "#FFFCF6", bg: "#2E7A4F", use: "status dropdown With clinical", min: 4.5 },
    { fg: "#FFFCF6", bg: "#6B4CA0", use: "status dropdown Ready for provider", min: 4.5 },
    { fg: "#FFFCF6", bg: "#A44D68", use: "status dropdown With provider", min: 4.5 },
    { fg: "#FFFCF6", bg: "#8A6A28", use: "status dropdown Ready for checkout", min: 4.5 },
    { fg: "#FFFCF6", bg: "#1E3044", use: "status dropdown Checked out", min: 4.5 },
    { fg: "#FFFCF6", bg: "#6E6055", use: "status dropdown Confirmed / Canceled", min: 4.5 },
    { fg: "#FFFCF6", bg: "#7A2E22", use: "status dropdown No-show", min: 4.5 }
  ]
};

/* Appointment types and reasons are data-driven and editable in memory (Admin pages).
   Lengths include buffers. Friendly confirmation names were not provided; plain names are labeled draft. */
BRIZZA.appointmentReasons = [
  { id: "new-patient", name: "New Patient" },
  { id: "existing-patient", name: "Existing Patient" },
  { id: "botox", name: "Botox" },
  { id: "jeuveau", name: "Jeuveau" },
  { id: "juvederm", name: "Juvederm" },
  { id: "volbella", name: "Volbella" },
  { id: "toxin-touch-up", name: "Toxin Touch-up", minutes: 15 },
  { id: "dissolve", name: "Dissolve" },
  { id: "mini-facial", name: "Mini Facial", minutes: 30 },
  { id: "facial", name: "Facial" },
  { id: "hydrafacial", name: "Hydrafacial", minutes: 75 },
  { id: "chemical-peel", name: "Chemical Peel" },
  { id: "microneedling", name: "Microneedling" },
  { id: "eyebrows", name: "Eyebrows" },
  { id: "lips", name: "Lips" },
  { id: "face", name: "Face" },
  { id: "follow-up", name: "Follow-up" },
  /* v35 reasons */
  { id: "mn-face", name: "Face" },
  { id: "mn-face-neck", name: "Face & Neck", minutes: 90 },
  { id: "mn-neck", name: "Neck", minutes: 60 },
  { id: "dissolve-lips", name: "Lips" },
  { id: "dissolve-undereye", name: "Undereye" },
  { id: "dissolve-cheeks", name: "Cheeks" },
  { id: "dissolve-folds", name: "Facial Folds" },
  { id: "dissolve-body", name: "Body" },
  { id: "dissolve-other", name: "Other" },
  { id: "dermaplaning", name: "Dermaplaning", minutes: 45 },
  { id: "microdermabrasion", name: "Microdermabrasion", minutes: 45 },
  { id: "led", name: "LED Light Therapy", minutes: 30 },
  { id: "brow-lamination", name: "Brow lamination", minutes: 45 },
  { id: "brow-tint", name: "Brow tinting", minutes: 15 },
  { id: "lash-lift", name: "Lash lift", minutes: 45 },
  { id: "lash-tint", name: "Lash tint", minutes: 20 },
  { id: "lash-lift-tint", name: "Lash lift & tint", minutes: 60 }
];

BRIZZA.appointmentTypes = [
  { id: "consultation", name: "Consultation", minutes: 15, confirmName: "Consultation", confirmDraft: true, reasonIds: ["new-patient", "existing-patient"], deposit: 50 },
  { id: "neurotoxin", name: "Neurotoxin", minutes: 30, confirmName: "Neurotoxin", confirmDraft: true, reasonIds: ["botox", "jeuveau", "toxin-touch-up"] },
  { id: "filler", name: "Filler", minutes: 30, confirmName: "Filler", confirmDraft: true, reasonIds: ["juvederm", "volbella"] },
  { id: "dissolve", name: "Dissolve", minutes: 45, confirmName: "Dissolve", confirmDraft: true, reasonIds: ["dissolve-lips", "dissolve-undereye", "dissolve-cheeks", "dissolve-folds", "dissolve-body", "dissolve-other"], requiredRole: "MD / Admin" },
  { id: "facial", name: "Facial", minutes: 60, confirmName: "Facial", confirmDraft: true, reasonIds: ["mini-facial", "facial", "hydrafacial", "dermaplaning", "microdermabrasion", "led"] },
  { id: "chemical-peel", name: "Chemical Peel", minutes: 60, confirmName: "Chemical Peel", confirmDraft: true, reasonIds: ["chemical-peel"] },
  { id: "microneedling", name: "Microneedling", minutes: 75, confirmName: "Microneedling", confirmDraft: true, reasonIds: ["mn-face", "mn-face-neck", "mn-neck"] },
  { id: "wax", name: "Wax", minutes: 30, confirmName: "Wax", confirmDraft: true, reasonIds: ["eyebrows", "lips", "face"], requiredRole: "Aesthetician" },
  { id: "brows-lashes", name: "Brows & Lashes", minutes: 45, confirmName: "Brows & Lashes", confirmDraft: true, reasonIds: ["brow-lamination", "brow-tint", "lash-lift", "lash-tint", "lash-lift-tint"], requiredRole: "Aesthetician" },
  { id: "consult-treatment", name: "Consult & Treatment", minutes: 45, confirmName: "Consult & Treatment", confirmDraft: true, reasonIds: ["new-patient", "existing-patient"], deposit: 50 },
  { id: "follow-up", name: "Follow-up", minutes: 15, confirmName: "Follow-up", confirmDraft: true, reasonIds: ["follow-up", "botox", "jeuveau", "juvederm", "volbella", "mini-facial", "facial", "hydrafacial", "chemical-peel", "microneedling", "toxin-touch-up"] }
];

/* Jewel Box (palette B): ivory card body with a 24px jewel family band.
   Status is a 4px left stripe on the ivory body, below a 3px gap from the band. */
BRIZZA.CARD_CREAM = "#FFFCF6";
BRIZZA.CANCEL_FEE = 50;
BRIZZA.TYPE_FAMILIES = [
  { id: "injectables", name: "Injectables", short: "Injectables", types: ["Neurotoxin", "Filler", "Dissolve"], band: "#6A4BC4", bandFg: "#FFFFFF", tint: "#EEE9FB" },
  { id: "skin", name: "Skin", short: "Skin", types: ["Facial", "Chemical Peel", "Microneedling", "Hydrafacial", "Mini Facial", "Customized Facial"], band: "#0E8A6A", bandFg: "#FFFFFF", tint: "#E1F4EE" },
  { id: "wax", name: "Wax", short: "Wax", types: ["Wax"], band: "#E39B2D", bandFg: "#2B1D0E", tint: "#FCF0DC" },
  { id: "brows", name: "Brows & Lashes", short: "Brows & Lashes", types: ["Brows & Lashes"], band: "#D2457F", bandFg: "#FFFFFF", tint: "#FBE6EF" },
  { id: "consult", name: "Consult / Follow-up", short: "Consult", types: ["Consultation", "Follow-up"], band: "#2D74D6", bandFg: "#FFFFFF", tint: "#E3EEFB" },
  { id: "consult-treat", name: "Consult & Treatment", short: "Consult & Tx", types: ["Consult & Treatment"], band: "#E2604A", bandFg: "#FFFFFF", tint: "#FCE8E3" },
  { id: "admin", name: "Admin", short: "Admin", types: ["Admin", "Meeting", "Rep meeting", "Lunch", "Personal", "OFF"], band: "#8A9099", bandFg: "#FFFFFF", tint: "#EEF0F2" }
];
/* Back-compat type map: cards no longer fill with these; bands come from TYPE_FAMILIES. */
BRIZZA.TYPE_COLORS = {
  "Consultation": { bg: "#FFFCF6", fg: "#352820", bar: "#00589D" },
  "Neurotoxin": { bg: "#FFFCF6", fg: "#352820", bar: "#584682" },
  "Filler": { bg: "#FFFCF6", fg: "#352820", bar: "#584682" },
  "Dissolve": { bg: "#FFFCF6", fg: "#352820", bar: "#584682" },
  "Facial": { bg: "#FFFCF6", fg: "#352820", bar: "#026C52" },
  "Chemical Peel": { bg: "#FFFCF6", fg: "#352820", bar: "#026C52" },
  "Microneedling": { bg: "#FFFCF6", fg: "#352820", bar: "#026C52" },
  "Wax": { bg: "#FFFCF6", fg: "#352820", bar: "#D8A959" },
  "Follow-up": { bg: "#FFFCF6", fg: "#352820", bar: "#00589D" }
};
/* Official visit-status colors (STATUS_COLORS.md). Deep color for 4px stripes and solid pills. */
BRIZZA.STATUS_META = {
  "Scheduled": { color: "#6F6F6F", fg: "#FFFCF6", tint: "#E8E8E8", tintFg: "#352820", icon: "clock" },
  "Confirmed": { color: "#005E66", fg: "#FFFCF6", tint: "#D0E7E9", tintFg: "#352820", icon: "check" },
  "Checked in": { color: "#157A40", fg: "#FFFCF6", tint: "#D4E7D8", tintFg: "#352820", icon: "arrive" },
  "Ready for clinical": { color: "#00367C", fg: "#FFFCF6", tint: "#E0E1F5", tintFg: "#352820", icon: "wait" },
  "With clinical": { color: "#004F38", fg: "#FFFCF6", tint: "#D4E7DE", tintFg: "#352820", icon: "clinical" },
  "Ready for provider": { color: "#815600", fg: "#FFFCF6", tint: "#F0E0CE", tintFg: "#352820", icon: "wait" },
  "With provider": { color: "#771E51", fg: "#FFFCF6", tint: "#F3DDE6", tintFg: "#352820", icon: "provider" },
  "Ready for checkout": { color: "#8A558D", fg: "#FFFCF6", tint: "#ECDEEC", tintFg: "#352820", icon: "checkout" },
  "Checked out": { color: "#071D31", fg: "#FFFCF6", tint: "#DCE3EC", tintFg: "#352820", icon: "done" },
  "Canceled": { color: "#313539", fg: "#FFFCF6", tint: "#E3E3E4", tintFg: "#352820", icon: "cancel" },
  "No-show": { color: "#7F000F", fg: "#FFFCF6", tint: "#FCDBD6", tintFg: "#352820", icon: "noshow" }
};

/* Nicole-given prices (2026-11-18). Costs were not given — cost stays null/TBD. Quantity is entered by staff. */
BRIZZA.TAX_RATE = 0.08875;
BRIZZA.CATALOG = [
  { id: "botox", name: "Botox", kind: "product", unit: "unit", price: 21, cost: null, reorderPoint: 10, trackLots: true, trackOpenVial: true },
  { id: "jeuveau", name: "Jeuveau", kind: "product", unit: "unit", price: 17, cost: null, reorderPoint: 8, trackLots: true, trackOpenVial: true },
  { id: "juvederm", name: "Juvederm 1.0 cc", kind: "product", unit: "syringe", price: 900, cost: null, reorderPoint: 2, trackLots: true, trackOpenVial: true },
  { id: "volbella-055", name: "Volbella 0.55 cc", kind: "product", unit: "syringe", price: 750, cost: null, reorderPoint: 1, trackLots: true, trackOpenVial: true },
  { id: "volbella", name: "Volbella 1.0 cc", kind: "product", unit: "syringe", price: 900, cost: null, reorderPoint: 1, trackLots: true, trackOpenVial: true },
  { id: "consultation", name: "Consultation deposit", kind: "service", unit: "visit", price: 50, cost: null, reorderPoint: null, trackLots: false },
  { id: "follow-up", name: "Follow-up", kind: "service", unit: "visit", price: 150, cost: null, reorderPoint: null, trackLots: false, note: "Complimentary within 14 days of a paid treatment" },
  { id: "dissolve", name: "Dissolve", kind: "service", unit: "session", price: 550, cost: null, reorderPoint: null, trackLots: false },
  { id: "dissolve-extra", name: "Dissolve extra vial", kind: "service", unit: "vial", price: 400, cost: null, reorderPoint: null, trackLots: false },
  { id: "mini-facial", name: "Mini Facial", kind: "service", unit: "session", price: 225, cost: null, reorderPoint: null, trackLots: false },
  { id: "facial", name: "Facial", kind: "service", unit: "session", price: 325, cost: null, reorderPoint: null, trackLots: false },
  { id: "hydrafacial", name: "Hydrafacial", kind: "service", unit: "session", price: 375, cost: null, reorderPoint: null, trackLots: false },
  { id: "chemical-peel", name: "Chemical Peel", kind: "service", unit: "session", price: 425, cost: null, reorderPoint: 2, trackLots: true, trackOpenVial: false },
  { id: "microneedling", name: "Microneedling", kind: "service", unit: "session", price: 550, cost: null, reorderPoint: null, trackLots: false },
  { id: "dermaplaning", name: "Dermaplaning", kind: "service", unit: "session", price: 125, cost: null, reorderPoint: null, trackLots: false },
  { id: "microdermabrasion", name: "Microdermabrasion", kind: "service", unit: "session", price: 150, cost: null, reorderPoint: null, trackLots: false },
  { id: "led", name: "LED Light Therapy", kind: "service", unit: "session", price: 75, cost: null, reorderPoint: null, trackLots: false },
  { id: "brow-lamination", name: "Brow lamination", kind: "service", unit: "session", price: 95, cost: null, reorderPoint: null, trackLots: false },
  { id: "brow-tint", name: "Brow tinting", kind: "service", unit: "session", price: 30, cost: null, reorderPoint: null, trackLots: false },
  { id: "lash-lift", name: "Lash lift", kind: "service", unit: "session", price: 95, cost: null, reorderPoint: null, trackLots: false },
  { id: "lash-tint", name: "Lash tint", kind: "service", unit: "session", price: 35, cost: null, reorderPoint: null, trackLots: false },
  { id: "lash-lift-tint", name: "Lash lift & tint", kind: "service", unit: "session", price: 120, cost: null, reorderPoint: null, trackLots: false },
  { id: "consult-treatment", name: "Consult & Treatment deposit", kind: "service", unit: "visit", price: 50, cost: null, reorderPoint: null, trackLots: false },
  { id: "eyebrow-wax", name: "Eyebrow Wax", kind: "service", unit: "session", price: 55, cost: null, reorderPoint: null, trackLots: false },
  { id: "lip-wax", name: "Lip Wax", kind: "service", unit: "session", price: 25, cost: null, reorderPoint: null, trackLots: false },
  { id: "face-wax", name: "Face Wax", kind: "service", unit: "session", price: 85, cost: null, reorderPoint: null, trackLots: false },
  /* v35 packages (sample prices) */
  { id: "pkg-atelier-100", name: "Atelier 100 · Neuromodulator Reserve", kind: "package", unit: "package", price: 1850, listValue: 2100, cost: null, reorderPoint: null, trackLots: false, note: "100 units of Botox, used across visits within 12 months." },
  { id: "pkg-lumiere", name: "Lumière Glow Ritual", kind: "package", unit: "package", price: 1195, listValue: 1310, cost: null, reorderPoint: null, trackLots: false, note: "3 Hydrafacials plus SkinCeuticals C E Ferulic for home care." },
  { id: "pkg-sculpt-duo", name: "Sculpt & Refine Duo", kind: "package", unit: "package", price: 1650, listValue: 1800, cost: null, reorderPoint: null, trackLots: false, note: "2 syringes of Juvederm 1.0 cc, placed in one or two visits." },
  { id: "pkg-renewal", name: "Renewal Collagen Series", kind: "package", unit: "package", price: 1450, listValue: 1696, cost: null, reorderPoint: null, trackLots: false, note: "3 Microneedling sessions plus EltaMD UV Clear SPF 46." },
  { id: "membership-bank", name: "Treatment Bank", kind: "membership", unit: "month", price: 150, cost: null, reorderPoint: null, trackLots: false, note: "Monthly dues bank toward any treatment." },
  { id: "membership-skin", name: "Skin plan", kind: "membership", unit: "month", price: 225, cost: null, reorderPoint: null, trackLots: false, note: "One monthly facial plus member pricing on skin care." },
  { id: "retail-ce-ferulic", name: "SkinCeuticals C E Ferulic 30 ml", kind: "retail", unit: "bottle", price: 185, cost: null, reorderPoint: 2, trackLots: false },
  { id: "retail-triple-lipid", name: "SkinCeuticals Triple Lipid Restore 2:4:2", kind: "retail", unit: "bottle", price: 155, cost: null, reorderPoint: 2, trackLots: false },
  { id: "retail-spf", name: "SkinCeuticals Physical Fusion UV Defense SPF 50", kind: "retail", unit: "bottle", price: 45, cost: null, reorderPoint: 2, trackLots: false },
  { id: "retail-eltamd", name: "EltaMD UV Clear SPF 46 1.7 oz", kind: "retail", unit: "bottle", price: 46, cost: null, reorderPoint: 2, trackLots: false },
  { id: "retail-ptiox", name: "SkinCeuticals P-TIOX Anti-Wrinkle Peptide Cream", kind: "retail", unit: "bottle", price: 150, cost: null, reorderPoint: 2, trackLots: false }
];

BRIZZA.QUOTE_TEMPLATES = [
  {
    id: "injector-quote",
    name: "Injector quote",
    role: "NP Injector",
    wording: "This injector quote outlines the recommended neuromodulator or filler plan for this visit. Treatment areas and unit or syringe counts are confirmed at the appointment.",
    recommendedPlan: "A personalized injectable plan will be confirmed at the visit.",
    treatmentArea: "",
    depositRequired: false,
    depositAmount: null,
    disclaimer: "This is an estimate. The final price may vary.",
    lines: [
      { kind: "product", catalogId: "botox", name: "Botox", unit: "unit", unitPrice: 21, qty: null },
      { kind: "product", catalogId: "juvederm", name: "Juvederm 1.0 cc", unit: "syringe", unitPrice: 900, qty: null },
      { kind: "package", catalogId: "botox", name: "Package or series (optional)", unit: "package", unitPrice: null, qty: null },
      { kind: "discount", name: "Discount (optional)", unit: "amount", unitPrice: null, qty: null }
    ]
  },
  {
    id: "aesthetician-quote",
    name: "Aesthetician quote",
    role: "Aesthetician",
    wording: "This aesthetician quote outlines the recommended skin and facial care plan. The number of sessions and any package or series pricing are confirmed at the visit.",
    recommendedPlan: "A personalized skin-care plan will be confirmed at the visit.",
    treatmentArea: "",
    depositRequired: false,
    depositAmount: null,
    disclaimer: "This is an estimate. The final price may vary.",
    lines: [
      { kind: "service", catalogId: "hydrafacial", name: "Hydrafacial", unit: "session", unitPrice: 375, qty: null },
      { kind: "service", catalogId: "facial", name: "Facial", unit: "session", unitPrice: 325, qty: null },
      { kind: "service", catalogId: "chemical-peel", name: "Chemical Peel", unit: "session", unitPrice: 425, qty: null },
      { kind: "service", catalogId: "microneedling", name: "Microneedling", unit: "session", unitPrice: 550, qty: null },
      { kind: "package", catalogId: "hydrafacial", name: "Hydrafacial series of 3", unit: "series", unitPrice: 1125, qty: null },
      { kind: "discount", name: "Discount (optional)", unit: "amount", unitPrice: null, qty: null }
    ]
  }
];

BRIZZA.ADJUST_REASONS = ["Waste", "Expired", "Damaged", "Count correction", "Return to vendor", "Other"];
BRIZZA.DOC_CATEGORIES = ["Patient Intake", "Consent", "Payment", "Quotes"];
BRIZZA.NOTE_STATUSES = ["Draft", "Ready for review", "Finalized", "Amended"];
BRIZZA.INVENTORY_ROLES = ["MD / Admin", "Clinic Manager"];
BRIZZA.VENDORS = ["Allergan (sample vendor)", "SkinMedica (sample vendor)", "Clinic supply (sample)"];

BRIZZA.POS_LINE_KINDS = ["service", "product", "membership", "package", "prepayment", "quote"];
BRIZZA.QUOTE_STATUSES = ["Draft", "Sent", "Accepted", "Expired", "Converted"];

/* Facial reasons Mini Facial / Facial / Hydrafacial now attach to the Facial appointment type. */

/* One merged visit-status list (schedule + rooming). Canceled is schedule-only.
   Ready for clinical and later also appear on the rooming board. */
BRIZZA.VISIT_STATUSES = [
  "Scheduled", "Confirmed", "Checked in", "No-show", "Canceled",
  "Ready for clinical", "With clinical", "Ready for provider", "With provider", "Ready for checkout", "Checked out"
];
BRIZZA.SCHEDULE_ONLY_STATUSES = ["Scheduled", "Confirmed", "Checked in", "No-show", "Canceled"];
BRIZZA.ROOMING_BOARD_STATUSES = ["Checked in", "Ready for clinical", "With clinical", "Ready for provider", "With provider", "Ready for checkout", "Checked out"];
/* Patient flow columns use official visit statuses (Nicole, Ops Q13). Architect had modeled separate rooming-step labels; see Round 16 conflicts. */
BRIZZA.ROOMING_FLOW_BUCKETS = [
  { id: "arrived", label: "Checked in · Ready for clinical", statuses: ["Checked in", "Ready for clinical"] },
  { id: "with-clinical", label: "With clinical", statuses: ["With clinical"] },
  { id: "ready-provider", label: "Ready for provider", statuses: ["Ready for provider"] },
  { id: "with-provider", label: "With provider", statuses: ["With provider"] },
  { id: "checkout", label: "Ready for checkout · Checked out", statuses: ["Ready for checkout", "Checked out"] }
];
BRIZZA.STATUS_DOTS = {
  "Scheduled": "#6F6F6F",
  "Confirmed": "#005E66",
  "Checked in": "#157A40",
  "No-show": "#7F000F",
  "Canceled": "#313539",
  "Ready for clinical": "#00367C",
  "With clinical": "#004F38",
  "Ready for provider": "#815600",
  "With provider": "#771E51",
  "Ready for checkout": "#8A558D",
  "Checked out": "#071D31"
};
/* Back-compat alias used by a few leftover labels; prefer VISIT_STATUSES. */
BRIZZA.appointmentStatuses = BRIZZA.VISIT_STATUSES;
/* consultationOutcomes and treatmentStatuses moved to _superseded/consultation-treatment-status-r6.js (Round 7). */
BRIZZA.patientStatuses = ["Active", "Inactive", "Discharged/Closed"];
BRIZZA.paymentStatuses = ["Unpaid", "Partially Paid", "Paid", "Refunded", "Voided"];
BRIZZA.invoiceStatuses = ["Draft", "Issued", "Partially Paid", "Paid", "Overdue", "Voided", "Refunded"];
BRIZZA.BOOKING_TIMES = ["10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30"];
/* Treatment rooms are Suites only (BRIZZA.SUITES). The old Room 1–3 field was removed. */
BRIZZA.STAFF = [
  { id: "rossi", short: "Rossi", name: "Dr. Valentina A. Rossi, MD", role: "MD / Admin", title: "Owner", credential: "MD", isProvider: true, isMd: true },
  { id: "costa", short: "Costa", name: "Alessia Costa, NP", role: "NP Injector", title: "Injector", credential: "NP", isProvider: true },
  { id: "hayes", short: "Hayes", name: "Stella Hayes, LE", role: "Aesthetician", title: "Aesthetician", credential: "LE", isProvider: true },
  { id: "lily", short: "Morgan", name: "Lily Morgan", role: "Clinic Manager", title: "Clinic Manager", isProvider: false },
  { id: "blair", short: "Brooks", name: "Blair Brooks", role: "Marketing Specialist", title: "Marketing", isProvider: false },
  { id: "serena", short: "Collins", name: "Serena Collins", role: "Clinical Coordinator", title: "Clinical Coordinator", isProvider: false },
  { id: "ortiz", short: "Ortiz", name: "Camila Ortiz", role: "Medical Assistant", title: "Medical Assistant", isProvider: false }
];
/* Real calendar holidays — not shifted with sample data. */
/* Major US holidays (and weekday observations when the date falls on a weekend).
   Not shifted with sample data. Nicole confirmed (Round 17 answers, Nov 27):
   close Columbus Day / Indigenous Peoples' Day and the Friday after Thanksgiving. */
BRIZZA.HOLIDAYS = {
  "2026-01-01": "New Year's Day",
  "2026-01-19": "Martin Luther King Jr. Day",
  "2026-02-16": "Presidents' Day",
  "2026-05-25": "Memorial Day",
  "2026-06-19": "Juneteenth",
  "2026-07-03": "Independence Day (observed)",
  "2026-07-04": "Independence Day",
  "2026-09-07": "Labor Day",
  "2026-10-12": "Columbus Day",
  "2026-11-11": "Veterans Day",
  "2026-11-26": "Thanksgiving",
  "2026-11-27": "Friday after Thanksgiving",
  "2026-12-25": "Christmas",
  "2027-01-01": "New Year's Day",
  "2027-01-18": "Martin Luther King Jr. Day",
  "2027-02-15": "Presidents' Day",
  "2027-05-31": "Memorial Day",
  "2027-06-18": "Juneteenth (observed)",
  "2027-06-19": "Juneteenth",
  "2027-07-04": "Independence Day",
  "2027-07-05": "Independence Day (observed)",
  "2027-09-06": "Labor Day",
  "2027-10-11": "Columbus Day",
  "2027-11-11": "Veterans Day",
  "2027-11-25": "Thanksgiving",
  "2027-11-26": "Friday after Thanksgiving",
  "2027-12-24": "Christmas (observed)",
  "2027-12-25": "Christmas"
};
BRIZZA.PROVIDERS = BRIZZA.STAFF.filter(function (s) { return s.isProvider; }).map(function (s) { return s.name; });


BRIZZA.ROLES = [
  "MD / Admin",
  "Clinic Manager",
  "Clinical Coordinator",
  "NP Injector",
  "Aesthetician",
  "Medical Assistant",
  "Marketing Specialist"
];
BRIZZA.ROOMING_STATUSES = BRIZZA.ROOMING_BOARD_STATUSES;
/* Admin block reasons as specified for this mockup; not an approved V1 catalog. */

/* Mockup lunch windows (Nicole asked to stagger Clinical Coordinator and MA; exact times were not given).
   Clinical Coordinator 12:00–1:00 p.m., MA 1:00–2:00 p.m. Providers use a Lunch block on the date,
   a same-location gap in their availability template (1:00–2:00 p.m. for every provider, including Hayes),
   or 1:00–2:00 p.m. as a default. */
BRIZZA.STAFF_LUNCH = {
  "Clinical Coordinator": { start: "12:00", end: "13:00" },
  "Medical Assistant": { start: "13:00", end: "14:00" }
};

BRIZZA.BLOCK_REASONS = ["Meeting", "Rep meeting", "Lunch", "Personal", "OFF"];
BRIZZA.CLINIC_TIMES = ["10:00","10:30","11:00","11:30","12:00","12:30","13:00","13:30","14:00","14:30","15:00","15:30","16:00","16:30","17:00","17:30","18:00"];

/* Config list for new-patient visits. Add options here (see README). */
BRIZZA.consultingFor = ["Toxins", "Fillers", "Dissolve", "Facial", "Wax", "Microneedling", "Brows & Lashes", "Chemical Peel"];

BRIZZA.CLINICAL_NOTE_ROLES = ["NP Injector", "Aesthetician"];

BRIZZA.SUITES = [
  { id: "SUITE-1", name: "Suite 1", service: "Aesthetics" },
  { id: "SUITE-2", name: "Suite 2", service: "Injectables" },
  { id: "SUITE-3", name: "Suite 3", service: "Injectables" }
];

/* Availability templates (in-memory). Color defaults to a white/cream card. */
BRIZZA.AVAILABILITY_ROLES = ["MD / Admin", "Clinic Manager"];
BRIZZA.availabilityTemplates = [
  { id: "AVT-1001", provider: "Dr. Valentina A. Rossi, MD", color: "#FFFCF6", startDate: "2026-11-02", endDate: null, everyNWeeks: 1, days: [1, 2, 3, 4, 5],
    blocks: [
      { locationId: "LOC-MANHATTAN", start: "10:00", end: "13:00" },
      { locationId: "LOC-MANHATTAN", start: "14:00", end: "18:00" }
    ] },
  { id: "AVT-1002", provider: "Alessia Costa, NP", color: "#FFFCF6", startDate: "2026-11-02", endDate: null, everyNWeeks: 1, days: [1, 2, 3, 4, 5],
    blocks: [
      { locationId: "LOC-MANHATTAN", start: "10:00", end: "12:00" },
      { locationId: "LOC-MANHATTAN", start: "13:30", end: "18:00" }
    ] },
  { id: "AVT-1003", provider: "Stella Hayes, LE", color: "#FFFCF6", startDate: "2026-11-02", endDate: null, everyNWeeks: 1, days: [1, 2, 3, 4, 5],
    blocks: [
      { locationId: "LOC-MANHATTAN", start: "10:00", end: "13:00" },
      { locationId: "LOC-MANHATTAN", start: "14:00", end: "18:00" }
    ] }
];


/* Draft clinical note templates — Open question. Not taken from the SOPs or V1 documents.
   Unit/amount fields stay empty (no example values) and are not required. */
BRIZZA.NOTE_TEMPLATES = [
  { id: "inj-consult", name: "Injectables Consult", draft: true, source: "Draft templates – Open question.",
    sections: [
      { id: "visit", title: "Visit", fields: [
        { id: "chiefConcern", label: "Chief concern", required: true, type: "text" },
        { id: "areasDiscussed", label: "Areas discussed", required: true, type: "text" },
        { id: "recommendations", label: "Recommendations", required: true, type: "textarea" }
      ]},
    ]},
  { id: "inj-followup", name: "Injectables Follow-up", draft: true, source: "Draft templates – Open question.",
    sections: [
      { id: "visit", title: "Visit", fields: [
        { id: "visitReason", label: "Visit reason", required: true, type: "text" },
        { id: "responseSince", label: "Response since last visit", required: true, type: "textarea" },
        { id: "plan", label: "Plan", required: true, type: "textarea" }
      ]}
    ]},
  { id: "inj-procedure", name: "Injectables Procedure", draft: true, source: "Draft templates – Open question.",
    sections: [
      { id: "treatment", title: "Treatment", fields: [
        { id: "areasTreated", label: "Areas treated", required: true, type: "text" },
        { id: "productLot", label: "Product / lot", required: true, type: "text" },
        { id: "unitsDocumented", label: "Units documented", required: false, type: "text" },
        { id: "techniqueNotes", label: "Technique notes", required: true, type: "textarea" }
      ]},
      { id: "consent", title: "Consent and aftercare", fields: [
        { id: "consentConfirmed", label: "Consent confirmed", required: true, type: "select", options: ["Yes", "No"] },
        { id: "aftercareGiven", label: "Aftercare given", required: true, type: "select", options: ["Yes", "No"] }
      ]}
    ]},
  { id: "aes-consult", name: "Aesthetician Consult", draft: true, source: "Draft templates – Open question.",
    sections: [
      { id: "visit", title: "Visit", fields: [
        { id: "chiefConcern", label: "Chief concern", required: true, type: "text" },
        { id: "skinObservations", label: "Skin observations", required: true, type: "textarea" },
        { id: "recommendedService", label: "Recommended service", required: true, type: "text" }
      ]}
    ]},
  { id: "aes-followup", name: "Aesthetician Follow-up", draft: true, source: "Draft templates – Open question.",
    sections: [
      { id: "visit", title: "Visit", fields: [
        { id: "visitReason", label: "Visit reason", required: true, type: "text" },
        { id: "responseSince", label: "Response since last visit", required: true, type: "textarea" },
        { id: "plan", label: "Plan", required: true, type: "textarea" },
        { id: "aftercareGiven", label: "Aftercare given", required: true, type: "select", options: ["Yes", "No"] }
      ]}
    ]},
  { id: "aes-procedure", name: "Aesthetician Procedure", draft: true, source: "Draft templates – Open question.",
    sections: [
      { id: "treatment", title: "Treatment", fields: [
        { id: "skinType", label: "Skin type / Fitzpatrick", required: true, type: "select", options: ["Fitzpatrick I", "Fitzpatrick II", "Fitzpatrick III", "Fitzpatrick IV", "Fitzpatrick V", "Fitzpatrick VI"] },
        { id: "skinConcerns", label: "Skin concerns", required: true, type: "textarea" },
        { id: "servicePerformed", label: "Service performed", required: true, type: "text" },
        { id: "treatmentSettings", label: "Treatment / settings", required: false, type: "textarea" },
        { id: "tolerability", label: "Tolerability", required: true, type: "select", options: ["Well tolerated", "Some discomfort was recorded", "Other"] },
        { id: "postCare", label: "Post-care", required: true, type: "textarea" }
      ]},
      { id: "consent", title: "Consent", fields: [
        { id: "consentConfirmed", label: "Consent confirmed", required: true, type: "select", options: ["Yes", "No"] }
      ]}
    ]}
];

/* v35 note types (EMA / ModMed used as inspiration only): Consultation, Cosmetic Procedure (NP Injector),
   Aesthetic Treatment (Aesthetician), Follow Up / Concern, Microneedling (NP Injector + Aesthetician).
   Mostly multi-select checkboxes; sections spawn from the chief concern / procedure picks (showIf "has").
   The six older templates stay for existing notes but are hidden from new notes. */
(function () {
  const cg = function (id, label, options, req, extra) { return Object.assign({ id: id, label: label, type: "checkbox-group", options: options, required: !!req }, extra || {}); };
  const sel = function (id, label, options, req, extra) { return Object.assign({ id: id, label: label, type: "select", options: options, required: !!req }, extra || {}); };
  const rad = function (id, label, options, req, extra) { return Object.assign({ id: id, label: label, type: "radio", options: options, required: !!req }, extra || {}); };
  const txt = function (id, label, req, extra) { return Object.assign({ id: id, label: label, type: "text", required: !!req }, extra || {}); };
  const area = function (id, label, req, extra) { return Object.assign({ id: id, label: label, type: "textarea", required: !!req }, extra || {}); };
  const chk = function (id, label, req, extra) { return Object.assign({ id: id, label: label, type: "checkbox", required: !!req }, extra || {}); };
  const num = function (id, label, unit, req, extra) { return Object.assign({ id: id, label: label, type: "number", unit: unit || "", required: !!req }, extra || {}); };
  const SCREEN = ["None of these", "Pregnant or breastfeeding", "Active infection or cold sore at site", "Isotretinoin in last 6 months", "Autoimmune or neuromuscular condition", "Blood thinners / NSAIDs", "Keloid history", "Recent dental work or vaccine (2 weeks)"];
  const map = { id: "bodyMap", type: "facemap", label: "Body Map", width: "full" };
  BRIZZA.NOTE_TEMPLATES.forEach(function (t) { t.legacy = true; });
  BRIZZA.NOTE_TEMPLATES = BRIZZA.NOTE_TEMPLATES.concat([
    { id: "consultation", name: "Consultation", source: "v35 note type (EMA-inspired, sample).", roles: ["NP Injector", "Aesthetician"],
      sections: [
        { id: "concern", title: "Chief concern", fields: [
          cg("chiefConcerns", "Chief concern (pick all that apply)", ["Fine lines & wrinkles", "Volume loss", "Lip enhancement", "Under-eye", "Jawline & chin", "Skin texture & tone", "Acne / acne scarring", "Pigmentation", "Redness", "Unwanted hair", "Brows & lashes", "Other"], true),
          txt("concernWords", "In the patient's words", false),
          cg("goals", "Goals", ["Natural refresh", "Prevention", "Correction", "Maintenance", "Event coming up"], false),
          cg("screening", "Screening", SCREEN, true)
        ]},
        { id: "wrinkles", title: "Lines & wrinkles", showIf: { field: "chiefConcerns", has: ["Fine lines & wrinkles"] }, fields: [
          cg("lineAreas", "Areas", ["Forehead", "Glabella", "Crow's feet", "Bunny lines", "Perioral", "Neck bands", "Masseter / jaw"], true),
          rad("lineType", "Lines are", ["Dynamic", "Static", "Both"], false),
          sel("priorToxin", "Prior neurotoxin", ["Never", "Within 3 months", "3–6 months ago", "Over 6 months ago"], false)
        ]},
        { id: "volume", title: "Volume & lips", showIf: { field: "chiefConcerns", has: ["Volume loss", "Lip enhancement", "Under-eye", "Jawline & chin"] }, fields: [
          cg("volumeAreas", "Areas", ["Lips", "Cheeks", "Temples", "Under-eye", "Nasolabial folds", "Marionette lines", "Chin", "Jawline"], true),
          sel("priorFiller", "Prior filler", ["Never", "Hyaluronic acid filler", "Other filler", "Not sure"], false)
        ]},
        { id: "skin", title: "Skin", showIf: { field: "chiefConcerns", has: ["Skin texture & tone", "Acne / acne scarring", "Pigmentation", "Redness"] }, fields: [
          sel("fitz", "Fitzpatrick", ["I", "II", "III", "IV", "V", "VI"], true),
          cg("skinType", "Skin type", ["Normal", "Dry", "Oily", "Combination", "Sensitive"], false),
          cg("routine", "Current routine", ["Daily SPF", "Retinoid", "Vitamin C", "Exfoliating acids", "None"], false)
        ]},
        { id: "hairbrow", title: "Hair, brows & lashes", showIf: { field: "chiefConcerns", has: ["Unwanted hair", "Brows & lashes"] }, fields: [
          cg("hairAreas", "Areas", ["Brows", "Lashes", "Lip", "Chin", "Face", "Underarms"], true)
        ]},
        { id: "plan", title: "Plan", fields: [
          cg("recommended", "Recommended", ["Neurotoxin", "Dermal filler", "Dissolve", "Microneedling", "Chemical peel", "Hydrafacial", "Facial", "Dermaplaning", "LED light therapy", "Wax", "Brow lamination", "Lash lift & tint", "Skincare"], true),
          cg("planDone", "Done today", ["Risks, benefits and alternatives discussed", "Quote given", "Photos taken", "Same-day treatment booked"], false),
          sel("followUp", "Follow up", ["As needed", "2 weeks", "4 weeks", "3 months"], false),
          area("planNotes", "Notes", false)
        ]}
      ]},
    { id: "cos-procedure", name: "Cosmetic Procedure", source: "v35 note type (EMA-inspired, sample).", roles: ["NP Injector"], hasProducts: "injectables",
      sections: [
        { id: "pre", title: "Pre-procedure", fields: [
          cg("procedures", "Procedure (pick all done)", ["Neurotoxin", "Dermal filler", "Dissolve"], true),
          cg("screening", "Screening", SCREEN, true),
          { id: "consent", label: "Consent", type: "consent-attach", required: true },
          cg("prep", "Prep", ["Photos taken", "Makeup removed", "Cleansed with antiseptic", "Topical numbing", "Ice"], false)
        ]},
        { id: "map", title: "Body Map", fields: [map] },
        { id: "toxin", title: "Neurotoxin", showIf: { field: "procedures", has: ["Neurotoxin"] }, fields: [
          txt("toxinLot", "Lot number", true),
          sel("dilution", "Dilution", ["2.5 mL / 100 U", "2 mL / 100 U", "1 mL / 50 U", "Other"], false),
          cg("toxinTechnique", "Technique", ["Intramuscular", "Intradermal", "Superficial", "Microdroplet"], false)
        ]},
        { id: "filler", title: "Filler", showIf: { field: "procedures", has: ["Dermal filler"] }, fields: [
          txt("fillerLot", "Lot number(s)", true),
          cg("fillerTechnique", "Technique", ["Needle", "Cannula", "Linear threading", "Serial puncture", "Fanning", "Bolus"], false),
          chk("aspirated", "Aspiration / slow low-pressure injection observed", false)
        ]},
        { id: "dissolve", title: "Dissolve", showIf: { field: "procedures", has: ["Dissolve"] }, fields: [
          cg("dissolveAreas", "Areas", ["Lips", "Undereye", "Cheeks", "Facial folds", "Body", "Other"], true),
          sel("patchTest", "Patch test", ["Done, negative", "Not done", "Not needed"], false)
        ]},
        { id: "post", title: "Post-procedure", fields: [
          rad("tolerance", "Tolerance", ["Well tolerated", "Mild discomfort", "Other"], true),
          cg("reaction", "Immediate response", ["None", "Erythema", "Edema", "Pinpoint bleeding", "Bruising", "Blanching (treated)"], false),
          chk("aftercareGiven", "Aftercare given", true),
          sel("followUp", "Follow up", ["2 weeks", "4 weeks", "12 weeks", "As needed"], false)
        ]}
      ]},
    { id: "aes-treatment", name: "Aesthetic Treatment", source: "v35 note type (EMA-inspired, sample).", roles: ["Aesthetician"], hasProducts: "aesthetics",
      sections: [
        { id: "service", title: "Service", fields: [
          cg("services", "Services", ["Facial", "Hydrafacial", "Mini facial", "Chemical peel", "Dermaplaning", "Microdermabrasion", "LED light therapy", "Wax", "Brow lamination", "Brow tinting", "Lash lift", "Lash tint", "Lash lift & tint"], true),
          cg("addons", "Add-ons", ["LED", "Dermaplaning", "High frequency", "Extractions", "Eye treatment", "Lip treatment", "Jelly mask"], false),
          { id: "consent", label: "Consent", type: "consent-attach", required: false }
        ]},
        { id: "skin", title: "Skin assessment", showIf: { field: "services", has: ["Facial", "Hydrafacial", "Mini facial", "Chemical peel", "Dermaplaning", "Microdermabrasion", "LED light therapy"] }, fields: [
          sel("fitz", "Fitzpatrick", ["I", "II", "III", "IV", "V", "VI"], true),
          cg("skinType", "Skin type", ["Normal", "Dry", "Oily", "Combination", "Sensitive"], false),
          cg("skinConcerns", "Concerns observed", ["Congestion", "Dehydration", "Fine lines", "Pigmentation", "Redness", "Texture", "Active acne"], false)
        ]},
        { id: "peel", title: "Peel", showIf: { field: "services", has: ["Chemical peel"] }, fields: [
          sel("peelProduct", "Peel", ["Lactic 30%", "Glycolic 30%", "Salicylic 20%", "Jessner's", "TCA 15%"], true),
          num("layers", "Layers", "", false),
          sel("frost", "Frost", ["None", "Level 1", "Level 2"], false)
        ]},
        { id: "brows", title: "Wax, brows & lashes", showIf: { field: "services", has: ["Wax", "Brow lamination", "Brow tinting", "Lash lift", "Lash tint", "Lash lift & tint"] }, fields: [
          cg("waxAreas", "Areas", ["Brows", "Lip", "Chin", "Face", "Lashes"], false),
          sel("tintShade", "Tint shade", ["Light brown", "Medium brown", "Dark brown", "Black", "Not used"], false),
          chk("patchDone", "Patch test on file", false)
        ]},
        { id: "map", title: "Body Map", fields: [map] },
        { id: "after", title: "Aftercare", fields: [
          rad("tolerance", "Tolerance", ["Well tolerated", "Mild redness", "Other"], true),
          chk("aftercareGiven", "Aftercare given", false),
          cg("homeCare", "Home care recommended", ["Gentle cleanser", "Hydrating serum", "Vitamin C", "Daily SPF 50", "Barrier cream"], false),
          sel("rebook", "Rebook", ["2 weeks", "4 weeks", "6 weeks", "As needed"], false)
        ]}
      ]},
    { id: "followup-concern", name: "Follow Up / Concern", source: "v35 note type (EMA-inspired, sample).", roles: ["NP Injector", "Aesthetician"],
      sections: [
        { id: "reason", title: "Reason", fields: [
          cg("fuReason", "Reason", ["Routine follow-up", "Touch-up", "Results check", "Concern after treatment"], true),
          cg("fuTreatment", "Treatment followed up", ["Neurotoxin", "Dermal filler", "Dissolve", "Microneedling", "Chemical peel", "Facial", "Wax / brows / lashes"], true),
          sel("daysSince", "Time since treatment", ["Under 1 week", "1–2 weeks", "2–4 weeks", "Over 4 weeks"], false)
        ]},
        { id: "concern", title: "Concern", showIf: { field: "fuReason", has: ["Concern after treatment"] }, fields: [
          cg("symptoms", "Findings", ["Asymmetry", "Bruising", "Swelling", "Lump / nodule", "Redness", "Pain", "Heaviness / ptosis", "Breakout", "Other"], true),
          rad("severity", "Severity", ["Mild", "Moderate", "Severe"], true),
          cg("redFlags", "Red flags (escalate to MD / Admin)", ["None", "Blanching or mottling", "Vision change", "Severe pain", "Fever"], true)
        ]},
        { id: "results", title: "Results", fields: [
          rad("satisfaction", "Patient satisfaction", ["Very happy", "Happy", "Neutral", "Unhappy"], false),
          sel("touchUp", "Touch-up today", ["No", "Yes"], false),
          txt("touchUpUnits", "Touch-up product and amount", true, { showIf: { field: "touchUp", equals: "Yes" } })
        ]},
        { id: "plan", title: "Plan", fields: [
          cg("fuPlan", "Plan", ["Reassurance", "Cold compress", "Warm compress", "Touch-up done", "Dissolve booked", "Refer to MD / Admin", "Photos taken", "Follow up scheduled"], true),
          area("fuNotes", "Notes", false)
        ]}
      ]},
    { id: "microneedling", name: "Microneedling", source: "v35 note type (EMA-inspired, sample).", roles: ["NP Injector", "Aesthetician"], hasProducts: "microneedling",
      sections: [
        { id: "treatment", title: "Treatment", fields: [
          cg("mnAreas", "Areas", ["Face", "Face & Neck", "Neck", "Décolleté", "Acne scars"], true),
          cg("screening", "Screening", SCREEN, true),
          { id: "consent", label: "Consent", type: "consent-attach", required: true },
          sel("depth", "Needle depth", ["0.5 mm", "1.0 mm", "1.5 mm", "2.0 mm", "2.5 mm"], true),
          num("passes", "Passes", "", false),
          cg("serum", "Glide / serum", ["Hyaluronic acid", "Growth factor", "Exosomes", "PRP"], false),
          sel("numbing", "Numbing time", ["None", "15 min", "30 min", "45 min"], false)
        ]},
        { id: "map", title: "Body Map", fields: [map] },
        { id: "after", title: "Aftercare", fields: [
          cg("endpoint", "Endpoint", ["Even erythema", "Pinpoint bleeding", "Stopped early"], false),
          rad("tolerance", "Tolerance", ["Well tolerated", "Mild discomfort", "Other"], true),
          chk("aftercareGiven", "Aftercare given", true),
          sel("nextSession", "Next session", ["4 weeks", "6 weeks", "As needed"], false)
        ]}
      ]}
  ]);
})();


BRIZZA.NOTE_BUILDER = {
  "inj-consult": [
    { id: "chiefConcernTopic", label: "Chief concern", type: "select", required: true,
      options: ["Wrinkle relaxation", "Volume", "Facial balancing", "Skin quality", "Other"],
      sentence: "The chief concern documented for this visit is {chiefConcernTopic}." },
    { id: "chiefConcern", label: "Chief concern in the patient's words", type: "text", required: true,
      showIf: { field: "chiefConcernTopic", filled: true },
      sentence: "In the patient's words, the concern was described as follows: {chiefConcern}." },
    { id: "areasDiscussed", label: "Areas discussed", type: "select", required: true,
      options: ["Upper face", "Midface", "Lower face", "Neck", "More than one area", "Other"],
      sentence: "The areas discussed during this visit were recorded as {areasDiscussed}." },
    { id: "areasDiscussedDetail", label: "Which areas were discussed?", type: "text", required: true,
      showIf: { field: "areasDiscussed", in: ["More than one area", "Other"] },
      sentence: "Additional detail about the areas discussed was recorded as follows: {areasDiscussedDetail}." },
    { id: "recommendationsKind", label: "Recommendations", type: "select", required: true,
      options: ["Review options at a later visit", "Treatment options were discussed", "Other"] },
    { id: "recommendations", label: "Recommendation detail", type: "textarea", required: true,
      showIf: { field: "recommendationsKind", filled: true },
      sentence: "The recommendation documented for this visit is as follows: {recommendations}." }
  ],
  "inj-followup": [
    { id: "visitReason", label: "Visit reason", type: "select", required: true,
      options: ["Planned follow-up", "Concern since last visit", "Other"],
      sentence: "The reason documented for this follow-up visit is {visitReason}." },
    { id: "visitReasonDetail", label: "Visit reason detail", type: "text", required: true,
      showIf: { field: "visitReason", in: ["Concern since last visit", "Other"] },
      sentence: "Additional detail about the visit reason was recorded as follows: {visitReasonDetail}." },
    { id: "responseSince", label: "Response since last visit", type: "textarea", required: true,
      sentence: "The response since the last visit was recorded as follows: {responseSince}." },
    { id: "plan", label: "Plan", type: "textarea", required: true,
      sentence: "The plan documented for this visit is as follows: {plan}." }
  ],
  "inj-procedure": [
    { id: "areasTreated", label: "Areas treated", type: "text", required: true,
      sentence: "The areas treated were recorded as {areasTreated}." },
    { id: "productLot", label: "Product / lot", type: "text", required: true,
      sentence: "The product and lot information documented for this visit is {productLot}." },
    { id: "unitsDocumented", label: "Units documented", type: "text", required: false,
      sentence: "Units were documented as {unitsDocumented}." },
    { id: "techniqueNotes", label: "Technique notes", type: "textarea", required: true,
      sentence: "Technique notes were recorded as follows: {techniqueNotes}." },
    { id: "consentConfirmed", label: "Consent confirmed", type: "select", required: true,
      options: ["Yes", "No"],
      sentence: "Consent confirmed was recorded as {consentConfirmed}." },
    { id: "aftercareGiven", label: "Aftercare given", type: "select", required: true,
      options: ["Yes", "No"],
      sentence: "Aftercare given was recorded as {aftercareGiven}." }
  ],
  "aes-consult": [
    { id: "chiefConcernTopic", label: "Chief concern", type: "select", required: true,
      options: ["Skin texture", "Tone", "Dryness", "Other"],
      sentence: "The chief concern documented for this visit is {chiefConcernTopic}." },
    { id: "chiefConcern", label: "Chief concern in the patient's words", type: "text", required: true,
      showIf: { field: "chiefConcernTopic", filled: true },
      sentence: "In the patient's words, the concern was described as follows: {chiefConcern}." },
    { id: "skinObservations", label: "Skin observations", type: "textarea", required: true,
      sentence: "Skin observations documented for this visit were recorded as follows: {skinObservations}." },
    { id: "recommendedService", label: "Recommended service", type: "select", required: true,
      options: ["Mini Facial", "Facial", "Hydrafacial", "Wax", "Other"],
      sentence: "The recommended service documented for this visit is {recommendedService}." },
    { id: "recommendedServiceDetail", label: "Recommended service detail", type: "text", required: true,
      showIf: { field: "recommendedService", equals: "Other" },
      sentence: "Additional detail about the recommended service was recorded as follows: {recommendedServiceDetail}." }
  ],
  "aes-followup": [
    { id: "visitReason", label: "Visit reason", type: "select", required: true,
      options: ["Planned follow-up", "Concern since last visit", "Other"],
      sentence: "The reason documented for this follow-up visit is {visitReason}." },
    { id: "responseSince", label: "Response since last visit", type: "textarea", required: true,
      sentence: "The response since the last visit was recorded as follows: {responseSince}." },
    { id: "plan", label: "Plan", type: "textarea", required: true,
      sentence: "The plan documented for this visit is as follows: {plan}." },
    { id: "aftercareGiven", label: "Aftercare given", type: "select", required: true,
      options: ["Yes", "No"],
      sentence: "Aftercare given was recorded as {aftercareGiven}." }
  ],
  "aes-procedure": [
    { id: "skinType", label: "Skin type / Fitzpatrick", type: "select", required: true,
      options: ["Fitzpatrick I", "Fitzpatrick II", "Fitzpatrick III", "Fitzpatrick IV", "Fitzpatrick V", "Fitzpatrick VI"],
      sentence: "The skin type / Fitzpatrick recorded for this visit is {skinType}." },
    { id: "skinConcerns", label: "Skin concerns", type: "textarea", required: true,
      sentence: "The skin concerns documented for this visit were recorded as follows: {skinConcerns}." },
    { id: "servicePerformed", label: "Service performed", type: "select", required: true,
      options: ["Mini Facial", "Facial", "Hydrafacial", "Wax", "Other"],
      sentence: "The service performed was recorded as {servicePerformed}." },
    { id: "servicePerformedDetail", label: "Service detail", type: "text", required: true,
      showIf: { field: "servicePerformed", equals: "Other" },
      sentence: "Additional detail about the service performed was recorded as follows: {servicePerformedDetail}." },
    { id: "treatmentSettings", label: "Treatment / settings", type: "textarea", required: false,
      sentence: "The treatment or settings documented for this visit were recorded as follows: {treatmentSettings}." },
    { id: "tolerability", label: "Tolerability", type: "select", required: true,
      options: ["Well tolerated", "Some discomfort was recorded", "Other"],
      sentence: "Tolerability was recorded as {tolerability}." },
    { id: "tolerabilityDetail", label: "Tolerability detail", type: "text", required: true,
      showIf: { field: "tolerability", equals: "Other" },
      sentence: "Additional detail about tolerability was recorded as follows: {tolerabilityDetail}." },
    { id: "postCare", label: "Post-care", type: "textarea", required: true,
      sentence: "Post-care documented for this visit was recorded as follows: {postCare}." },
    { id: "consentConfirmed", label: "Consent confirmed", type: "select", required: true,
      options: ["Yes", "No"],
      sentence: "Consent confirmed was recorded as {consentConfirmed}." }
  ]
};








/* Structured audit events for seed records. Live edits append more in app.js. */
BRIZZA.buildSeedAudit = function (data) {
  const events = [];
  let n = 1;
  const nid = function () { return "AUD-" + String(n++).padStart(4, "0"); };
  const staff = { who: "Clinic staff", role: "Not recorded" };
  data.appointments.forEach(function (a) {
    (a.history || []).forEach(function (h) {
      const changes = [];
      const m = /^([^·]+?) → ([^·]+)$/.exec(h.trim());
      if (m) changes.push({ field: "status", before: m[1].trim(), after: m[2].trim() });
      else changes.push({ field: "history", before: "—", after: h });
      events.push({
        id: nid(),
        when: a.date + " " + a.time + " ET",
        who: staff.who,
        role: staff.role,
        action: h,
        recordType: "Appointment",
        recordId: a.id,
        recordPath: { page: "schedule", date: a.date, appointmentId: a.id, view: "list" },
        changes: changes
      });
    });
  });
  data.invoices.forEach(function (inv) {
    (inv.payments || []).forEach(function (pay) {
      events.push({
        id: nid(),
        when: (pay.recorded && String(pay.recorded).indexOf("ET") >= 0) ? pay.recorded : (pay.recorded || inv.finalizedAt || "") + (String(pay.recorded || "").indexOf("ET") >= 0 ? "" : " 16:00 ET"),
        who: staff.who,
        role: staff.role,
        action: "Recorded payment " + pay.status,
        recordType: "Invoice",
        recordId: inv.id,
        recordPath: { page: "checkout", invoiceId: inv.id },
        changes: [
          { field: "payment status", before: "—", after: pay.status },
          { field: "invoice status", before: "Issued", after: inv.status }
        ]
      });
    });
    if (inv.finalized) {
      const lot = (inv.movements && inv.movements[0]) ? inv.movements[0].lotId : "—";
      events.push({
        id: nid(),
        when: inv.finalizedAt,
        who: staff.who,
        role: staff.role,
        action: "Finalized invoice and posted inventory",
        recordType: "Invoice",
        recordId: inv.id,
        recordPath: { page: "checkout", invoiceId: inv.id },
        changes: [
          { field: "finalized", before: "No", after: "Yes" },
          { field: "inventory movement", before: "None", after: lot }
        ]
      });
    }
  });
  data.patients.forEach(function (p) {
    const r = p.registration || {};
    if (r.demographicsConfirmed && r.demographicsConfirmed.status === "Confirmed") {
      events.push({
        id: nid(),
        when: r.demographicsConfirmed.date + " 10:15 ET",
        who: staff.who,
        role: staff.role,
        action: "Confirmed demographics",
        recordType: "Patient",
        recordId: p.id,
        recordPath: { page: "patients", selected: p.id, tab: "demographics" },
        changes: [{ field: "demographics confirmed", before: "Not confirmed", after: "Confirmed" }]
      });
    }
  });
  events.push({
    id: nid(),
    when: "2026-11-10 11:40 ET",
    who: "Lily Morgan",
    role: "Clinic Manager",
    action: "Updated patient status",
    recordType: "Patient",
    recordId: "BZ0001",
    recordPath: { page: "patients", selected: "BZ0001", tab: "demographics" },
    changes: [{ field: "status", before: "Active", after: "Discharged/Closed" }]
  });
  events.push({
    id: nid(),
    when: "2026-11-10 15:05 ET",
    who: "Lily Morgan",
    role: "Clinic Manager",
    action: "Updated patient status",
    recordType: "Patient",
    recordId: "BZ0001",
    recordPath: { page: "patients", selected: "BZ0001", tab: "demographics" },
    changes: [{ field: "status", before: "Discharged/Closed", after: "Active" }]
  });
  return events;
};

BRIZZA.seed = function () {
  const data = {
    patients: [
      {id:"BZ0001",name:"Maya Chen",dob:"1989-04-16",sex:"Female",phone:"(212) 555-0184",email:"maya.chen@example.com",status:"Active",
        allergies:["Hyaluronic acid — swelling","Lidocaine — sensitivity noted Nov 10, 2026"],meds:["Cetirizine · as needed"],conditions:["History of cold sores"],pharmacy:"Mercer Street Pharmacy, New York",
        notes:[{id:"N-1",date:"2026-10-28",type:"Injectables Consult",templateId:"inj-consult",procedurePerformed:"No",provider:"Dr. Valentina A. Rossi, MD",role:"NP Injector",status:"Finalized",locked:true,signedAt:"Oct 28, 2026, 2:40 p.m. ET",
          text:"Chief concern: Wants time to decide. Areas discussed: Upper face. Recommendations: Review options at a later visit. Consent confirmed: Yes. Questions addressed: Yes.",
          values:{chiefConcern:"Wants time to decide",areasDiscussed:"Upper face",recommendations:"Review options at a later visit",consentConfirmed:"Yes",questionsAddressed:"Yes"},
          historySnapshot:{allergies:["Hyaluronic acid — swelling"],meds:["Cetirizine · as needed"],conditions:["History of cold sores"],consents:{clinical:"Current · signed Oct 28, 2026",marketing:"Not authorized"}}},
          {id:"N-5",date:"2026-11-18",type:"Injectables Consult",templateId:"inj-consult",appointmentId:"A-6214",procedurePerformed:"No",provider:"Dr. Valentina A. Rossi, MD",role:"NP Injector",status:"Draft",
          text:"Visit note is in progress.",values:{}}],
        consents:{clinical:"Current · signed Oct 28, 2026",marketing:"Not authorized",photo:"Authorized · signed Oct 28, 2026"},
        photos:["Clinical baseline · Oct 28, 2026"],documents:["Intake and medical history · Oct 28, 2026"],idOnFile:{type:"New York driver license",collected:"2026-10-28"},
        treatments:[],followups:[{id:"F-1",text:"Check in after consultation",due:"2026-11-25"}],demoHistory:[],
        registration:{idUploaded:{status:"Uploaded",date:"2026-10-28"},formsCompleted:{status:"Completed",date:"2026-10-28"},demographicsConfirmed:{status:"Confirmed",date:"2026-10-28"}}},
      {id:"BZ0002",name:"Jordan Patel",dob:"1976-09-02",sex:"Male",phone:"(212) 555-0132",email:"j.patel@example.com",status:"Active",
        allergies:["No known allergies"],meds:[],conditions:["Skin sensitivity"],
        notes:[{id:"N-2",date:"2026-11-03",type:"Consultation",procedurePerformed:"Yes",provider:"Dr. Valentina A. Rossi, MD",status:"Ready for review",
          text:"Treatment completed; aftercare instructions provided and acknowledged."}],
        consents:{clinical:"Current · signed Nov 3, 2026",marketing:"Not authorized"},
        photos:["Clinical before/after · Nov 3, 2026"],documents:["Treatment consent · Nov 3, 2026"],
        treatments:["Botox · Completed Nov 3, 2026"],followups:[{id:"F-2",text:"Two-week follow-up",due:"2026-11-17"}],demoHistory:[],
        registration:{idUploaded:{status:"Uploaded",date:"2026-10-09"},formsCompleted:{status:"Completed",date:"2026-10-09"},demographicsConfirmed:{status:"Confirmed",date:"2026-10-09"}}},
      {id:"BZ0003",name:"Sofia Williams",dob:"1994-12-21",sex:"Female",phone:"(917) 555-0127",email:"sofia.w@example.com",status:"Active",
        allergies:["Latex"],meds:[],conditions:[],notes:[],
        consents:{clinical:"Not yet recorded",marketing:"Not authorized"},photos:[],
        documents:["Registration and intake pending"],treatments:[],followups:[],demoHistory:[],
        registration:{idUploaded:{status:"Not uploaded",date:null},formsCompleted:{status:"Not completed",date:null},demographicsConfirmed:{status:"Not confirmed",date:null}}},
      {id:"BZ0004",name:"Ava Thompson",dob:"1997-07-09",sex:"Female",phone:"(646) 555-0148",email:"ava.thompson@example.com",status:"Inactive",
        allergies:["No known allergies"],meds:[],conditions:[],
        notes:[{id:"N-3",date:"2026-03-12",type:"Consultation",procedurePerformed:"Yes",provider:"Alessia Costa, NP",status:"Finalized",
          text:"Consultation and same-day chemical peel documented; consent and aftercare instructions recorded. No activity since; status set to Inactive.",visitId:"V-1001"}],
        consents:{clinical:"Signed Mar 12, 2026",marketing:"Not authorized"},
        photos:["Clinical baseline · Mar 12, 2026"],
        documents:["Intake and medical history · Mar 12, 2026","Treatment consent · Mar 12, 2026"],
        treatments:["Chemical Peel · Completed Mar 12, 2026"],followups:[],demoHistory:[],
        registration:{idUploaded:{status:"Uploaded",date:"2026-03-12"},formsCompleted:{status:"Completed",date:"2026-03-12"},demographicsConfirmed:{status:"Confirmed",date:"2026-03-12"}}},
      {id:"BZ0005",name:"Noah Kim",dob:"1985-03-11",sex:"Male",phone:"(212) 555-0190",email:"noah.kim@example.com",status:"Active",
        allergies:["No known allergies"],meds:[],conditions:[],notes:[],
        consents:{clinical:"Current · signed Nov 2, 2026",marketing:"Not authorized"},photos:[],
        documents:[{id:"DOC-BZ0005-1",category:"Patient Intake",title:"Intake and medical history · Nov 2, 2026",date:"2026-11-02",printable:true},
                   {id:"DOC-BZ0005-2",category:"Consent",title:"Treatment consent · Nov 2, 2026",date:"2026-11-02",printable:true}],
        treatments:[],followups:[],demoHistory:[],
        registration:{idUploaded:{status:"Uploaded",date:"2026-11-02"},formsCompleted:{status:"Completed",date:"2026-11-02"},demographicsConfirmed:{status:"Confirmed",date:"2026-11-02"}}},
      {id:"BZ0006",name:"Riley Brooks",dob:"1991-06-04",sex:"Female",phone:"(646) 555-0177",email:"riley.brooks@example.com",status:"Active",
        allergies:[],meds:[],conditions:[],notes:[],
        consents:{clinical:"Not yet recorded",marketing:"Not authorized"},photos:[],
        documents:[],treatments:[],followups:[],demoHistory:[],
        registration:{idUploaded:{status:"Not uploaded",date:null},formsCompleted:{status:"Not completed",date:null},demographicsConfirmed:{status:"Not confirmed",date:null}}},
      {id:"BZ0007",name:"Priya Shah",dob:"1982-01-28",sex:"Female",phone:"(917) 555-0161",email:"priya.shah@example.com",status:"Active",
        allergies:["No known allergies"],meds:[],conditions:[],
        notes:[{id:"N-4",date:"2026-11-10",type:"Aesthetician Consult",status:"Draft",provider:"Stella Hayes, LE",role:"Aesthetician",
          text:"Skin goals reviewed. Mini Facial recommended."}],
        consents:{clinical:"Current · signed Nov 10, 2026",marketing:"Not authorized"},photos:[],
        documents:[{id:"DOC-BZ0007-1",category:"Patient Intake",title:"Intake and medical history · Nov 10, 2026",date:"2026-11-10",printable:true},
                   {id:"DOC-BZ0007-2",category:"Consent",title:"Treatment consent · Nov 10, 2026",date:"2026-11-10",printable:true}],
        treatments:[],followups:[],demoHistory:[],
        registration:{idUploaded:{status:"Uploaded",date:"2026-11-10"},formsCompleted:{status:"Completed",date:"2026-11-10"},demographicsConfirmed:{status:"Confirmed",date:"2026-11-10"}}},
      {id:"BZ0008",name:"Chloe Martin",dob:"1999-08-15",sex:"Female",phone:"(212) 555-0114",email:"chloe.martin@example.com",status:"Active",
        allergies:[],meds:[],conditions:[],notes:[],
        consents:{clinical:"Not yet recorded",marketing:"Not authorized"},photos:[],
        documents:[{id:"DOC-BZ0008-1",category:"Patient Intake",title:"Partial intake · Nov 17, 2026",date:"2026-11-17",printable:true}],
        treatments:[],followups:[],demoHistory:[],
        registration:{idUploaded:{status:"Uploaded",date:"2026-11-17"},formsCompleted:{status:"Not completed",date:null},demographicsConfirmed:{status:"Not confirmed",date:null}}}
    ],
    appointments: [
      {id:"A-6201",time:"11:00",patientId:"BZ0004",type:"Consultation",reasons:["New Patient"],consultingFor:"Facial",provider:"Alessia Costa, NP",durationLabel:"15 min",durationMinutes:15,status:"Checked out",consultation:"Treatment performed during visit",treatment:"",date:"2026-03-12",visitId:"V-1001",invoiceId:"INV-1001",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed","Confirmed → Checked In","Checked In → In Progress","In Progress → Completed"]},
      {id:"A-6202",time:"11:45",patientId:"BZ0004",type:"Chemical Peel",reasons:["Chemical Peel"],provider:"Alessia Costa, NP",durationLabel:"60 min",durationMinutes:60,status:"Checked out",consultation:"",treatment:"Completed",date:"2026-03-12",visitId:"V-1001",invoiceId:"INV-1001",relatedAppointmentId:"A-6201",locationId:"LOC-MANHATTAN",history:["Scheduled","Scheduled → Checked In","Checked In → In Progress","In Progress → Completed"]},
      {id:"A-6203",time:"14:00",patientId:"BZ0001",type:"Consultation",reasons:["New Patient"],consultingFor:"Toxins",provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Checked out",consultation:"Patient wants time to decide",treatment:"",date:"2026-10-28",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed","Confirmed → Checked In","Checked In → In Progress","In Progress → Completed"]},
      {id:"A-6204",time:"15:00",patientId:"BZ0002",type:"Neurotoxin",reasons:["Botox"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"30 min",durationMinutes:30,status:"Checked out",consultation:"",treatment:"Completed",date:"2026-11-03",invoiceId:"INV-1002",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed","Confirmed → Checked In","Checked In → In Progress","In Progress → Completed"]},
      {id:"A-6205",time:"13:00",patientId:"BZ0002",type:"Follow-up",reasons:["Botox"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Checked in",paperwork:true,consultation:"",treatment:"",date:"2026-11-16",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed","Confirmed → Checked In"]},
      {id:"A-6206",time:"10:00",patientId:"BZ0001",type:"Consultation",reasons:["Existing Patient"],consultingFor:"Toxins",provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Confirmed",consultation:"",treatment:"",date:"2026-11-16",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed"]},
      {id:"A-6207",time:"11:30",patientId:"BZ0003",type:"Consultation",reasons:["New Patient"],consultingFor:"Facial",provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Confirmed",consultation:"",treatment:"",date:"2026-11-16",visitId:"V-1002",invoiceId:"INV-1003",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed"]},
      {id:"A-6210",time:"12:30",patientId:"BZ0003",type:"Facial",reasons:["Facial"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"60 min",durationMinutes:60,status:"Confirmed",consultation:"",treatment:"",date:"2026-11-16",visitId:"V-1002",invoiceId:"INV-1003",relatedAppointmentId:"A-6207",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed"]},
      {id:"A-6208",time:"13:30",patientId:"BZ0001",type:"Follow-up",reasons:["Juvederm"],provider:"Alessia Costa, NP",durationLabel:"15 min",durationMinutes:15,status:"Scheduled",consultation:"",treatment:"",date:"2026-11-16",locationId:"LOC-MANHATTAN",history:["Scheduled"]},
      {id:"A-6209",time:"14:30",patientId:"BZ0002",type:"Microneedling",reasons:["Microneedling"],provider:"Alessia Costa, NP",durationLabel:"75 min",durationMinutes:75,status:"Confirmed",consultation:"",treatment:"",date:"2026-11-16",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed"]},
      {id:"A-6240",time:"16:00",patientId:"BZ0001",type:"Consultation",reasons:["Existing Patient"],consultingFor:"Toxins",provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Canceled",consultation:"",treatment:"",date:"2026-11-16",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed","Confirmed → Canceled"]},

      {id:"A-6211",time:"11:00",patientId:"BZ0002",type:"Consultation",reasons:["New Patient"],consultingFor:"Toxins",provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Checked out",consultation:"Treatment scheduled for later date",treatment:"",date:"2026-10-09",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed","Confirmed → Checked In","Checked In → In Progress","In Progress → Completed"]},
      {id:"A-6212",time:"15:00",patientId:"BZ0002",type:"Facial",reasons:["Facial"],provider:"Alessia Costa, NP",durationLabel:"60 min",durationMinutes:60,status:"Confirmed",consultation:"",treatment:"",date:"2026-11-13",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed"]},
      {id:"A-6213",time:"10:00",patientId:"BZ0002",type:"Follow-up",reasons:["Botox"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Scheduled",consultation:"",treatment:"",date:"2026-11-17",locationId:"LOC-MANHATTAN",history:["Scheduled"]},
      {id:"A-6214",time:"11:00",patientId:"BZ0001",type:"Consultation",reasons:["Existing Patient"],consultingFor:"Toxins",provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"With clinical",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",suiteId:"SUITE-1",history:["Scheduled → Confirmed","Confirmed → With clinical"]},
      {id:"A-6215",time:"10:30",patientId:"BZ0003",type:"Follow-up",reasons:["Facial"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Scheduled",consultation:"",treatment:"",date:"2026-11-23",locationId:"LOC-MANHATTAN",history:["Scheduled"]},
      {id:"A-6216",time:"13:00",patientId:"BZ0001",type:"Filler",reasons:["Juvederm"],provider:"Alessia Costa, NP",durationLabel:"30 min",durationMinutes:30,status:"Confirmed",consultation:"",treatment:"",date:"2026-11-24",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed"]},
      {id:"A-6217",time:"10:00",patientId:"BZ0001",type:"Follow-up",reasons:["Juvederm"],provider:"Alessia Costa, NP",durationLabel:"15 min",durationMinutes:15,status:"Scheduled",consultation:"",treatment:"",date:"2026-12-01",locationId:"LOC-MANHATTAN",history:["Scheduled"]},
      {id:"A-6218",time:"14:30",patientId:"BZ0003",type:"Facial",reasons:["Hydrafacial"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"75 min",durationMinutes:75,status:"Scheduled",consultation:"",treatment:"",date:"2026-12-03",locationId:"LOC-MANHATTAN",history:["Scheduled"]},
      {id:"A-6219",time:"15:00",patientId:"BZ0002",type:"Follow-up",reasons:["Botox"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Scheduled",consultation:"",treatment:"",date:"2026-12-10",locationId:"LOC-MANHATTAN",history:["Scheduled"]},
      {id:"A-6220",time:"10:00",patientId:"BZ0002",type:"Follow-up",reasons:["Botox"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Ready for clinical",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed","Confirmed → Ready for clinical"]},
      {id:"A-6221",time:"14:00",patientId:"BZ0003",type:"Follow-up",reasons:["Facial"],provider:"Alessia Costa, NP",durationLabel:"15 min",durationMinutes:15,status:"With provider",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",suiteId:"SUITE-2",history:["Scheduled → Confirmed","Confirmed → With provider"]},
      {id:"A-6230",time:"10:30",patientId:"BZ0006",type:"Wax",reasons:["Eyebrows"],provider:"Stella Hayes, LE",durationLabel:"30 min",durationMinutes:30,status:"Scheduled",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",prepNotes:"New guest — confirm ID at check-in.",history:["Scheduled"]},
      {id:"A-6231",time:"12:00",patientId:"BZ0005",type:"Facial",reasons:["Hydrafacial"],provider:"Alessia Costa, NP",durationLabel:"75 min",durationMinutes:75,status:"Ready for checkout",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",invoiceId:"INV-1010",prepNotes:"Package: first Hydrafacial of a series — confirm remaining visits.",history:["Scheduled → Confirmed","Confirmed → Ready for checkout"]},
      {id:"A-6232",time:"13:00",patientId:"BZ0007",type:"Neurotoxin",reasons:["Botox"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"30 min",durationMinutes:30,status:"Scheduled",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",prepNotes:"Wants upper face discussed; no unit count recorded.",history:["Scheduled"]},
      {id:"A-6233",time:"11:30",patientId:"BZ0008",type:"Facial",reasons:["Mini Facial"],provider:"Stella Hayes, LE",durationLabel:"30 min",durationMinutes:30,status:"Confirmed",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed"]},
      {id:"A-6234",time:"15:30",patientId:"BZ0007",type:"Wax",reasons:["Eyebrows"],provider:"Stella Hayes, LE",durationLabel:"30 min",durationMinutes:30,status:"Confirmed",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed"]},
      {id:"A-6235",time:"10:30",patientId:"BZ0004",type:"Follow-up",reasons:["Existing Patient"],provider:"Dr. Valentina A. Rossi, MD",durationLabel:"15 min",durationMinutes:15,status:"Checked out",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed","Confirmed → Checked out"]},
      {id:"A-6236",time:"16:00",patientId:"BZ0004",type:"Consultation",reasons:["New Patient"],consultingFor:"Fillers",provider:"Alessia Costa, NP",durationLabel:"30 min",durationMinutes:30,status:"No-show",consultation:"",treatment:"",date:"2026-11-18",locationId:"LOC-MANHATTAN",history:["Scheduled → Confirmed","Confirmed → No-show"]}
        ],
    visits: [
      {id:"V-1001",patientId:"BZ0004",date:"2026-03-12",appointmentIds:["A-6201","A-6202"],invoiceId:"INV-1001",noteId:"N-3",label:"Same-day consult and Chemical Peel"},
      {id:"V-1002",patientId:"BZ0003",date:"2026-11-16",appointmentIds:["A-6207","A-6210"],invoiceId:"INV-1003",noteId:null,label:"Same-day consult and Customized Facial (Facial)"}
    ],
    invoices: [
      {id:"INV-1001",patientId:"BZ0004",visitId:"V-1001",appointmentIds:["A-6201","A-6202"],status:"Paid",balance:"None",
        lines:[{kind:"service",name:"Consultation · New Patient",amount:"TBD"},{kind:"service",name:"Chemical Peel",amount:"TBD"}],
        payments:[{id:"PAY-1001",method:"Card (processor reference only)",status:"Paid",recorded:"2026-03-12"}],
        finalized:true,finalizedAt:"2026-03-12 15:10 ET",movements:[{lotId:"LOT-PEEL-08",product:"Chemical Peel",type:"TREATMENT_USAGE",posted:"2026-03-12 15:10 ET"}]},
      {id:"INV-1002",patientId:"BZ0002",visitId:null,appointmentIds:["A-6204"],status:"Paid",balance:"None",
        lines:[{kind:"service",name:"Neurotoxin · Botox",amount:"TBD"}],
        payments:[{id:"PAY-1002",method:"Card (processor reference only)",status:"Paid",recorded:"2026-11-03"}],
        finalized:true,finalizedAt:"2026-11-03 16:05 ET",movements:[{lotId:"LOT-BTX-031",product:"Botox",type:"TREATMENT_USAGE",posted:"2026-11-03 16:05 ET"}]},
      {id:"INV-1003",patientId:"BZ0003",visitId:"V-1002",appointmentIds:["A-6207","A-6210"],status:"Issued",balance:"Outstanding (amount TBD)",
        lines:[{kind:"service",name:"Consultation · New Patient",amount:"TBD",catalogId:"consultation",qty:null,unitPrice:null},
               {kind:"service",name:"Facial",amount:"TBD",catalogId:"facial",qty:null,unitPrice:null}],
        payments:[],finalized:false,finalizedAt:null,movements:[]},
      {id:"INV-1010",patientId:"BZ0005",visitId:null,appointmentIds:["A-6231"],status:"Issued",balance:375,
        lines:[{kind:"service",catalogId:"hydrafacial",name:"Hydrafacial",unit:"session",qty:1,unitPrice:375,amount:375}],
        payments:[],finalized:false,finalizedAt:null,movements:[]}
    ],
    quotes: [
      {id:"Q-1001",patientId:"BZ0001",appointmentId:"A-6203",templateId:"injector-quote",name:"Injector quote",status:"Sent",
        wording:"This injector quote outlines the recommended neuromodulator or filler plan for this visit. Treatment areas and unit or syringe counts are confirmed at the appointment.",
        treatmentArea:"Full face",recommendedPlan:"Full-face toxin plan to be confirmed at the visit.",disclaimer:"This is an estimate. The final price may vary.",
        depositRequired:false,depositAmount:null,createdBy:"Serena Collins",createdByRole:"NP Injector",
        lines:[{kind:"product",catalogId:"botox",name:"Botox",unit:"unit",unitPrice:21,qty:null,amount:"TBD"},
          {kind:"product",catalogId:"juvederm",name:"Juvederm 1.0 cc",unit:"syringe",unitPrice:900,qty:null,amount:"TBD"},
          {kind:"package",catalogId:"botox",name:"Package or series (optional)",unit:"package",unitPrice:null,qty:null},
          {kind:"discount",name:"Discount (optional)",unit:"amount",unitPrice:null,qty:null}],
        created:"2026-10-01",followUpDue:"2026-11-18",broughtToRoom:false,invoiceId:null,visitKind:null},
      {id:"Q-1002",patientId:"BZ0003",appointmentId:"A-6207",templateId:"aesthetician-quote",name:"Aesthetician quote",status:"Sent",
        wording:"This aesthetician quote outlines the recommended skin and facial care plan. The number of sessions and any package or series pricing are confirmed at the visit.",
        treatmentArea:"Face",recommendedPlan:"Hydrafacial series of 3, confirmed at the visit.",disclaimer:"This is an estimate. The final price may vary.",
        depositRequired:false,depositAmount:null,createdBy:"Maya Hayes",createdByRole:"Aesthetician",
        lines:[{kind:"service",catalogId:"hydrafacial",name:"Hydrafacial",unit:"session",unitPrice:375,qty:null,amount:"TBD"},
          {kind:"package",catalogId:"hydrafacial",name:"Hydrafacial series of 3",unit:"series",unitPrice:1125,qty:null,amount:"TBD"},
          {kind:"discount",name:"Discount (optional)",unit:"amount",unitPrice:null,qty:null}],
        created:"2026-11-16",broughtToRoom:true,invoiceId:null,visitKind:null}
    ],
    lots: [
      {id:"LOT-BTX-031",productId:"botox",product:"Botox",lotNumber:"BTX-031",onHand:0,originalQty:1,expiry:"2026-10-20",status:"Used",released:true,receivedAt:"2026-08-01",poId:"PO-1000",
        openVial:null, patientIds:["BZ0002"]},
      {id:"LOT-BTX-038",productId:"botox",product:"Botox",lotNumber:"BTX-038",onHand:2,originalQty:2,expiry:"2026-11-30",status:"Released",released:true,receivedAt:"2026-09-15",poId:"PO-1001",
        openVial:{openedAt:"2026-11-16",unitsLeft:22,beyondUseNote:null}, patientIds:[]},
      {id:"LOT-BTX-041",productId:"botox",product:"Botox",lotNumber:"BTX-041",onHand:4,originalQty:4,expiry:"2026-12-15",status:"Released",released:true,receivedAt:"2026-10-01",poId:"PO-1001",
        openVial:null, patientIds:[]},
      {id:"LOT-JUV-014",productId:"juvederm",product:"Juvederm",lotNumber:"JUV-014",onHand:1,originalQty:1,expiry:"2027-03-01",status:"Released",released:true,receivedAt:"2026-10-20",poId:"PO-1002",
        openVial:null, patientIds:[]},
      {id:"LOT-PEEL-08",productId:"chemical-peel",product:"Chemical Peel",lotNumber:"PEEL-08",onHand:0,originalQty:2,expiry:"2026-09-01",status:"Used",released:true,receivedAt:"2026-02-01",poId:"PO-1000",
        openVial:null, patientIds:["BZ0004"]},
      {id:"LOT-PEEL-12",productId:"chemical-peel",product:"Chemical Peel",lotNumber:"PEEL-12",onHand:3,originalQty:3,expiry:"2026-12-01",status:"Released",released:true,receivedAt:"2026-08-20",poId:"PO-1001",
        openVial:null, patientIds:[]},
      {id:"LOT-FACE-04",productId:"facial",product:"Facial",lotNumber:"FACE-04",onHand:5,originalQty:5,expiry:"2027-02-15",status:"Released",released:true,receivedAt:"2026-09-01",poId:"PO-1002",
        openVial:null, patientIds:[]},
      {id:"LOT-FACE-02",productId:"facial",product:"Facial",lotNumber:"FACE-02",onHand:1,originalQty:2,expiry:"2026-12-20",status:"Released",released:true,receivedAt:"2026-08-15",poId:"PO-1001",
        openVial:null, patientIds:[]}
    ],
    purchaseOrders: [
      {id:"PO-1000",vendor:"Allergan (sample vendor)",status:"Received",created:"2026-08-01",expected:"2026-08-10",
        lines:[{productId:"botox",name:"Botox",orderedQty:1,receivedQty:1},{productId:"chemical-peel",name:"Chemical Peel",orderedQty:2,receivedQty:2}]},
      {id:"PO-1001",vendor:"Allergan (sample vendor)",status:"Received",created:"2026-09-10",expected:"2026-09-20",
        lines:[{productId:"botox",name:"Botox",orderedQty:6,receivedQty:6},{productId:"chemical-peel",name:"Chemical Peel",orderedQty:3,receivedQty:3},{productId:"facial",name:"Facial",orderedQty:2,receivedQty:2}]},
      {id:"PO-1002",vendor:"SkinMedica (sample vendor)",status:"Partial",created:"2026-10-15",expected:"2026-10-25",
        lines:[{productId:"juvederm",name:"Juvederm",orderedQty:3,receivedQty:1},{productId:"facial",name:"Facial",orderedQty:5,receivedQty:5}]},
      {id:"PO-1003",vendor:"Allergan (sample vendor)",status:"Open",created:"2026-11-12",expected:"2026-11-25",
        lines:[{productId:"jeuveau",name:"Jeuveau",orderedQty:4,receivedQty:0},{productId:"botox",name:"Botox",orderedQty:6,receivedQty:0}]}
    ],
    adjustments: [
      {id:"ADJ-1001",lotId:"LOT-FACE-02",productId:"facial",product:"Facial",qty:-1,reason:"Waste",note:"Opened in error (sample)",when:"2026-11-10 11:20 ET",who:"Serena Collins",role:"Clinic Manager"}
    ],
    inventoryMovements: [
      {id:"MOV-1001",lotId:"LOT-PEEL-08",product:"Chemical Peel",type:"TREATMENT_USAGE",qty:-2,patientId:"BZ0004",invoiceId:"INV-1001",when:"2026-03-12 15:10 ET"},
      {id:"MOV-1002",lotId:"LOT-BTX-031",product:"Botox",type:"TREATMENT_USAGE",qty:-1,patientId:"BZ0002",invoiceId:"INV-1002",when:"2026-11-03 16:05 ET"},
      {id:"MOV-1003",lotId:"LOT-FACE-02",product:"Facial",type:"ADJUSTMENT",qty:-1,reason:"Waste",when:"2026-11-10 11:20 ET"}
    ],
    reservations: [
      {id:"RES-1",invoiceId:"INV-1003",lotId:"LOT-FACE-02",product:"Facial",status:"Suggested"}
    ],
    audit: []
  };
  data.audit = BRIZZA.buildSeedAudit(data);
  data.blocks = [
    {id:"BLK-1001",type:"Admin",reason:"Lunch",staff:"Dr. Valentina A. Rossi, MD",date:"2026-11-18",start:"12:00",end:"13:00",locationId:"LOC-MANHATTAN"},
    {id:"BLK-1002",type:"Admin",reason:"Meeting",staff:"Alessia Costa, NP",date:"2026-11-16",start:"10:00",end:"11:00",locationId:"LOC-MANHATTAN"},
    {id:"BLK-1003",type:"Admin",reason:"OFF",staff:"Alessia Costa, NP",date:"2026-11-20",start:"10:00",end:"18:00",locationId:"LOC-MANHATTAN"},
    {id:"BLK-1004",type:"Admin",reason:"Rep meeting",staff:"Dr. Valentina A. Rossi, MD",date:"2026-11-17",start:"16:00",end:"17:00",locationId:"LOC-MANHATTAN"},
    {id:"BLK-1005",type:"Admin",reason:"Personal",staff:"Dr. Valentina A. Rossi, MD",date:"2026-12-01",start:"11:00",end:"12:00",locationId:"LOC-MANHATTAN"}
  ];
  const now = Date.now();
  data.rooming = [
    {id:"RM-1001",appointmentId:"A-6220",patientId:"BZ0002",date:"2026-11-18",status:"Ready for clinical",statusSince: now - 18 * 60000, suiteId: null, suiteSince: null},
    {id:"RM-1002",appointmentId:"A-6214",patientId:"BZ0001",date:"2026-11-18",status:"With clinical",statusSince: now - 7 * 60000, suiteId: "SUITE-1", suiteSince: now - 7 * 60000},
    {id:"RM-1003",appointmentId:"A-6221",patientId:"BZ0003",date:"2026-11-18",status:"With provider",statusSince: now - 31 * 60000, suiteId: "SUITE-2", suiteSince: now - 20 * 60000}
  ];
  (data.rooming || []).forEach(function (r) {
    const a = data.appointments.find((x) => x.id === r.appointmentId);
    if (!a) return;
    a.status = r.status;
    a.statusSince = r.statusSince;
    if (r.suiteId) { a.suiteId = r.suiteId; a.suiteSince = r.suiteSince; }
  });
  data.appointments.forEach(function (a) {
    if (!a.statusSince) a.statusSince = Date.now() - 60000;
  });
    data.appointmentTypes = JSON.parse(JSON.stringify(BRIZZA.appointmentTypes));
  data.appointmentReasons = JSON.parse(JSON.stringify(BRIZZA.appointmentReasons));
  if (!data.quotes) data.quotes = [];
  if (!data.catalog) data.catalog = JSON.parse(JSON.stringify(BRIZZA.CATALOG));
  if (!data.purchaseOrders) data.purchaseOrders = [];
  if (!data.adjustments) data.adjustments = [];
  if (!data.inventoryMovements) data.inventoryMovements = [];
  (data.patients || []).forEach(function (pt, pi) {
    (pt.notes || []).forEach(function (n) {
      if (n.locked) n.status = "Locked";
      else if (n.status === "Signed") n.status = "Signed";
      else n.status = "Open";
    });
    const docs = [];
    (pt.documents || []).forEach(function (d, di) {
      if (d && typeof d === "object") { docs.push(d); return; }
      const title = String(d || "Document");
      let category = "Patient Intake";
      if (/consent/i.test(title)) category = "Consent";
      if (/receipt|payment/i.test(title)) category = "Payment";
      if (/quote/i.test(title)) category = "Quotes";
      docs.push({ id: "DOC-" + pt.id + "-" + (di + 1), category: category, title: title, date: (pt.registration && pt.registration.idUploaded && pt.registration.idUploaded.date) || "", printable: true });
    });
    pt.documents = docs;
  });
  (data.quotes || []).forEach(function (q) {
    const pt = data.patients.find((x) => x.id === q.patientId);
    if (!pt) return;
    const exists = (pt.documents || []).some((d) => d.relatedId === q.id || (d.category === "Quotes" && d.title && d.title.indexOf(q.name) >= 0));
    if (!exists) {
      pt.documents = pt.documents || [];
      pt.documents.push({ id: "DOC-" + q.id, category: "Quotes", title: "Quote · " + q.name + " · " + q.id, date: q.created, relatedId: q.id, kind: "quote", printable: true });
    }
  });
  (data.invoices || []).forEach(function (inv) {
    (inv.payments || []).forEach(function (pay) {
      const pt = data.patients.find((x) => x.id === inv.patientId);
      if (!pt) return;
      const exists = (pt.documents || []).some((d) => d.relatedId === pay.id);
      if (!exists) {
        pt.documents = pt.documents || [];
        pt.documents.push({ id: "DOC-" + pay.id, category: "Payment", title: "Receipt · " + pay.id + " · " + inv.id, date: (pay.recorded || "").slice(0, 10), relatedId: pay.id, invoiceId: inv.id, kind: "receipt", printable: true });
      }
    });
  });

  data.availabilityTemplates = JSON.parse(JSON.stringify(BRIZZA.availabilityTemplates || []));
  const extras = {
    BZ0001: { addressParts: { address1: "14 Mercer Street", address2: "", city: "New York", state: "NY", zip: "10013", country: "United States" }, credit: 50,
      alerts: [{ id: "AL-1001", kind: "preference", text: "Prefers email confirmation" }],
      patientNotes: [{ id: "PN-1", text: "Asked about a fall membership package.", when: "2026-10-28 3:10 p.m. ET", who: "Serena Collins" }] },
    BZ0002: { addressParts: { address1: "88 West 12th Street", address2: "", city: "New York", state: "NY", zip: "10011", country: "United States" }, credit: 0,
      alerts: [{ id: "AL-1002", kind: "preference", text: "Prefers a call before confirming" }] },
    BZ0003: { addressParts: { address1: "201 East 15th Street", address2: "", city: "New York", state: "NY", zip: "10003", country: "United States" }, credit: 0,
      alerts: [{ id: "AL-1003", kind: "allergy", text: "Allergy: latex" }, { id: "AL-1004", kind: "preference", text: "Prefers text messages" }] },
    BZ0004: { addressParts: { address1: "9 Jane Street", address2: "", city: "New York", state: "NY", zip: "10014", country: "United States" }, credit: 0 },
    BZ0005: { addressParts: { address1: "320 West 23rd Street", address2: "", city: "New York", state: "NY", zip: "10011", country: "United States" }, credit: 0 },
    BZ0006: { addressParts: { address1: "", address2: "", city: "", state: "", zip: "", country: "United States" }, credit: 0 },
    BZ0007: { addressParts: { address1: "55 West 21st Street", address2: "", city: "New York", state: "NY", zip: "10010", country: "United States" }, credit: 0 },
    BZ0008: { addressParts: { address1: "", address2: "", city: "", state: "", zip: "", country: "United States" }, credit: 0 }
  };
  (data.patients || []).forEach(function (pt) {
    const parts = String(pt.name || "").trim().split(/\s+/);
    pt.firstName = pt.firstName || parts[0] || "";
    pt.lastName = pt.lastName || parts.slice(1).join(" ");
    if (pt.preferredName == null) pt.preferredName = "";
    const ex = extras[pt.id] || {};
    if (!pt.addressParts) pt.addressParts = Object.assign({ address1: "", address2: "", city: "", state: "", zip: "", country: "United States" }, ex.addressParts || {});
    if (pt.address == null) pt.address = [pt.addressParts.address1, pt.addressParts.address2, [pt.addressParts.city, pt.addressParts.state, pt.addressParts.zip].filter(Boolean).join(" ").replace(/\s+/g, " ").trim(), pt.addressParts.country].filter(Boolean).join(", ");
    if (pt.credit == null) pt.credit = ex.credit || 0;
    if (pt.accountBalance == null) pt.accountBalance = 0;
    pt.alerts = pt.alerts || ex.alerts || [];
    pt.patientNotes = pt.patientNotes || ex.patientNotes || [];
  });
  return data;
};


BRIZZA.DEMO_STEPS = [
  {id:"d1",ms:12000,hash:"#/patients/BZ0003",title:"Patient chart",
    caption:"Sofia Williams (BZ0003) is a synthetic new-patient chart. Sections follow the approved longitudinal record (DB-005). Clinical Notes is shown as a tab and flagged as an open question versus the eight named sections.",
    decisions:"DB-005, DB-003"},
  {id:"d2",ms:14000,hash:"#/visits/V-1002",title:"Same-day consult then treat",
    caption:"One Visit holds two appointments: a Consult and a same-day Skin Treatment (Customized Facial · Facial). Each appointment keeps its own provider, status, and history (Headquarters 1a; Journey §6; Sched §5).",
    decisions:"HQ 1a, DB-018, Sched §5"},
  {id:"d3",ms:12000,hash:"#/patients/BZ0003/appointments",title:"Independent statuses and history",
    caption:"Appointment status, consultation outcome, treatment status, and payment remain independent. Completed does not require payment (Nicole, 2026-11-18). Status history is retained on each appointment (DB-009, DB-023, DB-030).",
    decisions:"DB-009, DB-023, DB-030"},
  {id:"d4",ms:12000,hash:"#/queue/2026-11-16",title:"Visit readiness",
    caption:"The work queue lists the selected day's appointments and derived prep indicators from the chart (consent, intake, allergies). Official readiness criteria are still an open question.",
    decisions:"Journey visit flow, Records §7 / §23 (inputs only)"},
  {id:"d5",ms:16000,hash:"#/checkout/INV-1003",title:"Checkout and FEFO (Concept)",
    caption:"Appointments that share an invoice show that invoice's status. Payment records use the five approved labels; the balance lives on the invoice, with amounts TBD. Inventory posts once, on invoice finalization, using a FEFO lot suggestion. Steps that are not approved are marked Concept.",
    decisions:"Nicole payments 2–3; DB-029 inventory posting"},
  {id:"d6",ms:10000,hash:"#/configuration",title:"Synthetic prototype",
    caption:"This is an interactive mockup with in-memory synthetic records. It is not a production EMR, has no live database, and must not be used with real patient data.",
    decisions:"Project data policy"}
];

/* Role-to-status map (Round 18 item 28). Every role sees the full list; only these values are selectable. */
BRIZZA.STATUS_PERMISSIONS = {
  "MD / Admin": ["*"],
  "Clinic Manager": ["*"],
  "Clinical Coordinator": ["Scheduled", "Confirmed", "Checked in", "Ready for clinical", "Ready for checkout", "Checked out", "No-show", "Canceled"],
  "NP Injector": ["Ready for clinical", "With clinical", "Ready for provider", "With provider", "Ready for checkout"],
  "Aesthetician": ["Ready for clinical", "With clinical", "Ready for provider", "With provider", "Ready for checkout"],
  "Medical Assistant": ["Checked in", "Ready for clinical", "With clinical", "Ready for provider"],
  "Marketing Specialist": []
};

/* Coordinator check-in prep is separate from clinical prep (Round 18 item 27). */
BRIZZA.CHECKIN_PREP_ITEMS = [
  { id: "id", label: "Photo ID on file" },
  { id: "intake", label: "Intake received" },
  { id: "confirm", label: "Appointment confirmed" },
  { id: "consents", label: "Consents presented" },
  { id: "next", label: "Next visit discussed" }
];

/* Consent form catalog. Verbatim wording is in assets/js/consents.js, copied from
   /workspace/brizza-hq/consents/ just before this push. Filler dissolve is Owner/MD only. */
BRIZZA.CONSENT_FORMS = [
  { id: "consent-neuromodulator", title: "Neuromodulator treatment", kind: "treatment", placeholder: true, file: "neuromodulator-consent.md" },
  { id: "consent-filler", title: "Dermal filler", kind: "treatment", placeholder: true, file: "dermal-filler-consent.md" },
  { id: "consent-dissolve", title: "Filler dissolve", kind: "treatment", placeholder: true, ownerMdOnly: true, file: "filler-dissolve-consent.md" },
  { id: "consent-peel", title: "Chemical peel", kind: "treatment", placeholder: true, file: "chemical-peel-consent.md" },
  { id: "consent-microneedling", title: "Microneedling", kind: "treatment", placeholder: true, file: "microneedling-consent.md" },
  { id: "consent-facial", title: "Customized facial", kind: "treatment", placeholder: true, file: "customized-facial-consent.md" },
  { id: "consent-waxing", title: "Waxing", kind: "treatment", placeholder: true, file: "waxing-consent.md" },
  { id: "consent-photo-clinical", title: "Clinical photography", kind: "clinical-photo", placeholder: true, file: "clinical-photography-consent.md" },
  { id: "consent-photo-marketing", title: "Marketing photography", kind: "marketing-photo", placeholder: true, voluntary: true, file: "marketing-photo-authorization.md" },
  { id: "consent-financial", title: "Financial and cancellation policy", kind: "financial", placeholder: true, file: "financial-cancellation-policy-acknowledgment.md" }
];
