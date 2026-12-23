(function(){
"use strict";
const C=window.CONFIG, $=s=>document.querySelector(s), V=$("#vista"), H=$("#hoja");
const META=C.comprasPorPremio;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clp=n=>"$"+String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".");
const lee=(k,d)=>{try{const v=JSON.parse(localStorage.getItem("gc_"+k));return v==null?d:v}catch(e){return d}};
const guarda=(k,v)=>{try{localStorage.setItem("gc_"+k,JSON.stringify(v))}catch(e){}};
const item=id=>C.carta.find(x=>x.id===id);
let carro=lee("carro",[]).filter(l=>item(l.id)), favs=lee("favs",[]), hist=lee("hist",[]);
let sellos=lee("sellos",0), canjes=lee("canjes",[]);
let datos=lee("datos",{nombre:"",modo:"llevar",mesa:"",hora:""});
let tab="inicio", q="", sel=null, pin="", accion="", fallos=0, espera=0, enviando=null, pendienteTxt="";

const I={inicio:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',carta:'<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.500a2.500 2.500 0 0 1 0 5H17" fill="none"/><path d="M8 2v2.500M13 2v2.500" fill="none"/>',tarjeta:'<path d="M3 7h18v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M3 10h18" fill="none"/>',pedido:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none"/>'};
const N={inicio:"Inicio",carta:"Carta",tarjeta:"Mi tarjeta",pedido:"Pedido"};
const svg=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const X='<path d="M6 6l12 12M18 6L6 18"/>', COR='<path d="M12 20C5 15 3 11.500 3 8.500 3 6 5 4 7.300 4 9.300 4 11 5 12 7c1-2 2.700-3 4.700-3C19 4 21 6 21 8.500c0 3-2 6.500-9 11.500z"/>';

const nombreL=id=>{const sp=C.siropes.find(x=>x.id===id);return sp?sp.n:""};
const unit=l=>{const i=item(l.id);let p=i.p;if(i.l)p+=C.leches.find(x=>x.id===l.leche).p;return p+(l.shot?C.shotExtra:0)};
const total=()=>carro.reduce((s,l)=>s+unit(l)*l.n,0), unidades=()=>carro.reduce((s,l)=>s+l.n,0);
const detalle=l=>{const i=item(l.id),a=[];if(i.l)a.push("leche "+C.leches.find(x=>x.id===l.leche).n.toLowerCase());if(i.sir&&l.sirope)a.push("sirope "+nombreL(l.sirope).toLowerCase());if(l.shot)a.push("shot extra");return a.join(", ")};
const prod=i=>`<button class="pr f-${i.c}" data-ver="${i.id}"><div class="fondo">${dibujo(i)}</div><h3>${esc(i.n)}</h3><span class="sub">${esc(i.sub)}</span><span class="num">${clp(i.p)}</span></button>`;
const listo=()=>sellos>=META;
const T=C.transferencia||{};
function txtTransfer(){return [C.nombre,"Titular: "+T.titular,"RUT: "+T.rut,"Banco: "+T.banco,"Tipo de cuenta: "+T.tipo,"N° de cuenta: "+T.cuenta,T.email?"Correo: "+T.email:""].filter(Boolean).join("\n")}
function copiar(t){const ok=()=>aviso("Datos copiados");const fb=()=>{try{const a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.focus();a.select();document.execCommand("copy");document.body.removeChild(a);ok()}catch(e){aviso("Cópialos a mano")}};
 if(window.Android&&Android.copiar){try{Android.copiar(t);ok();return}catch(e){}}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else fb()}
function bloqueTransfer(){if(!T.cuenta)return "";const f=[["Titular",T.titular],["RUT",T.rut],["Banco",T.banco],["Tipo de cuenta",T.tipo],["N° de cuenta",T.cuenta],["Correo",T.email]].filter(x=>x[1]);
 return `<div class="transf"><h3>Pagar por transferencia</h3><table>${f.map(x=>`<tr><td>${x[0]}</td><td class="tv">${esc(x[1])}</td></tr>`).join("")}</table><button class="btn linea bcopia" data-copiar>Copiar datos</button></div>`}
const mmss=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};

// icono de sello (taza de café); on=sellado
const taza=on=>`<svg viewBox="0 0 30 30" aria-hidden="true"><g fill="none" stroke="${on?'#5B2C16':'#CDBFA6'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 11h14v5.5a4.5 4.5 0 0 1-4.5 4.5h-5A4.5 4.5 0 0 1 6 16.5z" ${on?'fill="#5B2C16"':''}/><path d="M20 12h2.4a2.4 2.4 0 0 1 0 4.8H20"/><path d="M10 4.6c-.8 1-.8 2 0 3M14.5 4.6c-.8 1-.8 2 0 3" stroke="${on?'#C98235':'#CDBFA6'}"/></g></svg>`;
const paw=col=>`<svg viewBox="0 0 30 30" aria-hidden="true"><g fill="${col}"><circle cx="9.5" cy="9.5" r="2.8"/><circle cx="20.5" cy="9.5" r="2.8"/><circle cx="5" cy="15.5" r="2.4"/><circle cx="25" cy="15.5" r="2.4"/><path d="M15 12.5c3.9 0 6.8 2.8 6.8 6 0 2.5-3 3.5-6.8 3.5s-6.8-1-6.8-3.5c0-3.2 2.9-6 6.8-6z"/></g></svg>`;
function tarjetaCliente(){
  const prog=Math.min(sellos,META), slots=[];
  for(let i=0;i<META;i++)slots.push(`<span class="slot ${i<prog?"on":""}">${i<prog?taza(true):taza(false)}</span>`);
  return `<div class="cliente ${listo()?"full":""}"><div class="cl-head"><img class="cl-logo" src="logo.png" alt="${esc(C.nombre)}"><div><h3 class="cl-tit">Cliente Frecuente</h3><p class="cl-sub">Junta ${META} compras y tu café es gratis</p></div></div><div class="cl-row">${slots.join("")}<span class="slot gratis">${paw("#fff")}<b>GRATIS</b></span></div></div>`;
}

function nav(){const u=unidades();$("#nav").innerHTML=Object.keys(N).map(k=>`<button data-tab="${k}" class="${k===tab?"on":""}" ${k===tab?'aria-current="page"':""}>${svg(I[k])}${N[k]}${k==="pedido"&&u?`<i>${u}</i>`:""}</button>`).join("")}

const vistas={
 inicio(){
  const h=new Date().getHours(), s=h<5?"Buenas noches":h<12?"Buenos días":h<20?"Buenas tardes":"Buenas noches";
  const f=favs.map(item).filter(Boolean), u=hist[0], falta=META-sellos;
  const loc=[["Dirección",C.direccion],["Horario",C.horario],["Instagram",C.instagram&&"@"+C.instagram]].filter(x=>x[1]);
  const tira=listo()?`<h3>Tienes un café gratis</h3><p>Canjéalo en el local</p>`
    :falta===1?`<h3>Te falta 1 compra</h3><p>para tu café gratis</p>`
    :`<h3>Llevas ${sellos} de ${META} compras</h3><p>Junta ${META} y el café es gratis</p>`;
  return `<header class="portada"><img class="logo" src="logo.png" alt="${esc(C.nombre)}"><div class="marca" style="margin-top:14px">${esc(C.nombre)}</div><div class="sub2">${esc(C.sub)}</div><h1>${s}${datos.nombre?",<br>"+esc(datos.nombre.split(" ")[0].slice(0,14)):""}</h1><button class="btn" data-tab="carta">Ver la carta</button></header>
  <button class="tira" data-tab="tarjeta"><span>${tira}</span><span class="moneda">${listo()?paw("#EDA91E"):Math.min(sellos,META)+"/"+META}</span></button>
  <div class="pad">${u?`<h2>Lo mismo de la otra vez</h2><div class="hist" style="border:0;padding-bottom:26px"><span class="sec">${esc(u.lineas.map(l=>l.n+" "+(item(l.id)||{n:"producto"}).n).join(", "))}</span><button class="pil" data-rep="0">Repetir</button></div>`:""}
  ${f.length?`<h2>Tus favoritos</h2><div class="carr" style="margin-bottom:28px">${f.map(prod).join("")}</div>`:""}
  ${loc.length?`<h2 style="margin-top:32px">El local</h2>${loc.map(x=>`<p style="margin-top:10px"><b>${x[0]}</b><br><span class="sec">${esc(x[1])}</span></p>`).join("")}`:""}
  <p class="sec" style="text-align:center;margin:34px 0 10px">${esc(C.nombre)} · ${esc(C.sub)}</p></div>`;
 },
 carta(){return `<div class="cab"><h1>Carta</h1><input class="busca" id="q" type="search" placeholder="Buscar en la carta" aria-label="Buscar en la carta" value="${esc(q)}"></div><div class="cats">${C.categorias.map((c,i)=>`<button class="pil ${i?"":"on"}" data-cat="${c.id}">${esc(c.n)}</button>`).join("")}</div><div id="lista">${lista()}</div>`},
 tarjeta(){
  const falta=META-sellos;
  const bloque=listo()
    ?`<div class="prem"><div class="prem-paw">${paw("#EDA91E")}</div><h2>¡Tienes un café gratis!</h2><p class="sec">Pásale el teléfono al barista para que lo entregue.</p><button class="btn oro" data-pin="canje">Entregar café gratis</button></div>`
    :`<p class="metap" style="margin-bottom:16px">${falta===1?"Te falta <b>1 compra</b> para tu café gratis":`Te faltan <b>${falta} compras</b> para tu café gratis`}</p><button class="btn" data-pin="sello">Timbrar mi compra</button>`;
  const hs=canjes.length?`<h2 style="margin-top:30px">Cafés gratis entregados</h2>${canjes.slice(0,10).map(c=>`<div class="hist"><span><b>Café gratis</b><br><span class="sec">${new Date(c.f).toLocaleDateString("es-CL",{day:"numeric",month:"long",year:"numeric"})}</span></span></div>`).join("")}`:"";
  return `<div class="tarj"><h1>Mi tarjeta</h1>${tarjetaCliente()}</div>
  <div class="pad">${bloque}
  <div class="como"><h3>¿Cómo funciona?</h3><p class="sec">Con cada compra, pásale el teléfono al barista: él confirma tu <b>sello</b> con su PIN. Cuando juntas <b>${META} sellos</b>, el barista te entrega un café gratis.</p></div>
  ${hs}</div>`;
 },
 pedido(){
  const hs=hist.length?`<h2 style="margin-top:34px">Pedidos anteriores</h2>${hist.slice(0,8).map((p,i)=>`<div class="hist"><span><b>${new Date(p.f).toLocaleDateString("es-CL",{day:"numeric",month:"long"})}</b> · <span class="num">${clp(p.total)}</span><br><span class="sec">${esc(p.lineas.map(l=>l.n+" "+(item(l.id)||{n:"producto"}).n).join(", "))}</span></span><button class="pil" data-rep="${i}">Repetir</button></div>`).join("")}`:"";
  if(!carro.length)return `<div class="vacio">${dibujo({c:"cal",liq:"#D8CBB8",art:""},{plato:"#FBEAC9"})}<h2>Tu pedido está vacío</h2><p class="sec">Elige algo de la carta y aparecerá aquí.</p><button class="btn" data-tab="carta">Ver la carta</button></div><div class="pad" style="padding-top:0">${hs}</div>`;
  const m=datos.modo;
  return `<div class="pad"><h1>Tu pedido</h1>${carro.map((l,k)=>{const i=item(l.id);return `<div class="lin"><button class="fondo f-${i.c}" data-edit="${k}" aria-label="Editar ${esc(i.n)}">${dibujo(i,l)}</button><div><div class="fila"><h3>${esc(i.n)}</h3><span class="num">${clp(unit(l)*l.n)}</span></div><p class="sec">${esc(detalle(l))}${l.nota?`${detalle(l)?"<br>":""}“${esc(l.nota)}”`:""}</p><div class="cant"><button data-mas="${k}" data-d="-1" aria-label="${l.n>1?"Quitar uno":"Eliminar"}">−</button><span class="num">${l.n}</span><button data-mas="${k}" data-d="1" aria-label="Agregar uno">+</button></div></div></div>`}).join("")}
  <div class="tot"><span>Total</span><span class="num">${clp(total())}</span></div>
  <div class="ganas">Al pagar, pídele al barista que <b>timbre tu sello</b> en la tarjeta.</div>
  <h2>¿Cómo lo quieres?</h2><div class="ops tres" style="margin-top:12px">${[["llevar","Para llevar"],["servir","En el local"]].map(x=>`<button class="o ${m===x[0]?"on":""}" data-modo="${x[0]}">${x[1]}</button>`).join("")}</div>
  <label for="nom">Tu nombre</label><input class="campo" id="nom" data-dato="nombre" maxlength="40" autocomplete="name" value="${esc(datos.nombre)}">
  ${m==="servir"?`<label for="mesa">Mesa (opcional)</label><input class="campo" id="mesa" data-dato="mesa" maxlength="10" value="${esc(datos.mesa)}">`:`<label for="hora">Hora de retiro (opcional)</label><input class="campo" id="hora" type="time" data-dato="hora" value="${esc(datos.hora)}">`}
  <button class="btn oro" style="margin-top:24px" data-enviar>Enviar por WhatsApp</button><p class="sec" style="margin-top:12px">Se abrirá WhatsApp con el pedido escrito. Revísalo y envíalo desde ahí.</p>${bloqueTransfer()}${hs}</div>`;
 }};
function lista(){const n=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),b=n(q.trim());
 const r=C.categorias.map(c=>{const p=C.carta.filter(i=>i.c===c.id&&(!b||n(i.n+" "+i.sub+" "+i.d).includes(b)));return p.length?`<section class="grupo" id="g-${c.id}"><h2>${esc(c.n)}</h2><div class="rej">${p.map(prod).join("")}</div></section>`:""}).join("");
 return r||`<div class="vacio"><h2>No encontramos “${esc(q)}”</h2><p class="sec">Prueba con otra palabra, como “latte” o “tonic”.</p></div>`}

