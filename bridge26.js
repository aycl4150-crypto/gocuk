'use strict';
const Bridge26=(()=>{
 let job,last,actors={},ready,ac;
 const veil=document.createElement('div');
 veil.style.cssText='position:fixed;inset:0;pointer-events:none;background:black;opacity:0;z-index:17';document.body.append(veil);
 function fadeIn(){veil.getAnimations().forEach(a=>a.cancel());veil.style.opacity=0;veil.animate([{opacity:1},{opacity:0}],{duration:810})}
 const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x)),mix=(a,b,t)=>a+(b-a)*t;
 const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
 function prepare(){
  if(!ready)ready=Promise.all(Object.entries({kid:'Alperen_1989',mom:'Ahsen_1989',grand:'Tamer_1989',a:'Alperen_2006',c:'Cinar_2006',m:'Ahsen_2006',y:'Yucel_1989'}).map(async([k,id])=>{
   let p=new T.Group();let a=await GocukCast.attach(p,id,'cinematic');actors[k]=a;
   a.obj.traverse(o=>{if(o.isSkinnedMesh)o.castShadow=true})
  }));
  return ready
 }
 function sound(freq,d,vol=.045,end=freq,noise=false){
  if(!ac)return;
  let g=ac.createGain(),t=ac.currentTime,o;
  if(noise){
   o=ac.createBufferSource();let buf=ac.createBuffer(1,Math.ceil(ac.sampleRate*d),ac.sampleRate),v=buf.getChannelData(0);
   for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1;o.buffer=buf;
   let filter=ac.createBiquadFilter();filter.frequency.value=freq;o.connect(filter);filter.connect(g)
  }else{o=ac.createOscillator();o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+d);o.connect(g)}
  g.gain.setValueAtTime(.00001,t);g.gain.linearRampToValueAtTime(vol,t+min(.04,d*.18));g.gain.exponentialRampToValueAtTime(.00001,t+d);
  g.connect(ac.destination);o.start();o.stop(t+d)
 }
 function start(run,finish){
  veil.getAnimations().forEach(a=>a.cancel());
  release();$('menu').hidden=true;$('cinema').hidden=false;$('choices').replaceChildren();line('','','');
  try{ac??=new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}
  job={run,finish,time:0};last=performance.now()
 }
 function line(place,who,words){
  $('place').style.opacity=place?1:0;$('place').textContent=place;$('speaker').textContent=who;$('subtitleLine').textContent=words
 }
 function skip(){
  if(!job)return;if(ac){ac.close().catch(()=>{});ac=null}let cb=job.finish;job=null;
  for(let {p} of Object.values(actors)){p.removeFromParent();p.rotation.set(0,0,0)}
  doors26.forEach(o=>o.rotation.y=0);$('choices').replaceChildren();$('cinema').hidden=true;
  cam.fov=cam.aspect<1?78:65;cam.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true;
  veil.style.opacity=0;cb();fadeIn()
 }
 function tick(now){
  let dt=document.hidden?0:clamp((now-last)*.001,0,.22);last=now;
  if(dt)job.run(job.time+=dt,dt)
 }
 function key(e){e.preventDefault();if(e.code==='Escape')skip();else $('choices').children[Number(e.key)-1]?.click()}
 function lens(x,y,z,u,v,w,fov=43){
  cam.position.set(x,y,z);cam.lookAt(u,v,w);
  cam.fov=cam.aspect<1?min(92,fov*1.7):fov;cam.updateProjectionMatrix()
 }
 function actor(root,k,x,y,z,angle,t,pose){
  let a=actors[k],{p,obj,b,anim}=a;if(p.parent!==root)root.add(p);
  p.position.set(x,y,z);p.rotation.set(0,angle,0);obj.position.set(0,0,0);obj.rotation.set(0,0,0);
  anim.setTime(t+a.offset);Motion20.express(a,performance.now()*.001);
  if(a.shade)a.shade.visible=pose!=='bed';
  if(pose==='bed'){
   p.rotation.x=-PI/2;b.Head.rotation.y=.23;b.LeftLowerArm.rotation.x=-.47;b.RightLowerArm.rotation.x=-.37;
   b.LeftUpperArm.rotation.z=.08;b.RightUpperArm.rotation.z=-.08
  }else if(pose==='walk'){
   let d=a.previous26?.distanceTo(p.position)||0;a.previous26=p.position.clone();
   let w=a.cycle26=(a.cycle26||0)+min(.24,d)*5.1;
   for(let [side,s] of [['Left',1],['Right',-1]]){
    b[side+'UpperLeg'].rotation.x=s*.45*sin(w);b[side+'LowerLeg'].rotation.x=.52*max(0,-s*cos(w));
    b[side+'UpperArm'].rotation.x=-s*.34*sin(w);b[side+'LowerArm'].rotation.x=-.48
   }
   obj.position.y=.019*cos(w*2)-.015;b.Chest.rotation.y=.11*sin(w)
  }else if(pose==='lean'){
   b.Spine.rotation.x=.22;b.Head.rotation.x+=.24;
   b.RightUpperArm.rotation.x=-.6;b.RightLowerArm.rotation.x=-.45
  }else if(pose==='work'){
   b.Spine.rotation.x=.54;b.Head.rotation.x+=.41;
   for(let side of ['Left','Right']){b[side+'UpperArm'].rotation.x=-.42+.28*sin(4*t);b[side+'LowerArm'].rotation.x=-.65+.34*cos(4*t)}
  }
  return p
 }
 const orb=new T.SphereGeometry(1,20,14),rock=new T.DodecahedronGeometry(1,1);
 function shape(p,m,x,y,z,w,h,d,geo=cube){let a=new T.Mesh(geo,m);a.position.set(x,y,z);a.scale.set(w,h,d);a.castShadow=a.receiveShadow=true;p.add(a);return a}
 const white=mat(0xe8dfcf),cloth=mat(0x426462,maps.plaster),paper=mat(0xf0e2bf),red=mat(0x893e2d),grey=mat(0x879692),brown=mat(0x855331,maps.timber),rust=mat(0xb38b6e,maps.tuff);
 const put=(p,o)=>(p.add(o),o),plank10=shape,egg=(p,m,...args)=>shape(p,m,...args,orb),cherry=red,linen=white;
