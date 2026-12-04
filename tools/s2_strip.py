"""Cloud-free Sentinel-2 L2A true-colour crops from Microsoft Planetary Computer.

Usage: python s2_strip.py <name> <lon_min> <lat_min> <lon_max> <lat_max> <res_m> <out.jpg> [date_range]
"""
import sys

import numpy as np
import odc.stac
import planetary_computer
import pystac_client
from PIL import Image

name, x0, y0, x1, y1, res, out = sys.argv[1:8]
dates = sys.argv[8] if len(sys.argv) > 8 else "2023-01-01/2025-12-31"
bbox = [float(x0), float(y0), float(x1), float(y1)]
res = float(res)

cat = pystac_client.Client.open(
    "https://planetarycomputer.microsoft.com/api/stac/v1",
    modifier=planetary_computer.sign_inplace,
)
items = list(cat.search(collections=["sentinel-2-l2a"], bbox=bbox, datetime=dates,
                        query={"eo:cloud_cover": {"lt": 20}}).items())
items.sort(key=lambda i: i.properties["eo:cloud_cover"])
per = {}
for it in items:
    per.setdefault(it.properties.get("s2:mgrs_tile"), []).append(it)
items = [it for v in per.values() for it in v[:10]]
print(name, "scenes:", len(items))
if not items:
    sys.exit(f"no scenes for {name}")

ds = odc.stac.load(items, bands=["B04", "B03", "B02", "SCL"], bbox=bbox,
                   resolution=res, crs="utm", chunks={"x": 2048, "y": 2048},
                   groupby="solar_day")
scl = ds.SCL
ok = scl.isin([2, 4, 5, 6, 7, 11])
rgb = []
for b in ("B04", "B03", "B02"):
    v = ds[b].where(ok & (ds[b] > 0)).astype("float32")
    med = v.median("time").compute().values
    rgb.append(med)
img = np.stack(rgb, -1)
# processing baseline >= 04.00 adds 1000 offset
img = (img - 1000.0) / 10000.0
img = np.nan_to_num(img, nan=0.0)
img = np.clip(img / 0.30, 0, 1) ** (1 / 1.7)
# mild saturation boost (1.10, as in the videos)
grey = img.mean(-1, keepdims=True)
img = np.clip(grey + (img - grey) * 1.10, 0, 1)
im = Image.fromarray((img * 255).astype("uint8"))
im.save(out, quality=86, optimize=True, progressive=True)
print(name, im.size, "->", out)
