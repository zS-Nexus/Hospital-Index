# Entrega operativa de Seguridad — 14 de diciembre de 2026

Propuesta sobre el commit `d5b78275b19212cdd0fac759dc00d05ce9090915` de `ITD-CoordinacionCC/TAIH_Seguridad`. Las repos del profesor y de los equipos se consultan en modo de solo lectura. Los cambios se entregan únicamente en Hospital-Index y en la copia local autorizada.

## Qué contiene

- Centro de control con quince vistas: resumen, proyecto completo desde Spider, módulos, usuarios, roles, permisos, aplicaciones SSO, sesiones, bitácora, incidentes, hallazgos/pruebas, riesgos, requisitos, contratos y coordinación.
- Alta de cuentas, edición de roles, activar/desactivar y restablecer contraseña; protección de la cuenta propia y último administrador activo.
- Consulta del estado y roles actuales al validar tokens de personas en SEG. No promete revocación instantánea en consumidores externos.
- Registro y resolución de hallazgos por vulnerabilidad; resultados manuales con evidencia y origen explícito. No ejecuta ataques.
- Catálogo de once módulos UUID, cuarenta roles iniciales, dieciséis permisos administrativos, migraciones de PostgreSQL 16 y primaria/réplica.
- Treinta y dos requisitos documentados y guías de contratos/SSO versionadas.

Consultar [funciones, límites y operaciones](FUNCIONES-Y-ALCANCE.md). La BD inicia con datos técnicos y administrador local; no se inventan pacientes, trabajadores ni aplicaciones externas.

## Aplicar en una copia independiente

```powershell
git clone https://github.com/ITD-CoordinacionCC/TAIH_Seguridad.git Seguridad-Entrega
Set-Location Seguridad-Entrega
git checkout --detach d5b78275b19212cdd0fac759dc00d05ce9090915
git remote set-url --push origin DISABLED_READ_ONLY
git apply --check ..\panel-seguridad.patch
git apply ..\panel-seguridad.patch
```

El patch debe descargarse de esta carpeta y colocarse junto a Seguridad-Entrega antes de aplicar. Se requiere Git, Docker y PowerShell 7. Leer el README y scripts del resultado. En la copia de trabajo ya preparada en la PC:

```powershell
& 'C:\workspace\SILERIO-Seguridad-implementacion\scripts\iniciar-retro.cmd'
```

El lanzador reconstruye la imagen, conserva los volúmenes y verifica la versión `2026-12-14.3`. Abrir la URL local indicada por el script; por defecto http://127.0.0.1:18080/. Las credenciales y claves locales no se publican en este entregable.

## Comprobación reproducible

El workflow [Validar panel de Seguridad](https://github.com/zS-Nexus/Hospital-Index/actions/workflows/panel-seguridad.yml) clona el SHA anterior en un entorno aislado, aplica este patch, compara JavaScript compilado con el entregado, ejecuta pruebas de interfaz/API/PostgreSQL y construye Docker. Revisar siempre la ejecución del commit que contiene el patch que se descargó.

## Antes de declarar integración completa

1. Comprobar la imagen nueva en la PC y probar los flujos con datos sintéticos.
2. Ratificar el catálogo UUID y aclarar «ID para consultas oculto».
3. Confirmar UUID de personal, responsables, URLs, clientes y permisos de cada equipo.
4. Ejecutar cada aplicación consumidora y comprobar SSO, contratos y autorización de extremo a extremo.
5. Revisar los 23 riesgos transcritos en el catálogo y resolver sus pendientes. «Back attack» requiere definición y el punto 24 no tiene descripción.
6. Registrar evidencia de SQL injection, XSS, CSRF, rate limiting y pruebas de carga autorizadas. Un registro manual no es una prueba ejecutada por Spider.

El portal muestra el estado del proyecto indexado; para operar módulos clínicos deben estar desplegados y conectados. No se declara entrega productiva ni aceptación total del profesor.