const tire11=mat(0x252125),chrome11=new T.MeshStandardMaterial({color:0xd4d5cb,metalness:.36,roughness:.35});
const joint11=mat(0xca8f5c);
function pipe11(o,m,a,b,r){return put(o,beam(m,V(...a),V(...b),r))}
function bicycle11(kid,color){
 const root=group(kid),rig=group(root),frame=group(rig),fork=group(rig,0,.49,.336);
 const rims=[],pedals=[],limbs=[];
 const enamel11=new T.MeshStandardMaterial({color,roughness:.36,metalness:.18});
 function circle(parent,m,r,w,x,y,z){
 const o=put(parent,add(new T.TorusGeometry(r,w,7,34),m,x,y,z));o.rotation.y=PI/2;return o}
 for(let i of [-1,1]){
 let hub=group(i===1?fork:rig,0,i===1?-.22:.27,i===1?.133:-.462);rims.push(hub);
 circle(hub,tire11,.246,.026,0,0,0);circle(hub,chrome11,.218,.011,0,0,0);
 pipe11(hub,chrome11,[-.068,0,0],[.068,0,0],.026);
 for(let k=0;k<10;k++)pipe11(hub,chrome11,[-.021,-.218*sin(k*PI/10),-.218*cos(k*PI/10)],[.021,.218*sin(k*PI/10),.218*cos(k*PI/10)],.0022);
 batch(hub);
 pipe11(frame,enamel11,[i*.054,.27,-.462],[i*.014,.568,-.092],.012);
 pipe11(frame,enamel11,[i*.054,.27,-.462],[i*.014,.264,0],.012);
 pipe11(fork,enamel11,[i*.052,-.22,.133],[i*.019,.12,-.014],.015);
 pipe11(fork,tire11,[i*.158,.278,-.087],[i*.267,.278,-.087],.025);
 pipe11(fork,chrome11,[0,.28,-.033],[i*.227,.278,-.087],.012);
 const crank=group(rig,0,.264,0);pedals.push(crank);
 pipe11(crank,chrome11,[i*.072,0,0],[i*.072,-i*.109,0],.011);
 plank10(crank,tire11,i*.114,-i*.109,0,.099,.027,.057);
 }
 pipe11(frame,enamel11,[0,.263,0],[0,.61,-.109],.022);
 pipe11(frame,enamel11,[0,.263,0],[0,.51,.334],.022);
 pipe11(frame,enamel11,[0,.55,-.1],[0,.607,.316],.019);
 pipe11(fork,chrome11,[0,.03,0],[0,.28,-.033],.016);
 pipe11(frame,chrome11,[0,.54,-.096],[0,.668,-.126],.018);
 egg(frame,tire11,0,.671,-.148,.091,.034,.142);
 circle(frame,tire11,.091,.011,.059,.264,0);
 for(let y of [.19,.34])pipe11(frame,tire11,[.061,.27+(y-.264)*.52,-.462],[.061,y,0],.005);
 plank10(frame,cherry,0,.56,-.194,.074,.053,.03);
 egg(fork,brass,.116,.307,-.05,.033,.03,.033);
 egg(fork,chrome11,0,.148,.066,.063,.061,.066);
 egg(fork,linen,0,.148,.104,.054,.052,.029);
 return root}
 function set26(type){
  let s=new T.Scene(),env=group(s),night=type===0,ward=type===1;
  s.background=new T.Color(night?0x263345:0xc6aa8c);s.fog=new T.FogExp2(s.background,night?.083:.024);
  let key=new T.DirectionalLight(night?0xffc391:ward?0xc1dfff:0xffd3a1,night?2.7:3.3);
  key.position.set(4,5,3);key.castShadow=true;key.shadow.mapSize.set(mobile?512:1024,mobile?512:1024);
  Object.assign(key.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:.1,far:18});key.shadow.normalBias=.012;
  s.add(key,new T.HemisphereLight(night?0x789ccd:0xfff3ed,0x997658,night?1.15:1.62));
  let box=(...q)=>shape(env,...q),lamp=(color,intensity,x,y,z)=>{let l=new T.PointLight(color,intensity,6);l.position.set(x,y,z);s.add(l);return l};
  let beacon,leaf,back,book;
  if(night){
   box(rust,0,2.6,-4.7,19,7,3);box(rust,-5.6,2,-2.5,4,6,4);box(rust,0,-.09,0,30,.17,24);box(iron,0,1.8,-3.45,8,5,.4);
   for(let i=0;i<60;i++){
    let x=sin(i*47)*6,y=i<30?.08:1.2+(i%6)*.81;
    box(rust,x,y,-2.8+.51*cos(i),.57+abs(sin(i)),.69+.42*cos(i*5),1,rock).rotation.y=i
   }
   for(let x of [-1.68,1.68])box(brown,x,1.4,-1.78,.23,3,.26).rotation.z=x*.04;
   box(brown,0,2.82,-1.8,4,.26,.33).rotation.z=-.055;
   for(let i=0;i<25;i++)box(rust,2.3*sin(18*i),.05,-1+cos(17*i),.09+i*.009,.14,.21,rock);
   for(let i of [0,1]){let bike=bicycle11(env,i?0xe59824:0x279a9b);bike.position.set(-2.2+i*.72,.13,1.1+i*.83);bike.rotation.set(0,.55+i,1.45)}
   box(white,4,1.25,1.2,2,2.1,4);box(red,2.98,1.1,1.2,.05,.16,4);box(glaze,2.98,1.78,1.2,.05,.7,3.7);
   box(red,3.55,2.42,1,.4,.24,.66);beacon=lamp(0xff2614,8,2.65,2.42,1);lamp(0xffbb65,5,-1.5,1.25,-.5)
  }else{
   box(brown,0,-.05,0,11,.1,9);box(plaster,0,1.8,-2.1,11,3.6,.15);
   box(ward?cloth:brown,0,.55,-1.99,10,1.1,.08);box(wood,0,1.12,-1.98,10,.055,.1);
   box(plaster,3.4,1.8,0,.15,4,9);box(ward?cloth:brown,3.3,.55,0,.08,1.1,9);box(plaster,-3.4,1.8,0,.15,4,9);
   let glass=new T.MeshBasicMaterial({color:ward?0xd1e6e9:0xffe6bf});
   box(glass,1.44,2,-1.94,2.46,1.66,.03);
   for(let i=0;i<5;i++)box(white,.2+i*.62,2,-1.87,.05,1.77,.08);
   for(let h of [1.17,2.18,2.84])box(white,1.44,h,-1.87,2.62,.06,.08);
   for(let i=0;i<24;i++)box(white,(i<12?-.31:2.24)+i%12*.079,1.71,-1.69+.047*sin(i*2),.067,1.28,.064,orb);
   lamp(ward?0xb8eaff:0xffb569,3,1.24,2,-1.36);
   if(ward){
    box(grey,0,.57,0,1.14,.1,2.15);box(white,0,.69,0,1.1,.18,2.08);
    egg(env,white,0,.8,-.66,.49,.11,.33);
    for(let x of [-.54,.54])for(let z of [-1,1])box(grey,x,.52,z,.045,1.04,.045);
    for(let z of [-1,1])box(grey,0,1.04,z,1.13,.046,.046);
    egg(env,cloth,0,.87,.37,.57,.2,.72);
    box(grey,-1.34,1,-.87,.028,2,.028);box(grey,-1.24,2,-.87,.24,.018,.018);
    box(white,-1.15,1.83,-.87,.13,.31,.06);box(teal,-1.15,1.84,-.833,.105,.076,.01);
    box(wood,-2.3,1.21,-1.9,1.18,2.42,.12);let frost=painted(g=>{
      g.fillStyle='#c9d6be';g.fillRect(0,0,480,400);g.filter='blur(18px)';
      for(let [x,y] of [[106,148],[365,125]]){
       g.fillStyle='#394340';g.beginPath();g.ellipse(x,y,51,68,0,0,7);g.fill();
       g.beginPath();g.ellipse(x,y+197,122,161,0,0,7);g.fill()
      }
      g.filter='none';g.fillStyle='#f9eed42e';for(let i=0;i<480;i+=6)g.fillRect(i,0,2,400)
     },480,400);frost.emissiveMap=frost.map;frost.emissive.set(0x82775f);
     box(frost,-2.3,1.8,-1.82,.85,.72,.02);
    box(brass,-1.87,1,-1.77,.16,.045,.05)
   }else{
    box(wood,0,.746,0,2.45,.09,1.18);
    for(let x of [-1.11,1.11])for(let z of [-.48,.48])box(brown,x,.37,z,.085,.74,.085);
    for(let i=0;i<4;i++)box(wood,-2.1,.18+i*.55,-1.72,1.65,.052,.45);
    for(let i=0;i<33;i++)box([teal,brown,red,cream][i%4],-2.8+i%11*.13,.396+Math.floor(i/11)*.55,-1.72,.115,.36+.07*sin(i),.27);
    for(let i=0;i<12;i++)box(paper,-.37,.793+.002*i,0,.51,.002,.46).rotation.y=.12*sin(i);
    const ad=painted(g=>{g.fillStyle='#dfcfac';g.fillRect(0,0,640,800);g.fillStyle='#40261d';g.textAlign='center';g.font='bold 94px Georgia';g.fillText('KAYIP',320,135);g.fillRect(48,162,544,5);g.font='bold 53px Georgia';g.fillText('YÜCEL ÖZTÜRK',320,250);g.font='37px Georgia';g.fillText('17 Ağustos 1989',320,668);g.fillText('Akçeören  /  Nevşehir',320,731)},640,800);
    leaf=group(s,-.42,.822,0);shape(leaf,ad,0,0,0,.33,.003,.414);
    back=painted(g=>{
     g.fillStyle='#decfae';g.fillRect(0,0,640,800);g.fillStyle='#303044';g.font='48px Caveat, cursive';
     ['Arayanlar','18 Ağustos — Otogar','21 Ağustos — Muhtar','3 Eylül — Jandarma','11 Eylül — Salih amca','','Bulunduğu yer','............................'].forEach((v,i)=>g.fillText(v,58,103+i*83,520))
    },640,800);
    let verso=new T.Mesh(new T.PlaneGeometry(.33,.414),back);verso.rotation.order='YXZ';verso.rotation.y=PI;verso.rotation.x=PI/2;verso.position.y=-.002;leaf.add(verso);
    box(red,.43,.824,.04,.45,.059,.51).rotation.y=-.14;box(paper,.43,.857,.04,.41,.009,.44).rotation.y=-.14;
    book=painted(g=>{
     g.fillStyle='#ecdabb';g.fillRect(0,0,800,850);g.fillStyle='#583620';g.font='59px Caveat, cursive';
     ['Kuru Dere   /   1997','17 Ağustos','Su bu yaz da azaldı.','Taşların altından geçiyor.'].forEach((v,i)=>g.fillText(v,58,102+i*91,670));
     g.lineWidth=6;g.strokeStyle='#466275';
     for(let i=0;i<2;i++){g.beginPath();g.moveTo(45,500+i*35);g.bezierCurveTo(380,365,282,789+i*39,740,615+i*39);g.stroke()}
     g.strokeStyle='#854024';g.strokeRect(351,572,98,85);g.fillText('köprü',350,755)
    },800,850);box(book,.43,.863,.04,.405,.002,.435).rotation.y=-.14;
    box(iron,.74,.871,.29,.072,.033,.14);box(glaze,.74,.891,.265,.058,.01,.06);
    for(let i=0;i<9;i++)box(grey,.72+i%3*.02,.891,.309+Math.floor(i/3)*.013,.013,.005,.009);
    lamp(0xfce3d0,3.3,.55,1.98,.5);lamp(0xffb162,1.8,-1.35,1.45,.41)
   }
  }
  batch(env);renderer.shadowMap.needsUpdate=true;
  return {s,beacon,key,leaf}
 }
 let sets,portrait;
 function build(){
  if(sets)return;
  sets=[0,1,2].map(set26);
  let photo=new T.Scene(),l=new T.DirectionalLight(0xffe9cd,2.2);
  l.position.set(1,3,3);photo.add(l,new T.HemisphereLight(0xffffff,0xb59572,1.6));photo.background=new T.Color(0xb9ad95);
  let child=actor(photo,'y',0,0,0,0,0);let pc=new T.PerspectiveCamera(26,1,.02,8);
  pc.position.set(0,1.1,.89);pc.lookAt(0,1.07,0);
  portrait=new T.WebGLRenderTarget(384,384);
  renderer.setRenderTarget(portrait);renderer.render(photo,pc);renderer.setRenderTarget(null);child.removeFromParent();
  let image=new T.Mesh(new T.PlaneGeometry(.164,.164),new T.MeshBasicMaterial({map:portrait.texture,color:0xd8c3a8}));
  image.rotation.x=-PI/2;image.position.set(-.42,.826,.019);image.position.set(0,.004,.019);sets[2].leaf.add(image)
 }
 // Shot, duration, dialogue and optional player response. Cuts within a location share a clock.
 function open(replay){
  if(sets){for(let o of [...sets[0].s.children])if(o.name==='cot26')o.removeFromParent()}
  let i=-1,u=0,elapsed=0,readyNow=false,waiting=false,inspect=new Set(),seq=[],previous=-1;
  const add=(shot,d,name='',words='',opts=null)=>seq.push({shot,d,name,words,opts});
  add(0,4);add(0,5,'Köylü','Tamer amca! Bisikletler burada!');add(1,5,'Tamer','Motoru susturun! İçeriden ses geliyor.');
  add(1,5,'Tamer','Alperen! Yücel! Duyuyorsanız taşa vurun!');add(1,4);
  add(1,5,'Köylü','Şurada bir el var! Feneri biraz aşağı tut!');
  add(1,5,'Tamer','Alperen… Gözünü aç oğlum. Hadi, dedene bak.');
  add(1,5,'Sağlık görevlisi','Bir, iki… Kaldır. Yavaş.');
  add(2,5,'Ahsen','Alperen!');add(2,5,'Sağlık görevlisi','Nefes alıyor. Sedye hazır, açılın biraz.');
  add(3,6,'Ahsen','Öteki nerede? İki çocuk vardı burada!');add(3,5,'Tamer','Sen Alperen’le git kızım. Ben buradayım.');
  add(4,5);add(4,5,'Ahsen','Oğlum… Sesimi duyuyor musun?');
  add(5,6,'Alperen','Anne… Yücel nerede?');add(4,4);
  add(4,6,'Ahsen','Deden başında bekliyor mağaranın. Herkes orada.');
  add(5,6,'Ahsen','En son nerede gördün kardeşini?',[
   ['Sarı misketi anlat','Misketi düştü. Almak için eğildim. Sonra…'],['Hatırlamaya çalış','Elini tuttum mu anne? Tutmuştum sanki…']]);
  add(5,6,'Alperen','');add(4,5,'Ahsen','Tamam oğlum. Zorlama kendini.');
  add(6,6,'Doktor','Muzaffer Bey, oğlunuz başına darbe almış. O güne ait bazı anıları eksik.');
  add(6,5,'Muzaffer','Peki geri gelir mi? Yücel’i nerede bıraktığını hatırlar mı?');
  add(6,6,'Doktor','Bunu şimdiden bilemeyiz. Biraz dinlensin.');add(5,5);
  add(7,7,'Alperen','Taburcu olduğum gün babam beni köye götürdü. Kapının önünde bir sürü ayakkabı vardı.');
  add(7,6,'Alperen','Bir tek onunkileri göremedim.');add(8,7,'Alperen','Arama ekipleri çekilince İstanbul’a döndük. Babam bu ilanları otogarlara astı.');
  add(8,6,'Alperen','Telefonumuz değiştiğinde annem hepsini yeniden bastırdı.');
  add(9,7,'Alperen','Dedem köyde kaldı. Her yaz aynı insanlara aynı soruları sordu.');
  add(8,6,'Alperen','Liseye başladığım gün okulun karşısındaki kırtasiyede hâlâ bir ilan asılıydı.');
  add(8,6,'Alperen','Adam, “Kardeşin şimdi kaç yaşında?” diye sordu. İlk defa parmaklarımla saydım.');
  add(9,7,'Alperen','Sonra işe girdim. İlk maaşımla köye bilet aldım. Otobüs kalkana kadar peronda bekledim.');
  add(9,5,'Alperen','Binmedim.');
  add(8,6,'Alperen','Ben büyüdüm. Yücel’in elimizdeki son fotoğrafı hiç değişmedi.');
  add(10,6,'Ahsen','Hâlâ uyanık mısın? Sabah yola çıkacaksınız.');
  add(11,6,'Alperen','Sen köyden döneli iki gün oldu anne. Dedem niye beni kendi aramadı?');
  add(10,6,'Ahsen','Hastaneye yatmadan önce beni aradı. “Salih’le konuştum, bunu Alperen görsün” dedi.');
  add(10,6,'Ahsen','Sandığa sana bir mektup bırakmış. Anahtarı sakladım. Yerini posta kutusuna yazıp koydum.');
  add(11,5,'Alperen','On yedi yıl sonra ilk kez bana bir şey bırakıyor.');
  const menuIndex=seq.length;
  add(12,1,'Alperen','Yola çıkmadan önce…',[]);
  const memories=[
   [[8,6,'Ahsen','İlanın arkasına bak. O yaz seni arayanların numaralarını sen yazmıştın.'],[8,6,'Alperen','Çocuk yazısı… Şu satırı hep boş bırakmışım. “Bulunduğu yer.”']],
   [[9,6,'Alperen','Her ağustosta Kuru Dere’ye bir daha gitmiş. Yağmurdan sonra suyun yönünü bile çizmiş.'],[10,6,'Ahsen','Bana her sorduğumda bahçede çalıştım derdi.']],
   [[10,6,'Ahsen','Dolabını boşaltırken o çizgili kazağı buldum. Küçücük kalmış.'],[11,6,'Alperen','Sakın atma anne.'],[10,5,'Ahsen','Atar mıyım hiç?']]
  ];
  add(12,4,'Ahsen','Çınar geldi galiba. İki bardak çay koyayım.');
  add(13,6,'Çınar','Ahsen teyze, zahmet etme. Termosu doldurdum bile.');
  add(11,6,'Alperen','Çınar, dükkânı kim açacak sabah? Ustaya söyledin mi?');
  add(13,6,'Çınar','İkimize de izin aldım. Yalnız şu dönüşteki gece vardiyası senin.');
  add(11,6,'Alperen','İstanbul’a ilk geldiğin gün de vardiyayı bana bırakmıştın.');
  add(13,6,'Çınar','Üç sene oldu, hâlâ anlatıyorsun. O gün Kayseri’den inmişim, daha atölyenin adresini bilmiyorum.');
  add(11,6,'Alperen','Otogardan seni almaya gittim diye işe geç kaldım. Sen de beni kurtarmak için “Lastik patladı” dedin.');
  add(13,5,'Çınar','Sen de “Otobüsle geldik usta” dedin.');
  add(14,4);add(11,6,'Alperen','Ben tek başıma da giderim. Yol uzun.',[['Endişeni paylaş','Orada hiçbir şey bulamazsam ne yaparım, bilmiyorum.'],['Sağ ol de','Ama iyi ki geldin. Bu gece uyuyamadım.']]);
  add(11,5,'Alperen','');add(13,6,'Çınar','O zaman iyi ki anahtar bende. Sen biraz uyu, köye girince uyandırırım.');
  add(14,5,'Ahsen','Varınca arayın. Saat kaç olursa olsun.');
  add(15,7);add(16,7,'Alperen','Yola çıktığımızda İstanbul daha karanlıktı.');
  add(17,6,'Alperen','Gözümü kapatınca yine o sesi duydum.');add(17,5);
  const menu=seq[menuIndex];
  function advance(){
   waiting=false;$('choices').replaceChildren();u=0;
   if(++i>=seq.length)return skip();
   let r=seq[i],n=r.shot,location=n<=3?0:n<=6?1:n<=14?2:3;
   if(location!==previous){previous=location;elapsed=0;fadeIn();renderer.shadowMap.needsUpdate=true}
   let tag=i>menuIndex&&n<10?'İSTANBUL  ·  EKİM 2006':n<4?'AKÇEÖREN  ·  17 AĞUSTOS 1989':n<7?'NEVŞEHİR  ·  18 AĞUSTOS 1989':n<10?'1989 — 2006':n<15?'İSTANBUL  ·  EKİM 2006':'NEVŞEHİR YOLU';
   if(n===10&&i<menuIndex&&seq[i-1]?.shot===8)fadeIn();
   line(tag,r.name,r.words);
   if(!i)sound(1970,4,.025,1510);
   if(n===1&&!r.name){sound(113,1,.15,48);sound(430,3,.21,0,true)}
   if(n===12&&r.name==='Ahsen')sound(570,.55,.033,420);
   if(n===15){sound(43,20,.067,78);sound(430,23,.059,0,true)}
   if(n===17&&!r.name&&ac)knock(ac);if(n===1&&r.name==='Köylü')sound(505,3,.16,0,true)
  }
  function choices(r){
   waiting=true;
   let opts=r===menu?['İlanı çevir','Dedemin notlarına bak','Annemle konuş','Çınar’ı karşıla'].map((x,j)=>[x,j]).filter(([,j])=>j===3||!inspect.has(j)):r.opts;
   for(let [label,v] of opts){
    let b=document.createElement('button');b.textContent=label;b.onclick=()=>{
     if(r===menu&&v!==3){inspect.add(v);seq.splice(i+1,0,...memories[v].map(([shot,d,name,words])=>({shot,d,name,words})),menu)}
     else if(r!==menu){seq[i+1].words=v;if(!replay)remember('memory26_'+r.shot,label)}
     advance()
    };$('choices').append(b)
   }
  }
  let saved=[sedan.position.clone(),sedan.rotation.clone(),passenger.visible,driver.visible,sedan.visible,cam.position.clone(),cam.quaternion.clone()];
  let vis=[village,ravine,highway,floor,rangeObj,grass,depot,gallery,friend9,sky].map(o=>[o,o.visible]);
  start((t,dt)=>{
   if(!readyNow)return;
   if(i===-1)advance();
   let r=seq[i];elapsed+=dt;u+=dt;
   if(u>=r.d&&!waiting){if(r.opts)choices(r);else{advance();return}}
   let n=r.shot,h=elapsed,p=min(1,u/r.d);
   if(n>=15){
    if(n===15&&u<.35){for(let [o] of vis)o.visible=o===highway||o===sky;sedan.visible=passenger.visible=driver.visible=true}
    let dist=h*6.3,x=bend(dist);
    sedan.position.set(x,0,-dist);sedan.rotation.y=-Math.atan((bend(dist+1)-bend(dist-1))/2);
    wheels.forEach(w=>w.rotation.x-=dt*20);
    if(n===15)lens(x+4,1.3,-dist-6+p*3,x,1,-dist);
    else if(n===16)lens(x-3,1.43,-dist-2+p*4,x,1.05,-dist,34);
    else lens(x+1.7,3+p*1.7,-dist+6,x,.9,-dist-3);
    sky.position.copy(cam.position);GocukCast.render(cam);veil.style.opacity=n===17&&!r.name?smooth(p):0;return
   }
   let {s,beacon}=sets[previous];
   let act=(k,...q)=>actor(s,k,...q);
   if(n<4){
    beacon.intensity=2+22*pow(.5+.5*cos(h*6),4);
    act('grand',.09,0,-.56,PI-.28,h,n<2?'work':'lean');
    let run=smooth((h-38)/3);
    act('mom',-4.5+3.66*run,0,.95,.5+1.14*run,h,run<1?'walk':'lean');
    if(n>=2){let z=1.05;
     act('kid',.08,.76,z+.67,0,h,'bed');
     if(!job.cot){job.cot=group(s);job.cot.name='cot26';for(let sign of [-1,1])for(let j of [-1,1]){shape(job.cot,grey,sign*.28,.32,j*.53,.034,.54,.034);egg(job.cot,iron,sign*.28,.079,j*.53,.038,.08,.08)}shape(job.cot,white,0,.615,0,.69,.13,1.64);for(let x of [-.34,.34])shape(job.cot,grey,x,.55,0,.041,.044,2)}
     job.cot.position.set(.08,0,z)
    }
    if(n===0)lens(-3.3+.1*h,.59,2.8,-1.47,.24,1.39);
    if(n===1){
     if(h<23)lens(-1.8+.025*h,1.26,1.54,.1,1.09,-.85);
     else{
      // Alperen’s view from the pocket below the lintel.
      lens(.26,.54,-1.33,.09,1.27,-.56,64);
      veil.style.opacity=clamp(.35+.16*cos(h*3)+smooth((h-35)/2.8),0,1)
     }
    }
    if(n===2&&h<40)veil.style.opacity=1-smooth((h-38)/1.6);
    if(n===2)lens(1.4,1.6,2.86,-.24,1,1.05,46);
    if(n===3)lens(.62,1.28,1.94,-.82,1.37,.95,34);
    if(h<4)veil.style.opacity=1-smooth(h/4)
   }else if(n<=6){
    act('kid',0,.93,.71,0,h,'bed');act('mom',.78,0,-.46,-1.38,h,'lean');
    if(n===4)lens(-.12,1.05,-.21,.76,1.44,-.34,48);
    if(n===5)lens(-.8,1.57,.36,0,.98,-.42,37);
    if(n===6)lens(.16-.28*p,1.24,-.08,-2.3,1.68,-1.8,30-p*3);
    if(h<5)veil.style.opacity=clamp(1-h*.38+.52*max(0,sin(h*4)),0,1)
   }else{
    act('a',-.56,0,-.86,.42,h);act('m',1.44,0,-.22,-1.74,h);
    let entering=seq.findIndex(r=>r.shot===13);
    if(i>=entering){let q=i===entering?smooth(u/3):1;act('c',-3+1.27*q,0,.43-.66*q,1.86,h,q<1?'walk':'')}
    let flip=n===8&&r.words.includes('İlanın')?smooth((u-.36)/1.2):n===8&&r.words.includes('Çocuk yazısı')?1:0;
    sets[2].leaf.rotation.z=PI*flip;sets[2].leaf.position.y=.822+.18*sin(flip*PI);
    if(n===7||n===8)lens(-.43+.065*p,1.54-.13*p,.17,-.42,.82,0,43);
    if(n===8&&r.words.startsWith('Ben büyüdüm'))lens(-.42,1.22-.06*p,.03,-.42,.82,.019,38);
    if(n===9)lens(.61-.14*p,1.59,.36,.43,.84,.04,42);
    if(n===9&&r.words==='Binmedim.')lens(.1,1.4,.88,-.56,1.57,-.86,26);
    if(n===10)lens(-.35,1.58,.19,1.42,1.44,-.22,29);
    if(n===11)lens(.44,1.55,.68,-.56,1.54,-.86,29);
    if(n===12)lens(.05,1.76,1.27,0,.86,0,44);
    if(n===13)lens(-.3,1.53,.75,actors.c.p.position.x,1.5,actors.c.p.position.z,31);
    if(n===14)lens(.3,1.52,3.36,-.1,1.24,-.4,41);
   }
   if(level>0&&(!mobile||Math.floor(h*9)!==Math.floor((h-dt)*9)))renderer.shadowMap.needsUpdate=true;
   renderer.render(s,cam)
  },()=>{
   sedan.position.copy(saved[0]);sedan.rotation.copy(saved[1]);[passenger.visible,driver.visible,sedan.visible]=saved.slice(2);
   for(let [o,v] of vis)o.visible=v;
   if(replay){$('menu').hidden=false;cam.position.copy(saved[5]);cam.quaternion.copy(saved[6]);GocukCast.render(cam)}else{park(false);roll(true)}
  });
  let token=job;line('','', '');veil.style.opacity=1;
  prepare().then(()=>{if(job===token){build();readyNow=true;veil.style.opacity=0}}).catch(e=>{console.error(e);if(job===token)line('','Model yüklenemedi','oyuncular klasörünü kontrol et. Atla ile devam edebilirsin.')})
 }
 function transfer(cb){
  let from=cam.position.clone();
  start(t=>{cam.position.copy(from);veil.style.opacity=smooth(t/.75);if(t>.9)skip()},cb)
 }
 function ride(kind){
  let entering=kind==='leave'||kind==='kantar',depotTrip=kind==='kantar',x=sedan.position.x,z=sedan.position.z,
      loaded=!!actors.a,from=user.clone(),path=[],length=0;
  if(entering){
   from.y=0;path=[from];if(from.x>x-1.21){let side=from.z<z?-1:1;path.push(V(from.x,0,z+side*2.7),V(x-1.65,0,z+side*2.7))}
   path.push(V(x-1.62,0,z+.13));
   for(let j=1;j<path.length;j++)length+=path[j].distanceTo(path[j-1])
  }
  let walking=length/1.45;
  const finish=()=>{
   if(depotTrip){switchZone(1);friend9.position.set(1.15,0,-1.4);friend9.rotation.y=-.3;passenger.visible=false;
    user.set(-2.45,0,4.35);yaw=-.41;recordStage(6);begin();toast('Ertesi sabah  ·  Eski kantar')}
   else if(entering)roll(false);else arrived26()
  };
  start((t,dt)=>{
   if(!loaded){job.time=0;return}
   let time=t-walking;
   if(depotTrip&&time>5){
    let h=time-5;
    if(!job.arrival){job.arrival=true;switchZone(1);friend9.visible=false;driver.visible=passenger.visible=true;line('ESKİ KANTAR  ·  ERTESİ SABAH','','');sound(74,4,.065,32)}
    let a=clamp(h/3.4,0,1);sedan.position.z=7.62-5*(1-a)**2;
    wheels.forEach(w=>w.rotation.x-=dt*9*(1-a));veil.style.opacity=1-smooth(h/.95);
    lens(-.6,1.8,10.65,-4.69,1,sedan.position.z,45);
    if(h>3.4&&h<=6.1){x=-4.69;z=7.62;doors(h-3.4,true);lens(-8.5,1.6,10.9,-4.7,1,7.7)}
    if(h>6.1){
     let t=h-6.1;
     doors26.forEach(d=>d.rotation.y=0);passenger.visible=driver.visible=false;
     function pace(k,pts,d){
      for(let i=1;i<pts.length;i++){
       let [x,z]=pts[i-1],[u,v]=pts[i],l=Math.hypot(u-x,v-z);
       if(d>l&&i<pts.length-1){d-=l;continue}
       let f=min(1,d/l);actor(scene,k,mix(x,u,f),0,mix(z,v,f),f===1?-.3:Math.atan2(u-x,v-z),h,f<1?'walk':'');break
      }
     }
     pace('a',[[-6.31,7.75],[-6.27,4.74],[-2.45,4.35]],1.16*t);
     pace('c',[[-3.07,7.75],[.52,4.45],[1.15,-1.4]],1.73*t);
     lens(-.15,2.48,11.5,-2.7,1.1,4.2,58);
     veil.style.opacity=smooth((t-6.1)/.55);
     if(t>6.7)return skip()
    }
   }else if(entering){
    if(time<0){
     let dist=t*1.45;
     for(let i=1;i<path.length;i++){
      let a=path[i-1],b=path[i],l=a.distanceTo(b);if(dist>l){dist-=l;continue}
      let v=a.clone().lerp(b,dist/max(.001,l));actor(scene,'a',v.x,0,v.z,Math.atan2(b.x-a.x,b.z-a.z),t,'walk');break
     }
     lens(x-4.36,2.29,z+4.7,x-.85,1,z,57)
    }else{
     doors(time,false);lens(x-4.36,2.29,z+4.7,x-.85,1,z,57);
     if(time>2.7){
      let h=time-2.7;sedan.position.z=z+.79*h*h;wheels.forEach(w=>w.rotation.x-=dt*5*h);
      lens(x-4.36,2.29,z+4.7,x-.85,1,sedan.position.z,57);
      veil.style.opacity=smooth((h-1.25)/.93);
      if(!depotTrip&&h>2.24)return skip()
     }
    }
   }else{
    doors(t,true);lens(x-4.36,1.65,z+3.67,x-.85,1,z,48);
    veil.style.opacity=smooth((t-2.38)/.59);if(t>3)return skip()
   }
   sky.position.copy(cam.position);GocukCast.render(cam)
  },finish);
  let token=job;prepare().then(()=>loaded=true).catch(()=>{if(job===token)skip()});
  function doors(h,out){
   let opening=smooth(h/.65)*(1-smooth((h-1.76)/.68)),p=smooth((h-.62)/1.09),blend=out?1-p:p;
   for(let sign of depotTrip&&out?[-1,1]:[-1]){
    let door=doors26[sign===-1?1:0],seat=sign===-1?passenger:driver,id=sign===-1?'a':'c';
    door.rotation.y=-sign*opening*1.14;
    seat.visible=blend>=.78;
    if(seat.visible)actors[id].p.removeFromParent();
    else{
     actor(scene,id,x+sign*(1.62-.91*blend),-.30*blend,z+.13,sign*(-PI/2-1.5*blend),h);
     let b=actors[id].b;b.Spine.rotation.x=.51*opening;b.Head.rotation.x+=.16*opening;
     let side=sign<0?'Left':'Right',hand=b[side+'Hand'];
     let goal=door.localToWorld(V(-sign*.045,.82,.96));
     let start=hand.getWorldPosition(V());
     let weight=(1-smooth((blend-.08)/.45))*(out?1-smooth((h-2.08)/.34):smooth(h/.25));
     if(weight>0)GocukCast.reach(b[side+'UpperArm'],b[side+'LowerArm'],hand,start.lerp(goal,weight),V(x+sign*1.86,.79,z-.26));
     for(let side of ['Left','Right']){b[side+'UpperLeg'].rotation.x=-1.32*blend;b[side+'LowerLeg'].rotation.x=1.43*blend}
    }
   }
   if(h>2.32&&!job['clunk'+out]){job['clunk'+out]=true;sound(109,.21,.15,37);sound(870,.15,.12,0,true);if(!out)sound(38,3,.078,83)}
  }
 }
 return {get active(){return !!job},open,tick,key,skip,fadeIn,transfer,depart:k=>ride(k?'kantar':'leave'),exit:v=>ride(v?'valley':'home')}
})();
