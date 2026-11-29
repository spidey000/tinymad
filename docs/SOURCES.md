# Registro de fuentes — 2026-11-29

| Fuente | Uso | Estado |
|---|---|---|
| https://tinysfo.com/ | Referencia visual y funcional | Código original y licencia no localizados; bundles no inspeccionados |
| https://github.com/adsbfi/opendata | API ADS-B | Documentación verificada |
| https://www.openstreetmap.org/ | Geometría | Candidato; revisar ODbL y atribución |
| https://overpass-turbo.eu/ | Extracción OSM | Candidato |
| https://aip.enaire.es/ | AIP LEMD | Candidato; revisar derechos de reutilización |
| https://centrodedescargas.cnig.es/ | Elevación/cartografía | Candidato; comprobar licencia de producto |
| https://www.aena.es/ | Horarios y vuelos | Acceso y permiso pendientes |
| https://aviationweather.gov/ | METAR/TAF | Candidato; validar cobertura y API |

## ADSB.fi
Endpoint v3 recomendado: https://opendata.adsb.fi/api/v3/lat/40.472222/lon/-3.560833/dist/25 . Radio máximo 250 NM; límite público 1 petición/s. Uso personal no comercial y atribución con enlace a adsb.fi. Antes de exponer datos en una web pública, confirmar autorización para redistribución y almacenamiento. Endpoint y cobertura de Barajas aún no probados.

Campos candidatos: hex, flight, lat, lon, alt_baro, alt_geom, gs, track, true_heading, baro_rate, r, t, seen_pos. Validar esquema real.

## Investigación pendiente
Inspeccionar HTML, bundles públicos y solicitudes de TinySFO sin eludir controles; identificar bibliotecas y recursos y sus licencias. Localizar fuentes de ATIS, vuelos, modelos GLB, libreas y cobertura de superficie. No afirmar disponibilidad de audio ATC ni feeds oficiales sin evidencia.

## Comprobación posterior
La documentación oficial https://github.com/adsbfi/opendata confirma v3 geográfico y límite 1/s. El endpoint LEMD no fue accesible desde la herramienta web; no se ha confirmado respuesta ni cobertura.