function showIntro(done){
 const host=document.getElementById("app")||document.body;
 const o=document.createElement("div");o.id="intro";
 o.innerHTML=`<video id="iv" playsinline webkit-playsinline preload="auto" src="portada.mp4"></video><button class="ib snd" data-sound hidden>🔊 Activar sonido</button><button class="ib skip" data-skipintro>Saltar ▸</button>`;
 host.appendChild(o);
 const v=o.querySelector("#iv");let ido=false;
 const fin=()=>{if(ido)return;ido=true;try{v.pause()}catch(e){}o.remove();done()};
 o.querySelector("[data-skipintro]").addEventListener("click",fin);
 v.addEventListener("ended",fin);v.addEventListener("error",fin);
 if(window.Android&&Android.barra)Android.barra("#EDA91E");
 v.muted=false;v.volume=1;
 const pr=v.play();
 if(pr&&pr.catch)pr.catch(()=>{v.muted=true;const sb=o.querySelector("[data-sound]");sb.hidden=false;sb.addEventListener("click",()=>{v.muted=false;v.currentTime=0;v.play();sb.hidden=true});v.play().catch(fin)});
}
function bienvenida(){
 $("#nav").innerHTML="";
 V.innerHTML=`<div class="bienv"><img class="logo" src="logo.png" alt="${esc(C.nombre)}"><div class="marca">${esc(C.nombre)}</div><div class="sub2">${esc(C.sub)}</div><h1>¡Hola! ¿Cómo te llamas?</h1><p class="sec" style="font-size:16px;margin-top:6px">Así te saludamos y dejamos tu nombre listo en cada pedido.</p><input id="bien-nom" class="campo" placeholder="Tu nombre" maxlength="40" autocomplete="name" enterkeyhint="done" value="${esc(datos.nombre)}"><button class="btn" data-bienvenida>Comenzar</button><button class="btn linea" style="margin-top:12px" data-saltar>Ahora no</button></div>`;
 if(window.Android&&Android.barra)Android.barra("#EDA91E");
 const el=$("#bien-nom");if(el)setTimeout(()=>el.focus(),120);
}
function terminaBienvenida(nom){datos.nombre=(nom||"").trim().slice(0,40);guarda("datos",datos);guarda("onboard",1);ir("inicio");if(datos.nombre)aviso("¡Bienvenido, "+datos.nombre.split(" ")[0]+"!")}
function pinta(arriba){V.innerHTML=vistas[tab]();nav();if(arriba)V.scrollTop=0;if(window.Android&&Android.barra)Android.barra(tab==="inicio"||tab==="tarjeta"?"#EDA91E":"#FFFFFF")}
function ir(t){tab=t;if(t!=="carta")q="";pinta(true)}
let tm;function aviso(t){const a=$("#aviso");a.textContent=t;a.classList.add("on");clearTimeout(tm);tm=setTimeout(()=>a.classList.remove("on"),2600)}
function abre(){document.body.classList.add("abierta");H.setAttribute("aria-hidden","false")}
function cierra(){document.body.classList.remove("abierta");H.setAttribute("aria-hidden","true");sel=null;if(document.activeElement)document.activeElement.blur()}

