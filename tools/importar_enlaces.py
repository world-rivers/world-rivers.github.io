"""Copia los enlaces de enlaces_videos.xlsx a data/videos.js (YouTube, Facebook, Instagram y TikTok).

Uso (desde la carpeta del sitio):  python tools/importar_enlaces.py

- Una fila "Sobrevuelo completo" llena el video principal del río; "Reel N" llena el reel N.
- La columna "¿Publicado?" (fila del sobrevuelo completo) pone "publicado" en true o false.
- Un código que no existe en videos.js crea un río nuevo con lo mínimo; después hay que
  completar su descripción, países, tramo e imagen a mano.
- Una celda vacía en el Excel no borra un enlace que ya esté en videos.js.
"""
import json
import pathlib
import re
import sys

from openpyxl import load_workbook

RAIZ = pathlib.Path(__file__).resolve().parent.parent
XLSX = RAIZ / "enlaces_videos.xlsx"
DATOS = RAIZ / "data" / "videos.js"
PREFIJO = "window.WORLD_RIVERS = "

REGIONES = {
    "colombia": "colombia", "suramérica": "suramerica", "suramerica": "suramerica",
    "norteamérica": "norteamerica", "norteamerica": "norteamerica", "ártico": "artico", "artico": "artico",
    "europa": "europa", "áfrica": "africa", "africa": "africa", "siberia": "siberia",
    "asia": "asia", "australasia": "australasia",
}


def region_de(texto):
    t = (texto or "").lower()
    for clave, valor in REGIONES.items():
        if clave in t:
            return valor
    return "otros"


def limpio(valor, donde=""):
    if valor is None:
        return ""
    v = str(valor).strip()
    if v and not re.match(r"^https?://", v):
        # p. ej. "> 20 minutos. No es posible subirlo": en el sitio ese botón no aparece
        print(f"  nota: {donde} '{v}' no es un enlace; se toma como no disponible")
        return ""
    if "facebook.com/share/" in v:
        print(f"  aviso: {v} es un enlace corto de Facebook; el reproductor del sitio no lo acepta.\n"
              "         Ábrelo en el navegador y copia la dirección a la que lleva (facebook.com/reel/…).")
    return v


def main():
    texto = DATOS.read_text(encoding="utf-8")
    if PREFIJO not in texto:
        sys.exit("data/videos.js no tiene la línea 'window.WORLD_RIVERS = '")
    cabeza, cuerpo = texto.split(PREFIJO, 1)
    datos = json.loads(cuerpo.strip().rstrip(";"))
    rios = {r["id"]: r for r in datos["rios"]}

    hoja = load_workbook(XLSX, data_only=True).active
    encabezado = None
    cambios = 0
    for fila in hoja.iter_rows(values_only=True):
        if encabezado is None:
            if fila and fila[0] == "Región":
                encabezado = list(fila)
            continue
        if not any(fila):
            continue
        f = dict(zip(encabezado, fila))
        codigo = (f.get("Código") or "").strip()
        tipo = (f.get("Video") or "").strip()
        if not codigo or not tipo:
            continue
        rio = rios.get(codigo)
        if rio is None:
            nombre = str(f.get("Río") or codigo)
            rio = {"id": codigo, "region": region_de(f.get("Región")), "publicado": True,
                   "nombre": {"es": nombre, "en": nombre}, "paises": {"es": "", "en": ""},
                   "tramo": {"es": "", "en": ""}, "descripcion": {"es": "", "en": ""},
                   "imagenes": "Sentinel-2 · 10 m", "km": None, "duracion": None, "imagen": None,
                   "video": {"youtube": "", "facebook": "", "instagram": "", "tiktok": ""}, "reels": []}
            datos["rios"].insert(0, rio)
            rios[codigo] = rio
            print(f"  río nuevo: {codigo} ({nombre}) — completa su descripción e imagen en videos.js")
        donde = f"{codigo} / {tipo} /"
        enlaces = {"youtube": limpio(f.get("YouTube"), donde), "facebook": limpio(f.get("Facebook"), donde),
                   "instagram": limpio(f.get("Instagram"), donde), "tiktok": limpio(f.get("TikTok"), donde)}
        if tipo.lower().startswith("sobrevuelo"):
            destino = rio.setdefault("video", {})
            pub = str(f.get("¿Publicado?") or "").strip().lower()
            if pub in ("sí", "si", "no"):
                nuevo = pub != "no"
                if rio.get("publicado") != nuevo:
                    rio["publicado"] = nuevo
                    cambios += 1
        else:
            m = re.match(r"reel\s*(\d+)", tipo, re.I)
            if not m:
                print(f"  aviso: fila '{codigo} / {tipo}' sin tipo reconocido; se omite")
                continue
            n = int(m.group(1))
            reels = rio.setdefault("reels", [])
            while len(reels) < n:
                titulo = str(f.get("Título") or f"Reel {len(reels) + 1}")
                reels.append({"titulo": {"es": titulo, "en": titulo}, "youtube": "", "facebook": "", "instagram": "", "tiktok": ""})
            destino = reels[n - 1]
        for plataforma, url in enlaces.items():
            if url and destino.get(plataforma) != url:
                destino[plataforma] = url
                cambios += 1

    DATOS.write_text(cabeza + PREFIJO + json.dumps(datos, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    print(f"Listo: {cambios} cambios guardados en data/videos.js")


if __name__ == "__main__":
    main()
