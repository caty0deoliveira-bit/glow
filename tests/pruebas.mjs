import {chromium} from 'playwright';
const URL=process.argv[2]||'http://localhost:8765/';
const b=await chromium.launch();
const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2});
const pg=await ctx.newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error'&&!m.text().includes('INTERNET_DISCONNECTED'))errs.push(m.text())});
const eventos=[];
const rutaUso=r=>{try{eventos.push(...r.request().postDataJSON())}catch(e){}r.fulfill({status:201,body:''})};
await ctx.route('**/rest/v1/eventos_uso',rutaUso);
await pg.goto(URL);await pg.waitForFunction(()=>Q.length>0);
const res=await pg.evaluate(()=>{
 const out=[];const ok=(n,c,d='')=>out.push([n,!!c,d]);
 const set=(id,lab)=>{S.a[id]=qq(id).o.indexOf(lab)};const setm=(id,l)=>{S.a[id]=l.map(x=>qq(id).o.indexOf(x))};
 const all=P=>[...P.am,...P.pm];const prods=P=>all(P).flatMap(s=>s.pk);
 const RET=new Set(Object.entries(CAT).flatMap(([k,v])=>prodList(k).filter(p=>p.ret).map(p=>p.b+p.n)));
 // 1 ejemplo
 loadSample();let P=plan();const code=P.A.map(x=>x.L).join('');
 const pm3=P.pm.find(s=>s.id==='pm3');
 ok('1 Ejemplo DSPW + retinoide + noches sin retinoide limpias',code==='DSPW'&&P.pm.some(s=>s.cat==='retinoide')&&P.ret&&pm3&&pm3.pk.length&&pm3.pk.every(p=>!p.ret),code);
 // 2 embarazo
 loadSample();set('fase','Embarazo');P=plan();
 ok('2 Embarazo: sin retinoides, azelaico',!prods(P).some(p=>p.ret)&&!all(P).some(s=>s.cat==='retinoide')&&P.pm.find(s=>s.id==='pm2').cat==='azelaico'&&!P.ret);
 // 3 isotretinoína
 loadSample();setm('trat',['Isotretinoína oral']);P=plan();
 ok('3 Isotretinoína: sin retinoide ni exfoliantes, con alerta',!prods(P).some(p=>p.ret)&&!all(P).some(s=>['retinoide','bha','aha'].includes(s.cat))&&P.al.some(a=>/isotretino/i.test(a.t)));
 // 4 México
 loadSample();set('pais','México');P=plan();const amz=prods(P).filter(p=>p.lk.store!=='YesStyle');
 ok('4 México: amazon.com con -20',amz.length&&amz.every(p=>p.lk.url.includes('amazon.com/')&&p.lk.url.includes('tag=caterinedeoli-20')),amz.length+' enlaces');
 // 5 España
 loadSample();P=plan();const amzE=prods(P).filter(p=>p.lk.store!=='YesStyle');
 ok('5 España: amazon.es con -21',amzE.length&&amzE.every(p=>p.lk.url.includes('amazon.es/')&&p.lk.url.includes('tag=caterinedeoli-21')),amzE.length+' enlaces');
 // 6 marcas excluidas (aunque se añadan al catálogo)
 const bak=JSON.stringify(CAT);Object.keys(CAT).forEach(k=>{CAT[k].unshift(['Freshly Cosmetics','X',1,['lc','fa','co','na'],{es:'B000000000'},0]);CAT[k].unshift(['cocunat','Y',1,['lc','fa','co','na'],{es:'B000000001'},0])});
 let bad=0;for(const pais of ['España','México'])for(const pr of [0,1,2,3]){loadSample();set('pais',pais);S.a.pres=pr;setm('cos',['Natural o clean','Low cost']);bad+=prods(plan()).filter(p=>/freshly|cocunat/i.test(p.b)).length}
 CAT=JSON.parse(bak);ok('6 Nunca Freshly ni Cocunat',bad===0,bad+' encontrados');
 // 7 mínima
 loadSample();S.a.pasos=0;P=plan();
 ok('7 Rutina mínima: sin sérum de mañana, limpieza simple',!P.am.some(s=>s.id==='am2')&&P.pm[0].cat===null);
 // extra: Envío internacional en la tarjeta (México)
 loadSample();set('pais','México');S.plan='esencial';S.tab='rutina';S.screen='app';render(true);
 ok('4b México muestra «Envío internacional»',document.body.innerText.includes('Envío internacional'));
 ok('Sin precios de Amazon en la rutina',!/\d+[,.]\d{2}\s?€|\$\s?\d/.test(document.querySelector('#app').innerText));
 return out});
let fail=0;for(const [n,o,d] of res){console.log((o?'PASA ':'FALLA')+'  '+n+(d?'  ('+d+')':''));if(!o)fail++}

// ---------- Hombre o mujer ----------
const res6=await pg.evaluate(()=>{
 const out=[];const idx=id=>Q.findIndex(q=>q.id===id);const lab=(id,l)=>qq(id).o.indexOf(l);
 out.push(['Primera pregunta: mujer u hombre',Q[0].id==='sexo'&&Q[0].o.join()==='Mujer,Hombre,Prefiero no decirlo']);
 S=fresh();S.screen='quiz';S.a.sexo=lab('sexo','Hombre');S.qi=idx('pais');S.a.pais=0;ACT.next();
 out.push(['Hombre: salta la etapa hormonal',Q[S.qi].id==='foto']);
 ACT.back();out.push(['Hombre: «Atrás» vuelve sin pasar por la etapa hormonal',Q[S.qi].id==='pais']);
 S.qi=idx('med');render(true);const t=document.querySelector('#app').innerText;
 out.push(['Hombre: sin terapia hormonal ni anticonceptivos',!t.includes('Terapia hormonal')&&!t.includes('Anticonceptivos')&&t.includes('sensibilidad al sol')]);
 S=fresh();S.screen='quiz';S.a.sexo=lab('sexo','Mujer');S.qi=idx('pais');S.a.pais=0;ACT.next();
 out.push(['Mujer: sí pregunta la etapa hormonal',Q[S.qi].id==='fase']);
 S.qi=idx('med');render(true);out.push(['Mujer: ve todas las opciones de medicamentos',document.querySelector('#app').innerText.includes('Anticonceptivos')]);
 S=fresh();S.screen='quiz';S.a.sexo=lab('sexo','Prefiero no decirlo');S.qi=idx('pais');S.a.pais=0;ACT.next();
 out.push(['Prefiero no decirlo: puede indicar su etapa',Q[S.qi].id==='fase']);
 loadSample();S.a.fase=lab('fase','Embarazo');S.a.med=[lab('med','Anticonceptivos hormonales')];S.qi=0;S.screen='quiz';qBloqueo=0;ACT.pick(lab('sexo','Hombre'));
 out.push(['Cambiar a hombre borra respuestas que no aplican',S.a.fase==null&&!(S.a.med||[]).includes(lab('med','Anticonceptivos hormonales'))]);
 loadSample();S.a.sexo=lab('sexo','Hombre');S.a.fase=lab('fase','Embarazo');const P=plan();
 out.push(['Motor: para un hombre no cuenta la etapa hormonal',P.pm.some(x=>x.cat==='retinoide')&&!P.ret===false]);
 loadSample();out.push(['Ejemplo: sigue siendo la mujer de 47 años',one('sexo')==='Mujer'&&one('fase')==='Perimenopausia']);
 out.push(['Textos neutros: «¿Cuántos pasos quieres hacer cada día?»',qq('pasos').t==='¿Cuántos pasos quieres hacer cada día?']);
 S=fresh();render();return out});
