// Ilustraciones: todo visto desde arriba, como se ve sobre la mesa.
(function(){
  let uid=0;
  const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
  const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return "#"+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,"0")).join("");};
  const LECHE={entera:"#FFF3DD",desc:"#FFFAF0",sinlac:"#FFF3DD",avena:"#F3DDB4",almendra:"#F0DCC4"};
  const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;

  function arte(a,m,liq){
    switch(a){
      case "heart": return `<path d="M100 132C80 116 68 104 68 90c0-11 8-18 17-18 7 0 12 4 15 10 3-6 8-10 15-10 9 0 17 7 17 18 0 14-12 26-32 42z" fill="${m}"/>`;
      case "tulip": return `<g fill="${m}"><path d="M100 78c-6-9-20-7-20 4 0 8 9 13 20 19 11-6 20-11 20-19 0-11-14-13-20-4z"/><path d="M69 92c4 14 17 20 31 21 14-1 27-7 31-21 5 17-8 31-31 33-23-2-36-16-31-33z"/><path d="M73 119c7 9 16 12 27 13 11-1 20-4 27-13-1 14-12 24-27 26-15-2-26-12-27-26z"/></g>`;
      case "rosetta": {let s="";for(let i=0;i<6;i++){const y=74+i*11,w=[13,21,28,30,26,17][i];s+=`<path d="M100 ${y+9}Q${100-w} ${y+8} ${100-w} ${y-7}Q${100-w*.5} ${y+1} 100 ${y}Q${100+w*.5} ${y+1} ${100+w} ${y-7}Q${100+w} ${y+8} 100 ${y+9}z"/>`;}
        return `<g fill="${m}">${s}<path d="M100 74c-4-7-13-5-13 2 0 5 7 8 13 12 6-4 13-7 13-12 0-7-9-9-13-2z"/></g><path d="M100 72V146" stroke="${liq}" stroke-width="2.4" stroke-linecap="round"/>`;}
      case "foam": {const r=rnd(77);let s="";for(let i=0;i<70;i++){const an=r()*6.283,d=Math.sqrt(r())*31;s+=`<circle cx="${(100+Math.cos(an)*d).toFixed(1)}" cy="${(100+Math.sin(an)*d).toFixed(1)}" r="${(.7+r()*1.5).toFixed(1)}"/>`;}
        return `<circle cx="100" cy="100" r="42" fill="${m}"/><g fill="#7A421D">${s}</g>`;}
      case "crema": return `<circle cx="100" cy="100" r="49" fill="none" stroke="#C98235" stroke-width="7"/><path d="M66 92c10-22 34-28 50-18-16-2-34 4-42 22-3 6-10 3-8-4zM128 122c-8 12-24 16-36 10 14 0 22-6 28-14 4-4 11-1 8 4z" fill="#B96F2A"/>`;
      case "negro": return `<circle cx="100" cy="100" r="50" fill="none" stroke="#8A4A1C" stroke-width="3.5"/><g fill="none" stroke="#A8642C" stroke-width="1.6"><circle cx="66" cy="82" r="3"/><circle cx="72" cy="75" r="2"/><circle cx="130" cy="124" r="3"/><circle cx="123" cy="131" r="2"/></g>`;
      case "whip": return `<g fill="#FFF7E8"><circle cx="100" cy="76" r="17"/><circle cx="123" cy="93" r="17"/><circle cx="114" cy="120" r="17"/><circle cx="86" cy="120" r="17"/><circle cx="77" cy="93" r="17"/><circle cx="100" cy="100" r="22"/></g><path d="M100 100m-14 0a14 14 0 1 1 14 14a9 9 0 1 1 6-16" fill="none" stroke="#EBD9BC" stroke-width="4" stroke-linecap="round"/><g stroke="#4B2110" stroke-width="3.4" stroke-linecap="round"><path d="M78 88l9 5M116 82l-3 9M124 108l-9 1M92 124l3-8M106 124l7-4"/></g>`;
      case "marsh": return `<g fill="#FFF4EA" stroke="#EBD3C2" stroke-width="2"><rect x="76" y="74" width="21" height="19" rx="6" transform="rotate(-14 86 84)"/><rect x="104" y="80" width="21" height="19" rx="6" transform="rotate(20 114 90)"/><rect x="82" y="106" width="21" height="19" rx="6" transform="rotate(12 92 116)"/><rect x="110" y="112" width="17" height="16" rx="5" fill="#F7CFC9" transform="rotate(-20 118 120)"/></g>`;
      case "tea": return `<circle cx="100" cy="100" r="50" fill="none" stroke="#E08C3C" stroke-width="3"/><g transform="rotate(-24 100 102)"><path d="M100 72c18 14 18 42 0 58-18-16-18-44 0-58z" fill="#6F8B3A"/><path d="M100 78v58" stroke="#48602A" stroke-width="2.6" stroke-linecap="round"/><path d="M100 96l8-7M100 108l9-7M100 100l-8-7M100 113l-9-7" stroke="#48602A" stroke-width="1.8" stroke-linecap="round"/></g>`;
    }
    return "";
  }
  const hielo=(liq)=>`<g fill="${mix(liq,"#FFFFFF",.62)}" fill-opacity=".72" stroke="#fff" stroke-opacity=".85" stroke-width="2.4"><rect x="66" y="70" width="29" height="29" rx="7" transform="rotate(-16 80 84)"/><rect x="103" y="66" width="27" height="27" rx="7" transform="rotate(22 116 80)"/><rect x="80" y="104" width="29" height="29" rx="7" transform="rotate(9 94 118)"/><rect x="113" y="100" width="23" height="23" rx="6" transform="rotate(-24 124 112)"/></g>`;

  function comida(a){
    const plato=`<circle cx="103" cy="106" r="90" fill="#2A1509" opacity=".1"/><circle cx="100" cy="100" r="90" fill="#fff"/><circle cx="100" cy="100" r="68" fill="none" stroke="#EDE6DC" stroke-width="3"/>`;
    const g={
      croissant:`<g stroke="#A85F1B" stroke-width="3" stroke-linejoin="round"><path d="M41 128c-10-6-8-22 4-34l20 18c-6 14-14 20-24 16z" fill="#D88B32"/><path d="M159 128c10-6 8-22-4-34l-20 18c6 14 14 20 24 16z" fill="#D88B32"/><path d="M45 94c5-13 15-22 28-28l12 32-20 15z" fill="#E59D3F"/><path d="M155 94c-5-13-15-22-28-28l-12 32 20 15z" fill="#E59D3F"/><path d="M73 66c17-8 37-8 54 0l-11 34c-10-5-22-5-32 0z" fill="#F0B254"/></g><g stroke="#FBD58E" stroke-width="4" stroke-linecap="round" fill="none"><path d="M88 71c8-2 16-2 24 0M62 82c-4 4-6 7-8 11M138 82c4 4 6 7 8 11"/></g>`,
      cookie:`<path d="M100 48c14-3 25 5 35 13 12 9 17 22 17 38 0 17-5 29-17 40-10 9-21 13-36 13-15 0-27-5-37-14-10-10-15-22-15-38 0-17 6-29 17-39 10-9 21-15 36-13z" fill="#D79A4E"/><path d="M100 57c30 0 43 20 43 42s-17 44-43 44-43-19-43-43 15-43 43-43z" fill="#E3AC62"/><g fill="#4B2110"><rect x="74" y="72" width="16" height="13" rx="5" transform="rotate(-20 82 78)"/><rect x="108" y="68" width="14" height="12" rx="5" transform="rotate(25 115 74)"/><rect x="92" y="97" width="17" height="13" rx="5"/><rect x="122" y="96" width="14" height="13" rx="5" transform="rotate(-30 129 102)"/><rect x="66" y="106" width="14" height="12" rx="5" transform="rotate(18 73 112)"/><rect x="110" y="122" width="15" height="12" rx="5" transform="rotate(-12 117 128)"/><rect x="84" y="126" width="12" height="10" rx="4"/></g>`,
      brownie:`<g transform="rotate(-12 100 100)"><rect x="54" y="58" width="92" height="90" rx="9" fill="#35170B"/><rect x="54" y="53" width="92" height="88" rx="9" fill="#5B2C16"/><path d="M64 74l16-8 14 10 18-9 22 8M62 104l20-6 14 9 20-8 20 7M68 130l18-7 20 6 24-8" fill="none" stroke="#7A4224" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><g fill="#D9A766"><ellipse cx="78" cy="86" rx="9" ry="6" transform="rotate(30 78 86)"/><ellipse cx="118" cy="82" rx="9" ry="6" transform="rotate(-25 118 82)"/><ellipse cx="98" cy="116" rx="9" ry="6"/><ellipse cx="130" cy="118" rx="7" ry="5" transform="rotate(50 130 118)"/></g></g>`,
      cheese:`<path d="M44 128L138 54c16 14 22 40 14 66z" fill="#C98A45"/><path d="M50 122l87-63c12 13 17 34 11 55z" fill="#FFE9B8"/><path d="M78 101l57-41c12 13 16 33 11 53l-26 3c-4 9-13 8-14 0-5-1-9 5-15 3-7-3-2-12-13-18z" fill="#C32F4B"/><g fill="#8E1830"><circle cx="124" cy="84" r="8"/><circle cx="133" cy="98" r="7"/><circle cx="117" cy="99" r="7"/></g><g fill="#E8687F"><circle cx="122" cy="81" r="2.4"/><circle cx="131" cy="96" r="2"/><circle cx="115" cy="97" r="2"/></g>`,
      palta:`<path d="M58 60c16-14 68-14 84 0 12 11 8 26 2 32v44c0 10-6 14-14 14H70c-8 0-14-4-14-14V92c-6-6-10-21 2-32z" fill="#A9672B"/><path d="M64 65c14-11 58-11 72 0 9 9 5 19 0 24v42c0 7-4 11-10 11H74c-6 0-10-4-10-11V89c-5-5-9-15 0-24z" fill="#EFC98A"/><path d="M72 76c12-9 40-8 55-2 8 4 4 14 2 22-2 12 3 24-3 32-10 8-38 8-50 2-8-6-3-20-4-30-1-9-6-18 0-24z" fill="#9DBB4C"/><g fill="none" stroke="#C6DB7E" stroke-width="5" stroke-linecap="round"><path d="M82 86c10-5 24-5 34-1M82 102c10-4 24-4 34 0M83 118c9-3 22-3 32 0"/></g><g fill="#2A1509"><circle cx="88" cy="94" r="1.8"/><circle cx="104" cy="92" r="1.8"/><circle cx="114" cy="109" r="1.8"/><circle cx="94" cy="110" r="1.8"/><circle cx="108" cy="124" r="1.8"/></g><g fill="#D8432F"><circle cx="99" cy="101" r="4"/><circle cx="84" cy="124" r="4"/><circle cx="119" cy="93" r="4"/></g>`
    };
    return plato+g[a];
  }

  // o: {leche, shot, tam, plato(color), nivel}
  window.dibujo=function(it,o){
    o=o||{}; const id="d"+(++uid);
    const svg=b=>`<svg class="dib" viewBox="0 0 200 200" aria-hidden="true">${b}</svg>`;
    if(it.c==="comer") return svg(comida(it.art));
    let m=LECHE[o.leche||"entera"], liq=it.liq;
    if(it.l&&o.leche&&o.leche!=="entera") liq=mix(liq,m,o.leche==="desc"?.12:.16);
    if(o.shot) liq=mix(liq,"#2A1006",.34);
    const esc={c:.86,m:1,g:1.13}[o.tam||"m"]*(it.chica?.8:1);
    const grad=`<defs><radialGradient id="${id}" cx=".42" cy=".38" r=".7"><stop offset="0" stop-color="${mix(liq,"#FFFFFF",.1)}"/><stop offset=".75" stop-color="${liq}"/><stop offset="1" stop-color="${mix(liq,"#1A0803",.35)}"/></radialGradient></defs>`;
    const frio=it.c==="frio";
    if(frio){
      const cit=it.art==="citrus"?`<g transform="translate(118 84)"><circle r="25" fill="#EE8A1D"/><circle r="21" fill="#FFE2AE"/><g fill="#F7A53A">${[0,60,120,180,240,300].map(a=>`<path transform="rotate(${a})" d="M0-2L7.500-16.500Q0-20-7.500-16.500z"/>`).join("")}</g></g>`:"";
      return svg(`${grad}<circle cx="100" cy="100" r="88" fill="${o.plato||"#fff"}"/><circle cx="100" cy="100" r="80" fill="none" stroke="#2A1509" stroke-opacity=".08" stroke-width="2"/>
      <g class="taza" style="transform:scale(${esc})"><circle cx="103" cy="106" r="63" fill="#2A1509" opacity=".14"/><circle cx="100" cy="100" r="63" fill="#E4F0F3"/><circle cx="100" cy="100" r="61" fill="none" stroke="#fff" stroke-width="3"/><circle cx="100" cy="100" r="53" fill="url(#${id})"/>${hielo(liq)}${cit}
      <path d="M92 108L152 34" stroke="#2A1509" stroke-width="9" stroke-linecap="round"/><path d="M92 108L152 34" stroke="#F2B01E" stroke-width="5" stroke-linecap="round"/>
      <path d="M48 84a54 54 0 0 1 22-28" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/></g>`);
    }
    return svg(`${grad}<circle cx="103" cy="106" r="90" fill="#2A1509" opacity=".1"/><circle cx="100" cy="100" r="90" fill="${o.plato||"#fff"}"/><circle cx="100" cy="100" r="72" fill="none" stroke="#2A1509" stroke-opacity=".09" stroke-width="2.500"/>
    <g class="taza" style="transform:scale(${esc})"><circle cx="104" cy="107" r="62" fill="#2A1509" opacity=".16"/><g transform="rotate(38 100 100)"><rect x="152" y="90" width="38" height="20" rx="10" fill="#fff" stroke="#E2D8CA" stroke-width="2.500"/></g><circle cx="100" cy="100" r="62" fill="#fff"/><circle cx="100" cy="100" r="62" fill="none" stroke="#E2D8CA" stroke-width="2"/><circle cx="100" cy="100" r="54" fill="#D8CBB8"/><circle cx="100" cy="101" r="52" fill="url(#${id})"/>${arte(it.art,m,liq)}</g>`);
  };

  // Tarjeta: la taza se llena con cada timbre y los granos la rodean
  window.dibujoTarjeta=function(n,total){
    let g=""; for(let i=0;i<total;i++){const a=i*360/total, on=i<n;
      g+=`<g transform="rotate(${a} 150 150) translate(150 31) rotate(28)"><ellipse rx="15" ry="20" fill="${on?"#4B2110":"none"}" stroke="#4B2110" stroke-width="2.500" ${on?"":'stroke-dasharray="5 5" stroke-opacity=".55"'}/>${on?'<path d="M-1-18C7-7-7 7 1 18" fill="none" stroke="#F2B01E" stroke-width="3" stroke-linecap="round"/>':""}</g>`;}
    const r=n?22+56*n/total:0;
    return `<svg class="dib" viewBox="0 0 300 300" role="img" aria-label="${n} de ${total} timbres">${g}<circle cx="154" cy="157" r="92" fill="#2A1509" opacity=".16"/><g transform="rotate(38 150 150)"><rect x="228" y="136" width="42" height="28" rx="14" fill="#fff"/></g><circle cx="150" cy="150" r="92" fill="#fff"/><circle cx="150" cy="150" r="80" fill="#EFE6D8"/><circle class="nivel" cx="150" cy="150" r="${r}" fill="#5B2C16"/>${n>=total?`<path transform="translate(150 150) scale(1.35) translate(-100 -102)" d="M100 132C80 116 68 104 68 90c0-11 8-18 17-18 7 0 12 4 15 10 3-6 8-10 15-10 9 0 17 7 17 18 0 14-12 26-32 42z" fill="#FFF3DD"/>`:""}</svg>`;
  };
})();
