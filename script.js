/* =========================================================
   1. Bill estimator (hero meter)
   December 2026 residential rates, 1 kW load, LESCO.
   ========================================================= */
const TARIFF = {
  protected: { first100: 10.54, next100: 13.01, fixed: 300 },
  unprotected: [
    { upTo: 100, rate: 22.44, fixed: 275 },
    { upTo: 200, rate: 28.91, fixed: 300 },
    { upTo: 300, rate: 33.10, fixed: 350 },
  ],
  adjustmentsPerUnit: 2.86 + 1.1948, // fuel + quarterly adjustment
  duty: 0.015,
  gst: 0.18,
  limit: 200,
};

function withTaxes(energy, fixed, units) {
  const adjustments = units * TARIFF.adjustmentsPerUnit;
  const duty = (energy + adjustments) * TARIFF.duty;
  return (energy + fixed + adjustments + duty) * (1 + TARIFF.gst);
}

// Protected homes get the previous slab's rate for their first 100 units.
function protectedBill(units) {
  const p = TARIFF.protected;
  const energy = Math.min(units, 100) * p.first100 + Math.max(units - 100, 0) * p.next100;
  return withTaxes(energy, p.fixed, units);
}

// Unprotected homes pay the rate of the slab they finish in, on every unit.
function unprotectedBill(units) {
  const slab = TARIFF.unprotected.find((s) => units <= s.upTo);
  return withTaxes(units * slab.rate, slab.fixed, units);
}

const rupees = (n) => "Rs\u00a0" + (Math.round(n / 10) * 10).toLocaleString("en-US");

const hero = document.getElementById("hero");
const slider = document.getElementById("slider");
const unitsOut = document.getElementById("units");
const billOut = document.getElementById("bill");
const verdictTitle = document.getElementById("verdict-title");
const verdictText = document.getElementById("verdict-text");

function renderMeter(units) {
  const over = units > TARIFF.limit;
  slider.value = units;
  unitsOut.textContent = units;
  hero.dataset.state = over ? "over" : "safe";
  billOut.textContent = rupees(over ? unprotectedBill(units) : protectedBill(units));

  let title, text;
  if (!over) {
    const left = TARIFF.limit - units;
    title = "You’re on the cheap rate.";
    text = left === 0
      ? "You’re right on the limit. One more unit and your bill more than doubles."
      : `You have ${left} ${left === 1 ? "unit" : "units"} left before the limit.`;
  } else {
    const sixMonths = 6 * (unprotectedBill(200) - protectedBill(200));
    title = "You crossed 200. The cheap rate is gone for 6 months.";
    text = units === 201
      ? `That one unit added ${rupees(unprotectedBill(201) - protectedBill(200))} to this bill. Even if you go back to 200 units, the next six months cost ${rupees(sixMonths)} more.`
      : `Even if you go back to 200 units from next month, the next six months will cost you about ${rupees(sixMonths)} more.`;
  }
  if (verdictTitle.textContent !== title) verdictTitle.textContent = title;
  if (verdictText.textContent !== text) verdictText.textContent = text;
}

let introFrame = null;
function stopIntro() {
  if (introFrame !== null) cancelAnimationFrame(introFrame);
  introFrame = null;
}
function setUnits(n) {
  stopIntro();
  renderMeter(Math.min(Number(slider.max), Math.max(Number(slider.min), n)));
}

slider.addEventListener("input", () => setUnits(Number(slider.value)));
document.getElementById("minus").addEventListener("click", () => setUnits(Number(slider.value) - 1));
document.getElementById("plus").addEventListener("click", () => setUnits(Number(slider.value) + 1));

// On load the meter runs up once and stops at 199.
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  renderMeter(199);
} else {
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min(Math.max((now - start) / 1500, 0), 1);
    renderMeter(Math.round(150 + 49 * (1 - Math.pow(1 - t, 3))));
    introFrame = t < 1 ? requestAnimationFrame(tick) : null;
  };
  renderMeter(150);
  introFrame = requestAnimationFrame(tick);
}

/* =========================================================
   2. Impact panel: 8 safe homes out of 10
   ========================================================= */
const house = '<path d="M2 11 12 2l10 9v11h-7v-7H9v7H2z"/>';
document.getElementById("homes").innerHTML = Array.from({ length: 10 }, (_, i) =>
  `<svg viewBox="0 0 24 24" class="${i < 8 ? "safe" : "over"}">${house}</svg>`
).join("");

