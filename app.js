const PLANS=[
 {n:'Internet 100',t:'Internet',s:100,p:59.9,top:3,f:['WiFi incluido','Instalación gratis']},
 {n:'Internet 300',t:'Internet',s:300,p:79.9,top:5,f:['WiFi 6','Instalación gratis']},
 {n:'Internet 500',t:'Internet',s:500,p:99.9,top:2,f:['WiFi 6','Soporte prioritario']},
 {n:'Internet 1000',t:'Internet',s:1000,p:149.9,top:1,f:['Fibra óptica','WiFi 6 Mesh']},
 {n:'Dúo 300',t:'Internet + TV',s:300,p:109.9,top:4,f:['Internet 300 Mbps','+90 canales']},
 {n:'Dúo 500',t:'Internet + TV',s:500,p:129.9,top:6,f:['Internet 500 Mbps','+120 canales HD']},
 {n:'Trío 500',t:'Internet + TV + Línea',s:500,p:149.9,top:7,f:['Internet 500 Mbps','TV HD','Línea fija']},
 {n:'Trío 1000',t:'Internet + TV + Línea',s:1000,p:199.9,top:8,f:['Fibra 1 Gbps','TV 4K','Línea fija']},
];
const $=s=>document.querySelector(s);
let shown=6,fType='',fSpeed=0;
function render(){
  let l=PLANS.filter(p=>(!fType||p.t===fType)&&p.s>=fSpeed);
  const s=$('#sort').value;
  if(s==='asc')l.sort((a,b)=>a.p-b.p);
  if(s==='desc')l.sort((a,b)=>b.p-a.p);
  if(s==='top')l.sort((a,b)=>a.top-b.top);
  $('#n').textContent=l.length;
  $('#grid').innerHTML=l.slice(0,shown).map(p=>`<article class="card">
   <span class="tag">Bono hasta 1000 mbps</span><h3>${p.n}</h3>
   <div class="speed">${p.s}<small> Mbps</small></div>
   <ul>${p.f.map(x=>`<li>${x}</li>`).join('')}</ul>
   <div class="price">S/ ${p.p.toFixed(2)}<small> /mes</small></div>
   <button class="btn">Lo quiero</button></article>`).join('');
  $('#more').parentElement.style.display=shown>=l.length?'none':'';
  $('#fcount').textContent=(fType?1:0)+(fSpeed?1:0)||1;
}
$('#filtBtn').onclick=()=>{$('#panel').hidden=!$('#panel').hidden};
$('#apply').onclick=()=>{fType=$('#fType').value;fSpeed=+$('#fSpeed').value;shown=6;$('#panel').hidden=true;render()};
$('#sort').onchange=render;
$('#more').onclick=()=>{shown+=6;render()};
render();
