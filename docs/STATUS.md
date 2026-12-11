# Estado observado de SILERIO

Generado: 2026-12-11T08:24:56.071Z. Cada repo conserva su fecha de consulta.

## Repositorios

| Módulo | Consulta | Estado | Ramas |
| --- | --- | --- | --- |
| Seguridad informática | sin consulta exitosa | pendiente |  |
| Almacén | sin consulta exitosa | pendiente |  |
| Consulta externa | sin consulta exitosa | pendiente |  |
| Expediente clínico | sin consulta exitosa | pendiente |  |
| Farmacia | sin consulta exitosa | pendiente |  |
| Imagenología | sin consulta exitosa | pendiente |  |
| Piso hospitalario | sin consulta exitosa | pendiente |  |
| Quirófano | sin consulta exitosa | pendiente |  |
| Trabajo social | sin consulta exitosa | pendiente |  |
| Urgencias | sin consulta exitosa | pendiente |  |

Repos registradas: 10/10 equipos esperados. No se infiere el avance de equipos no registrados.

## Requisitos de seguridad

- SEG-DOC-CU01: Autenticar usuario. Estado: documentado_sin_verificar.
- SEG-DOC-CU02: Emitir token. Estado: documentado_sin_verificar.
- SEG-DOC-CU03: Validar sesión y firma del JWT. Estado: documentado_sin_verificar.
- SEG-DOC-CU04: Validar expiración y renovar token. Estado: documentado_sin_verificar.
- SEG-DOC-CU05: Cerrar sesión y revocar token. Estado: documentado_sin_verificar.
- SEG-DOC-CU06-CATALOGO: Administrar catálogo de roles y permisos por módulo y usuario. Estado: documentado_sin_verificar.
- SEG-DOC-CU06-ALTA-USUARIO: Alta de usuario. Estado: documentado_sin_verificar.
- SEG-DOC-CU07: Asignar rol a usuario. Estado: documentado_sin_verificar.
- SEG-DOC-CU08: Modificar rol de usuario. Estado: documentado_sin_verificar.
- SEG-DOC-CU09: Consultar usuarios y roles por departamento. Estado: documentado_sin_verificar.
- SEG-DOC-CU10: Evaluar autorización según rol. Estado: documentado_sin_verificar.
- SEG-DOC-CU11: Detectar y bloquear acceso no autorizado. Estado: documentado_sin_verificar.
- SEG-DOC-CU12: Registrar errores o fallos no controlados. Estado: documentado_sin_verificar.
- SEG-DOC-CU13: Detectar y alertar comportamientos anómalos. Estado: documentado_sin_verificar.
- SEG-DOC-CU14: Detectar y bloquear SQL injection. Estado: documentado_sin_verificar.
- SEG-DOC-CU15: Prevenir XSS en HTML. Estado: documentado_sin_verificar.
- SEG-DOC-CU16: Prevenir XSS en TypeScript. Estado: documentado_sin_verificar.
- SEG-DOC-CU17: Prevenir CSRF y robo de sesión. Estado: documentado_sin_verificar.
- SEG-DOC-CU18: Prevenir navegación forzada y acceso indebido. Estado: documentado_sin_verificar.
- SEG-DOC-CU19: Ajustes preventivos frente a DDoS. Estado: documentado_sin_verificar.
- SEG-DOC-CU20: Pruebas de SQL injection. Estado: documentado_sin_verificar.
- SEG-DOC-CU21: Pruebas de XSS. Estado: documentado_sin_verificar.
- SEG-DOC-CU22: Pruebas de CSRF. Estado: documentado_sin_verificar.
- SEG-DOC-CU23: Pruebas de control de acceso. Estado: documentado_sin_verificar.
- SEG-DOC-CU25: Registrar actividades de usuario durante la sesión. Estado: documentado_sin_verificar.
- SEG-DOC-CU26: Consultar bitácora por usuario y módulo. Estado: documentado_sin_verificar.
- SEG-DOC-CU27: Generar reportes de incidentes. Estado: documentado_sin_verificar.
- SEG-DOC-CU28: Consultar y visualizar reportes. Estado: documentado_sin_verificar.
- SEG-DOC-CU29: Exportar reportes de incidentes. Estado: documentado_sin_verificar.
- SEG-DOC-CU30: Registrar actividades internas de seguridad. Estado: documentado_sin_verificar.
- SEG-DOC-CU31: Consultar logs del módulo de seguridad. Estado: documentado_sin_verificar.
- SEG-DOC-CU32: Verificar integridad y salud del módulo. Estado: documentado_sin_verificar.

