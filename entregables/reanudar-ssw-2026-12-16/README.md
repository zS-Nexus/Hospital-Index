# Reanudar SSW sin consultar registros

Para una instalacion existente con imagen, .env y llave RSA presentes:

```powershell
& 'C:\workspace\SILERIO-Seguridad-implementacion\scripts\reanudar-retro.cmd'
```

Usa `docker compose up --no-build --pull never --wait` y comprueba salud, login y catalogo. No incorpora cambios de codigo; para compilar codigo nuevo se conserva iniciar-retro.cmd. Los datos de Spider se actualizan en linea al consultar Proyecto completo / Spider.

Se probaron tres escenarios con Docker simulado: reanudar sin build ni pull, rechazar imagen ausente y rechazar configuracion ausente sin regenerar credenciales. La API en ejecucion se comprobo saludable el 16 de diciembre de 2026, junto con primaria/replica, login, datos de once repos, 99 ramas y 40 tareas. No se pudo ejecutar Docker directamente desde la sesion del asistente por permisos del servicio.

El parche es incremental sobre la propuesta local 3c971724cc0865c08f3c0c41144971f2037a92f0 (entrega integral mas preparacion de acceso privado). No modifica repos institucionales. La base anterior se conserva en entregables/seguridad-integral-2026-12-15 y la preparacion en entregables/acceso-privado-equipo-2026-12-15.
