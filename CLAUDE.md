# CLAUDE.md

Autor / Author: Ean Davila

## Producto / Product

- CRM desde cero: nueva imagen y funcionamiento. No copiar pantallas, flujos ni modelo del sistema anterior. / Built from scratch: new look and workflow. Do not copy screens, flows or data model from the old system.
- Mejora sustancial, fácil de implementar, mantenible y escalable: otro equipo debe poder tomarlo sin ayuda. / A substantial improvement, easy to deploy, maintainable and scalable: another team must be able to take it over unaided.
- Stack: CRM en AppSheet sobre Google Sheets (Workspace del Colegio); sistema contable aparte, stack por definir. Cambios se registran en `docs/decisiones.md`. / Stack: CRM on AppSheet over Google Sheets (College Workspace); separate accounting system, stack to be decided. Changes are recorded in `docs/decisiones.md`.

## Código / Code

- Mínimo y compacto: lo más simple que resuelva el caso completo. / Minimal and compact: the simplest thing that fully solves the case.
- Sin abstracciones ni opciones "para después". / No abstractions or "for later" options.
- Comentarios solo para el porqué que el código no muestra. / Comments only for the why the code cannot show.
- Librería estándar y dependencias existentes antes de agregar otras. / Standard library and existing dependencies before adding new ones.

## Repositorio público: datos / Public repository: data

- Nunca subir datos personales de agremiados ni del Colegio: exportaciones, hojas de cálculo, CSV, capturas del sistema anterior, diccionarios con datos reales, accesos remotos, contraseñas ni nombres de personas. / Never commit personal data of members or the College: exports, spreadsheets, CSV, screenshots of the old system, dictionaries with real data, remote-access addresses, passwords or people's names.
- Datos reales solo en `privado/` (ignorado por git); datos de prueba siempre ficticios. / Real data only in `privado/` (git-ignored); test data always fictitious.
- Revisar `git status` y el diff antes de cada commit. / Check `git status` and the diff before every commit.

## Idioma / Language

- Todo texto escrito (documentación, README, interfaz) va en español e inglés. / All written text (docs, README, UI) goes in Spanish and English.
- Autoría visible: Ean Davila. / Visible authorship: Ean Davila.
