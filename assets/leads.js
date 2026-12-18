/* SNN Realty - lead capture.
   1. Every <form data-lead> is validated, saved to Google Sheets (Apps Script web app) and replaced
      by a success card with a WhatsApp shortcut.
   2. Every [data-brochure] button asks for name + phone first (saved the same way), then downloads the PDF. */
(function () {
  "use strict";

  const CFG = window.SNN_CONFIG || {};
  const QUEUE_KEY = "snn_lead_queue";
  const MIN_FILL_MS = 2500; // humans cannot complete a form faster than this
  const VISITOR_KEY = "snn_visitor";
  const loadedAt = Date.now();

  const ICON = {
    whatsapp: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
  };

  const svg = (path, cls) =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;

  const esc = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    );

  /* ---------- helpers ---------- */

  function normalizePhone(value) {
    let digits = String(value).replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
    return /^[6-9]\d{9}$/.test(digits) ? digits : null;
  }

  const formatPhone = (digits) => `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;

  function makeRef() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    const d = new Date();
    const stamp =
      String(d.getFullYear()).slice(2) +
      String(d.getMonth() + 1).padStart(2, "0") +
      String(d.getDate()).padStart(2, "0");
    let code = "";
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return `SNN-${stamp}-${code}`;
  }

  function readQueue() {
    try {
      return JSON.parse(localStorage.getItem(QUEUE_KEY) || "[]");
    } catch (err) {
      return [];
    }
  }

  function writeQueue(queue) {
    try {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    } catch (err) {
      /* storage unavailable: nothing more we can do */
    }
  }

  function queueLead(lead) {
    const queue = readQueue().filter((item) => item.ref !== lead.ref);
    queue.push(lead);
    writeQueue(queue);
  }

  function readVisitor() {
    try {
      return JSON.parse(localStorage.getItem(VISITOR_KEY) || "{}");
    } catch (err) {
      return {};
    }
  }

  function rememberVisitor(name, digits) {
    try {
      localStorage.setItem(VISITOR_KEY, JSON.stringify({ name: name, phone: digits }));
    } catch (err) {
      /* storage unavailable */
    }
  }

  /* ---------- sending ---------- */

  /* Resolves to "saved" (confirmed by the sheet), "sent" (delivered, unconfirmed),
     "failed" (network error) or "unconfigured" (no endpoint set). */
  async function send(lead) {
    if (!CFG.leadsEndpoint) return "unconfigured";
    const options = {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(lead),
    };
    try {
      const response = await fetch(CFG.leadsEndpoint, options);
      const data = await response.json();
      return data && data.ok ? "saved" : "failed";
    } catch (err) {
      try {
        // Some browsers block reading Apps Script's redirected reply; the row is still written.
        await fetch(CFG.leadsEndpoint, Object.assign({ mode: "no-cors" }, options));
        return "sent";
      } catch (err2) {
        return "failed";
      }
    }
  }

  async function flushQueue() {
    const queue = readQueue();
    if (!queue.length || !CFG.leadsEndpoint) return;
    for (const lead of queue) {
      const result = await send(lead);
      if (result === "saved" || result === "sent")
        writeQueue(readQueue().filter((item) => item.ref !== lead.ref));
    }
  }

  /* ---------- form handling ---------- */

  const field = (form, name) => form.querySelector(`[name="${name}"]`);

  function clearErrors(form) {
    form.querySelectorAll("[data-error]").forEach((el) => el.remove());
    form.querySelectorAll("[aria-invalid]").forEach((el) => {
      el.removeAttribute("aria-invalid");
      el.classList.remove("border-red-400");
    });
  }

  function showError(input, message) {
    input.setAttribute("aria-invalid", "true");
    input.classList.add("border-red-400");
    const note = document.createElement("p");
    note.setAttribute("data-error", "");
    note.setAttribute("role", "alert");
    note.className = "mt-1 text-xs font-semibold text-red-600";
    note.textContent = message;
    input.insertAdjacentElement("afterend", note);
  }

  function validate(form) {
    clearErrors(form);
    const name = field(form, "n");
    const phone = field(form, "p");
    let firstInvalid = null;
    if (name.value.trim().length < 2) {
      showError(name, "Please enter your name.");
      firstInvalid = name;
    }
    const digits = normalizePhone(phone.value);
    if (!digits) {
      showError(phone, "Enter a valid 10-digit mobile number.");
      firstInvalid = firstInvalid || phone;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return null;
    }
    return digits;
  }

  function buildLead(form, digits) {
    const params = new URLSearchParams(location.search);
    const interest = field(form, "i");
    const budget = field(form, "b");
    const message = field(form, "m");
    return {
      ref: makeRef(),
      name: field(form, "n").value.trim(),
      phone: formatPhone(digits),
      interest: interest ? interest.value : "",
      budget: budget ? budget.value : "",
      message: message ? message.value.trim() : "",
      property: form.dataset.property || "",
      source: form.dataset.source || "Website",
      page: location.href,
      referrer: document.referrer,
      utm_source: params.get("utm_source") || "",
      utm_medium: params.get("utm_medium") || "",
      utm_campaign: params.get("utm_campaign") || "",
      device: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Mobile" : "Desktop",
    };
  }

  function whatsappUrl(lead) {
    const parts = [`Hi SNN Realty, I'm ${lead.name}.`];
    parts.push(
      lead.property
        ? `${lead.interest || "Enquiry"} for: ${lead.property}.`
        : `${lead.interest || "Enquiry"}.`,
    );
    if (lead.budget && lead.budget !== "Not decided") parts.push(`Budget: ${lead.budget}.`);
    if (lead.message) parts.push(lead.message);
    parts.push(`My number: ${lead.phone}. Ref: ${lead.ref}`);
    return `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(parts.join(" "))}`;
  }

  /* ---------- success card ---------- */

  function successCard(lead, state) {
    const stored = state === "saved" || state === "sent";
    const firstName = esc(lead.name.split(/\s+/)[0]);
    const tone = stored ? "text-emerald-500" : "text-amber-500";
    const border = stored ? "border-emerald-100" : "border-amber-100";
    const title = stored ? `Thank you, ${firstName}!` : `Almost done, ${firstName}`;
    const lead_in = stored
      ? "Your enquiry has been received. Message us on WhatsApp for the quickest response."
      : state === "failed"
        ? "We couldn't reach our server just now. Your details are kept on this device and will be sent automatically - or message us on WhatsApp right away."
        : "Tap the button below to send your details on WhatsApp so we can respond quickly.";
    const row = (label, value) =>
      value
        ? `<div class="flex justify-between gap-4 py-1.5"><dt class="text-slate-500">${label}</dt><dd class="text-right font-semibold text-slate-900">${esc(value)}</dd></div>`
        : "";
    const steps = [
      "We review your requirement",
      `We call you on ${esc(lead.phone)}`,
      "We arrange a site visit",
    ]
      .map(
        (text, i) =>
          `<li class="flex items-center gap-3"><span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">${i + 1}</span>${text}</li>`,
      )
      .join("");

    return `
      <div class="lead-ok mx-auto w-full max-w-2xl rounded-2xl border ${border} bg-white p-6 text-center shadow-sm md:p-8" role="status" aria-live="polite" tabindex="-1">
        <svg class="mx-auto h-20 w-20 ${tone}" viewBox="0 0 52 52" fill="none" aria-hidden="true">
          <circle class="lead-ring" cx="26" cy="26" r="24" stroke="currentColor" stroke-width="3" />
          <path class="lead-tick" d="M15 27l8 8 14-16" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <h3 class="rise mt-4 text-2xl fw8 text-primary" style="--i: 0">${title}</h3>
        <p class="rise mt-2 text-sm leading-relaxed text-slate-600" style="--i: 1">${lead_in}</p>
        <div class="rise mt-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-1.5 text-xs font-bold tracking-wider text-slate-500" style="--i: 2">
          REF <span class="text-primary">${esc(lead.ref)}</span>
        </div>
        <dl class="rise mt-5 divide-y divide-slate-200 rounded-xl bg-slate-50 px-4 py-2 text-left text-sm" style="--i: 3">
          ${row("Interested in", lead.interest)}${row("Property", lead.property)}${row("Budget", lead.budget !== "Not decided" ? lead.budget : "")}${row("Call-back number", lead.phone)}
        </dl>
        <ul class="rise mt-5 space-y-2.5 text-left text-sm text-slate-600" style="--i: 4">${steps}</ul>
        <a href="${whatsappUrl(lead)}" target="_blank" rel="noopener" class="rise mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f7d41] px-6 py-4 text-base font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:opacity-90" style="--i: 5">
          ${svg(ICON.whatsapp, "h-5 w-5 shrink-0")}Send on WhatsApp for a quick response
        </a>
        <div class="rise mt-4 flex items-center justify-center gap-6 text-sm font-semibold" style="--i: 6">
          <a href="tel:+${CFG.whatsapp}" class="inline-flex items-center gap-2 text-primary hover:underline">${svg(ICON.phone, "h-4 w-4 shrink-0")}Call us</a>
          <button type="button" data-lead-again class="text-slate-500 hover:text-primary hover:underline">Send another enquiry</button>
        </div>
      </div>`;
  }

  function showSuccess(form, lead, state) {
    const holder = document.createElement("div");
    holder.innerHTML = successCard(lead, state);
    const card = holder.firstElementChild;
    // take over the form's grid placement (e.g. lg:col-span-3) so the card is as wide as the form was
    form.classList.forEach((name) => {
      if (/(^|:)col-span-/.test(name)) card.classList.add(name);
    });
    form.classList.add("hidden");
    form.insertAdjacentElement("afterend", card);
    card.querySelector("[data-lead-again]").addEventListener("click", () => {
      card.remove();
      form.reset();
      form.classList.remove("hidden");
      form.dataset.busy = "";
      setButton(form, false);
      field(form, "n").focus();
    });
    card.focus({ preventScroll: true });
    const calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "center" });
  }

  function setButton(form, busy) {
    const button = form.querySelector('button[type="submit"], button:not([type])');
    if (!button) return;
    if (busy) {
      button.dataset.label = button.innerHTML;
      button.disabled = true;
      button.innerHTML =
        '<span class="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"></span> Sending...';
      button.classList.add("inline-flex", "items-center", "justify-center", "gap-2");
    } else {
      button.disabled = false;
      if (button.dataset.label) button.innerHTML = button.dataset.label;
    }
  }

  /* Validates, sends and queues. Calls done(lead, state) once the lead is handled. */
  async function submitLead(form, done) {
    if (form.dataset.busy) return;
    if (field(form, "website").value) return; // honeypot
    const startedAt = Number(form.dataset.startedAt) || loadedAt;
    if (Date.now() - startedAt < (Number(form.dataset.minMs) || MIN_FILL_MS)) return; // bot-speed submission
    const digits = validate(form);
    if (!digits) return;

    form.dataset.busy = "1";
    setButton(form, true);
    const lead = buildLead(form, digits);
    rememberVisitor(lead.name, digits);
    const state = await send(lead);
    if (state === "failed") queueLead(lead);
    done(lead, state);
  }

  function clearOnInput(form) {
    form.addEventListener("input", (e) => {
      if (e.target.hasAttribute("aria-invalid")) {
        e.target.removeAttribute("aria-invalid");
        e.target.classList.remove("border-red-400");
        const note = e.target.nextElementSibling;
        if (note && note.hasAttribute("data-error")) note.remove();
      }
    });
  }

  document.querySelectorAll("form[data-lead]").forEach((form) => {
    form.setAttribute("novalidate", "");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitLead(form, (lead, state) => showSuccess(form, lead, state));
    });
    clearOnInput(form);
  });

  /* ---------- brochure download (form first, then the PDF) ---------- */

  let modal = null;

  const inputClass = "w-full rounded-xl border-slate-200";

  function buildModal() {
    const el = document.createElement("div");
    el.className =
      "fixed inset-0 z-[90] hidden items-end justify-center bg-black/60 sm:items-center sm:p-4";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-labelledby", "brochure-title");
    el.innerHTML = `
      <div class="relative max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-2xl md:p-8">
        <button type="button" data-bm-close class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200" aria-label="Close">
          ${svg('<path d="M18 6 6 18M6 6l12 12"/>', "h-5 w-5")}
        </button>
        <div data-bm-body></div>
      </div>`;
    document.body.appendChild(el);
    el.addEventListener("click", (e) => {
      if (e.target === el || e.target.closest("[data-bm-close]")) closeModal();
    });
    return el;
  }

  function openModal() {
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    document.body.style.overflow = "";
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) closeModal();
  });

  function startDownload(file) {
    const link = document.createElement("a");
    link.href = file;
    link.download = file.split("/").pop();
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function brochureForm(trigger) {
    const visitor = readVisitor();
    const property = trigger.dataset.property || "";
    const body = modal.querySelector("[data-bm-body]");
    body.innerHTML = `
      <div class="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-white">
        ${svg('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M12 11v6M9 14l3 3 3-3"/>', "h-7 w-7")}
      </div>
      <h3 id="brochure-title" class="mt-4 text-2xl fw8 text-primary">Download the brochure</h3>
      <p class="mt-1 text-sm text-slate-500">${esc(property)}</p>
      <form novalidate class="mt-6 space-y-3">
        <input name="website" class="hidden" tabindex="-1" autocomplete="off" aria-hidden="true" />
        <input name="i" type="hidden" value="Brochure download" />
        <input name="n" class="${inputClass}" placeholder="Your name" aria-label="Your name" autocomplete="name" value="${esc(visitor.name || "")}" />
        <input name="p" type="tel" inputmode="tel" class="${inputClass}" placeholder="Mobile number" aria-label="Mobile number" autocomplete="tel" value="${esc(visitor.phone || "")}" />
        <button type="submit" class="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3.5 font-bold text-white hover:bg-slate-800">Download brochure (PDF)</button>
        <p class="text-center text-xs text-slate-400">We use your details only to respond to your enquiry. <a href="privacy.html" class="underline">Privacy policy</a></p>
      </form>`;
    const form = body.querySelector("form");
    form.dataset.source = "Brochure download";
    form.dataset.property = property;
    form.dataset.startedAt = String(Date.now());
    form.dataset.minMs = "800";
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitLead(form, (lead) => brochureDone(trigger, lead));
    });
    clearOnInput(form);
    return form;
  }

  function brochureDone(trigger, lead) {
    const file = trigger.dataset.brochure;
    startDownload(file);
    const waLink = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(
      `Hi SNN Realty, I'm ${lead.name}. I downloaded the brochure for: ${lead.property}. Please share more details. My number: ${lead.phone}. Ref: ${lead.ref}`,
    )}`;
    modal.querySelector("[data-bm-body]").innerHTML = `
      <div class="lead-ok text-center" role="status" aria-live="polite" tabindex="-1">
        <svg class="mx-auto h-20 w-20 text-emerald-500" viewBox="0 0 52 52" fill="none" aria-hidden="true">
          <circle class="lead-ring" cx="26" cy="26" r="24" stroke="currentColor" stroke-width="3" />
          <path class="lead-tick" d="M15 27l8 8 14-16" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <h3 id="brochure-title" class="rise mt-4 text-2xl fw8 text-primary" style="--i: 0">Thanks, ${esc(lead.name.split(/\s+/)[0])}!</h3>
        <p class="rise mt-2 text-sm text-slate-600" style="--i: 1">Your brochure is downloading. If it didn't start, use the button below.</p>
        <a href="${esc(file)}" download class="rise mt-5 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-primary/15 py-3 font-bold text-primary hover:bg-slate-50" style="--i: 2">Download again</a>
        <a href="${waLink}" target="_blank" rel="noopener" class="rise mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0f7d41] px-6 py-4 font-bold text-white shadow-lg shadow-emerald-500/20 hover:opacity-90" style="--i: 3">
          ${svg(ICON.whatsapp, "h-5 w-5 shrink-0")}Chat on WhatsApp for a quick response
        </a>
        <button type="button" data-bm-close class="rise mt-4 text-sm font-semibold text-slate-500 hover:text-primary hover:underline" style="--i: 4">Close</button>
      </div>`;
    const card = modal.querySelector(".lead-ok");
    if (card) card.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-brochure]").forEach((button) => {
    button.addEventListener("click", () => {
      if (!modal) modal = buildModal();
      const form = brochureForm(button);
      openModal();
      const first = form.querySelector('[name="n"]').value
        ? form.querySelector("button")
        : form.querySelector('[name="n"]');
      first.focus();
    });
  });

  flushQueue();
  window.addEventListener("online", flushQueue);
})();
