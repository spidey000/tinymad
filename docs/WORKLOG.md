# Registro de trabajo

## 2026-11-29 — Inicio
- Repositorio autorizado: spidey000/tinymad.
- Objetivo: recrear la experiencia TinySFO en LEMD con implementación propia.
- Arquitectura y reglas iniciales definidas como propuestas.
- Documentación ADSB.fi contrastada: v3 geográfico, límite 1/s y uso personal no comercial con atribución.
- Pendientes: inspección de código público TinySFO, prueba real de endpoint LEMD, permisos, scaffold y pruebas. No se ha desplegado ni construido una aplicación funcional todavía.

## Scaffold inicial
- Creados package.json, tsconfig, entrada Vite, escena con cuatro pistas esquemáticas, cámara orbital, modelos provisionales y siete aeronaves sintéticas.
- Añadidas dos pruebas unitarias y GitHub Actions para instalar, probar y compilar.
- No se ha verificado todavía la compilación ni Chromium; no hay lockfile ni despliegue.
- Documentación ADSB.fi confirma v3 y límite 1/s; intento de consultar endpoint LEMD fallido por inaccesibilidad desde herramienta web. Tráfico real desactivado hasta verificar fuente y permisos.

## Validación fase 1
- Añadidos tests Chromium escritorio y móvil, captura de escena, detección de errores JS y control de tráfico.
- CI instala Chromium y publica capturas y lockfile generado. Pendiente incorporar lockfile verificado al repositorio y cambiar a npm ci.
- Clonado local bloqueado por DNS; no se afirma ejecución local ni éxito CI hasta obtener resultados.

## Motor aeronáutico
Creados tipos, normalizador ADS-B, proveedor, caché local, geodesia, seguimiento y cinco tests. No se ha activado tráfico público ni modificado la interfaz. Pruebas pendientes de CI; datos reales no verificados.