for(const [n,o] of res6){console.log((o?'PASA ':'FALLA')+'  '+n);if(!o)fail++}

// ---------- Hombres: afeitado y glicólico ----------
const res7=await pg.evaluate(()=>{
 const out=[];const idx=id=>Q.findIndex(q=>q.id===id);const lab=(id,l)=>qq(id).o.indexOf(l);
 const prev=idx('afeitado')-1;
 S=fresh();S.screen='quiz';S.a.sexo=lab('sexo','Hombre');S.qi=prev;ACT.next();
 out.push(['Hombre: pregunta cómo se afeita',Q[S.qi].id==='afeitado']);
 S.a.afeitado=lab('afeitado','A diario con cuchilla');ACT.next();out.push(['Hombre que se afeita: pregunta qué le pasa después',Q[S.qi].id==='trasafeitado']);
 S.qi=prev;S.a.afeitado=lab('afeitado','No me afeito');S.qi=idx('afeitado');ACT.next();out.push(['Hombre que no se afeita: no pregunta por el afeitado',Q[S.qi].id==='prod']);
 S=fresh();S.screen='quiz';S.a.sexo=lab('sexo','Mujer');S.qi=prev;ACT.next();out.push(['Mujer: no ve las preguntas de afeitado',Q[S.qi].id==='prod']);
 S=fresh();S.screen='quiz';S.qi=prev;ACT.next();out.push(['Sin responder sexo: no ve las preguntas de afeitado',Q[S.qi].id==='prod']);
 const hombre=(tras,extra)=>{loadSample();S.a.sexo=lab('sexo','Hombre');S.a.afeitado=lab('afeitado','A diario con cuchilla');S.a.trasafeitado=tras.map(t=>lab('trasafeitado',t));if(extra)extra();return plan()};
 let P=hombre(['Ardor o rojez']);const b=P.am.find(x=>x.id==='am1b');
 out.push(['Ardor: paso «Después del afeitado» con sérum de barrera',!!b&&b.cat==='barrera'&&b.pk.length>0]);
 out.push(['Se afeita: consejo de afeitado en la limpieza',P.am[0].t.includes('a favor del pelo')&&P.am[0].ev==='34254359']);
 P=hombre(['Granitos o pelos enquistados']);const g=P.pm.find(x=>x.id==='pm3b');
 out.push(['Pelos enquistados: exfoliante glicólico con productos',!!g&&g.cat==='glicolico'&&g.pk.length===2&&g.ev==='8261811']);
 out.push(['Con retinoide: el glicólico va en otra noche',P.pm.some(x=>x.cat==='retinoide')&&g.t.includes('Nunca la misma noche')]);
 out.push(['Pelos enquistados: alerta de dermatólogo y láser',P.al.some(a=>a.t.includes('depilación láser'))]);
 P=hombre(['Granitos o pelos enquistados'],()=>{S.a.extra=[lab('extra','Sin perfume')]});
 out.push(['Glicólico: Pixi ya no está y The Ordinary va con enlace directo de Amazon',!prodList('glicolico').some(p=>/Pixi/.test(p.b))&&P.pm.find(x=>x.id==='pm3b').pk.every(p=>p.lk.direct)]);
 P=hombre(['Granitos o pelos enquistados'],()=>{S.a.trat=[lab('trat','Isotretinoína oral')]});
 out.push(['Isotretinoína: sin glicólico y aviso',!P.pm.some(x=>x.cat==='glicolico')&&P.al.some(a=>a.t.includes('isotretinoína'))]);
 P=hombre([]);out.push(['Hombre de 47: alerta de revisión de lunares',P.al.some(a=>a.t.includes('melanoma'))]);
 loadSample();P=plan();out.push(['Mujer de 47: sin alerta de melanoma para hombres ni pasos de afeitado',!P.al.some(a=>a.t.includes('melanoma'))&&!P.am.some(x=>x.id==='am1b')&&!P.pm.some(x=>x.id==='pm3b')]);
 loadSample();S.a.afeitado=lab('afeitado','A diario con cuchilla');S.a.trasafeitado=[lab('trasafeitado','Granitos o pelos enquistados')];P=plan();
 out.push(['Respuestas de afeitado sin ser hombre: no cambian la rutina',!P.pm.some(x=>x.id==='pm3b')]);
 S=fresh();render();return out});
for(const [n,o] of res7){console.log((o?'PASA ':'FALLA')+'  '+n);if(!o)fail++}

