# EstelaOS — Gestión inteligente para hoteles de paso 🏨

Prototipo **SaaS B2B ultra premium** para hoteles de paso en Perú. 100% visual y mockeado: sin backend, sin APIs reales, sin IA/OCR real. Reemplaza el "cuaderno y lapicero" con una experiencia moderna asistida por IA y voz (simuladas).

## Stack
- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (diseño azul noche / cian / violeta)
- Gráficos en SVG inline (sin dependencias externas)
- Datos mock en `lib/data.ts`

## Cómo correr
```bash
npm install
npm run dev     # http://localhost:3000
# o producción:
npm run build && npm start
```

## Vistas (20 rutas)
| Ruta | Vista |
|------|-------|
| `/` | Dashboard general |
| `/habitaciones` · `/habitaciones/[id]` | Mapa/grilla de habitaciones · detalle |
| `/reservas` · `/reservas/nueva` · `/reservas/[id]` | Gestión · nueva · detalle (timeline) |
| `/check-in` | Check-in rápido (wizard + foto documento IA) |
| `/captura` | Captura de documento con IA (OCR simulado) |
| `/huespedes` · `/huespedes/[id]` | Registro legal · ficha del huésped |
| `/asistente` | Asistente por voz con IA (simulado) |
| `/limpieza` | Gestión de limpieza (kanban) |
| `/caja` | Caja e ingresos + cierre de caja |
| `/gastos` | Control de gastos / rentabilidad |
| `/reportes` | Reportes operativos |
| `/dueno` | Panel del dueño (vista remota) |
| `/antifraude` | Control antifraude operativo |
| `/sheets` | Integración visual Google Sheets |
| `/configuracion` | Configuración (hotel/tarifas/usuarios/estados/reglas) |
| `/demo` | Vista demo comercial (landing standalone) |

## Estructura
```
app/
  layout.tsx            # root + ToastProvider
  (app)/layout.tsx      # Shell (sidebar + header) para la app
  (app)/.../page.tsx    # las 19 vistas internas
  demo/                 # landing comercial standalone
components/             # Icon, Sidebar, Header, Shell, Modal, Toast, ui.tsx
lib/data.ts             # todos los datos mock + tipos
```

> Roles visuales (Dueño · Administrador · Recepcionista · Limpieza) conmutables desde el menú de usuario. Todos los botones navegan, abren modales o disparan toasts. Prototipo listo para presentación comercial.
