/* Shared handwriting utilities. Keep in sync between kanji and 4ji. */
/* Draw normalized 300x300 handwriting data on any canvas size. */
function drawInk(canvas, strokes) {
  var ctx = canvas && canvas.getContext && canvas.getContext("2d");
  if (!ctx) return;
  var sx = canvas.width / 300, sy = canvas.height / 300;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(sx, 0, 0, sy, 0, 0);
  var color = getComputedStyle(canvas).color;
  ctx.strokeStyle = ctx.fillStyle = color && color !== "rgba(0, 0, 0, 0)" ? color : "#222";
  ctx.globalAlpha = 1;
  ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.lineJoin = "round";
  (strokes || []).forEach(function (stroke) {
    if (!stroke || !stroke.length) return;
    ctx.beginPath();
    if (stroke.length === 1) { ctx.arc(stroke[0][0], stroke[0][1], 3, 0, Math.PI * 2); ctx.fill(); return; }
    ctx.moveTo(stroke[0][0], stroke[0][1]);
    stroke.slice(1).forEach(function (p) { ctx.lineTo(p[0], p[1]); });
    ctx.stroke();
  });
}

function sampleInk(points) {
  if (!points || !points.length) return [];
  var lengths=[0], total=0;
  for(var i=1;i<points.length;i++){total+=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]);lengths.push(total);}
  var out=[], j=1;
  for(var k=0;k<20;k++){var d=total*k/19;while(j<lengths.length-1&&lengths[j]<d)j++;if(points.length===1||total===0){out.push(points[0]);continue;}var t=(d-lengths[j-1])/(lengths[j]-lengths[j-1]||1);out.push([points[j-1][0]+t*(points[j][0]-points[j-1][0]),points[j-1][1]+t*(points[j][1]-points[j-1][1])]);}
  return out;
}
var strokeCache = new Map(), sampleCache = new Map();
function strokePaths(c) {
  if(strokeCache.has(c))return strokeCache.get(c);
  var hex=c.codePointAt(0).toString(16).padStart(5,"0");
  var promise=fetch("https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@r20250816/kanji/"+hex+".svg").then(function(r){if(!r.ok)throw Error("書き順データを取得できません");return r.text();}).then(function(xml){
    var doc=new DOMParser().parseFromString(xml,"image/svg+xml");
    var paths=Array.from(doc.querySelectorAll("path")).filter(function(p){return /-s\d+$/.test(p.id);}).sort(function(a,b){return Number(a.id.match(/-s(\d+)$/)[1])-Number(b.id.match(/-s(\d+)$/)[1]);}).map(function(p){return p.getAttribute("d");});
    if(!paths.length||paths.some(function(p){return !p;}))throw Error("書き順データがありません");return paths;
  }).catch(function(e){strokeCache.delete(c);throw e;});strokeCache.set(c,promise);return promise;
}
function strokeSamples(c) {
  if(sampleCache.has(c))return sampleCache.get(c);
  var promise=strokePaths(c).then(function(paths){
    var ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg");svg.setAttribute("viewBox","0 0 109 109");svg.style.cssText="position:fixed;left:-10000px;top:-10000px;width:109px;height:109px;visibility:hidden";document.body.appendChild(svg);
    try{return paths.map(function(d){var p=document.createElementNS(ns,"path");p.setAttribute("d",d);svg.appendChild(p);var len=p.getTotalLength(),out=[];if(!len)throw Error("invalid stroke geometry");for(var k=0;k<24;k++){var v=p.getPointAtLength(len*k/23);out.push([v.x/109,v.y/109]);}return out;});}finally{svg.remove();}
  }).catch(function(e){sampleCache.delete(c);throw e;});sampleCache.set(c,promise);return promise;
}
function compareInk(ink,paths){
  if (!Array.isArray(ink) || !ink.length) return {ok:false,message:"書いていません。"};
  if (!Array.isArray(paths) || !paths.length) return {ok:false,message:"お手本を読み取れませんでした。"};
  if(ink.length!==paths.length)return {ok:false,message:"画数がちがうかもしれません。"};
  var worst=0,sum=0;
  for(var i=0;i<ink.length;i++){var a=sampleInk(ink[i]);if(!a.length||!paths[i])return {ok:false,message:"線を読み取れませんでした。"};var f=0,rev=0;for(var k=0;k<20;k++){var j=Math.round(k*23/19),p=paths[i][j],q=paths[i][23-j];f+=Math.hypot(a[k][0]/300-p[0],a[k][1]/300-p[1])/20;rev+=Math.hypot(a[k][0]/300-q[0],a[k][1]/300-q[1])/20;}var err=Math.min(f,rev);sum+=err;worst=Math.max(worst,err);}
  return {ok:sum/paths.length<0.23&&worst<0.38,message:"形や位置をお手本に近づけてみよう。"};
}