// ---------- Catálogo ampliado (27/11/2026) ----------
const res8=await pg.evaluate(()=>{
 const out=[];const lab=(id,l)=>qq(id).o.indexOf(l);
 const todos=Object.keys(CAT).flatMap(c=>prodList(c));
 out.push(['Catálogo: ningún producto de marcas excluidas',!Object.values(CAT).flat().some(([b])=>/freshly|cocunat/i.test(b))]);
 out.push(['Catálogo: todos los enlaces llevan el código de afiliada',['es','us'].every(m=>todos.every(p=>{const l=link(p,m).url;return l.includes('rco=CATYSKIN1')||l.includes('tag=caterinedeoli-2')}))]);
 const n=c=>prodList(c).length;
 out.push(['Más limpiadores (gel, suave y primera limpieza)',n('limpGel')>=3&&n('limpCrema')>=3&&n('balsamo')>=4]);
 out.push(['Barrera: The Ordinary y Elizabeth Arden Ceramide',prodList('barrera').some(p=>/Soothing & Barrier/.test(p.n))&&prodList('barrera').some(p=>p.b==='Elizabeth Arden')]);
 out.push(['Hidratante rica: Aestura 365 y dos más con ceramidas',prodList('hidraRica').some(p=>/Atobarrier 365/.test(p.n))&&n('hidraRica')>=5]);
 out.push(['Protectores: al menos 5 sin color y 3 con color',n('spf')>=5&&n('spfColor')>=3]);
 out.push(['Azelaico: hay opciones coreanas',prodList('azelaico').filter(p=>p.c.includes('co')).length>=2]);
 out.push(['Despigmentante: hay ácido tranexámico',prodList('despig').filter(p=>/tranex/i.test(p.n)).length>=3]);
 const contorno=(estados,extra)=>{loadSample();S.a.pasos=2;S.a.estado=estados.map(e=>lab('estado',e));S.a.meta=[];if(extra)extra();return plan().pm.find(x=>x.id==='pm4')};
 let c=contorno(['Ojeras o bolsas']);
 out.push(['Contorno por ojeras/bolsas: la primera opción es para ojeras o bolsas',!!c&&c.pk.length===2&&c.pk[0].pq.some(x=>x==='ojeras'||x==='bolsas')]);
 c=contorno(['Ojeras o bolsas','Líneas finas'],()=>{S.a.pres=3});
 out.push(['Contorno con líneas finas: incluye uno para líneas',!!c&&c.pk.some(p=>p.pq.includes('lineas'))]);
 c=contorno(['Ojeras o bolsas','Líneas finas'],()=>{S.a.fase=lab('fase','Embarazo')});
 out.push(['Contorno en embarazo: nunca el de retinal',!!c&&c.pk.length>0&&!c.pk.some(p=>p.ret)]);
 loadSample();S.a.fase=lab('fase','Lactancia');const P=plan();
 out.push(['Lactancia: ningún producto con retinoide en toda la rutina',[...P.am,...P.pm].every(s=>s.pk.every(p=>!p.ret))]);
 {loadSample();const lab=(id,l)=>qq(id).o.indexOf(l);S.a.cos=[lab('cos','Coreana'),lab('cos','Alta gama')];S.a.pres=3;const P=plan();
  const pk=[...P.am,...P.pm].flatMap(x=>x.pk);
  out.push(['Coreana + alta gama: nunca CeraVe ni productos fuera de esas preferencias',pk.length>0&&!pk.some(p=>p.b==='CeraVe')&&[...P.am,...P.pm].filter(x=>x.cat==='hidraRica'||x.cat==='hidraLigera').every(x=>x.pk.every(p=>p.c.includes('co')||p.c.includes('ag')))]);
  S.a.cos=[lab('cos','Coreana')];S.a.pres=0;const P2=plan();
  out.push(['Solo coreana y presupuesto bajo: hidratantes coreanas económicas',[...P2.am,...P2.pm].filter(x=>/hidra/.test(x.cat)).every(x=>x.pk.length&&x.pk.every(p=>p.c.includes('co')&&p.t<=1))]);
  out.push(['Hidratantes: más opciones coreanas y de alta gama',prodList('hidraRica').filter(p=>p.c.includes('co')).length>=6&&prodList('hidraRica').some(p=>p.b==='Clinique')&&prodList('hidraRica').some(p=>p.b==='Elizabeth Arden')&&prodList('hidraLigera').some(p=>/Purito/.test(p.b))]);
  out.push(['Protector de Meisani con ectoína en el catálogo',prodList('spf').some(p=>p.b==='Meisani')]);
  out.push(['Tarrito azul: Pyunkang Yul Nutrition Cream en hidratantes',prodList('hidraRica').some(p=>p.b==='Pyunkang Yul')&&!prodList('hidraRica').some(p=>p.b==='belif')]);
  out.push(['Aceite de Erborian en el catálogo',prodList('aceite').some(p=>p.b==='Erborian')]);
  out.push(['Perricone MD y Medik8 en alta gama',['hidraRica','retinoide','contorno'].every(k=>prodList(k).some(p=>p.b==='Perricone MD'))&&['retinoide','spf','contorno'].every(k=>prodList(k).some(p=>p.b==='Medik8'))]);
  out.push(['Retinoides nuevos marcados como retinoide',[...prodList('retinoide'),...prodList('contorno')].filter(p=>/Retinal|Retinol/.test(p.n)).every(p=>p.ret)]);}
 {loadSample();S.a.pasos=2;S.a.estado=[qq('estado').o.indexOf('Ojeras o bolsas')];const P=plan();const ids=P.pm.map(x=>x.id);
  out.push(['Contorno de ojos antes de los sérums de noche',ids.indexOf('pm4')>=0&&ids.indexOf('pm4')<ids.indexOf('pm2')]);
  out.push(['Piel madura con rutina completa: aceite sellante como último paso',ids[ids.length-1]==='pm6'&&P.pm.find(x=>x.id==='pm6').pk.length>0&&P.pm.find(x=>x.id==='pm6').ev==='38312314']);
  S.a.pasos=1;out.push(['Sin rutina completa no hay aceite sellante',!plan().pm.some(x=>x.id==='pm6')]);
  S.a.pasos=2;S.a.edad=28;S.a.fase=qq('fase').o.indexOf('Ciclos regulares');out.push(['Piel joven: sin aceite sellante',!plan().pm.some(x=>x.id==='pm6')]);}
 {const n0=Date.now;Date.now=()=>Date.parse('2026-12-12T22:00:00Z');const antes=plansHtml().includes('GLOW20');Date.now=()=>Date.parse('2026-12-12T23:00:01Z');const despues=plansHtml().includes('GLOW20');Date.now=n0;out.push(['GLOW20: el aviso aparece hasta el 12/12 a las 23:59 y luego desaparece',antes&&!despues])}
 S=fresh();render();return out});
for(const [n,o] of res8){console.log((o?'PASA ':'FALLA')+'  '+n);if(!o)fail++}

