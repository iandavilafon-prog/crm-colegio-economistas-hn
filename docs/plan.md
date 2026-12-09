# Plan del Sistema 1: CRM de agremiados / System 1 plan: member CRM

Autor / Author: Ean Davila · Aprobado / Approved: 2026-12-08 · Revisado tras cuestionamiento / Revised after review: 2026-12-08

La tabla de historias manda sobre cualquier documento anterior. Las decisiones de diseño y sus motivos están en `docs/decisiones.md`. / The stories table overrides any earlier document. Design decisions and their reasons are in `docs/decisiones.md`.

## Qué es / What it is

- Dos sistemas que se venden por separado. **Sistema 1:** CRM de agremiados en AppSheet sobre Google Sheets, en un Drive compartido del Workspace del Colegio. **Sistema 2:** contable y administrativo, después, stack por definir. / Two systems sold separately. **System 1:** member CRM on AppSheet over Google Sheets, in a shared drive of the College Workspace. **System 2:** accounting and admin, later, stack to be decided.
- El CRM no hace contabilidad: no calcula saldos, no genera cargos, partidas ni cierres. La solvencia es un dato declarado (`Pagado hasta`), no un saldo. / The CRM does no accounting: no balances, charges, entries or closings. Good standing is a declared date (`Pagado hasta`), not a balance.
- Saldos y estado de cuenta (B1) son del Sistema 2. / Balances and statements (B1) belong to System 2.
- Solo en línea: sin modo sin conexión. / Online only: no offline mode.

## Modelo de datos / Data model

Todas las hojas tienen clave interna `UNIQUEID()` y columnas `Creado por`, `Creado el`, `Modificado por`, `Modificado el`. / Every sheet has an internal `UNIQUEID()` key and created/modified by/at columns.

| Hoja / Sheet | Apunta a / Refers to | Crece / Growth | Notas / Notes |
|---|---|---|---|
| `Agremiados` | `Capitulos`, `Estados` | lento / slow | Código e identidad únicos y obligatorios (pasaporte o carné para extranjeros); contactos y foto como columnas; `Pagado hasta (migrado)` / Unique required code and ID number; contacts and photo as columns |
| `Beneficiarios` | `Agremiados`, `Parentescos` | lento / slow | Suma de porcentajes ≤ 100 / Shares total ≤ 100 |
| `HistorialEstado` | `Agremiados`, `Estados` | medio / medium | Anterior, nuevo, fecha, motivo, usuario (A3) / Previous, new, date, reason, user |
| `Pagos` | `Agremiados`, `FormasPago` | **alto / high** | Una fila por comprobante; `Pagado hasta`, `Número de referencia`, foto, `Revertido` y su motivo, usuario y fecha / One row per receipt |
| `Solicitudes` | `Agremiados`, `Usuarios`, `TiposSolicitud` | medio / medium | Vence a 5 días hábiles, lunes a viernes, sin feriados / Due in 5 business days, Mon–Fri, no holidays |
| `Interacciones` | `Agremiados`, `Usuarios` | alto / high | Canal como lista fija / Channel as a fixed list |
| `Usuarios` | `Capitulos` | casi fijo / near fixed | Correo, rol, capítulo, activo / Email, role, chapter, active |
| `Capitulos`, `Estados`, `FormasPago`, `Parentescos`, `TiposSolicitud` | — | fijo / fixed | Un catálogo por hoja; nombre único; se desactiva, no se borra / One catalog per sheet; unique name; deactivated, not deleted |

**Solvente / In good standing:** el mayor entre `Pagado hasta (migrado)` y el `Pagado hasta` del último pago no revertido es ≥ mes actual. / The later of the migrated date and the last non-reversed payment's date is ≥ current month.

## Límites y crecimiento / Limits and growth

- Volumen del orden de 2 000 agremiados y hasta unos 7 000 pagos al año. / About 2,000 members and up to ~7,000 payments a year.
- El límite real es la sincronización de AppSheet: `Pagos`, `Interacciones` y `HistorialEstado` solo sincronizan los últimos 24 meses (filtro de seguridad). / The real limit is AppSheet sync: the growing sheets sync only the last 24 months.
- Compuerta técnica: si una hoja pasa de 50 000 filas o la sincronización tarda más de 30 s, evaluar AppSheet Database. / Technical gate: over 50,000 rows in a sheet or sync over 30 s means evaluating AppSheet Database.

## Roles y permisos (E1) / Roles and permissions