/* =========================================================
   3. Innovation type tabs (mouse, touch and keyboard)
   ========================================================= */
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function selectTab(tab, moveFocus = false) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
  if (moveFocus) tab.focus();
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    const moves = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
    if (!(e.key in moves)) return;
    e.preventDefault();
    selectTab(tabs[(moves[e.key] + tabs.length) % tabs.length], true);
  });
});

/* =========================================================
   4. Founder initials (first and last word of each name)
   ========================================================= */
document.querySelectorAll(".team li").forEach((person) => {
  const words = person.querySelector(".founder-name").textContent.trim().split(/\s+/);
  const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  person.querySelector(".avatar").textContent = picked
    .map((word) => Array.from(word)[0].toUpperCase()).join("");
});

/* =========================================================
   5. Waitlist form validation
   ========================================================= */
const form = document.getElementById("form");
const success = document.getElementById("success");

const cleanPhone = (v) => v.replace(/[\s()-]/g, "");

const rules = {
  "name": (el) => {
    const v = el.value.trim();
    if (!v) return "Enter your name.";
    if (v.length < 2 || !/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u.test(v)) return "Use letters only, for example Ayesha Khan.";
    return "";
  },
  "phone": (el) => {
    const v = cleanPhone(el.value);
    if (!v) return "Enter your WhatsApp number.";
    if (!/^(?:\+92|0092|92|0)3\d{9}$/.test(v)) return "Enter a Pakistani mobile number, for example 0300 1234567.";
    return "";
  },
  "company": (el) => (el.value ? "" : "Choose your electricity company."),
  "last-units": (el) => {
    const v = el.value.trim();
    if (!v) return "Enter the units from your last bill.";
    if (!/^\d+$/.test(v) || Number(v) < 1 || Number(v) > 5000) return "Enter a whole number between 1 and 5000.";
    return "";
  },
  "consent": (el) => (el.checked ? "" : "Tick the box so we’re allowed to message you."),
};

function validate(id) {
  const el = document.getElementById(id);
  const message = rules[id](el);
  document.getElementById(id + "-error").textContent = message;
  el.setAttribute("aria-invalid", String(Boolean(message)));
  el.toggleAttribute("data-valid", !message);
  return !message;
}

Object.keys(rules).forEach((id) => {
  const el = document.getElementById(id);
  const isChoice = el.type === "checkbox" || el.tagName === "SELECT";
  el.addEventListener(isChoice ? "change" : "blur", () => {
    if (isChoice || el.value.trim() || el.hasAttribute("aria-invalid")) validate(id);
  });
  // Once a field has shown an error, clear it as soon as it is fixed.
  el.addEventListener("input", () => {
    if (el.getAttribute("aria-invalid") === "true") validate(id);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const invalid = Object.keys(rules).filter((id) => !validate(id));
  if (invalid.length) {
    document.getElementById(invalid[0]).focus();
    return;
  }

  const entry = {
    name: form.elements.name.value.trim(),
    phone: cleanPhone(form.elements.phone.value),
    company: form.elements.company.value,
    units: Number(form.elements.units.value),
    joinedAt: new Date().toISOString(),
  };

  try {
    const list = JSON.parse(localStorage.getItem("199-waitlist") || "[]");
    list.push(entry);
    localStorage.setItem("199-waitlist", JSON.stringify(list));
  } catch (err) {
    // Storage can be blocked (private mode). The demo still works without it.
  }

  const firstName = entry.name.split(/\s+/)[0];
  const room = TARIFF.limit - entry.units;
  let advice;
  if (room > 0) advice = `Your last bill was ${entry.units} units, so you had ${room} ${room === 1 ? "unit" : "units"} to spare. We’ll help you keep it that way.`;
  else if (room === 0) advice = "Your last bill was exactly 200 units. You’re on the edge, so we’ll message you first.";
  else advice = `Your last bill was ${entry.units} units, which is ${-room} over the limit. We’ll help you plan your way back under 200.`;

  document.getElementById("success-title").textContent = `You’re on the list, ${firstName}.`;
  document.getElementById("success-text").textContent = advice;
  form.hidden = true;
  success.hidden = false;
  success.focus();
});

document.getElementById("again").addEventListener("click", () => {
  form.reset();
  Object.keys(rules).forEach((id) => {
    const el = document.getElementById(id);
    el.removeAttribute("aria-invalid");
    el.removeAttribute("data-valid");
    document.getElementById(id + "-error").textContent = "";
  });
  success.hidden = true;
  form.hidden = false;
  document.getElementById("name").focus();
});