// ---------- Fase 2: pagos y bloqueo ----------
const UID='11111111-2222-4333-8444-555555555555';
let filas=[];let pagoURL=null;
await pg.route('**/auth/v1/signup',r=>r.fulfill({json:{access_token:'tok',refresh_token:'ref',expires_in:3600,user:{id:UID}}}));
await pg.route('**/rest/v1/suscripciones**',r=>r.fulfill({json:filas}));
await pg.route('https://buy.stripe.com/**',r=>{pagoURL=r.request().url();r.fulfill({body:'stripe',contentType:'text/html'})});
await pg.evaluate(()=>{localStorage.clear()});await pg.reload();await pg.waitForFunction(()=>Q.length>0);
const r2=await pg.evaluate(()=>{loadSample();S.sample=false;S.tab='rutina';save();render(true);const app=document.querySelector('#app'),t=app.innerText,P=plan();return{lock:t.includes('Elige un plan'),pasos:app.querySelectorAll('.steps > li').length,primero:(app.querySelector('.steps .st')||{}).textContent,prods:app.querySelectorAll('.steps .prods').length,afiliada:t.includes('Afiliada de Amazon'),testi:t.includes('Lo que dicen las primeras testers')&&t.includes('Lo recomiendo ampliamente'),noche:t.includes(P.pm[P.pm.length-1].p)&&P.pm[P.pm.length-1].p!==P.am[0].p}});
const rEj=await pg.evaluate(()=>{loadSample();S.screen='app';S.tab='rutina';save();render(true);const app=document.querySelector('#app');return{pasos:app.querySelectorAll('.steps > li').length,prods:app.querySelectorAll('.prods').length,cta:!!app.querySelector('.lockhero [data-act="start"]')}});
const res2=[['Ejemplo sin pagar: no enseña ningún paso ni producto y lleva a hacer el test',rEj.pasos===0&&rEj.prods===0&&rEj.cta],['Sin pagar: solo el paso de limpieza se ve gratis, con sus productos; el resto bloqueado',r2.lock&&r2.pasos===1&&r2.primero==='Limpieza suave'&&r2.prods===1&&!r2.noche],['Sin pagar: aviso de afiliada y opiniones de testers visibles',r2.afiliada&&r2.testi]];
await pg.click('[data-act="buy"][data-arg="esencial"]');await pg.waitForTimeout(1500);
res2.push(['Pagar abre Stripe con el id de la usuaria',!!pagoURL&&pagoURL.startsWith('https://buy.stripe.com/5kQaEY2Iu0OgcMf4oF53O03?client_reference_id='+UID)]);
res2.push(['GLOW20: el pago lleva el código solo mientras dura la promoción',pagoURL.includes('prefilled_promo_code=GLOW20')===(Date.now()<=Date.parse('2026-12-12T23:59:59+01:00'))]);
{await pg.goto(URL);await pg.waitForFunction(()=>Q.length>0);await pg.evaluate(()=>{loadSample();S.tab='rutina';save();render(true)});
 const r=await pg.evaluate(()=>{S.periodo=6;save();plansSheet();const t=document.querySelector('#sheet').innerText;closeSheet();S.periodo=1;save();return t});
 res2.push(['GLOW20: la pantalla de planes explica cómo añadir el código a mano si no aparece',(Date.now()>Date.parse('2026-12-12T23:59:59+01:00'))||(r.includes('Añadir código')&&r.includes('escribe GLOW20'))]);
 res2.push(['Packs: el selector muestra 45 € cada 6 meses y 67,50 € en Glow con Caty',r.includes('45 €')&&r.includes('67,50 €')&&r.includes('cada 6 meses')&&(r.includes('ahorras 15 €')||(r.includes('36 €')&&r.includes('54 €')))]);
 res2.push(['Prueba gratis de Glow con Caty: apagada no se ve; encendida en mensual y packs, nunca en Esencial ni con GLOW20',await pg.evaluate(()=>{const n0=Date.now,d0=PRUEBA_CATY.desde;let ok=true;
  Date.now=()=>Date.parse('2026-12-14T10:00:00Z');PRUEBA_CATY.desde=null;S.periodo=1;ok=ok&&!plansHtml().includes('días gratis');
  PRUEBA_CATY.desde=Date.parse('2026-12-14T00:00:00+01:00');const h=plansHtml();ok=ok&&h.includes('Probar 3 días gratis')&&h.includes('no se cobra nada hasta el día 4')&&h.includes('Elegir Glow Esencial');
  S.periodo=6;const h6=plansHtml();ok=ok&&h6.includes('Probar 3 días gratis')&&h6.includes('67,50 € cada 6 meses')&&(h6.match(/días gratis/g)||[]).length===1;S.periodo=1;
  Date.now=()=>Date.parse('2026-12-12T20:00:00Z');ok=ok&&!plansHtml().includes('días gratis');
  Date.now=n0;PRUEBA_CATY.desde=d0;return ok})]);
 res2.push(['Precio: sin promoción, sin tachado y con el ahorro del pack',await pg.evaluate(()=>{S.periodo=6;const n0=Date.now;Date.now=()=>Date.parse('2026-12-13T12:00:00Z');const h=plansHtml();Date.now=n0;S.periodo=1;return !h.includes('<s>')&&h.includes('ahorras 15 €')&&!/Elegir Glow Esencial por/.test(h)})]);
 res2.push(['Precio: con GLOW20, el completo tachado, el descuento y el precio en el botón',await pg.evaluate(()=>{S.periodo=6;const n0=Date.now;Date.now=()=>Date.parse('2026-12-12T20:00:00Z');const h=plansHtml();Date.now=n0;S.periodo=1;return h.includes('<s>45 €</s>')&&h.includes('<b>36 €</b>')&&h.includes('Elegir Glow con Caty por 54 €')&&h.includes('Cancelas cuando quieras')})]);
 const links=await pg.evaluate(()=>[PAY.esencial[3],PAY.esencial[6],PAY.caty[3],PAY.caty[6]]);
 res2.push(['Packs: cuatro enlaces de pago de Stripe distintos',links.every(l=>/^https:\/\/buy\.stripe\.com\/\w+$/.test(l))&&new Set(links).size===4]);
 pagoURL=null;await pg.evaluate(()=>{S.periodo=6;save();render(true)});await pg.click('[data-act="buy"][data-arg="caty"]');await pg.waitForTimeout(1500);
 res2.push(['Packs: Glow con Caty 6 meses abre su enlace con el id y GLOW20',!!pagoURL&&pagoURL.startsWith(links[3]+'?client_reference_id='+UID)&&pagoURL.includes('prefilled_promo_code=GLOW20')===(Date.now()<=Date.parse('2026-12-12T23:59:59+01:00'))]);
 await pg.goto(URL);await pg.waitForFunction(()=>Q.length>0);await pg.evaluate(()=>{S.periodo=1;save()});}