| Rol / Role | Ficha y beneficiarios / Record | Estado y capítulo / Status and chapter | Pagos / Payments | Solicitudes e interacciones / Requests and interactions | Usuarios y catálogos / Users and catalogs |
|---|---|---|---|---|---|
| Administración / Admin | todo / all | cambia / edits | todo / all | todo / all | sí / yes |
| Tesorería / Contabilidad · Treasury / Accounting | consulta / view | consulta / view | registra, revierte, ve todo / records, reverses, sees all | registra / records | no |
| Inscripción / Enrollment | alta y corrección / create, edit | cambia / edits | consulta / view | registra / records | no |
| Capítulo / Chapter | consulta / view | consulta / view | consulta / view | registra interacciones / records interactions | no |

- Todos ven a todos los agremiados; los capítulos abren en "Mis agremiados" (filtro de vista) y tienen la vista "Todos". / Everyone sees all members; chapters open on "My members" and have an "All" view.
- Un traslado es una corrección del campo `Capítulo` por Inscripción o Administración; las columnas de auditoría guardan quién y cuándo. / A transfer is an edit of the chapter field; audit columns keep who and when.
- Solo Administración es miembro del Drive compartido y del archivo de Sheets; el resto entra solo por la app. / Only Admin is a member of the shared drive and sheet file; everyone else uses the app only.

## Etapas / Stages

| Etapa / Stage | Contenido / Content | Horas / Hours | Fechas / Dates |
|---|---|---|---|
| Definición / Definition | Alcance, historias, decisiones y este plan / Scope, stories, decisions and this plan | 12 h | por definir / TBD |
| Base / Foundation | Correo del dominio y migración del Gmail (G1, G2), fuera de la app / Domain email and Gmail migration, outside the app | 15 h | por definir / TBD |
| POC | Hojas y catálogos mínimos, carga de exportación real, A1, E1 con Administración e Inscripción, B2 mínimo (pago con foto y solvencia en la ficha), demo / Sheets and minimal catalogs, real export load, A1, E1 with two roles, minimal B2, demo | 12 h | 14–26 dic |
| MVP M1 | Agremiados, beneficiarios, estados y catálogos (A2, A3, A4, E2); roles Capítulo y Tesorería / Members, beneficiaries, statuses, catalogs; remaining roles | 12 h | 28 dic–9 ene |
| MVP M2 | Resto de B2: reversión y aviso de duplicados / Rest of B2: reversal and duplicate warning | 4 h | 4–9 ene |
| MVP M3 | Solicitudes e interacciones (C1, C2) / Requests and contact log | 10 h | 11–16 ene |
| MVP M4 | Migración repetible y ensayo (F1) / Repeatable migration and rehearsal | 8 h | 11–23 ene |
| MVP M5 | Ajustes, pruebas y capacitación / Polish, testing, training | 15 h | 18–23 ene |
| Piloto / Pilot | Un mes registrando solo en el CRM; sistema anterior en solo consulta / One month recording only in the CRM; old system read-only | — | 25 ene–21 feb |
| V1 | Morosos sin montos (B4), correos a grupos (D1), tablero Looker Studio / Arrears without amounts, group emails, dashboard | 14 h | feb |

**POC en dos ambientes / POC in two environments:** 14–19 dic en un ambiente de desarrollo con datos ficticios; después de las compuertas 1 y 2, copia al Drive compartido del Colegio con su exportación real. / Dev environment with fictitious data first; after gates 1 and 2, copy to the College shared drive with its real export.

Hasta el CRM en uso: 88 h (106 h con 20 % de margen) = definición 12 h + Base 15 h + POC 12 h + MVP 49 h; semana del 22 feb 2027 o antes. Ritmo: 3 h diarias, lunes a sábado. / Up to CRM in use: 88 h (106 h with 20% margin) = definition 12 h + Foundation 15 h + POC 12 h + MVP 49 h; week of Feb 22, 2027 or earlier. Pace: 3 h a day, Mon–Sat.

## Compuertas / Gates

1. El Colegio aprueba alcance y licencias antes del 19 dic; antes, verificar que su edición de Workspace incluye AppSheet Core. / The College approves scope and licenses by Dec 19; first verify its Workspace edition includes AppSheet Core.
2. Correo del dominio activo a más tardar el 22 dic; si no, la demo del POC usa datos ficticios y su aprobación se mueve. / Domain email live by Dec 22; otherwise the POC demo uses fictitious data and its approval moves.
3. POC aceptado: el Colegio usa la ficha y el registro de pago con sus datos reales y aprueba la app. / POC accepted: the College uses the record and payment entry with its real data and approves the app.
4. Piloto aceptado: el personal registra solo en el CRM un mes completo. / Pilot accepted: staff record only in the CRM for a full month.
5. Técnica, en cualquier momento: más de 50 000 filas en una hoja o sincronización de más de 30 s. / Technical, any time: over 50,000 rows in a sheet or sync over 30 s.

