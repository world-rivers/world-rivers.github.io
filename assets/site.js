/* World Rivers: language switch and the list of flyovers from data/videos.js. */
(function () {
  "use strict";

  var T = {
    es: {
      title: "World Rivers · Ríos del mundo vistos desde el espacio",
      description: "Sobrevuelos satelitales continuos de los ríos del mundo, del nacimiento a la desembocadura, sin narración. Videos en YouTube, Facebook, Instagram y TikTok.",
      skip: "Ir a los sobrevuelos",
      navLabel: "Secciones", langLabel: "Idioma",
      navFlyovers: "Regiones", navHow: "Cómo se hace", navChannels: "Canales",
      heroRiver: "Río Magdalena",
      heroAlt: "Imagen satelital del río Magdalena entre Honda y La Dorada, Colombia",
      mouthAlt: "Imagen satelital de Bocas de Ceniza, donde el río Magdalena entra al mar Caribe",
      heroTitle: "Los ríos del mundo, del nacimiento al mar, vistos desde el espacio.",
      heroLede: "Cada video es un sobrevuelo satelital continuo a lo largo de un solo río, a escala fija y sin narración: el río, los paisajes que cruza y los pueblos en sus orillas.",
      ctaYoutube: "Ver en YouTube",
      latest: "Último sobrevuelo:",
      byRegion: "Por región:", regionsLabel: "Ríos por región",
      count1: "1 río", countN: "{n} ríos",
      soon: "Próximamente", soonTitle: "Más regiones", openRegion: "Ver los ríos", back: "← Todas las regiones",
      seeVideos: "Ver los videos", videosCount: "sobrevuelo completo + {n} reels", videosCount0: "sobrevuelo completo",
      fullTitle: "Sobrevuelo completo",
      playFull: "Sobrevuelo del {river}", playOn: "Reproducir aquí en {platform}", playReelOn: "Reproducir aquí: {reel} en {platform}", openOn: "↗ Abrir en {platform}",
      diskNote1: "YouTube no reproduce videos dentro de una página abierta desde el disco.", diskNote2: "Abre el sitio con ver_sitio.bat (o ya publicado en GitHub) y se verá aquí. Facebook, Instagram y TikTok sí funcionan.",
      alsoOn: "También en:",
      flyoversTitle: "Sobrevuelos por región",
      howTitle: "Cómo se hace",
      f1t: "Imagen", f1d: "Un mosaico sin nubes de imágenes Copernicus Sentinel-2 a 10 m por píxel.",
      f2t: "Cauce", f2d: "La ruta sigue el cauce trazado con la red de ríos GEOGLOWS y, en Colombia, el drenaje del IGAC, desde el nacimiento hasta el mar o el río que lo recibe.",
      f3t: "Escala", f3d: "Una vista de 19,2 km de ancho, un píxel de la imagen por píxel de pantalla. La cámara solo se aleja para que quepan los lagos, embalses y deltas.",
      f4t: "Pueblos", f4d: "Los nombres de ciudades, pueblos y caseríos vienen de OpenStreetMap. Sin narración; subtítulos en español, inglés, francés, ruso, chino y árabe.",
      channelsTitle: "Síguenos",
      channelsLede: "Los sobrevuelos completos están en YouTube; los reels, en YouTube Shorts, Facebook, Instagram y TikTok. Cuéntanos en los comentarios qué río quieres ver.",
      chYoutube: "Sobrevuelos completos y Shorts", chFacebook: "Videos y reels", chInstagram: "Reels y videos",
      credits: "Contiene datos Copernicus Sentinel modificados (2023–2025), procesados con Microsoft Planetary Computer · Nombres de lugares © colaboradores de OpenStreetMap · Ríos: GEOGLOWS e IGAC.",
      origin: "Hecho en Colombia, donde la idea nació viendo los ríos desde la carretera.",
      watchFull: "Sobrevuelo completo",
      reels: "Reels y Shorts",
      km: "km de recorrido",
      imagery: "Imagen",
      onChannel: "abre el canal",
      reelOn: "{reel} en {platform}",
      fullOn: "Sobrevuelo completo del {river} en {platform}",
      W: "O", E: "E", N: "N", S: "S",
      decimal: ","
    },
    en: {
      title: "World Rivers · Rivers from source to mouth, seen from space",
      description: "Continuous satellite flyovers of the world's rivers, from source to mouth, with no narration. Videos on YouTube, Facebook, Instagram and TikTok.",
      skip: "Skip to the flyovers",
      navLabel: "Sections", langLabel: "Language",
      navFlyovers: "Regions", navHow: "How it's made", navChannels: "Channels",
      heroRiver: "Magdalena River",
      heroAlt: "Satellite image of the Magdalena River between Honda and La Dorada, Colombia",
      mouthAlt: "Satellite image of Bocas de Ceniza, where the Magdalena River meets the Caribbean Sea",
      heroTitle: "The world's rivers, from source to sea, seen from space.",
      heroLede: "Each video is one continuous satellite flyover along a single river, at a fixed scale and with no narration: just the river, the land it crosses and the towns on its banks.",
      ctaYoutube: "Watch on YouTube",
      latest: "Latest flyover:",
      byRegion: "By region:", regionsLabel: "Rivers by region",
      count1: "1 river", countN: "{n} rivers",
      soon: "Coming soon", soonTitle: "More regions", openRegion: "See the rivers", back: "← All regions",
      seeVideos: "Watch the videos", videosCount: "full flyover + {n} reels", videosCount0: "full flyover",
      fullTitle: "Full flyover",
      playFull: "{river} flyover", playOn: "Play here on {platform}", playReelOn: "Play here: {reel} on {platform}", openOn: "↗ Open on {platform}",
      diskNote1: "YouTube won't play inside a page opened from disk.", diskNote2: "Open the site with ver_sitio.bat (or once it is on GitHub) and it will play here. Facebook, Instagram and TikTok do work.",
      alsoOn: "Also on:",
      flyoversTitle: "Flyovers by region",
      howTitle: "How it's made",
      f1t: "Imagery", f1d: "A cloud-free mosaic of Copernicus Sentinel-2 images at 10 m per pixel.",
      f2t: "Channel", f2d: "The route follows the channel traced from the GEOGLOWS river network and, in Colombia, IGAC drainage data, from the source to the sea or to the river that receives it.",
      f3t: "Scale", f3d: "A view 19.2 km across, one image pixel per screen pixel. The camera only pulls back to fit lakes, reservoirs and deltas.",
      f4t: "Towns", f4d: "Names of cities, towns and hamlets come from OpenStreetMap. No narration; subtitles in Spanish, English, French, Russian, Chinese and Arabic.",
      channelsTitle: "Follow along",
      channelsLede: "Full flyovers are on YouTube; reels are on YouTube Shorts, Facebook, Instagram and TikTok. Tell us in the comments which river you'd like to see next.",
      chYoutube: "Full flyovers and Shorts", chFacebook: "Videos and reels", chInstagram: "Reels and videos",
      credits: "Contains modified Copernicus Sentinel data (2023–2025), processed with Microsoft Planetary Computer · Place names © OpenStreetMap contributors · Rivers: GEOGLOWS and IGAC.",
      origin: "Made in Colombia, where the idea was born watching rivers from the road.",
      watchFull: "Full flyover",
      reels: "Reels and Shorts",
      km: "km route",
      imagery: "Imagery",
      onChannel: "opens the channel",
      reelOn: "{reel} on {platform}",
      fullOn: "Full {river} flyover on {platform}",
      W: "W", E: "E", N: "N", S: "S",
      decimal: "."
    }
  };

  var root = document.documentElement;
  var data = null;

  function lang() { return root.lang === "en" ? "en" : "es"; }
  function t(key) { return T[lang()][key] || T.es[key] || ""; }
  function pick(obj) { return obj ? (obj[lang()] || obj.es || obj.en || "") : ""; }
  function fill(s, vars) { return s.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] || ""; }); }

  function coord(lat, lon) {
    var d = t("decimal");
    var f = function (v) { return Math.abs(v).toFixed(2).replace(".", d); };
    return f(lat) + "° " + (lat >= 0 ? t("N") : t("S")) + " · " + f(lon) + "° " + (lon >= 0 ? t("E") : t("W"));
  }
  function num(n) { return n.toLocaleString(lang() === "es" ? "es-CO" : "en-US"); }

  function applyStatic() {
    document.title = t("title");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("description"));
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (v) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split(":");
        if (p.length === 2 && t(p[1])) el.setAttribute(p[0], t(p[1]));
      });
    });
    document.querySelectorAll(".readout-coord[data-lat]").forEach(function (el) {
      el.textContent = coord(parseFloat(el.dataset.lat), parseFloat(el.dataset.lon));
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang()));
    });
  }

  function setLang(l, remember) {
    root.lang = l;
    if (remember) { try { localStorage.setItem("wr-lang", l); } catch (e) { /* private mode */ } }
    try {
      var u = new URL(location.href);
      if (u.searchParams.has("lang")) { u.searchParams.set("lang", l); history.replaceState(null, "", u); }
    } catch (e) { /* old browser */ }
    applyStatic();
    if (data) render();
  }

  function svg(id) {
    var ns = "http://www.w3.org/2000/svg";
    var s = document.createElementNS(ns, "svg");
    s.setAttribute("class", "ico"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    var u = document.createElementNS(ns, "use"); u.setAttribute("href", "#i-" + id);
    s.appendChild(u); return s;
  }

  var PLATFORMS = {
    youtube: { name: "YouTube", icon: "youtube", channel: "youtube" },
    shorts: { name: "YouTube Shorts", icon: "shorts", channel: "youtube_shorts" },
    facebook: { name: "Facebook", icon: "facebook", channel: "facebook" },
    instagram: { name: "Instagram", icon: "instagram", channel: "instagram" },
    tiktok: { name: "TikTok", icon: "tiktok", channel: "tiktok" }
  };

  function link(platform, url) {
    var p = PLATFORMS[platform];
    var a = document.createElement("a");
    var real = typeof url === "string" && /^https?:\/\//.test(url.trim());
    a.href = real ? url.trim() : (data.canales[p.channel] || data.canales[p.icon] || "#");
    if (!real) a.dataset.fallback = "";
    return a;
  }


  /* YouTube id from any of the usual URL shapes: watch?v=, youtu.be/, /shorts/, /live/, /embed/ */
  function youtubeId(url) {
    if (typeof url !== "string") return null;
    var m = url.trim().match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|live\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  }

  /* The id TikTok uses in /@user/video/<id> and /player/v1/<id> */
  function tiktokId(url) {
    var m = typeof url === "string" && url.match(/tiktok\.com\/(?:@[^/]+\/video|player\/v1|embed(?:\/v2)?|v)\/(\d{8,})/);
    return m ? m[1] : null;
  }

  /* Each platform's official embedded player, or null when the link can't be embedded */
  function embedUrl(platform, url) {
    if (typeof url !== "string" || !/^https?:\/\//.test(url.trim())) return null;
    url = url.trim();
    if (platform === "youtube" || platform === "shorts") {
      var y = youtubeId(url);
      return y ? "https://www.youtube-nocookie.com/embed/" + y + "?autoplay=1&rel=0&modestbranding=1&playsinline=1" : null;
    }
    if (platform === "facebook") {
      return /facebook\.com\//.test(url) ? "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(url) + "&show_text=false&autoplay=true&allowfullscreen=true" : null;
    }
    if (platform === "instagram") {
      var g = url.match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/);
      return g ? "https://www.instagram.com/" + (g[1] === "reels" ? "reel" : g[1]) + "/" + g[2] + "/embed/" : null;
    }
    if (platform === "tiktok") {
      var k = tiktokId(url);
      return k ? "https://www.tiktok.com/player/v1/" + k + "?autoplay=1&music_info=0&description=0&rel=0" : null;
    }
    return null;
  }

  function setShape(box, shape) {
    box.classList.toggle("player--wide", shape === "wide");
    box.classList.toggle("player--tall", shape === "tall");
    box.classList.toggle("player--ig", shape === "ig");
  }

  /* "↗ Open on …" under a player: a way out if a platform refuses to play inside the page */
  function openLink(box) {
    var p = document.createElement("p"); p.className = "player-open";
    var a = document.createElement("a"); a.target = "_blank"; a.rel = "noopener";
    p.appendChild(a); box.parentNode.insertBefore(p, box.nextSibling);
    return a;
  }
  function setOpen(a, platform, url) {
    a.href = url; a.textContent = fill(t("openOn"), { platform: PLATFORMS[platform].name });
    a.parentNode.hidden = false;
  }

  /* YouTube refuses embeds in a page opened straight from disk (error 153: no referrer).
     Facebook and TikTok play fine there. */
  function youtubeBlocked(platform) { return location.protocol === "file:" && (platform === "youtube" || platform === "shorts"); }
  function diskNote(box, shape, openA, platform, url) {
    setShape(box, shape);
    var p = document.createElement("div"); p.className = "player-note";
    var t1 = document.createElement("p"); t1.textContent = t("diskNote1");
    var t2 = document.createElement("p"); t2.textContent = t("diskNote2");
    p.appendChild(t1); p.appendChild(t2);
    box.replaceChildren(p); box.hidden = false;
    if (openA) setOpen(openA, platform, url);
  }

  function play(box, platform, url, shape, label, openA) {
    var src = embedUrl(platform, url);
    if (!src) return;
    if (youtubeBlocked(platform)) { diskNote(box, shape, openA, platform, url); return; }
    setShape(box, shape);
    var f = document.createElement("iframe");
    f.src = src; f.title = label;
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    box.replaceChildren(f);
    box.hidden = false;
    if (openA) setOpen(openA, platform, url);
  }

  /* YouTube facade: thumbnail + play button; the player (and its cookies) loads only on click. */
  function facade(box, id, label) {
    box.replaceChildren();
    var b = document.createElement("button");
    b.type = "button"; b.className = "player-facade"; b.setAttribute("aria-label", label);
    var img = document.createElement("img");
    img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"; img.alt = ""; img.loading = "lazy"; img.decoding = "async";
    var playIco = document.createElement("span"); playIco.className = "player-play"; playIco.appendChild(svg("play"));
    b.appendChild(img); b.appendChild(playIco);
    b.addEventListener("click", function () {
      play(box, "youtube", "https://www.youtube.com/watch?v=" + id, "wide", label, null);
    });
    box.appendChild(b);
    box.hidden = false;
  }

  function buildRiver(r, tpl) {
    var node = tpl.content.firstElementChild.cloneNode(true);
    node.id = "rio-" + r.id;
    var name = pick(r.nombre);
    var ribbon = node.querySelector(".ribbon");
    if (r.imagen && r.imagen.src) {
      var pic = document.createElement("picture");
      var src = document.createElement("source");
      src.srcset = r.imagen.src + ".webp"; src.type = "image/webp";
      var img = document.createElement("img");
      img.src = r.imagen.src + ".jpg"; img.loading = "lazy"; img.decoding = "async";
      img.width = 720; img.height = 1400;
      if (r.imagen.ancho_km) img.dataset.km = String(r.imagen.ancho_km);
      if (r.imagen.foco) img.style.objectPosition = r.imagen.foco + " 0";
      img.alt = (lang() === "es" ? "Imagen satelital: " : "Satellite image: ") + pick(r.imagen.lugar);
      pic.appendChild(src); pic.appendChild(img);
      ribbon.insertBefore(pic, ribbon.firstChild);
      node.querySelector(".readout-river").textContent = name;
      node.querySelector(".readout-place").textContent = pick(r.imagen.lugar);
      if (typeof r.imagen.lat === "number") node.querySelector(".readout-coord").textContent = coord(r.imagen.lat, r.imagen.lon);
    } else {
      ribbon.classList.add("ribbon--blank");
      ribbon.querySelector(".readout").remove();
      var label = document.createElement("span");
      label.className = "ribbon-name"; label.setAttribute("aria-hidden", "true"); label.textContent = name;
      ribbon.appendChild(label);
    }

    node.querySelector(".river-name").textContent = name;
    node.querySelector(".river-reach").textContent = pick(r.tramo);
    var desc = node.querySelector(".river-desc");
    if (r.descripcion) desc.textContent = pick(r.descripcion); else desc.remove();
    var meta = node.querySelector(".river-meta");
    [pick(r.paises),
     r.km ? num(r.km) + " " + t("km") : "",
     r.duracion || "",
     r.imagenes ? t("imagery") + ": " + r.imagenes : ""
    ].filter(Boolean).forEach(function (s) {
      var span = document.createElement("span"); span.textContent = s; meta.appendChild(span);
    });

    var nReels = (r.reels || []).filter(function (x) { return x && x.titulo; }).length;
    node.querySelector(".videos-label").textContent = t("seeVideos");
    var small = document.createElement("small");
    small.textContent = nReels ? fill(t("videosCount"), { n: String(nReels) }) : t("videosCount0");
    node.querySelector(".videos-label").appendChild(document.createTextNode(" "));
    node.querySelector(".videos-label").appendChild(small);
    node.querySelector(".full-title").textContent = t("fullTitle");

    /* Long video: one player box; each platform button plays its own version in it. */
    var v = r.video || {};
    var wide = node.querySelector(".player--wide");
    var wideOpen = openLink(wide);
    var actions = node.querySelector(".actions--river");
    var fullBtns = [];
    ["youtube", "facebook", "instagram", "tiktok"].forEach(function (pl) {
      /* Instagram takes videos up to 20 minutes: no link, no button (rather than sending people to the profile) */
      if (pl === "instagram" && !embedUrl(pl, v[pl])) return;
      var a = link(pl, v[pl]);
      a.className = "btn btn--line";
      a.appendChild(svg(PLATFORMS[pl].icon));
      var lab = document.createElement("span"); lab.textContent = PLATFORMS[pl].name; a.appendChild(lab);
      var playable = !!embedUrl(pl, v[pl]);
      a.setAttribute("aria-label", playable ? fill(t("playOn"), { platform: PLATFORMS[pl].name }) + " · " + name
        : fill(t("fullOn"), { river: name, platform: PLATFORMS[pl].name }) + " (" + t("onChannel") + ")");
      if (playable) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          play(wide, pl, v[pl], pl === "youtube" ? "wide" : (pl === "instagram" ? "ig" : "tall"), fill(t("playFull"), { river: name }) + " · " + PLATFORMS[pl].name, wideOpen);
          fullBtns.forEach(function (x) { x.removeAttribute("aria-current"); });
          a.setAttribute("aria-current", "true");
        });
      }
      fullBtns.push(a);
      actions.appendChild(a);
    });
    var ytFull = youtubeId(v.youtube);
    function resetWide() {
      fullBtns.forEach(function (x) { x.removeAttribute("aria-current"); });
      if (ytFull) {
        setShape(wide, "wide");
        facade(wide, ytFull, fill(t("playFull"), { river: name }));
        setOpen(wideOpen, "youtube", v.youtube);
        fullBtns[0].setAttribute("aria-current", "true");
      } else { wide.hidden = true; wideOpen.parentNode.hidden = true; }
    }
    resetWide();

    /* Reels: the three icons of a row play that reel, vertical, in the reels player. */
    var reels = (r.reels || []).filter(function (x) { return x && x.titulo; });
    var box = node.querySelector(".reels");
    var tall = box.querySelector(".player--tall");
    var tallOpen = openLink(tall);
    tallOpen.parentNode.hidden = true;
    if (reels.length) {
      box.hidden = false;
      box.querySelector(".reels-title").textContent = t("reels");
      var list = box.querySelector(".reels-list");
      reels.forEach(function (reel, i) {
        var li = document.createElement("li");
        var n = document.createElement("span"); n.className = "reel-n"; n.textContent = String(i + 1).padStart(2, "0");
        var title = document.createElement("span"); title.className = "reel-title"; title.textContent = pick(reel.titulo);
        var links = document.createElement("span"); links.className = "reel-links";
        [["shorts", reel.youtube], ["facebook", reel.facebook], ["instagram", reel.instagram], ["tiktok", reel.tiktok]].forEach(function (p) {
          if (p[0] === "instagram" && !embedUrl(p[0], p[1])) return;
          var a = link(p[0], p[1]);
          a.appendChild(svg(PLATFORMS[p[0]].icon));
          var playable = !!embedUrl(p[0], p[1]);
          var lab = playable ? fill(t("playReelOn"), { reel: pick(reel.titulo), platform: PLATFORMS[p[0]].name })
            : fill(t("reelOn"), { reel: pick(reel.titulo), platform: PLATFORMS[p[0]].name }) + " (" + t("onChannel") + ")";
          a.setAttribute("aria-label", lab); a.title = lab;
          if (playable) {
            a.addEventListener("click", function (e) {
              e.preventDefault();
              play(tall, p[0], p[1], p[0] === "instagram" ? "ig" : "tall", lab, tallOpen);
              list.querySelectorAll("a[aria-current]").forEach(function (x) { x.removeAttribute("aria-current"); });
              list.querySelectorAll("li").forEach(function (x) { x.classList.remove("is-playing"); });
              a.setAttribute("aria-current", "true");
              li.classList.add("is-playing");
              tall.scrollIntoView({ block: "nearest", behavior: "smooth" });
            });
          }
          links.appendChild(a);
        });
        li.appendChild(n); li.appendChild(title); li.appendChild(links);
        list.appendChild(li);
      });
    }

    /* closing the panel stops whatever is playing */
    node.querySelector("details.videos").addEventListener("toggle", function (e) {
      if (e.target.open) return;
      resetWide();
      tall.replaceChildren(); tall.hidden = true; tallOpen.parentNode.hidden = true;
      box.querySelectorAll("a[aria-current]").forEach(function (x) { x.removeAttribute("aria-current"); });
      box.querySelectorAll("li.is-playing").forEach(function (x) { x.classList.remove("is-playing"); });
    });
    return node;
  }


  /* Scale bar: the image is drawn with object-fit: cover at 112% height, so its on-screen
     width is 720 px times the cover factor. ancho_km is the ground width of the full image. */
  function updateScale(ribbon) {
    var img = ribbon.querySelector("img[data-km]");
    var out = ribbon.querySelector(".readout-scale");
    if (!img || !out || !img.naturalWidth) return;
    var rw = ribbon.clientWidth, rh = ribbon.clientHeight * 1.12;
    var cover = Math.max(rw / img.naturalWidth, rh / img.naturalHeight);
    var pxPerKm = (img.naturalWidth * cover) / parseFloat(img.dataset.km);
    var steps = [1, 2, 5, 10, 20], km = steps[0];
    for (var i = 0; i < steps.length; i++) { if (steps[i] * pxPerKm <= rw * 0.32) km = steps[i]; }
    var bar = document.createElement("i");
    bar.style.width = Math.round(km * pxPerKm) + "px";
    var label = document.createElement("span");
    label.textContent = km + " km";
    out.replaceChildren(bar, label);
  }
  function scaleAll() { document.querySelectorAll(".ribbon").forEach(updateScale); }
  function watchRibbon(ribbon) {
    var img = ribbon.querySelector("img[data-km]");
    if (img) { if (img.complete) updateScale(ribbon); else img.addEventListener("load", function () { updateScale(ribbon); }); }
    var ro = ribbon.querySelector(".readout");
    if (!ro) return;
    if (!("IntersectionObserver" in window)) { ro.classList.add("is-on"); return; }
    io.observe(ribbon);
  }
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { var ro = e.target.querySelector(".readout"); if (ro) ro.classList.add("is-on"); io.unobserve(e.target); }
    });
  }, { threshold: 0.2 }) : null;
  var resizeTimer;
  window.addEventListener("resize", function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(scaleAll, 150); });

  function published() { return (data.rios || []).filter(function (r) { return r && r.publicado !== false; }); }
  /* "region" is one id or a list of ids: the Magdalena is both a Colombian and a South American river */
  function regionsOf(r) {
    var v = r.region;
    var list = Array.isArray(v) ? v : (v ? [v] : []);
    return list.length ? list : ["otros"];
  }
  function regionList() {
    var regions = (data.regiones || []).slice();
    published().forEach(function (r) {
      regionsOf(r).forEach(function (id) {
        if (!regions.some(function (g) { return g.id === id; })) {
          regions.push({ id: id, nombre: { es: "Otros ríos", en: "Other rivers" }, corto: { es: "Otros", en: "Other" } });
        }
      });
    });
    return regions;
  }
  function riversOf(id) { return published().filter(function (r) { return regionsOf(r).indexOf(id) !== -1; }); }
  function countText(n) { return n === 1 ? t("count1") : fill(t("countN"), { n: String(n) }); }

  function setRibbonImage(ribbon, src, alt, km) {
    var pic = document.createElement("picture");
    var so = document.createElement("source"); so.srcset = src + ".webp"; so.type = "image/webp";
    var img = document.createElement("img");
    img.src = src + ".jpg"; img.loading = "lazy"; img.decoding = "async"; img.width = 720; img.height = 1400; img.alt = alt;
    if (km) img.dataset.km = String(km);
    pic.appendChild(so); pic.appendChild(img);
    ribbon.insertBefore(pic, ribbon.firstChild);
  }

  function buildRegionRow(g, rivers) {
    var node = document.getElementById("tpl-region-row").content.firstElementChild.cloneNode(true);
    node.id = "fila-" + g.id;
    var name = pick(g.nombre);
    var ribbon = node.querySelector(".ribbon");
    if (g.imagen) {
      setRibbonImage(ribbon, g.imagen, "", null);
      node.querySelector(".readout-river").textContent = name;
    } else {
      ribbon.classList.add("ribbon--blank"); ribbon.querySelector(".readout").remove();
    }
    node.querySelectorAll(".region-link").forEach(function (a) { a.href = "#region-" + g.id; });
    node.querySelector("h2 .region-link").textContent = name;
    node.querySelector(".region-go .region-link").textContent = t("openRegion");
    node.querySelector(".region-count").textContent = countText(rivers.length);
    var ul = node.querySelector(".region-rivers");
    rivers.forEach(function (r) {
      var li = document.createElement("li"); var a = document.createElement("a");
      a.href = "#rio-" + r.id; a.textContent = pick(r.nombre);
      li.appendChild(a); ul.appendChild(li);
    });
    return node;
  }

  function buildSoon(regions) {
    var wrap = document.createElement("div");
    wrap.className = "soon";
    var ul = document.createElement("ul"); ul.className = "soon-list";
    regions.forEach(function (g) {
      var li = document.getElementById("tpl-region-soon").content.firstElementChild.cloneNode(true);
      li.id = "fila-" + g.id;
      li.querySelector(".soon-name").textContent = pick(g.nombre);
      li.querySelector(".soon-tag").textContent = t("soon");
      ul.appendChild(li);
    });
    var plate = document.createElement("div"); plate.className = "soon-plate";
    var h = document.createElement("h2"); h.className = "soon-title"; h.textContent = t("soonTitle");
    plate.appendChild(h);
    var body = document.createElement("div"); body.className = "soon-body"; body.appendChild(ul);
    wrap.appendChild(plate); wrap.appendChild(body);
    return wrap;
  }

  function renderHome(host) {
    var full = [], soon = [];
    regionList().forEach(function (g) {
      var mine = riversOf(g.id);
      if (mine.length) full.push(buildRegionRow(g, mine)); else soon.push(g);
    });
    if (soon.length) full.push(buildSoon(soon));
    host.replaceChildren.apply(host, full);
  }

  function renderRegion(host, g) {
    var tpl = document.getElementById("tpl-reach");
    var head = document.getElementById("tpl-region-head").content.firstElementChild.cloneNode(true);
    head.querySelector(".back").textContent = t("back");
    head.querySelector(".region-title").textContent = pick(g.nombre);
    head.querySelector(".region-title").id = "region-title";
    var mine = riversOf(g.id);
    head.querySelector(".region-count").textContent = mine.length ? countText(mine.length) : t("soon");
    var nodes = [head];
    mine.forEach(function (r) { nodes.push(buildRiver(r, tpl)); });
    host.replaceChildren.apply(host, nodes);
  }

  var view = null;
  function route() {
    if (!data) return;
    var host = document.querySelector("[data-rivers]");
    var hero = document.querySelector(".reach--source");
    var hash = decodeURIComponent(location.hash.slice(1));
    var regionId = null, riverId = null;
    if (hash.indexOf("region-") === 0) regionId = hash.slice(7);
    if (hash.indexOf("rio-") === 0) {
      riverId = hash.slice(4);
      var rv = published().filter(function (r) { return r.id === riverId; })[0];
      regionId = rv ? regionsOf(rv)[0] : null;
    }
    var g = regionId ? regionList().filter(function (x) { return x.id === regionId; })[0] : null;
    if (g) {
      var key = "region:" + g.id + ":" + lang();
      if (view !== key) { renderRegion(host, g); view = key; }
      document.body.classList.add("view-region");
      hero.hidden = true;
      var target = riverId ? document.getElementById("rio-" + riverId) : null;
      if (target) { var det = target.querySelector("details"); if (det) det.open = true; target.scrollIntoView(); }
      else window.scrollTo(0, 0);
    } else {
      if (view !== "home:" + lang()) { renderHome(host); view = "home:" + lang(); }
      document.body.classList.remove("view-region");
      hero.hidden = false;
      var el = hash ? document.getElementById(hash) : null;
      if (el) el.scrollIntoView();
      else if (!hash) window.scrollTo(0, 0);
    }
    host.querySelectorAll(".ribbon").forEach(watchRibbon);
  }

  function render() {
    var rivers = published();
    var nav = document.querySelector(".regions-index");
    var withRivers = regionList().filter(function (g) { return riversOf(g.id).length; });
    if (nav && withRivers.length) {
      var ul = nav.querySelector("ul");
      ul.replaceChildren.apply(ul, withRivers.map(function (g) {
        var li = document.createElement("li"); var a = document.createElement("a");
        a.href = "#region-" + g.id; a.textContent = pick(g.corto || g.nombre);
        li.appendChild(a); return li;
      }));
      nav.hidden = false;
    }
    var latest = document.querySelector(".latest");
    if (latest && rivers[0]) {
      var a = latest.querySelector(".latest-link");
      a.href = "#rio-" + rivers[0].id;
      a.textContent = pick(rivers[0].nombre) + (rivers[0].duracion ? " · " + rivers[0].duracion : "");
      latest.hidden = false;
    }
    view = null;
    route();
  }
  window.addEventListener("hashchange", route);

  document.addEventListener("click", function (e) {
    var b = e.target.closest(".lang button");
    if (b) setLang(b.dataset.lang, true);
  });

  applyStatic();
  document.querySelectorAll("main > .reach > .ribbon").forEach(watchRibbon);
  /* data/videos.js defines window.WORLD_RIVERS. A <script> works from GitHub Pages and also
     when index.html is opened straight from disk, where fetch() of a JSON file is blocked. */
  function start() {
    data = window.WORLD_RIVERS;
    if (!data || !Array.isArray(data.rios)) {
      var host = document.querySelector("[data-rivers]");
      if (host) host.innerHTML = '<div class="reach"><div class="ribbon ribbon--blank"></div><div class="body"><p>' +
        (lang() === "es" ? "No se pudo cargar la lista de ríos. Todos los videos están en los canales de abajo."
                         : "The list of rivers could not load. Every video is on the channels below.") + "</p></div></div>";
      if (window.console) console.error("World Rivers: data/videos.js is missing or has a syntax error.");
      return;
    }
    if (data.canales) {
      document.querySelectorAll("[data-channel]").forEach(function (a) {
        var url = data.canales[a.dataset.channel];
        if (url) a.href = url;
      });
    }
    render();
  }
  start();
})();