// Mejoras del 15/12: ejemplo, final del test y «¿Qué te frenó?»
filas=[];await pg.evaluate(()=>{closeSheet();S.pagoPend=1;save()});await pg.goto(URL);await pg.waitForFunction(()=>Q.length>0&&!document.querySelector('#sheet').hidden,null,{timeout:8000}).catch(()=>{});
res2.push(['Vuelve sin pagar: pregunta qué la frenó, una sola vez',await pg.evaluate(()=>{const v=document.querySelector('#sheet').innerText.includes('¿Qué te frenó?');const n=S.pagoPend;ACT.freno('precio');const g=!colaEv.length||colaEv.some(e=>e.evento==='freno'&&e.dato==='precio');preguntaFreno();return v&&!n&&g&&document.querySelector('#sheet').hidden})]);
res2.push(['Con plan activo no se pregunta qué la frenó',await pg.evaluate(()=>{const p=S.plan;S.plan='caty';S.pagoPend=1;preguntaFreno();const ok=document.querySelector('#sheet').hidden&&!S.pagoPend;S.plan=p;save();return ok})]);
res2.push(['Ejemplo: botón «Haz el tuyo gratis» en todas las pestañas, y nunca con datos propios',await pg.evaluate(()=>{loadSample();S.screen='app';const ve=()=>!!document.querySelector('#tabs .cta-ej [data-act="start"]');const t=['piel','sim','rutina','msgs','aj'].every(x=>{S.tab=x;render();return ve()});S.sample=false;render();const r=t&&!ve();S.sample=true;return r})]);
res2.push(['Final del test: aviso de que falta poco y fotos opcionales',await pg.evaluate(()=>{loadSample();S.sample=false;S.ph={};S.screen='quiz';S.qi=Q.findIndex(q=>q.id==='pres');render();const a=document.querySelector('#app').innerText.includes('Ya casi está');S.qi=Q.findIndex(q=>q.id==='fotos');render();const b=document.querySelector('#next').innerText==='Ver mi resultado ahora, fotos después'&&!document.querySelector('#next').disabled;S.qi=0;render();return a&&b&&!document.querySelector('.casi')})]);
res2.push(['El contador registra la sección también cuando avanza sola',await pg.evaluate(()=>{colaEv=[];S.qi=Q.findIndex(q=>q.id==='foto');irA(Q.findIndex(q=>q.id==='a1'));return colaEv.some(e=>e.evento==='seccion'&&e.dato==='2')})]);
filas=[{plan:'esencial',estado:'active'}];
await pg.goto(URL+'?pago=esencial');await pg.waitForFunction(()=>Q.length>0);
const vuelto=await pg.waitForFunction(()=>S.plan==='esencial',null,{timeout:8000}).then(()=>true).catch(()=>false);
res2.push(['Al volver del pago se activa Glow Esencial',vuelto&&!(await pg.evaluate(()=>location.search))]);
res2.push(['Con plan: la rutina muestra productos',await pg.evaluate(()=>{S.tab='rutina';render(true);return document.querySelector('#app').innerText.includes('Comprar')})]);
filas=[{plan:'esencial',estado:'canceled'},{plan:'caty',estado:'active'}];
res2.push(['Gana el plan activo más alto',await pg.evaluate(async()=>{await syncPlan();return S.plan==='caty'})]);
res2.push(['Borrar todo mantiene el plan',await pg.evaluate(()=>{ACT.resetyes();return S.plan==='caty'&&!!JSON.parse(localStorage.getItem('glow.cuenta')).uid})]);
filas=[{plan:'caty',estado:'canceled'}];
res2.push(['Cancelada: vuelve a gratis',await pg.evaluate(async()=>{await syncPlan();return S.plan==='free'})]);
for(const [n,o] of res2){console.log((o?'PASA ':'FALLA')+'  '+n);if(!o)fail++}
await pg.unrouteAll({behavior:'ignoreErrors'});

// ---------- Invitaciones y opiniones ----------
const venceF=new Date(Date.now()+7*864e5).toISOString();let opinion=null;
await pg.route('**/rest/v1/rpc/canjear_invitacion',r=>r.fulfill({json:venceF}));
await pg.route('**/rest/v1/opiniones',r=>{opinion=r.request().postDataJSON();r.fulfill({status:201,body:''})});
await pg.route('**/auth/v1/signup',r=>r.fulfill({json:{access_token:'tok',refresh_token:'ref',expires_in:3600,user:{id:UID}}}));
await pg.route('**/rest/v1/suscripciones**',r=>r.fulfill({json:filas}));
await pg.evaluate(()=>localStorage.clear());
filas=[{plan:'esencial',estado:'active',vence:venceF}];
await pg.goto(URL+'?invitacion=AMIGAS-TEST');await pg.waitForFunction(()=>Q.length>0);
const inv=await pg.waitForFunction(()=>S.inv&&S.plan==='esencial'&&!!S.vence,null,{timeout:8000}).then(()=>true).catch(()=>false);
const res3=[['Invitación: activa Glow Esencial con fecha de fin',inv]];
res3.push(['Invitación: rutina desbloqueada',await pg.evaluate(()=>{const k={inv:S.inv,v:S.vence,p:S.plan};loadSample();Object.assign(S,{inv:k.inv,vence:k.v,plan:k.p,screen:'app',tab:'rutina'});render(true);return document.querySelector('#app').innerText.includes('Comprar')})]);
res3.push(['Mi piel muestra la tarjeta de opinión',await pg.evaluate(()=>{S.tab='piel';render(true);return document.querySelector('#app').innerText.includes('Dar mi opinión')})]);
await pg.click('[data-act="opinion"]');await pg.click('[data-act="rate"][data-arg="general:5"]');await pg.click('[data-act="rate"][data-arg="asistente:4"]');
await pg.fill('#opTxt','Me encantó el cuestionario');await pg.click('[data-act="sendop"]');await pg.waitForTimeout(800);
res3.push(['Opinión enviada con puntuaciones y texto',!!opinion&&opinion.general===5&&opinion.asistente===4&&opinion.texto==='Me encantó el cuestionario']);
res3.push(['Opinión: lleva el perfil básico (sexo, edad, país, tipo de piel)',!!opinion?.perfil&&opinion.perfil.sexo==='Mujer'&&opinion.perfil.edad==='45-54'&&/^[DO][RS][NP][TW]$/.test(opinion.perfil.piel||'')&&!!opinion.perfil.pais]);
res3.push(['Opinión: el perfil nunca incluye etapa hormonal ni salud',!/Perimenopausia|Menopausia|Rosácea|Isotretino|fase|medic/i.test(JSON.stringify(opinion?.perfil||{}))]);
opinion=null;await pg.click('[data-act="opinion"]');await pg.click('[data-act="rate"][data-arg="general:4"]');await pg.uncheck('#opPerfil');await pg.click('[data-act="sendop"]');await pg.waitForTimeout(800);
res3.push(['Opinión: si desmarca el perfil, no se envía',!!opinion&&opinion.general===4&&opinion.perfil===null]);
res3.push(['Amiga en prueba: sin botones de pago en ninguna pestaña',await pg.evaluate(()=>{for(const t of ['piel','sim','rutina','msgs','aj']){S.tab=t;S.seg='caty';render(true);if(document.querySelector('[data-act="buy"],[data-act="plans"],[data-act="portal"]'))return false}return true})]);
res3.push(['Invitación caducada: vuelve a bloquear',await pg.evaluate(()=>{S.vence=new Date(Date.now()-1000).toISOString();return !paid()})]);
for(const [n,o] of res3){console.log((o?'PASA ':'FALLA')+'  '+n);if(!o)fail++}
await pg.unrouteAll({behavior:'ignoreErrors'});

