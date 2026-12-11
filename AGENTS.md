# Consultas de SILERIO

Antes de proponer cambios, leer config/project.json, docs/data/index.json y docs/STATUS.md.
Comprobar la fecha indexedAt de cada repo y su estado; generatedAt no renueva una fuente fallida.
Para confirmar vigencia completa, ejecutar npm run scan con acceso autorizado y revisar el resultado.
Si solo se puede consultar GitHub, contrastar ramas/SHA, issues, PR y CI y decir qué no se pudo comprobar.
No presentar este archivo como garantía de que un chat sin herramientas consultará GitHub.

Usar enlaces inmutables por SHA. Distinguir observado, inferido y propuesto.
Una tarea cerrada, un commit, una prueba vacía o un workflow exitoso no demuestran por sí solos aceptación funcional.
Los requisitos documentados sin evidencia se mantienen sin verificar. No inventar porcentajes ni equipos.
No ejecutar código externo al indexar. No ejecutar pruebas de carga ni ataques desde Spider.
No copiar secretos, datos de pacientes, bases de datos ni logs de producción al índice.
No modificar las repos de los equipos al actualizar Spider.
La versión 0.2 expone datos estáticos y contexto copiable; no es un servidor MCP ni un agente de programación.
