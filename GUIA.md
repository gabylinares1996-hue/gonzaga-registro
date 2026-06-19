# Gonzaga · Sistema de captación de colaboradores

Solución lista para producción para registrar egresados, profesionales, voluntarios,
colaboradores y aliados del **Bachillerato de Doble Titulación Gonzaga**.

Stack: **HTML5 + CSS3 + JavaScript Vanilla** (frontend) · **Google Apps Script + Google Sheets** (backend).

---

## 1. Arquitectura de la solución

```
┌──────────────────────────────┐        POST (JSON, text/plain)        ┌──────────────────────────┐
│   FRONTEND (estático)         │ ────────────────────────────────────▶ │  Google Apps Script       │
│   index.html / styles.css     │                                       │  Web App  doPost(e)       │
│   app.js                      │ ◀──────────────────────────────────── │  · valida · timestamp     │
│   · wizard de 4 pasos         │           { ok: true }                │  · appendRow              │
│   · validación en cliente     │                                       └────────────┬─────────────┘
│   · APIs públicas (países/    │                                                    │ append
│     ciudades)                 │                                                    ▼
└──────────────────────────────┘                                       ┌──────────────────────────┐
                                                                        │  Google Sheets            │
        APIs externas:                                                  │  hoja "Registros"         │
        · restcountries.com  (países + prefijos)                        └──────────────────────────┘
        · countriesnow.space (ciudades por país)
```

**Decisiones clave**

- **Frontend desacoplado del backend.** El formulario es 100% estático (se puede subir a
  GitHub Pages, Netlify, Vercel o el hosting de la institución) y solo se comunica con Apps
  Script por una llamada `fetch`. Esto facilita futuras integraciones con n8n, Make o APIs de IA:
  basta cambiar `CONFIG.GAS_ENDPOINT` o añadir más destinos.
- **`Content-Type: text/plain`** en el POST. Es el patrón estándar para hablar con un Web App de
  Apps Script sin disparar *preflight* CORS, que Apps Script no maneja bien.
- **Validación de doble capa.** Cliente (UX inmediata) y servidor (seguridad: nunca se confía
  solo en el navegador).
- **Configuración centralizada.** Opciones de checkboxes, años y endpoint viven en un solo
  objeto `CONFIG` (frontend) y otro en `Code.gs` (backend). Cero *hardcoding* repetido.
- **Degradación elegante.** Si una API externa falla, el formulario sigue funcionando
  (lista de países de respaldo; ciudad pasa a texto libre).

## 2. Flujo de usuario

1. **Paso 1 — Datos personales:** nombre, exalumno (sí ⇒ aparece el año de egreso 2026→1950),
   profesión, ocupación (Otro ⇒ texto libre).
2. **Paso 2 — Ubicación:** país (carga automática) → al elegirlo se cargan los **estados/provincias**
   y se autoselecciona el prefijo de WhatsApp → al elegir estado se cargan sus **ciudades**.
3. **Paso 3 — Contacto:** WhatsApp (prefijo + número) y correo con validación.
4. **Paso 4 — Colaboración:** frentes, tipo de aporte, disponibilidad, modalidad, observaciones
   y consentimiento de comunicaciones.
5. **Envío:** loader en el botón → respuesta del servidor → **pantalla de éxito** o banner de error
   recuperable.

Cada paso se valida antes de avanzar; el progreso se refleja en el stepper (escritorio) y la barra
superior (móvil). Objetivo: completarlo en **menos de 3 minutos**.

## 3–6. Código

| Archivo        | Contenido                                            |
|----------------|------------------------------------------------------|
| `index.html`   | Estructura semántica, accesible (ARIA), wizard.      |
| `styles.css`   | Tokens de diseño, mobile-first, estados, animaciones.|
| `app.js`       | Render, condicionales, APIs, validación, envío.      |
| `Code.gs`      | `doPost`, validación, timestamp, guardado en Sheets. |

## 7. Estructura de Google Sheets

Hoja **`Registros`** (se crea sola al ejecutar `setup()`), encabezados en negrita y fila congelada:

