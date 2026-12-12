# Seguridad: retro, base de datos y propuesta de implementación

Preparado el 12 de diciembre de 2026. **No se modificó la repo del profesor.**

## Resultado comprobado localmente

- Compilación .NET 10 y **71 pruebas aprobadas: 50 unitarias y 21 de integración, ninguna omitida**.
- PostgreSQL 18.6 aislado: base demo `hospital_seguridad_retro`, once módulos con UUID, cuarenta roles y cuatro migraciones. Sin usuarios reales.
- Migraciones y semilla aplicadas dos veces sin duplicar registros; modelo EF y snapshot sin cambios pendientes.
- Catálogo HTTP autenticado, filtrado por módulo, rechazo 400 de códigos desconocidos, integridad FK, login/JWKS, SSO/PKCE y bitácora cubiertos por las pruebas.
- Compose de desarrollo y Compose de pruebas válidos. Scripts PowerShell analizados sin errores de sintaxis.

La sesión local no tiene permiso para acceder al motor Docker (`dockerDesktopLinuxEngine`); no se anuncia un despliegue Docker local completado. El workflow **Validar propuesta Seguridad** ejecuta las pruebas con PostgreSQL 16 y el arranque Docker en un runner separado. Consultar el resultado real en [Actions](https://github.com/zS-Nexus/Hospital-Index/actions/workflows/seguridad-retro.yml).

## Qué incluye

| Archivo | Uso |
| --- | --- |
| [seguridad-retro.patch](seguridad-retro.patch) | Cambios completos sobre el commit base: entidad, migración EF, endpoint, Docker, scripts y pruebas |
| [CONTRATO-Y-BD.md](CONTRATO-Y-BD.md) | Decisiones, alcance, contratos y arranque |
| [hospital_seguridad_migrations.sql](hospital_seguridad_migrations.sql) | Esquema completo idempotente, generado por EF Core |
| [semilla-roles-retro.sql](semilla-roles-retro.sql) | Catálogo de cuarenta roles; no asigna usuarios ni permisos |

## Revisar sin tocar la repo del profesor

Usar un clon separado y el SHA exacto `6d83c5f070c0d973a207b75400f3b4b4a6f486fb`:

```powershell
git -c core.autocrlf=false clone https://github.com/ITD-CoordinacionCC/TAIH_Seguridad.git seguridad-retro
cd seguridad-retro
git checkout --detach 6d83c5f070c0d973a207b75400f3b4b4a6f486fb
git switch -c trabajo-local/retro-modulos-uuid
git remote set-url --push origin DISABLED_READ_ONLY
git apply --check RUTA-AL-ARCHIVO/seguridad-retro.patch
git apply RUTA-AL-ARCHIVO/seguridad-retro.patch
./scripts/preparar-retro-local.ps1 -Iniciar
./scripts/probar-demo-retro.ps1
```

`RUTA-AL-ARCHIVO` debe apuntar al patch descargado o al clon de Hospital-Index. No aplicar sobre una base distinta ni forzar conflictos. La revisión y adopción por el equipo siguen pendientes. Los UUID iniciales son propuesta y «ID interno oculto» requiere confirmar si Silerio exige un número interno adicional.

Los scripts generan secretos de demo solo en `.env` y `secretos/`, excluidos de git; no subirlos ni pegarlos en el chat. La identidad bootstrap es ficticia. El proyecto Docker se llama `silerio-seguridad-retro`, con volúmenes propios; no usar `down -v`.

## Siguiente trabajo de equipo

Ratificar UUID por módulo, permisos por recurso/acción y clientes/URIs SSO. Probar con consumidores reales y revisar recolección de bitácora de Quirófano. La aprobación de estas pruebas no certifica todos los requisitos ni los módulos de otros equipos.