// ---------- Fase 3: chat, perfil compartido y contador ----------
await ctx.route('**/rest/v1/eventos_uso',rutaUso);
let perfilEnviado=null,mensajeEnviado=null,msgs=[];
await pg.route('**/auth/v1/signup',r=>r.fulfill({json:{access_token:'tok',refresh_token:'ref',expires_in:3600,user:{id:UID}}}));
await pg.route('**/rest/v1/suscripciones**',r=>r.fulfill({json:[{plan:'caty',estado:'active',vence:null}]}));
await pg.route('**/rest/v1/perfiles**',r=>{perfilEnviado=r.request().postDataJSON();r.fulfill({status:201,body:''})});
await pg.route('**/rest/v1/rpc/enviar_mensaje',r=>{mensajeEnviado=r.request().postDataJSON();msgs.push({id:1,de:'usuaria',texto:mensajeEnviado.p_texto,creado:new Date().toISOString(),leido:false});r.fulfill({json:1})});
await pg.route('**/rest/v1/rpc/marcar_leidos',r=>r.fulfill({json:null}));
await pg.route('**/rest/v1/mensajes**',r=>r.fulfill({json:msgs}));
await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.waitForFunction(()=>Q.length>0);
await pg.evaluate(()=>{loadSample();S.plan='caty';S.tab='msgs';S.seg='caty';save();render(true)});
const res4=[['Chat: primero pide permiso para compartir el perfil',await pg.evaluate(()=>!!document.querySelector('[data-act="perfilsi"]')&&!document.querySelector('#chatbox'))]];
await pg.fill('#alias','Ana');await pg.click('[data-act="perfilsi"]');await pg.waitForTimeout(800);
res4.push(['Perfil compartido con consentimiento (tipo Baumann, alias y rutina)',!!perfilEnviado&&perfilEnviado.alias==='Ana'&&perfilEnviado.resumen?.tipo_baumann==='DSPW'&&perfilEnviado.resumen?.rutina?.manana?.length>0]);
await pg.fill('#chatbox','Hola Caty, ¿puedo usar el retinol con la vitamina C?');await pg.click('[data-act="send"]');await pg.waitForTimeout(1200);
res4.push(['Chat: el mensaje llega al servidor',mensajeEnviado?.p_texto==='Hola Caty, ¿puedo usar el retinol con la vitamina C?']);
res4.push(['Chat: aparece en la conversación y cuenta 1 de 10',await pg.evaluate(()=>document.querySelector('.thread').innerText.includes('retinol')&&document.body.innerText.includes('Te quedan 9 de 10'))]);
msgs.push({id:2,de:'caty',texto:'¡Hola! Mejor en momentos distintos del día.',creado:new Date().toISOString(),leido:false});
res4.push(['Chat: carga la respuesta de Caty',await pg.evaluate(async()=>{await cargarChat();render(true);return document.querySelector('.thread').innerText.includes('momentos distintos')})]);
res4.push(['Plan Esencial: el chat sigue bloqueado',await pg.evaluate(()=>{S.plan='esencial';S.inv=false;S.vence=null;render(true);return !document.querySelector('#chatbox')&&!!document.querySelector('[data-act="buy"][data-arg="caty"]')})]);
// contador: recorrido básico y comprobación de privacidad
await pg.evaluate(()=>{S.plan='esencial';save();ACT.tab('rutina');ACT.tab('piel');botStart();ACT.bot('no');ACT.bot('precio');});
await pg.evaluate(()=>{const a=document.createElement('div');S.tab='rutina';render(true)});
await pg.evaluate(()=>{const a=document.querySelector('a.buy[data-ev]');a.removeAttribute('href');a.click()});
await pg.evaluate(()=>enviaUso());await pg.waitForTimeout(800);
const nombresEv=new Set(eventos.map(e=>e.evento));
res4.push(['Contador: registra rutina, asistente y clic en «Comprar»',['rutina_vista','asistente_resp','comprar','pestana'].every(e=>nombresEv.has(e))]);
const texto=JSON.stringify(eventos.map(e=>[e.evento,e.dato]));
res4.push(['Contador: solo campos permitidos',eventos.every(e=>Object.keys(e).sort().join()==='dato,disp,evento,plan,prueba,version')]);
res4.push(['Contador: sin respuestas ni datos de salud',!/Perimenopausia|Manchas|Rojeces|DSPW|Ana|retinol|47/.test(texto)]);
res4.push(['Contador: «Comprar» guarda paso, tienda y opción',eventos.some(e=>e.evento==='comprar'&&/^am1:(Amazon España|YesStyle):1$/.test(e.dato))]);
for(const [n,o] of res4){console.log((o?'PASA ':'FALLA')+'  '+n);if(!o)fail++}
await pg.unrouteAll({behavior:'ignoreErrors'});

