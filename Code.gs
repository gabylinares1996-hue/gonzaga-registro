/**
 * ============================================================
 * GONZAGA · Backend (Google Apps Script)
 * Recibe registros del formulario y los guarda en Google Sheets.
 * Implementa: doPost, validación, manejo de errores, respuestas JSON,
 * timestamp automático y protección contra datos vacíos.
 * ============================================================
 */

/* ---------- Configuración ---------- */
const CONFIG = {
  SHEET_NAME: 'Registros',
  // Campos obligatorios que el backend exige (defensa de doble capa)
  REQUIRED: ['nombre', 'exalumno', 'profesion', 'ocupacion', 'pais',
             'estado', 'ciudad', 'whatsapp', 'email', 'frentes', 'aportes',
             'disponibilidad', 'modalidad', 'comunicaciones'],
  // Orden lógico de columnas en la hoja
  COLUMNS: [
    'Fecha y hora', 'Nombre completo', '¿Exalumno?', 'Promoción / Año',
    'Profesión', 'Ocupación', 'País', 'Estado o provincia', 'Ciudad', 'WhatsApp', 'Correo',
    'Frentes de colaboración', 'Tipo de aporte', 'Disponibilidad',
    'Modalidad', 'Observaciones', '¿Recibir comunicaciones?',
  ],
};

/* ---------- Punto de entrada: POST ---------- */
function doPost(e) {
  try {
    // Protección contra cuerpos vacíos
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: 'No se recibieron datos.' });
    }

    // Parseo seguro del JSON entrante
    let data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse({ ok: false, error: 'Formato de datos inválido.' });
    }

    // Validación de campos obligatorios
    const missing = CONFIG.REQUIRED.filter(function (key) {
      return !data[key] || String(data[key]).trim() === '';
    });
    if (missing.length) {
      return jsonResponse({ ok: false, error: 'Faltan campos: ' + missing.join(', ') });
    }

    // Validación básica de correo en el servidor
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(data.email).trim())) {
      return jsonResponse({ ok: false, error: 'Correo electrónico no válido.' });
    }

    // Guardado con bloqueo para evitar colisiones de escritura concurrente
    const lock = LockService.getScriptLock();
    lock.waitLock(15000);
    try {
      const sheet = getSheet_();
      sheet.appendRow([
        new Date(),
        clean_(data.nombre),
        clean_(data.exalumno),
        clean_(data.promocion),
        clean_(data.profesion),
        clean_(data.ocupacion),
        clean_(data.pais),
        clean_(data.estado),
        clean_(data.ciudad),
        clean_(data.whatsapp),
        clean_(data.email),
        clean_(data.frentes),
        clean_(data.aportes),
        clean_(data.disponibilidad),
        clean_(data.modalidad),
        clean_(data.observaciones),
        clean_(data.comunicaciones),
      ]);
    } finally {
      lock.releaseLock();
    }

    return jsonResponse({ ok: true, message: 'Registro guardado correctamente.' });

  } catch (err) {
    // Nunca fallar en silencio: registramos el error en los logs de Apps Script
    console.error('doPost error:', err);
    return jsonResponse({ ok: false, error: 'Error interno del servidor.' });
  }
}

/* ---------- Punto de entrada: GET (health check) ---------- */
function doGet() {
  return jsonResponse({ ok: true, service: 'Gonzaga · Registro de colaboradores', status: 'activo' });
}

/* ---------- Utilidades ---------- */

/** Devuelve la hoja de registros, creándola con encabezados si no existe. */
function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(CONFIG.COLUMNS);
    sheet.getRange(1, 1, 1, CONFIG.COLUMNS.length)
      .setFontWeight('bold')
      .setBackground('#0E2438')
      .setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Normaliza un valor: string recortado y limitado para evitar abusos. */
function clean_(value) {
  if (value === undefined || value === null) return '';
  return String(value).trim().slice(0, 1000);
}

/** Construye una respuesta JSON estándar. */
function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Ejecuta esta función UNA vez desde el editor para inicializar
 * la hoja con encabezados antes de desplegar el Web App.
 */
function setup() {
  getSheet_();
  console.log('Hoja "' + CONFIG.SHEET_NAME + '" lista con encabezados.');
}