## Pendientes de coordinación

- SP-001 [P0; resuelto] Habilitar escritura en Hospital-Index y publicar la base probada. Responsable: por asignar. Se confirmó push=true con la conexión zS-Nexus. Solo Hospital-Index admite escritura; fuentes ITD de solo lectura.
- SP-002 [P0; parcial] Confirmar responsables y localizar la repo de Banco de Sangre. Responsable: por asignar. Diez repos públicas registradas; responsables por confirmar. El contrato enumera once módulos.
- SP-003 [P0; pendiente] Activar sincronización de 10 minutos y revisar primera ejecución. Responsable: por asignar. Requiere subir el workflow y permitir Actions; el horario puede retrasarse.
- SP-004 [P1; pendiente] Activar GitHub Pages para el tablero de lectura. Responsable: por asignar. La aplicación estática queda preparada; el despliegue requiere configuración de la repo.
- SP-005 [P0; resuelto] Leer el Google Doc y extraer los dos ZIP. Responsable: por asignar. Se leyeron el documento exportado y los dos ZIP. Se excluyeron datos personales de las conversaciones.
- SEG-001 [P0; propuesto] Acordar contrato de identidad, sesión y errores con todos los equipos. Responsable: por asignar. Definir emisor, audiencia, claves, roles, departamentos, renovación, revocación y códigos de respuesta.
- SEG-002 [P0; propuesto] Acordar matriz de roles, permisos y recursos por módulo. Responsable: por asignar. Cada equipo confirma sus recursos y acciones; seguridad consolida las reglas.
- SEG-003 [P0; revisado] Investigar CI fallido y ejecutar pruebas sobre el commit actual. Responsable: por asignar. Hay versiones nuevas posteriores a 640758d; el indexador consulta CI por SHA sin heredar resultados de commits anteriores.
- SEG-004 [P1; propuesto] Definir contrato de eventos de auditoría y tratamiento de fallos. Responsable: por asignar. Acordar campos mínimos y cómo evitar que auditoría interrumpa módulos clínicos; nunca almacenar tokens o datos de pacientes en Spider.
- SEG-005 [P1; propuesto] Precisar los 21 casos de uso con criterios de aceptación. Responsable: por asignar. El Google Doc actual contiene 32 entradas, dos CU6 y ningún CU24; se conservan 21 casos del PDF como referencia histórica.
- SEG-006 [P1; propuesto] Crear plan de pruebas de seguridad en entorno autorizado. Responsable: por asignar. SQL injection, XSS, CSRF, permisos, expiración de sesión y límites de peticiones; no ejecutar carga ni ataques desde Spider.
- SP-006 [P2; propuesto] Añadir API autenticada o MCP para consultas desde chats. Responsable: por asignar. La V0.1 ofrece JSON y contexto copiable. No incluye un servidor MCP ni chat IA integrado.
- SEG-007 [P0; actualizado_por_contrato] Resolver catálogo de 34 roles frente a 38 entradas del documento. Responsable: por asignar. Se toma como referencia el contrato v1.3 publicado: 40 roles en 11 módulos. No se realizaron altas de roles.
- SEG-008 [P0; revisado] Validar SSO y cierre de sesión central con consumidores. Responsable: por asignar. SSO y cierre central añadidos. Refresh_token no está previsto en v1.3; verificar alcance real de revocación de JWT externos.
- SEG-009 [P0; pendiente] Integrar recolección de bitácora de Quirófano. Responsable: por asignar. El README declara GET /api/externa/v1/bitacora-accesos en Quirófano y consumidor en WebJobs todavía pendiente; validar con el equipo.
- SEG-010 [P0; pendiente] Probar flujo SSO entre Seguridad y un módulo consumidor. Responsable: por asignar. Registrar aplicación y URIs exactas; verificar autorización de módulo, PKCE, cierre y resultado con datos de prueba.

## Alcance

Se indexan ramas, rutas, SHA, issues, PR y últimas ejecuciones de Actions. No se ejecuta código externo, no se hacen ataques, no se capturan logs clínicos y no se certifica funcionalidad a partir de un commit. La lectura documental conserva su propia fecha y las discrepancias entre versiones.

## Roles según contrato de referencia

40 roles en 11 módulos según https://github.com/ITD-CoordinacionCC/TAIH_Seguridad/blob/69fd1b2f2342249f807adb0ddc89a5e52ea045ea/docs/INTEGRACION_SEGURIDAD.md. No se han asignado usuarios ni permisos.
