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

    fallbackCountries: [
      { name: "Afghanistan", es: "Afganistán", code: "AF", dial: "+93" },
      { name: "Albania", es: "Albania", code: "AL", dial: "+355" },
      { name: "Algeria", es: "Argelia", code: "DZ", dial: "+213" },
      { name: "Andorra", es: "Andorra", code: "AD", dial: "+376" },
      { name: "Angola", es: "Angola", code: "AO", dial: "+244" },
      { name: "Antigua and Barbuda", es: "Antigua y Barbuda", code: "AG", dial: "+1-268" },
      { name: "Argentina", es: "Argentina", code: "AR", dial: "+54" },
      { name: "Armenia", es: "Armenia", code: "AM", dial: "+374" },
      { name: "Australia", es: "Australia", code: "AU", dial: "+61" },
      { name: "Austria", es: "Austria", code: "AT", dial: "+43" },
      { name: "Azerbaijan", es: "Azerbaiyán", code: "AZ", dial: "+994" },
      { name: "Bahamas", es: "Bahamas", code: "BS", dial: "+1-242" },
      { name: "Bahrain", es: "Baréin", code: "BH", dial: "+973" },
      { name: "Bangladesh", es: "Bangladés", code: "BD", dial: "+880" },
      { name: "Barbados", es: "Barbados", code: "BB", dial: "+1-246" },
      { name: "Belarus", es: "Bielorrusia", code: "BY", dial: "+375" },
      { name: "Belgium", es: "Bélgica", code: "BE", dial: "+32" },
      { name: "Belize", es: "Belice", code: "BZ", dial: "+501" },
      { name: "Benin", es: "Benín", code: "BJ", dial: "+229" },
      { name: "Bhutan", es: "Bután", code: "BT", dial: "+975" },
      { name: "Bolivia", es: "Bolivia", code: "BO", dial: "+591" },
      { name: "Bosnia and Herzegovina", es: "Bosnia y Herzegovina", code: "BA", dial: "+387" },
      { name: "Botswana", es: "Botsuana", code: "BW", dial: "+267" },
      { name: "Brazil", es: "Brasil", code: "BR", dial: "+55" },
      { name: "Brunei", es: "Brunéi", code: "BN", dial: "+673" },
      { name: "Bulgaria", es: "Bulgaria", code: "BG", dial: "+359" },
      { name: "Burkina Faso", es: "Burkina Faso", code: "BF", dial: "+226" },
      { name: "Burundi", es: "Burundi", code: "BI", dial: "+257" },
      { name: "Cabo Verde", es: "Cabo Verde", code: "CV", dial: "+238" },
      { name: "Cambodia", es: "Camboya", code: "KH", dial: "+855" },
      { name: "Cameroon", es: "Camerún", code: "CM", dial: "+237" },
      { name: "Canada", es: "Canadá", code: "CA", dial: "+1" },
      { name: "Central African Republic", es: "República Centroafricana", code: "CF", dial: "+236" },
      { name: "Chad", es: "Chad", code: "TD", dial: "+235" },
      { name: "Chile", es: "Chile", code: "CL", dial: "+56" },
      { name: "China", es: "China", code: "CN", dial: "+86" },
      { name: "Colombia", es: "Colombia", code: "CO", dial: "+57" },
      { name: "Comoros", es: "Comoras", code: "KM", dial: "+269" },
      { name: "Congo", es: "Congo", code: "CG", dial: "+242" },
      { name: "Congo (DRC)", es: "R.D. del Congo", code: "CD", dial: "+243" },
      { name: "Costa Rica", es: "Costa Rica", code: "CR", dial: "+506" },
      { name: "Côte d'Ivoire", es: "Costa de Marfil", code: "CI", dial: "+225" },
      { name: "Croatia", es: "Croacia", code: "HR", dial: "+385" },
      { name: "Cuba", es: "Cuba", code: "CU", dial: "+53" },
      { name: "Cyprus", es: "Chipre", code: "CY", dial: "+357" },
      { name: "Czech Republic", es: "República Checa", code: "CZ", dial: "+420" },
      { name: "Denmark", es: "Dinamarca", code: "DK", dial: "+45" },
      { name: "Djibouti", es: "Yibuti", code: "DJ", dial: "+253" },
      { name: "Dominica", es: "Dominica", code: "DM", dial: "+1-767" },
      { name: "Dominican Republic", es: "República Dominicana", code: "DO", dial: "+1-809" },
      { name: "Ecuador", es: "Ecuador", code: "EC", dial: "+593" },
      { name: "Egypt", es: "Egipto", code: "EG", dial: "+20" },
      { name: "El Salvador", es: "El Salvador", code: "SV", dial: "+503" },
      { name: "Equatorial Guinea", es: "Guinea Ecuatorial", code: "GQ", dial: "+240" },
      { name: "Eritrea", es: "Eritrea", code: "ER", dial: "+291" },
      { name: "Estonia", es: "Estonia", code: "EE", dial: "+372" },
      { name: "Eswatini", es: "Esuatini", code: "SZ", dial: "+268" },
      { name: "Ethiopia", es: "Etiopía", code: "ET", dial: "+251" },
      { name: "Fiji", es: "Fiyi", code: "FJ", dial: "+679" },
      { name: "Finland", es: "Finlandia", code: "FI", dial: "+358" },
      { name: "France", es: "Francia", code: "FR", dial: "+33" },
      { name: "Gabon", es: "Gabón", code: "GA", dial: "+241" },
      { name: "Gambia", es: "Gambia", code: "GM", dial: "+220" },
      { name: "Georgia", es: "Georgia", code: "GE", dial: "+995" },
      { name: "Germany", es: "Alemania", code: "DE", dial: "+49" },
      { name: "Ghana", es: "Ghana", code: "GH", dial: "+233" },
      { name: "Greece", es: "Grecia", code: "GR", dial: "+30" },
      { name: "Grenada", es: "Granada", code: "GD", dial: "+1-473" },
      { name: "Guatemala", es: "Guatemala", code: "GT", dial: "+502" },
      { name: "Guinea", es: "Guinea", code: "GN", dial: "+224" },
      { name: "Guinea-Bissau", es: "Guinea-Bisáu", code: "GW", dial: "+245" },
      { name: "Guyana", es: "Guyana", code: "GY", dial: "+592" },
      { name: "Haiti", es: "Haití", code: "HT", dial: "+509" },
      { name: "Honduras", es: "Honduras", code: "HN", dial: "+504" },
      { name: "Hungary", es: "Hungría", code: "HU", dial: "+36" },
      { name: "Iceland", es: "Islandia", code: "IS", dial: "+354" },
      { name: "India", es: "India", code: "IN", dial: "+91" },
      { name: "Indonesia", es: "Indonesia", code: "ID", dial: "+62" },
      { name: "Iran", es: "Irán", code: "IR", dial: "+98" },
      { name: "Iraq", es: "Irak", code: "IQ", dial: "+964" },
      { name: "Ireland", es: "Irlanda", code: "IE", dial: "+353" },
      { name: "Israel", es: "Israel", code: "IL", dial: "+972" },
      { name: "Italy", es: "Italia", code: "IT", dial: "+39" },
      { name: "Jamaica", es: "Jamaica", code: "JM", dial: "+1-876" },
      { name: "Japan", es: "Japón", code: "JP", dial: "+81" },
      { name: "Jordan", es: "Jordania", code: "JO", dial: "+962" },
      { name: "Kazakhstan", es: "Kazajistán", code: "KZ", dial: "+7" },
      { name: "Kenya", es: "Kenia", code: "KE", dial: "+254" },
      { name: "Kiribati", es: "Kiribati", code: "KI", dial: "+686" },
      { name: "Kuwait", es: "Kuwait", code: "KW", dial: "+965" },
      { name: "Kyrgyzstan", es: "Kirguistán", code: "KG", dial: "+996" },
      { name: "Laos", es: "Laos", code: "LA", dial: "+856" },
      { name: "Latvia", es: "Letonia", code: "LV", dial: "+371" },
      { name: "Lebanon", es: "Líbano", code: "LB", dial: "+961" },
      { name: "Lesotho", es: "Lesoto", code: "LS", dial: "+266" },
      { name: "Liberia", es: "Liberia", code: "LR", dial: "+231" },
      { name: "Libya", es: "Libia", code: "LY", dial: "+218" },
      { name: "Liechtenstein", es: "Liechtenstein", code: "LI", dial: "+423" },
      { name: "Lithuania", es: "Lituania", code: "LT", dial: "+370" },
      { name: "Luxembourg", es: "Luxemburgo", code: "LU", dial: "+352" },
      { name: "Madagascar", es: "Madagascar", code: "MG", dial: "+261" },
      { name: "Malawi", es: "Malaui", code: "MW", dial: "+265" },
      { name: "Malaysia", es: "Malasia", code: "MY", dial: "+60" },
      { name: "Maldives", es: "Maldivas", code: "MV", dial: "+960" },
      { name: "Mali", es: "Malí", code: "ML", dial: "+223" },
      { name: "Malta", es: "Malta", code: "MT", dial: "+356" },
      { name: "Marshall Islands", es: "Islas Marshall", code: "MH", dial: "+692" },
      { name: "Mauritania", es: "Mauritania", code: "MR", dial: "+222" },
      { name: "Mauritius", es: "Mauricio", code: "MU", dial: "+230" },
      { name: "Mexico", es: "México", code: "MX", dial: "+52" },
      { name: "Micronesia", es: "Micronesia", code: "FM", dial: "+691" },
      { name: "Moldova", es: "Moldavia", code: "MD", dial: "+373" },
      { name: "Monaco", es: "Mónaco", code: "MC", dial: "+377" },
      { name: "Mongolia", es: "Mongolia", code: "MN", dial: "+976" },
      { name: "Montenegro", es: "Montenegro", code: "ME", dial: "+382" },
      { name: "Morocco", es: "Marruecos", code: "MA", dial: "+212" },
      { name: "Mozambique", es: "Mozambique", code: "MZ", dial: "+258" },
      { name: "Myanmar", es: "Myanmar", code: "MM", dial: "+95" },
      { name: "Namibia", es: "Namibia", code: "NA", dial: "+264" },
      { name: "Nauru", es: "Nauru", code: "NR", dial: "+674" },
      { name: "Nepal", es: "Nepal", code: "NP", dial: "+977" },
      { name: "Netherlands", es: "Países Bajos", code: "NL", dial: "+31" },
      { name: "New Zealand", es: "Nueva Zelanda", code: "NZ", dial: "+64" },
      { name: "Nicaragua", es: "Nicaragua", code: "NI", dial: "+505" },
      { name: "Niger", es: "Níger", code: "NE", dial: "+227" },
      { name: "Nigeria", es: "Nigeria", code: "NG", dial: "+234" },
      { name: "North Korea", es: "Corea del Norte", code: "KP", dial: "+850" },
      { name: "North Macedonia", es: "Macedonia del Norte", code: "MK", dial: "+389" },
      { name: "Norway", es: "Noruega", code: "NO", dial: "+47" },
      { name: "Oman", es: "Omán", code: "OM", dial: "+968" },
      { name: "Pakistan", es: "Pakistán", code: "PK", dial: "+92" },
      { name: "Palau", es: "Palaos", code: "PW", dial: "+680" },
      { name: "Palestine", es: "Palestina", code: "PS", dial: "+970" },
      { name: "Panama", es: "Panamá", code: "PA", dial: "+507" },
      { name: "Papua New Guinea", es: "Papúa Nueva Guinea", code: "PG", dial: "+675" },
      { name: "Paraguay", es: "Paraguay", code: "PY", dial: "+595" },
      { name: "Peru", es: "Perú", code: "PE", dial: "+51" },
      { name: "Philippines", es: "Filipinas", code: "PH", dial: "+63" },
      { name: "Poland", es: "Polonia", code: "PL", dial: "+48" },
      { name: "Portugal", es: "Portugal", code: "PT", dial: "+351" },
      { name: "Puerto Rico", es: "Puerto Rico", code: "PR", dial: "+1-787" },
      { name: "Qatar", es: "Catar", code: "QA", dial: "+974" },
      { name: "Romania", es: "Rumanía", code: "RO", dial: "+40" },
      { name: "Russia", es: "Rusia", code: "RU", dial: "+7" },
      { name: "Rwanda", es: "Ruanda", code: "RW", dial: "+250" },
      { name: "Saint Kitts and Nevis", es: "San Cristóbal y Nieves", code: "KN", dial: "+1-869" },
      { name: "Saint Lucia", es: "Santa Lucía", code: "LC", dial: "+1-758" },
      { name: "Saint Vincent and the Grenadines", es: "San Vicente y las Granadinas", code: "VC", dial: "+1-784" },
      { name: "Samoa", es: "Samoa", code: "WS", dial: "+685" },
      { name: "San Marino", es: "San Marino", code: "SM", dial: "+378" },
      { name: "São Tomé and Príncipe", es: "Santo Tomé y Príncipe", code: "ST", dial: "+239" },
      { name: "Saudi Arabia", es: "Arabia Saudita", code: "SA", dial: "+966" },
      { name: "Senegal", es: "Senegal", code: "SN", dial: "+221" },
      { name: "Serbia", es: "Serbia", code: "RS", dial: "+381" },
      { name: "Seychelles", es: "Seychelles", code: "SC", dial: "+248" },
      { name: "Sierra Leone", es: "Sierra Leona", code: "SL", dial: "+232" },
      { name: "Singapore", es: "Singapur", code: "SG", dial: "+65" },
      { name: "Slovakia", es: "Eslovaquia", code: "SK", dial: "+421" },
      { name: "Slovenia", es: "Eslovenia", code: "SI", dial: "+386" },
      { name: "Solomon Islands", es: "Islas Salomón", code: "SB", dial: "+677" },
      { name: "Somalia", es: "Somalia", code: "SO", dial: "+252" },
      { name: "South Africa", es: "Sudáfrica", code: "ZA", dial: "+27" },
      { name: "South Korea", es: "Corea del Sur", code: "KR", dial: "+82" },
      { name: "South Sudan", es: "Sudán del Sur", code: "SS", dial: "+211" },
      { name: "Spain", es: "España", code: "ES", dial: "+34" },
      { name: "Sri Lanka", es: "Sri Lanka", code: "LK", dial: "+94" },
      { name: "Sudan", es: "Sudán", code: "SD", dial: "+249" },
      { name: "Suriname", es: "Surinam", code: "SR", dial: "+597" },
      { name: "Sweden", es: "Suecia", code: "SE", dial: "+46" },
      { name: "Switzerland", es: "Suiza", code: "CH", dial: "+41" },
      { name: "Syria", es: "Siria", code: "SY", dial: "+963" },
      { name: "Taiwan", es: "Taiwán", code: "TW", dial: "+886" },
      { name: "Tajikistan", es: "Tayikistán", code: "TJ", dial: "+992" },
      { name: "Tanzania", es: "Tanzania", code: "TZ", dial: "+255" },
      { name: "Thailand", es: "Tailandia", code: "TH", dial: "+66" },
      { name: "Timor-Leste", es: "Timor Oriental", code: "TL", dial: "+670" },
      { name: "Togo", es: "Togo", code: "TG", dial: "+228" },
      { name: "Tonga", es: "Tonga", code: "TO", dial: "+676" },
      { name: "Trinidad and Tobago", es: "Trinidad y Tobago", code: "TT", dial: "+1-868" },
      { name: "Tunisia", es: "Túnez", code: "TN", dial: "+216" },
      { name: "Turkey", es: "Turquía", code: "TR", dial: "+90" },
      { name: "Turkmenistan", es: "Turkmenistán", code: "TM", dial: "+993" },
      { name: "Tuvalu", es: "Tuvalu", code: "TV", dial: "+688" },
      { name: "Uganda", es: "Uganda", code: "UG", dial: "+256" },
      { name: "Ukraine", es: "Ucrania", code: "UA", dial: "+380" },
      { name: "United Arab Emirates", es: "Emiratos Árabes Unidos", code: "AE", dial: "+971" },
      { name: "United Kingdom", es: "Reino Unido", code: "GB", dial: "+44" },
      { name: "United States", es: "Estados Unidos", code: "US", dial: "+1" },
      { name: "Uruguay", es: "Uruguay", code: "UY", dial: "+598" },
      { name: "Uzbekistan", es: "Uzbekistán", code: "UZ", dial: "+998" },
      { name: "Vanuatu", es: "Vanuatu", code: "VU", dial: "+678" },
      { name: "Vatican City", es: "Ciudad del Vaticano", code: "VA", dial: "+379" },
      { name: "Venezuela", es: "Venezuela", code: "VE", dial: "+58" },
      { name: "Vietnam", es: "Vietnam", code: "VN", dial: "+84" },
      { name: "Yemen", es: "Yemen", code: "YE", dial: "+967" },
      { name: "Zambia", es: "Zambia", code: "ZM", dial: "+260" },
      { name: "Zimbabwe", es: "Zimbabue", code: "ZW", dial: "+263" },
    ],

    steps: ["Datos personales", "Ubicación", "Contacto", "Colaboración"],

    // Endpoints de la cascada de ubicación
    API: {
      countries: "https://restcountries.com/v3.1/all?fields=name,idd,cca2,translations",
      states:    "https://countriesnow.space/api/v0.1/countries/states",
      cities:    "https://countriesnow.space/api/v0.1/countries/state/cities",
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

  /* ====================== 3. ESTADO ====================== */
  const state = {
    current: 0,
    countries: [],          // [{ name, es, code, dial }]
    statesCache: {},        // { "Venezuela": [estados] }
    citiesCache: {},        // { "Venezuela|Zulia": [ciudades] }
  };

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
   * Carga países desde RestCountries (nombre ES, código y prefijo telefónico).
   * Si falla, usa la lista de respaldo. Nunca bloquea el formulario.
   */
  async function loadCountries() {
    const paisSel = $("#pais");
    const dialSel = $("#whatsappCodigo");
    try {
      const res = await fetch(CONFIG.API.countries);
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();

      state.countries = data
        .map((c) => {
          const dial = c.idd?.root
            ? c.idd.root + (c.idd.suffixes?.length === 1 ? c.idd.suffixes[0] : "")
            : "";
          return {
            name: c.name?.common || "",
            es: c.translations?.spa?.common || c.name?.common || "",
            code: c.cca2 || "",
            dial,
          };
        })
        .filter((c) => c.name && c.dial)
        .sort((a, b) => a.es.localeCompare(b.es, "es"));
    } catch (err) {
      console.warn("API de países no disponible, usando respaldo:", err);
      state.countries = CONFIG.fallbackCountries;
      $("#hint-pais").textContent = "No pudimos cargar la lista completa; mostramos los países más frecuentes.";
    }

    // País
    paisSel.innerHTML = "";
    paisSel.appendChild(el("option", { value: "" }, "Selecciona tu país…"));
    // Código WhatsApp
    dialSel.innerHTML = "";
    dialSel.appendChild(el("option", { value: "" }, "+--"));

    state.countries.forEach((c) => {
      const flag = c.code ? countryFlag(c.code) : "";
      paisSel.appendChild(el("option", { value: c.name, "data-dial": c.dial, "data-es": c.es, "data-code": c.code }, c.es));
      dialSel.appendChild(el("option", { value: c.dial, "data-code": c.code }, `${c.es} (${c.dial})`));
    });

    // Preseleccionar Venezuela (institución con sede en Maracaibo)
    const ve = state.countries.find((c) => c.code === "VE");
    if (ve) { paisSel.value = ve.name; onCountryChange(); }
  }

  /**
   * Carga los ESTADOS / provincias del país (CountriesNow).
   * Si falla, deja estado y ciudad como texto libre. Nunca bloquea.
   */
  async function loadStates(countryName) {
    const sel = $("#estado"), txt = $("#estadoTexto"), hint = $("#hint-estado");

    resetCity("Selecciona primero un estado");   // ciudad vuelve a "espera"
    txt.hidden = true; txt.value = ""; txt.removeAttribute("required");
    sel.hidden = false; sel.setAttribute("required", "");
    sel.disabled = true;
    sel.innerHTML = `<option value="">Cargando estados…</option>`;
    hint.textContent = "";

    if (state.statesCache[countryName]) return fillStates(state.statesCache[countryName]);

    try {
      const res = await fetch(CONFIG.API.states, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country: countryName }),
      });
      const data = await res.json();
      const states = (data?.data?.states || [])
        .map((s) => s.name)
        .sort((a, b) => a.localeCompare(b, "es"));
      if (!states.length) throw new Error("sin estados");
      state.statesCache[countryName] = states;
      fillStates(states);
    } catch (err) {
      console.warn("API de estados no disponible, usando texto libre:", err);
      sel.hidden = true; sel.removeAttribute("required");
      txt.hidden = false; txt.setAttribute("required", "");
      hint.textContent = "No pudimos cargar los estados. Escribe tu estado o provincia.";
      enableCityFreeText("Escribe tu ciudad.");
    }
  }

  function fillStates(states) {
    const sel = $("#estado");
    sel.innerHTML = `<option value="">Selecciona tu estado…</option>`;
    states.forEach((s) => sel.appendChild(el("option", { value: s }, s)));
    sel.disabled = false;
  }

  /**
   * Carga las CIUDADES del estado seleccionado (CountriesNow).
   * Si falla, habilita texto libre para la ciudad.
   */
  async function loadCities(countryName, stateName) {
    const sel = $("#ciudad"), txt = $("#ciudadTexto"), hint = $("#hint-ciudad");

    txt.hidden = true; txt.value = ""; txt.removeAttribute("required");
    sel.hidden = false; sel.setAttribute("required", "");
    sel.disabled = true;
    sel.innerHTML = `<option value="">Cargando ciudades…</option>`;
    hint.textContent = "";

    const key = countryName + "|" + stateName;
    if (state.citiesCache[key]) return fillCities(state.citiesCache[key]);

    try {
      const res = await fetch(CONFIG.API.cities, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ country: countryName, state: stateName }),
      });
      const data = await res.json();
      const cities = (data?.data || []).sort((a, b) => a.localeCompare(b, "es"));
      if (!cities.length) throw new Error("sin ciudades");
      state.citiesCache[key] = cities;
      fillCities(cities);
    } catch (err) {
      console.warn("API de ciudades no disponible, usando texto libre:", err);
      enableCityFreeText("No pudimos cargar las ciudades. Escribe tu ciudad.");
    }
  }

  function fillCities(cities) {
    const sel = $("#ciudad");
    sel.innerHTML = `<option value="">Selecciona tu ciudad…</option>`;
    cities.forEach((c) => sel.appendChild(el("option", { value: c }, c)));
    sel.disabled = false;
  }

  /** Deja la ciudad en modo "espera": select deshabilitado con un mensaje. */
  function resetCity(message) {
    const sel = $("#ciudad"), txt = $("#ciudadTexto");
    txt.hidden = true; txt.value = ""; txt.removeAttribute("required");
    sel.hidden = false; sel.setAttribute("required", "");
    sel.disabled = true;
    sel.innerHTML = `<option value="">${message}</option>`;
    $("#hint-ciudad").textContent = "";
  }

  /** Respaldo: input de texto libre para la ciudad. */
  function enableCityFreeText(message) {
    const sel = $("#ciudad"), txt = $("#ciudadTexto");
    sel.hidden = true; sel.disabled = true; sel.removeAttribute("required");
    txt.hidden = false; txt.setAttribute("required", "");
    $("#hint-ciudad").textContent = message;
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

  /** Estado → carga ciudades de ese estado. */
  function onStateChange() {
    const estadoSel = $("#estado");
    if (estadoSel.hidden) return;               // modo texto libre: ciudad ya es texto
    const countryName = $("#pais").value;
    const stateName = estadoSel.value;
    if (!countryName || !stateName) {
      resetCity("Selecciona primero un estado");
      return;
    }
    loadCities(countryName, stateName);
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
    const estado = $("#estadoTexto").hidden ? get("estado") : get("estadoTexto");
    const ciudad = $("#ciudadTexto").hidden ? get("ciudad") : get("ciudadTexto");

    return {
      nombre: get("nombre"),
      exalumno,
      promocion: exalumno === "Sí" ? get("promocion") : "",
      profesion: profesionVal === "otro" ? `Otro: ${get("profesionOtro")}` : getText("profesion"),
      ocupacion: ocupacionVal === "otro" ? `Otro: ${get("ocupacionOtro")}` : getText("ocupacion"),
      pais: $("#pais").selectedOptions[0]?.dataset.es || get("pais"),
      estado,
      ciudad,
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
    const ve = state.countries.find((c) => c.code === "VE");
    if (ve) { $("#pais").value = ve.name; onCountryChange(); }   // re-dispara estados→ciudad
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

    bindConditionals();
    bindNavigation();
    bindLiveValidation();

    $("#form").addEventListener("submit", handleSubmit);
    $("#resetBtn").addEventListener("click", resetForm);

    loadCountries();   // asíncrono; no bloquea el render
    showStep(0);
  }

  document.addEventListener("DOMContentLoaded", init);
})();