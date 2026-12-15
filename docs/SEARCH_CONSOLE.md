# Publicacion e indexacion del proyecto

Propiedad verificada por etiqueta HTML en la cuenta institucional: https://zs-nexus.github.io/Hospital-Index/

Sitemap enviado: https://zs-nexus.github.io/Hospital-Index/sitemap.xml

Google confirmo las solicitudes individuales para portada, seguridad.html, estandares.html y entrega-local.html. Esto es una solicitud aceptada, no una confirmacion de paginas ya indexadas.

En la ultima revision de esta entrega, Search Console mostro «No se ha podido obtener» para el sitemap. Se comprobo XML valido con cuatro URLs, HTTP 200, Content-Type application/xml y ausencia de X-Robots-Tag de bloqueo; se reenvio y su lectura queda pendiente. No se oculta el error ni se atribuye una causa no confirmada.

Las cuatro paginas tienen titulo, metadescripcion y canonical propio, sin noindex. El robots efectivo de la raiz https://zs-nexus.github.io/robots.txt respondio 404, sin reglas de bloqueo; el robots del subdirectorio no sustituye al de la raiz del host.

La publicacion comprueba estos elementos con scripts/validar-seo.mjs antes de subir GitHub Pages. La SSW administrativa conserva autenticacion; no se envia localhost, usuarios, sesiones ni bitacoras a Google.

Fuente oficial: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
