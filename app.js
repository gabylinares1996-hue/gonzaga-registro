/* ============================================================
   GONZAGA · Formulario de colaboradores — app.js
   JavaScript Vanilla puro · sin dependencias
   Arquitectura por módulos: CONFIG → Utils → Render → API
   → Condicionales → Validación → Navegación → Envío
   ============================================================ */
(() => {
  "use strict";

  /* ====================== 1. CONFIGURACIÓN ====================== */
  const CONFIG = {
    SUPABASE_URL: "https://njfotgulwdhgbtcgenrj.supabase.co",
    SUPABASE_ANON_KEY: "sb_publishable_IiolWxJe0AhsdY6Mqb9GGg_dBXMrKMl",
    SUPABASE_TABLE: "registros",

    // Año máximo y mínimo para el selector de promoción
    PROMO_MAX: 2026,
    PROMO_MIN: 1950,

    // Opciones de checkboxes/radios definidas en un solo lugar (sin hardcoding repetido)
    frentes: [
      "Soldadura industrial", "Electricidad industrial", "Maquinarias",
      "Formación en IA", "Arquitectura y diseño", "Ingeniería civil",
      "Dotación industrial", "Equipo general", "Otro",
    ],
    aportes: [
      "Asesoría profesional", "Elaboración de planos", "Documentación técnica",
      "Contactos con proveedores", "Donación de equipos", "Formación",
      "Gestión", "Otro",
    ],
    disponibilidad: [
      "Pocas horas al mes", "Algunas horas semanales",
      "Disponibilidad sostenida", "Hito puntual",
    ],
    modalidad: [
      "Presencial en Maracaibo", "Remoto", "Híbrido", "Visitas puntuales",
    ],

    steps: ["Datos personales", "Ubicación", "Contacto", "Colaboración"],

    API: {
      codes:   "https://countriesnow.space/api/v0.1/countries/codes",
      geonames: "https://secure.geonames.org",
      geonamesUser: "marialinares",
    },
  };

  /* ---- Iconos (SVG inline) para enriquecer la sección de colaboración ---- */
  const svg = (inner) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ` +
    `stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

  const ICONS = {
    // Frentes
    "Soldadura industrial": svg('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),
    "Electricidad industrial": svg('<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>'),
    "Maquinarias": svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>'),
    "Formación en IA": svg('<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>'),
    "Arquitectura y diseño": svg('<circle cx="12" cy="5" r="2"/><path d="M12 7v3M10.5 10 6 21M13.5 10 18 21"/>'),
    "Ingeniería civil": svg('<path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/>'),
    "Dotación industrial": svg('<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05"/><path d="M12 22.08V12"/>'),
    "Equipo general": svg('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    // Aportes
    "Asesoría profesional": svg('<path d="M9 18h6M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>'),
    "Elaboración de planos": svg('<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0z"/><path d="M14.5 12.5 16 11M11.5 9.5 13 8M8.5 6.5 10 5"/>'),
    "Documentación técnica": svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>'),
    "Contactos con proveedores": svg('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),
    "Donación de equipos": svg('<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>'),
    "Formación": svg('<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1 2 3 6 3s6-2 6-3v-5"/>'),
    "Gestión": svg('<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h6"/>'),
    // Disponibilidad
    "Pocas horas al mes": svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>'),
    "Algunas horas semanales": svg('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'),
    "Disponibilidad sostenida": svg('<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>'),
    "Hito puntual": svg('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
    // Modalidad
    "Presencial en Maracaibo": svg('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>'),
    "Remoto": svg('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    "Híbrido": svg('<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="M4 4l5 5"/>'),
    "Visitas puntuales": svg('<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>'),
    // Genérico (p. ej. "Otro")
    _default: svg('<circle cx="12" cy="12" r="10"/><path d="M12 8v8M8 12h8"/>'),
  };

  /* ---- Descripciones cortas para enriquecer las opciones de radio ---- */
  const DESCRIPTIONS = {
    "Pocas horas al mes": "Apoyo esporádico",
    "Algunas horas semanales": "Compromiso ligero y constante",
    "Disponibilidad sostenida": "Tiempo regular disponible",
    "Hito puntual": "Para un proyecto o evento concreto",
    "Presencial en Maracaibo": "En sede o talleres",
    "Remoto": "Desde donde estés",
    "Híbrido": "Combinación de ambos",
    "Visitas puntuales": "Asistencia ocasional en sitio",
  };

  /* ====================== 2. UTILIDADES ====================== */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /** Convierte un código ISO 3166-1 alpha-2 (ej. "VE") en su emoji de bandera (🇻🇪). */
  const countryFlag = (code) =>
    String.fromCodePoint(...[...code.toUpperCase()].map(c => 0x1F1E6 + c.charCodeAt(0) - 65));

  /** Anuncia un mensaje a lectores de pantalla. */
  const announce = (msg) => { $("#liveRegion").textContent = msg; };

  /** Crea un nodo con atributos y contenido en una sola llamada. */
  const el = (tag, attrs = {}, html = "") => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    if (html) node.innerHTML = html;
    return node;
  };

  /** Fetch con reintentos y backoff lineal. Detecta errores de GeoNames en el body. */
  async function fetchWithRetry(url, retries = 2, delayMs = 900) {
    let lastErr;
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        if (attempt > 0) await new Promise(r => setTimeout(r, delayMs * attempt));
        const res = await fetch(url);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        if (data.status) throw new Error("GeoNames: " + (data.status.message || data.status.value));
        return data;
      } catch (err) {
        lastErr = err;
      }
    }
    throw lastErr;
  }

  /* ====================== 3. ESTADO ====================== */
  const state = {
    current: 0,
    countries: [],          // [{ name, es, code, dial }]
    statesCache: {},        // { "Venezuela": [estados] }
    citiesCache: {},        // { "Venezuela|Zulia": [ciudades] }
  };

  /* ====================== 3b. SEARCHABLE SELECT ====================== */

  const ssInstances = {};
  let ssOverlay = null;

  class SearchableSelect {
    constructor(selectEl, opts = {}) {
      this.select = selectEl;
      this.placeholder = opts.placeholder || "Selecciona…";
      this.searchPlaceholder = opts.searchPlaceholder || "Buscar…";
      this.noResults = opts.noResults || "Sin resultados";
      this.items = [];
      this.filtered = [];
      this.activeIdx = -1;
      this.isOpen = false;
      this._disabled = selectEl.disabled;
      this.CHUNK = 60;
      this.rendered = 0;

      this._build();
      this._bind();
    }

    _build() {
      this.wrap = el("div", { class: "searchable-select" });
      this.select.parentNode.insertBefore(this.wrap, this.select);
      this.wrap.appendChild(this.select);

      this.display = el("div", {
        class: "ss-display" + (this._disabled ? " is-disabled" : "") + " is-placeholder",
        tabindex: this._disabled ? "-1" : "0",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": "false",
      }, this.placeholder);
      this.wrap.insertBefore(this.display, this.select);

      this.dropdown = el("div", { class: "ss-dropdown", hidden: "" });

      const searchWrap = el("div", { class: "ss-search" });
      searchWrap.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`;
      this.searchInput = el("input", {
        type: "text",
        placeholder: this.searchPlaceholder,
        "aria-label": this.searchPlaceholder,
      });
      searchWrap.appendChild(this.searchInput);
      this.dropdown.appendChild(searchWrap);

      this.list = el("div", { class: "ss-list", role: "listbox" });
      this.dropdown.appendChild(this.list);

      this.emptyMsg = el("div", { class: "ss-empty", hidden: "" }, this.noResults);
      this.dropdown.appendChild(this.emptyMsg);

      this.wrap.appendChild(this.dropdown);

      if (!ssOverlay) {
        ssOverlay = el("div", { class: "ss-overlay" });
        document.body.appendChild(ssOverlay);
      }
    }

    _bind() {
      this.display.addEventListener("click", () => this.isOpen ? this.close() : this.open());
      this.display.addEventListener("keydown", (e) => {
        if (["Enter", " ", "ArrowDown"].includes(e.key)) { e.preventDefault(); this.open(); }
      });

      this.searchInput.addEventListener("input", () => this._filter());
      this.searchInput.addEventListener("keydown", (e) => this._onKey(e));

      this.list.addEventListener("click", (e) => {
        const item = e.target.closest(".ss-item");
        if (item) this._pick(item.dataset.value);
      });

      this.list.addEventListener("scroll", () => this._lazyRender());

      ssOverlay.addEventListener("click", () => SearchableSelect.closeAll());
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") SearchableSelect.closeAll();
      });
    }

    open() {
      if (this._disabled) return;
      SearchableSelect.closeAll();
      this.isOpen = true;
      this.dropdown.hidden = false;
      this.display.classList.add("is-open");
      this.display.setAttribute("aria-expanded", "true");
      ssOverlay.classList.add("is-visible");
      this.searchInput.value = "";
      this._filter();
      setTimeout(() => this.searchInput.focus(), 10);
    }

    close() {
      this.isOpen = false;
      this.dropdown.hidden = true;
      this.display.classList.remove("is-open");
      this.display.setAttribute("aria-expanded", "false");
      ssOverlay.classList.remove("is-visible");
      this.activeIdx = -1;
    }

    static closeAll() {
      Object.values(ssInstances).forEach(s => { if (s.isOpen) s.close(); });
    }

    _norm(str) {
      return str.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    }

    _filter() {
      const q = this._norm(this.searchInput.value);
      this.filtered = q
        ? this.items.filter(i => this._norm(i.text).includes(q))
        : [...this.items];
      this.activeIdx = -1;
      this.rendered = 0;
      this.list.innerHTML = "";
      this._renderChunk();
      this.emptyMsg.hidden = this.filtered.length > 0;
    }

    _renderChunk() {
      const end = Math.min(this.rendered + this.CHUNK, this.filtered.length);
      const frag = document.createDocumentFragment();
      const current = this.select.value;
      for (let i = this.rendered; i < end; i++) {
        const it = this.filtered[i];
        const node = el("div", {
          class: "ss-item" + (it.value === current ? " is-selected" : ""),
          "data-value": it.value,
          role: "option",
        }, it.text);
        if (it.data) Object.entries(it.data).forEach(([k, v]) => node.setAttribute("data-" + k, v));
        frag.appendChild(node);
      }
      this.list.appendChild(frag);
      this.rendered = end;
    }

    _lazyRender() {
      if (this.rendered >= this.filtered.length) return;
      const el = this.list;
      if (el.scrollTop + el.clientHeight >= el.scrollHeight - 40) {
        this._renderChunk();
      }
    }

    _onKey(e) {
      const items = this.list.querySelectorAll(".ss-item");
      if (!items.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        this.activeIdx = Math.min(this.activeIdx + 1, items.length - 1);
        this._highlight(items);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        this.activeIdx = Math.max(this.activeIdx - 1, 0);
        this._highlight(items);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (this.activeIdx >= 0 && items[this.activeIdx]) {
          this._pick(items[this.activeIdx].dataset.value);
        }
      } else if (e.key === "Tab") {
        this.close();
      }
    }

    _highlight(items) {
      items.forEach((n, i) => n.classList.toggle("is-active", i === this.activeIdx));
      if (items[this.activeIdx]) {
        items[this.activeIdx].scrollIntoView({ block: "nearest" });
      }
    }

    _pick(value) {
      this.select.value = value;
      const opt = this.select.selectedOptions[0];
      this.display.textContent = opt ? opt.textContent : this.placeholder;
      this.display.classList.toggle("is-placeholder", !value);

      this.list.querySelectorAll(".is-selected").forEach(n => n.classList.remove("is-selected"));
      const picked = this.list.querySelector(`[data-value="${CSS.escape(value)}"]`);
      if (picked) picked.classList.add("is-selected");

      this.close();
      this.select.dispatchEvent(new Event("change", { bubbles: true }));
    }

    setOptions(items) {
      this.items = items;
      this.select.innerHTML = `<option value="">${this.placeholder}</option>`;
      items.forEach(i => {
        const o = el("option", { value: i.value }, i.text);
        if (i.data) Object.entries(i.data).forEach(([k, v]) => o.setAttribute("data-" + k, v));
        this.select.appendChild(o);
      });
      this.display.textContent = this.placeholder;
      this.display.classList.add("is-placeholder");
      this.filtered = [...items];
      this.rendered = 0;
      this.list.innerHTML = "";
    }

    setValue(value) {
      this.select.value = value;
      const opt = this.select.selectedOptions[0];
      if (opt && opt.value) {
        this.display.textContent = opt.textContent;
        this.display.classList.remove("is-placeholder");
      }
    }

    setDisabled(disabled) {
      this._disabled = disabled;
      this.display.classList.toggle("is-disabled", disabled);
      this.display.setAttribute("tabindex", disabled ? "-1" : "0");
      if (disabled && this.isOpen) this.close();
    }

    setPlaceholder(text) {
      this.placeholder = text;
      if (!this.select.value) {
        this.display.textContent = text;
      }
    }

    reset() {
      this.select.value = "";
      this.display.textContent = this.placeholder;
      this.display.classList.add("is-placeholder");
    }

    show() { this.wrap.hidden = false; }
    hide() { this.wrap.hidden = true; }
  }

  /* ====================== 4. RENDERIZADO INICIAL ====================== */

  /** Pinta el stepper (vertical en escritorio, barras en móvil). */
  function renderStepper() {
    const ol = $("#stepper");
    ol.innerHTML = "";
    CONFIG.steps.forEach((label, i) => {
      const li = el("li", { class: "step-dot", "data-dot": i });
      li.append(
        el("span", { class: "step-dot__bar" }, String(i + 1)),
        el("span", { class: "step-dot__label" }, label),
      );
      ol.appendChild(li);
    });
  }

  /** Genera los años de promoción de forma descendente (2026 → 1950). */
  function renderPromocion() {
    const sel = $("#promocion");
    for (let y = CONFIG.PROMO_MAX; y >= CONFIG.PROMO_MIN; y--) {
      sel.appendChild(el("option", { value: String(y) }, String(y)));
    }
  }

  /** Crea tarjetas enriquecidas (icono + título + descripción) de checkbox o radio. */
  function renderChoices(containerId, name, options, type) {
    const box = $("#" + containerId);
    box.innerHTML = "";
    const kind = type === "checkbox" ? "choice--check" : "choice--radio";
    options.forEach((opt, i) => {
      const id = `${name}-${i}`;
      const label = el("label", { class: `choice choice--rich ${kind}`, for: id });
      const input = el("input", { type, name, id, value: opt });
      if (type === "radio") input.setAttribute("required", "");

      const boxEl = el("span", { class: "choice__box" });
      const icon = el("span", { class: "choice__icon" }, ICONS[opt] || ICONS._default);

      const textEl = el("span", { class: "choice__text" });
      textEl.appendChild(el("span", { class: "choice__title" }, opt));
      if (DESCRIPTIONS[opt]) {
        textEl.appendChild(el("span", { class: "choice__desc" }, DESCRIPTIONS[opt]));
      }

      boxEl.append(icon, textEl);          // el indicador de selección lo dibuja el CSS (::after)
      label.append(input, boxEl);
      box.appendChild(label);
    });
  }

  /* ====================== 5. APIs (países y ciudades) ====================== */

  /**
   * Carga países combinando dos APIs en paralelo:
   * - GeoNames  → nombres en español + código ISO (countryInfoJSON)
   * - CountriesNow → prefijos telefónicos (countries/codes)
   * Los resultados se unen por código ISO alpha-2.
   */
  async function loadCountries() {
    const dialSel = $("#whatsappCodigo");
    try {
      const [geoData, codesData] = await Promise.all([
        fetchWithRetry(`${CONFIG.API.geonames}/countryInfoJSON?lang=es&username=${CONFIG.API.geonamesUser}`),
        fetchWithRetry(CONFIG.API.codes),
      ]);

      // Mapa ISO → prefijo telefónico
      const dialMap = {};
      (codesData.data || []).forEach(c => {
        if (c.code && c.dial_code) dialMap[c.code] = c.dial_code;
      });

      state.countries = (geoData.geonames || [])
        .map(c => ({
          name: c.countryName || "",
          code: c.countryCode || "",
          dial: dialMap[c.countryCode] || "",
        }))
        .filter(c => c.name && c.code)
        .sort((a, b) => a.name.localeCompare(b.name, "es"));
    } catch (err) {
      console.error("No se pudo cargar la lista de países:", err);
      $("#hint-pais").textContent = "Error al cargar países. Recarga la página para intentar de nuevo.";
    }

    ssInstances.pais.setOptions(
      state.countries.map(c => ({
        value: c.code,
        text: c.name,
        data: { dial: c.dial, code: c.code },
      }))
    );

    dialSel.innerHTML = "";
    dialSel.appendChild(el("option", { value: "" }, "+--"));
    state.countries
      .filter(c => c.dial)
      .forEach(c => {
        dialSel.appendChild(el("option", { value: c.dial, "data-code": c.code }, `${countryFlag(c.code)} ${c.name} (${c.dial})`));
      });

    ssInstances.pais.setValue("VE");
    onCountryChange();
  }

  /** Carga estados/provincias desde GeoNames (ADM1, ISO 3166-2). */
  let stateGen = 0, cityGen = 0;

  async function loadStates(countryCode) {
    const txt = $("#estadoTexto"), hint = $("#hint-estado");
    const gen = ++stateGen;

    resetCity();
    txt.hidden = true; txt.value = ""; txt.removeAttribute("required");
    ssInstances.estado.show();
    ssInstances.estado.setOptions([]);
    ssInstances.estado.setDisabled(true);
    ssInstances.estado.setPlaceholder("Cargando estados…");
    $("#estado").setAttribute("required", "");
    hint.textContent = "";

    if (state.statesCache[countryCode]) return fillStates(state.statesCache[countryCode]);

    try {
      const url = `${CONFIG.API.geonames}/searchJSON?country=${encodeURIComponent(countryCode)}&featureCode=ADM1&maxRows=500&orderby=name&lang=es&username=${CONFIG.API.geonamesUser}`;
      const data = await fetchWithRetry(url);
      if (gen !== stateGen) return;
      const states = (data.geonames || [])
        .map(s => ({ name: s.toponymName || s.name, adminCode: s.adminCode1 }))
        .filter(s => s.name && s.adminCode)
        .sort((a, b) => a.name.localeCompare(b.name, "es"));
      if (!states.length) throw new Error("sin estados");
      state.statesCache[countryCode] = states;
      fillStates(states);
    } catch (err) {
      if (gen !== stateGen) return;
      console.warn("API de estados no disponible, usando texto libre:", err);
      ssInstances.estado.hide();
      $("#estado").removeAttribute("required");
      txt.hidden = false; txt.setAttribute("required", "");
      hint.textContent = "No pudimos cargar los estados. Escribe tu estado o provincia.";
      enableCityFreeText("Escribe tu ciudad.");
    }
  }

  function fillStates(states) {
    ssInstances.estado.setOptions(states.map(s => ({ value: s.adminCode, text: s.name })));
    ssInstances.estado.setDisabled(false);
    ssInstances.estado.setPlaceholder("Selecciona tu estado…");
  }

  /** Carga municipios (ADM2) del estado seleccionado desde GeoNames. */
  async function loadCities(countryCode, adminCode) {
    const txt = $("#ciudadTexto"), hint = $("#hint-ciudad");
    const gen = ++cityGen;

    txt.hidden = true; txt.value = ""; txt.removeAttribute("required");
    ssInstances.ciudad.show();
    ssInstances.ciudad.setOptions([]);
    ssInstances.ciudad.setDisabled(true);
    ssInstances.ciudad.setPlaceholder("Cargando municipios…");
    $("#ciudad").setAttribute("required", "");
    hint.textContent = "";

    const key = countryCode + "|" + adminCode;
    if (state.citiesCache[key]) return fillCities(state.citiesCache[key]);

    try {
      const g = CONFIG.API.geonames, u = CONFIG.API.geonamesUser;
      const c = encodeURIComponent(countryCode), a = encodeURIComponent(adminCode);

      const data = await fetchWithRetry(
        `${g}/searchJSON?country=${c}&adminCode1=${a}&featureCode=ADM2&maxRows=500&orderby=name&lang=es&username=${u}`
      );

      if (gen !== cityGen) return;

      const seen = new Set();
      const cities = (data.geonames || [])
        .map(place => place.toponymName || place.name)
        .filter(n => n && !seen.has(n) && seen.add(n))
        .sort((a, b) => a.localeCompare(b, "es"));

      if (!cities.length) throw new Error("sin municipios");
      state.citiesCache[key] = cities;
      fillCities(cities);
    } catch (err) {
      if (gen !== cityGen) return;
      console.warn("API de municipios no disponible, usando texto libre:", err);
      enableCityFreeText("No pudimos cargar los municipios. Escribe tu municipio.");
    }
  }

  function fillCities(cities) {
    ssInstances.ciudad.setOptions(cities.map(c => ({ value: c, text: c })));
    ssInstances.ciudad.setDisabled(false);
    ssInstances.ciudad.setPlaceholder("Selecciona tu municipio…");
  }

  function resetCity() {
    const txt = $("#ciudadTexto");
    txt.hidden = true; txt.value = ""; txt.removeAttribute("required");
    ssInstances.ciudad.show();
    ssInstances.ciudad.setOptions([]);
    ssInstances.ciudad.setDisabled(true);
    ssInstances.ciudad.setPlaceholder("Selecciona primero un estado");
    $("#ciudad").setAttribute("required", "");
    $("#hint-ciudad").textContent = "";
  }

  function enableCityFreeText(message) {
    ssInstances.ciudad.hide();
    $("#ciudad").removeAttribute("required");
    const txt = $("#ciudadTexto");
    txt.hidden = false; txt.setAttribute("required", "");
    $("#hint-ciudad").textContent = message;
  }

  /* ====================== 5b. MAPA DE UBICACIÓN (Leaflet) ====================== */

  let map = null, mapMarker = null;

  function initMap() {
    if (map) { map.invalidateSize(); return; }
    const container = document.getElementById("map");
    if (!container || typeof L === "undefined") return;

    map = L.map(container, { scrollWheelZoom: true, zoomControl: true })
      .setView([10.6544, -71.6424], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    map.on("click", (e) => placeMarker(e.latlng.lat, e.latlng.lng));

    $("#mapLocateBtn").addEventListener("click", geolocateUser);
  }

  function placeMarker(lat, lng) {
    if (mapMarker) {
      mapMarker.setLatLng([lat, lng]);
    } else {
      mapMarker = L.marker([lat, lng], { draggable: true }).addTo(map);
      mapMarker.on("dragend", () => {
        const pos = mapMarker.getLatLng();
        updateMapCoords(pos.lat, pos.lng);
      });
    }
    map.setView([lat, lng], Math.max(map.getZoom(), 15));
    updateMapCoords(lat, lng);
  }

  function updateMapCoords(lat, lng) {
    $("#mapLat").value = lat.toFixed(6);
    $("#mapLng").value = lng.toFixed(6);
    $("#hint-map").textContent = `Ubicación marcada: ${lat.toFixed(5)}, ${lng.toFixed(5)}`;
  }

  function geolocateUser() {
    if (!navigator.geolocation) {
      $("#hint-map").textContent = "Tu navegador no soporta geolocalización.";
      return;
    }
    $("#hint-map").textContent = "Buscando tu ubicación…";
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        placeMarker(pos.coords.latitude, pos.coords.longitude);
      },
      () => {
        $("#hint-map").textContent = "No pudimos obtener tu ubicación. Toca el mapa para marcarla manualmente.";
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  /* ====================== 6. LÓGICA CONDICIONAL ====================== */

  /** Muestra/oculta un bloque condicional y limpia su valor al ocultarlo. */
  function toggleConditional(condId, show, fieldId, makeRequired) {
    const cond = $("#" + condId);
    cond.hidden = !show;
    const input = fieldId ? $("#" + fieldId) : null;
    if (!input) return;
    if (show && makeRequired) {
      input.setAttribute("required", "");
    } else {
      input.removeAttribute("required");
      input.value = "";
      cond.classList.remove("has-error");
      const err = $(".error", cond); if (err) err.textContent = "";
    }
  }

  /** País → carga estados y autoselecciona el código de WhatsApp. */
  function onCountryChange() {
    const opt = $("#pais").selectedOptions[0];
    if (!opt || !opt.value) return;
    const dial = opt.getAttribute("data-dial");
    if (dial) $("#whatsappCodigo").value = dial;
    loadStates(opt.value);
  }

  function onStateChange() {
    const estadoTxt = $("#estadoTexto");
    if (!estadoTxt.hidden) return;
    const countryCode = $("#pais").value;
    const adminCode = $("#estado").value;
    if (!countryCode || !adminCode) {
      resetCity();
      return;
    }
    loadCities(countryCode, adminCode);
  }

  function bindConditionals() {
    // Exalumno → promoción
    $$("input[name='exalumno']").forEach((r) =>
      r.addEventListener("change", () =>
        toggleConditional("cond-promocion", r.value === "Sí" && r.checked, "promocion", true)));

    // Profesión "Otro" → texto libre
    $("#profesion").addEventListener("change", (e) =>
      toggleConditional("cond-profesion-otro", e.target.value === "otro", "profesionOtro", true));

    // Ocupación "Otro" → texto libre
    $("#ocupacion").addEventListener("change", (e) =>
      toggleConditional("cond-ocupacion-otro", e.target.value === "otro", "ocupacionOtro", true));

    // Frentes "Otro" → texto libre · y actualizar contador
    $("#frentesBox").addEventListener("change", () => {
      const otro = $("input[name='frentes'][value='Otro']");
      toggleConditional("cond-frentes-otro", otro && otro.checked, "frentesOtro", true);
      updateCounts();
    });

    // Aportes "Otro" → texto libre · y actualizar contador
    $("#aportesBox").addEventListener("change", () => {
      const otro = $("input[name='aportes'][value='Otro']");
      toggleConditional("cond-aportes-otro", otro && otro.checked, "aportesOtro", true);
      updateCounts();
    });

    // Cascada de ubicación: país → estados, estado → ciudades
    $("#pais").addEventListener("change", onCountryChange);
    $("#estado").addEventListener("change", onStateChange);
  }

  /* ---- Contadores de selección para los grupos de checkboxes ---- */
  function updateCounts() {
    setCount("count-frentes", $$("input[name='frentes']:checked").length);
    setCount("count-aportes", $$("input[name='aportes']:checked").length);
  }
  function setCount(id, n) {
    const node = $("#" + id);
    if (!node) return;
    node.textContent = n ? `${n} seleccionado${n > 1 ? "s" : ""}` : "";
  }

  /* ====================== 7. VALIDACIÓN ====================== */

  // Qué validar en cada paso (define el alcance de la validación por pantalla)
  const STEP_RULES = [
    () => [
      check("nombre", v => v.trim().length >= 3, "Escribe tu nombre completo (mínimo 3 caracteres)."),
      checkRadio("exalumno", "Indica si eres exalumno."),
      condCheck("cond-promocion", "promocion", v => !!v, "Selecciona tu año de egreso."),
      check("profesion", v => !!v, "Selecciona tu profesión o especialidad."),
      condCheck("cond-profesion-otro", "profesionOtro", v => v.trim().length >= 2, "Especifica tu profesión."),
      check("ocupacion", v => !!v, "Selecciona tu ocupación actual."),
      condCheck("cond-ocupacion-otro", "ocupacionOtro", v => v.trim().length >= 2, "Especifica tu ocupación."),
    ],
    () => [
      check("pais", v => !!v, "Selecciona tu país de residencia."),
      checkPick("estado", "estadoTexto", "Indica tu estado o provincia."),
      checkPick("ciudad", "ciudadTexto", "Indica tu ciudad de residencia."),
    ],
    () => [
      checkWhatsapp(),
      check("email", isEmail, "Escribe un correo electrónico válido."),
    ],
    () => [
      checkGroup("frentes", "Elige al menos un frente."),
      condCheck("cond-frentes-otro", "frentesOtro", v => v.trim().length >= 2, "Especifica el otro frente."),
      checkGroup("aportes", "Elige al menos un tipo de aporte."),
      condCheck("cond-aportes-otro", "aportesOtro", v => v.trim().length >= 2, "Especifica el otro aporte."),
      checkRadio("disponibilidad", "Indica tu disponibilidad."),
      checkRadio("modalidad", "Indica la modalidad de trabajo."),
      checkRadio("comunicaciones", "Indica si deseas recibir comunicaciones."),
    ],
  ];

  // Validación de correo (robusta sin ser exageradamente estricta)
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v.trim());

  /** Marca/limpia el error de un campo y devuelve si es válido. */
  function setFieldError(input, message) {
    const field = input.closest(".field");
    const errBox = field ? $(".error", field) : null;
    const ok = !message;
    if (field) field.classList.toggle("has-error", !ok);
    if (errBox) errBox.textContent = message || "";
    if (!ok) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
    return ok;
  }

  // Helpers de validación: devuelven función (run en validateStep)
  function check(id, test, msg) {
    return () => { const i = $("#" + id); return setFieldError(i, test(i.value) ? "" : msg); };
  }
  function condCheck(condId, id, test, msg) {
    return () => {
      const cond = $("#" + condId);
      if (cond.hidden) return true;            // si no aplica, válido
      const i = $("#" + id);
      return setFieldError(i, test(i.value) ? "" : msg);
    };
  }
  function checkRadio(name, msg) {
    return () => {
      const ok = $$(`input[name='${name}']`).some(r => r.checked);
      const errBox = $("#err-" + name);
      if (errBox) errBox.textContent = ok ? "" : msg;
      return ok;
    };
  }
  function checkGroup(name, msg) {        // checkboxes (≥1)
    return () => {
      const ok = $$(`input[name='${name}']`).some(c => c.checked);
      const errBox = $("#err-" + name);
      if (errBox) errBox.textContent = ok ? "" : msg;
      return ok;
    };
  }
  /** Valida un campo que puede ser select o su input de texto de respaldo. */
  function checkPick(selId, txtId, msg) {
    return () => {
      const sel = $("#" + selId), txt = $("#" + txtId);
      const active = txt.hidden ? sel : txt;     // según el modo activo
      return setFieldError(active, active.value.trim() ? "" : msg);
    };
  }
  function checkWhatsapp() {
    return () => {
      const code = $("#whatsappCodigo"), num = $("#whatsappNumero");
      const digits = num.value.replace(/\D/g, "");
      let msg = "";
      if (!code.value) msg = "Selecciona el código de país.";
      else if (digits.length < 7) msg = "Escribe un número de WhatsApp válido.";
      return setFieldError(num, msg);
    };
  }

  /** Ejecuta todas las reglas del paso. Enfoca el primer error. */
  function validateStep(step) {
    const results = STEP_RULES[step]().map(fn => fn());
    const ok = results.every(Boolean);
    if (!ok) {
      const firstErr = $(".step.is-active .has-error .input, .step.is-active .error:not(:empty)");
      if (firstErr) {
        const focusable = firstErr.matches(".input") ? firstErr : firstErr.closest(".field")?.querySelector("input,select,textarea");
        focusable?.focus();
      }
      announce("Hay campos por corregir en este paso.");
    }
    return ok;
  }

  /* ====================== 8. NAVEGACIÓN ENTRE PASOS ====================== */

  function showStep(index) {
    state.current = index;
    $$(".step").forEach((s) => {
      const active = Number(s.dataset.step) === index;
      s.hidden = !active;
      s.classList.toggle("is-active", active);
    });
    // Stepper
    $$(".step-dot").forEach((d, i) => {
      d.classList.toggle("is-active", i === index);
      d.classList.toggle("is-done", i < index);
    });
    // Barra de progreso (móvil)
    const pct = Math.round(((index) / (CONFIG.steps.length - 1)) * 100);
    $("#progressBar").style.width = pct + "%";
    $(".progress").setAttribute("aria-valuenow", String(pct));

    if (index === 1) setTimeout(initMap, 100);

    window.scrollTo({ top: 0, behavior: "smooth" });
    announce(`Paso ${index + 1} de ${CONFIG.steps.length}: ${CONFIG.steps[index]}`);
  }

  function bindNavigation() {
    $$("[data-next]").forEach((b) =>
      b.addEventListener("click", () => {
        if (validateStep(state.current)) showStep(state.current + 1);
      }));
    $$("[data-prev]").forEach((b) =>
      b.addEventListener("click", () => showStep(state.current - 1)));
  }

  /* ====================== 9. RECOLECCIÓN Y ENVÍO ====================== */

  /** Construye el objeto que se enviará al backend. */
  function collectData() {
    const get = (id) => ($("#" + id)?.value || "").trim();
    const getText = (id) => ($("#" + id)?.selectedOptions?.[0]?.textContent?.trim() || get(id));
    const radio = (name) => ($(`input[name='${name}']:checked`)?.value || "");
    const many = (name) => $$(`input[name='${name}']:checked`).map(i => i.value);

    const exalumno = radio("exalumno");
    const frentes = many("frentes");
    const aportes = many("aportes");
    const profesionVal = get("profesion");
    const ocupacionVal = get("ocupacion");
    const estado = $("#estadoTexto").hidden
      ? ($("#estado").selectedOptions[0]?.textContent?.trim() || get("estado"))
      : get("estadoTexto");
    const ciudad = $("#ciudadTexto").hidden ? get("ciudad") : get("ciudadTexto");

    return {
      nombre: get("nombre"),
      exalumno,
      promocion: exalumno === "Sí" ? get("promocion") : "",
      profesion: profesionVal === "otro" ? `Otro: ${get("profesionOtro")}` : getText("profesion"),
      ocupacion: ocupacionVal === "otro" ? `Otro: ${get("ocupacionOtro")}` : getText("ocupacion"),
      pais: $("#pais").selectedOptions[0]?.textContent?.trim() || get("pais"),
      estado,
      ciudad,
      direccion: get("direccion"),
      ubicacion_lat: get("mapLat"),
      ubicacion_lng: get("mapLng"),
      whatsapp: `${get("whatsappCodigo")} ${get("whatsappNumero")}`.trim(),
      email: get("email"),
      frentes: frentes.map(f => f === "Otro" ? `Otro: ${get("frentesOtro")}` : f).join(", "),
      aportes: aportes.map(a => a === "Otro" ? `Otro: ${get("aportesOtro")}` : a).join(", "),
      disponibilidad: radio("disponibilidad"),
      modalidad: radio("modalidad"),
      observaciones: get("observaciones"),
      comunicaciones: radio("comunicaciones"),
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();
    hideSendError();
    if (!validateStep(state.current)) return;

    if (!CONFIG.SUPABASE_URL || CONFIG.SUPABASE_URL.includes("TU_PROYECTO")) {
      showSendError("Falta configurar Supabase en app.js (SUPABASE_URL y SUPABASE_ANON_KEY). Ver GUIA.md.");
      return;
    }

    const btn = $("#submitBtn");
    btn.classList.add("is-loading");
    btn.disabled = true;

    try {
      const data = collectData();
      const url = `${CONFIG.SUPABASE_URL}/rest/v1/${CONFIG.SUPABASE_TABLE}`;

      const res = await fetch(url, {
        method: "POST",
        headers: {
          "apikey": CONFIG.SUPABASE_ANON_KEY,
          "Authorization": `Bearer ${CONFIG.SUPABASE_ANON_KEY}`,
          "Content-Type": "application/json",
          "Prefer": "return=minimal",
        },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || `HTTP ${res.status}`);
      }
      showSuccess();
    } catch (err) {
      console.error("Error de envío:", err);
      showSendError("Revisa tu conexión e inténtalo de nuevo. Si el problema persiste, escríbenos.");
    } finally {
      btn.classList.remove("is-loading");
      btn.disabled = false;
    }
  }

  /** Muestra la pantalla de éxito. */
  function showSuccess() {
    $("#form").hidden = true;
    $("#success").hidden = false;
    const prog = $(".progress"); if (prog) prog.hidden = true;
    announce("Registro enviado correctamente.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /** Muestra el banner de error de envío. */
  function showSendError(msg) {
    $("#sendErrorMsg").textContent = msg;
    $("#sendError").hidden = false;
    announce("No se pudo enviar el registro.");
  }
  function hideSendError() { $("#sendError").hidden = true; }

  function resetForm() {
    $("#form").reset();
    $("#success").hidden = true;
    $("#form").hidden = false;
    $(".progress").hidden = false;
    // Limpiar condicionales y errores
    $$(".conditional").forEach((c) => { c.hidden = true; });
    $$(".has-error").forEach((f) => f.classList.remove("has-error"));
    $$(".error").forEach((e) => e.textContent = "");
    updateCounts();
    if (mapMarker && map) { map.removeLayer(mapMarker); mapMarker = null; }
    $("#mapLat").value = ""; $("#mapLng").value = "";
    $("#hint-map").textContent = "Toca el mapa para marcar tu ubicación o usa el botón para detectarla automáticamente.";
    Object.values(ssInstances).forEach(s => s.reset());
    ssInstances.estado.setDisabled(true);
    ssInstances.ciudad.setDisabled(true);
    ssInstances.pais.setValue("VE");
    onCountryChange();
    showStep(0);
  }

  /* ====================== 10. VALIDACIÓN EN TIEMPO REAL (al salir del campo) ====================== */
  function bindLiveValidation() {
    $("#form").addEventListener("input", (e) => {
      const field = e.target.closest(".field.has-error");
      if (field) {
        field.classList.remove("has-error");
        const err = $(".error", field); if (err) err.textContent = "";
      }
    });

    const obs = $("#observaciones"), counter = $("#charCount");
    if (obs && counter) {
      const max = obs.maxLength;
      obs.addEventListener("input", () => {
        counter.textContent = `${obs.value.length} / ${max}`;
      });
    }
  }

  /* ====================== 11. INICIALIZACIÓN ====================== */
  function init() {
    renderStepper();
    renderPromocion();
    renderChoices("frentesBox", "frentes", CONFIG.frentes, "checkbox");
    renderChoices("aportesBox", "aportes", CONFIG.aportes, "checkbox");
    renderChoices("disponibilidadBox", "disponibilidad", CONFIG.disponibilidad, "radio");
    renderChoices("modalidadBox", "modalidad", CONFIG.modalidad, "radio");

    ssInstances.pais = new SearchableSelect($("#pais"), {
      placeholder: "Selecciona tu país…",
      searchPlaceholder: "Buscar país…",
      noResults: "País no encontrado",
    });
    ssInstances.estado = new SearchableSelect($("#estado"), {
      placeholder: "Selecciona primero un país",
      searchPlaceholder: "Buscar estado o provincia…",
      noResults: "Estado no encontrado",
    });
    ssInstances.ciudad = new SearchableSelect($("#ciudad"), {
      placeholder: "Selecciona primero un estado",
      searchPlaceholder: "Buscar municipio…",
      noResults: "Municipio no encontrado",
    });

    bindConditionals();
    bindNavigation();
    bindLiveValidation();

    $("#form").addEventListener("submit", handleSubmit);
    $("#resetBtn").addEventListener("click", resetForm);

    loadCountries();
    showStep(0);
  }

  document.addEventListener("DOMContentLoaded", init);
})();