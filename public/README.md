# README — Logo / assets

> Carpeta: `public/` del sitio (copia de `02_MARCA/logo/`). Última actualización: 2026-11-07.
> Fuente vigente: **`logo_final.jpeg`** (1280 × 981, fondo blanco), recibido el 2026-11-05.
> Estado: **raster final regenerado**. Sigue pendiente la fuente vectorial **SVG** y el manual de uso (F3-06/F3-07).

## Archivos generados

| Archivo | Uso | Notas |
|---|---|---|
| `logo_final.jpeg` | Fuente original | 1280 × 981 px, fondo blanco. **No usar directo en piezas finales.** |
| `logo-club-service.png` | Raster con fondo blanco | Regenerado 2026-11-07 desde `logo_final.jpeg`. 1280 × 981 px. |
| `logo-club-service-transparente.png` | Raster con fondo transparente | Regenerado 2026-11-07. Sin halo blanco opaco. Para superficies claras u oscuras. |
| `isotipo-original.png` | Solo símbolo | 952 × 551 px. Recorte superior (60% del alto del contenido). Ideal para app, favicon y encabezados. |
| `wordmark-original.png` | Solo texto "Club Service" | 952 × 368 px. Recorte inferior (40% del alto del contenido). |
| `favicon-512.png` | PWA / app icon | **Fondo blanco `#FFFFFF`**, símbolo a color centrado con ~7% de margen. |
| `favicon-192.png` | Android/Chrome | Fondo blanco, derivado del 512. |
| `favicon-32.png` | Pestaña | Fondo blanco, derivado del 512. |
| `favicon.ico` | Pestaña / Windows | Multiresolución 16, 32 y 48 px, derivado del 512. |
| `logo-mono-navy.png` | Monocromático navy | Silueta en navy oficial `#0B2D5B` (corrige el archivo anterior, que estaba en `#5B2D0B`). |
| `logo-mono-blanco.png` | Monocromático blanco | Para usar **únicamente** sobre fondos oscuros (navy, negro). |

## Reglas rápidas

- **Sitio web:** usar `isotipo-original.png` + texto "Club Service" en header/footer (el logo es vertical y no debe deformarse). El lockup completo queda para OG, datos estructurados y piezas donde haya altura.
- **App de reservas:** usar `isotipo-original.png` en login/splash y encabezados; evitar el lockup completo en pantallas pequeñas.
- **Tamaños mínimos:** >= 120 px de ancho en digital; >= 25 mm en impreso.
- **Área de reserva:** dejar un espacio igual a la altura de la "C" del isotipo a los cuatro lados.
- **Usos prohibidos:** deformar, rotar, cambiar colores, agregar sombra/contorno, aplicar sobre fondos complejos sin caja.
- **Favicon:** fondo blanco con el símbolo a color. **No** usar el símbolo navy sobre fondo navy: el contraste se pierde (~1.1:1).
- **Caché:** al reemplazar un asset en un sitio Next.js, versionar la URL (`?v=AAAAMMDD`) o el nombre del archivo para evitar que `/_next/image` sirva la versión anterior.
- **Paleta:** el logo final conserva los tonos `#14305F` (navy) y `#2B7CBE` (azul), distintos de la paleta oficial `#0B2D5B`/`#00B894`. No se recoloreó; si se decide migrar, se hace en el redibujo SVG (F3-06).

## Pendientes (F3-06 / F3-07)

- [ ] `logo-club-service.svg` (fuente vectorial, monocolor navy + reversible blanco)
- [ ] `logo-club-service-horizontal.svg` (isotipo + wordmark horizontal)
- [ ] `logo-club-service-vertical.svg` (isotipo + wordmark vertical)
- [ ] `manual-basico-uso.md` (tamaños mínimos, área de reserva, ejemplos correctos/incorrectos)
- [ ] Reemplazar los PNG por los SVG en sitio y app cuando estén listos
- [ ] Decidir si el logo se migra a la paleta oficial o se conservan los tonos actuales

## Ruta

```text
club_service/02_MARCA/logo/
```
