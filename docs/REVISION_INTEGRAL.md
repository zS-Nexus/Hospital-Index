# Revision integral de SILERIO

Revision estatica: 2026-12-16T06:54:10.734Z. 11 repos, 99 ramas inventariadas, 4059 archivos inventariados en las ramas seleccionadas y 74 manifiestos.

Lectura estatica de clones fijados por SHA; sin ejecutar codigo de los equipos ni ataques.
Coincidencias son referencias para revision, no pruebas de seguridad ni de compatibilidad. No se copian valores de configuracion, secretos, logs o datos clinicos.

Las repos del profesor permanecen de solo lectura. No se ejecutaron aplicaciones, pruebas de carga ni ataques de los equipos durante el inventario. La ejecucion del modulo propio se verifica por separado.

## Fuentes fijadas

| Modulo | Repo y SHA | Rama revisada | Archivos | Manifiestos |
| --- | --- | --- | --- | --- |
| SEG | [ITD-CoordinacionCC/TAIH_Seguridad d5b7827](https://github.com/ITD-CoordinacionCC/TAIH_Seguridad/tree/d5b78275b19212cdd0fac759dc00d05ce9090915) | features/develop | 139 | 9 |
| ALM | [ITD-CoordinacionCC/TAIH_Almacen e9972e1](https://github.com/ITD-CoordinacionCC/TAIH_Almacen/tree/e9972e1b1318b7bf4e3e8bfb5e14ffcb27a4b977) | develop | 387 | 6 |
| CE | [ITD-CoordinacionCC/TAIH_ConsultaExterna 1e296e4](https://github.com/ITD-CoordinacionCC/TAIH_ConsultaExterna/tree/1e296e416166dccdc0f1f4b47967300439dd6b88) | main | 668 | 7 |
| EXP | [ITD-CoordinacionCC/TAIH_ExpedienteClinico 1a5c823](https://github.com/ITD-CoordinacionCC/TAIH_ExpedienteClinico/tree/1a5c8233d6187714df01a49d6bb8b54343d80bb1) | main | 178 | 9 |
| FAR | [ITD-CoordinacionCC/TAIH_Farmacias 1b4b815](https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/tree/1b4b815a3196362e486db3556478a6115c7fff2d) | develop | 357 | 7 |
| IMG | [ITD-CoordinacionCC/TAIH_Imagenologia d8cd2ca](https://github.com/ITD-CoordinacionCC/TAIH_Imagenologia/tree/d8cd2caa81e5f9a11db91b04998d92b20235d250) | develop | 129 | 5 |
| HOS | [ITD-CoordinacionCC/TAIH_PisoHospitalario f187e39](https://github.com/ITD-CoordinacionCC/TAIH_PisoHospitalario/tree/f187e3985f2e5d94a30ccf938fc49936f9f892b5) | develop | 199 | 6 |
| QX | [ITD-CoordinacionCC/TAIH_Quirofano 8dd55e4](https://github.com/ITD-CoordinacionCC/TAIH_Quirofano/tree/8dd55e4e6850d26363053941744bd7754b2c2ad9) | develop | 740 | 7 |
| TS | [ITD-CoordinacionCC/TAIH_TrabajoSocial 6e09c65](https://github.com/ITD-CoordinacionCC/TAIH_TrabajoSocial/tree/6e09c65fe8dad8da0ff86d1b06adffa48df4778c) | develop | 448 | 6 |
| URG | [ITD-CoordinacionCC/TAIH_Urgencias 8eb5ff0](https://github.com/ITD-CoordinacionCC/TAIH_Urgencias/tree/8eb5ff0b82d89a6fb944f178243772926c9778e1) | develop | 576 | 5 |
| BS | [ITD-CoordinacionCC/TAHI_BancoSangre 3e43f0f](https://github.com/ITD-CoordinacionCC/TAHI_BancoSangre/tree/3e43f0f384299af4f109b036d9adb9cd8e271c42) | develop | 238 | 7 |

Banco de Sangre se encontro como TAHI_BancoSangre. Once repos no implican once equipos: se conservan los diez equipos informados y queda pendiente asignar responsables.

## Hallazgos y acciones por equipo

### SEG - Seguridad informática

- **P0 Cerrar el contrato de importacion de bitacora.** El WebJob de la fuente observada solo emite un latido. La bitacora de QX carece de ID estable y expresa hora local; faltan acuerdos para importar sin duplicar o perder accesos. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_Seguridad/blob/d5b78275b19212cdd0fac759dc00d05ce9090915/src/TAIH.Seguridad.WebJobs/Worker.cs).
### ALM - Almacén

- **P0 Acordar permisos y contexto adicional.** La API usa Discovery/RS256 cuando Seguridad:Url esta configurada. Algunas politicas requieren permiso, area_id y almacen_modulo_origen; definir su origen y transformacion. No conceder claims por inferencia. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_Almacen/blob/e9972e1b1318b7bf4e3e8bfb5e14ffcb27a4b977/TAIH_Almacen.Api/Program.cs).
### CE - Consulta externa

- **P0 Compatibilizar la validacion con RS256 de SEG.** En la rama main revisada ConfiguracionAutenticacion usa SymmetricSecurityKey. El proveedor SEG firma RS256 y no comparte una clave HS256. Hace falta cambio o acuerdo del propietario y prueba conjunta. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_ConsultaExterna/blob/1e296e416166dccdc0f1f4b47967300439dd6b88/ConsultaExterna.Api/Configuracion/ConfiguracionAutenticacion.cs).
- **P0 Acordar el rol de jefatura.** La fuente de Consulta usa CE_JEFE_SERVICIO; el catalogo de SEG publica CE_ADMIN. No se homologan privilegios automaticamente. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_ConsultaExterna/blob/1e296e416166dccdc0f1f4b47967300439dd6b88/README.md).
### EXP - Expediente clínico

- **P1 Verificar permisos efectivos con cuentas reales.** El catalogo vigente ya contiene los cinco roles EXP observados. El mapa de permisos se resuelve en Expediente; falta probar sus recursos con cuentas y clientes reales. EXP_ADMIN no equivale a SEG_ADMIN. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_ExpedienteClinico/blob/1a5c8233d6187714df01a49d6bb8b54343d80bb1/TAIH_ExpedienteClinico.Application/Comun/Seguridad/MapaPermisos.cs).
### FAR - Farmacia

- **P0 Registrar clientes reales de Farmacia y probar integracion.** En 1b4b815 se documentan far-backend para client_credentials y una web confidencial SSO pendiente de registrar con retornos reales. Se corrigio la superficie externa con cinco rutas adicionales y se incorporo un panel de servicios. Farmacia declara dependencias simuladas y envio de auditoria aun pendiente. Es evidencia de codigo y documentacion, no prueba conjunta ni permiso para inventar URL o entregar secretos. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/blob/1b4b815a3196362e486db3556478a6115c7fff2d/docs/dependencias.md).
- **P1 Distinguir conectividad de operacion autorizada.** El reporte de Farmacia define Disponible cuando contesta cualquier HTTP en tres segundos. Un 401, 403, 404 o 500 no acredita login, permisos ni operacion clinica correcta. Verificar salud y recorridos autorizados antes de dar por integrada una dependencia. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_Farmacias/blob/1b4b815a3196362e486db3556478a6115c7fff2d/docs/dependencias.md).
### IMG - Imagenología

- **P0 Confirmar TLS y almacenamiento de tickets SSO.** La fuente tiene Discovery/JWKS y SSO; advierte que los tickets estan en memoria. Validar certificados, URLs registradas y una instancia antes de escalar. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_Imagenologia/blob/d8cd2caa81e5f9a11db91b04998d92b20235d250/README.md).
### HOS - Piso hospitalario

- **P0 Activar y probar el modo autenticado.** Existe modo SinToken, asi como opciones Jwks/Simetrica. Para integrar con SEG se requiere Habilitada=true y Jwks/RS256; confirmar ademas la equivalencia PH/HOS en contratos. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_PisoHospitalario/blob/f187e3985f2e5d94a30ccf938fc49936f9f892b5/src/PisoHospitalario.API/Seguridad/Autenticacion.cs).
### QX - Quirófano

- **P0 Definir ID, zona horaria y paginacion de bitacora.** El endpoint de accesos usa desde/hasta en hora local, sin ID estable ni paginacion. Un hash de campos podria colapsar eventos legitimos repetidos. Falta contrato para importacion idempotente. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_Quirofano/blob/8dd55e4e6850d26363053941744bd7754b2c2ad9/Quirofano.Api/Controllers/Externa/BitacoraAccesosV1Controller.cs).
- **P1 Registrar y probar el cliente SSO real.** Los seis roles QX del catalogo vigente coinciden con las constantes del consumidor. Falta registrar URLs y cliente reales y probar los retornos SSO; no es necesario inventar roles nuevos. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_Quirofano/blob/8dd55e4e6850d26363053941744bd7754b2c2ad9/Quirofano.Api.Domain/Constantes/Roles.cs).
### TS - Trabajo social

