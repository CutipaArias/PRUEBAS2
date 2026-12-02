const B=(n,d,c)=>({n,d,c});
const PLANS=[
 {k:'Internet Fibra Óptica',i:'🌐',p:69,then:null,s:400,m:6,after:200,full:true,rec:0,top:4,ben:[B('Universal','Incluido en Claro Video','U'),B('Claro Video','Más de 30 canales en vivo','C'),B('Claro Club','Descuentos, sorteos, cupones y más','C')]},
 {k:'Internet Fibra Óptica',i:'🌐',p:69,then:89,s:1000,m:12,after:600,rec:0,top:3,ben:[B('Universal','Incluido en Claro Video','U'),B('Claro Video','Disfruta tus películas y series favoritas','C'),B('Claro Club','Descuentos, sorteos, cupones y más','C')]},
 {k:'Internet Fibra Óptica',i:'🌐',p:79,then:110,s:1000,m:12,after:600,rec:1,top:1,ben:[B('L1 Max','Lo mejor del fútbol nacional','L'),B('Universal','Incluido en Claro Video','U'),B('Claro Video','Disfruta tus películas y series favoritas','C')]},
 {k:'Internet Fibra Óptica',i:'🌐',p:99,then:125,s:1000,m:12,after:850,rec:0,top:5,ben:[B('L1 Max','Lo mejor del fútbol nacional','L'),B('Universal','Incluido en Claro Video','U'),B('Claro Video','Disfruta tus películas y series favoritas','C')]},
 {k:'Fibra Óptica + TV Superior Pro',i:'📺',t:'tv',p:119,then:190,s:400,m:6,after:200,rec:0,top:7,ben:[B('L1 Max','Lo mejor del fútbol nacional','L'),B('Universal','Incluido en Claro Video','U'),B('TV+','135 canales','C')]},
 {k:'Fibra Óptica + TV Estándar Pro',i:'📺',t:'tv',p:109,then:170,s:1000,m:12,after:600,rec:1,top:2,ben:[B('L1 Max','Lo mejor del fútbol nacional','L'),B('Universal','Incluido en Claro Video','U'),B('TV+','105 canales','C')]},
 {k:'Fibra Óptica + TV Estándar Pro',i:'📺',t:'tv',p:125,then:185,s:1000,m:6,after:850,rec:0,top:6,ben:[B('L1 Max','Lo mejor del fútbol nacional','L'),B('Universal','Incluido en Claro Video','U'),B('TV+','105 canales','C')]},
 {k:'Fibra Óptica + TV Superior Pro',i:'📺',t:'tv',p:139,then:210,s:1000,m:6,after:600,rec:0,top:8,ben:[B('L1 Max','Lo mejor del fútbol nacional','L'),B('HBO','Con acceso HBO Max','H'),B('Universal','Incluido en Claro Video','U')]},
 {k:'Internet Fibra Óptica',i:'🌐',p:59,then:79,s:300,m:6,after:200,rec:0,top:9,ben:[B('Universal','Incluido en Claro Video','U'),B('Claro Club','Descuentos, sorteos, cupones y más','C')]},
 {k:'Internet Fibra Óptica',i:'🌐',p:89,then:115,s:1000,m:12,after:700,rec:0,top:10,ben:[B('Universal','Incluido en Claro Video','U'),B('Claro Video','Disfruta tus películas y series favoritas','C'),B('Claro Club','Descuentos, sorteos, cupones y más','C')]},
 {k:'Fibra Óptica + TV Básico',i:'📺',t:'tv',p:99,then:140,s:400,m:6,after:300,rec:0,top:11,ben:[B('Universal','Incluido en Claro Video','U'),B('TV+','80 canales','C')]},
 {k:'Fibra Óptica + TV Superior Pro',i:'📺',t:'tv',p:149,then:225,s:1000,m:12,after:850,rec:0,top:12,ben:[B('L1 Max','Lo mejor del fútbol nacional','L'),B('HBO','Con acceso HBO Max','H'),B('TV+','135 canales','C')]},
];

