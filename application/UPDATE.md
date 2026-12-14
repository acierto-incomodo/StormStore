# StormStore v3.2.0


## Registro de cambios


### Cambios
- Al iniciar StormStore, la pantalla de carga solo se muestra si hay una actualización disponible; si no hay conexión o ya está actualizado, se omite.
- La barra de progreso muestra una animación de carga mientras se descargan o sincronizan el catálogo (`apps.json`, `files.apps.json`) y las imágenes.
- Al iniciar StormStore, se muestran automáticamente las notas de la versión actual publicadas en GitHub.
- Al ejecutar StormStore con `--Novedades`, se abre la ventana de novedades aunque esa versión ya se haya marcado como vista.
- Las notas aparecen en una ventana propia, sin controles nativos de minimizar, maximizar o cerrar. El contenido se adapta al ancho y, si no cabe en alto, permite ir al final de la página.
- La versión de las novedades mostradas se guarda en `last_seen_news_version` dentro de `settings.json`. Se puede cambiar o vaciar este valor para volver a probar la ventana. Si no se pueden cargar las notas, la versión no se marca como vista.


### Actualizaciones:
Patch   Backwards-compatible bug fixes
 electron-updater   ^6.8.9    →  ^6.8.11
 execa              ^10.2.0   →  ^10.2.1
 systeminformation  ^5.33.16  →  ^6.0.2
 axios              ^1.20.0   →  ^1.22.0

Minor   Backwards-compatible features
 electron-builder   ^26.15.3  →  ^26.18.0
 electron           ^45.0.0   →  ^45.7.0

Actualizado 7-zip
 7-zip              ^2604     →  ^2606

### Nuevo:
Nuevos paquete NPM:
- get-appx-manifest ^0.2.3
- sqlite-electron ^3.9.12
- @cloudflare/speedtest ^1.17.0
  

----------

  

💛 El equipo de **StormGamesStudios**.

  

**Registro completo de cambios**: [https://github.com/acierto-incomodo/StormStore/compare/v3.1.3...v3.2.0](https://github.com/acierto-incomodo/StormStore/compare/v3.1.3...v3.2.0)