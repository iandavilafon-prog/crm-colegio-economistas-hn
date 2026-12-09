# Plan del Sistema 1: CRM de agremiados / System 1 plan: member CRM

Autor / Author: Ean Davila · Aprobado / Approved: 2026-12-08

Este documento es la base para cuestionar el diseño antes de construir. La tabla de historias manda sobre cualquier documento anterior. / This is the baseline to challenge the design before building. The stories table overrides any earlier document.

## Qué es / What it is

- Dos sistemas que se venden por separado. **Sistema 1:** CRM de agremiados en AppSheet sobre Google Sheets, en un Drive compartido del Workspace del Colegio. **Sistema 2:** contable y administrativo, después, stack por definir. / Two systems sold separately. **System 1:** member CRM on AppSheet over Google Sheets, in a shared drive of the College Workspace. **System 2:** accounting and admin, later, stack to be decided.
- El CRM no hace contabilidad: no calcula saldos, no genera cargos, partidas ni cierres. / The CRM does no accounting: it computes no balances and creates no charges, entries or closings.
- El primer producto no incluye saldos ni estado de cuenta; llegan en V1. / The first product has no balances or account statements; they come in V1.

## Etapas / Stages

| Etapa / Stage | Contenido / Content | Horas / Hours | Fechas / Dates |
|---|---|---|---|
| POC | Agremiados en Sheets, acceso (E1), búsqueda y ficha (A1) / Members in Sheets, sign-in, search and record | 12 h | 14–26 dic |
| MVP M1 | Agremiados y catálogos (A2, A3, A4, E2) / Members and catalogs | 12 h | 28 dic–9 ene |
| MVP M2 | Registro de pagos con foto del comprobante (B2) / Payment records with receipt photo | 6 h | 4–9 ene |
| MVP M3 | Gestiones e interacciones (C1, C2) / Requests and contact log | 10 h | 11–16 ene |
| MVP M4 | Migración y corte (F1) / Migration and cut-over | 8 h | 11–23 ene |
| MVP M5 | Ajustes, pruebas y capacitación / Polish, testing, training | 15 h | 18–23 ene |
| Piloto / Pilot | Un mes en paralelo con el sistema anterior / One month alongside the old system | — | 25 ene–21 feb |
| V1 | Saldos, estado de cuenta y morosos (B1, B4); correos a grupos (D1); tablero Looker Studio / Balances, statement, arrears; group emails; dashboard | 21 h | feb |

Hasta el CRM en uso: 90 h (108 h con 20 % de margen), semana del 22 feb 2027. Ritmo: 3 h diarias, lunes a sábado. / Up to CRM in use: 90 h (108 h with 20% margin), week of Feb 22, 2027. Pace: 3 h a day, Mon–Sat.

## Compuertas / Gates

1. El Colegio aprueba alcance y licencias antes del 19 dic. / The College approves scope and licenses by Dec 19.
2. Correo del dominio activo. / Domain email live.
3. POC aceptado: el Colegio usa la ficha con sus datos reales y aprueba la app. / POC accepted: the College uses the record with its real data and approves the app.
4. Piloto aceptado: el personal registra solo en el CRM un mes completo. / Pilot accepted: staff record only in the CRM for a full month.

## Historias del primer producto / First-product stories

| ID | Historia / Story | Criterios clave / Key criteria |
|---|---|---|
| A1 | Buscar a un agremiado y ver su ficha / Find a member, see the record | Busca por código, nombre o identidad; ficha con estado, capítulo, contactos, foto, beneficiarios y gestiones abiertas; fallecido visible; sin resultados no muestra ficha vacía / Search by code, name or ID; record with status, chapter, contacts, photo, beneficiaries, open requests; deceased visible; no empty record |
| A2 | Alta y corrección / Register and update | Identidad de 13 dígitos sin duplicados; correo válido; rastro de quién y cuándo / 13-digit ID, no duplicates; valid email; audit trail |
| A3 | Cambio de estado con historial / Status change with history | Estado anterior, nuevo, fecha, motivo obligatorio y usuario / Previous and new status, date, required reason, user |
| A4 | Beneficiarios / Beneficiaries | Nombre, parentesco y porcentaje; suma máxima 100; sin límite de 10 / Name, relationship, share; total at most 100; no limit of 10 |
| B2 | Registrar un pago / Record a payment | Fecha, monto mayor a cero, forma de pago y foto del comprobante en Drive; no se borra, se revierte con motivo; aviso de posible duplicado; sin recibo contable / Date, amount above zero, method, receipt photo in Drive; never deleted, reversed with reason; duplicate warning; no accounting receipt |
| C1 | Solicitudes con responsable / Requests with an owner | Bandeja por responsable; no se cierra sin resolución; vencida a los 5 días hábiles; correo al asignar / Inbox per owner; no close without resolution; overdue after 5 business days; email on assignment |
| C2 | Interacciones / Interactions | Canal obligatorio (llamada, correo, WhatsApp, visita, otro); línea de tiempo con solicitudes y pagos / Required channel; timeline with requests and payments |
| E1 | Acceso / Sign-in | Solo cuentas del dominio en la tabla de usuarios; roles; cuenta suspendida pierde acceso / Domain accounts in the users table only; roles; suspended account loses access |
| E2 | Catálogos / Catalogs | Valores en uso no se borran, se desactivan; sin nombres repetidos / In-use values are deactivated, not deleted; no duplicate names |
| F1 | Migración / Migration | Agremiados, beneficiarios y catálogos; conteos iguales a la base validada; pendientes de datos con responsable / Members, beneficiaries, catalogs; counts match validated data; data issues with an owner |
| G1, G2 | Correo del dominio y migración del Gmail / Domain email and Gmail migration | Etapa Base, fuera de la app / Foundation stage, outside the app |

Después / Later: B1, B4 y D1 en V1; B3 (avisos de cobro) y las reglas de saldo en el Sistema 2. / B1, B4 and D1 in V1; B3 (billing notices) and balance rules in System 2.

## Preguntas abiertas / Open questions

- Roles finales y si los capítulos ven solo a sus agremiados. / Final roles and whether chapters see only their own members.
- Qué estados generan cobro y cómo pasa un pago a contabilidad. / Which statuses are billed and how a payment reaches accounting.
- Si AppSheet sin conexión cubre el trabajo real del personal. / Whether AppSheet offline covers staff's real work.
- Límite práctico de Google Sheets con el crecimiento del padrón y los pagos. / Practical Google Sheets limit as roster and payments grow.
