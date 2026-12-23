// ─────────────────────────────────────────────────────────────
//  THE GOLDEN COFFEE · by Salud Digital
//  Carta, precios y datos del local. Edita aquí para cambiarlos.
// ─────────────────────────────────────────────────────────────
window.CONFIG = {
  nombre: "The Golden Coffee",
  sub: "by Salud Digital",
  whatsapps: [
    { n: "56956733059", nombre: "Esteban" },
    { n: "56982940225", nombre: "Franco" }
  ], // WhatsApp(s) del local. Si hay más de uno, el cliente elige por nombre
  direccion: "",     // vacío = no se muestra
  horario: "",       // ej "Lunes a sábado, 8:00 a 20:00"
  instagram: "",     // ej "thegoldencoffee"

  // ── Tarjeta Cliente Frecuente (sellos) ──
  comprasPorPremio: 5,     // 1 sello por compra; a las 5 compras, un café gratis
  pinLocal: "2468",        // PIN del barista: confirma cada sello y entrega el café gratis

  // ── Datos para pagar por transferencia ──
  transferencia: {
    titular: "Franco Mauricio Ulloa Medina",
    rut: "19.326.009-8",
    banco: "Global66",
    tipo: "Cuenta Vista",
    cuenta: "13058626",
    email: ""        // opcional
  },

  leches: [ {id:"entera",n:"Entera",p:0}, {id:"desc",n:"Descremada",p:0}, {id:"sinlac",n:"Sin lactosa",p:200}, {id:"avena",n:"Avena",p:400}, {id:"almendra",n:"Almendra",p:400} ],
  siropes: [ {id:"vainilla",n:"Vainilla"}, {id:"caramelo",n:"Caramelo"}, {id:"avellana",n:"Avellana"}, {id:"chocolate",n:"Chocolate"} ],
  shotExtra: 400,

  categorias: [ {id:"cal",n:"Calientes"}, {id:"frio",n:"Frías"} ],

  carta: [
    {id:"espresso",   c:"cal",  n:"Espresso Ladrador",       sub:"Espresso",           d:"Corto e intenso, con su crema dorada. Guau.", p:800, s:1, liq:"#3A1A0B", art:"crema", chica:1},
    {id:"americano",  c:"cal",  n:"AmeriCANo",               sub:"Americano",          d:"Espresso alargado con agua caliente.", p:800, s:1, liq:"#2E1408", art:"negro"},
    {id:"flat",       c:"cal",  n:"Flat Guau",               sub:"Flat White",         d:"Doble espresso con microespuma fina.", p:1000, l:1,s:1, casa:1, liq:"#A8662E", art:"rosetta"},
    {id:"latte",      c:"cal",  n:"Latte Patitas",           sub:"Latte",              d:"Suave, con harta leche vaporizada.", p:1100, l:1,s:1, casa:1, liq:"#BF8650", art:"tulip"},
    {id:"lattesirup", c:"cal",  n:"Latte Sirup a las Pulgas",sub:"Latte con sirope",   d:"Tu latte con el sirope que elijas.", p:1400, l:1,s:1,sir:1, liq:"#C08A4A", art:"foam"},
    {id:"icedlatte",  c:"frio", n:"Langüetazo Frío",         sub:"Latte frío",         d:"Espresso y leche fría sobre hielo.", p:1200, l:1,s:1, casa:1, liq:"#C08D5C", art:"ice"},
    {id:"icedsirup",  c:"frio", n:"Pulgas Bajo Cero",        sub:"Latte frío con sirope", d:"Latte helado con el sirope que elijas.", p:1500, l:1,s:1,sir:1, liq:"#C6945F", art:"ice"},
    {id:"orange",     c:"frio", n:"Alarido de Naranja",      sub:"Espresso naranja",   d:"Espresso, jugo de naranja y mucho hielo.", p:1200, liq:"#C96A12", art:"citrus"},
    {id:"tonic",      c:"frio", n:"Golen Tonic",             sub:"Espresso tonic",     d:"Tónica, espresso y una rodaja de naranja.", p:2400, s:1, casa:1, liq:"#B5661D", art:"citrus"}
  ]
};