function ver(id,k){const i=item(id);if(!i)return;sel=k!=null?Object.assign({},carro[k],{k}):{id,leche:i.l?"entera":"",shot:false,sirope:i.sir?C.siropes[0].id:"",n:1,nota:""};hoja();abre()}
function hoja(){const i=item(sel.id),sc=H.querySelector(".cont"),y=sc?sc.scrollTop:0,f=favs.includes(i.id);
 H.innerHTML=`<div class="cont"><div class="heroe f-${i.c}"><button class="red" style="left:14px" data-cerrar aria-label="Cerrar">${svg(X)}</button><button class="red ${f?"fav":""}" style="right:14px" data-fav aria-pressed="${f}" aria-label="Favorito">${svg(COR)}</button><div>${dibujo(i,sel)}</div></div><div class="pad"><h1>${esc(i.n)}</h1><p class="sec" style="margin-top:4px;font-weight:600">${esc(i.sub)} · ${clp(i.p)}</p><p class="sec" style="margin-top:8px;font-size:16px">${esc(i.d)}</p>
 ${i.l?`<div class="op"><h3>Leche</h3><div class="ops">${C.leches.map(t=>`<button class="o ${sel.leche===t.id?"on":""}" data-leche="${t.id}">${t.n}${t.p?`<small>+${clp(t.p)}</small>`:""}</button>`).join("")}</div></div>`:""}
 ${i.sir?`<div class="op"><h3>Sirope</h3><div class="ops">${C.siropes.map(t=>`<button class="o ${sel.sirope===t.id?"on":""}" data-sirope="${t.id}">${t.n}</button>`).join("")}</div></div>`:""}
 ${i.s?`<div class="op"><h3>Extra</h3><div class="ops"><button class="o ${sel.shot?"on":""}" data-shot aria-pressed="${sel.shot}">Shot de espresso<small>+${clp(C.shotExtra)}</small></button></div></div>`:""}
 <div class="op"><h3>Nota</h3><textarea id="nota" rows="2" maxlength="300" aria-label="Nota para el barista" placeholder="Ej: sin azúcar, bien caliente">${esc(sel.nota)}</textarea></div></div></div>
 <div class="pie"><div class="cant"><button data-n="-1" aria-label="Menos">−</button><span class="num">${sel.n}</span><button data-n="1" aria-label="Más">+</button></div><button class="btn entre" data-agregar><span>${sel.k!=null?"Guardar":"Agregar"}</span><span class="num">${clp(unit(sel)*sel.n)}</span></button></div>`;
 const c=H.querySelector(".cont");if(y&&c)c.scrollTop=y}
