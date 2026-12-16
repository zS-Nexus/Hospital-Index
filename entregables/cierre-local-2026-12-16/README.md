# Cierre local de Seguridad — entrega 2026-12-16.1

Incluye el codigo completo y las correcciones de arranque sobre la fuente institucional d5b78275b19212cdd0fac759dc00d05ce9090915. Las repos institucionales se mantienen de solo lectura.

Plan de integracion consulta Spider en linea y falla visiblemente si no puede validar su fuente. Los 32 requisitos incluyen criterios propuestos sin cambiar su aceptacion. La entrega valida las lecturas de las vistas administrativas, salud de primaria/replica, login y rechazos anonimos.

Validacion de cierre completada en CI 49837383629 y en la PC con version 2026-12-16.1. Produce codigo/reportes y una imagen API lista para importar con checksum. La imagen evita consultar el SDK de Microsoft desde la PC al actualizar una instalacion existente.

## Instalacion existente

Conservar .env, secretos y volumenes. Colocar docker-local.tgz y docker-local.tgz.sha256 del artefacto de imagen en paquete-ci/ de la implementacion. Ejecutar scripts/cargar-imagen-ci.cmd: verifica checksum y version, carga la imagen, reanuda sin build ni pull y comprueba salud, login y las lecturas administrativas. Despues usar scripts/reanudar-retro.cmd para encender; iniciar-retro.cmd se reserva para compilar codigo nuevo.

La imagen API no incluye la BD, llaves RSA/SSO, .env ni datos del usuario. Para una instalacion nueva hay que preparar la configuracion y disponer de PostgreSQL; no reutilizar credenciales de otra PC.

## Cierre pendiente de terceros

Se conserva la aceptacion de los 32 requisitos como pendiente de Silerio. Faltan responsables, UUID de personal reales, acuerdos de roles, URLs HTTPS y clientes SSO; compatibilidad CE; aislamiento RLS; revocacion en consumidores; contrato de eventos QX; integraciones FAR y copia externa de respaldos con RPO/RTO. El acceso privado de cuatro personas requiere identidades y politica efectiva verificadas. No se declara el hospital completo integrado ni certificado.

Evidencia: https://github.com/zS-Nexus/Hospital-Index/actions/runs/49837383629 . Ver validacion-local.json para la comprobacion de la PC; CIERRE_LOCAL_2026-12-16.md resume los acuerdos externos pendientes.
