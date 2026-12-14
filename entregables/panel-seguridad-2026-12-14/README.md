# Centro de control de Seguridad · 14 de diciembre de 2026

Propuesta de implementación sobre la fuente fija `d5b78275b19212cdd0fac759dc00d05ce9090915`, con la retro de UUID/BD y el panel administrativo. **La repo del profesor permanece en solo lectura.**

Incluye trece vistas, catálogo de once módulos/cuarenta roles, configuración idempotente de dieciséis permisos administrativos SEG, gestión de usuarios y roles mediante altas, registro de aplicaciones SSO, matriz de permisos, revocación de sesiones, bitácora, incidentes y reporte JSON, requisitos y guías versionadas.

El usuario de la demo y sus credenciales actuales se conservan. El paquete no contiene `.env`, llaves, tokens ni una copia de la BD del equipo. No se agregan cuentas de compañeros ni aplicaciones con URLs inventadas. El acceso efectivo de administración exige SEG_ADMIN y no se amplían privilegios clínicos.

- [Funciones, uso y límites](FUNCIONES-Y-ALCANCE.md)
- [Patch completo](panel-seguridad.patch)
- [Validación del panel y Docker](https://github.com/zS-Nexus/Hospital-Index/actions/workflows/panel-seguridad.yml)

## En la PC preparada

```powershell
& 'C:\workspace\SILERIO-Seguridad-implementacion\scripts\iniciar-retro.cmd'
```

Reconstruye la API con las pantallas nuevas, conserva volúmenes, configura el catálogo administrativo y ejecuta comprobaciones. API predeterminada: http://127.0.0.1:18080 . Primaria 15433; réplica 15434. No ejecutar `down -v`.

## Para revisar en otro clon

```powershell
git -c core.autocrlf=false clone https://github.com/ITD-CoordinacionCC/TAIH_Seguridad.git seguridad-panel
cd seguridad-panel
git checkout --detach d5b78275b19212cdd0fac759dc00d05ce9090915
git switch -c trabajo-local/panel-seguridad
git remote set-url --push origin DISABLED_READ_ONLY
git apply --check RUTA-AL-PAQUETE/panel-seguridad.patch
git apply RUTA-AL-PAQUETE/panel-seguridad.patch
```

Se necesita PowerShell 7 y Docker. El lanzador `.cmd` usa PowerShell 7 instalado en Program Files o la copia portátil preparada en esta PC. En otras máquinas se puede ejecutar directamente `scripts/preparar-retro-local.ps1 -Iniciar`, `scripts/configurar-panel-local.ps1` y `scripts/probar-demo-retro.ps1` con PowerShell 7.

## Evidencia y pendientes

Se verificaron manualmente las trece vistas en navegador contra la BD local. La batería local pasó 62 pruebas unitarias y 26 de integración; las tres pruebas de interfaz comprueban separación por rol, respuestas tardías tras logout y renderizado como texto. La última revisión del reporte se valida además en GitHub porque Windows Application Control bloqueó la carga local del ensamblado de pruebas actualizado. Consultar el resultado del workflow, no asumir éxito por este documento.

Falta acordar URLs/clientes reales, permisos clínicos, UUID definitivos e integración con los demás módulos. No se presentan los 32 requisitos como aceptados ni se certifica seguridad productiva completa. Ver las limitaciones detalladas en el documento de alcance.

## Validación completada

[Workflow 49304727020 aprobado](https://github.com/zS-Nexus/Hospital-Index/actions/runs/49304727020): 91 pruebas (3 de interfaz, 62 unitarias y 26 de integración), Docker y catálogo inicial verificados. El contenedor local existente debe reconstruirse con el lanzador para mostrar las pantallas nuevas.