const igual=(a,b)=>["id","leche","shot","sirope","nota"].every(k=>a[k]===b[k]);
function suma(l){const e=carro.find(x=>igual(x,l));if(e)e.n=Math.min(20,e.n+l.n);else carro.push(l)}

// ── Sello y café gratis, confirmados por el barista (PIN) ──
function timbrar(){sellos+=1;guarda("sellos",sellos);cierra();ir("tarjeta");aviso(listo()?"¡Juntaste "+META+" sellos! Ya tienes un café gratis":"Sello agregado · "+sellos+" de "+META)}
function entregar(){if(!listo()){cierra();return}sellos-=META;guarda("sellos",sellos);canjes=[{f:Date.now()}].concat(canjes).slice(0,40);guarda("canjes",canjes);cierra();ir("tarjeta");aviso("Café gratis entregado. ¡Que lo disfrutes!")}

function teclado(err){H.innerHTML=`<div class="pad"><div style="display:flex;justify-content:space-between;align-items:center"><h2>PIN del local</h2><button class="red" style="position:static;background:#F7F0E5" data-cerrar aria-label="Cerrar">${svg(X)}</button></div><p class="sec">${accion==="canje"?"El barista entrega tu café gratis.":"El barista confirma tu compra."}</p><div class="puntos">${Array.from(C.pinLocal,(_,i)=>`<i class="${i<pin.length?"on":""}"></i>`).join("")}</div><div class="err">${err||""}</div><div class="pin">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-tecla="${n}">${n}</button>`).join("")}<span></span><button data-tecla="0">0</button><button data-tecla="b" aria-label="Borrar">⌫</button></div></div>`}
function tecla(t){
 if(Date.now()<espera){teclado("Espera 30 segundos para reintentar");return}
 pin=t==="b"?pin.slice(0,-1):pin+t;
 if(pin.length<C.pinLocal.length){teclado();return}
 if(pin!==C.pinLocal){pin="";if(++fallos>=5){fallos=0;espera=Date.now()+30000}teclado(espera>Date.now()?"Demasiados intentos. Espera 30 segundos":"PIN incorrecto");return}
 fallos=0;pin="";if(accion==="canje")entregar();else timbrar()}

function nums(){const w=(C.whatsapps&&C.whatsapps.length)?C.whatsapps:(C.whatsapp?[C.whatsapp]:[""]);return w.map(e=>typeof e==="string"?{n:e,nombre:""}:e)}
function etiq(e){return e.nombre||e.label||fmtTel(e.n)}
function fmtTel(n){const d=(""+n).replace(/\D/g,"");const m=d.match(/^56(9)(\d{4})(\d{4})$/);return m?`+56 ${m[1]} ${m[2]} ${m[3]}`:(d?"+"+d:"WhatsApp")}
function mandar(num,txt){if(window.Android&&Android.enviar)Android.enviar(num,txt);else window.open("https://wa.me/"+num+"?text="+encodeURIComponent(txt));setTimeout(pregunta,900)}
function enviar(){
 if(!datos.nombre.trim()){const n=$("#nom");n.focus();n.scrollIntoView({block:"center"});aviso("Escribe tu nombre para el pedido");return}
 const lin=carro.map(l=>`${l.n} x ${item(l.id).n}${detalle(l)?" ("+detalle(l)+")":""}: ${clp(unit(l)*l.n)}${l.nota?"\n   Nota: "+l.nota:""}`);
 const como=datos.modo==="servir"?"Para servir en el local"+(datos.mesa.trim()?", mesa "+datos.mesa.trim():""):"Para llevar"+(datos.hora?", retiro a las "+datos.hora:"");
 const txt=`🐶 *Pedido ${C.nombre}*\nNombre: ${datos.nombre.trim()}\n${como}\n\n${lin.join("\n")}\n\n*Total: ${clp(total())}*`;
 enviando={f:Date.now(),total:total(),lineas:carro.map(l=>Object.assign({},l))};
 const ns=nums();
 if(ns.length>1){pendienteTxt=txt;H.innerHTML=`<div class="pad"><h2>¿A quién le enviamos tu pedido?</h2><p class="sec" style="margin:8px 0 18px">Elige el contacto del local.</p>${ns.map(e=>`<button class="btn" style="margin-bottom:12px" data-wnum="${e.n}">${esc(etiq(e))}</button>`).join("")}<button class="btn linea" data-cerrar>Cancelar</button></div>`;abre();return}
 mandar(ns[0].n,txt)}
function pregunta(){if(!enviando)return;sel=null;H.innerHTML=`<div class="pad"><h2>¿Enviaste el pedido?</h2><p class="sec" style="margin:8px 0 18px">Si ya lo mandaste por WhatsApp, lo guardamos en tu historial y vaciamos el carrito. Puedes pagar en el local o por transferencia:</p>${bloqueTransfer()}<button class="btn" style="margin-top:16px" data-listo="1">Sí, ya lo envié</button><button class="btn linea" style="margin-top:12px" data-listo="0">No, seguir editando</button></div>`;abre()}

document.addEventListener("click",e=>{
 if(e.target.id==="velo"){enviando=null;cierra();return}
 const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.tab)ir(d.tab);
 else if(d.ver)ver(d.ver);
 else if(d.edit!=null)ver(carro[d.edit].id,+d.edit);
 else if("cerrar" in d)cierra();
 else if("fav" in d){const i=sel.id;favs=favs.includes(i)?favs.filter(x=>x!==i):[i].concat(favs);guarda("favs",favs);hoja();if(tab==="inicio")pinta()}
 else if(d.leche){sel.leche=d.leche;hoja()} else if(d.sirope){sel.sirope=d.sirope;hoja()} else if("shot" in d){sel.shot=!sel.shot;hoja()}
 else if(d.n){sel.n=Math.max(1,Math.min(20,sel.n+ +d.n));hoja()}
 else if("agregar" in d){const k=sel.k,l=Object.assign({},sel);delete l.k;l.nota=l.nota.trim();if(k!=null)carro.splice(k,1);suma(l);guarda("carro",carro);cierra();if(tab==="pedido")pinta();else nav();aviso(k!=null?"Cambios guardados":item(l.id).n+" en tu pedido")}
 else if(d.mas){const l=carro[d.mas];l.n=Math.min(20,l.n+ +d.d);if(l.n<1)carro.splice(d.mas,1);guarda("carro",carro);pinta()}
 else if(d.modo){datos.modo=d.modo;guarda("datos",datos);pinta()}
 else if("enviar" in d)enviar();
 else if(d.wnum){const t=pendienteTxt;cierra();mandar(d.wnum,t)}
 else if(d.listo){const p=enviando;enviando=null;cierra();if(d.listo==="1"&&p){hist=[p].concat(hist).slice(0,20);guarda("hist",hist);carro=[];guarda("carro",carro);ir("inicio");aviso("Pedido guardado. ¡Gracias!")}}
 else if(d.rep){const p=hist[d.rep];p.lineas.filter(l=>item(l.id)).forEach(l=>suma(Object.assign({},l)));guarda("carro",carro);ir("pedido")}
 else if(d.cat){const g=$("#g-"+d.cat);if(g)V.scrollTo({top:g.offsetTop-58,behavior:"smooth"})}
 else if("bienvenida" in d){terminaBienvenida(($("#bien-nom")||{}).value)}
 else if("saltar" in d){terminaBienvenida("")}
 else if(d.pin){accion=d.pin;pin="";teclado();abre()}
 else if("copiar" in d)copiar(txtTransfer());
 else if(d.tecla)tecla(d.tecla);
});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="bien-nom"){e.preventDefault();terminaBienvenida(e.target.value)}});
document.addEventListener("input",e=>{const t=e.target;
 if(t.id==="q"){q=t.value;$("#lista").innerHTML=lista()}
 else if(t.id==="nota"&&sel)sel.nota=t.value;
 else if(t.dataset.dato){datos[t.dataset.dato]=t.value;guarda("datos",datos)}});
V.addEventListener("scroll",()=>{if(tab!=="carta")return;let a=null;document.querySelectorAll(".grupo").forEach(g=>{if(a===null||g.offsetTop-90<=V.scrollTop)a=g.id.slice(2)});
 document.querySelectorAll(".cats .pil").forEach(p=>{const on=p.dataset.cat===a;if(on&&!p.classList.contains("on")){const c=p.parentNode;c.scrollTo({left:p.offsetLeft-20,behavior:"smooth"})}p.classList.toggle("on",on)})},{passive:true});
window.atras=()=>{if(document.body.classList.contains("abierta")){enviando=null;cierra();return true}if(tab!=="inicio"){ir("inicio");return true}return false};
function arranca(){lee("onboard",0)?pinta(true):bienvenida()}
showIntro(arranca);
})();
