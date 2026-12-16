# Estado observado de SILERIO

Generado: 2026-12-16T16:48:25.776Z. Cada repo conserva su fecha de consulta.

## Repositorios

| Módulo | Consulta | Estado | Ramas |
| --- | --- | --- | --- |
| Seguridad informática | 2026-12-16T16:48:25.776Z | ok | features/develop: d5b7827; features/staging: dab695d; main: dab695d |
| Almacén | 2026-12-16T16:48:25.776Z | ok | develop: e9972e1; feature/frontend-bandejas-almacen: e08e034; feature/recepcion-inventario-fisico: 63ba6f3; features/base-datos-almacen: bf64c33; features/estructura-almacen: 285673a; features/solicitudes-surtimiento-farmacia: d7d6b16; integration/recepcion-surtimiento-v2: 4178ee6; main: 8b7ed52; reabasto-auditoria-y-capacidad: e5319a0; stagging: 8b7ed52; workflows: fa70962 |
| Consulta externa | 2026-12-16T16:48:25.776Z | ok | develop: 56e4f08; main: 1e296e4; staging: 56e4f08 |
| Expediente clínico | 2026-12-16T16:48:25.776Z | ok | develop: 0b3c2f7; features/workflows: d24b718; main: 1a5c823; staging: 0b3c2f7 |
| Farmacia | 2026-12-16T16:48:25.776Z | ok | chore/dependencias-en-estado-servicios: 3808218; chore/ejemplos-todos-los-perfiles: edaede2; develop: 0365bc6; docs/completar-documentacion: 47d51da; feature/angelornelas16: e636ced; feature/bolstalex: 1b4b815; feature/22041153ems: 08ef165; main: 6416cec; staging: 415fcaf; workflows: 667e2d3 |
| Imagenología | 2026-12-16T16:48:25.776Z | ok | develop: d8cd2ca; features/workflows: fd9f87d; main: 55c6469; staging: 55c6469 |
| Piso hospitalario | 2026-12-16T16:48:25.776Z | ok | develop: f187e39; feature/agenda-medico: d407134; feature/almacen-fallas: 06bf01b; feature/atencion-clinica: a40b78c; feature/banco-sangre-openapi: 7bf80e6; feature/base-de-datos: cd90e14; feature/clave-origen-quirofano: ac0179f; feature/codigo-hos-expediente: 7e5b0ad; feature/consulta-externa-citas: c757a5c; feature/docker: 7510148; feature/endpoints-ph: fa02dba; feature/estructura-base: dffc906; feature/farmacia-unidosis: 35067c1; feature/formato-almacen: 06a665e; feature/formato-farmacia: f5e1a64; feature/imagenologia-hos: 50570e2; feature/interfaz-angular: c8772c9; feature/pedidos-modulos: 24991f9; feature/pedidos-todos-modulos: 015820a; feature/pruebas: 857783a; feature/recepcion-sangre: 9e27a3c; feature/roles-seguridad: 967cec8; feature/token-por-modulo: 345a14a; feature/token-seguridad: 68a48a7; main: a653be9; staging: a653be9; workflows: 64a2eb4 |
| Quirófano | 2026-12-16T16:48:25.776Z | ok | develop: 8dd55e4; features/workflows: c6ec487; main: 15a0a11; staging: 15a0a11 |
| Trabajo social | 2026-12-16T16:48:25.776Z | ok | develop: 6e09c65; feature/api-base: 681670c; feature/atencion-egreso: 0c34469; feature/base-datos: fdba1ff; feature/frontend-trabajo-social: 0f262d2; feature/integracion-modulos-docker: e80432a; feature/integracion-piso-seguridad: 5ba42d5; feature/recursos-humanos-integracion: 13804ba; fix/quirofano-tokens-seguridad: 709b436; main: 05c8035; stagging: 05c8035; workflows: 46b56c3 |
| Urgencias | 2026-12-16T16:48:25.776Z | ok | develop: 8eb5ff0; features/workflows: 8b24c00; main: 8b24c00; staging: 8b24c00; workflows: 8b24c00 |
| Banco de Sangre | 2026-12-16T16:48:25.776Z | ok | develop: 3e43f0f; feature/docker-api-banco-sangre: 5b96294; feature/fase1-banco-sangre: 2e166ff; feature/fase2-banco-sangre: 350d67f; feature/fase3-banco-sangre: 1216cca; feature/fase4-banco-sangre: 1c0ad62; feature/fase5-banco-sangre: 99636c1; feature/frontend-banco-sangre: 2a3827c; feature/integracion-seg-banco-sangre: 60af779; integracion/cierre-banco-sangre: 4599198; integracion/frontend-api: 6f184af; main: 668d2b6; stagging: 668d2b6; workflows: a19671b |

