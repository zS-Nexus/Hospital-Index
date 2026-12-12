# Retro de Silerio: ejecución local y estándares de Seguridad

Base de lectura: `ITD-CoordinacionCC/TAIH_Seguridad`, rama `features/develop`, commit `6d83c5f070c0d973a207b75400f3b4b4a6f486fb`.
Esta es una propuesta implementada en una rama local separada. No modifica la repo del profesor.

## Lectura de la retro

La captura pide ejecución local desde clones, UUID por módulo, tabla con nombre y UUID de módulo y estandarizar BD, solicitudes, cuerpos, respuestas, JWT y SSO. Menciona revisión el lunes a las 09:00; falta confirmar la fecha calendario y zona horaria con el equipo. No se publican números telefónicos ni conversaciones completas.

«ID para consultas oculto» es ambiguo: esta propuesta usa UUID como identificador público y conserva códigos de módulo. No agrega un ID numérico sin confirmación. UUID no sustituye autorización: el nuevo endpoint filtra según los claims del usuario.

## Cambios implementados

| Elemento | Comportamiento |
| --- | --- |
| `seguridad.modulo` | UUID PK, código único y nombre; once módulos con UUID estables propuestos |
| Roles, permisos y aplicaciones | FK de su código de módulo hacia el catálogo; borrado restringido |
| `GET /api/catalogos/modulos` | Autenticado; SEG_ADMIN ve todos, otros usuarios ven solo sus módulos |
| Contrato nuevo | `data[]` con `type=modulos`, `id` UUID y `attributes.codigo/nombre` |
| Rutas y JWT actuales | Se preservan `/api/modulos/{modulo}`, claims, audiencia, emisor y firma |
| BD local | Se reutilizan migraciones, primaria, réplica y Dockerfile de la fuente |
| Semilla | 40 roles de catálogo, idempotente; no asigna permisos ni roles a personas |
| Cookies SSO en Docker | Directorio de claves Data Protection en volumen dedicado, fuera del filesystem de solo lectura |
| Pruebas Docker | PostgreSQL 16 aislado, sin puertos publicados y sin datos reales |

Los once UUID iniciales son propuesta de coordinación. Deben ratificarse antes de adoptarse entre módulos. No se crean pacientes, empleados reales ni clientes SSO externos; el bootstrap de la demo usa identidad sintética.

## Reglas de BD

- Nombres `snake_case`, esquema `seguridad`, UUID para identidades, UTC para instantes y claves foráneas para relaciones.
- El código SEG/URG/etc. sigue siendo el valor del claim `modulo`. No se cambia a UUID en tokens existentes.
- Catálogo: `uuid uuid NOT NULL`, `codigo varchar(10) NOT NULL UNIQUE`, `nombre varchar(120) NOT NULL`.
- Ninguna migración elimina o reasigna usuarios/roles existentes. Si hay un módulo fuera del catálogo, la FK bloquea la migración; resolver con el equipo antes de aplicarla.
- No enlazar físicamente bases externas con FKs entre módulos. Mantener referencias por UUID y validarlas mediante contratos.
- La migración completa y el snapshot EF deben corresponder al mismo modelo; no ejecutar solo `sql/hospital_seguridad.sql`, que en la fuente cubre únicamente el inicio histórico.
- Las migraciones se ejecutan con cuenta de despliegue. `seguridad_app` conserva su rol de ejecución; no darle permisos DDL.

## Contratos HTTP

| Caso | Regla |
| --- | --- |
| Catálogo nuevo | JSON UTF-8; UUID público en `data[].id`, código/nombre en `attributes` |
| Errores API propios | Se conserva `errors[]` con `code`, `title`, `detail`, `status` |
| OAuth `/connect/token` | Se preserva formato OAuth y formulario `application/x-www-form-urlencoded`; no envolverlo como una respuesta API normal |
| JWT | RS256, issuer `hospital-seguridad`, audience `hospital-api`, 3600 s; validar firma, exp y permisos |
| SSO | Authorization Code + PKCE S256, redirect URI exacta, códigos de un solo uso |
| Sesión | Logout central no acredita revocación inmediata de todo JWT emitido a consumidores |
| Bitácora | No registrar contraseñas, secretos, JWT ni datos clínicos; mantener origen derivado del servicio autenticado |

La documentación y las pruebas del upstream siguen siendo la referencia para login, SSO y bitácora. No se anuncia conformidad OIDC completa ni integración de otros equipos por compilar o detectar un commit.

## Preparar y arrancar Docker

Desde esta copia, PowerShell 7:

```powershell
./scripts/preparar-retro-local.ps1
./scripts/preparar-retro-local.ps1 -Iniciar
```

La primera orden crea `.env` y la llave privada local si faltan, y valida Compose sin imprimir secretos. La segunda comprueba acceso al motor, arranca el proyecto aislado `silerio-seguridad-retro` y verifica BD y salud API. Con `-SoloBD` arranca primaria y réplica.

Puertos de la fuente: API `127.0.0.1:8080`, primaria `127.0.0.1:5433`, réplica `127.0.0.1:5434`. Si están ocupados, detener el arranque y coordinar puertos; no detener contenedores ajenos. Credenciales únicamente en `.env`, no en chats ni archivos versionados.

```powershell
./scripts/probar-retro-docker.ps1
docker compose -p silerio-seguridad-retro ps
docker compose -p silerio-seguridad-retro exec -T db-primaria psql -U postgres -d hospital_seguridad -c 'SELECT uuid,codigo,nombre FROM seguridad.modulo ORDER BY codigo;'
docker compose -p silerio-seguridad-retro exec -T db-replica psql -U postgres -d hospital_seguridad -c 'SELECT pg_is_in_recovery();'
```

No usar `down -v`: eliminaría datos. Los scripts `docker-entrypoint-initdb.d` solo corren con volumen vacío; con volumen existente aplicar el script idempotente como migración antes de arrancar la API. Hacer respaldo y revisar códigos no catalogados previamente.

La semilla `sql/semilla-roles-retro.sql` puede repetirse: conserva los UUID y nombres de roles que ya existan. El catálogo de módulos sí mantiene los UUID de la migración. Las claves de cookie del volumen `sso-claves` deben conservarse entre reinicios. Este volumen local no sustituye cifrado en reposo y gestión de claves de un despliegue productivo; coordinar certificado/KMS y respaldo antes de exponerlo fuera del equipo.

## Qué falta acordar

1. Ratificar UUID por módulo y significado exacto de «ID oculto».
2. Confirmar responsables, direcciones locales, URIs SSO y clientes de servicio.
3. Ejecutar pruebas entre Seguridad y al menos un consumidor real con usuarios de prueba.
4. Completar permisos por recurso/acción; un rol existente no demuestra su autorización efectiva.
5. Revisar consumidor de bitácora de Quirófano, HTTPS del entorno compartido y estrategia de revocación.

Referencias técnicas: https://learn.microsoft.com/en-us/ef/core/managing-schemas/migrations/applying y https://docs.docker.com/compose/how-tos/startup-order/ .
