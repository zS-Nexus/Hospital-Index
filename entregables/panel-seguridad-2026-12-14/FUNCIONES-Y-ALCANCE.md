# Centro de control de Seguridad

El panel amplía la pantalla de login sin modificar la repo del profesor. La copia incorpora la revisión de `features/develop` hasta `d5b78275b19212cdd0fac759dc00d05ce9090915`, junto con la propuesta local de catálogo UUID y Docker.

## Operaciones disponibles

| Vista | Operaciones conectadas a la API |
| --- | --- |
| Centro de control | Usuarios, roles, permisos, clientes, sesiones, incidentes y eventos de 24 h; salud primaria/réplica |
| Proyecto completo · Spider | Consulta remota de diez repos, ramas, SHA, estado e indexedAt; cache de un minuto, error visible si no se puede consultar |
| Módulos | Once módulos con UUID y conteo de roles |
| Usuarios | Consulta paginada, creación, reemplazo de roles, activar/desactivar y restablecer contraseña; UUID de personal confirmado |
| Roles | Consulta y creación por módulo |
| Matriz | Crear permisos y reemplazar su asignación a un rol del mismo módulo |
| Aplicaciones | Registrar clientes públicos/confidenciales y rotar secretos con aviso explícito |
| Sesiones | Consulta paginada y revocación de la sesión central |
| Bitácora | Consulta por actor, módulo y acción, con paginación |
| Incidentes | Registro manual, consulta, cierre y exportación JSON con límite visible de 1000 registros |
| Hallazgos y pruebas | Registrar hallazgos por vulnerabilidad, resolverlos y registrar resultados manuales con evidencia; no ejecuta ataques ni carga |
| Riesgos de Seguridad | Los 23 riesgos aportados, controles observados y pendientes; Back attack por aclarar y punto 24 sin definir |
| Requisitos | 32 entradas, búsqueda y referencia al commit histórico de evidencia |
| Contratos y guías | Contrato de integración, guía para consumidores y retro de UUID/BD |
| Plan de integración | Pendientes y conexiones versionadas entre equipos |

La administración exige `SEG_ADMIN` en el servidor. Los otros usuarios conservan su portal de aplicaciones; no reciben datos administrativos. El token solo vive en memoria y se borra al salir. Las respuestas tardías no repueblan el panel después del cierre de sesión y el contenido se inserta como texto, sin HTML arbitrario.

## Configuración inicial

La inicialización crea idempotentemente dieciséis permisos administrativos de SEG y los documenta en el rol SEG_ADMIN, que ya dispone de acceso administrativo. No crea usuarios, aplicaciones externas ni permisos clínicos. No sobrescribe permisos existentes ni elimina asignaciones previas.

La matriz no sustituye la autorización de cada consumidor. Los endpoints administrativos se protegen por SEG_ADMIN; los otros equipos deben acordar y aplicar sus políticas por recurso/acción.

```powershell
& 'C:\workspace\SILERIO-Seguridad-implementacion\scripts\iniciar-retro.cmd'
```

El lanzador reconstruye la API, espera su salud, configura el catálogo administrativo y comprueba login, UUID, cookie SSO y disponibilidad del panel. Conserva los volúmenes y las credenciales actuales. Puertos predeterminados: API 18080, primaria 15433 y réplica 15434, publicados solo en loopback.

## Límites que requieren coordinación

- Los UUID iniciales del catálogo siguen siendo propuesta hasta ratificarse entre equipos.
- Falta registrar las URLs de inicio/retorno/cierre y los clientes reales de los consumidores. No se inventan URLs ni identidades de compañeros.
- La administración permite modificar roles, activar/desactivar y restablecer contraseñas. Impide desactivar la cuenta propia o retirar su acceso administrativo y protege al último administrador activo con una transacción serializada. No implementa recuperación de contraseña por correo ni MFA.
- SEG consulta el estado y roles actuales de la persona en la primaria en cada petición JWT. Desactivar una cuenta o cambiar sus roles rechaza su token anterior en SEG. Los consumidores externos deben aplicar su propia política de revocación. Restablecer la contraseña revoca sesiones SSO pero no invalida por sí solo JWT ya emitidos.
- Revocar una sesión central no invalida automáticamente los JWT ya emitidos en otros módulos.
- Los permisos clínicos por rol, la integración efectiva con cada equipo y el consumidor de bitácora de Quirófano requieren trabajo y evidencia adicionales.
- El visor de documentos conserva una versión por SHA. La nueva vista Proyecto completo consulta el índice remoto de Spider, con cache máximo de un minuto y antigüedad por fuente. No ejecuta las aplicaciones clínicas ni acredita que un módulo esté listo por tener un commit.
- Las pruebas aprobadas no certifican todos los casos de uso, ausencia de vulnerabilidades, despliegue productivo ni aceptación por el profesor.

Los formularios y reportes están destinados a información técnica. No introducir pacientes, contraseñas ni tokens en descripciones o bitácoras. Los secretos de cliente se muestran una sola vez y no se guardan en el navegador.
