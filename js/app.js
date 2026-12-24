/* Los datos del negocio están en datos.js */
{
const $ = i => document.getElementById(i);

/* ---- Dibujos del proceso: corte de la llanta visto de frente ---- */
const G='var(--goma)', K='var(--casco)', P='var(--gum)';
const casco = `<path d="M92 190C66 150 70 96 104 90H216C250 96 254 150 228 190" fill="none" stroke="${K}" stroke-width="18" stroke-linecap="round"/>`;
const goma = y => `<path d="M92 ${y}V${y-34}h24v20h10v-20h29v20h10v-20h29v20h10v-20h24v34Z" fill="${G}"/>`;
const union = `<rect x="92" y="70" width="136" height="11" fill="${P}"/>`;
const PASOS = [
  ['Revisión','Se mira la llanta por dentro y por fuera para saber si el casco está sano.',
    casco+`<path d="M92 81V72l18-3 22 4 26-5 24 5 22-3 24 4v7Z" fill="${G}"/><g class="lupa"><circle cx="206" cy="84" r="32" fill="none" stroke="${P}" stroke-width="7"/><path d="m229 107 27 27" stroke="${P}" stroke-width="11" stroke-linecap="round"/></g>`],
  ['Raspado','Se saca la goma vieja hasta dejar una superficie pareja y áspera, donde la nueva agarre bien.',
    casco+`<path d="M92 82l6-8 6 8 6-8 6 8 6-8 6 8 6-8 6 8 6-8 6 8" fill="none" stroke="${G}" stroke-width="4"/><path d="M168 81V62h60v19Z" fill="${G}"/><circle class="rasp" cx="160" cy="46" r="27" fill="none" stroke="${P}" stroke-width="9" stroke-dasharray="9 5"/><circle cx="160" cy="46" r="8" fill="${P}"/><g class="polvo" fill="${G}"><circle cx="118" cy="52" r="4"/><circle cx="104" cy="38" r="3"/><circle cx="98" cy="58" r="3"/><circle cx="84" cy="46" r="4"/></g>`],
  ['Reparación','Los cortes y huecos pequeños se limpian y se rellenan antes de seguir.',
    casco+`<g class="parche"><path d="M138 80h36l-9 21h-18Z" fill="${P}"/><rect x="126" y="101" width="60" height="9" rx="4" fill="${P}"/></g><path class="baja" d="M156 34v28m-10-10 10 11 10-11" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['Engomado','Se coloca la goma de unión. Es como el pegamento entre el casco y la goma nueva.',
    casco+`<path class="tira" d="M92 81V70h93v11Z" fill="${P}"/><g class="rollo"><path d="M184 76C214 76 226 60 212 46" fill="none" stroke="${P}" stroke-width="11"/><circle cx="196" cy="44" r="21" fill="none" stroke="${P}" stroke-width="11"/><circle cx="196" cy="44" r="6" fill="${G}"/></g>`],
  ['Goma nueva','Encima va la banda de rodado, la parte con labrado que pisa el camino.',
    casco+union+'<g class="cae">'+goma(52)+`</g><path class="baja" d="M66 28v30m-9-10 9 11 9-11M254 28v30m-9-10 9 11 9-11" fill="none" stroke="${G}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['Vulcanizado','Con calor y presión las capas se vuelven una sola pieza. Después se revisa el resultado.',
    casco+union+goma(71)+`<path class="molde" d="M56 120V20h208v100" fill="none" stroke="${G}" stroke-width="7"/><path class="calor" d="M36 104c-9-12 9-20 0-34s9-20 0-34M284 104c-9-12 9-20 0-34s9-20 0-34" fill="none" stroke="${P}" stroke-width="6" stroke-linecap="round"/>`]
];
$('pasos').innerHTML = PASOS.map(([t,d,s],i)=>`<li><svg viewBox="0 0 320 206" aria-hidden="true">${s}</svg><h3>${i+1}. ${t}</h3><p>${d}</p></li>`).join('');

/* ---- Señales ---- */
const ok='<svg viewBox="0 0 28 28" aria-hidden="true"><path pathLength="1" d="m5 15 6 7L23 7" fill="none" stroke="#ffce2e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const mal='<svg viewBox="0 0 28 28" aria-hidden="true"><path pathLength="1" d="m7 7 14 14M21 7 7 21" fill="none" stroke="#ff8f86" stroke-width="4" stroke-linecap="round"/></svg>';
const lista=(id,ic,a)=>$(id).innerHTML=a.map((x,i)=>`<li style="--n:${i}">${ic}<span>${x}</span></li>`).join('');
lista('si',ok,['La goma se gastó pareja, de lado a lado','Los costados están enteros, sin cortes','Todavía le queda algo de labrado','Nunca rodó mucho tiempo desinflada']);
lista('no',mal,['Se ven los alambres o la lona','Tiene globos o chichones','Hay cortes profundos en el costado','La goma está reseca y llena de rajaduras']);

/* ---- Servicios, productos e historia ---- */
$('serv').innerHTML=[
  ['Recauchutado de llantas','Goma nueva sobre tu mismo casco, con vulcanizado industrial. Para distintos vehículos y transporte pesado.'],
  ['Minería y construcción','Recauchutado y reparación de llantas grandes, a toda medida.'],
  ['Mantenimiento de flotas','Seguimiento de las llantas de tus buses o camiones, para cambiar a tiempo y gastar menos.'],
  ['Asesoría técnica','Te orientamos en el uso y cuidado de tus llantas para que lleguen sanas al recauchutado.'],
  ['Moldeados de caucho','Piezas con molde propio: pisaderas, suelas de calzado y repuestos especiales.'],
  ['Autopartes de caucho','Venta y reparación de piezas de goma para vehículos de varias marcas.']
].map(([t,d])=>`<li><h3>${t}</h3><p>${d}</p></li>`).join('');

const N='#14191b', A='#ffce2e', B='#fff';
$('prod').innerHTML=[
  ['Cemento cola','Pegamento para recauchutar en caliente o en frío. Viene multiuso y de secado rápido.',
    `<rect x="48" y="26" width="54" height="56" rx="3" fill="${N}"/><rect x="44" y="20" width="62" height="10" rx="3" fill="${B}"/><rect x="48" y="44" width="54" height="22" fill="${A}"/>`],
  ['Goma cojín','La capa que une el casco con la banda nueva. Se cura a 125 °C.',
    `<path d="M24 78h70" stroke="${A}" stroke-width="9"/><circle cx="94" cy="52" r="26" fill="none" stroke="${A}" stroke-width="9"/><circle cx="94" cy="52" r="14" fill="none" stroke="${A}" stroke-width="7"/><circle cx="94" cy="52" r="5" fill="${N}"/>`],
  ['Banda precurada','Banda de rodado ya vulcanizada, con labrado listo para pegar al casco.',
    `<path d="M16 50h118v16H16z" fill="${N}"/><path d="M16 42h118" stroke="${N}" stroke-width="18" stroke-dasharray="16 9.5"/><path d="M16 70h118" stroke="${A}" stroke-width="7"/>`],
  ['Gránulos de caucho','Para canchas sintéticas (0,7 a 3,5 mm) y para la industria del calzado (0,5 a 1,2 mm).',
    `<g fill="${N}"><circle cx="75" cy="28" r="6"/><circle cx="62" cy="42" r="7"/><circle cx="82" cy="44" r="8"/><circle cx="50" cy="58" r="7"/><circle cx="68" cy="59" r="8"/><circle cx="87" cy="62" r="7"/><circle cx="102" cy="58" r="6"/><circle cx="38" cy="75" r="7"/><circle cx="54" cy="76" r="8"/><circle cx="73" cy="77" r="7"/><circle cx="91" cy="78" r="8"/><circle cx="109" cy="76" r="7"/></g><g fill="${A}"><circle cx="96" cy="46" r="4"/><circle cx="60" cy="68" r="4"/></g>`],
  ['Caucho moldeado','Piezas según tu molde o tu muestra, para vehículos e industria.',
    `<path d="M40 30h70v44H40z" fill="${N}"/><ellipse cx="75" cy="74" rx="35" ry="11" fill="${N}"/><ellipse cx="75" cy="30" rx="35" ry="11" fill="${B}"/><ellipse cx="75" cy="30" rx="16" ry="5" fill="${A}"/>`]
].map(([t,d,g])=>`<li><svg viewBox="0 0 150 100" aria-hidden="true">${g}</svg><h3>${t}</h3><p>${d}</p></li>`).join('');

$('posta').innerHTML=[
  ['1950','Manuel Mamani Rocha','Abre los primeros talleres de gomería y con los años compra maquinaria para vulcanizar.'],
  ['1963','Telesforo Chipana','Aprende el oficio de Mamani, cuando en la ciudad ya circulan cada vez más vehículos.'],
  ['1979','Víctor y Hugo Chipana','Junto a su padre compran una planta de recauchutado. Víctor queda al frente del negocio.'],
  ['2010','Premio La Paz Líder','Chasqui gana en la categoría de responsabilidad con el medio ambiente.']
].map(([a,n,d],i)=>`<li style="--n:${i}"><span><svg viewBox="14 8 72 80" aria-hidden="true"><use class="p1" href="#corredor"/><use class="p2" href="#corredor2"/></svg></span><i></i><b>${a}</b><h3>${n}</h3><p>${d}</p></li>`).join('');

$('sedes').innerHTML=NEGOCIO.sucursales.map(([n,d,c,t])=>`<li><h3>${n}</h3><p>${d}</p><a href="tel:+591${c}${t}">(${c}) ${t}</a><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Recauchutadora Chasqui, '+d+', '+n.split(',')[0]+', Bolivia')}" target="_blank" rel="noopener">Ver en el mapa</a></li>`).join('');
if(!NEGOCIO.propuesta) document.querySelectorAll('.prop').forEach(e=>e.remove());

/* ---- Datos de contacto ---- */
const num = NEGOCIO.whatsapp.replace(/\D/g,'');
document.querySelectorAll('[data-d]').forEach(e=>{const v=NEGOCIO[e.dataset.d]; if(v) e.textContent = e.dataset.d==='whatsapp' ? '+'+num : v;});

/* ---- Mensaje de cotización ---- */
const armar=()=>{
  const n=Math.max(1,parseInt($('cant').value,10)||1), med=$('med').value.trim(), est=$('est').value.trim();
  const v=$('veh').value;
  let t=`Hola, quiero cotizar el engomado de ${n} ${n===1?'llanta':'llantas'}.\nVehículo: ${v}`;
  if(med) t+=`\nMedida: ${med}`;
  if(est) t+=`\nEstado: ${est}`;
  $('msj').textContent=t;
  $('wa').href=`https://wa.me/${num}?text=${encodeURIComponent(t)}`;
};
$('f').addEventListener('input',armar);
$('f').addEventListener('submit',e=>e.preventDefault());
$('cop').addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText($('msj').textContent);$('aviso').textContent='Mensaje copiado. Pégalo en WhatsApp.';}
  catch{$('aviso').textContent='No se pudo copiar. Mantén presionado el mensaje para seleccionarlo.';}
});
/* Esconde la marca de agua cuando se ve el pie de página */
const verPie = new IntersectionObserver(([e])=>$('marca-agua').classList.toggle('fuera',e.isIntersecting));
verPie.observe(document.querySelector('footer'));

