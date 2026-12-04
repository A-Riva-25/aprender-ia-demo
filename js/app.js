/* Aprender IA · prototipo 1 (M1 + M7.1). Sin dependencias. El contenido viene de contenido.js. */
(function () {
  "use strict";
  var C = window.CONTENIDO;
  var $app = document.getElementById("app");
  var CLAVE = "aprender-ia-v1";
  var INTERVALOS = [1, 1, 3, 7, 14]; // días según la caja (0 = fallada)
  var TOPE_REPASO = 15;

  /* ---------- Estado ---------- */
  var guardable = true;
  function estadoInicial() {
    return { ruta: null, meta: 3, desfase: 0, puntos: 0, lecciones: {}, items: {}, misiones: {}, semana: { inicio: null, hechas: [] }, insignias: [] };
  }
  var S = (function () {
    try { var t = localStorage.getItem(CLAVE); if (t) return Object.assign(estadoInicial(), JSON.parse(t)); }
    catch (e) { guardable = false; }
    return estadoInicial();
  })();
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) { guardable = false; } }

  /* ---------- Fechas (con desfase para simular días en pruebas) ---------- */
  function hoy() { var d = new Date(); d.setDate(d.getDate() + (S.desfase || 0)); return iso(d); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function sumarDias(f, n) { var d = new Date(f + "T12:00:00"); d.setDate(d.getDate() + n); return iso(d); }
  function lunes(f) { var d = new Date(f + "T12:00:00"); var w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return iso(d); }
  function semanaActual() { var l = lunes(hoy()); if (S.semana.inicio !== l) { S.semana = { inicio: l, hechas: [] }; guardar(); } return S.semana; }

  /* ---------- Utilidades ---------- */
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function md(t) {
    return esc(t || "").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/(^|[^\w*])\*(?!\s)(.+?)\*(?!\w)/g, "$1<i>$2</i>")
      .replace(/`([^`]+)`/g, "<code>$1</code>").replace(/(https?:\/\/[^\s)]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/⟦([\w-]+)\|(.+?)⟧/g, function (m, id, t) { return C.conceptos && C.conceptos[id] ? '<button type="button" class="conc" data-c="' + id + '" aria-expanded="false">' + t + "</button>" : t; });
  }
  function may(t) { return String(t || "").replace(/^([¿¡"«(\s]*)(\S)/, function (m, pre, c) { return pre + c.toUpperCase(); }); }
  function ico(id) { return '<svg aria-hidden="true"><use href="#i-' + id + '"/></svg>'; }
  function img(k, cls, alt) { var el = document.querySelector('#imagenes img[data-k="' + k + '"]'); return el ? '<img class="' + (cls || "") + '" src="' + el.getAttribute("src") + '" alt="' + esc(alt || "") + '">' : ""; }
  function barajar(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function normal(t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9ñ ]/g, " ").replace(/\s+/g, " ").trim(); }
  function enRuta(x) { return !x || x === S.ruta; }
  function preguntaEnRuta(q) { var f = q.flags || []; return !(f.indexOf("F") >= 0 && S.ruta !== "F") && !(f.indexOf("C") >= 0 && S.ruta !== "C"); }
  function nombreRuta(r) { return r === "F" ? "Funcionarios públicos" : "Público general"; }

  /* ---------- Modelo de aprendizaje ---------- */
  function preguntasDe(lid) {
    var L = C.lecciones[lid], out = [];
    L.preguntas.forEach(function (q, i) { if (preguntaEnRuta(q)) out.push({ id: lid + "-p" + i, lid: lid, q: q }); });
    if (L.cierre && L.cierre.resp) out.push({ id: lid + "-c", lid: lid, q: { tipo: "recuerdo", texto: may(L.cierre.texto), resp: L.cierre.resp, nota: L.cierre.nota, flags: [] } });
    return out;
  }
  function itemConcepto(cid) {
    var k = C.conceptos[cid]; if (!k) return null;
    return { id: "concepto:" + cid, lid: k.leccion, concepto: cid, q: { tipo: "recuerdo", concepto: true, texto: "¿Qué es «" + k.termino + "»? Decilo con tus palabras.", resp: k.def, nota: "", flags: [] } };
  }
  function buscarItem(id) { if (id.indexOf("concepto:") === 0) return itemConcepto(id.slice(9)); var lid = id.replace(/-(p\d+|c)$/, ""); var it = preguntasDe(lid).filter(function (x) { return x.id === id; })[0]; return it || null; }
  function registrar(id, ok, enRepaso) {
    var it = S.items[id] || { caja: 0, vence: null, ultimo: null };
    var f = hoy(), pts = 0;
    var aTiempo = enRepaso && it.vence && it.vence >= f;
    if (ok) {
      if (it.ultimo !== f) { pts = (it.caja >= 4 && it.vence > f) ? 0 : (enRepaso ? 15 : 10); if (aTiempo) pts += 5; it.caja = Math.min(it.caja + 1, 4); }
      it.vence = sumarDias(f, INTERVALOS[it.caja]);
      it.ultimo = f;
    } else {
      it.caja = 0; it.vence = sumarDias(f, 1); it.ultimo = f;
    }
    S.items[id] = it; S.puntos += pts; guardar();
    return pts;
  }
  function vencidos() {
    var f = hoy(), out = [];
    Object.keys(S.items).forEach(function (id) { var it = S.items[id]; if (it.vence && it.vence <= f && buscarItem(id)) out.push(id); });
    out.sort(function (a, b) { return (S.items[a].vence < S.items[b].vence ? -1 : 1); });
    return out;
  }
  function estadoLeccion(lid) {
    var L = S.lecciones[lid];
    if (!L || !L.vista) return { k: "nueva", t: "No empezada", i: null };
    var items = preguntasDe(lid), f = hoy();
    var pendiente = items.some(function (x) { var it = S.items[x.id]; return it && it.caja === 0; });
    var dominada = items.length && items.every(function (x) { var it = S.items[x.id]; return it && it.caja >= 2; });
    if (dominada) return { k: "dominada", t: "Dominada", i: "estrella" };
    if (pendiente || items.some(function (x) { var it = S.items[x.id]; return it && it.vence && it.vence <= f; })) return { k: "repasar", t: "Para repasar", i: "hora" };
    if ((L.mejor || 0) >= 70) return { k: "practicada", t: "Practicada", i: "tilde" };
    return { k: "vista", t: "Vista", i: "ver" };
  }
  function chipEstado(lid) { var e = estadoLeccion(lid); return '<span class="estado ' + e.k + '">' + (e.i ? ico(e.i) : "") + e.t + "</span>"; }
  function leyenda() {
    return '<ul class="leyenda" aria-label="Qué significa cada estado">' +
      '<li><span class="estado nueva">No empezada</span></li>' +
      '<li><span class="estado vista">' + ico("ver") + 'Vista</span> leíste la explicación</li>' +
      '<li><span class="estado practicada">' + ico("tilde") + 'Practicada</span> 70 % o más en la práctica</li>' +
      '<li><span class="estado dominada">' + ico("estrella") + 'Dominada</span> acertaste todo en dos días distintos</li>' +
      '<li><span class="estado repasar">' + ico("hora") + 'Para repasar</span> hay preguntas que vuelven hoy</li></ul>';
  }
  function moduloDe(lid) { return C.modulos.filter(function (m) { return m.lecciones.indexOf(lid) >= 0; })[0]; }
  function siguienteLeccion() {
    for (var i = 0; i < C.modulos.length; i++) for (var j = 0; j < C.modulos[i].lecciones.length; j++) {
      var lid = C.modulos[i].lecciones[j]; if (!S.lecciones[lid] || !S.lecciones[lid].hecha) return lid;
    }
    return null;
  }
  function misionDisponible(m) { var L = S.lecciones[m.mision_tras]; return !!(L && L.hecha); }
  function dominioModulo(m) { var n = m.lecciones.filter(function (l) { return estadoLeccion(l).k === "dominada"; }).length; return { n: n, t: m.lecciones.length }; }
  function revisarInsignias() {
    C.modulos.forEach(function (m) { var d = dominioModulo(m); var id = "dominio-" + m.id; if (d.n === d.t && S.insignias.indexOf(id) < 0) S.insignias.push(id); });
    guardar();
  }
  function insigniasLista() {
    var l = C.modulos.map(function (m) { return { id: "dominio-" + m.id, t: "Dominio " + m.id, d: "Dominaste todas las microlecciones de " + m.titulo + "." }; });
    C.modulos.forEach(function (m) { var mi = C.misiones[m.mision]; l.push({ id: "mision-" + mi.id, t: mi.insignia, d: "Superaste la misión " + mi.titulo }); });
    l.push({ id: "repaso-a-tiempo", t: "Al día", d: "Hiciste un repaso el día que tocaba." });
    return l;
  }

  /* ---------- Navegación ---------- */
  var limpiarTeclas = null;
  function onTeclas(fn) { if (limpiarTeclas) limpiarTeclas(); var h = function (e) { if (e.target.matches("input,textarea,select")) { if (e.key === "Enter" && e.target.matches("input")) { fn(e); } return; } fn(e); }; document.addEventListener("keydown", h); limpiarTeclas = function () { document.removeEventListener("keydown", h); }; }
  function pintarBarra(tab) {
    var nav = document.getElementById("tabs"); nav.hidden = !S.ruta;
    nav.querySelectorAll(".tab").forEach(function (a) { if (a.dataset.tab === tab) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    var n = vencidos().length, c = document.getElementById("cuenta-repaso"); c.hidden = !n; c.textContent = Math.min(n, TOPE_REPASO);
  }
  function ir(h) { if (location.hash === h) router(); else location.hash = h; }
  /* ---------- Color por módulo (manual de marca RIL: color de la categoría temática y su gama) ---------- */
  var VARS = { p: "--p", hover: "--p-hover", oscuro: "--p-oscuro", tinte: "--p-tinte", resalte: "--amarillo" };
  function varsModulo(m) {
    if (!m || !m.gama) return "";
    return Object.keys(VARS).map(function (k) { return VARS[k] + ":" + m.gama[k]; }).join(";");
  }
  function tema(m) {
    var st = document.documentElement.style;
    Object.keys(VARS).forEach(function (k) { if (m && m.gama) st.setProperty(VARS[k], m.gama[k]); else st.removeProperty(VARS[k]); });
  }
  function moduloDeMision(id) { return C.modulos.filter(function (m) { return m.mision === id; })[0]; }

  function router() {
    if (limpiarTeclas) { limpiarTeclas(); limpiarTeclas = null; }
    var p = (location.hash || "#/").slice(2).split("/");
    if (!S.ruta && p[0] !== "bienvenida") return ir("#/bienvenida");
    semanaActual();
    var v = { "bienvenida": vBienvenida, "inicio": vInicio, "ruta": vRuta, "modulo": vModulo, "leccion": vLeccion, "repaso": vRepaso, "mision": vMision, "progreso": vProgreso, "fuentes": vFuentes, "consulta": vConceptos, "conceptos": vConceptos, "concepto": vConcepto, "practicar": vPracticar }[p[0]] || vInicio;
    var tab = { modulo: "ruta", leccion: "ruta", mision: "ruta", fuentes: "consulta", conceptos: "consulta", concepto: "consulta", practicar: "consulta" }[p[0]] || p[0] || "inicio";
    var arg = decodeURIComponent(p[1] || "");
    tema(p[0] === "modulo" ? C.modulos.filter(function (m) { return m.id === arg; })[0] : p[0] === "leccion" ? moduloDe(arg) : p[0] === "mision" ? moduloDeMision(arg) : p[0] === "concepto" && C.conceptos[arg] ? C.modulos.filter(function (m) { return m.id === C.conceptos[arg].modulo; })[0] : null);
    pintarBarra(tab);
    v(arg);
    window.scrollTo(0, 0);
    $app.focus({ preventScroll: true });
  }

  /* ---------- Referencias ---------- */
  function bloqueFuentes(codigos, titulo) {
    var refs = (codigos || []).map(function (c) { return C.referencias[c]; }).filter(Boolean);
    if (!refs.length) return "";
    refs.sort(function (a, b) { return a.apa.localeCompare(b.apa, "es"); });
    return '<details class="fuentes"><summary>' + esc(titulo || "Fuentes de esta lección") + ico("mas") + '</summary><ul>' +
      refs.map(function (r) { return '<li>' + md(r.apa) + ' <a href="' + esc(r.url) + '" target="_blank" rel="noopener">Ver fuente' + ico("flecha") + "</a></li>"; }).join("") + '</ul><p class="small"><a href="#/fuentes">Ver toda la bibliografía' + ico("flecha") + "</a></p></details>";
  }

  /* ---------- Vistas ---------- */
  function avisoGuardado() { return guardable ? "" : '<p class="aviso" role="status">' + ico("alerta") + "Este navegador no permite guardar datos. Podés usar la plataforma, pero tu progreso se va a perder al cerrar.</p>"; }

  function vBienvenida() {
    var ruta = S.ruta, meta = S.meta || 3;
    function pintar() {
      $app.innerHTML =
        '<div class="hero"><div><p class="kicker">Formación en inteligencia artificial</p><h1>Entendé la IA <mark>sin vueltas</mark></h1>' +
        '<p class="lead">Microlecciones de 5 a 10 minutos, preguntas para practicar y repasos que vuelven justo cuando estás por olvidarte.</p></div>' + img("cohete", "ilu") + "</div>" +
        avisoGuardado() +
        '<section><p class="kicker">Paso 1</p><h2>¿Desde dónde venís?</h2><p class="muted small">Cambia los ejemplos y algunos casos. Lo podés cambiar después.</p><div class="grid2" role="radiogroup" aria-label="Ruta">' +
        ["F", "C"].map(function (r) {
          return '<button type="button" role="radio" aria-checked="' + (ruta === r) + '" class="card modcard elegir-ruta' + (ruta === r ? " done" : "") + '" data-r="' + r + '" style="text-align:left;background:transparent;cursor:pointer">' +
            '<span class="art">' + img(r === "F" ? "red-de-actores" : "espiral-personas") + '</span><span><span class="h3">' + (r === "F" ? "Trabajo en el Estado" : "Quiero aprender por mi cuenta") + "</span>" +
            '<span class="small">' + (r === "F" ? "Ejemplos de oficinas, expedientes y servicios públicos de Uruguay." : "Ejemplos de la vida cotidiana: el celular, el banco, las redes.") + "</span>" +
            (ruta === r ? '<span class="confirm" style="margin-top:10px">' + ico("tilde") + "Elegida</span>" : "") + "</span></button>";
        }).join("") + "</div></section>" +
        '<section><p class="kicker">Paso 2</p><h2>Tu meta semanal</h2><p class="muted small">Cuántas microlecciones querés hacer por semana. Es una guía, no una obligación.</p><div class="btn-row" role="radiogroup" aria-label="Meta semanal">' +
        [2, 3, 5, 8].map(function (n) { return '<button type="button" role="radio" class="pill elegir-meta" aria-pressed="' + (meta === n) + '" aria-checked="' + (meta === n) + '" data-n="' + n + '">' + n + " por semana</button>"; }).join("") +
        '</div><p class="small muted" style="margin-top:8px">Con 3 por semana terminás este prototipo en unas 5 semanas.</p></section>' +
        '<div class="btn-row"><button class="btn" id="empezar"' + (ruta ? "" : " disabled") + ">Empezar" + ico("flecha") + "</button>" +
        (ruta ? "" : '<span class="small muted">Elegí desde dónde venís para seguir.</span>') + "</div>";
      $app.querySelectorAll(".elegir-ruta").forEach(function (b) { b.onclick = function () { ruta = b.dataset.r; pintar(); }; });
      $app.querySelectorAll(".elegir-meta").forEach(function (b) { b.onclick = function () { meta = +b.dataset.n; pintar(); }; });
      document.getElementById("empezar").onclick = function () { S.ruta = ruta; S.meta = meta; guardar(); ir("#/inicio"); };
    }
    pintar();
  }

  function tarjetaAccion() {
    var v = vencidos(), sig = siguienteLeccion();
    if (v.length) {
      var n = Math.min(v.length, TOPE_REPASO);
      return accion("checklist", "Lo más útil ahora", "Repasar " + n + (n === 1 ? " pregunta" : " preguntas"), "Unos " + Math.max(1, Math.ceil(n * 0.5)) + " minutos. Repasar justo antes de olvidar es lo que más fija.", "#/repaso", "Empezar repaso");
    }
    var misionPend = C.modulos.filter(function (m) { var mi = S.misiones[m.mision]; return misionDisponible(m) && !(mi && mi.superada); })[0];
    if (misionPend && (!sig || moduloDe(sig) !== misionPend || sig === misionPend.mision_tras)) {
      var mi = C.misiones[misionPend.mision];
      return accion(mi.tipo === "clasificar" ? "pasos-juego" : "mano-bandera", "Misión desbloqueada", mi.titulo, "Poné a prueba lo que aprendiste con casos.", "#/mision/" + mi.id, "Jugar la misión", moduloDeMision(mi.id));
    }
    if (sig) {
      var L = C.lecciones[sig], emp = !!S.lecciones[sig];
      return accion(moduloDe(sig).ilus, emp ? "Seguí donde dejaste" : "Lo que sigue", L.id + " · " + L.titulo, L.min + " minutos. " + L.objetivo.charAt(0).toUpperCase() + L.objetivo.slice(1), "#/leccion/" + sig, emp ? "Continuar" : "Empezar", moduloDe(sig));
    }
    return accion("persona-crecimiento", "Todo al día", "Terminaste el prototipo", "Volvé cuando tengas repasos pendientes: te vamos a esperar con pocas preguntas.", "#/progreso", "Ver tu progreso");
  }
  function accion(il, kick, tit, txt, href, btn, mod) {
    return '<div class="accion" style="' + varsModulo(mod) + '"><div class="art">' + img(il) + '</div><div><p class="kicker">' + esc(kick) + "</p><h3 style=\"font-size:26px\">" + esc(tit) + '</h3><p class="small" style="margin:4px 0 14px">' + esc(txt) + '</p><a class="btn" href="' + href + '">' + esc(btn) + ico("flecha") + "</a></div></div>";
  }
  function vInicio() {
    var sem = semanaActual(), hechas = sem.hechas.length;
    $app.innerHTML =
      '<div class="hero"><div><p class="kicker">' + nombreRuta(S.ruta) + "</p><h1>Hola, <mark>¿seguimos?</mark></h1>" +
      '<p class="lead">Una acción por vez. Arrancá por lo que te proponemos acá abajo.</p></div>' + img("telescopio", "ilu") + "</div>" +
      avisoGuardado() + tarjetaAccion() +
      '<section><div class="gridauto">' +
      '<div class="card"><p class="kicker">Meta de la semana</p><div class="avance"><div class="barra"><i style="width:' + Math.min(100, hechas / S.meta * 100) + '%"></i></div>' + hechas + "/" + S.meta + "</div>" +
      '<p class="small muted" style="margin:8px 0 0">' + (hechas >= S.meta ? "Cumpliste tu meta. Lo que sumes ahora es extra." : "Microlecciones terminadas desde el lunes.") + "</p></div>" +
      C.modulos.map(function (m) { var d = dominioModulo(m); return '<div class="card"><p class="kicker">Dominio ' + m.id + '</p><div class="avance"><div class="barra"><i style="width:' + (d.n / d.t * 100) + '%"></i></div>' + d.n + "/" + d.t + '</div><p class="small muted" style="margin:8px 0 0">Microlecciones dominadas.</p></div>'; }).join("") +
      "</div></section>" +
      '<section><p class="kicker">Tu ruta</p><h2>Módulos</h2><div class="gridmods">' +
      C.modulos.map(tarjetaModulo).join("") + "</div></section>";
  }
  function tarjetaModulo(m) {
    var vistas = m.lecciones.filter(function (l) { return S.lecciones[l] && S.lecciones[l].hecha; }).length;
    var min = m.lecciones.reduce(function (a, l) { return a + C.lecciones[l].min; }, 0);
    return '<a class="card modcard" style="' + varsModulo(m) + '" href="#/modulo/' + m.id + '"><div class="art">' + img(m.ilus) + '</div><div><p class="kicker">' + m.id + "</p><h3>" + esc(m.titulo) + '</h3><span class="small">' + esc(m.bajada) + "</span>" +
      '<ul class="facts"><li>' + ico("hora") + min + ' min</li><li>' + ico("tilde") + vistas + "/" + m.lecciones.length + " hechas</li></ul></div></a>";
  }
  function vRuta() {
    $app.innerHTML = '<div class="hero"><div><p class="kicker">Ruta guiada, acceso libre</p><h1>Tu <mark>ruta</mark></h1><p class="lead">Te sugerimos un orden, pero podés entrar a cualquier microlección. Si ya sabés un tema, practicá directo.</p></div>' + img("pasos-juego", "ilu") + "</div>" +
      '<section><div class="gridmods">' + C.modulos.map(tarjetaModulo).join("") + "</div></section>";
  }
  function vModulo(id) {
    var m = C.modulos.filter(function (x) { return x.id === id; })[0]; if (!m) return ir("#/ruta");
    var mi = C.misiones[m.mision], ms = S.misiones[mi.id], disp = misionDisponible(m);
    var filas = m.lecciones.map(function (lid, i) {
      var L = C.lecciones[lid], hecha = S.lecciones[lid] && S.lecciones[lid].hecha;
      var html = '<li><a class="fila' + (hecha ? " done" : "") + '" href="#/leccion/' + lid + '"><span class="num">' + lid.replace(m.id, "").replace(/^\./, "") + '</span><div><h3>' + esc(L.titulo) + '</h3><span class="meta">' + L.min + " min · " + esc(may(L.objetivo)) + "</span></div>" + chipEstado(lid) + "</a></li>";
      if (lid === m.mision_tras) {
        html += '<li><a class="fila' + (ms && ms.superada ? " done" : "") + (disp ? "" : " candado") + '" href="' + (disp ? "#/mision/" + mi.id : "#/leccion/" + lid) + '"><span class="num">' + ico(disp ? "estrella" : "candado").replace("<svg", '<svg style="width:30px;height:30px"') + '</span><div><h3>Misión: ' + esc(mi.titulo) + '</h3><span class="meta">' +
          (disp ? (ms && ms.superada ? "Superada · insignia " + esc(mi.insignia) : "Disponible · ganás la insignia " + esc(mi.insignia)) : "Se desbloquea al terminar " + lid) + '</span></div><span class="estado' + (ms && ms.superada ? " dominada" : "") + '">' + (ms && ms.superada ? ico("estrella") + "Superada" : disp ? "Jugar" : "Bloqueada") + "</span></a></li>";
      }
      return html;
    }).join("");
    $app.innerHTML = '<div class="hero"><div><p class="kicker">Módulo ' + m.id + "</p><h1" + (Math.max.apply(null, m.titulo.split(" ").map(function (w) { return w.length; })) > 12 ? ' class="largo"' : "") + ">" + esc(m.titulo) + '</h1><p class="lead">' + esc(m.bajada) + "</p></div>" + img(m.ilus, "ilu") + "</div>" +
      franjaConceptos(m) + leyenda() + '<ol class="lista">' + filas + '</ol><p style="margin-top:20px"><a class="link" href="#/ruta">' + ico("volver") + "Volver a la ruta</a> · <a class=\"link\" href=\"#/fuentes/" + m.id + "\">Fuentes de este módulo" + ico("flecha") + "</a> · <a class=\"link\" href=\"#/conceptos/" + m.id + "\">Conceptos de este módulo" + ico("flecha") + "</a></p>";
  }

  /* ---------- Preguntas (lección y repaso) ---------- */
  function pintarPregunta(cont, item, alTerminar) {
    var q = item.q, conSeg = (q.flags || []).indexOf("S") >= 0, seg = null, elegido = null, secuencia = [], respondida = false;
    var letras = "ABCD";
    var orden = q.tipo === "orden" ? barajar(q.items) : null;
    var derechas = q.tipo === "unir" ? barajar(q.pares.map(function (p) { return p[1]; })) : null;
    var unirSel = {};
    function listo() {
      if (conSeg && !seg && q.tipo !== "recuerdo") return false;
      if (q.tipo === "mc" || q.tipo === "vf") return elegido !== null;
      if (q.tipo === "orden") return secuencia.length === q.items.length;
      if (q.tipo === "unir") return q.pares.every(function (p, i) { return unirSel[i]; });
      if (q.tipo === "recuerdo") return true;
    }
    function pintar() {
      var h = '<div class="pregunta"><p class="kicker">' + ({ mc: "Elegí una opción", vf: "Verdadero o falso", orden: "Ordená", unir: "Uní", recuerdo: q.concepto ? "Concepto clave · sin mirar" : "Sin mirar" }[q.tipo]) + "</p><h3>" + md(q.texto) + "</h3>";
      if (conSeg && q.tipo !== "recuerdo") {
        h += '<div class="seguridad" role="radiogroup" aria-label="¿Qué tan seguro estás?"><span class="lbl">Antes de responder, ¿qué tan seguro estás?</span>' +
          [["seguro", "Seguro"], ["dudo", "Dudo"], ["nose", "No sé"]].map(function (s) { return '<button type="button" class="pill seg" role="radio" aria-checked="' + (seg === s[0]) + '" aria-pressed="' + (seg === s[0]) + '" data-s="' + s[0] + '"' + (respondida ? " disabled" : "") + ">" + s[1] + "</button>"; }).join("") + "</div>";
      }
      var bloqueado = respondida || (conSeg && !seg && q.tipo !== "recuerdo");
      if (q.tipo === "mc" || q.tipo === "vf") {
        var ops = q.tipo === "mc" ? q.opciones : [{ t: "Verdadero", ok: q.ok }, { t: "Falso", ok: !q.ok }];
        h += '<div class="opciones">' + ops.map(function (o, i) {
          var cls = "", marca = "";
          if (respondida) { if (o.ok) { cls = " correcta"; marca = '<span class="marca">' + ico("tilde") + "Correcta</span>"; } else if (i === elegido) { cls = " incorrecta"; marca = '<span class="marca">' + ico("cruz") + "Tu respuesta</span>"; } }
          return '<button type="button" class="opcion op' + cls + '" data-i="' + i + '" aria-pressed="' + (elegido === i) + '"' + (bloqueado ? " disabled" : "") + '><span class="letra">' + (q.tipo === "vf" ? (i ? "F" : "V") : letras[i]) + "</span><span>" + md(o.t) + "</span>" + marca + "</button>";
        }).join("") + "</div>";
      } else if (q.tipo === "orden") {
        h += '<div class="secuencia" aria-live="polite">' + (secuencia.length ? secuencia.map(function (t, i) { return '<span class="item"><b>' + (i + 1) + "</b>" + esc(t) + "</span>"; }).join("") : '<span class="vacio">Tocá los elementos en el orden correcto.</span>') + "</div>" +
          '<div class="chips">' + orden.map(function (t, i) { return '<button type="button" class="chip ch" data-i="' + i + '"' + (bloqueado || secuencia.indexOf(t) >= 0 ? " disabled" : "") + ">" + esc(t) + "</button>"; }).join("") + "</div>" +
          (secuencia.length && !respondida ? '<button type="button" class="link" id="borrar">' + ico("volver") + "Empezar de nuevo</button>" : "");
      } else if (q.tipo === "unir") {
        h += '<div class="unir">' + q.pares.map(function (p, i) {
          return "<label><span>" + esc(may(p[0])) + '</span><select data-i="' + i + '"' + (bloqueado ? " disabled" : "") + '><option value="">Elegí…</option>' + derechas.map(function (d) { return '<option' + (unirSel[i] === d ? " selected" : "") + ">" + esc(d) + "</option>"; }).join("") + "</select></label>";
        }).join("") + "</div>";
      } else if (q.tipo === "recuerdo") {
        h += '<label class="sr" for="recuerdo">Tu respuesta</label><input class="respuesta" id="recuerdo" autocomplete="off" placeholder="' + (q.concepto ? "Escribilo antes de ver la definición (opcional)" : "Escribí lo que recuerdes") + '"' + (respondida ? " disabled" : "") + ">";
      }
      h += '<div id="fb" aria-live="polite"></div>';
      h += '<div class="pie-paso"><span class="teclas">' + (q.tipo === "mc" || q.tipo === "vf" ? "Teclas: <kbd>1</kbd>–<kbd>" + (q.tipo === "vf" ? 2 : q.opciones.length) + "</kbd> para elegir, <kbd>Enter</kbd> para confirmar" : "<kbd>Enter</kbd> para confirmar") + '</span><button class="btn" id="confirmar"' + (listo() ? "" : " disabled") + ">" + (q.tipo === "recuerdo" ? "Ver respuesta" : "Confirmar") + ico("tilde") + "</button></div></div>";
      cont.innerHTML = h;
      cont.querySelectorAll(".seg").forEach(function (b) { b.onclick = function () { seg = b.dataset.s; pintar(); }; });
      cont.querySelectorAll(".op").forEach(function (b) { b.onclick = function () { elegido = +b.dataset.i; pintar(); }; });
      cont.querySelectorAll(".ch").forEach(function (b) { b.onclick = function () { secuencia.push(orden[+b.dataset.i]); pintar(); }; });
      var bo = cont.querySelector("#borrar"); if (bo) bo.onclick = function () { secuencia = []; pintar(); };
      cont.querySelectorAll(".unir select").forEach(function (s) { s.onchange = function () { unirSel[s.dataset.i] = s.value; var b = cont.querySelector("#confirmar"); b.disabled = !listo(); }; });
      var bc = cont.querySelector("#confirmar"); if (bc) bc.onclick = confirmar;
      var r = cont.querySelector("#recuerdo"); if (r && !respondida) r.focus();
    }
    function confirmar() {
      if (respondida || !listo()) return;
      if (q.tipo === "recuerdo") return revelar();
      var ok;
      if (q.tipo === "mc") ok = q.opciones[elegido].ok;
      else if (q.tipo === "vf") ok = (elegido === 0) === q.ok;
      else if (q.tipo === "orden") ok = secuencia.join("|") === q.items.join("|");
      else if (q.tipo === "unir") ok = q.pares.every(function (p, i) { return unirSel[i] === p[1]; });
      respondida = true; pintar(); mostrarFeedback(ok);
    }
    function respuestaCorrecta() {
      if (q.tipo === "mc") return q.opciones.filter(function (o) { return o.ok; })[0].t;
      if (q.tipo === "vf") return q.ok ? "Verdadero." : "Falso.";
      if (q.tipo === "orden") return q.items.join(" → ");
      if (q.tipo === "unir") return q.pares.map(function (p) { return may(p[0]) + " → " + p[1]; }).join(" · ");
    }
    function mostrarFeedback(ok) {
      var fb = cont.querySelector("#fb");
      var alerta = !ok && seg === "seguro" ? '<p class="alerta">Estabas seguro y no era así. Justamente estos errores son los que mejor se corrigen: leé con atención la explicación.</p>' : "";
      fb.innerHTML = '<div class="feedback' + (ok ? "" : " mal") + '"><p class="tit">' + ico(ok ? "tilde" : "cruz") + (ok ? "Correcto" : "No es así") + "</p>" +
        (ok ? "" : "<p><b>Respuesta correcta:</b> " + md(respuestaCorrecta()) + "</p>") + (q.expl ? "<p>" + md(may(q.expl)) + "</p>" : "") + alerta + "</div>";
      siguiente(ok);
    }
    function revelar() {
      respondida = true;
      var escrito = (cont.querySelector("#recuerdo") || {}).value || "";
      var parecido = !q.concepto && escrito && normal(q.resp).split(" ").some(function (w) { return w.length > 3 && normal(escrito).indexOf(w) >= 0; });
      pintar();
      cont.querySelector("#recuerdo").value = escrito;
      var fb = cont.querySelector("#fb");
      fb.innerHTML = '<div class="feedback"><p class="tit">' + ico("ver") + (q.concepto ? "Definición</p><p>" + md(q.resp) : "Respuesta</p><p><b>" + md(may(q.resp)) + "</b>") + (q.nota ? " " + md(q.nota) : "") + "</p>" +
        (parecido ? '<p class="small muted">Tu respuesta se parece. Igual, decidí vos.</p>' : "") +
        '<p>¿La recordabas?</p><div class="btn-row"><button class="btn" id="sabia">' + ico("tilde") + 'Sí, la sabía</button><button class="btn btn-sec" id="nosabia">' + ico("cruz") + "No la sabía</button></div></div>";
      cont.querySelector(".pie-paso").hidden = true;
      cont.querySelector("#sabia").onclick = function () { terminar(true); };
      cont.querySelector("#nosabia").onclick = function () { terminar(false); };
      cont.querySelector("#sabia").focus();
    }
    var cerrado = false;
    function terminar(ok) { if (cerrado) return; cerrado = true; alTerminar(ok, seg); }
    function siguiente(ok) {
      var pie = cont.querySelector(".pie-paso");
      pie.innerHTML = '<span class="teclas"><kbd>Enter</kbd> para seguir</span><button class="btn" id="seguir">Seguir' + ico("flecha") + "</button>";
      var b = pie.querySelector("#seguir"); b.focus(); b.onclick = function () { terminar(ok); };
    }
    onTeclas(function (e) {
      if (/^[1-4]$/.test(e.key) && !respondida && (q.tipo === "mc" || q.tipo === "vf")) {
        var i = +e.key - 1, n = q.tipo === "vf" ? 2 : q.opciones.length;
        if (i < n && !(conSeg && !seg)) { elegido = i; pintar(); }
      } else if (e.key === "Enter") {
        if (e.target.matches("button")) return; // el botón enfocado ya responde
        e.preventDefault();
        if (!respondida) confirmar(); else { var s = cont.querySelector("#seguir"); if (s) s.click(); }
      }
    });
    pintar();
  }

  /* ---------- Lección ---------- */
  function armarPasos(lid) {
    var L = C.lecciones[lid], pasos = [];
    pasos.push({ tipo: "arranque" });
    var exp = L.explicacion.filter(function (e) { return enRuta(e.ruta); });
    var qs = preguntasDe(lid).filter(function (x) { return x.q.tipo !== "recuerdo"; });
    var qi = 0;
    exp.forEach(function (e, i) {
      pasos.push({ tipo: "exp", e: e, n: i + 1, total: exp.length });
      if (i % 2 === 1 && i < exp.length - 1 && qi < qs.length - 1) pasos.push({ tipo: "preg", item: qs[qi++] });
    });
    if (L.caso || L.ejemplo[S.ruta] || L.mito || L.esquema || L.tarea) pasos.push({ tipo: "cierre-exp" });
    while (qi < qs.length) pasos.push({ tipo: "preg", item: qs[qi++] });
    if (L.cierre) pasos.push({ tipo: "cierre" });
    pasos.push({ tipo: "resumen" });
    return pasos;
  }
  function flujo(t) {
    if (t.indexOf("→") < 0) return '<p style="margin:6px 0 0">' + md(t) + "</p>";
    var lineas = t.split(/\.\s+(?=[A-ZÁÉÍÓÚ])/);
    return lineas.map(function (l) {
      var m = l.match(/^([^:→]{2,40}):\s*(.+)$/), et = m ? m[1] : null, cuerpo = m ? m[2] : l;
      if (cuerpo.indexOf("→") < 0) return '<p style="margin:6px 0 0">' + md(l) + "</p>";
      return (et ? '<p class="small" style="margin:10px 0 0"><b>' + esc(may(et)) + "</b></p>" : "") + '<div class="flujo">' + cuerpo.replace(/\.$/, "").split("→").map(function (s) { return "<span>" + md(s.trim()) + "</span>"; }).join(ico("flecha")) + "</div>";
    }).join("");
  }
  function vLeccion(lid) {
    var L = C.lecciones[lid]; if (!L) return ir("#/ruta");
    var m = moduloDe(lid), pasos = armarPasos(lid), i = 0, aciertos = 0, total = 0, ganados = 0;
    var st = S.lecciones[lid] = S.lecciones[lid] || {}; guardar();
    function seg() { return '<div class="segmentos" aria-hidden="true">' + pasos.map(function (p, k) { return '<i class="' + (k < i ? "ok" : k === i ? "act" : "") + '"></i>'; }).join("") + "</div>"; }
    function cab() { return '<p class="kicker" style="margin-top:20px"><a href="#/modulo/' + m.id + '" style="color:inherit">' + m.id + "</a> · " + lid + " · " + L.min + " min</p>" + seg() + '<p class="sr" aria-live="polite">Paso ' + (i + 1) + " de " + pasos.length + "</p>"; }
    function avanzar() { i++; pintar(); window.scrollTo(0, 0); }
    function boton(txt) { return '<div class="pie-paso"><span class="teclas"><kbd>Enter</kbd> para seguir</span><button class="btn" id="seguir">' + (txt || "Seguir") + ico("flecha") + "</button></div>"; }
    function pintar() {
      if (limpiarTeclas) { limpiarTeclas(); limpiarTeclas = null; }
      var p = pasos[i], h = '<div class="player">' + cab() + '<div class="paso">';
      if (p.tipo === "arranque") {
        h += "<h1>" + esc(L.titulo) + '</h1><p class="lead"><b>Al terminar podés:</b> ' + esc(L.objetivo) + "</p>" +
          '<div class="caja"><p class="kicker">Para arrancar</p><p class="cuerpo" style="margin:0">' + md(may(L.arranque.texto)) + "</p>" +
          (L.arranque.opciones.length ? '<div class="btn-row" style="margin-top:12px">' + L.arranque.opciones.map(function (o) { return '<button class="pill arr" aria-pressed="' + (st.arranque === o) + '">' + esc(o) + "</button>"; }).join("") + '</div><p class="small muted" id="arr-nota">' + (st.arranque ? "Anotado. Al final vas a ver si cambió tu idea." : "No suma puntos: es para que actives lo que ya sabés.") + "</p>" : '<p class="small muted">Pensalo unos segundos antes de seguir.</p>') +
          "</div>" + boton("Empezar");
      } else if (p.tipo === "exp") {
        h += '<p class="kicker">Explicación ' + p.n + " de " + p.total + "</p>" + (p.e.ruta ? '<span class="ruta-tag">' + (p.e.ruta === "F" ? "En el Estado" : "En tu vida") + "</span>" : "") +
          '<div class="cuerpo"><p style="margin:0">' + md(p.e.t) + "</p>" + (p.e.sub ? "<ul>" + p.e.sub.map(function (s) { return "<li>" + md(s) + "</li>"; }).join("") + "</ul>" : "") + "</div>" + boton();
      } else if (p.tipo === "cierre-exp") {
        h += '<p class="kicker">Para fijarlo</p><h2>Bajalo a tierra</h2>';
        if (L.caso) h += '<div class="caja"><p class="kicker">Caso uruguayo</p><p style="margin:0">' + md(L.caso) + "</p></div>";
        if (L.ejemplo[S.ruta]) h += '<div class="caja"><p class="kicker">' + (S.ruta === "F" ? "En tu trabajo" : "En tu vida") + '</p><p style="margin:0">' + md(L.ejemplo[S.ruta]) + "</p></div>";
        if (L.esquema) h += '<div class="caja"><p class="kicker">Esquema</p>' + flujo(L.esquema) + "</div>";
        if (L.mito) h += '<div class="caja mito"><p class="kicker">Mito frecuente</p><p style="margin:0">' + md(L.mito) + "</p></div>";
        if (L.tarea) h += '<div class="caja"><p class="kicker">Tarea afuera, opcional</p><p style="margin:0">' + md(L.tarea) + '</p><p class="small muted" style="margin:8px 0 0">Hacela con tu propia herramienta. No se corrige en la plataforma.</p></div>';
        h += boton();
      } else if (p.tipo === "preg" || p.tipo === "cierre") {
        h += '<div id="q"></div>';
      } else if (p.tipo === "resumen") {
        var pct = total ? Math.round(aciertos / total * 100) : 0;
        st.vista = true; if (!st.hecha) st.hecha = hoy(); st.mejor = Math.max(st.mejor || 0, pct);
        var sem = semanaActual(); if (sem.hechas.indexOf(lid) < 0) sem.hechas.push(lid);
        guardar(); revisarInsignias();
        var e = estadoLeccion(lid), sig = m.lecciones[m.lecciones.indexOf(lid) + 1], misionAhora = lid === m.mision_tras && !(S.misiones[m.mision] || {}).superada;
        h += '<div class="celebra">' + img(m.ilus, "", "").replace("<img", '<img style="width:90px"') + '<div><p class="kicker">Microlección terminada</p><h2 style="margin:0">' + (pct >= 70 ? "Bien <mark>hecho</mark>" : "Sumaste <mark>práctica</mark>") + "</h2></div></div>" +
          '<div class="grid3" style="margin-top:20px"><div class="card"><p class="kicker">Aciertos</p><p class="resumen-num" style="margin:0">' + aciertos + "/" + total + '</p></div><div class="card"><p class="kicker">Puntos de aprendizaje</p><p class="resumen-num" style="margin:0">+' + ganados + '</p></div><div class="card"><p class="kicker">Estado</p><p style="margin:8px 0 0">' + chipEstado(lid) + '</p><p class="small muted">' +
          (e.k === "repasar" ? "Lo que fallaste vuelve mañana en tu repaso." : "Para dominarla, acertá de nuevo en otro día.") + "</p></div></div>" +
          (st.arranque ? '<p class="small muted" style="margin-top:14px">Al empezar respondiste «' + esc(st.arranque) + "». ¿Cambió tu idea?</p>" : "") +
          '<div class="btn-row" style="margin-top:22px">' +
          (misionAhora ? '<a class="btn" href="#/mision/' + m.mision + '">Jugar la misión' + ico("flecha") + "</a>" : sig ? '<a class="btn" href="#/leccion/' + sig + '">Siguiente: ' + sig + ico("flecha") + "</a>" : '<a class="btn" href="#/inicio">Volver al inicio' + ico("flecha") + "</a>") +
          '<a class="link" href="#/modulo/' + m.id + '">Ver el módulo' + ico("flecha") + "</a></div>" + bloqueFuentes(L.fuentes);
      }
      h += "</div></div>";
      $app.innerHTML = h;
      $app.querySelectorAll(".arr").forEach(function (b) { b.onclick = function () { st.arranque = b.textContent; guardar(); pintar(); }; });
      activarConceptos($app);
      var s = $app.querySelector("#seguir");
      if (s) { s.onclick = avanzar; onTeclas(function (e) { if (e.key === "Enter" && !e.target.matches("button")) { e.preventDefault(); avanzar(); } }); }
      if (p.tipo === "preg" || p.tipo === "cierre") {
        var item = p.tipo === "preg" ? p.item : preguntasDe(lid).filter(function (x) { return x.q.tipo === "recuerdo"; })[0];
        if (p.tipo === "cierre" && !item) { // cierre abierto, sin puntaje
          $app.querySelector("#q").innerHTML = '<div class="pregunta"><p class="kicker">Para cerrar</p><h3>' + md(may(L.cierre.texto)) + '</h3><label class="sr" for="abierta">Tu respuesta</label><textarea class="respuesta" id="abierta" placeholder="Escribí tu respuesta (no se corrige ni se guarda)"></textarea><p class="small muted">No tiene respuesta correcta ni suma puntos.</p>' + boton() + "</div>";
          $app.querySelector("#seguir").onclick = avanzar; return;
        }
        if (p.tipo === "cierre") $app.querySelector("#q").insertAdjacentHTML("beforebegin", '<p class="small muted">Última: respondé sin mirar. Es lo que más ayuda a recordar.</p>');
        pintarPregunta($app.querySelector("#q"), item, function (ok) {
          total += 1; if (ok) aciertos += 1;
          ganados += registrar(item.id, ok, false);
          avanzar();
        });
      }
    }
    pintar();
  }

  /* ---------- Repaso ---------- */
  function vRepaso() {
    var cola = vencidos().slice(0, TOPE_REPASO), i = 0, ok = 0, ganados = 0, fallados = [];
    if (!cola.length) {
      var prox = Object.keys(S.items).map(function (k) { return S.items[k].vence; }).filter(Boolean).sort()[0];
      $app.innerHTML = '<div class="hero"><div><p class="kicker">Repaso</p><h1>Estás <mark>al día</mark></h1><p class="lead">' +
        (Object.keys(S.items).length ? "No tenés preguntas para repasar hoy." + (prox ? " La próxima vuelve el " + prox.split("-").reverse().join("/") + "." : "") : "Todavía no hiciste ninguna microlección. Cuando practiques, las preguntas van a volver acá en el momento justo.") +
        '</p><div class="btn-row" style="margin-top:20px"><a class="btn" href="#/inicio">Volver al inicio' + ico("flecha") + "</a></div></div>" + img("checklist", "ilu") + "</div>" +
        '<div class="card"><p class="kicker">Cómo funciona</p><p style="margin:0">Cada pregunta que acertás vuelve cada vez más espaciada: al día siguiente, a los 3 días, a la semana y a las 2 semanas. Si fallás, vuelve mañana. Cuesta un poco más que releer, pero es lo que más fija.</p></div>' +
        '<div class="card" style="margin-top:12px"><p class="kicker">Mientras tanto</p><p style="margin:0 0 6px">Probá recordar los conceptos clave de lo que ya viste. Los que no sepas vuelven a tu repaso.</p><a class="link" href="#/practicar">Ponete a prueba' + ico("flecha") + "</a></div>";
      return;
    }
    function pintar() {
      if (i >= cola.length) {
        if (ok && S.insignias.indexOf("repaso-a-tiempo") < 0) { S.insignias.push("repaso-a-tiempo"); guardar(); }
        revisarInsignias(); tema(null);
        $app.innerHTML = '<div class="player"><div class="paso"><div class="celebra">' + img("checklist", "", "").replace("<img", '<img style="width:90px"') + '<div><p class="kicker">Repaso terminado</p><h2 style="margin:0">Hecho por <mark>hoy</mark></h2></div></div>' +
          '<div class="grid2" style="margin-top:20px"><div class="card"><p class="kicker">Recordaste</p><p class="resumen-num" style="margin:0">' + ok + "/" + cola.length + '</p></div><div class="card"><p class="kicker">Puntos de aprendizaje</p><p class="resumen-num" style="margin:0">+' + ganados + "</p></div></div>" +
          (fallados.length ? '<p style="margin-top:16px">Vuelven mañana: ' + fallados.map(function (f) { return "<b>" + f + "</b>"; }).join(", ") + ". Si querés, repasá la explicación.</p>" : "") +
          '<div class="btn-row" style="margin-top:20px"><a class="btn" href="#/inicio">Volver al inicio' + ico("flecha") + "</a>" + (fallados.length ? '<a class="link" href="#/leccion/' + fallados[0] + '">Ver ' + fallados[0] + ico("flecha") + "</a>" : "") + "</div></div></div>";
        pintarBarra("repaso"); return;
      }
      var item = buscarItem(cola[i]), L = C.lecciones[item.lid];
      tema(moduloDe(item.lid));
      $app.innerHTML = '<div class="player"><p class="kicker" style="margin-top:20px">Repaso · ' + (i + 1) + " de " + cola.length + " · " + (item.concepto ? "Concepto clave · se explica en " + item.lid : item.lid + " " + esc(L.titulo)) + '</p><div class="segmentos" aria-hidden="true">' + cola.map(function (c, k) { return '<i class="' + (k < i ? "ok" : k === i ? "act" : "") + '"></i>'; }).join("") + '</div><div class="paso" id="q"></div></div>';
      pintarPregunta($app.querySelector("#q"), item, function (bien) {
        if (bien) ok++; else if (fallados.indexOf(item.lid) < 0) fallados.push(item.lid);
        ganados += registrar(item.id, bien, true); i++; pintar(); window.scrollTo(0, 0);
      });
    }
    pintar();
  }

  /* ---------- Misiones ---------- */
  function vMision(id) {
    var mi = C.misiones[id]; if (!mi) return ir("#/ruta");
    var m = C.modulos.filter(function (x) { return x.mision === id; })[0];
    if (!misionDisponible(m)) return ir("#/modulo/" + m.id);
    var lista = (mi.tipo === "clasificar" ? mi.tarjetas : mi.piezas).filter(function (t) { return enRuta(t.ruta); });
    lista = mi.tipo === "clasificar" ? barajar(lista) : lista;
    var i = -1, puntos = 0, max = mi.tipo === "clasificar" ? lista.length : lista.length * 2, minimo = mi.minimo;
    function intro() {
      $app.innerHTML = '<div class="hero"><div><p class="kicker">Misión · ' + m.id + "</p><h1>" + esc(mi.titulo) + '</h1><p class="lead">' +
        (mi.tipo === "clasificar" ? "Van a aparecer " + lista.length + " tarjetas. " + esc(mi.consigna || "") : "Van a aparecer " + lista.length + " mensajes, llamadas y videos. Decidí si son confiables y qué harías.") + "</p>" +
        '<ul class="facts"><li>' + ico("estrella") + "Insignia: " + esc(mi.insignia) + "</li><li>" + ico("tilde") + "Para superarla: " + minimo + " de " + max + "</li></ul>" +
        '<div class="btn-row" style="margin-top:20px"><button class="btn" id="go">Empezar' + ico("flecha") + "</button></div></div>" + img(mi.tipo === "clasificar" ? "pasos-juego" : "mano-bandera", "ilu") + "</div>" +
        (mi.tipo !== "clasificar" ? '<p class="aviso">' + ico("alerta") + "Todos los mensajes son ejemplos ficticios con fines educativos. No usan personas ni marcas reales.</p>" : "");
      document.getElementById("go").onclick = function () { i = 0; pintar(); };
      onTeclas(function (e) { if (e.key === "Enter" && !e.target.matches("button")) { i = 0; pintar(); } });
    }
    function pie(html) { return '<div class="pie-paso">' + html + "</div>"; }
    function pintar() {
      if (i >= lista.length) return final();
      var t = lista[i], h = '<div class="player"><p class="kicker" style="margin-top:20px">' + esc(mi.titulo) + " · " + (i + 1) + " de " + lista.length + '</p><div class="segmentos" aria-hidden="true">' + lista.map(function (x, k) { return '<i class="' + (k < i ? "ok" : k === i ? "act" : "") + '"></i>'; }).join("") + '</div><div class="paso">';
      if (mi.tipo === "clasificar") {
        h += '<div class="pieza">' + md(t.t) + '</div><p class="kicker" style="margin-top:18px">¿En qué caja va?</p><div class="cajas">' +
          mi.cajas.map(function (c, k) { return '<button class="opcion caja-b" data-c="' + c.id + '"><span class="letra">' + (k + 1) + "</span><span>" + esc(c.t) + "</span></button>"; }).join("") + '</div><div id="fb" aria-live="polite"></div>' +
          pie('<span class="teclas"><kbd>1</kbd>–<kbd>' + mi.cajas.length + '</kbd> para elegir</span>');
      } else {
        var mt = t.t.match(/^([^:]{3,60}):\s*(.+)$/), tipo = mt ? mt[1] : "Mensaje", cuerpo = mt ? mt[2] : t.t;
        h += '<div class="pieza"><span class="tipo">' + esc(tipo) + "</span>" + md(cuerpo) + '<span class="ficticio">Ejemplo ficticio con fines educativos</span></div><div id="etapa"></div><div id="fb" aria-live="polite"></div>';
      }
      h += "</div></div>";
      $app.innerHTML = h;
      if (mi.tipo === "clasificar") clasificar(t); else realFalso(t);
    }
    function clasificar(t) {
      var hecho = false;
      function elegir(c) {
        if (hecho) return; hecho = true;
        var ok = c === t.caja; if (ok) puntos++;
        $app.querySelectorAll(".caja-b").forEach(function (b) { b.disabled = true; if (b.dataset.c === t.caja) { b.classList.add("correcta"); b.insertAdjacentHTML("beforeend", '<span class="marca">' + ico("tilde") + "Correcta</span>"); } else if (b.dataset.c === c) { b.classList.add("incorrecta"); b.insertAdjacentHTML("beforeend", '<span class="marca">' + ico("cruz") + "Tu respuesta</span>"); } });
        var caja = mi.cajas.filter(function (x) { return x.id === t.caja; })[0].t;
        $app.querySelector("#fb").innerHTML = '<div class="feedback' + (ok ? "" : " mal") + '"><p class="tit">' + ico(ok ? "tilde" : "cruz") + (ok ? "Correcto" : "Va en: " + esc(caja)) + "</p><p>" + md(t.expl) + "</p></div>";
        $app.querySelector(".pie-paso").innerHTML = '<span class="teclas"><kbd>Enter</kbd> para seguir</span><button class="btn" id="seguir">Seguir' + ico("flecha") + "</button>";
        var s = $app.querySelector("#seguir"); s.focus(); s.onclick = function () { i++; pintar(); };
      }
      $app.querySelectorAll(".caja-b").forEach(function (b) { b.onclick = function () { elegir(b.dataset.c); }; });
      onTeclas(function (e) {
        if (/^[1-9]$/.test(e.key) && +e.key <= mi.cajas.length) elegir(mi.cajas[+e.key - 1].id);
        else if (e.key === "Enter" && hecho && !e.target.matches("button")) { i++; pintar(); }
      });
    }
    function realFalso(t) {
      var etapa = $app.querySelector("#etapa"), fb = $app.querySelector("#fb"), juicio = null, acciones = barajar(t.acciones), hecho = false;
      function paso1() {
        etapa.innerHTML = '<p class="kicker" style="margin-top:18px">1. ¿Qué te parece?</p><div class="cajas"><button class="opcion j" data-v="1"><span class="letra">1</span><span>Confiable</span></button><button class="opcion j" data-v="0"><span class="letra">2</span><span>Sospechoso</span></button></div>';
        etapa.querySelectorAll(".j").forEach(function (b) { b.onclick = function () { elegirJuicio(b.dataset.v === "1"); }; });
        onTeclas(function (e) { if (e.key === "1" || e.key === "2") elegirJuicio(e.key === "1"); });
      }
      function elegirJuicio(v) {
        juicio = v;
        etapa.querySelectorAll(".j").forEach(function (b) { b.disabled = true; b.setAttribute("aria-pressed", String((b.dataset.v === "1") === v)); });
        etapa.insertAdjacentHTML("beforeend", '<p class="kicker" style="margin-top:18px">2. ¿Qué hacés?</p><div class="opciones">' + acciones.map(function (a, k) { return '<button class="opcion ac" data-k="' + k + '"><span class="letra">' + "ABC"[k] + "</span><span>" + esc(a) + "</span></button>"; }).join("") + "</div>");
        etapa.querySelectorAll(".ac").forEach(function (b) { b.onclick = function () { elegirAccion(+b.dataset.k); }; });
        onTeclas(function (e) { var k = { a: 0, b: 1, c: 2, "1": 0, "2": 1, "3": 2 }[e.key.toLowerCase()]; if (k !== undefined) elegirAccion(k); });
        etapa.querySelector(".ac").focus();
      }
      function elegirAccion(k) {
        if (hecho) return; hecho = true;
        var okJ = juicio === t.confiable, okA = acciones[k] === t.acciones[0];
        puntos += (okJ ? 1 : 0) + (okA ? 1 : 0);
        var OK = '<span class="marca">' + ico("tilde") + "Correcta</span>", MAL = '<span class="marca">' + ico("cruz") + "Tu respuesta</span>";
        etapa.querySelectorAll(".j").forEach(function (b) { if ((b.dataset.v === "1") === t.confiable) { b.classList.add("correcta"); b.insertAdjacentHTML("beforeend", OK); } else if ((b.dataset.v === "1") === juicio) { b.classList.add("incorrecta"); b.insertAdjacentHTML("beforeend", MAL); } });
        etapa.querySelectorAll(".ac").forEach(function (b) { b.disabled = true; var a = acciones[+b.dataset.k]; if (a === t.acciones[0]) { b.classList.add("correcta"); b.insertAdjacentHTML("beforeend", OK); } else if (+b.dataset.k === k) { b.classList.add("incorrecta"); b.insertAdjacentHTML("beforeend", MAL); } });
        fb.innerHTML = '<div class="feedback' + (okJ && okA ? "" : " mal") + '"><p class="tit">' + ico(okJ && okA ? "tilde" : "cruz") + (t.confiable ? "Era confiable" : "Era sospechoso") + " · " + ((okJ ? 1 : 0) + (okA ? 1 : 0)) + "/2</p><p><b>Lo más seguro:</b> " + md(t.acciones[0]) + "</p><p>" + md(t.expl) + "</p></div>" +
          '<div class="pie-paso"><span class="teclas"><kbd>Enter</kbd> para seguir</span><button class="btn" id="seguir">Seguir' + ico("flecha") + "</button></div>";
        var s = fb.querySelector("#seguir"); s.focus(); s.onclick = function () { i++; pintar(); };
        onTeclas(function (e) { if (e.key === "Enter" && !e.target.matches("button")) { i++; pintar(); } });
      }
      paso1();
    }
    function final() {
      var sup = puntos >= minimo, ms = S.misiones[id] = S.misiones[id] || { mejor: 0, superada: false };
      var primera = sup && !ms.superada;
      ms.mejor = Math.max(ms.mejor, puntos); if (sup) ms.superada = true;
      if (primera) { S.puntos += 50; if (S.insignias.indexOf("mision-" + id) < 0) S.insignias.push("mision-" + id); }
      guardar();
      $app.innerHTML = '<div class="player"><div class="paso"><div class="celebra">' + img(mi.tipo === "clasificar" ? "pasos-juego" : "mano-bandera", "", "").replace("<img", '<img style="width:100px"') + '<div><p class="kicker">Misión terminada</p><h2 style="margin:0">' + (sup ? "Misión <mark>superada</mark>" : "Casi: <mark>probá otra vez</mark>") + "</h2></div></div>" +
        '<div class="grid2" style="margin-top:20px"><div class="card"><p class="kicker">Puntaje</p><p class="resumen-num" style="margin:0">' + puntos + "/" + max + '</p><p class="small muted">Para superarla: ' + minimo + '.</p></div><div class="card' + (sup ? " done" : "") + '"><p class="kicker">Insignia</p><h3>' + esc(mi.insignia) + '</h3><p class="small">' + (sup ? (primera ? "La ganaste ahora. +50 puntos de aprendizaje." : "Ya la tenías.") : "Te faltan " + (minimo - puntos) + " para ganarla.") + "</p></div></div>" +
        (mi.tipo === "clasificar" && mi.cierre ? '<div class="caja"><p class="kicker">' + esc(mi.cierre[0]) + '</p><p style="margin:0">' + esc(mi.cierre[1]).replace(/\n/g, "<br>") + '</p><p class="small muted">' + esc(mi.cierre[2]) + "</p></div>"
          : '<div class="caja"><p class="kicker">El hábito</p><h3>Frená, cambiá de canal, confirmá</h3><p class="small" style="margin:0">No se trata de desconfiar de todo: algunas piezas eran confiables. La clave es verificar cuando hay urgencia, secreto o un pedido de datos o de dinero.</p></div>') +
        '<div class="btn-row" style="margin-top:20px">' + (sup ? '<a class="btn" href="#/inicio">Volver al inicio' + ico("flecha") + "</a>" : '<button class="btn" id="otra">Jugar otra vez' + ico("flecha") + "</button>") + '<a class="link" href="#/modulo/' + m.id + '">Ver el módulo' + ico("flecha") + "</a></div>" + bloqueFuentes(mi.fuentes, "Fuentes de esta misión") + "</div></div>";
      var o = document.getElementById("otra"); if (o) o.onclick = function () { vMision(id); };
    }
    intro();
  }

  /* ---------- Progreso ---------- */
  /* ---------- Bibliografía ---------- */
  function vFuentes(filtroMod) {
    var R = C.referencias, codigos = Object.keys(R);
    var tipos = []; codigos.forEach(function (c) { if (tipos.indexOf(R[c].tipo) < 0) tipos.push(R[c].tipo); });
    var ORDEN = ["Estado uruguayo", "Normativa y sentencias", "Gobiernos y organismos internacionales", "Investigación y libros", "Sociedad civil y estándares", "Empresas", "Medios"];
    tipos.sort(function (a, b) { return ORDEN.indexOf(a) - ORDEN.indexOf(b); });
    var st = { q: "", tipo: "", mod: C.modulos.some(function (m) { return m.id === filtroMod; }) ? filtroMod : "" };
    function modDeUso(u) { return C.lecciones[u] ? moduloDe(u) : moduloDeMision(u); }
    function etiquetaUso(u) { return C.lecciones[u] ? u : "Misión " + modDeUso(u).id; }
    function enlaceUso(u) { return (C.lecciones[u] ? "#/leccion/" : "#/mision/") + u; }
    function sinTildes(s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); }
    $app.innerHTML = subnavConsulta("fuentes") + '<div class="hero"><div><p class="kicker">Consulta · Bibliografía</p><h1>Las <mark>fuentes</mark></h1><p class="lead">Todo lo que citan las lecciones y las misiones, con su referencia en formato APA y el enlace oficial. Las fuentes de empresas y de medios están señaladas: leelas sabiendo quién habla.</p></div>' + img("telescopio", "ilu") + "</div>" +
      '<div class="bib-filtros"><label class="bib-campo"><span class="h3">Buscar</span><input id="bib-q" class="respuesta" type="search" autocomplete="off" placeholder="Autor, título u organismo"></label>' +
      '<label class="bib-campo"><span class="h3">Módulo</span><select id="bib-mod" class="respuesta"><option value="">Todos los módulos</option>' + C.modulos.map(function (m) { return '<option value="' + m.id + '"' + (st.mod === m.id ? " selected" : "") + ">" + m.id + " · " + esc(m.titulo) + "</option>"; }).join("") + "</select></label></div>" +
      '<div class="btn-row bib-tipos" role="group" aria-label="Tipo de fuente"><button type="button" class="pill" data-t="" aria-pressed="true">Todas</button>' + tipos.map(function (t) { return '<button type="button" class="pill" data-t="' + esc(t) + '" aria-pressed="false">' + esc(t) + "</button>"; }).join("") + "</div>" +
      '<p class="small muted" id="bib-cuenta" role="status" aria-live="polite"></p><ul class="bib-lista" id="bib-lista"></ul>';
    function pintarLista() {
      var q = sinTildes(st.q.trim());
      var lista = codigos.filter(function (c) {
        var r = R[c];
        if (st.tipo && r.tipo !== st.tipo) return false;
        if (st.mod && !r.usos.some(function (u) { var m = modDeUso(u); return m && m.id === st.mod; })) return false;
        return !q || sinTildes(r.apa + " " + r.corta + " " + r.tipo).indexOf(q) >= 0;
      }).sort(function (a, b) { return R[a].apa.localeCompare(R[b].apa, "es"); });
      document.getElementById("bib-cuenta").textContent = lista.length + (lista.length === 1 ? " fuente" : " fuentes");
      document.getElementById("bib-lista").innerHTML = lista.length ? lista.map(function (c) {
        var r = R[c];
        return '<li class="card bib-item"><span class="bib-tipo">' + esc(r.tipo) + '</span><p class="bib-apa">' + md(r.apa) + "</p>" +
          '<div class="bib-pie"><a class="link" href="' + esc(r.url) + '" target="_blank" rel="noopener">Ver fuente' + ico("flecha") + '</a><span class="small muted">Se usa en:</span><span class="bib-usos">' +
          r.usos.map(function (u) { return '<a class="bib-uso" style="' + varsModulo(modDeUso(u)) + '" href="' + enlaceUso(u) + '">' + esc(etiquetaUso(u)) + "</a>"; }).join("") + "</span></div></li>";
      }).join("") : '<li class="small">No hay fuentes con esos filtros. Probá con otra palabra o elegí "Todas".</li>';
    }
    document.getElementById("bib-q").oninput = function (e) { st.q = e.target.value; pintarLista(); };
    document.getElementById("bib-mod").onchange = function (e) { st.mod = e.target.value; pintarLista(); };
    $app.querySelectorAll(".bib-tipos .pill").forEach(function (b) {
      b.onclick = function () { st.tipo = b.dataset.t; $app.querySelectorAll(".bib-tipos .pill").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); }); pintarLista(); };
    });
    pintarLista();
  }


  /* ---------- Consulta: conceptos clave ---------- */
  function subnavConsulta(act) {
    return '<nav class="subnav" aria-label="Consulta">' + [["conceptos", "Conceptos clave"], ["fuentes", "Bibliografía"]].map(function (x) {
      return '<a href="#/' + x[0] + '"' + (x[0] === act ? ' aria-current="page"' : "") + ">" + x[1] + "</a>";
    }).join("") + "</nav>";
  }
  function modDeConcepto(k) { return C.modulos.filter(function (m) { return m.id === k.modulo; })[0]; }
  function enlaceLeccion(lid) { return '<a class="bib-uso" style="' + varsModulo(moduloDe(lid)) + '" href="#/leccion/' + lid + '" title="' + esc(C.lecciones[lid].titulo) + '">' + lid + "</a>"; }
  function activarConceptos(root) {
    root.querySelectorAll("button.conc").forEach(function (b) {
      b.onclick = function () {
        var k = C.conceptos[b.dataset.c], cont = b.closest(".caja, .cuerpo"), idc = "cd-" + b.dataset.c, ya = document.getElementById(idc);
        root.querySelectorAll("button.conc").forEach(function (x) { x.setAttribute("aria-expanded", "false"); });
        root.querySelectorAll(".conc-def").forEach(function (x) { x.remove(); });
        if (ya) return;
        b.setAttribute("aria-expanded", "true"); b.setAttribute("aria-controls", idc);
        cont.insertAdjacentHTML("afterend", '<div class="caja conc-def" id="' + idc + '" role="region" aria-label="Concepto: ' + esc(k.termino) + '" style="' + varsModulo(modDeConcepto(k)) + '">' +
          '<p class="kicker">Concepto clave · ' + k.modulo + '</p><p class="conc-term">' + esc(k.termino) + '</p><p style="margin:0">' + md(k.def) + "</p>" +
          '<p class="conc-acciones"><span class="small muted">Se explica en</span>' + enlaceLeccion(k.leccion) + '<a class="link" href="#/concepto/' + k.id + '" target="_blank" rel="noopener">Ver ficha completa' + ico("flecha") + '</a><button type="button" class="link conc-cerrar">Cerrar</button></p></div>');
        var d = document.getElementById(idc);
        d.querySelector(".conc-cerrar").onclick = function () { d.remove(); b.setAttribute("aria-expanded", "false"); b.focus(); };
      };
    });
  }
  function vConceptos(filtroMod) {
    var K = C.conceptos, ids = Object.keys(K), orden = [];
    C.modulos.forEach(function (m) { orden = orden.concat(m.lecciones); });
    ids.forEach(function (id) { K[id].id = id; });
    var st = { q: "", mod: C.modulos.some(function (m) { return m.id === filtroMod; }) ? filtroMod : "" };
    $app.innerHTML = subnavConsulta("conceptos") + '<div class="hero"><div><p class="kicker">Consulta · Conceptos clave</p><h1>Las ideas <mark>clave</mark></h1><p class="lead">Las ' + ids.length + ' ideas que atraviesan el curso, con su definición, la lección donde se explican y su fuente. Antes de leer una definición, probá decirla con tus palabras: así se fija mejor.</p><div class="btn-row" style="margin-top:18px"><a class="btn" id="conc-practicar" href="#/practicar' + (st.mod ? "/" + st.mod : "") + '">Ponete a prueba' + ico("flecha") + '</a></div></div>' + img("orbitas-conexion", "ilu") + "</div>" +
      '<div class="bib-filtros"><label class="bib-campo"><span class="h3">Buscar</span><input id="conc-q" class="respuesta" type="search" autocomplete="off" placeholder="Por ejemplo: sesgo, token, nube"></label>' +
      '<label class="bib-campo"><span class="h3">Módulo</span><select id="conc-mod" class="respuesta"><option value="">Todos los módulos</option>' + C.modulos.map(function (m) { return '<option value="' + m.id + '"' + (st.mod === m.id ? " selected" : "") + ">" + m.id + " · " + esc(m.titulo) + "</option>"; }).join("") + "</select></label></div>" +
      '<p class="small muted" id="conc-cuenta" role="status" aria-live="polite"></p><ul class="bib-lista" id="conc-lista"></ul>';
    function pintarLista() {
      var q = normal(st.q);
      var lista = ids.filter(function (id) {
        var k = K[id];
        if (st.mod && k.modulo !== st.mod) return false;
        return !q || normal(k.termino + " " + k.def).indexOf(q) >= 0;
      });
      lista.sort(st.mod ? function (a, b) { return orden.indexOf(K[a].leccion) - orden.indexOf(K[b].leccion); } : function (a, b) {
        var ta = normal(K[a].termino).indexOf(q) === 0, tb = normal(K[b].termino).indexOf(q) === 0;
        return q && ta !== tb ? (ta ? -1 : 1) : K[a].termino.localeCompare(K[b].termino, "es");
      });
      document.getElementById("conc-cuenta").textContent = lista.length + (lista.length === 1 ? " concepto" : " conceptos") + (st.mod ? ", en el orden en que aparecen en el módulo" : "");
      document.getElementById("conc-lista").innerHTML = lista.length ? lista.map(function (id) {
        var k = K[id];
        return '<li class="card bib-item" style="' + varsModulo(modDeConcepto(k)) + '"><span class="bib-tipo">' + k.modulo + " · " + esc(modDeConcepto(k).titulo) + '</span><h2 class="conc-tit"><a href="#/concepto/' + id + '">' + esc(k.termino) + "</a></h2>" +
          '<p class="bib-apa">' + md(k.def) + '</p><div class="bib-pie"><span class="small muted">Se explica en</span>' + enlaceLeccion(k.leccion) + '<a class="link" href="#/concepto/' + id + '">Ver ficha' + ico("flecha") + "</a></div></li>";
      }).join("") : '<li class="small">No hay conceptos con esa búsqueda. Probá con otra palabra o elegí "Todos los módulos".</li>';
    }
    document.getElementById("conc-q").oninput = function (e) { st.q = e.target.value; pintarLista(); };
    document.getElementById("conc-mod").onchange = function (e) { st.mod = e.target.value; document.getElementById("conc-practicar").href = "#/practicar" + (st.mod ? "/" + st.mod : ""); pintarLista(); };
    pintarLista();
  }

  function conceptosDeModulo(mid) {
    var orden = []; C.modulos.forEach(function (m) { orden = orden.concat(m.lecciones); });
    return Object.keys(C.conceptos).filter(function (id) { return C.conceptos[id].modulo === mid; })
      .sort(function (a, b) { return orden.indexOf(C.conceptos[a].leccion) - orden.indexOf(C.conceptos[b].leccion); });
  }
  function franjaConceptos(m) {
    var ids = conceptosDeModulo(m.id); if (!ids.length) return "";
    var vistas = m.lecciones.some(function (l) { return S.lecciones[l] && S.lecciones[l].hecha; });
    return '<section class="franja-conc"><p class="kicker">' + (vistas ? "Conceptos de este módulo" : "Conceptos que vas a ver") + '</p><p class="small" style="margin:0 0 10px">' +
      (vistas ? "Antes de seguir, probá decir qué significa cada uno. Tocalo para ver su ficha." : "Mirá los nombres antes de empezar: conocerlos de antemano ayuda a entender las explicaciones.") + '</p><div class="bib-usos">' +
      ids.map(function (id) { return '<a class="bib-uso" href="#/concepto/' + id + '">' + esc(C.conceptos[id].termino) + "</a>"; }).join("") + "</div>" +
      (vistas ? '<p style="margin:10px 0 0"><a class="link" href="#/practicar/' + m.id + '">Ponete a prueba con estos' + ico("flecha") + "</a></p>" : "") + "</section>";
  }
  function vPracticar(filtroMod) {
    var mod = C.modulos.filter(function (m) { return m.id === filtroMod; })[0], f = hoy();
    var todos = mod ? conceptosDeModulo(mod.id) : Object.keys(C.conceptos);
    var vistos = todos.filter(function (id) { var L = S.lecciones[C.conceptos[id].leccion]; return L && L.hecha; });
    var base = vistos.length ? vistos : todos;
    // Primero los que nunca practicaste o están vencidos; después el resto. Mezclados entre sí.
    var pend = barajar(base.filter(function (id) { var it = S.items["concepto:" + id]; return !it || !it.vence || it.vence <= f; }));
    var resto = barajar(base.filter(function (id) { return pend.indexOf(id) < 0; }));
    var cola = pend.concat(resto).slice(0, 8), i = 0, ok = 0, ganados = 0, nosabia = [];
    var volver = "#/conceptos" + (mod ? "/" + mod.id : "");
    function intro() {
      tema(mod || null);
      $app.innerHTML = subnavConsulta("conceptos") + '<div class="hero"><div><p class="kicker">Consulta · Ponete a prueba' + (mod ? " · " + mod.id : "") + '</p><h1>Sin <mark>mirar</mark></h1><p class="lead">Te vamos a mostrar ' + cola.length + " conceptos" +
        (vistos.length ? " de las lecciones que ya hiciste" : mod ? " de este módulo" : "") + ". Antes de ver la definición, intentá decirla con tus palabras. Después marcá si la sabías: las que no, vuelven mañana a tu repaso.</p>" +
        (vistos.length ? "" : '<p class="small muted">Todavía no hiciste lecciones ' + (mod ? "de este módulo" : "") + ', así que vas a ver conceptos nuevos. Sirve igual para orientarte.</p>') +
        '<div class="btn-row" style="margin-top:20px"><button class="btn" id="go">Empezar' + ico("flecha") + '</button><a class="link" href="' + volver + '">' + ico("volver") + "Volver a los conceptos</a></div></div>" + img("pasos-metas", "ilu") + "</div>";
      document.getElementById("go").onclick = pintar;
      onTeclas(function (e) { if (e.key === "Enter" && !e.target.matches("button,a")) pintar(); });
    }
    function pintar() {
      if (i >= cola.length) return final();
      var item = itemConcepto(cola[i]), k = C.conceptos[cola[i]];
      tema(modDeConcepto(k));
      $app.innerHTML = '<div class="player"><p class="kicker" style="margin-top:20px">Ponete a prueba · ' + (i + 1) + " de " + cola.length + " · " + k.modulo + '</p><div class="segmentos" aria-hidden="true">' + cola.map(function (c, n) { return '<i class="' + (n < i ? "ok" : n === i ? "act" : "") + '"></i>'; }).join("") + '</div><div class="paso" id="q"></div></div>';
      pintarPregunta($app.querySelector("#q"), item, function (bien) {
        if (bien) ok++; else nosabia.push(cola[i]);
        ganados += registrar(item.id, bien, false); i++; pintar(); window.scrollTo(0, 0);
      });
    }
    function final() {
      tema(mod || null);
      $app.innerHTML = '<div class="player"><div class="paso"><div class="celebra">' + img("pasos-metas", "", "").replace("<img", '<img style="width:90px"') + '<div><p class="kicker">Tanda terminada</p><h2 style="margin:0">' + (ok === cola.length ? "Los sabías <mark>todos</mark>" : "Sumaste <mark>práctica</mark>") + "</h2></div></div>" +
        '<div class="grid2" style="margin-top:20px"><div class="card"><p class="kicker">Los sabías</p><p class="resumen-num" style="margin:0">' + ok + "/" + cola.length + '</p></div><div class="card"><p class="kicker">Puntos de aprendizaje</p><p class="resumen-num" style="margin:0">+' + ganados + "</p></div></div>" +
        (nosabia.length ? '<p style="margin-top:16px">Vuelven mañana a tu repaso. Si querés, mirá su ficha ahora:</p><div class="bib-usos">' + nosabia.map(function (id) { return '<a class="bib-uso" style="' + varsModulo(modDeConcepto(C.conceptos[id])) + '" href="#/concepto/' + id + '">' + esc(C.conceptos[id].termino) + "</a>"; }).join("") + "</div>" : '<p style="margin-top:16px">Van a volver más espaciados: así se fijan.</p>') +
        '<div class="btn-row" style="margin-top:22px"><button class="btn" id="otra">Otra tanda' + ico("flecha") + '</button><a class="link" href="' + volver + '">' + ico("volver") + "Volver a los conceptos</a></div></div></div>";
      document.getElementById("otra").onclick = function () { vPracticar(filtroMod); };
    }
    if (!cola.length) return ir(volver);
    intro();
  }

  function vConcepto(id) {
    var k = C.conceptos[id]; if (!k) return ir("#/conceptos");
    var m = modDeConcepto(k), L = C.lecciones[k.leccion], otros = k.usos.filter(function (l) { return l !== k.leccion; });
    $app.innerHTML = subnavConsulta("conceptos") + '<div class="concepto"><p class="kicker">Concepto clave · <a href="#/modulo/' + m.id + '" style="color:inherit">Módulo ' + m.id + "</a></p><h1>" + esc(k.termino) + "</h1>" +
      '<p class="lead conc-lead">' + md(k.def) + "</p>" +
      (k.ejemplo ? '<div class="caja"><p class="kicker">Ejemplo</p><p style="margin:0">' + md(k.ejemplo) + "</p></div>" : "") +
      '<div class="caja"><p class="kicker">Se explica en</p><p style="margin:0"><a class="link" href="#/leccion/' + k.leccion + '">' + k.leccion + " · " + esc(L.titulo) + ico("flecha") + "</a></p>" +
      (otros.length ? '<p class="small muted" style="margin:10px 0 6px">También aparece en</p><div class="bib-usos">' + otros.map(enlaceLeccion).join("") + "</div>" : "") + "</div>" +
      (k.relacionados.length ? '<div class="caja"><p class="kicker">Conceptos relacionados</p><div class="bib-usos">' + k.relacionados.map(function (r) { var x = C.conceptos[r]; return '<a class="bib-uso" style="' + varsModulo(modDeConcepto(x)) + '" href="#/concepto/' + r + '">' + esc(x.termino) + "</a>"; }).join("") + "</div></div>" : "") +
      (k.fuentes.length ? bloqueFuentes(k.fuentes, "Fuentes de esta definición") : '<p class="small muted" style="margin-top:18px">La definición resume lo que explica la lección ' + k.leccion + ".</p>") +
      '<p style="margin-top:20px"><a class="link" href="#/conceptos">' + ico("volver") + 'Todos los conceptos</a> · <a class="link" href="#/conceptos/' + m.id + '">Conceptos de ' + m.id + ico("flecha") + "</a></p></div>";
    var d = $app.querySelector("details.fuentes"); if (d) d.open = true;
  }

  function vProgreso() {
    var cajas = [0, 0, 0, 0, 0]; Object.keys(S.items).forEach(function (k) { if (buscarItem(k)) cajas[S.items[k].caja]++; });
    var totalItems = C.modulos.reduce(function (a, m) { return a + m.lecciones.reduce(function (b, l) { return b + preguntasDe(l).length; }, 0); }, 0);
    $app.innerHTML = '<div class="hero"><div><p class="kicker">Tu progreso</p><h1>Lo que ya <mark>sabés</mark></h1><p class="lead">Acá cuenta lo que demostraste recordar, no lo que leíste.</p>' +
      '<ul class="facts"><li>' + ico("estrella") + S.puntos + " puntos de aprendizaje</li><li>" + ico("fecha") + "Ruta: " + nombreRuta(S.ruta) + "</li></ul></div>" + img("persona-crecimiento", "ilu") + "</div>" +
      '<section><p class="kicker">Dominio por microlección</p><h2>Mapa</h2>' + leyenda() + C.modulos.map(function (m) {
        return '<h3 style="margin-top:14px">' + m.id + " · " + esc(m.titulo) + '</h3><div class="btn-row" style="margin-top:6px">' + m.lecciones.map(function (l) { return '<a href="#/leccion/' + l + '" style="text-decoration:none" title="' + esc(C.lecciones[l].titulo) + '">' + chipEstado(l).replace('">', '">' + l + " · ") + "</a>"; }).join("") + "</div>";
      }).join("") + "</section>" +
      '<section><p class="kicker">Preguntas en tu memoria</p><h2>Repaso espaciado</h2><div class="grid3">' +
      [["Para repasar", cajas[0], "Fallaste la última vez: vuelven mañana."], ["Aprendiéndose", cajas[1] + cajas[2] + cajas[3], "Vuelven a los 1, 3 o 7 días."], ["Firmes", cajas[4], "Las recordaste varias veces: vuelven cada 2 semanas."]].map(function (c) {
        return '<div class="card"><p class="kicker">' + c[0] + '</p><p class="resumen-num" style="margin:0">' + c[1] + '</p><p class="small muted">' + c[2] + "</p></div>";
      }).join("") + '</div><p class="small muted">Practicaste ' + Object.keys(S.items).filter(function (k) { return k.indexOf("concepto:") !== 0; }).length + " de " + totalItems + " preguntas.</p></section>" +
      '<section><p class="kicker">Insignias</p><h2>Logros</h2><div class="grid2">' + insigniasLista().map(function (b) {
        var g = S.insignias.indexOf(b.id) >= 0;
        return '<div class="insignia' + (g ? " ganada" : "") + '"><span class="medalla">' + ico(g ? "estrella" : "candado") + "</span><span><h3>" + esc(b.t) + '</h3><span class="small">' + esc(b.d) + "</span>" + (g ? "" : '<span class="small muted"> Todavía no.</span>') + "</span></div>";
      }).join("") + "</div></section>" +
      '<section><p class="kicker">Ajustes</p><h2>Tu cuenta</h2><div class="card"><h3>Meta semanal</h3><div class="btn-row" style="margin-top:8px">' +
      [2, 3, 5, 8].map(function (n) { return '<button class="pill meta" aria-pressed="' + (S.meta === n) + '" data-n="' + n + '">' + n + " por semana</button>"; }).join("") + '</div>' +
      '<h3 style="margin-top:18px">Ruta</h3><p class="small" style="margin:0 0 8px">Estás en <b>' + nombreRuta(S.ruta) + '</b>. Si cambiás, cambian los ejemplos y algunas preguntas. Tu progreso se mantiene.</p><button class="btn btn-sec" id="cambiar-ruta">Pasar a ' + nombreRuta(S.ruta === "F" ? "C" : "F") + "</button>" +
      '<details><summary>Para quienes prueban el prototipo' + ico("mas") + '</summary><p class="small">Simulá el paso del tiempo para ver cómo vuelven las preguntas al repaso. Hoy, para la plataforma, es <b>' + hoy().split("-").reverse().join("/") + '</b>.</p><div class="btn-row"><button class="btn btn-sec" id="mas-dia">Adelantar un día</button><button class="btn btn-sec" id="borrar">Borrar todo mi progreso</button></div></details></div></section>';
    $app.querySelectorAll(".meta").forEach(function (b) { b.onclick = function () { S.meta = +b.dataset.n; guardar(); vProgreso(); }; });
    document.getElementById("cambiar-ruta").onclick = function () { S.ruta = S.ruta === "F" ? "C" : "F"; guardar(); vProgreso(); };
    document.getElementById("mas-dia").onclick = function () { S.desfase = (S.desfase || 0) + 1; guardar(); pintarBarra("progreso"); vProgreso(); $app.querySelector("details").open = true; };
    document.getElementById("borrar").onclick = function () {
      var b = this;
      if (b.dataset.confirmar) { S = estadoInicial(); guardar(); ir("#/bienvenida"); return; }
      b.dataset.confirmar = "1"; b.textContent = "Sí, borrar todo: no se puede deshacer";
      b.insertAdjacentHTML("afterend", '<button class="link" id="no-borrar">Mejor no</button>');
      document.getElementById("no-borrar").onclick = function () { vProgreso(); $app.querySelector("details").open = true; };
    };
  }

  /* ---------- Arranque ---------- */
  // Enlace directo a una ruta (útil en la modalidad facilitada): ?ruta=F o ?ruta=C
  try { var rq = new URLSearchParams(location.search).get("ruta"); if ((rq === "F" || rq === "C") && !S.ruta) { S.ruta = rq; guardar(); } } catch (e) {}
  document.getElementById("logo-barra").innerHTML = img("logo-uy", "", "RIL Uruguay");
  document.getElementById("logo-pie").innerHTML = img("logo-ril", "", "Red de Innovación Local");
  window.addEventListener("hashchange", router);
  router();
})();
