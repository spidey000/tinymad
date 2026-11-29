# Arquitectura: scaffold inicial y diseño objetivo

React + TypeScript + Vite + Three.js/React Three Fiber; confirmar mediante prototipo. Backend con caché compartida, proveedor ADS-B intercambiable, normalización y control de errores. Hosting candidato: Vercel; evaluar caché y límites.

```text
src/airport/      # pistas, rodajes, terminales, luces
src/aircraft/     # modelos, interpolación, estados
src/services/     # proveedores ADS-B, METAR, vuelos
src/scene/        # cámaras, iluminación, terreno
src/ui/           # controles, etiquetas, atribución
public/models/   # GLB licenciados
public/liveries/ # texturas licenciadas
public/airport/  # geometrías derivadas
scripts/         # importación cartográfica
api/             # acceso normalizado a datos
tests/           # pruebas
```

Modelo geográfico: WGS84 a coordenadas locales métricas ENU; origen próximo al aeropuerto. Interpolación entre muestras, extrapolación acotada y caducidad de posiciones. Propuesta inicial de consulta cada 5 s, pendiente de prueba y permisos. No asumir altitud geométrica equivalente a altura sobre terreno. No ajustar posiciones a calles sin marcar la inferencia.

Rendimiento: instancing, LOD, reutilización de geometrías y texturas, pruebas móvil y escritorio.

## Implementación inicial
Vite, React Three Fiber, OrbitControls y proveedor sintético síncrono. La geometría es provisional y el proveedor real requerirá un adaptador de snapshots asíncrono. CI creada; falta verificar ejecución y generar lockfile.

Motor independiente en src/flight, sin dependencias de React ni Three.js. Véase FLIGHT_ENGINE.md.
