# CRM Colegio Hondureño de Economistas

**Autor / Author:** Ean Davila · [Licencia MIT / MIT License](LICENSE)

## Español

CRM nuevo para el Colegio Hondureño de Economistas: gestión de agremiados, cuotas, trámites y comunicación.

**Objetivo.** Reemplazar el sistema actual con un producto hecho desde cero: nueva imagen y funcionamiento, fácil de implementar, mantenible y escalable para que cualquier equipo pueda continuarlo.

**Estado.** Fase inicial. La stack técnica aún no está decidida (preferencia: web). Las alternativas se comparan en [docs/decisiones.md](docs/decisiones.md).

**Metodología.** Desarrollo asistido con [Claude Code](https://claude.com/claude-code). Criterios en [CLAUDE.md](CLAUDE.md).

**Datos.** Repositorio público sin datos de agremiados ni del Colegio. Los datos reales se guardan solo en `privado/`, fuera de git.

## English

New CRM for the Honduran College of Economists: member management, dues, procedures and communication.

**Goal.** Replace the current system with a product built from scratch: new look and workflow, easy to deploy, maintainable and scalable so any team can take it over.

**Status.** Early stage. The tech stack is not decided yet (web preferred). Options are compared in [docs/decisiones.md](docs/decisiones.md).

**Method.** Built with [Claude Code](https://claude.com/claude-code). Criteria in [CLAUDE.md](CLAUDE.md).

**Data.** Public repository with no member or College data. Real data lives only in `privado/`, outside git.

## Estructura / Structure

```
docs/      decisiones e historias de usuario, sin datos reales / decisions and user stories, no real data
privado/   datos locales sensibles, nunca se suben / sensitive local data, never committed
```