| Col | Encabezado                  | Origen                         |
|-----|-----------------------------|--------------------------------|
| A   | Fecha y hora                | `new Date()` (timestamp auto)  |
| B   | Nombre completo             | `nombre`                       |
| C   | ¿Exalumno?                  | `exalumno`                     |
| D   | Promoción / Año             | `promocion`                    |
| E   | Profesión                   | `profesion`                    |
| F   | Ocupación                   | `ocupacion`                    |
| G   | País                        | `pais`                         |
| H   | Estado o provincia          | `estado`                       |
| I   | Ciudad                      | `ciudad`                       |
| J   | WhatsApp                    | `whatsapp` (prefijo + número)  |
| K   | Correo                      | `email`                        |
| L   | Frentes de colaboración     | `frentes`                      |
| M   | Tipo de aporte              | `aportes`                      |
| N   | Disponibilidad              | `disponibilidad`               |
| O   | Modalidad                   | `modalidad`                    |
| P   | Observaciones               | `observaciones`                |
| Q   | ¿Recibir comunicaciones?    | `comunicaciones`               |

## 8. Mejoras futuras recomendadas

- **Anti-spam:** honeypot oculto o reCAPTCHA v3 / Turnstile.
- **Confirmación automática:** `MailApp.sendEmail` al registrante desde `doPost`.
- **Notificación al equipo:** webhook a n8n/Make o mensaje a un canal interno tras cada registro.
- **Deduplicación:** evitar correos repetidos buscando antes de `appendRow`.
- **Guardado parcial:** persistir el progreso en `sessionStorage` para reducir abandono.
- **Panel de métricas:** segunda hoja con tablas dinámicas (frentes más solicitados, ciudades…).
- **i18n:** externalizar textos para multidioma.
- **Analítica de embudo:** evento por paso para medir dónde se abandona.

## 9. Checklist de despliegue (Supabase — gratis, sin backend propio)

### Paso A: Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea una cuenta gratuita (puedes usar tu Google).
2. Clic en **New Project** → ponle nombre (ej. "Gonzaga") → elige una contraseña para la BD → región cercana → **Create**.
3. Espera ~1 minuto mientras se aprovisiona.

### Paso B: Crear la tabla `registros`

1. En el panel lateral izquierdo, haz clic en **SQL Editor**.
2. Pega este SQL y haz clic en **Run**:

```sql
CREATE TABLE registros (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now(),
  nombre TEXT,
  exalumno TEXT,
  promocion TEXT,
  profesion TEXT,
  ocupacion TEXT,
  pais TEXT,
  estado TEXT,
  ciudad TEXT,
  whatsapp TEXT,
  email TEXT,
  frentes TEXT,
  aportes TEXT,
  disponibilidad TEXT,
  modalidad TEXT,
  observaciones TEXT,
  comunicaciones TEXT
);

-- Permitir que el formulario público pueda insertar registros
ALTER TABLE registros ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Permitir inserción pública"
  ON registros FOR INSERT
  TO anon
  WITH CHECK (true);
```

3. Deberías ver "Success. No rows returned." Eso es correcto.

### Paso C: Obtener URL y clave

1. Ve a **Settings** (ícono de engranaje) → **API**.
2. Copia:
   - **Project URL** → algo como `https://abcdef123.supabase.co`
   - **anon public key** → una cadena larga que empieza con `eyJ...`

### Paso D: Configurar app.js

Abre `app.js` y pega los valores en la sección de configuración:

```js
SUPABASE_URL: "https://abcdef123.supabase.co",
SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6Ikp...",
SUPABASE_TABLE: "registros",
```

### Paso E: Desplegar el frontend

- [ ] Subir `inhtmldex.`, `styles.css`, `app.js` al hosting (mismo directorio).
- [ ] Probar en móvil y escritorio; enviar un registro de prueba.
- [ ] Ir a **Table Editor** en Supabase y confirmar que la fila apareció en `registros`.

### Ver y exportar datos

- **Panel visual:** En Supabase → **Table Editor** → `registros`. Se ve como una hoja de cálculo con filtros, búsqueda y ordenamiento.
- **Exportar a CSV/Excel:** En Table Editor, clic en **Export** → **CSV**. Luego ábrelo en Excel.
- **Sin límite de registros** en el plan gratuito (hasta 500MB de almacenamiento).

### Verificación final
- [ ] Navegación por teclado y foco visible.
- [ ] Comportamiento con API de ciudades caída (debe permitir texto libre).
- [ ] Validaciones de cada paso y mensajes de error.
- [ ] Pantalla de éxito y opción "Registrar otra persona".

> **Seguridad:** La `anon key` es segura de exponer en el frontend porque la tabla tiene
> Row Level Security (RLS) habilitado. La política solo permite INSERT (insertar), nadie
> puede leer, editar ni borrar registros desde el navegador. Solo tú ves los datos desde
> el panel de Supabase con tu cuenta.
