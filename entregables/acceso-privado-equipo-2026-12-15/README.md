# Preparacion de acceso privado del equipo

Estado: pendiente de instalacion e inicio de sesion Tailscale, cuatro correos y verificacion de politica efectiva. No existe todavia un enlace privado validado ni se han enviado invitaciones o creado cuentas.

El parche se aplica sobre la implementacion integral `15ab18cf0db61b6c167c3a46b62a630940d71e3f`, cuya propuesta completa esta en el commit `62d095e4c99fd448e4ce8517ae3e833d28ace337` de Hospital-Index. Incluye reintentos de compilacion con progreso visible y preparacion de una politica para cuatro identidades hacia TCP 443 de un solo nodo Tailscale.

Las cinco pruebas de reintentos y cinco pruebas de politica se ejecutan sin Docker ni cambios de red. Esto no sustituye probar HTTPS, la politica efectiva, cuentas y permisos desde un segundo dispositivo. No compartir la cuenta bootstrap ni activar Funnel. La aplicacion administrativa actual requiere SEG_ADMIN; los permisos de los companeros deben definirse antes de asignar cuentas.

Las instrucciones estan en `docs/ACCESO_PRIVADO_EQUIPO.md` despues de aplicar el parche. La PC, Docker y Tailscale deben seguir encendidos para servir la aplicacion. No se abren puertos del router ni de PostgreSQL.
