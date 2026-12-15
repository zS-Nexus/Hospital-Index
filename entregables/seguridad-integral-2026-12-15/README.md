# Entrega integral de Seguridad — 2026-12-15.1

Propuesta local aplicada sobre `ITD-CoordinacionCC/TAIH_Seguridad` en `d5b78275b19212cdd0fac759dc00d05ce9090915`. La fuente institucional permanece de solo lectura.

Incluye el panel de 15 vistas, 32 requisitos y 23 riesgos; panorama de once módulos, auditoría estática por SHA, tareas de coordinación, TypeScript 7.0.2, HTTPS con proxy explícito y respaldo AES-GCM con restauración aislada. La repo documental institucional se vigila aparte: estaba vacía al revisar.

El workflow `Validar entrega integral de Seguridad` debe terminar correctamente antes de considerar validado el paquete. Su artefacto contiene un ZIP del código y reportes; excluye `.env`, llaves, respaldos y datos locales.

## Instalación local existente

Conservar `.env`, `secretos` y volúmenes actuales. Ejecutar `scripts/iniciar-retro.cmd` desde la implementación actualizada. Requiere Docker y PowerShell 7.4 o posterior. No usar `down -v`. El panel usa http://127.0.0.1:18080 para desarrollo local.

## Límites y acuerdos pendientes

No equivale a aceptación clínica ni a integración de los once servicios. Faltan URLs HTTPS y certificados reales, clientes SSO, responsables y matriz autorizada, corrección de compatibilidad de Consulta Externa, modelo de aislamiento RLS y contrato de eventos de Quirófano (ID estable, zona horaria y paginación). El respaldo de la BD no incluye las llaves RSA/SSO ni sustituye una copia externa con RPO/RTO acordados. El punto 24 y el término Back attack requieren aclaración de Silerio.

Consultar [revisión integral](../../docs/REVISION_INTEGRAL.md) y [validación automática](../../.github/workflows/seguridad-integral.yml). El historial estable del 14 de diciembre se conserva en su carpeta original.
