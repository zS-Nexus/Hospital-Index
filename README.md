# SILERIO · Hospital Index / Spider V0.3

Punto común para consultar el avance observado del hospital: ramas, versiones, archivos, issues, pull requests, CI, requisitos y pendientes. Las repos de los equipos, incluida TAIH_Seguridad, son fuentes de solo lectura. Los únicos cambios automáticos se guardan en Hospital-Index.

## Consultar antes de trabajar

1. Abrir el tablero de GitHub Pages y elegir el módulo.
2. Revisar fecha y SHA de la rama de trabajo. La rama predeterminada no significa producción.
3. Revisar requisitos, evidencia y pendientes. Un commit, tabla o CI exitoso no equivale a aceptación funcional.
4. Usar **Copiar contexto para mi chat**, o leer [STATUS.md](docs/STATUS.md) y [el índice JSON](docs/data/index.json).
5. Trabajar en la repo del equipo. Spider observará lo publicado en la siguiente sincronización.

Un chat sin herramientas no consulta GitHub automáticamente por recibir un enlace. El contexto copiado es una fotografía con fecha. La V0.3 no es un chat IA, servidor MCP ni bloqueo obligatorio de edición.

## Cobertura

Diez repos públicas localizadas en ITD-CoordinacionCC. Responsables por confirmar. El contrato de Seguridad enumera once módulos y cuarenta roles; Banco de Sangre todavía requiere un enlace de repo confirmado. No se inventa el avance de un módulo sin fuente.

El contrato de integración v1.3 de Seguridad es la referencia documental actual: SSO, tokens de servicio, JWT RS256 y bitácora. No prevé refresh_token por ahora. Los catálogos de 34 y 38 roles y el PDF inicial se conservan como historial.

Los requisitos tienen evidencia ligada a un commit y aceptación pendiente. Las observaciones se muestran como históricas si el commit no coincide con una rama observada. Las referencias documentales no se aprueban automáticamente por detectar un cambio.

## Actualización

**Actualizar Spider** se ejecuta al cambiar configuración/código, manualmente y aproximadamente cada diez minutos (7, 17, 27, 37, 47 y 57). GitHub puede retrasar ejecuciones; no es un SLA. Después **Publicar tablero Spider** despliega la carpeta docs.

Si una fuente falla, se conserva evidencia anterior con su fecha y se marca error. Un fallo de acceso no se transforma en «sin actividad». La página recarga el índice cada minuto. **Comprobar commits** solo compara ramas/SHA; no renueva requisitos, PR o CI.

Se recopilan árboles de archivos por SHA, issues y PR paginados y las últimas 30 ejecuciones de Actions. No se ejecuta código externo, ataques o carga. No se recogen logs clínicos, bases de datos, conversaciones privadas o trabajo sin subir. No se garantiza análisis semántico completo ni detección total de vulnerabilidades.

## Añadir o corregir fuentes

Editar `config/project.json` mediante PR: repo, módulo, responsable y ramas. Las tareas y contratos están en `config/coordination.json`. El tablero es de lectura; las decisiones se registran en archivos revisados. La plantilla de issue permite adjuntar evidencia. No se envían mensajes automáticos a compañeros.

Todas las fuentes actuales son públicas. Si una pasa a privada, debe configurarse lectura autorizada; de otro modo se muestra error. Nunca guardar credenciales o datos personales en el índice.

## Desarrollo local

Node.js 22 o posterior, sin dependencias externas:

```sh
npm test
npm run validate
npm run scan
npm run serve
```

El servidor de revisión escucha solo en http://127.0.0.1:4173. `REVIEW.html` es una captura estática opcional, no el índice actualizado. El escaneo devuelve código 2 cuando hay errores o cobertura parcial.

## Publicación

Actions debe estar habilitado y Pages configurado con fuente **GitHub Actions**. `spider.yml` guarda el índice solo en esta repo; `pages.yml` publica docs después de la indexación. No requiere escritura en las repos del ITD.

Los commits del indexador no provocan otro escaneo por push: sus paths no están en el disparador. Pages se actualiza mediante workflow_run.

Referencias: [eventos de Actions](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows), [permisos del token](https://docs.github.com/en/actions/concepts/security/github_token), [Pages con workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