(function(){const T=[['Internet Fibra Óptica','🌐',0],['Fibra Óptica + TV Estándar Pro','📺',1],['Fibra Óptica + TV Superior Pro','📺',1],['Internet Fibra Óptica Plus','🌐',0]];
 const S=[[200,6,150],[400,6,200],[600,12,400],[1000,12,600]];let i=0,top=13;
 for(const [k,ic,tv] of T)for(const [s,m,af] of S){if(i++%1)continue;const base=tv?95:55;const p=base+s/20+(tv?15:0);
  PLANS.push({k,i:ic,t:tv?'tv':undefined,p:Math.round(p),then:Math.round(p*1.4),s,m,after:af,rec:0,top:top++,
   ben:tv?[B('L1 Max','Lo mejor del fútbol nacional','L'),B('Universal','Incluido en Claro Video','U'),B('TV+',(80+s/20|0)+' canales','C')]:[B('Universal','Incluido en Claro Video','U'),B('Claro Video','Disfruta tus películas y series favoritas','C'),B('Claro Club','Descuentos, sorteos, cupones y más','C')]});}
})();
PLANS.length=26;PLANS.forEach(p=>{if(p.t&&p.ben.length<5)p.ben.push(B('Claro Video','Disfruta tus películas y series favoritas','C'),B('Claro Club','Descuentos, sorteos, cupones y más','C'))});PLANS.push({addon:1,a1:'MIMARCA',a2:'Fútbol Max',top:97,p:0},{addon:1,a1:'MIMARCA',a2:'Paquete Universal',top:98,p:0});
const $=s=>document.querySelector(s);
let shown=8,F={tipo:[],vel:[],camp:['full'],marca:[]},maxP=339;
const IC={'🌐':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>','📺':'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/></svg>'};
const LG={U:()=>'<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="9" fill="none" stroke="#6b5fb5" stroke-width="2"/><ellipse cx="16" cy="16" rx="9" ry="3.5" fill="none" stroke="#6b5fb5" stroke-width="1.2"/></svg>',
L:()=>'<svg viewBox="0 0 32 32"><circle cx="16" cy="13" r="5" fill="none" stroke="#fff" stroke-width="2"/><text x="16" y="26" font-size="7" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial">L1MAX</text></svg>',
C:b=>`<svg viewBox="0 0 32 32"><text x="16" y="15" font-size="8" font-weight="800" text-anchor="middle" fill="#da291c" font-family="Arial">${b.n.startsWith('TV')?'TV+':b.n.split(' ')[1]?b.n.split(' ')[1].toLowerCase():b.n}</text><path d="M5 20h22" stroke="#da291c" stroke-width="1.5"/><text x="16" y="27" font-size="6" text-anchor="middle" fill="#555" font-family="Arial">mm</text></svg>`,
H:()=>'<svg viewBox="0 0 32 32"><text x="16" y="14" font-size="8" font-weight="800" text-anchor="middle" fill="#fff" font-family="Arial">HBO</text><text x="16" y="24" font-size="9" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial">max</text></svg>'};
const COL={U:'#8a8fd8',C:'#da291c',L:'#e8354a',H:'#5b2ad1'};
function card(p){
  if(p.addon)return `<article class="card addon"><h3>${p.a1}<br>${p.a2}</h3><button class="btn ghost">Lo quiero</button></article>`;
  return `<article class="card${p.rec?' rec':''}">
  ${p.rec?'<span class="recbadge">★ PLAN RECOMENDADO</span>':''}
  <div class="top"><div class="kind"><span class="ki">${IC[p.i]||p.i}</span>${p.k}</div>
   <div class="price">S/ ${p.p.toFixed(2)}</div>
   <div class="then">${p.then?`x ${p.m} meses, luego S/ ${p.then.toFixed(2)} mensual`:'&nbsp;'}</div>
   <hr><div class="lbl">Velocidad de internet</div>
   <div class="spd">${p.s} MBPS<small> x ${p.m} MESES</small></div>
   <div class="after">Luego ${p.after} Mbps</div>
   <div class="full"><span>${p.s} Mbps con <b>Full</b> <b class="r">Claro</b></span><i>ⓘ</i></div></div>
  <ul class="ben">${p.ben.slice(0,3).map(b=>`<li><span class="ico i${b.c}">${LG[b.c](b)}</span><div><b>${b.n}</b><small>${b.d}</small></div></li>`).join('')}</ul>
  <a class="det" href="#" data-det>Ver detalle del plan <i>⌄</i></a><div class="detbody" hidden><b>Velocidad de Internet</b><span>Hasta ${p.after}Mbps</span>${p.ben.slice(3).map(x=>`<b>${x.n}</b><span>${x.d}</span>`).join("")}${p.t?`<b>2 Decos incluidos</b><span>Incluye 1 gratis</span><b>${p.k.replace("Fibra Óptica + ","MiMarca ")}</b><span>${(p.ben.find(x=>x.n.startsWith("TV"))||{d:"105 canales"}).d.toLowerCase()}</span>`:""}</div>
  <button class="btn">Elegir Plan</button>
  <a class="call" href="#">Te llamamos</a></article>`;
}
function render(){
  let l=PLANS.filter(p=>p.addon?(!F.tipo.length&&!F.vel.length&&(!F.marca.length||F.marca.includes('otro'))):(!F.marca.length||F.marca.includes('mm'))&&(!F.tipo.length||F.tipo.includes(p.t?'tv':'int'))&&(!F.vel.length||F.vel.includes(String(p.s)))&&(!F.camp.length||p.full!==false)&&p.p<=maxP);
  l.sort((a,b)=>(a.addon?1:0)-(b.addon?1:0));
  const s=$('#sort').value;
  if(s==='asc')l.sort((a,b)=>a.p-b.p);
  if(s==='desc')l.sort((a,b)=>b.p-a.p);
  if(s==='top')l.sort((a,b)=>a.top-b.top);
  l.sort((a,b)=>(a.addon?1:0)-(b.addon?1:0));
  $('#n').textContent=l.length;
  $('#grid').innerHTML=l.slice(0,shown).map(card).join('');
  $('#more').parentElement.style.display=shown>=l.length?'none':'';$('#toTop').hidden=shown<l.length;
  const c=F.tipo.length+F.vel.length+F.camp.length+F.marca.length+(maxP<339?1:0);$('#fcount').textContent=c;$('#fcount').style.display=c?'':'none';$('#fa').textContent=c;
}
const open=v=>{$('#panel').hidden=!v;$('#scrim').hidden=!v;document.body.classList.toggle('lock',v)};
$('#filtBtn').onclick=()=>open(true);$('#closeF').onclick=()=>open(false);$('#scrim').onclick=()=>open(false);
$('#pr').oninput=e=>{$('#pto').value=(+e.target.value).toFixed(2);$('#pmaxl').textContent=(+e.target.value).toFixed(2)};
$('#clear').onclick=e=>{e.preventDefault();document.querySelectorAll('#panel input[type=checkbox]').forEach(x=>x.checked=false);$('#pr').value=339;$('#pr').oninput({target:$('#pr')})};
$('#apply').onclick=()=>{F={tipo:[],vel:[],camp:[],marca:[]};document.querySelectorAll('#panel input[type=checkbox]:checked').forEach(x=>F[x.dataset.k].push(x.value));maxP=+$('#pr').value;shown=8;open(false);render()};
$('#grid').onclick=e=>{const a=e.target.closest('[data-det]');if(!a)return;e.preventDefault();const d=a.nextElementSibling;d.hidden=!d.hidden;a.classList.toggle('openn',!d.hidden)};
$('#grid').addEventListener('click',e=>{const b=e.target.closest('.card .btn');if(!b)return;
  const c=document.querySelector('.cart i');c.textContent=+c.textContent+1;c.classList.add('pop');setTimeout(()=>c.classList.remove('pop'),250);
  b.classList.add('added');b.textContent='Agregado ✓';setTimeout(()=>{b.classList.remove('added');b.textContent='Elegir Plan'},1500)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#panel').hidden)open(false)});
const updApply=()=>{const n=document.querySelectorAll('#panel input[type=checkbox]:checked').length+(+$('#pr').value<339?1:0);$('#apply').textContent='Aplicar filtros'+(n?' ('+n+')':'');$('#fa').textContent=n};
$('#panel').addEventListener('change',updApply);$('#pr').addEventListener('input',updApply);$('#clear').addEventListener('click',()=>setTimeout(updApply));
updApply();
$('#sort').onchange=render;
$('#more').onclick=()=>{shown+=4;render()};
document.querySelectorAll('#panel input[type=checkbox]').forEach(x=>{
  const k=x.dataset.k,v=x.value;
  const n=k==='marca'?(v==='mm'?26:2):PLANS.filter(p=>k==='tipo'?(p.t?'tv':'int')===v:k==='vel'?String(p.s)===v:p.full!==false).length;
  const l=x.parentElement;l.lastChild.textContent=l.lastChild.textContent.replace(/\(\d+\)/,'('+n+')');
});
render();
