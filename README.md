# world-rivers.github.io

Sitio de **World Rivers**: sobrevuelos satelitales de los ríos del mundo, del nacimiento a la desembocadura. Sitio estático para GitHub Pages, sin compilación: lo que está en esta carpeta es lo que se publica.

## Enlaces desde el Excel

`enlaces_videos.xlsx` (no se sube a GitHub) tiene una fila por video. Después de pegar enlaces nuevos, corre en esta carpeta:

```
python tools/importar_enlaces.py
```

Copia los enlaces (YouTube, Facebook, Instagram y TikTok) a `data/videos.js`, pone `publicado` según la columna "¿Publicado?" y, si hay un código nuevo, crea el río con lo mínimo (luego hay que completar su descripción, tramo, países e imagen). Una celda vacía no borra un enlace que ya exista. Necesita `openpyxl` (`pip install openpyxl`).

## Agregar o actualizar un río

Todo está en `data/videos.js` (es una lista en formato JSON precedida de `window.WORLD_RIVERS =`; termina en `;`). No hace falta tocar el HTML.

1. Copia un bloque de `"rios"` (por ejemplo el del Nilo) y cambia `id`, `region`, `nombre`, `paises`, `tramo`, `descripcion`, `km`, `duracion` e `imagenes`.
   - `region`: `colombia`, `suramerica`, `norteamerica`, `artico`, `europa`, `africa`, `siberia`, `asia` o `australasia`. Puede ser una lista para que el río salga en varias regiones: el Magdalena tiene `["colombia", "suramerica"]`; el Cusiana y el Río Negro solo `"colombia"`.
   - `descripcion`: el texto que se lee en la página de la región, en `es` y `en`.
2. Pega las URLs entre comillas:
   - `video.youtube`, `video.facebook`, `video.tiktok`: el sobrevuelo completo.
   - en cada reel: `youtube` (el Short), `facebook` (el reel) y `tiktok`.
   - Un enlace vacío (`""`) lleva a la página del canal en esa plataforma.
   - Los videos **se ven dentro del sitio** en la plataforma que elija el visitante: en "Ver los videos", los botones YouTube, Facebook, Instagram y TikTok cambian el reproductor del sobrevuelo completo, y los iconos de cada reel lo reproducen en vertical. Debajo del reproductor queda "↗ Abrir en …" por si alguien prefiere la app. Sirve cualquier forma de URL de YouTube (`watch?v=`, `youtu.be/`, `/shorts/`) de Instagram (`instagram.com/reel/…`) y de TikTok (`/@world_rivers_/video/…`). **Instagram no acepta videos de más de 20 minutos**: si un video no está ahí, deja la celda vacía o con una nota (por ejemplo "> 20 minutos") y el sitio no muestra el botón de Instagram para ese video. **En Facebook usa el enlace directo** (`facebook.com/reel/…` o `/videos/…`), no el corto de "Compartir" (`facebook.com/share/v/…`): con ese el reproductor dice "Video no disponible". Ábrelo en el navegador y copia la dirección a la que lleva. El video tiene que ser público.
3. `"publicado": true` lo muestra; `false` lo oculta (Murray y los tres de alta resolución están en `false` hasta que los subas).
4. El **orden** de la lista es el orden en la página. El primer río publicado aparece arriba como "Último sobrevuelo": pon los nuevos al principio.
5. Textos: cada campo tiene `"es"` y `"en"`.

### Imagen de un río (opcional)

`"imagen"` es la franja satelital de la izquierda. **Antes de poner `"publicado": true`, agrega su imagen**: la página es una sola cinta de imágenes y un río sin imagen la corta. (Con `null` el sitio no falla: muestra solo el nombre del río, pero es un recurso de emergencia.) El Río Negro HR todavía no tiene imagen.

```json
"imagen": {
  "src": "img/rivers/nilo",          // sin extensión: usa nilo.webp y nilo.jpg
  "lugar": { "es": "Esna → Luxor, Egipto", "en": "Esna → Luxor, Egypt" },
  "lat": 25.52, "lon": 32.61,         // centro, para el rótulo
  "ancho_km": 26.3,                   // ancho real de la imagen completa, para la barra de escala
  "foco": "78%"                       // opcional: qué parte horizontal mostrar si se recorta
}
```

Las imágenes se hacen con `tools/s2_strip.py` (Sentinel-2 desde Microsoft Planetary Computer):

```
python tools/s2_strip.py nombre LON_MIN LAT_MIN LON_MAX LAT_MAX 20 salida.jpg
```

La franja se guarda a 720 px de ancho en `.webp` y `.jpg`, girada para que el río baje (aguas abajo hacia abajo). Anota de dónde salió en `img/PROVENANCE.json`. `ancho_km` = ancho en píxeles de la imagen original × 20 m ÷ 1000.

## Cómo se organiza la página

- **Portada:** el título, los botones a los canales, el último sobrevuelo y la lista de regiones. Cada región con ríos publicados muestra su imagen y los nombres de sus ríos; las que todavía no tienen aparecen abajo, en "Más regiones", con "Próximamente".
- **Página de una región** (`#region-colombia`, `#region-africa`…): cada río con su imagen, su descripción y el botón "Ver los videos", que despliega el sobrevuelo completo y los reels.
- Se puede enlazar directo a un río: `https://world-rivers.github.io/#rio-nilo` abre la página de África con la lista del Nilo desplegada.
- Las regiones salen en el orden de `"regiones"` en `data/videos.js`; ahí también está la imagen de cada región (`"imagen"`).

## Después de cambiar archivos

`index.html` carga `site.css`, `site.js` y `videos.js` con `?v=…` al final. Si cambias alguno y el navegador sigue mostrando lo anterior, sube ese número (por ejemplo `?v=20261213` → `?v=20261210`) en las tres líneas de `index.html`.

## Idioma

Español o inglés según el idioma del navegador (español → `es`; cualquier otro → `en`). El botón ES/EN guarda la elección en el navegador del visitante. `?lang=es` o `?lang=en` en la URL fuerzan uno.

Los textos fijos están en `assets/site.js` (objeto `T`, claves `es` y `en`).

## Publicar

En el repositorio `world-rivers/world-rivers.github.io`: Settings → Pages → Deploy from a branch → `main` / `(root)`. Para ver el sitio en tu computador, **haz doble clic en `ver_sitio.bat`**: abre el sitio en `http://localhost:8000` como lo sirve GitHub Pages, y ahí se reproducen YouTube, Facebook y TikTok. (Necesita Python. Para cerrarlo, cierra la ventana "World Rivers - servidor".) Abriendo `index.html` directamente también se ve el sitio, pero YouTube no reproduce dentro de la página (error 153); Facebook y TikTok sí. Si la lista de ríos no aparece, casi siempre es una coma o comilla de más o de menos en `data/videos.js`.

## Créditos

Contiene datos Copernicus Sentinel modificados (2023–2025). Nombres de lugares © colaboradores de OpenStreetMap. Ríos: GEOGLOWS e IGAC. Fuente Archivo (SIL Open Font License). Iconos de plataformas: Simple Icons (CC0).