/* Shared stroke-order renderer. Callers own cancellation and status text. */
function renderStrokeModel(box, paths, label, options) {
  options = options || {};
  var ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 109 109");
  svg.setAttribute("role", "img"); svg.setAttribute("aria-label", label);
  svg.style.cssText = "width:100%;height:100%;display:block;grid-area:1/1;color:inherit";
  box.replaceChildren(svg);
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var offset = options.offset || 0, duration = options.duration || 350, gap = options.gap || 100;
  paths.forEach(function(d, i) {
    var p = document.createElementNS(ns, "path");
    p.setAttribute("d", d); p.setAttribute("fill", "none");
    p.setAttribute("stroke", "currentColor"); p.setAttribute("stroke-width", "3.5");
    p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round");
    svg.appendChild(p);
    if (reduced || !p.animate) return;
    var len = p.getTotalLength();
    if (!len) return;
    p.style.strokeDasharray = String(len);
    p.animate([{strokeDashoffset: String(len)}, {strokeDashoffset: "0"}], {
      duration: duration, delay: offset + i * (duration + gap), fill: "both", easing: "linear"
    });
  });
  return offset + paths.length * (duration + gap);
}

/* Bind a single pad. getStrokes returns the live array; callbacks keep app state in sync. */
function bindInkPad(canvas, getStrokes, onStart, onFinish) {
  var active = null, pointer = null;
  function point(e) {
    var r = canvas.getBoundingClientRect();
    return [Math.max(0, Math.min(300, (e.clientX-r.left)/r.width*300)), Math.max(0, Math.min(300, (e.clientY-r.top)/r.height*300))];
  }
  function add(e) {
    if (!active) return;
    var p = point(e), last = active[active.length-1];
    if (!last || Math.hypot(p[0]-last[0], p[1]-last[1]) > 0.5) {
      active.push(p); drawInk(canvas, getStrokes());
    }
  }
  canvas.onpointerdown = function(e) {
    if (pointer !== null || (e.pointerType === "mouse" && e.button !== 0)) return;
    e.preventDefault(); pointer = e.pointerId;
    try { canvas.setPointerCapture(pointer); } catch (_) {}
    active = [point(e)]; getStrokes().push(active);
    if (onStart) onStart();
    drawInk(canvas, getStrokes());
  };
  canvas.onpointermove = function(e) { if (e.pointerId === pointer) add(e); };
  function finish(e, finalPoint) {
    if (e.pointerId !== pointer) return;
    if (finalPoint) add(e);
    pointer = null; active = null;
    if (onFinish) onFinish();
  }
  canvas.onpointerup = function(e) { finish(e, true); };
  canvas.onpointercancel = function(e) { finish(e, false); };
  canvas.onlostpointercapture = function(e) { finish(e, false); };
}

/* Portable save-code envelope. App-specific validation remains in each app. */
function encodeSaveCode(prefix, value) {
  return prefix + btoa(JSON.stringify(value).replace(/[^\x00-\x7f]/g, function(c) {
    return "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0");
  }));
}
function decodeSaveCode(prefix, text) {
  text = String(text).trim();
  if (text.indexOf(prefix) !== 0) throw Error("Invalid save code");
  return JSON.parse(atob(text.slice(prefix.length)));
}
