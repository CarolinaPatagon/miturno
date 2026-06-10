# miTURNO — Guía de instalación paso a paso

App completa de gestión para centro médico: pacientes, ficha clínica con dictado
por voz, turnos por profesional y práctica, lista de espera, ausentismo y
recordatorios automáticos por email.

**No necesitás programar nada.** Solo seguí estos pasos en orden.

---

## PASO 1 — Subir el código a GitHub (5 minutos)

1. Entrá a **github.com** con tu cuenta (CarolinaPatagon).
2. Arriba a la derecha, tocá **+** → **New repository**.
3. Nombre: `miturno` → dejá todo lo demás como está → botón verde **Create repository**.
4. En la página que aparece, tocá el enlace **"uploading an existing file"**.
5. Abrí en tu computadora la carpeta `miturno` que descargaste (la descomprimida)
   y **arrastrá TODO lo que hay ADENTRO** (las carpetas `app`, `components`, `lib`,
   `prisma` y todos los archivos sueltos) a la ventana de GitHub.
   ⚠️ Importante: arrastrá el *contenido* de la carpeta, no la carpeta entera,
   para que `package.json` quede en la raíz del repositorio.
6. Esperá a que terminen de subirse todos los archivos.
7. Abajo, tocá el botón verde **Commit changes**.

✅ Listo: tu código completo ya está en GitHub.

---

## PASO 2 — Conectar con Vercel (5 minutos)

1. Entrá a **vercel.com** e iniciá sesión con tu cuenta de GitHub.
2. Tocá **Add New...** → **Project**.
3. En la lista vas a ver el repositorio `miturno` → tocá **Import**.
4. **NO toques nada de la configuración**, pero ANTES de tocar Deploy,
   abrí la sección **Environment Variables** y cargá las variables del Paso 3. ⬇️

---

## PASO 3 — Variables de entorno (el corazón de la configuración)

En Vercel, dentro de **Environment Variables**, agregá una por una
(Nombre a la izquierda, Valor a la derecha, botón **Add** cada vez):

| Nombre | Valor |
|---|---|
| `DATABASE_URL` | `postgresql://postgres.kiudmqsxbtfxeiiatzyz:TU-PASSWORD@aws-1-us-west-2.pooler.supabase.com:6543/postgres?pgbouncer=true` |
| `DIRECT_URL` | `postgresql://postgres.kiudmqsxbtfxeiiatzyz:TU-PASSWORD@aws-1-us-west-2.pooler.supabase.com:5432/postgres` |
| `ADMIN_EMAIL` | el email con el que vas a entrar a la app (lo inventás vos) |
| `ADMIN_PASSWORD` | la contraseña para entrar a la app (la inventás vos) |
| `AUTH_SECRET` | una frase larga cualquiera, ej: `clinica-patagonia-2026-secreto-xyz` |

> 🔑 Reemplazá `TU-PASSWORD` por la contraseña de tu base de datos de Supabase
> (la que creaste sin caracteres especiales). Va en las DOS variables.

**Opcionales** (para que se envíen los emails de confirmación y recordatorio).
Si no las cargás, la app funciona igual, solo que sin emails:

| Nombre | Valor |
|---|---|
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` |
| `SMTP_USER` | tu cuenta de Gmail |
| `SMTP_PASS` | una "contraseña de aplicación" de Google (ver abajo) |
| `SMTP_FROM` | `miTURNO <tucuenta@gmail.com>` |

> 📧 Para obtener la contraseña de aplicación de Gmail: entrá a
> myaccount.google.com → Seguridad → activá "Verificación en 2 pasos" →
> después buscá "Contraseñas de aplicaciones" → creá una llamada "miTURNO"
> y copiá el código de 16 letras en `SMTP_PASS`.

5. Con todas las variables cargadas, tocá **Deploy**.
6. Esperá 2-3 minutos. El primer deploy crea automáticamente todas las
   tablas en tu base de datos de Supabase. ⚠️ Si tenías datos de prueba de la
   versión anterior, pueden modificarse: esta versión arranca con la base limpia.
7. Cuando termine, Vercel te da tu dirección, algo como
   `https://miturno.vercel.app` → ¡esa es tu aplicación!

---

## PASO 4 — Primeros pasos dentro de la app

1. Entrá a tu dirección de Vercel e iniciá sesión con el `ADMIN_EMAIL` y
   `ADMIN_PASSWORD` que definiste.
2. **Profesionales** → cargá cada médico y sus **horarios de atención**
   (ej: Lunes 09:00–13:00). Sin horarios no se pueden dar turnos.
3. **Prácticas** → cargá las prácticas con su duración
   (ej: "Primera consulta" 45 min, "Sesión de seguimiento" 20 min).
4. **Pacientes** → cargá los pacientes (con email para que reciban avisos).
5. **Turnos** → "+ Nuevo turno": elegís paciente, profesional, práctica y fecha,
   y la app te muestra solo los horarios libres. ¡Listo!

### Funciones que ya vienen incluidas

- 🎤 **Dictado por voz**: en la ficha del paciente (Historia clínica y Sesiones)
  hay un botón "Dictar". El médico habla y el texto se escribe solo.
  Funciona en Chrome y Edge.
- 📅 **Calendario semanal** por profesional, con colores por estado.
- ✅ **Estados de turno**: tocás un turno y lo marcás Confirmado / Atendido /
  Ausente / Cancelado.
- ⏳ **Lista de espera inteligente**: si un día está lleno, anotás al paciente.
  Cuando alguien cancela, la app te pregunta a quién ofrecerle el hueco y le
  manda el email.
- ⚠️ **Alerta de ausentismo**: los pacientes con 3 o más faltas aparecen
  marcados en rojo.
- 📊 **Tratamientos**: sesiones autorizadas vs. realizadas, con barra de
  progreso y aviso cuando se agota la autorización.
- 📧 **Recordatorios automáticos**: todos los días a las 8 de la mañana
  (hora argentina) se envían solos los recordatorios de los turnos del día
  siguiente. No hay que hacer nada.

---

## ¿Algo salió mal?

- **El deploy falla**: revisá que las 5 variables obligatorias estén bien
  escritas, sobre todo `DATABASE_URL` y `DIRECT_URL` (la contraseña sin
  espacios y sin caracteres raros).
- **No puedo entrar**: el email y contraseña de la app son los de
  `ADMIN_EMAIL` / `ADMIN_PASSWORD` de Vercel (no los de Supabase).
- **No llegan los emails**: revisá las variables `SMTP_*`. Con Gmail tiene que
  ser una contraseña de aplicación, no tu contraseña normal.
- Si cambiás una variable en Vercel, después tenés que ir a
  **Deployments → ⋯ → Redeploy** para que tome el cambio.