// ---------- Contactos con consentimiento, borrado y páginas legales ----------
let ctGuardado=null;const ctPasos=[];let borradoServidor=false,ctBaja=false;
await pg.route('**/auth/v1/signup',r=>r.fulfill({json:{access_token:'tok',refresh_token:'ref',expires_in:3600,user:{id:UID}}}));
await pg.route('**/rest/v1/suscripciones**',r=>r.fulfill({json:[]}));
await pg.route('**/rest/v1/rpc/guardar_contacto',r=>{ctGuardado=r.request().postDataJSON();r.fulfill({json:null})});
await pg.route('**/rest/v1/rpc/contacto_paso',r=>{ctPasos.push(r.request().postDataJSON().p_paso);r.fulfill({json:null})});
await pg.route('**/rest/v1/rpc/borrar_contacto',r=>{ctBaja=true;r.fulfill({json:null})});
await pg.route('**/rest/v1/rpc/borrar_mis_datos',r=>{borradoServidor=true;r.fulfill({json:null})});
await pg.evaluate(()=>{localStorage.clear();C=null;loadSample();S.sample=false;S.plan='free';S.inv=null;S.vence=null;S.pasoMax=null;S.contacto=null;S.screen='app';S.tab='piel';save();render(true)});
const res9=[['Email: la tarjeta aparece en «Tu piel»',await pg.evaluate(()=>!!document.getElementById('ctEmail'))]];
await pg.fill('#ctEmail','ana@');await pg.click('[data-act="contacto"]');await pg.waitForTimeout(200);
res9.push(['Email: no se guarda un email inválido',!ctGuardado]);
await pg.fill('#ctEmail','Ana@Ejemplo.com');await pg.fill('#ctNombre','Ana');await pg.click('[data-act="contacto"]');await pg.waitForTimeout(200);
res9.push(['Email: sin marcar la casilla no se guarda',!ctGuardado]);
await pg.check('#ctOk');await pg.click('[data-act="contacto"]');await pg.waitForFunction(()=>!!S.contacto,null,{timeout:5000}).catch(()=>{});
res9.push(['Email: con consentimiento se guarda email, nombre y el texto aceptado',ctGuardado?.p_email==='Ana@Ejemplo.com'&&ctGuardado?.p_nombre==='Ana'&&/Acepto que Caty/.test(ctGuardado?.p_texto||'')]);
res9.push(['Email: después muestra «Dejar de recibir emails»',await pg.evaluate(()=>!!document.querySelector('[data-act="contactobaja"]'))]);
await pg.evaluate(()=>{track('planes');track('cuestionario_fin')});await pg.waitForTimeout(400);
res9.push(['Email: registra hasta dónde llegó, sin retroceder',ctPasos.join()==='planes']);
res9.push(['Email: nunca envía respuestas ni datos de piel',!/DSPW|Perimenopausia|Manchas|47/.test(JSON.stringify(ctGuardado)+ctPasos.join())]);
await pg.click('[data-act="contactobaja"]');await pg.waitForTimeout(400);
res9.push(['Email: darse de baja lo borra del servidor',ctBaja&&await pg.evaluate(()=>!S.contacto)]);
await pg.evaluate(()=>{ACT.resetyes()});await pg.waitForTimeout(400);
res9.push(['«Borrar todos mis datos» también borra en el servidor',borradoServidor]);
res9.push(['Ejemplo: no pide el email',await pg.evaluate(()=>{loadSample();S.screen='app';S.tab='piel';render(true);return !document.getElementById('ctEmail')})]);
res9.push(['Legal: enlaces en portada y en planes',await pg.evaluate(()=>{S=fresh();render(true);const a=document.body.innerHTML.includes('legal.html#privacidad');const b=plansHtml().includes('legal.html#condiciones');return a&&b})]);
res9.push(['Cuestionario de hombres: sin plazo, productos concretos ni preferencias; el de mujeres igual',await pg.evaluate(()=>{const ids=['plazo','prodtxt','cos','extra'];const lab=l=>qq('sexo').o.indexOf(l);
 const vis=sx=>{S=fresh();S.a.sexo=lab(sx);return Q.filter(q=>visible(q)).map(q=>q.id)};
 const h=vis('Hombre'),m=vis('Mujer');S=fresh();render(true);return ids.every(i=>!h.includes(i))&&ids.every(i=>m.includes(i))&&h.includes('vida')&&h.includes('afeitado')&&m.length===29&&h.length===25})]);
res9.push(['Cuestionario: un doble toque no salta la pregunta siguiente',await pg.evaluate(async()=>{S=fresh();S.screen='quiz';S.a.sexo=0;S.qi=Q.findIndex(q=>q.id==='a1');render(true);qBloqueo=0;ACT.pick(0);await new Promise(r=>setTimeout(r,320));const en=Q[S.qi].id;ACT.pick(0);await new Promise(r=>setTimeout(r,320));return en==='a2'&&Q[S.qi].id==='a2'&&S.a.a2==null})]);
res9.push(['Cuestionario: «Ninguna» en enfermedades avanza sola',await pg.evaluate(async()=>{S=fresh();S.screen='quiz';S.a.sexo=0;S.qi=Q.findIndex(q=>q.id==='enf');render(true);qBloqueo=0;ACT.tog(0);await new Promise(r=>setTimeout(r,400));return Q[S.qi].id==='alerg'})]);
res9.push(['Cuestionario: en varias respuestas avisa de pulsar «Siguiente»',await pg.evaluate(()=>{S=fresh();S.screen='quiz';S.a.sexo=0;S.qi=Q.findIndex(q=>q.id==='estado');render(true);return document.querySelector('.qnote')?.innerText.includes('Siguiente')})]);
res9.push(['Cuestionario: «Tu día a día» dice cuántas faltan y el texto opcional dice «Saltar»',await pg.evaluate(()=>{S=fresh();S.screen='quiz';S.a.sexo=0;S.qi=Q.findIndex(q=>q.id==='vida');render(true);const a=document.getElementById('next').innerText;S.qi=Q.findIndex(q=>q.id==='alerg');render(true);const b=document.getElementById('next').innerText;S=fresh();render(true);return /faltan 5 respuestas/.test(a)&&b==='Saltar'})]);
res9.push(['Sin Google Fonts ni otros servidores de terceros en la app',await pg.evaluate(()=>!document.querySelector('link[href*="googleapis"],link[href*="gstatic"]'))]);
const lg=await ctx.newPage();await lg.goto(URL+'legal.html');
res9.push(['Legal: aviso, privacidad, condiciones y cookies, marcado como borrador',await lg.evaluate(()=>['aviso','privacidad','condiciones','cookies'].every(id=>document.getElementById(id))&&document.body.innerText.includes('Borrador')&&document.body.innerText.includes('Y3968612E'))]);
await lg.setViewportSize({width:390,height:844});await lg.screenshot({path:'tests/capturas/legal.png',fullPage:false});await lg.close();
for(const [n,o] of res9){console.log((o?'PASA ':'FALLA')+'  '+n);if(!o)fail++}
await pg.unrouteAll({behavior:'ignoreErrors'});