Repos registradas: 11. Módulos esperados: 11. Equipos informados: 10; sus asignaciones a módulos están por confirmar. No se infiere avance por contar repos.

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
- SP-002 [P0; parcial] Confirmar responsables de los once modulos. Responsable: por asignar. Banco de Sangre localizado en TAHI_BancoSangre. Once repos de modulos registradas; asignacion de diez equipos y responsables pendiente.
- SP-003 [P0; resuelto] Activar sincronización de 10 minutos y revisar primera ejecución. Responsable: por asignar. Primera ejecución 48744880270 completada: diez fuentes con estado ok. Cron cada diez minutos configurado; GitHub puede retrasarlo.
- SP-004 [P1; resuelto] Activar GitHub Pages para el tablero de lectura. Responsable: por asignar. Pages configurado con GitHub Actions. Despliegue 48745000379 completado y tablero verificado en https://zs-nexus.github.io/Hospital-Index/.
- SP-005 [P0; resuelto] Leer el Google Doc y extraer los dos ZIP. Responsable: por asignar. Se leyeron el documento exportado y los dos ZIP. Se excluyeron datos personales de las conversaciones.
- SEG-001 [P0; propuesto] Acordar contrato de identidad, sesión y errores con todos los equipos. Responsable: por asignar. Definir emisor, audiencia, claves, roles, departamentos, renovación, revocación y códigos de respuesta.
- SEG-002 [P0; propuesto] Acordar matriz de roles, permisos y recursos por módulo. Responsable: por asignar. Cada equipo confirma sus recursos y acciones; seguridad consolida las reglas.
- SEG-003 [P0; revisado] Investigar CI fallido y ejecutar pruebas sobre el commit actual. Responsable: por asignar. Hay versiones nuevas posteriores a 640758d; el indexador consulta CI por SHA sin heredar resultados de commits anteriores.
- SEG-004 [P1; propuesto] Definir contrato de eventos de auditoría y tratamiento de fallos. Responsable: por asignar. Acordar campos mínimos y cómo evitar que auditoría interrumpa módulos clínicos; nunca almacenar tokens o datos de pacientes en Spider.
- SEG-005 [P1; criterios_propuestos_pendiente_ratificacion] Precisar los 32 requisitos actuales con criterios de aceptación. Responsable: por asignar. Los 32 requisitos tienen criterio y evidencia sugerida en la entrega 16.1 y en Spider. Se conserva pendiente_de_aceptacion, dos CU6 y ausencia de CU24; falta ratificacion de Silerio.
- SEG-006 [P1; propuesto] Crear plan de pruebas de seguridad en entorno autorizado. Responsable: por asignar. SQL injection, XSS, CSRF, permisos, expiración de sesión y límites de peticiones; no ejecutar carga ni ataques desde Spider.
- SP-006 [P2; api_local_validada_acceso_remoto_pendiente] Añadir API autenticada o MCP para consultas desde chats. Responsable: por asignar. La SSW dispone de API autenticada de proyecto y administracion; se comprobaron catorce consultas y dos rechazos anonimos 401. Chats externos requieren acceso autorizado al servicio; no hay servidor MCP declarado.
- SEG-007 [P0; catalogo_local_validado_ratificacion_pendiente] Consolidar catálogo de roles con el contrato actual. Responsable: por asignar. Catalogo local de 40 roles y once UUID comprobado. Pendientes ratificacion departamental y compatibilidad CE_JEFE_SERVICIO/CE_ADMIN.
- SEG-008 [P0; central_validado_consumidores_pendientes] Validar SSO y cierre de sesión central con consumidores. Responsable: por asignar. Login, token y cookie central comprobados; los flujos entre aplicaciones y la revocacion de JWT en consumidores requieren clientes y URLs reales.
- SEG-009 [P0; pendiente] Integrar recolección de bitácora de Quirófano. Responsable: por asignar. El README declara GET /api/externa/v1/bitacora-accesos en Quirófano y consumidor en WebJobs todavía pendiente; validar con el equipo.
- SEG-010 [P0; pendiente] Probar flujo SSO entre Seguridad y un módulo consumidor. Responsable: por asignar. Registrar aplicación y URIs exactas; verificar autorización de módulo, PKCE, cierre y resultado con datos de prueba.
- SEG-RETRO-001 [P0; pendiente_revision] Revisar propuesta de catálogo UUID, contratos y base local. Responsable: por asignar. Propuesta separada de la repo docente, base 6d83c5f. 71 pruebas locales aprobadas; esquema y semilla idempotentes, once módulos y cuarenta roles. Paquete en entregables/seguridad-retro-2026-12-12/. No acredita adopción por los equipos.
- SEG-RETRO-002 [P0; pendiente] Ratificar UUID por módulo y significado de ID interno oculto. Responsable: por asignar. Los UUID iniciales de la propuesta deben acordarse entre equipos; no se agrega ID numérico sin aclaración.
- SEG-RETRO-003 [P0; resuelto] Validación Docker de primaria, réplica y API de la propuesta. Responsable: por asignar. Comprobado en GitHub Actions 48947803702: 50 pruebas unitarias y 21 de integración con PostgreSQL 16; build Docker, primaria/réplica, salud API, login, once UUID y cookie SSO correctos. La adopción por los equipos sigue pendiente.
- SEG-RETRO-004 [P1; resuelto] Levantar la propuesta Docker en la PC del equipo. Responsable: por asignar. Entorno Docker local 16.1 cargado desde imagen validada sin compilar ni descargar el SDK; API y ambas bases Healthy. Se conservaron .env, llaves y volumenes.
- SEG-PANEL-001 [P0; validado_local_integraciones_pendientes] Validar centro de control administrativo y desplegar pantallas nuevas. Responsable: por asignar. Version 2026-12-16.1 cargada y comprobada en la PC el 16 de diciembre: API y primaria/replica Healthy, 14 lecturas autenticadas, dos rechazos 401, 32 requisitos con criterios propuestos, 23 riesgos, 40 roles, 16 permisos y once repos. CI 49837383629: 108 pruebas y 17 comprobaciones operativas/cifrado. Integraciones y aceptacion clinica pendientes.
- SEG-RISK-001 [P0; pendiente] Acordar aislamiento y politicas RLS de la base. Responsable: por asignar. La propuesta aplica permisos de BD y autorizacion API; no acredita politicas RLS activas. Definir tablas, identidad por conexion, pooling y pruebas antes de habilitarlas.
- SEG-RISK-002 [P0; pendiente] Validar TLS y URLs reales antes de exponer la SSW. Responsable: por asignar. Demo en loopback. Confirmar host, certificados, URLs de consumidores y cookies Secure en el despliegue real.
- SEG-RISK-003 [P0; restauracion_validada_ci_operacion_pendiente] Definir respaldo aislado y probar restauracion. Responsable: por asignar. Cifrado y restauracion aislada comprobados en CI 49837383629. Faltan copia externa, respaldo separado de llaves RSA/SSO, responsables, retencion y RPO/RTO.
- SEG-RISK-004 [P1; pendiente] Aclarar Back attack y el punto 24. Responsable: por asignar. La lista transcrita contiene 23 riesgos. Back attack no se equipara a backdoor; el numero 24 llego sin descripcion.
- SP-SEO-001 [P1; en_revision] Comprobar lectura del sitemap y resultado de indexacion. Responsable: por asignar. Propiedad de Search Console verificada en la cuenta institucional; cuatro solicitudes de indexacion aceptadas. Sitemap enviado pero Google mostro No se ha podido obtener. XML publico comprobado: HTTP 200, application/xml y cuatro URLs; no se declara indexacion completada.
- SEG-CE-COMPAT [P0; pendiente_acuerdo] Acordar compatibilidad de Consulta Externa. Responsable: por asignar. La rama main usa clave simetrica y CE_JEFE_SERVICIO; Seguridad usa RS256 y el catalogo CE_ADMIN. El equipo debe acordar algoritmo y rol.
- SEG-QX-EVENTOS [P0; pendiente_acuerdo] Completar contrato de bitacora de Quirofano. Responsable: por asignar. La consulta actual no aporta ID estable, zona horaria ni paginacion; no se implementa importacion que pueda perder duplicados legitimos.
- SEG-DESPLIEGUE [P0; pendiente_acuerdo] Confirmar URLs HTTPS, proxy y clientes reales. Responsable: por asignar. Controles preparados; faltan dominio, certificados, IP de proxy confiable y callbacks autorizados.
- SEG-RLS-MODELO [P0; pendiente_acuerdo] Definir aislamiento y RLS. Responsable: por asignar. Falta decidir limites por departamento, recurso y propietario antes de imponer politicas que afecten los otros modulos.
- SEG-RESPALDO-OPERACION [P1; pendiente_acuerdo] Acordar operacion y destino externo de respaldos. Responsable: por asignar. Cifrado y restauracion aislada comprobados en CI; falta copia externa, respaldo separado de llaves RSA/SSO, retencion, responsables y RPO/RTO.
- SEG-ACCESO-EQUIPO [P1; preparado_pendiente_identidades] Activar acceso privado de cuatro personas desde Internet. Responsable: por asignar. Propuesta Tailscale Serve y politica candidata preparadas, sin activar red. Faltan instalacion/login, cuatro correos, politica efectiva, cuentas individuales y prueba desde otro dispositivo.
- FAR-SEG-CLIENTE [P0; reportado_por_Farmacia_pendiente_prueba_conjunta] Confirmar registro real de far-backend. Responsable: por asignar. Seguridad y Farmacia deben acordar identidad, audiencias, alcance y secreto de servicio; el reporte de Farmacia indica que falta el registro. Fuente: https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/blob/1b4b815a3196362e486db3556478a6115c7fff2d/docs/dependencias.md
- FAR-SEG-SSO [P0; reportado_por_Farmacia_pendiente_prueba_conjunta] Confirmar web SSO y callbacks reales de Farmacia. Responsable: por asignar. Faltan URL real de la web, client_id y retornos exactos. No registrar el marcador <farmacia> como direccion real. Fuente: https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/blob/1b4b815a3196362e486db3556478a6115c7fff2d/docs/dependencias.md
- FAR-ALM-CUENTA [P0; reportado_por_Farmacia_pendiente_prueba_conjunta] Acordar cuenta y permisos de Farmacia en Almacen. Responsable: por asignar. Farmacia reporta que falta su cuenta con area, solicitante y permisos de resurtido; requiere confirmacion del equipo ALM. Fuente: https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/blob/1b4b815a3196362e486db3556478a6115c7fff2d/docs/dependencias.md
- FAR-EXP-LABS [P1; reportado_por_Farmacia_pendiente_prueba_conjunta] Acordar datos de laboratorios para Farmacia. Responsable: por asignar. Farmacia reporta que necesita TFG, creatinina, ALT, AST y bilirrubina; requiere acuerdo de contrato con EXP y autorizacion por recurso. Fuente: https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/blob/1b4b815a3196362e486db3556478a6115c7fff2d/docs/dependencias.md
- FAR-AUDITORIA [P1; reportado_por_Farmacia_pendiente_prueba_conjunta] Conectar eventos de Farmacia con bitacora SEG. Responsable: por asignar. La ruta SEG existe; Farmacia reporta que aun no envia los eventos y necesita su token de servicio. Probar reintento y evitar perdida o duplicacion. Fuente: https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/blob/1b4b815a3196362e486db3556478a6115c7fff2d/docs/dependencias.md
- FAR-CONSUMIDORES [P1; reportado_por_Farmacia_pendiente_prueba_conjunta] Probar consumidores reales de la API externa de Farmacia. Responsable: por asignar. Farmacia reporta rutas sin consumidores y modos simulados en otros modulos. Contrastar individualmente con IMG, BS, CE, URG, HOS, QX y EXP. Fuente: https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/blob/1b4b815a3196362e486db3556478a6115c7fff2d/docs/dependencias.md
- FAR-URLS-REALES [P0; reportado_por_Farmacia_pendiente_prueba_conjunta] Confirmar URLs integradas y disponibilidad autorizada. Responsable: por asignar. Acordar direcciones reales de FAR, TS y consumidores. Respuesta HTTP por si sola no acredita integracion. Fuente: https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/blob/1b4b815a3196362e486db3556478a6115c7fff2d/docs/dependencias.md
- SP-AUDIT-20261216 [P1; revision_estatica_completada] Actualizar auditoria de las once repos al 16 de diciembre. Responsable: por asignar. Once fuentes consultadas en solo lectura; 99 ramas y 4059 archivos inventariados. Se incorpora Farmacia 1b4b815, dependencias declaradas y cambios de ramas. No acredita despliegue clinico.

## Alcance

Se indexan ramas, rutas, SHA, issues, PR y últimas ejecuciones de Actions. No se ejecuta código externo, no se hacen ataques, no se capturan logs clínicos y no se certifica funcionalidad a partir de un commit. La lectura documental conserva su propia fecha y las discrepancias entre versiones.

## Roles según contrato de referencia

40 roles en 11 módulos según https://github.com/ITD-CoordinacionCC/TAIH_Seguridad/blob/69fd1b2f2342249f807adb0ddc89a5e52ea045ea/docs/INTEGRACION_SEGURIDAD.md. No se han asignado usuarios ni permisos.