- **P0 Obtener evidencia sobre el HEAD y configuracion efectiva.** No se observo CI para el SHA de develop en la ventana indexada; esto no demuestra fallo de compilacion. Revisar conexion SQL Server, cliente de servicio y llamadas a modulos antes de activar modo real. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_TrabajoSocial/blob/6e09c65fe8dad8da0ff86d1b06adffa48df4778c/README.md).
### URG - Urgencias

- **P0 Confirmar clientes y contratos de las llamadas externas.** Hay codigo de SSO y pruebas de seguridad en el SHA revisado. Faltan URLs y clientes reales para verificar el recorrido entre Urgencias, Seguridad y los demas modulos. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAIH_Urgencias/blob/8eb5ff0b82d89a6fb944f178243772926c9778e1/Urgencias.Web/Seguridad/SsoSeguridadExtensions.cs).
### BS - Banco de Sangre

- **P0 Integrar Banco de Sangre respetando el perfil de transporte.** La repo encontrada es TAHI_BancoSangre. Su perfil requiere HTTPS y solo admite HTTP de laboratorio en loopback. Un nombre DNS interno de Docker en HTTP no cumple ese perfil. [Fuente inmutable](https://github.com/ITD-CoordinacionCC/TAHI_BancoSangre/blob/3e43f0f384299af4f109b036d9adb9cd8e271c42/TAHI_BancoSangre/Api/Integracion/PerfilSeg.cs).

## Paquetes

Consulta oficial: 2026-12-16T06:54:28.091Z. Estado de fuentes de avisos NuGet: ok.

Consulta de metadatos oficiales, sin restaurar ni ejecutar proyectos externos. No certifica transitivas ni ausencia de vulnerabilidades. Version nueva no implica compatibilidad; no se actualizan repos del profesor.

Se conservan versiones declaradas por cada propietario. Las recomendaciones siguientes son parches de la misma familia menor, pendientes de probar; no son cambios aplicados a las repos de los equipos.

### Dependencias SEG

Sin parche posterior observado en las familias menores exactas consultadas. Esto no certifica transitivas ni rangos flotantes.
### Dependencias ALM

- Npgsql: 10.0.3 -> 10.0.4 (TAIH_Almacen.Api.Infraestructura/TAIH_Almacen.Api.Infraestructura.csproj).
- Microsoft.NET.Test.Sdk: 17.12.0 -> 17.12.1 (TAIH_Almacen.Api.Test/TAIH_Almacen.Api.Test.csproj).
- xunit: 2.9.2 -> 2.9.3 (TAIH_Almacen.Api.Test/TAIH_Almacen.Api.Test.csproj).
- Microsoft.AspNetCore.Mvc.Testing: 10.0.12 -> 10.0.16 (TAIH_Almacen.Api.Test/TAIH_Almacen.Api.Test.csproj).
- coverlet.collector: 6.0.2 -> 6.0.4 (TAIH_Almacen.Api.Test/TAIH_Almacen.Api.Test.csproj).
- Microsoft.AspNetCore.Authentication.JwtBearer: 10.0.12 -> 10.0.16 (TAIH_Almacen.Api/TAIH_Almacen.Api.csproj).
### Dependencias CE

Sin parche posterior observado en las familias menores exactas consultadas. Esto no certifica transitivas ni rangos flotantes.
### Dependencias EXP

- Microsoft.Extensions.DependencyInjection.Abstractions: 10.0.14 -> 10.0.16 (TAIH_ExpedienteClinico.Application/TAIH_ExpedienteClinico.Application.csproj).
- Microsoft.Extensions.Logging.Abstractions: 10.0.14 -> 10.0.16 (TAIH_ExpedienteClinico.Application/TAIH_ExpedienteClinico.Application.csproj).
- Microsoft.Extensions.Options: 10.0.14 -> 10.0.16 (TAIH_ExpedienteClinico.Application/TAIH_ExpedienteClinico.Application.csproj).
- Microsoft.Extensions.Diagnostics.HealthChecks: 10.0.14 -> 10.0.16 (TAIH_ExpedienteClinico.Infrastructure/TAIH_ExpedienteClinico.Infrastructure.csproj).
- Microsoft.Extensions.Hosting.Abstractions: 10.0.14 -> 10.0.16 (TAIH_ExpedienteClinico.Infrastructure/TAIH_ExpedienteClinico.Infrastructure.csproj).
- Microsoft.Extensions.Http: 10.0.14 -> 10.0.16 (TAIH_ExpedienteClinico.Infrastructure/TAIH_ExpedienteClinico.Infrastructure.csproj).
- Microsoft.Extensions.Options.ConfigurationExtensions: 10.0.14 -> 10.0.16 (TAIH_ExpedienteClinico.Infrastructure/TAIH_ExpedienteClinico.Infrastructure.csproj).
- Microsoft.AspNetCore.Authentication.JwtBearer: 10.0.14 -> 10.0.16 (TAIH_ExpedienteClinico/TAIH_ExpedienteClinico.csproj).
- Microsoft.AspNetCore.OpenApi: 10.0.14 -> 10.0.16 (TAIH_ExpedienteClinico/TAIH_ExpedienteClinico.csproj).
- Microsoft.AspNetCore.Mvc.Testing: 10.0.14 -> 10.0.16 (tests/TAIH_ExpedienteClinico.IntegrationTests/TAIH_ExpedienteClinico.IntegrationTests.csproj).
- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (tests/TAIH_ExpedienteClinico.IntegrationTests/TAIH_ExpedienteClinico.IntegrationTests.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (tests/TAIH_ExpedienteClinico.IntegrationTests/TAIH_ExpedienteClinico.IntegrationTests.csproj).
- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (tests/TAIH_ExpedienteClinico.UnitTests/TAIH_ExpedienteClinico.UnitTests.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (tests/TAIH_ExpedienteClinico.UnitTests/TAIH_ExpedienteClinico.UnitTests.csproj).
- Microsoft.AspNetCore.Mvc.Testing: 10.0.14 -> 10.0.16 (tests/TAIH_ExpedienteClinico.WebTests/TAIH_ExpedienteClinico.WebTests.csproj).
- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (tests/TAIH_ExpedienteClinico.WebTests/TAIH_ExpedienteClinico.WebTests.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (tests/TAIH_ExpedienteClinico.WebTests/TAIH_ExpedienteClinico.WebTests.csproj).
### Dependencias FAR

- Microsoft.AspNetCore.Authentication.JwtBearer: 10.0.0 -> 10.0.16 (src/Farmacia.Dispensacion.Api/Farmacia.Dispensacion.Api.csproj).
- Microsoft.EntityFrameworkCore: 10.0.0 -> 10.0.16 (src/Farmacia.Dispensacion.Application/Farmacia.Dispensacion.Application.csproj).
- Microsoft.EntityFrameworkCore.InMemory: 10.0.0 -> 10.0.16 (src/Farmacia.Dispensacion.Infrastructure/Farmacia.Dispensacion.Infrastructure.csproj).
- Microsoft.Extensions.Http: 10.0.0 -> 10.0.16 (src/Farmacia.Dispensacion.Infrastructure/Farmacia.Dispensacion.Infrastructure.csproj).
- Npgsql.EntityFrameworkCore.PostgreSQL: 10.0.0 -> 10.0.4 (src/Farmacia.Dispensacion.Infrastructure/Farmacia.Dispensacion.Infrastructure.csproj).
- System.IdentityModel.Tokens.Jwt: 8.0.1 -> 8.0.2 (src/Farmacia.Dispensacion.Infrastructure/Farmacia.Dispensacion.Infrastructure.csproj).
- Microsoft.AspNetCore.Authentication.OpenIdConnect: 10.0.0 -> 10.0.16 (src/Farmacia.Web/Farmacia.Web.csproj).
- Microsoft.AspNetCore.Mvc.Testing: 10.0.0 -> 10.0.16 (tests/Farmacia.Dispensacion.UnitTests/Farmacia.Dispensacion.UnitTests.csproj).
- Microsoft.EntityFrameworkCore.InMemory: 10.0.0 -> 10.0.16 (tests/Farmacia.Dispensacion.UnitTests/Farmacia.Dispensacion.UnitTests.csproj).
- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (tests/Farmacia.Dispensacion.UnitTests/Farmacia.Dispensacion.UnitTests.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (tests/Farmacia.Dispensacion.UnitTests/Farmacia.Dispensacion.UnitTests.csproj).
- Microsoft.AspNetCore.Mvc.Testing: 10.0.0 -> 10.0.16 (tests/Farmacia.Web.Tests/Farmacia.Web.Tests.csproj).
- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (tests/Farmacia.Web.Tests/Farmacia.Web.Tests.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (tests/Farmacia.Web.Tests/Farmacia.Web.Tests.csproj).
### Dependencias IMG

- Microsoft.AspNetCore.Authentication.JwtBearer: 10.0.14 -> 10.0.16 (TAIH_Imagenologia.Api/TAIH_Imagenologia.Api.csproj).
- Microsoft.AspNetCore.Authentication.OpenIdConnect: 10.0.14 -> 10.0.16 (TAIH_Imagenologia.Api/TAIH_Imagenologia.Api.csproj).
- Microsoft.Extensions.Hosting.Abstractions: 10.0.14 -> 10.0.16 (TAIH_Imagenologia.Infraestructura/TAIH_Imagenologia.Infraestructura.csproj).
- Microsoft.Extensions.Http: 10.0.14 -> 10.0.16 (TAIH_Imagenologia.Infraestructura/TAIH_Imagenologia.Infraestructura.csproj).
- Npgsql.EntityFrameworkCore.PostgreSQL: 10.0.3 -> 10.0.4 (TAIH_Imagenologia.Infraestructura/TAIH_Imagenologia.Infraestructura.csproj).
- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (TAIH_Imagenologia.Test/TAIH_Imagenologia.Test.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (TAIH_Imagenologia.Test/TAIH_Imagenologia.Test.csproj).
### Dependencias HOS

- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (tests/PisoHospitalario.Tests/PisoHospitalario.Tests.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (tests/PisoHospitalario.Tests/PisoHospitalario.Tests.csproj).
### Dependencias QX

- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (Quirofano.Api.Test/Quirofano.Api.Test.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (Quirofano.Api.Test/Quirofano.Api.Test.csproj).
- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (Quirofano.Web.Test/Quirofano.Web.Test.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (Quirofano.Web.Test/Quirofano.Web.Test.csproj).
### Dependencias TS

- Microsoft.AspNetCore.Authentication.JwtBearer: 10.0.0 -> 10.0.16 (TAIH_TrabajoSocial.Api/TAIH_TrabajoSocial.Api.csproj).
- Dapper: 2.1.35 -> 2.1.100 (TAIH_TrabajoSocial.Infraestructura/TAIH_TrabajoSocial.Infraestructura.csproj).
- Microsoft.Data.SqlClient: 5.2.2 -> 5.2.3 (TAIH_TrabajoSocial.Infraestructura/TAIH_TrabajoSocial.Infraestructura.csproj).
- System.IdentityModel.Tokens.Jwt: 8.3.0 -> 8.3.1 (TAIH_TrabajoSocial.Infraestructura/TAIH_TrabajoSocial.Infraestructura.csproj).
- Microsoft.NET.Test.Sdk: 17.11.1 -> 17.11.2 (TAIH_TrabajoSocial.Test/TAIH_TrabajoSocial.Test.csproj).
- xunit: 2.9.2 -> 2.9.3 (TAIH_TrabajoSocial.Test/TAIH_TrabajoSocial.Test.csproj).
- coverlet.collector: 6.0.2 -> 6.0.4 (TAIH_TrabajoSocial.Test/TAIH_TrabajoSocial.Test.csproj).
### Dependencias URG

- Microsoft.AspNetCore.Mvc.Testing: 10.0.5 -> 10.0.16 (Urgencias.Tests/Urgencias.Tests.csproj).
- Microsoft.AspNetCore.Authentication.JwtBearer: 10.0.5 -> 10.0.16 (Urgencias.Web/Urgencias.Web.csproj).
- Microsoft.AspNetCore.Authentication.OpenIdConnect: 10.0.5 -> 10.0.16 (Urgencias.Web/Urgencias.Web.csproj).
### Dependencias BS

- Microsoft.Data.SqlClient: 7.1.1 -> 7.1.2 (TAHI_BancoSangre.Infraestructura/TAHI_BancoSangre.Infraestructura.csproj).
- System.Security.Cryptography.Pkcs: 9.0.21 -> 9.0.23 (TAHI_BancoSangre.Infraestructura/TAHI_BancoSangre.Infraestructura.csproj).
- Microsoft.AspNetCore.TestHost: 10.0.0 -> 10.0.16 (TAHI_BancoSangre.Tests/TAHI_BancoSangre.Tests.csproj).
- Microsoft.NET.Test.Sdk: 17.14.1 -> 17.14.2 (TAHI_BancoSangre.Tests/TAHI_BancoSangre.Tests.csproj).
- xunit.runner.visualstudio: 3.1.4 -> 3.1.5 (TAHI_BancoSangre.Tests/TAHI_BancoSangre.Tests.csproj).
- Microsoft.AspNetCore.Authentication.JwtBearer: 10.0.12 -> 10.0.16 (TAHI_BancoSangre/TAHI_BancoSangre.csproj).
- Microsoft.AspNetCore.Authentication.OpenIdConnect: 10.0.12 -> 10.0.16 (TAHI_BancoSangre/TAHI_BancoSangre.csproj).

## Decisiones que requieren informacion del profesor o los propietarios

1. Confirmar rama de integracion y responsable de cada modulo; CI y commits no sustituyen aceptacion funcional.
2. Resolver CE_JEFE_SERVICIO frente a CE_ADMIN y sus permisos. Quirófano y Expediente coinciden con el catalogo vigente; no crear aliases o privilegios por inferencia.
3. Confirmar URL HTTPS de SEG, infraestructura TLS, IP del proxy, URLs de cada consumidor, client_id, retornos y cierres SSO exactos.
4. Ratificar los once UUID del catalogo y aclarar el significado de ID de consultas oculto. Un UUID no sustituye autorizacion.
5. Confirmar fuente de UUID de personal y responsable de altas, bajas, recuperacion de cuentas y permisos clinicos.
6. Definir aislamiento de datos y alcance de RLS antes de aplicar politicas sobre conexiones compartidas.
7. Acordar identificador estable de eventos QX, zona horaria, paginacion y limites para importar bitacoras sin perdida o duplicacion.
8. Acordar revocacion entre consumidores, periodicidad/retencion y destino aislado de respaldos, RPO/RTO y aceptacion de pruebas conjuntas.
9. Definir Back attack y el punto 24 vacio de la lista de riesgos.

No se declara el hospital completo operativo: los clientes y URLs reales no se inventan. Se puede revisar y probar la propuesta local de Seguridad, sus respaldos y preparacion HTTPS sin escribir en las fuentes.
