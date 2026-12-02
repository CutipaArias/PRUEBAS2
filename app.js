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
];
const $=s=>document.querySelector(s);
let shown=8,F={tipo:[],vel:[],camp:[]},maxP=339;
const COL={U:'#8a8fd8',C:'#da291c',L:'#e8354a',H:'#5b2ad1'};
function card(p){
  return `<article class="card${p.rec?' rec':''}">
  ${p.rec?'<span class="recbadge">★ PLAN RECOMENDADO</span>':''}
  <div class="top"><div class="kind"><span>${p.i}</span>${p.k}</div>
   <div class="price">S/ ${p.p.toFixed(2)}</div>
   <div class="then">${p.then?`x ${p.m} meses, luego S/ ${p.then.toFixed(2)} mensual`:'&nbsp;'}</div>
   <hr><div class="lbl">Velocidad de internet</div>
   <div class="spd">${p.s} MBPS<small> x ${p.m} MESES</small></div>
   <div class="after">Luego ${p.after} Mbps</div>
   <div class="full"><span>${p.s} Mbps con <b>Full</b> <b class="r">Claro</b></span><i>ⓘ</i></div></div>
  <ul class="ben">${p.ben.map(b=>`<li><span class="ico" style="background:${COL[b.c]}"></span><div><b>${b.n}</b><small>${b.d}</small></div></li>`).join('')}</ul>
  <a class="det" href="#">Ver detalle del plan <i>⌄</i></a>
  <button class="btn">Elegir Plan</button>
  <a class="call" href="#">Te llamamos</a></article>`;
}
function render(){
  let l=PLANS.filter(p=>(!F.tipo.length||F.tipo.includes(p.t?'tv':'int'))&&(!F.vel.length||F.vel.includes(String(p.s)))&&(!F.camp.length||p.full!==false)&&p.p<=maxP);
  const s=$('#sort').value;
  if(s==='asc')l.sort((a,b)=>a.p-b.p);
  if(s==='desc')l.sort((a,b)=>b.p-a.p);
  if(s==='top')l.sort((a,b)=>a.top-b.top);
  $('#n').textContent=l.length*3.5|0;
  $('#grid').innerHTML=l.slice(0,shown).map(card).join('');
  $('#more').parentElement.style.display=shown>=l.length?'none':'';
  const c=F.tipo.length+F.vel.length+F.camp.length+(maxP<339?1:0);$('#fcount').textContent=c||1;$('#fa').textContent=c;
}
const open=v=>{$('#panel').hidden=!v;$('#scrim').hidden=!v;document.body.classList.toggle('lock',v)};
$('#filtBtn').onclick=()=>open(true);$('#closeF').onclick=()=>open(false);$('#scrim').onclick=()=>open(false);
$('#pr').oninput=e=>{$('#pto').value=(+e.target.value).toFixed(2);$('#pmaxl').textContent=(+e.target.value).toFixed(2)};
$('#clear').onclick=e=>{e.preventDefault();document.querySelectorAll('#panel input[type=checkbox]').forEach(x=>x.checked=false);$('#pr').value=339;$('#pr').oninput({target:$('#pr')})};
$('#apply').onclick=()=>{F={tipo:[],vel:[],camp:[]};document.querySelectorAll('#panel input[type=checkbox]:checked').forEach(x=>F[x.dataset.k].push(x.value));maxP=+$('#pr').value;shown=8;open(false);render()};
$('#sort').onchange=render;
$('#more').onclick=()=>{shown+=4;render()};
render();