/* ---- animaciones ---- */
const raiz = document.documentElement;
const quieto = () => raiz.classList.contains('quieto') || matchMedia('(prefers-reduced-motion:reduce)').matches;

// 1. Las que se repiten solo corren mientras se ven (así no gastan batería)
const verLoop = new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('ver',e.isIntersecting)),{rootMargin:'60px'});
[document.querySelector('.hero'),$('proceso')].forEach(e=>verLoop.observe(e));

// 2. Las que pasan una sola vez, al llegar a la sección
const contar = dd => {
  const fin=dd.textContent, n=+fin.replace(/\D/g,''), t0=performance.now();
  const paso=t=>{
    const p=Math.min(1,(t-t0)/1400), v=Math.round(n*(1-(1-p)**3));
    dd.textContent = p<1 ? (fin[0]==='+'?'+':'')+String(v).replace(/\B(?=(\d{3})+$)/g,'.')+(fin.endsWith('%')?'%':'') : fin;
    if(p<1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
};
const unaVez = new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return;
  unaVez.unobserve(e.target);
  const sec=e.target.matches('.posta li') ? e.target : e.target.closest('section');
  sec.classList.remove('espera');
  if(quieto()) return;
  sec.classList.add('visto');
  sec.querySelectorAll('.cif dd').forEach(contar);
}),{threshold:.3});
[document.querySelector('.sirve .g'),document.querySelector('.cif')].forEach(e=>{
  if(!quieto()) e.closest('section').classList.add('espera');
  unaVez.observe(e);
});
// Cada chasqui espera solo a los que tiene a su izquierda (en el celular va uno por fila)
const chasquis=[...$('posta').children];
chasquis.forEach((li,i)=>{
  li.style.setProperty('--n',chasquis.slice(0,i).filter(o=>o.offsetTop===li.offsetTop).length);
  if(!quieto()) li.classList.add('espera');
  unaVez.observe(li);
});

// 3. Llantita de avance: gira lo mismo que camina, como una llanta real
const ruta=$('ruta'), linea=ruta.querySelector('i'), llantita=ruta.querySelector('svg');
let pedido=0;
const rodar=()=>{
  pedido=0;
  const max=raiz.scrollHeight-innerHeight, p=max>0?Math.min(1,Math.max(0,scrollY/max)):0, x=p*(raiz.clientWidth-36);
  linea.style.transform=`scaleX(${(x+18)/raiz.clientWidth})`;
  llantita.style.transform=`translateX(${x}px) rotate(${x/18}rad)`;
};
const pedir=()=>{pedido=pedido||requestAnimationFrame(rodar)};
addEventListener('scroll',pedir,{passive:true}); addEventListener('resize',pedir); rodar();

// 4. Botón del pie para apagarlas
$('pausa').addEventListener('click',()=>{
  const q=raiz.classList.toggle('quieto');
  document.querySelectorAll('.espera').forEach(e=>e.classList.remove('espera'));
  $('pausa').textContent=q?'Activar animaciones':'Pausar animaciones';
});

if(!num) $('aviso').textContent='El número de WhatsApp está por confirmar.';
armar();
}