## Corte / Cut-over

1. Ensayo en M4 con un procedimiento repetible y validación de conteos. / M4 rehearsal with a repeatable procedure and count checks.
2. Día de corte: sistema anterior en solo consulta, migración repetida con los datos finales, conteos validados otra vez. / Cut-over day: old system read-only, migration rerun with final data, counts checked again.
3. Vuelta atrás solo en la primera semana: el sistema anterior vuelve a captura y lo registrado en el CRM se pasa a mano. / Rollback only in week one: the old system resumes entry and CRM records are copied by hand.
4. Al cierre del piloto: exportar el historial del sistema anterior fuera del repositorio y decidir cuándo apagarlo. / At pilot close: export the old system's history outside the repository and decide when to shut it down.

## Historias del primer producto / First-product stories

| ID | Historia / Story | Criterios clave / Key criteria |
|---|---|---|
| A1 | Buscar a un agremiado y ver su ficha / Find a member, see the record | Busca por código, nombre o identidad; ficha con estado, capítulo, contactos, foto, beneficiarios, gestiones abiertas, `Pagado hasta` y `Solvente`; fallecido visible; sin resultados no muestra ficha vacía; vistas "Mis agremiados" y "Todos" / Search by code, name or ID; record with status, chapter, contacts, photo, beneficiaries, open requests, standing; deceased visible; no empty record; "My members" and "All" views |
| A2 | Alta y corrección / Register and update | Identidad de 13 dígitos sin duplicados (pasaporte o carné para extranjeros); código sin duplicados; correo válido; columnas de auditoría / 13-digit ID or passport, no duplicates; unique code; valid email; audit columns |
| A3 | Cambio de estado con historial / Status change with history | Estado anterior, nuevo, fecha, motivo obligatorio y usuario / Previous and new status, date, required reason, user |
| A4 | Beneficiarios / Beneficiaries | Nombre, parentesco y porcentaje; suma máxima 100; sin límite de 10 / Name, relationship, share; total at most 100; no limit of 10 |
| B2 | Registrar un pago / Record a payment | Fecha, monto mayor a cero, forma de pago, `Pagado hasta`, referencia opcional y foto obligatoria en Drive; no se borra, se revierte en la misma fila con motivo (solo Tesorería y Administración); posible duplicado por referencia o por agremiado, fecha y monto exige confirmar; sin recibo contable / Date, amount above zero, method, paid-through month, optional reference, required photo; never deleted, reversed on the same row with reason; possible duplicate requires confirmation; no accounting receipt |
| C1 | Solicitudes con responsable / Requests with an owner | Bandeja por responsable; no se cierra sin resolución; vencida a los 5 días hábiles (lunes a viernes, sin feriados); correo al asignar / Inbox per owner; no close without resolution; overdue after 5 business days (Mon–Fri, no holidays); email on assignment |
| C2 | Interacciones / Interactions | Canal obligatorio (llamada, correo, WhatsApp, visita, otro); línea de tiempo con solicitudes y pagos / Required channel; timeline with requests and payments |
| E1 | Acceso / Sign-in | Solo cuentas del dominio en `Usuarios`; cuatro roles según la tabla; `Activo = No` pierde acceso / Domain accounts in `Usuarios` only; four roles per the table; inactive loses access |
| E2 | Catálogos / Catalogs | Valores en uso no se borran, se desactivan; sin nombres repetidos / In-use values are deactivated, not deleted; no duplicate names |
| F1 | Migración / Migration | Agremiados, beneficiarios, catálogos y `Pagado hasta (migrado)`; conteos iguales a la base validada, incluido el de solventes; procedimiento repetible; pendientes de datos con responsable / Members, beneficiaries, catalogs and migrated standing; counts match, including solvent count; repeatable; data issues with an owner |
| G1, G2 | Correo del dominio y migración del Gmail / Domain email and Gmail migration | Etapa Base, fuera de la app / Foundation stage, outside the app |

Después / Later: B4 y D1 en V1; B1 (saldos y estado de cuenta), B3 (avisos de cobro), los estados que generan cobro y el paso de pagos a contabilidad en el Sistema 2, que leerá `Pagos` como fuente. / B4 and D1 in V1; B1, B3, billed statuses and payment hand-off in System 2, which will read `Pagos` as its source.