// ---------- Panel de Caty ----------
const adm=await ctx.newPage();adm.on('pageerror',e=>errs.push('admin: '+e.message));
let respuesta=null;
await adm.route('**/rest/v1/rpc/reclamar_admin',r=>r.fulfill({json:true}));
await adm.route('**/rest/v1/rpc/conversaciones',r=>r.fulfill({json:[{user_id:UID,alias:'Ana',email:'ana@ejemplo.com',plan:'caty',ultimo:new Date().toISOString(),ultimo_texto:'¿Puedo usar retinol?',ultimo_de:'usuaria',sin_leer:1,este_mes:1,comparte_perfil:true}]}));
await adm.route('**/rest/v1/mensajes**',r=>r.fulfill({json:[{de:'usuaria',texto:'¿Puedo usar retinol?',creado:new Date().toISOString()}]}));
await adm.route('**/rest/v1/perfiles**',r=>r.fulfill({json:[{alias:'Ana',resumen:{tipo_baumann:'DSPW',edad:'47',objetivos:['Más firmeza'],rutina:{manana:['Limpieza'],noche:['Retinoide']}},actualizado:new Date().toISOString()}]}));
await adm.route('**/rest/v1/rpc/marcar_leidos',r=>r.fulfill({json:null}));
await adm.route('**/rest/v1/rpc/responder_mensaje',r=>{respuesta=r.request().postDataJSON();r.fulfill({json:2})});
await adm.route('**/rest/v1/rpc/resumen_uso',r=>r.fulfill({json:[{evento:'abrir',dato:'navegador',personas:8,veces:20},{evento:'abrir',dato:'instalada',personas:2,veces:5},{evento:'cuestionario_inicio',dato:null,personas:9,veces:9},{evento:'seccion',dato:'2',personas:8,veces:8},{evento:'seccion',dato:'5',personas:6,veces:6},{evento:'cuestionario_fin',dato:null,personas:5,veces:5},{evento:'comprar',dato:'am4:Amazon España:1',personas:3,veces:4},{evento:'asistente_resp',dato:'precio',personas:2,veces:2},{evento:'opinion_enviada',dato:null,personas:4,veces:4}]}));
await adm.route('**/rest/v1/rpc/uso_diario',r=>r.fulfill({json:[{dia:'2026-11-27',personas:6},{dia:'2026-11-28',personas:4}]}));
await adm.route('**/rest/v1/opiniones**',r=>r.fulfill({json:[{creado:new Date().toISOString(),general:5,cuestionario:4,rutina:5,asistente:3,texto:'Muy clara',plan:'esencial'}]}));
await adm.route('**/rest/v1/rpc/lista_invitaciones',r=>r.fulfill({json:[{codigo:'AMIGAS-TEST',plan:'esencial',dias:7,usos:3,usos_max:10,caduca:new Date(Date.now()+5*864e5).toISOString(),nota:'Prueba'}]}));
await adm.route('**/rest/v1/rpc/lista_contactos',r=>r.fulfill({json:[{email:'ana@ejemplo.com',nombre:'Ana',creado:new Date().toISOString(),paso:'pago_inicio',paso_fecha:new Date().toISOString(),plan:null,prueba:false},{email:'eva@ejemplo.com',nombre:null,creado:new Date().toISOString(),paso:'pago_ok',paso_fecha:new Date().toISOString(),plan:'esencial',prueba:false}]}));
await adm.route('**/rest/v1/rpc/lista_suscripciones',r=>r.fulfill({json:[{email:'ana@ejemplo.com',plan:'caty',estado:'active',origen:'stripe',vence:null,creado:new Date().toISOString(),con_movil:true}]}));
await adm.goto(URL+'admin.html');
const res5=[['Panel: sin sesión pide el email',await adm.evaluate(()=>!!document.querySelector('#em')&&!document.querySelector('#em').value)]];
await adm.evaluate(()=>{localStorage.setItem('glow.admin',JSON.stringify({at:'t',rt:'r',exp:Date.now()/1000+3600}));localStorage.setItem('glow.admin.tab','uso')});
await adm.goto(URL+'admin.html');await adm.waitForSelector('.kpi');
res5.push(['Panel · Uso: personas, recorrido y abandono del cuestionario',await adm.evaluate(()=>{const t=document.body.innerText;return t.includes('personas abrieron Glow')&&t.includes('Dónde abandonan el cuestionario')&&t.includes('Le frenó el precio')&&t.includes('Protector solar')})]);
await adm.screenshot({path:'tests/capturas/admin-uso.png',fullPage:true});
await adm.click('[data-tab="msgs"]');await adm.waitForSelector('#resp');
await adm.click('#verp');
res5.push(['Panel · Mensajes: hilo y perfil compartido',await adm.evaluate(()=>document.querySelector('#th').innerText.includes('retinol')&&document.querySelector('#perfil').innerText.includes('DSPW'))]);
await adm.fill('#resp','Sí, pero en noches distintas.');await adm.click('#responder');await adm.waitForTimeout(600);
res5.push(['Panel · Mensajes: la respuesta se envía a esa usuaria',respuesta?.p_user===UID&&respuesta?.p_texto==='Sí, pero en noches distintas.']);
await adm.screenshot({path:'tests/capturas/admin-mensajes.png',fullPage:true});
await adm.click('[data-tab="ops"]');await adm.waitForSelector('.kpi');
res5.push(['Panel · Opiniones: media y comentarios',await adm.evaluate(()=>document.body.innerText.includes('Muy clara')&&document.body.innerText.includes('5,0'))]);
await adm.click('[data-tab="inv"]');await adm.waitForSelector('#crear');
res5.push(['Panel · Invitaciones: usos y crear nueva',await adm.evaluate(()=>document.body.innerText.includes('3 de 10'))]);
await adm.click('[data-tab="subs"]');await adm.waitForSelector('#pasar');
res5.push(['Panel · Suscripciones: lista y pasar acceso',await adm.evaluate(()=>document.body.innerText.includes('ana@ejemplo.com'))]);
await adm.click('[data-tab="ctos"]');await adm.waitForSelector('[data-f]');
res5.push(['Panel · Contactos: lista, quién abandonó el pago y descarga',await adm.evaluate(()=>{const t=document.body.innerText;return t.includes('ana@ejemplo.com')&&t.includes('Fue a pagar y no terminó')&&t.includes('Fueron a pagar y no terminaron (1)')&&!!document.querySelector('#csv')})]);
await adm.click('[data-f="abandono"]');await adm.waitForTimeout(200);
res5.push(['Panel · Contactos: el filtro deja solo a quien no terminó el pago',await adm.evaluate(()=>{const t=document.querySelector('table').innerText;return t.includes('ana@ejemplo.com')&&!t.includes('eva@ejemplo.com')})]);
await adm.evaluate(()=>localStorage.setItem('glow.admin.ctf','todos'));
await adm.screenshot({path:'tests/capturas/admin-contactos.png',fullPage:true});
for(const [n,o] of res5){console.log((o?'PASA ':'FALLA')+'  '+n);if(!o)fail++}
await adm.close();
// capturas de pantallas
await pg.evaluate(()=>{localStorage.clear()});await pg.reload();await pg.waitForFunction(()=>Q.length>0);
await pg.screenshot({path:'tests/capturas/s1-bienvenida.png'});
await pg.evaluate(()=>{loadSample();S.plan='esencial';S.tab='rutina';save();render(true)});await pg.screenshot({path:'tests/capturas/s2-rutina.png'});
await pg.evaluate(()=>{S.tab='msgs';render(true)});await pg.screenshot({path:'tests/capturas/s3-mensajes.png'});
await pg.evaluate(()=>{S.tab='aj';render(true)});await pg.screenshot({path:'tests/capturas/s4-ajustes.png',fullPage:true});
// sin conexión
await pg.waitForFunction(()=>navigator.serviceWorker&&navigator.serviceWorker.controller,null,{timeout:10000}).catch(async()=>{await pg.reload();});
await pg.waitForTimeout(1500);await ctx.setOffline(true);await pg.reload();
const off=await pg.waitForFunction(()=>typeof Q!=='undefined'&&Q.length>0,null,{timeout:8000}).then(()=>true).catch(()=>false);
console.log((off?'PASA ':'FALLA')+'  Funciona sin conexión');if(!off)fail++;
await pg.screenshot({path:'tests/capturas/s5-offline.png'});
console.log('Errores JS:',errs.length?errs:'ninguno');
await b.close();process.exit(fail||errs.length?1:0);
