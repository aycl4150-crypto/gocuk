'use strict';
const Bridge26=(()=>{
 let job,last,actors={},ready,ac;
 const veil=document.createElement('div');
 veil.style.cssText='position:fixed;inset:0;pointer-events:none;background:black;opacity:0;z-index:17';document.body.append(veil);
 function fadeIn(){veil.getAnimations().forEach(a=>a.cancel());veil.style.opacity=0;veil.animate([{opacity:1},{opacity:0}],{duration:810,easing:'ease-in-out'})}
 const smooth=x=>(x=clamp(x,0,1),x*x*(3-2*x)),mix=(a,b,t)=>a+(b-a)*t;
 const group=(parent,x=0,y=0,z=0)=>{let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
  const orb=new T.SphereGeometry(1,20,14),rock=new T.DodecahedronGeometry(1,1);rock.userData.batch27=orb.userData.batch27=true;
 function shape(p,m,x,y,z,w,h,d,geo=cube){let a=new T.Mesh(geo,m);a.position.set(x,y,z);a.scale.set(w,h,d);a.castShadow=a.receiveShadow=true;p.add(a);return a}
 const white=mat(0xe8dfcf),cloth=mat(0x426462,maps.plaster),paper=mat(0xf0e2bf),red=mat(0x893e2d),grey=mat(0x879692),brown=mat(0x855331,maps.timber),rust=mat(0xb38b6e,maps.tuff);
 const put=(p,o)=>(p.add(o),o),plank10=shape,egg=(p,m,...args)=>shape(p,m,...args,orb),cherry=red,linen=white;
 // Buildings and props are grouped before instancing. All coordinates are metres.
 const asphalt=mat(0x484646,maps.plaster),steel=mat(0x969e9f),pane=mat(0x203544),navy=mat(0x17385b),amber=new T.MeshBasicMaterial({color:0xffad32}),bulb=new T.MeshBasicMaterial({color:0xffedbd});
 const texts=new Map();
 function sign27(g,msg,x,y,z,w,h,color='#174241',yaw=0){
  let tag=color+msg,m=texts.get(tag);
  if(!m){m=painted(c=>{c.fillStyle=color;c.fillRect(0,0,768,144);c.strokeStyle='#eee3ca';c.lineWidth=5;c.strokeRect(7,7,754,130);c.fillStyle='#fff7db';c.font='bold 89px Arial';c.textAlign='center';c.fillText(msg,384,104,710)},768,144);m.emissiveMap=m.map;m.emissive.setScalar(.25);texts.set(tag,m)}
  let a=shape(g,m,x,y,z,w,h,.047);a.rotation.y=yaw;return a
 }
 function rods(g,m,a,b,r){return put(g,beam(m,V(...a),V(...b),r))}
 function van(g,x,z,kind){
  let a=group(g,x,0,z),fire=kind===1,pol=kind===2,w=pol?1.81:2.12,h=pol?1.52:2.48,l=fire?5.7:4.58,col=fire?red:white;
  let b=(m,...p)=>shape(a,m,...p);
  b(col,0,.69,0,w,.82,l);b(col,0,1.06+(h-1.06)/2,-.34,w-.09,h-1.06,l-.74);
  b(pane,0,(h+1.06)/2,l/2-.68,w-.23,(h-1.06)*.75,.06);
  b(iron,0,.36,l/2,w+.1,.15,.18);
  for(let i of [-1,1]){
   b(bulb,i*.66,.73,l/2,.32,.2,.06);b(pol?navy:red,i*w/2,.85,0,.045,.24,l);
   b(pane,i*(w/2-.04),(h+1.06)/2,l/2-1.41,.05,(h-1.06)*.73,1.23);
   if(fire){for(let k=0;k<9;k++)b(steel,i*w/2,1.11+k*.126,-1.15,.04,.102,2.79);b(steel,i*.39,h+.08,0,.09,.1,l)}
   else b(pane,i*w/2,(h+1.06)/2,-1,.05,(h-1.06)*.68,1.54);
   for(let j of [-1,1]){egg(a,tire11,i*w/2,.35,j*l*.31,.135,.36,.36);egg(a,steel,i*(w/2+.065),.35,j*l*.31,.09,.2,.2)}
   sign27(a,['AMBULANS','İTFAİYE','POLİS'][kind],i*(w/2+.04),.86,-.27,1.54,.28,pol?'#214581':'#a32b1d',i*PI/2);
   b(i>0?red:navy,.36*i,h+.09,.73,.66,.19,.31)
  }
  if(fire)for(let k=0;k<15;k++)b(steel,0,h+.1,k*.36-2.5,.82,.053,.044);
  sign27(a,['AMBULANS','İTFAİYE','POLİS'][kind],0,.76,l/2+.03,.92,.2,pol?'#214581':'#9c3022');
  batch(a);return a
 }
 function rescueSet(g){
  van(g,3.5,2,0).rotation.y=-.32;van(g,-4.15,4,1).rotation.y=.49;van(g,-1.9,7.8,2).rotation.y=1.18;
  for(let i=0;i<6;i++){let x=-3+i*1.46;shape(g,red,x,.28,6,.05,.57,.05);shape(g,white,x,.56,6,1.44,.068,.018)}
  for(let i=0;i<18;i++)shape(g,rust,10*sin(i*7),.51,12+cos(i)*2,3,2.8+2*sin(i),3,rock);
  for(let i=0;i<2;i++){shape(g,steel,-2+i*4,1.3,3.7,.04,2.6,.04);shape(g,bulb,-2+i*4,2.64,3.7,.49,.26,.14)}
 }
 function wardSet(g){
  let b=(...q)=>shape(g,...q);
  b(white,-1.03,.47,-1.34,.59,.87,.54);
  for(let i=0;i<3;i++){b(grey,-1.03,.29+.23*i,-1.06,.52,.206,.04);b(steel,-1.03,.29+.23*i,-1.02,.13,.019,.04)}
  b(cream,-1.03,1.14,-1.32,.54,.43,.4);b(iron,-1.09,1.14,-1.11,.366,.31,.02);
  const ekg=painted(c=>{c.fillStyle='#102627';c.fillRect(0,0,512,300);c.strokeStyle='#71e596';c.lineWidth=4;c.beginPath();for(let i=0;i<512;i++){let f=i%136;c.lineTo(i,165+7*sin(i*.12)+(f===45?-110:f===49?45:0))}c.stroke();c.fillStyle='#afffbd';c.font='36px monospace';c.fillText(' 84     II',9,60)},512,300);
  ekg.emissiveMap=ekg.map;ekg.emissive.setScalar(.76);b(ekg,-1.09,1.14,-1.094,.33,.26,.01);
  for(let i=0;i<3;i++)egg(g,teal,-.86,1+i*.105,-1.1,.032,.032,.028);
  let pipe=new T.CatmullRomCurve3([V(-1.13,1.68,-.84),V(-1.19,1.26,-.78),V(-.67,.73,-.55),V(-.29,.97,-.29)]);
  b(white,0,0,0,1,1,1,new T.TubeGeometry(pipe,32,.005,6));
  b(grey,0,1.62,-1.85,1.68,.18,.09);b(bulb,0,2.16,-1.82,1.18,.075,.14);
  for(let j=0;j<5;j++)egg(g,steel,-.6+j*.27,1.62,-1.79,.044,.044,.018);
  for(let i of [-1,1]){b(steel,i*.546,.92,.28,.031,.036,1.33);for(let j=0;j<6;j++)b(steel,i*.546,.756,-.36+j*.254,.018,.33,.018)}
  for(let i=0;i<6;i++)b(white,0,1.08+i*.005,.023+i*.022,1.02,.04,.05);
  sign27(g,'ÇOCUK  •  04',-2.3,2.34,-1.78,.74,.17);
  b(white,-1.51,1.48,-1.81,.36,.47,.02);
  for(let j=0;j<7;j++)b(steel,-1.51,1.63-j*.052,-1.792,.27,.009,.004);
  for(let i=0;i<9;i++)b(white,-1.6+i*.4,.01,.2,.004,.01,4.25);
 }
 function creekSet(){
  let bank=group(ravine),b=(...p)=>shape(bank,...p);
  const fleece=mat(0xf0ddbc,maps.plaster),nose=mat(0x302426),hooves=mat(0x292724);
  for(let [i,head] of flock.entries()){
   let body=head.parent;body.clear();head.clear();body.add(head);head.position.set(0,.625,.326);
   let wool=i%3===1?cream:fleece,m=i%2?nose:mat(0xb89777);
   egg(body,wool,0,.53,0,.256,.265,.46);egg(body,wool,0,.565,.284,.205,.222,.187);
   let tuft=group(body);
   for(let j=0;j<48;j++){let a=j*2.4,v=(j+.5)/24-1,r=Math.sqrt(1-v*v);shape(tuft,wool,.216*r*cos(a),.54+.218*r*sin(a),v*.414,.068,.071,.084,rock)}
   batch(tuft);egg(head,m,0,-.038,.086,.12,.16,.119);egg(head,m,0,-.134,.166,.086,.087,.102);egg(head,wool,0,.085,.046,.136,.073,.125);
   egg(body,wool,0,.48,-.42,.068,.132,.058);
   for(let j of [-1,1]){
    egg(head,m,j*.139,.023,.031,.103,.032,.062).rotation.z=-j*.47;
    egg(head,iron,j*.086,-.025,.166,.022,.02,.022);egg(head,white,j*.09,-.019,.185,.005,.005,.005);
    egg(head,hooves,j*.034,-.142,.256,.012,.008,.012);
    for(let k of [-1,1]){egg(body,wool,j*.137,.346,k*.238,.069,.138,.083);rods(body,m,[j*.137,.32,k*.25],[j*.137,.05,k*.263],.032);egg(body,hooves,j*.137,.044,k*.275,.043,.046,.066)}
   }
   batch(body)
  }
  let seed=381,rand=()=>((seed=seed*16807%2147483647)/2147483647),span=(a,b)=>mix(a,b,rand());
  const curve=z=>1.68*sin((z-24)*.128)*smooth((z-24)/10)*smooth((80-z)/9);
  const bed=new T.PlaneGeometry(76,112,152,224).rotateX(-PI/2),pos=bed.attributes.position,colors=[];
  for(let i=0;i<pos.count;i++){
   let z=pos.getZ(i)+56,x=pos.getX(i),u=abs(x-curve(z)),edge=smooth((u-2.38-.31*sin(z*.79))/1.3)*smooth((z-14)/4);
   let y=-.019+edge*(.036+.019*sin(x*3+z))+max(0,u-6.1)*(.31+.16*cos(z*.29+x));
   pos.setXYZ(i,x,y,z);colors.push(...new T.Color(0xffe5bd).lerp(new T.Color(0x959b52),edge).multiplyScalar(span(.8,1.09)).toArray())
  }
  paint(bed,colors);b(rust,0,-.37,-78,172,.61,158);
  for(let i=0;i<19;i++){let x=i%2?1:-1;b(rust,x*(16+6*sin(i)),0,-6*i,6,4+4*cos(i),8,rock)}
  let ground=new T.Mesh(bed,new T.MeshStandardMaterial({map:mud,vertexColors:true,bumpMap:mud,bumpScale:.055}));ground.receiveShadow=true;bank.add(ground);
  // Broken alluvial clay and gravel, confined to the meandering channel.
  let crack=painted(c=>{
   c.clearRect(0,0,512,512);let points=Array.from({length:123},()=>[rand()*512,rand()*512]);
   let pic=c.createImageData(512,512);
   for(let y=0;y<512;y++)for(let x=0;x<512;x++){
    let u=x+1.4*sin(y*.39)+.6*sin(x*.7+y),v=y+1.7*sin(x*.19),a=1e6,b=a;
    for(let p of points){let i=abs(p[0]-u),j=abs(p[1]-v),d=min(i,512-i)**2+min(j,512-j)**2;if(d<a){b=a;a=d}else if(d<b)b=d}
    let idx=4*(512*y+x);pic.data.set([86,51,29,clamp(1-(Math.sqrt(b)-Math.sqrt(a))/2.3,0,1)*span(34,138)],idx)
   }c.putImageData(pic,0,0)
  },512,512);crack.transparent=true;crack.depthWrite=false;crack.map.wrapS=crack.map.wrapT=T.RepeatWrapping;crack.map.repeat.set(1,22);
  let ribbon=new T.PlaneGeometry(4,64,4,128).rotateX(-PI/2),att=ribbon.attributes.position;
  for(let i=0;i<att.count;i++){let z=att.getZ(i)+47;att.setXYZ(i,att.getX(i)*(.89+.13*sin(.52*z))+curve(z),-.015,z)}
  let clay=new T.Mesh(ribbon,crack);clay.castShadow=false;bank.add(clay);
  let pebbles=[rust,grey,cream,stone],patch=new T.InstancedMesh(grass.geometry,fieldMat,5400),o=new T.Object3D();
  function grassAt(i,x,y,z,h){o.position.set(x,y+h*.43,z);o.rotation.set(0,rand()*6,0);o.scale.set(.49,h,1);o.updateMatrix();patch.setMatrixAt(i,o.matrix);patch.setColorAt(i,new T.Color().setHSL(span(.14,.22),.52,span(.26,.52)))}
  for(let i=0;i<5400;i++){
   let z=span(15,81),x=curve(z)+(i%2?1:-1)*span(3.24,6.18);
   if(Math.hypot(x+3.45,z-20)<1.05)x-=1.8;
   grassAt(i,x,.016,z,span(.15,.48));
   if(i<2300){let r=span(.014,.099),u=span(.28,3.15);b(pebbles[i%4],curve(z)+(i%2?1:-1)*u,-.014,z,r,r*.54,r*.8,blob).rotation.y=rand()*PI}
  }
  patch.receiveShadow=true;bank.add(patch);
  let pool=new T.MeshPhongMaterial({color:0x506356,specular:0xcbdadc,shininess:32});
  pool.onBeforeCompile=shader=>{
   shader.uniforms.clock30=breeze;
   shader.vertexShader='varying vec2 water30;\n'+shader.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
     vec4 wp30=vec4(transformed,1.);
     #ifdef USE_INSTANCING
      wp30=instanceMatrix*wp30;
     #endif
     water30=(modelMatrix*wp30).xz;`);
   shader.fragmentShader='varying vec2 water30; uniform float clock30;\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
     float a30=sin(dot(water30,vec2(16.,21.))-clock30*2.2);
     float b30=cos(dot(water30,vec2(-27.,12.))+clock30*1.61);
     normal=normalize(normal+mat3(viewMatrix)*vec3(.054*a30,0.,.037*b30));
     float rim30=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.63,.69),rim30*.57);
    `);
  };
  pool.customProgramCacheKey=()=> 'pool30';
  for(let [x,z] of [[3,19],[-3,24],[3.78,29],[-4,57],[2.6,75]]){
   egg(bank,pool,x,.019,z,.78,.012,1.17);egg(bank,pool,x+.29,.019,z+.73,.56,.012,.7);
   for(let j=0;j<26;j++){let a=rand()*6.28,r=span(.04,.17);b(pebbles[j%4],x+.79*cos(a),.012,z+1.17*sin(a),r,r*.55,r*.76,rock)}
  }
  creekBlocks.length=0;block27(-3.77,19.79,1.66,1.46);
  let mudShade=mat(0x665630);flock.forEach((h,i)=>{let [x,z,a]=[[3.12,17.72,0],[-3.1,22.74,0],[4.58,21.39,-.3],[-5,25,.6],[4.82,26,.3],[-4.8,17.1,.6]][i];h.parent.position.set(x,.028,z);h.parent.rotation.y=a;block27(x,z,.8,1.01);egg(bank,mudShade,x,.042,z,.32,.013,.52)});
  let crown=new T.InstancedMesh(foliage.geometry,leafMaterial,1180),n=0;
  shape(bank,bark,-3.94,1.72,19.61,1,1,1,stem);
  for(let j=0;j<10;j++){
   let a=j*2.4,x=-3.94+2.04*cos(a),z=19.61+2.04*sin(a),y=span(3.35,4.79);
   rods(bank,bark,[-3.94,2.1,19.61],[x,y,z],.115);
   for(let k=0;k<118;k++){
    o.position.set(x+span(-1.62,1.62),y+span(-.61,1.28),z+span(-1.64,1.64));o.rotation.set(rand()*3,rand()*6,rand()*3);o.scale.setScalar(span(.66,1.22));o.updateMatrix();crown.setMatrixAt(n,o.matrix);crown.setColorAt(n++,new T.Color().setHSL(span(.103,.22),.67,span(.24,.49)))
   }
  }
  crown.castShadow=true;bank.add(crown);
  b(rust,-3.5,.16,19.97,.53,.32,.51,rock);
  for(let j=0;j<50;j++){let z=span(27,89),x=(j%2?1:-1)*span(12,19);b(rust,x,.8,z,span(3,5),span(3,10),span(3,6),rock).rotation.z=span(-.48,.47)}
  batch(bank)
 }
 let awake28=0,point28=0;
 function graze28(t){
  flock.forEach((h,i)=>{
   let dip=smooth((sin(t*.81+i*2.38)+.86)/.77),body=h.parent;
   h.position.set(0,.63-.377*dip+.014*sin(5*t+i),.325+.135*dip);
   h.rotation.set(.13+1.04*dip+.046*sin(t*4+i),.18*sin(t*.7+i),.04*cos(t+i));
   body.rotation.x=.065*dip;body.rotation.z=.016*sin(2*t+i)
  })
 }
 function salPose28(a,t){
  let {b,obj,p}=a,l=1-awake28;
  a.expression.z=Math.max(l,a.expression.z);obj.position.y=-.436*l;obj.position.z=.18*l;
  b.Spine.rotation.x=.09+.25*l+.15*sin(PI*l);b.Head.rotation.x=.49*l+.035*sin(t*1.75);
  b.Head.rotation.y=.11*sin(t*.74)-.24*point28;
  for(let k of ['Left','Right']){
   b[k+'UpperLeg'].rotation.x=-1.48*l;b[k+'LowerLeg'].rotation.x=1.44*l;
   b[k+'UpperArm'].rotation.x=-.5*l;b[k+'LowerArm'].rotation.x=-.38-.37*l
  }
  reach27(a,'Left',p.localToWorld(V(.29,1.18-.39*l,.27)));
  if(!a.finger){
   let f=a.finger=group(p);egg(f,flesh28,0,0,.038,.042,.027,.055);
   egg(f,flesh28,-.019,.012,.113,.01,.01,.059);
   for(let i=0;i<3;i++)egg(f,flesh28,i*.016,-.013,.084,.011,.018,.021)
  }
  a.finger.visible=point28>.02;b.RightHand.scale.setScalar(point28>.02?.2:1);
  if(a.finger.visible){
   let target=p.localToWorld(V(-.258,.87+.536*point28,.14+.55*point28));
   reach27(a,'Right',target);a.finger.position.copy(p.worldToLocal(b.RightHand.getWorldPosition(V())));a.finger.lookAt(2.8,1.3,80)
  }
 }
 function wake28(){
  start((t,dt)=>{
   awake28=smooth((t-1.4)/2.1);graze28(time+t);
   line('KURU DERE',t<2?'Alperen':'Salih',t<2?'Salih amca… Sesimi duyuyor musun?':'Ha… Dalmışım. Kim o?');
   lens(-1.67,1.36+.28*awake28,21.58,-3.45,1.02+.38*awake28,20,42);
   GocukCast.render(cam);if(t>4.4)skip()
  },()=>{awake28=1;salihIntro()})
 }
 function trail28(back,t,origin){
  let pt=back?[[origin.x,origin.z],[1.12,74],[-1.02,59],[.72,40],[0,23],[.27,15],[.28,12.13]]:
   [[origin.x,origin.z],[-1.46,22],[.72,40],[-1.02,59],[1.12,74],[2.8,78]];
  let duration=back?41:37;
  let actorP=path27(scene,'a',pt,t/duration,back?PI/2:0,t);
  let {x,z}=actorP.position,dir=back?-1:1;
  if(t<11)lens(x+1.08,1.72,z-dir*3.24,x,1.12,z+dir*1.6,52);
  else if(t<22)lens(-4.52,2.22,z+dir*2.7,x,.99,z,38);
  else if(t<duration-5)lens(x-1.3,2.23,z-dir*4.37,x,1.25,z+dir*2.9,52);
  else if(back)lens(-2.46,1.72,9.07,1.1,1.08,z,60);
  else lens(x+.74,1.64,z-2.28,2.8,1.3,80.78,53);
  graze28(time+t);sky.position.copy(cam.position);GocukCast.render(cam)
 }
 function toArch28(){
  dialogue=false;$('lines').hidden=true;let origin=user.clone(),ok=!!actors.a;
  start((t,dt)=>{
   if(!ok){job.time=0;return}
   if(t<7){
    point28=smooth(t/1.35);shepherd.rotation.y=.79-.73*point28;
    line('KURU DERE','Salih','Şu ilerdeki iki kemer var ya… Soldakini ördüler. Dedenin işareti orada.');
    if(t<2.5)lens(-1.52,1.57,21.37,-3.44,1.32,20.52,46);
    else {let q=smooth((t-2.54)/3.83);lens(-2.98,1.64+.51*q,19.26,.4+2.4*q,1.48,80.8,56-50*q)}
    graze28(time+t);sky.position.copy(cam.position);GocukCast.render(cam)
   }else{
    point28=0;line('KURU DERE','','');trail28(false,t-7,origin)
   }
   veil.style.opacity=smooth((t-6.4)/.58)*(1-smooth((t-7)/.65));if(t>44)skip()
  },()=>{point28=0;shepherd.rotation.y=.79;recordStage(2);user.set(2.8,0,78);yaw=PI;pitch=-.12;begin()});
  let token=job;prepare().then(()=>ok=true).catch(()=>{if(job===token)skip()})
 }
 function block27(x,z,w,d){creekBlocks.push([x-w/2,x+w/2,z-d/2,z+d/2])}
 function workshop(g,x,z,title,angle=0){
  let m=group(g,x,0,z);m.rotation.y=angle;
  const b=(...p)=>shape(m,...p);
  b(plaster,0,2.76,-4,12,5.52,8);b(steel,0,5.5,-4,12.4,.2,8.7);
  b(iron,0,1.85,.04,7.75,3.7,.12);
  for(let i=0;i<14;i++)b(grey,0,.14+i*.26,.13,7.62,.224,.08);
  for(let i of [-1,1]){b(pane,i*4.85,2.05,.14,1.44,1.41,.07);b(steel,i*4.85,2.05,.2,.046,1.42,.03)}
  sign27(m,title,0,4.54,.08,10,1.04,'#743224');batch(m)
 }
 const traffic27=new WeakMap();
 function traffic(g,x){
  let cars=[];
  for(let i=0;i<4;i++){
   let car=group(g),coat=[grey,cream,navy,red][i];cars.push(car);
   shape(car,coat,0,.59,0,1.8,.54,4.3);
   shape(car,pane,0,1.14,.1,1.62,.58,2.32);shape(car,coat,0,1.45,.11,1.7,.065,2.43);
   for(let j of [-1,1]){
    shape(car,bulb,.63*j,.68,-2.16,.37,.18,.05);
    shape(car,red,.63*j,.68,2.16,.37,.18,.05);
    for(let k of [-1,1])egg(car,tire11,.84*j,.34,k*1.44,.16,.34,.34)
   }
   batch(car);car.position.x=x+(i<3?-8.12:-3.45);car.rotation.y=i<3?PI:0
  }
  traffic27.set(g,cars)
 }
 function driveBy(g,h){
  traffic27.get(g)?.forEach((o,i)=>o.position.z=i===3?111-h*15:-70+(h*(15+i*1.76)+i*111)%390)
 }
 function road27(parent,kind){
  let g=group(parent),b=(...p)=>shape(g,...p),city=kind==='city',end=kind==='industry',tx=end?-34:0;
  b(asphalt,tx-3,-.083,-80,city?11:19,.164,1040);
  if(!city){
   let sage=mat(0x757c42,maps.plaster),olive=mat(0x465634);
   b(sage,tx,-.204,-378,490,.35,465);
   for(let j=0;j<89;j++){
    let z=-6*j;
    b(white,tx+1.91,.012,z,.12,.016,6);
    for(let i of [-1,1]){
     let x=tx+(i===1?3.76:-11.64);
     b(steel,x,.57,z,.135,.24,6);b(steel,x,.31,z,.087,.61,.096);
     b(white,x-i*.072,.64,z,.04,.082,.25);
     b(olive,x+i*(3+sin(j)*.86),.1,z,1.8,.65+.52*sin(j*3),3.8,rock);
     if(j%2){let u=x+i*(9+5*sin(j*5));b(wood,u,1.9,z,.19,4,.19);b(sage,u,3.1,z,1.49,2.53+.6*sin(j),1.4,rock)}
     if(j%5===0)b(rust,x+32*i,0,z,17,9+5*cos(j),28,rock)
    }
   }
  }
  for(let i=city?-20:-83;i<78;i++){
   let z=-56+i*6;b(white,tx-1.8,.006,z,.116,.012,3);
   if(!city){b(white,tx-9,.006,z,.116,.012,3);b(steel,tx-5.6,.29,z,.36,.58,6)}
   if(i%3===0){b(steel,tx-5.6,3.16,z,.081,6.32,.081);b(steel,tx-4.68,6.3,z,2,.088,.093);b(bulb,tx-3.73,6.2,z,.56,.1,.3)}
  }
  if(city){
   b(asphalt,-2,-.25,110,160,.3,530);for(let j=-5;j<17;j++)for(let side of [-1,1]){
    let x=side*9.4-1.3,z=110-j*12;
    b([plaster,cream,grey][(j+(side+1)+30)%3],x,6,z,6.7,12+2*sin(j),11.75);
    b(steel,x-side*4,.11,z,1.6,.22,12);
    for(let k=0;k<3;k++)for(let q=0;q<4;q++){
     b((k+j+q)%5?pane:bulb,x-3.38*side,1.38+q*2.83,z-3.41+k*3.39,.1,1.63,1.78);
     b(white,x-3.5*side,.56+q*2.83,z-3.41+k*3.39,.3,.12,2.08)
    }
    if(j===0||j===3)sign27(g,j?'BÜFE':'GÜNEŞ APT.',x-side*3.55,2.7,z,4,.64,'#6c4532',-side*PI/2)
   }
   for(let i=0;i<4;i++){b(wood,4.61,1.86,78-i*18,.16,3.72,.17);b(teal,4.61,3.6,78-i*18,1.38,1.76,1.51,rock)}
  }else{
   traffic(parent,tx);b(mat(0x918562,maps.tuff),0,-.27,150,410,.34,600);
   b(white,tx+1.91,.012,214,.119,.016,344);
   for(let j=0;j<49;j++)for(let sign of [-1,1]){
    let z=8*j-27,x=tx+(end&&sign>0?24:0)+sign*(55+11*sin(j));
    b(rust,x,0,z,12,5+5*sin(j*2),14,rock);
    if(z>115){b(wood,tx+sign*14,1.27,z,.19,2.54,.19);b(teal,tx+sign*14,2.83,z,1.4,2,1.36,rock)}
   }
   b(asphalt,end?-10:14,-.047,36,end?37:29,.091,80);
   sign27(g,end?'SANAYİ   ↗':'DİNLENME TESİSİ   ↗',tx+4,3.9,101,6.5,1.15,'#275284');b(steel,tx+6.5,1.95,101,.11,3.9,.12);
   if(end){
    for(let i=0;i<5;i++)workshop(g,12,55-i*13,['YILDIZ MAKİNA','OTO ELEKTRİK','KAYNAK','TORNA','LASTİK'][i],-PI/2);
    for(let i=0;i<3;i++)workshop(g,-19,40-i*14,['DEMİR TİCARET','DİZEL SERVİS','EGZOZ'][i],PI/2);
    for(let i of [-12,3])b(steel,i,3.45,48,.26,6.9,.25);
    sign27(g,'AKÇEÖREN   SANAYİ   SİTESİ',-4.5,6.53,48,15.6,1.32);
    b(asphalt,0,-.045,1,17,.1,13);b(steel,0,3.69,-1,13.8,.19,9.2);
    for(let i=0;i<12;i++)b(steel,0,3.81,-5+i*.71,13.7,.1,.065);
    for(let i of [-1,1]){b(steel,i*1.33,.2,6,.17,.29,4.38);b(bulb,i*3.2,3.34,.13,1.66,.09,.23)}
   }else{
    b(plaster,24,2.3,24,7,4.6,25);b(red,23.6,4.65,24,9,.3,26);
    for(let i=0;i<6;i++){b(pane,20.42,1.84,14.5+3.8*i,.09,2.46,3.54);b(white,20.37,1.1,14.5+3.8*i,.09,.07,3.54)}
    sign27(g,'BOZKIR    •    ÇAY  EVİ',20.23,3.89,24,12,1.16,'#92341f',-PI/2);
    b(wood,20.02,.57,23,.82,1.14,3);b(steel,19.96,1.15,23,1,.06,3.3);
    for(let j=0;j<7;j++)b(white,11,.014,15+j*4,5,.024,.11);
    for(let i=0;i<5;i++){b(wood,17,.47,12+i*5,1.2,.93,1.3);b(cream,17,.97,12+i*5,1.33,.08,1.46)}
   }
  }
  batch(g);return g
 }

 const atlas=new T.TextureLoader().load(atlas27);atlas.flipY=false;atlas.colorSpace=T.SRGBColorSpace;
 function costume(a,key){
  const [id,shirt,vest,cap,title]=({
   sal:[0,0x898762,0x67412b,0x413428,'Salih'],doc:[1,0xedece4,0xe6ebe5,0,'Doktor'],
   aid:[2,0xdfddd0,0xe59136,0,'Sağlık görevlisi'],fire:[3,0x333333,0x373b39,0xf4b332,'İtfaiyeci'],cop:[2,0x7596b1,0x1b3452,0x162a45,'Polis']
  })[key];
  a.actor=title;
  a.obj.traverse(o=>{
   if(!o.isSkinnedMesh)return;
   let m=o.material,name=m.name;
   if(name==='Face'){
    let g=o.geometry=o.geometry.clone(),uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++){
     let x=uv.getX(i),y=uv.getY(i);
     uv.setXY(i,(id%2+.51+(x-.5)*(id===0?1.12:1.01))/2,(Math.floor(id/2)+y*.99)/2)
    }
    m.map=atlas;
    let compile=m.onBeforeCompile;m.onBeforeCompile=(shader,r)=>{compile(shader,r);
     let xx=(id%2+.51)*887,yy=Math.floor(id/2)*887;
     shader.uniforms.atlas20.value.set(1774,1774,xx,yy+[640,614,607,596][id]);
     shader.uniforms.eyes20.value.set(yy+[365,390,360,354][id],102,85)
    }
   }else if(name==='FlatCap'){o.visible=!!cap;o.material=mat(cap)}
   else if(name==='Cloth'||name==='Tweed'||name==='Rib'){o.material=mat(name==='Cloth'?shirt:vest,maps.plaster)}
  });
  let chest=a.b.Chest,head=a.b.Head;
  if(key==='sal'){
   let scarf=mat(0x922f1b,maps.plaster);
   egg(chest,scarf,0,.128,.025,.123,.044,.118);
   shape(chest,scarf,-.049,.073,.126,.062,.125,.017).rotation.z=-.24;
   a.staff=group(a.p);rods(a.staff,wood,[.31,0,.32],[.28,1.29,.27],.019);
   egg(a.staff,brass,.28,1.29,.27,.023,.024,.021)
  }else{
   let plate=group(chest,0,.02,.15);
   shape(plate,white,.068,.014,.006,.069,.046,.01);
   if(key==='cop'||key==='fire')shape(plate,brass,.068,.014,.012,.03,.03,.009);
   else{shape(plate,red,.068,.014,.013,.033,.009,.004);shape(plate,red,.068,.014,.014,.009,.033,.004)}
   if(key==='fire'||key==='aid')shape(chest,cream,0,-.075,0,.366,.043,.306);
   if(key==='fire'){egg(head,mat(0xe0a641),0,.109,0,.124,.113,.136);egg(head,cream,0,.08,.01,.147,.017,.155)}
   if(key==='doc'){
    let tube=new T.CatmullRomCurve3([V(-.088,.154,.038),V(-.083,.034,.152),V(-.037,-.044,.169),V(.026,.025,.15),V(.094,.15,.044)]);
    shape(chest,iron,0,0,0,1,1,1,new T.TubeGeometry(tube,22,.005,7));
    egg(chest,steel,-.037,-.044,.169,.02,.02,.008)
   }
  }
 }
 async function setup27(){
  creekSet();road27(depot,'industry');mail.visible=false;
  let a=await GocukCast.attach(shepherd,'Tamer_1989','walk',1.7);costume(a,'sal');shepherd.rotation.y=.79;
  a.shepherd=true;shepherd.userData.pose28=t=>salPose28(a,t);
 }
 function reach27(a,side,target){
  let b=a.b,x=side==='Left'?1:-1;
  GocukCast.reach(b[side+'UpperArm'],b[side+'LowerArm'],b[side+'Hand'],target,a.p.localToWorld(V(.34*x,.87,.07)))
 }
 function rescue27(s,h,n){
  let bend=smooth((h-20)/4),lift=smooth((h-33)/3.6),carry=smooth((h-38)/9),z=.43+carry*2.2,y=.145+.62*lift;
  let p=actor(s,'grand',-1.03,0,-.51,1.28,h,'lean');
  actors.grand.b.Head.rotation.y+=.27*sin(h*.44);actors.grand.b.RightLowerArm.rotation.x=-.83;
  actor(s,'cop',-2.49,0,5.63,-2.62,h);actor(s,'fire',1.22,0,-.85,3.01,h,'lean');
  let run=smooth((h-37.5)/3.8);actor(s,'mom',-3.35+2.19*run,0,3.74-.96*run,2.18-run*.79,h,run<1?'walk':'lean');
  actor(s,'kid',0,y+.145,z+.67,0,h,'bed');
  let k=actors.kid;k.b.LeftLowerArm.rotation.x=k.b.RightLowerArm.rotation.x=-.08;
  if(!job.cot){
   let c=job.cot=group(s);c.name='cot26';
   shape(c,white,0,0,0,.667,.109,1.76);
   for(let i of [-1,1]){
    shape(c,steel,i*.331,0,0,.042,.049,2.05);
    shape(c,steel,i*.327,.13,0,.024,.035,1.19);
    for(let j of [-1,1])shape(c,steel,i*.328,.067,.58*j,.019,.13,.019)
    shape(c,navy,0,.243,.29*i,.49,.022,.077);
   }
   egg(c,white,0,.074,-.623,.285,.08,.22);
  }
  job.cot.position.set(0,y,z);
  for(let [key,sign] of [['doc',-1],['aid',1]]){
   let crouch=(1-lift)*(.74+.26*bend);
   let pp=actor(s,key,0,-.47*crouch,z+sign*1.23,sign===1?PI:0,h,carry>0&&carry<1?'walk':'');
   let a=actors[key],b=a.b;
   b.Spine.rotation.x=.22+.55*crouch;b.Head.rotation.x=.26;
   if(crouch>0)for(let side of ['Left','Right']){
    let i=side==='Left'?1:-1;
    GocukCast.reach(b[side+'UpperLeg'],b[side+'LowerLeg'],b[side+'Foot'],V(i*.15,.083,pp.position.z+sign*.11),V(i*.21,.45,pp.position.z-sign*.52))
   }
   for(let side of ['Left','Right']){
    let i=side==='Left'?1:-1,touch=key==='doc'&&i===1?1-smooth((h-30)/2):0;
    reach27(a,side,V(-sign*i*(.33-.21*touch),y+.036+.22*touch,z+sign*(.97-.32*touch)))
   }
  }
  if(n===0)lens(-3.06+.075*h,.58,2.48,-1.72,.21,1.41);
  else if(h<18)lens(2.07,1.49,2.48,-.48,.87,-.1,45);
  else if(h<32)lens(.25,.48,.16,-.47,1.07,-.83,75);
  else if(h<38)lens(-2.22,1.05+.6*lift,1.34,0,y+.33,z,51);
  else if(n===2)lens(1.65,1.94,5.12+.72*carry,0,1.02,z+.21,57);
  else lens(-2.06,1.81,-.1,-.31,1.39,3.13,53);
  veil.style.opacity=1-smooth(h/3.2);
 }

 let city27,rest27,table27;
 const wink27=[-1,1].map(z=>shape(sedan,amber,.84,.67,2.168*z,.11,.145,.038));
 wink27.forEach(m=>m.visible=false);
 function seat27(k,seat,t){
  let rear=seat===2,d=seat===0;
  let p=actor(sedan,k,d?-.406:.406,-.245,.08,PI,t);
  const a=actors[k],b=a.b;
  a.shade.visible=false;
  if(rear){
   p.position.set(.558,.939+.005*sin(t*1.7),.876);p.rotation.set(.02,PI,1.53,"ZXY");
   a.obj.scale.setScalar(.824);b.Head.rotation.x=.24;b.Head.rotation.y=-.78;b.Spine.rotation.x=.18;
   b.Chest.rotation.y=-.14;a.expression.z=1;
   for(let side of ['Left','Right']){let l=side==='Left';b[side+'UpperLeg'].rotation.x=l?-.96:-.74;b[side+'LowerLeg'].rotation.x=l?1.53:1.2;b[side+'UpperArm'].rotation.x=l?-.63:-.19;b[side+'LowerArm'].rotation.x=l?-1.14:-1.02}
  }else{
   a.obj.scale.setScalar(.904);
   for(let side of ['Left','Right']){
    b[side+'UpperLeg'].rotation.x=-1.63;b[side+'LowerLeg'].rotation.x=1.21;
    if(d)reach27(a,side,sedan.localToWorld(V(-.406+(side==='Left'?-.154:.154),1.047,-.519)));
    else {b[side+'UpperArm'].rotation.x=-.29;b[side+'LowerArm'].rotation.x=-1.04}
   }
  }
 }
 function door27(root,k,seat,time,out){
  let side=seat===0?-1:1,rear=seat===2,d=rear?rear27:doors26[seat],q=smooth((time-.63)/1.22),blend=out?1-q:q;
  let open=smooth(time/.68)*(1-smooth((time-1.86)/.79));
  d.rotation.y=side*open*1.19;
  if(blend>.83){
   seat27(k,seat,time);
   if(rear){
    let a=actors[k],q=smooth((time-1.54)/1.48),f=out?1-smooth(time/1.59):q;
    a.p.rotation.z=1.53*f;a.p.position.x=mix(.435,.558,f);
    a.p.position.y=mix(.036,.939,f)-.141*sin(PI*f);
    a.b.Spine.rotation.x=.18+.29*(1-f);
    for(let side of ['Left','Right']){
     let b=a.b;b[side+'UpperLeg'].rotation.x=mix(-1.48,b[side+'UpperLeg'].rotation.x,f);
    }
    a.expression.z=out?0:f;
   }
   return
  }
  let pos=sedan.localToWorld(V(side*(1.62-blend*1.19),-.33*blend,rear?.92:0));
  let p=actor(root,k,...pos.toArray(),sedan.rotation.y-side*(PI/2+1.57*blend),time);
  let a=actors[k],b=a.b;b.Spine.rotation.x=.46*open;b.Head.rotation.x=.22*open;
  for(let nm of ['Left','Right']){b[nm+'UpperLeg'].rotation.x=-1.51*blend;b[nm+'LowerLeg'].rotation.x=1.31*blend}
  let arm=side===1?'Right':'Left',hand=b[arm+'Hand'].getWorldPosition(V());
  reach27(a,arm,hand.lerp(d.localToWorld(V(.04*side,.79,rear?.68:.98)),open*(1-smooth(blend/.56))))
 }
 function path27(root,k,pts,f,angle,t){
  let a=0,len=pts.slice(1).map(([x,z],i)=>Math.hypot(x-pts[i][0],z-pts[i][1])),dist=clamp(f,0,1)*len.reduce((v,x)=>v+x,0);
  while(a<len.length-1&&dist>len[a])dist-=len[a++];
  let [x,z]=pts[a],[u,v]=pts[a+1],p=dist/len[a];
  const turn=(from,to,w)=>from+Math.atan2(sin(to-from),cos(to-from))*w;
  const bearing=i=>Math.atan2(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);
  let yaw=bearing(a),r=min(.42,len[a]*.45);
  if(a&&dist<r)yaw=turn(bearing(a-1),yaw,.5+.5*smooth(dist/r));
  if(len[a]-dist<r){
   const last=a===len.length-1;
   yaw=turn(yaw,last?angle:bearing(a+1),(last?1:.5)*smooth(1-(len[a]-dist)/r))
  }
  return actor(root,k,mix(x,u,p),0,mix(z,v,p),yaw,t,f>0&&f<1?'walk':'')
 }
 function roadSet(kind){
  let s=new T.Scene(),city=kind==='city';s.fog=new T.FogExp2(city?0x766e76:0xe6d3bf,city?.021:.0105);
  s.background=s.fog.color;let key=new T.DirectionalLight(city?0xffba75:0xffdbac,city?1.51:3.18);key.position.set(21,25,16);
  s.add(key,new T.HemisphereLight(city?0xb1c7fa:0xe3efff,0xc8a480,city?1.08:1.65));
  road27(s,kind);
  if(city){
   let light=new T.PointLight(0xffbb6b,18,13);light.position.set(2,4,110);s.add(light);
   let door=group(s,4.68,0,110);shape(door,brown,0,1.19,0,.14,2.38,2.19);shape(door,brass,-.1,1,.57,.12,.08,.18)
  }
  return s
 }
 function localLens(pos,to,angle){lens(...sedan.localToWorld(V(...pos)).toArray(),...sedan.localToWorld(V(...to)).toArray(),angle)}
 function steer27(x,z,angle,v,dt,blink=false){
  sedan.position.set(x,.003*sin(v*3),z);sedan.rotation.y=angle;
  wheels.forEach(w=>w.rotation.x-=dt*v/.32);wink27.forEach(m=>m.visible=blink&&Math.floor(job.time*2.9)%2===0);
  if(blink&&job.beat!==Math.floor(job.time*2.9)){job.beat=Math.floor(job.time*2.9);sound(711,.06,.026,105)}
 }
 function teaSet(s){
  let rack=group(s),cups=[],smokes=[],flame=new T.PointLight(0xff8822,0,.49);
  rack.add(flame);
  let lighter=shape(rack,red,0,0,0,.023,.064,.014);shape(lighter,steel,0,.46,0,1,.19,1);
  for(let i of [0,1]){
   let cup=group(rack),cig=group(rack);
   let lathe=new T.LatheGeometry([[0,0],[.03,0],[.034,.028],[.026,.063],[.034,.095],[.036,.103]].map(a=>new T.Vector2(...a)),20);
   let glass=new T.MeshPhongMaterial({color:0xffefcc,transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false});
   shape(cup,glass,0,0,0,1,1,1,lathe);
   let plate=egg(rack,white,0,-.005,0,.071,.009,.071);let tea=shape(cup,mat(0x8d310b),0,.006,0,.96,.86,.96,lathe);
   egg(cup,mat(0x832505),0,.092,0,.031,.003,.031);
   let tip=egg(cig,amber,0,0,.067,.005,.005,.005);
   rods(cig,white,[0,0,-.015],[0,0,.067],.0046);rods(cig,brown,[0,0,-.034],[0,0,-.015],.0047);
   let puff=group(rack),mist=new T.MeshBasicMaterial({color:0xece9dd,transparent:true,opacity:.09,depthWrite:false});
   for(let j=0;j<8;j++)egg(puff,mist,.014*sin(j*1.7),j*.025,0,.008+j*.002,.024,.012);
   cups.push({cup,tea,plate});smokes.push({cig,tip,puff})
  }
  return {rack,cups,smokes,lighter,flame}
 }
 const flesh28=mat(0xc08b6a);
 function grip28(a,side,pt,kind){
  // Model hands are rigid. Substitute a curled grasp at the wrist during contact.
  let right=side==='Right',sg=right?-1:1,w=a.b[side+'Hand'],p=a.p;
  let offset=V(sg*.049,-.033,-.109).applyQuaternion(p.quaternion);
  let goal=pt.clone().add(offset);
  reach27(a,side,goal);w.scale.setScalar(.12);
  let root=a[kind+side];
  if(!root){
   root=a[kind+side]=group(p);(a.grips??=[]).push(root);
   egg(root,flesh28,sg*.048,-.014,-.055,.026,.041,.068).rotation.x=-.27;
   for(let j=0;j<4;j++){
    let y=.024-j*.017,x=sg*.047,z=kind==='pinch'&&j<2?.015:-.008;
    let chain=[V(x,y,-.044),V(x,y,z),V(x*.59,y,z+.031),V(kind==='pinch'&&j<2?-.014*sg:.002*sg,y,z+.035)];
    if(kind==='pinch'&&j<2)chain=[V(x,y,-.044),V(.023*sg,y,-.018),V(-.008*sg,y,.002),V(-.029*sg,y,.012)];
    shape(root,flesh28,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3(chain),9,.009,6));
    egg(root,flesh28,...chain[3].toArray(),.009,.009,.009)
   }
   shape(root,flesh28,0,0,0,1,1,1,new T.TubeGeometry(new T.CatmullRomCurve3([V(.044*sg,.003,-.07),V(0,.021,-.053),V(-.032*sg,.014,-.017)]),9,.013,7))
  }
  root.visible=true;let pos=w.getWorldPosition(V()).sub(offset);root.position.copy(p.worldToLocal(pos.clone()));return pos
 }
 function tea27(s,t){
  let dt=clamp(job.time-(job.teaClock29??job.time),0,.15);job.teaClock29=job.time;
  const blendDraw29=(a,b)=>mix(a,b,1-Math.exp(-dt*9));
  let {rack,cups,smokes,lighter,flame}=table27; rack.visible=t>=3&&t<=63;
  if(t<3){door27(s,'a',1,t,true);door27(s,'c',0,t,true);lens(14,1.58,27,10,1,24,54);return}
  let back=t-63;
  if(back>=0){
   if(back<7){
    path27(s,'c',[[16.27,21.4],[14,21.1],[12,21.32],[11.62,24.92]],-0+back/5.7,-PI/2,t);
    path27(s,'a',[[16.27,22.58],[13.4,21.25],[8.35,21.25],[8.38,24]],back/7,PI/2,t);
    lens(13.7,2.02,29.1,12,1,23,60)
   }else{
    door27(s,'c',2,back-7,false);door27(s,'a',0,back-7,false);
    if(back>10)localLens([.042,1.3,.54],[-.51,.973,.88],65);else lens(13.73,1.61,26.81,10,1,24,52)
   }
   return
  }
  let p=path27(s,'a',[[11.62,24],[14,23],[16.27,22.58]],(t-3)/4.2,PI,t);
  let c=t<12?path27(s,'c',[[8.38,24],[8.32,21.05],[13,20.61],[19.37,22.87]],(t-3)/8.9,PI/2,t):
    path27(s,'c',[[19.37,22.87],[18.2,21.3],[16.27,21.4]],(t-12)/3.7,0,t);
  for(let i of [0,1]){
   let a=actors[i?'c':'a'],{cup,tea,plate}=cups[i],{cig,tip,puff}=smokes[i],sg=i?1:-1;
   let mouth=a.b.Head.getWorldPosition(V()).add(V(0,.054,.119).applyQuaternion(a.p.quaternion));
   let sip=smooth((cos((t-33-i*3)*.55)-.38)/.57)*smooth(t-30)*smooth(58-t);
   // Leave the glass on the table while answering a question.
   if($('choices').childElementCount)sip=0;
   cup.visible=plate.visible=t>=12;
   let base=V(16.51,1.025,i?21.79:22.29);
   if(t>=12&&t<16.9){
    let owner=actors.c,side=i?'Left':'Right',pt=owner.p.localToWorld(V(i?.19:-.19,1.13,.31));
    pt.lerp(base.clone().add(V(0,.058,0)),smooth((t-15.55)/1.35));
    base=grip28(owner,side,pt,'glass').add(V(0,-.058,0))
   }
   plate.position.copy(base);cup.position.copy(base);cup.rotation.x=0;
   if(sip>.001){
    let pt=base.clone().add(V(0,.054,0)).lerp(mouth.clone().add(V(0,-.049,sg*.034)),sip);
    cup.position.copy(grip28(a,'Left',pt,'glass')).add(V(0,-.054,sg*.028*sip));cup.rotation.x=-sg*.51*sip
   }
   tea.scale.y=max(.04,.86*(1-smooth((t-30)/28)));cup.children[2].position.y=.006+tea.scale.y*.1;
   let smoke=t>(i?22:8)&&t<59,on=t>(i?27:9.5);
   cig.visible=smoke;puff.visible=smoke&&on;tip.visible=on;
   if(smoke){
    let draw=max(1-smooth(t-(i?28:10)),smooth((sin(.56*t+i*3)-.53)/.41));
    draw*=1-smooth(sip*4);
    if(t>29&&$('speaker').textContent===(i?'Çınar':'Alperen'))draw=0;
    a.draw29=blendDraw29(a.draw29??draw,draw);
    let pt=a.p.localToWorld(V(-.19,1.14,.29)).lerp(mouth.clone().add(V(0,-.012,.036*sg)),a.draw29);
    cig.position.copy(grip28(a,'Right',pt,'pinch')).y+=.015;
    cig.rotation.y=i?0:PI;
    puff.position.copy(tip.getWorldPosition(V()));puff.position.x+=.017*sin(4*t);puff.scale.y=.62+.24*cos(2*t)
   }
  }
  let spark=t>8&&t<10.5||t>25.67&&t<28;
  lighter.visible=spark||t>=22&&t<=25.67;
  if(lighter.visible){
   let a=t<24?actors.a:actors.c;
   let pt=smokes[t<15?0:1].tip.getWorldPosition(V());pt.y-=.057;
   if(t>=22){
    let handoff=V(16.18,1.24,21.99);
    if(t<24)pt=actors.a.p.localToWorld(V(.18,1.04,.22)).lerp(handoff,smooth((t-22)/1.55));
    else pt=handoff.lerp(pt,smooth((t-24.35)/1.36));
   }
   if(t>23.5&&t<24)reach27(actors.c,'Left',pt);
   lighter.position.copy(grip28(a,'Left',pt,'lighter'));flame.position.copy(lighter.position).y+=.055
  }
  flame.intensity=spark?.23+.05*sin(t*43):0;
  if(t<7)lens(11.9,2.28,28.6,14,1,22,59);
  else if(t<11)lens(15.45,1.61,21.71,16.27,1.47,22.58,32);
  else if(t<17)lens(15.15,1.44,20.45,18,1.15,22,49);
  else if(t>23&&t<29)lens(15.26,1.49,22.126,16.27,1.48,21.58,37);
  else if(t>29&&t<57&&$('speaker').textContent==='Alperen')lens(15.58,1.54,21.61,16.27,1.48,22.58,36);
  else if(t>29&&t<57&&$('speaker').textContent==='Çınar')lens(15.52,1.54,22.45,16.27,1.48,21.4,36);
  else lens(14.02,1.54,22,16.27,1.32,22,48)
 }
 function tripScript(add){
  add(15,8,'Çınar','Bagaj tamam. Sen kapıyı çektin mi?');
  add(15,5,'Alperen','İki kere kontrol ettim. Annem hâlâ camda.');
  add(15,5,'Çınar','Dün telefonda “Sabah vazgeçerse zorlamayın” dedi.',[['Korktuğunu söyle','Köye girdiğimde çocukluğuma dönerim diye korkuyorum.'],['Anneni sor','Annem sana başka ne söyledi?','Yol boyunca uyusun, dedi. Bir de varınca ara.']]);
  add(15,5,'Alperen','');add(15,5,'Çınar','İstersen yolun sonuna kadar konuşuruz. İstersen uyu.');
  add(18,3);add(19,8);add(19,5,'Çınar','Alperen… Uyan, mola veriyoruz.');add(19,4,'Alperen','Neredeyiz biz?');
  add(20,7,'Çınar','Bolu’yu geçtik. Ben iki çay alıp geleyim.');
  add(20,9);add(20,5,'Çınar','Al bakalım. Açık, şekersiz.');add(20,5,'Çınar','Çakmağını versene. Benimki yine arabada kalmış.');
  add(20,5,'Alperen','Tut. Rüzgârı arkana al.');
  add(20,5,'Çınar','Uyurken birine seslendin. Sorabilir miyim?', [['Kardeşimi anlat','Yücel. Ben nereye gitsem peşimden gelirdi.','Ne oynardınız en çok?'],['Rüyayı anlat','Bir salıncak var. İtiyorum, geri geldiğinde boş.','Her seferinde aynı rüya mı?']]);
  add(20,5,'Alperen','');add(20,5,'Çınar','Rüyanda da mı o vardı?');
  add(20,5,'Alperen','',[['Bahçeyi hatırla','Bahçede saklambaç oynardık. Gülünce saklandığı yer belli olurdu.'],['Sessiz kal','Anlatması zor. Biraz oturalım şöyle.']]);
  add(20,5,'Alperen','');add(20,5,'Çınar','Bazen susmak da iyi geliyor.');
  add(20,6,'Alperen','Çaylar da bitti. Anahtarı ver, biraz da ben süreyim.');
  add(20,7,'Çınar','Vallahi iyi olur. Gözlerim kapanıyor.');
  add(20,6,'Çınar','Hadi bana müsaade, ben uyuyorum.');
  add(21,7,'Alperen','Köye girince uyandırırım.');add(21,10)
 }
 function trip27(n,t,dt,r){
  let city=n===15,s=city?city27:rest27;
  if(!city)driveBy(s,t+(n===20?17:n===21?97:0));
  if(n===15&&$('choices').childElementCount)job.pauseCity=(job.pauseCity||0)+dt;
  sedan.visible=sky.visible=true;
  if(sedan.parent!==s){s.add(sedan);s.add(sky);s.add(dust);driver.visible=passenger.visible=false}
  if(n===18){$('subtitleLine').style.transform='translateY(-31vh)';veil.style.opacity=1;$('place').style.opacity=0;$('subtitleLine').textContent='Birkaç saat sonra';return}
  if(n===19&&t<1)veil.style.opacity=1-smooth(t);
  if(city){
   let d=max(0,t-8)+5*(1-Math.exp(-(job.pauseCity||0)/5)),v=min(6,d*1.5),z=110-(d<4?.75*d*d:6*d-12);
   steer27(0,z,0,v,dt);
   if(t<5.2){
    path27(s,'a',[[4.38,110],[1.62,110]],t/3,-PI/2,t);
    path27(s,'c',[[4.24,109],[1.5,107.34],[-1.64,107.3],[-1.62,110]],t/5.2,PI/2,t);
    lens(3.17,2.13,104.36,1.38,1,109.46,55)
   }else{
    door27(s,'a',1,t-5.2,false);door27(s,'c',0,t-5.2,false);
    if(t<13)localLens([3.31,1.69,-4.3],[0,1,0],46);
    else if(t<22)localLens([.12,1.185,-.604],[-.37,1.19,.09],59);
    else {localLens([1.6,2.37,5.3],[0,1,-3],58);veil.style.opacity=smooth((t-27)/.9)}
   }
  }else if(n===19){
   let q=clamp(t/17,0,1),e=clamp((q-.35)/.56,0,1);
   steer27(10*smooth(e),24+176*(1-q)**2,-Math.atan2(60*e*(1-e)/.56,max(.01,352*(1-q))),20.7*(1-q),dt,t>3&&t<14);
   seat27('c',0,t);seat27('a',1,t);actors.a.b.Head.rotation.x+=.37*(1-smooth((t-8)/2));
   if(t<9)localLens([-1.6,2.94,6.24],[1,1,-6],54);
   else if(t<12)localLens([-.08,1.17,-.58],[.405,1.18,.046],56);
   else lens(16,2.2,20.8,sedan.position.x,1,sedan.position.z,50)
  }else if(n===20){
   steer27(10,24,0,0,dt);tea27(s,t)
  }else{
   table27.rack.visible=false;seat27('a',0,t);seat27('c',2,t);
   let q=min(1,t/7);steer27(10-10*smooth(q),24-(t<7?t*t*.92:45.08+12.88*(t-7)),Math.atan(.64*(1-q)),1.84*min(t,7),dt);
   if(t<7)localLens([-2.6,2.14,5.62],[0,1,-3],56);
   else if(t<12)localLens([-2.84,1.57,-3.1],[0,1,.14],40);
   else localLens([.06,2.3,5.25],[0,.86,-5],51);
   veil.style.opacity=smooth((t-15.8)/1.1)
  }
  // Exclude only a seated actor whose head contains the lens.
  for(let k of ['a','c']){
   let a=actors[k];
   if(a.p.parent===sedan)a.obj.visible=a.b.Head.getWorldPosition(V()).distanceTo(cam.position)>.235;
  }
  sky.position.copy(cam.position);renderer.render(s,cam)
 }

 function village27(){
  let ok=!!actors.a;
  park(false);driver.visible=passenger.visible=false;
  start((t,dt)=>{
   if(!ok){job.time=0;return}
   let q=1-min(1,t/6);steer27(2.68,10+10*q*q,0,3.333*q,dt);
   if(t<6){
    seat27('a',0,t);seat27('c',2,t);lens(-1.42,1.91,6.4,2.68,1.04,sedan.position.z,45);
    line('AKÇEÖREN   /   EKİM 2006','Alperen','Çınar… Geldik. Şu çınar ağacını görüyor musun?')
   }else{
    line('','Çınar','Gözümü bir kapattım, köye geldik. Ben arabada beklerim.');
    door27(scene,'a',0,t-6,true);
    if(t<9)door27(scene,'c',2,t-6,true);
    else if(t<14)path27(scene,'c',[[4.3,10.92],[4.27,7.27],[1.1,7.29],[1.06,10]],(t-9)/5,PI/2,t);
    else door27(scene,'c',0,t-14,false);
    if(t>=9)path27(scene,'a',[[1.06,10],[1.06,11.38]],(t-9)/1.42,PI,t);
    if(t<9)lens(7.17,2.02,13.87,2.69,1.01,10,52);
    else {lens(-2.54,1.73,12.48,1.7,1.24,9.66,48);line('','Alperen',t<13?'Biraz yalnız kalayım.':'Anahtar kuş evinin altındaydı.');veil.style.opacity=smooth((t-16)/.96)}
   }
   sky.position.copy(cam.position);renderer.render(scene,cam);if(t>=17)skip()
  },()=>{park(false);driver.visible=true;mailRead=true;remember('home25',2);user.set(1.06,0,11.38);yaw=0;pitch=0;begin()});
  let j=job;prepare().then(()=>ok=true).catch(()=>{if(job===j)skip()})
 }
 function industry27(h,dt){
  if(!job.ind){switchZone(1);job.ind=true;friend9.visible=false;driver.visible=passenger.visible=true;scene.fog.density=.009;floor.visible=false;line('SANAYİ SİTESİ  ·  ESKİ KANTAR','','');sound(68,17,.065,34)}
  veil.style.opacity=1-smooth(h/.88);driveBy(depot,h);
  const q=min(1,h/20),e=clamp((q-.25)/.35,0,1),dx=29.31*6*e*(1-e)/.35,dz=330*(1-q);
  steer27(-34+29.31*smooth(e),7.62+165*(1-q)**2,-Math.atan2(dx,max(.1,dz)),Math.hypot(dx,dz)/20,dt,h>=3&&h<=10);
  if(h<6)localLens([1,3.48,6.31],[4,1,-18],48);
  else if(h<11)localLens([.406,1.26,-.206],[.56,1.29,-4],68);
  else if(h<16)localLens([-1.71,2.65,5.84],[0,1,-8],56);
  else lens(1.76,2.43,5.45,-4.69,1,sedan.position.z,52);
  if(h>20){
   driver.visible=passenger.visible=false;let t=h-20;
   if(t<3){
    door27(scene,'c',0,t,true);door27(scene,'a',1,t,true);
    lens(-.55,1.71,11,-4.69,1,7.62,53)
   }else{
    path27(scene,'a',[[-3.07,7.62],[-2.45,4.35]],(t-3)/2.7,.16,t);
    path27(scene,'c',[[-6.31,7.62],[-6.3,4.66],[-.22,3.67],[1.15,-1.4]],(t-3)/9,-.3,t);
    lens(-.14,2.42,11.97,-2.66,1.28,3.48,62);
    veil.style.opacity=smooth((t-12)/.7);
    if(t>12.8)return skip()
   }
  }
  sky.position.copy(cam.position);GocukCast.render(cam)
 }
 function photoDrive(t,dt){
  if(!job.road){
   job.road=true;highway.visible=true;
   scene.fog.density=.023;passenger.visible=driver.visible=true;line('KURU DERE  ·  ÇIKIŞ','','');sound(66,40,.066,48)
  }
  const hidden=fate.reply==='shut'||(fate.road==='hide'&&fate.reply!=='share');
  if(t>=5&&!job.answer)job.delay=(job.delay||0)+dt;
  let d=min(256,t*6.42+24*(1-Math.exp(-(job.delay||0)*.265))*min(1,(40-t)/31));
  let roadX=u=>mix(-2.52,bend(u-12),smooth(u/12));
  if(d>12)ravine.visible=false;
  steer27(roadX(d),12-d,-Math.atan((roadX(d+1)-roadX(d-1))/2),6.42,dt);
  localLens([.389,1.235,-.191],t>1.5&&t<9||t>18&&t<23?[-.465,1.182,-.097]:[.04,1.21,-4],70);
  let k=Math.floor(t/5),dialog=[
    ['Çınar',hidden?'Mektubu neden sakladın benden? Salih ne söyledi?':'Elleri titriyordu adamın. Salih ne söyledi?'],
    ['Alperen',fate.photo==='cold'?'Bir kamyon geçmiş. Gerisini ben hallederim.':hidden?'Korktum. Sana söylersem gerçek olacak sandım. Salih de aynı sesi duymuş.':'İki kısa, bir uzun. Bunu yalnız biz bilirdik. Bir kamyon durmuş o sabah.'],
    ['Çınar',fate.photo==='cold'?'Beni böyle dışarıda bırakman zoruma gidiyor.':'O zaman şoförü bulalım. Birlikte.'],
    ['Çınar','Sen fotoğrafı çekerken babamın haritasına baktım. Dere yolundan çıkan kamyonlar sanayiye giriyormuş.'],
    ['Alperen','Girişteki kantar hâlâ duruyor mu?'],
    ['Çınar','Duruyor. Tabelası otobandan görünürmüş.'],
    ['Alperen','Kamyonu tarttılarsa plakası da kayıtlıdır.'],
    ['Çınar','Öyleyse önce fişleri bulalım.']
  ];
  if(t>=5&&!job.answer){
   if(!$('choices').childElementCount)for(let [v,label] of [['trust',hidden?'Özür dile ve anlat':'Vuruşları anlat'],['cold','Sadece kamyonu anlat']]){
    let b=document.createElement('button');b.textContent=label;b.onclick=()=>{remember('photo',v);job.answer=true;$('choices').replaceChildren()};$('choices').append(b)
   }
   job.time-=dt;k=0
  }
  line('KURU DERE YOLU',...dialog[min(7,k)]);sky.position.copy(cam.position);GocukCast.render(cam);
  veil.style.opacity=smooth((t-39)/.94)
 }

 function prepare(){
  if(!ready)ready=Promise.all(Object.entries({doc:'Tamer_1989',aid:'Tamer_1989',fire:'Tamer_1989',cop:'Tamer_1989',kid:'Alperen_1989',mom:'Ahsen_1989',grand:'Tamer_1989',a:'Alperen_2006',c:'Cinar_2006',m:'Ahsen_2006',y:'Yucel_1989'}).map(async([k,id])=>{
   let p=new T.Group();let a=await GocukCast.attach(p,id,'cinematic');actors[k]=a;if(['doc','aid','fire','cop'].includes(k))costume(a,k);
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
 function line(place,who,words){$('subtitleLine').style.transform='';
  $('place').style.opacity=place?1:0;$('place').textContent=place;$('speaker').textContent=who;$('subtitleLine').textContent=words
 }
 function skip(){yearCard.style.display='none';$('subtitleLine').style.transform='';
  if(!job)return;
  if(table27)table27.rack.visible=false;
  for(let a of Object.values(actors)){clearGrip(a);a.obj.visible=true;delete a.draw29}
  if(ac){ac.close().catch(()=>{});ac=null}let cb=job.finish;job=null;
  rear27.rotation.y=0;wink27.forEach(o=>o.visible=false);
  if(sedan.parent!==scene)scene.add(sedan,sky,dust);
  for(let {p} of Object.values(actors)){p.removeFromParent();p.rotation.set(0,0,0,"XYZ")}
  doors26.forEach(o=>o.rotation.y=0);$('choices').replaceChildren();$('cinema').hidden=true;
  cam.fov=cam.aspect<1?78:65;cam.updateProjectionMatrix();renderer.shadowMap.needsUpdate=true;
  veil.style.opacity=0;cb();fadeIn()
 }
 function tick(now){
  if(!document.hidden)breeze.value+=clamp((now-last)*.001,0,.12);
  let dt=document.hidden?0:clamp((now-last)*.001,0,.22);last=now;
  if(dt)job.run(job.time+=dt,dt)
 }
 function key(e){e.preventDefault();if(e.code==='Escape')skip();else $('choices').children[Number(e.key)-1]?.click()}
 function lens(x,y,z,u,v,w,fov=43){
  cam.position.set(x,y,z);cam.lookAt(u,v,w);
  cam.fov=cam.aspect<1?min(92,fov*1.7):fov;cam.updateProjectionMatrix()
 }
 function clearGrip(a){
   if(a.grips){a.grips.forEach(v=>v.visible=false);for(let side of ['Left','Right'])a.b[side+'Hand'].scale.setScalar(1)}
 }
 function actor(root,k,x,y,z,angle,t,pose){
  let a=actors[k],{p,obj,b,anim}=a;if(p.parent!==root)root.add(p);
  obj.visible=true;obj.scale.setScalar(1);clearGrip(a);p.position.set(x,y,z);p.rotation.set(0,angle,0,"XYZ");obj.position.set(0,0,0);obj.rotation.set(0,0,0);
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
   rescueSet(env);lamp(0xc2dfff,13,1.8,2.63,3.45);
   beacon=lamp(0xff2614,8,2.65,2.42,1);lamp(0xffbb65,5,-1.5,1.25,-.5)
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
    wardSet(env);box(grey,0,.57,0,1.14,.1,2.15);box(white,0,.69,0,1.1,.18,2.08);
    egg(env,white,0,.8,-.66,.49,.11,.33);
    for(let x of [-.54,.54])for(let z of [-1,1])box(grey,x,.52,z,.045,1.04,.045);
    for(let z of [-1,1])box(grey,0,1.04,z,1.13,.046,.046);
    egg(env,cloth,0,.91,.38,.58,.255,.76);
    box(grey,-1.34,1,-.87,.028,2,.028);box(grey,-1.24,2,-.87,.24,.018,.018);
    box(white,-1.15,1.83,-.87,.13,.31,.06);box(teal,-1.15,1.84,-.833,.105,.076,.01);
    box(wood,-2.3,1.21,-1.9,1.18,2.42,.12);for(let d of [-1,1]){box(dark,-2.3+.453*d,1.8,-1.815,.066,.85,.062);box(dark,-2.3,1.8+.387*d,-1.815,.91,.065,.062);box(steel,-2.3+.426*d,1.8,-1.79,.014,.73,.02)}
    let frost=painted(frosted,480,400);frost.emissiveMap=frost.map;frost.emissive.set(0x82775f);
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
 const yearCard=document.createElement('div');
 yearCard.style.cssText='position:fixed;inset:0;background:black;color:#f6e6cb;display:none;place-items:center;font:normal min(26vh,19vw) Georgia;letter-spacing:.08em;font-variant-numeric:tabular-nums;pointer-events:none;z-index:19';
 document.body.append(yearCard);
 function frosted(g){
  let c=document.createElement('canvas');c.width=240;c.height=200;let a=c.getContext('2d'),gr=a.createLinearGradient(0,0,100,200);
  gr.addColorStop(0,'#f5f5dd');gr.addColorStop(1,'#97b6b8');a.fillStyle=gr;a.fillRect(0,0,240,200);
  a.fillStyle='#fffeef';a.fillRect(0,11,212,10);
  for(let j of [0,1]){
   a.save();a.translate(j?174:60,j?69:84);a.scale(j?-1:1,1);
   a.fillStyle=j?'#364a53':'#637779';a.beginPath();a.moveTo(-75,156);
   a.bezierCurveTo(-69,36,-45,57,-13,32);a.lineTo(-15,19);
   a.bezierCurveTo(-60,-45,22,-59,22,-3);a.lineTo(29,8);a.lineTo(23,11);
   a.lineTo(18,27);a.lineTo(9,27);a.lineTo(10,37);a.bezierCurveTo(55,54,48,67,60,151);a.fill();
   if(!j){a.fillStyle='#c7d7d5';a.beginPath();a.moveTo(-70,160);a.lineTo(-48,52);a.lineTo(-12,36);a.lineTo(15,86);a.lineTo(14,39);a.lineTo(43,67);a.lineTo(53,160);a.fill()}
   a.restore()
  }
  let im=a.getImageData(0,0,240,200),src=im.data,tmp=new Uint8ClampedArray(src.length);
  for(let k=0;k<3;k++)for(let d of [1,240]){
   for(let y=0;y<200;y++)for(let x=0;x<240;x++)for(let i=0;i<3;i++){
    let u=y*240+x,p=d===1?x:y,v=0;
    for(let j=-9;j<=9;j++)v+=src[4*(u+(clamp(p+j,0,d===1?239:199)-p)*d)+i];
    tmp[4*u+i]=v/19
   }for(let i=0;i<src.length;i++)if(i%4!==3)src[i]=tmp[i]
  }
  a.putImageData(im,0,0);g.drawImage(c,0,0,480,400);let pix=g.getImageData(0,0,480,400);
  for(let i=0;i<pix.data.length;i+=4){let n=(Math.random()-.5)*26+3*sin(i*.24);for(let j=0;j<3;j++)pix.data[i+j]+=n}
  g.putImageData(pix,0,0);g.fillStyle='#ffffff1a';g.transform(1,0,-.47,1,0,0);g.fillRect(153,0,63,400);g.fillRect(225,0,8,400)
 }
 let locations=[];
 function notice(j){
  if(!locations[j]){
   let s=locations[j]=new T.Scene(),g=group(s),b=(...q)=>shape(g,...q);
   s.background=new T.Color(0xe5dcc1);s.add(new T.HemisphereLight(0xfff5df,0xc3adb4,1.72));
   let key=new T.DirectionalLight(j%2?0xffdab0:0xd7edff,2);key.position.set(-4,5,3);s.add(key);
   b(steel,0,-.08,0,28,.16,20);
   let hue=[rust,teal,white,navy,brown][j];
   b(j===0?stone:plaster,0,2,-3,20,5,.2);b(hue,0,.62,-2.84,19,1.24,.14);
   for(let i=-3;i<5;i++){b(cream,i*1.35,1.58,-2.71,1.26,1.89,.12);b(pane,i*1.35,1.58,-2.62,1.16,1.79,.05);b(steel,i*1.35,1.6,-2.58,.045,1.85,.04)}
   sign27(g,['YILDIZ SOKAĞI','CUMHURİYET İLKOKULU','ACİL   +   HASTANE','POLİS MERKEZİ','OTOGAR   •   PERON  4'][j],2.46,2.92,-2.42,3.5,.6,['#922c25','#294c72','#a32219','#154276','#28634c'][j]);
   if(!j){b(red,1.6,2.4,-2,4,.09,1.54).rotation.x=.24;for(let i=0;i<7;i++)b(wood,i*.53,.31,-1,.48,.62,.49)}
   if(j===1){for(let i=0;i<26;i++)b(teal,i*.19,.62,-.93,.04,1.23,.05);b(teal,2.4,1,-.93,4.99,.06,.05);b(steel,.22,1.64,-1.7,.04,3.28,.04);sign27(g,'☪',.65,2.73,-1.69,.84,.54,'#ae1223')}
   if(j===2){for(let i of [-1,1]){b(red,1.5+i*.64,1,-2.47,1.26,.11,.09);b(steel,1.5+i*.77,.38,-1.4,.058,.8,.06)}
    b(white,1.5,.84,-1.4,1.86,.14,.64);b(steel,1.5,.99,-1.09,1.8,.034,.03)}
   if(j===3){b(brown,1.68,.56,-1.2,3.24,1.12,.79);b(iron,1.68,1.16,-1.2,3.35,.08,.86);b(grey,2.46,1.47,-1.2,.7,.6,.58);sign27(g,'DANIŞMA',1.21,1.38,-.8,1.04,.27,'#132f56')}
   if(j===4){b(white,2,.98,-1.69,5,1.88,1.28);b(red,2,.59,-1.03,5,.28,.04);for(let i=0;i<6;i++)b(pane,.07+i*.74,1.44,-1,.67,.74,.06);for(let x of [.66,3.7])egg(g,iron,x,.36,-1,.39,.39,.1)}
   b(wood,-.48,1.46,-.13,1.03,2.95,.21);b(brown,-.48,1.56,-.016,.91,1.33,.045);
   let poster=sets[2].leaf.clone();poster.rotation.set(PI/2,0,.023*(j-2),'ZXY');poster.position.set(-.48,1.57,.011);poster.scale.setScalar(2.09);s.add(poster);
   for(let x of [-.78,-.18])egg(g,brass,x,1.96,.032,.015,.015,.012);
   batch(g)
  }
  return locations[j]
 }
 function search28(j,p){
  let s=notice(j);lens(-.39+p*.38,1.68+.12*p,2.18+.31*p,.35,1.73,-.22,49);
  veil.style.opacity=1-smooth(p*10)*smooth((1-p)*10);renderer.render(s,cam)
 }
 function build(){
  if(sets)return;city27=roadSet('city');rest27=roadSet('rest');table27=teaSet(rest27);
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
  let tripTime=0,i=-1,u=0,elapsed=0,readyNow=false,waiting=false,inspect=new Set(),seq=[],previous=-1;
  const add=(shot,d,name='',words='',opts=null)=>seq.push({shot,d,name,words,opts});
  add(0,4);add(0,5,'Köylü','Tamer amca! İki bisiklet de burada!');add(1,5,'Tamer','Yücel içeride kaldı! Motoru susturun bir dakika!');
  add(1,5,'Tamer','Yücel! Beni duyuyorsan taşa vur oğlum!');add(1,4);
  add(1,5,'Doktor','Alperen, ben doktor Murat. Başını oynatma. Sesimi duyuyor musun?');
  add(1,5,'Tamer','Alperen… Gözünü aç oğlum. Hadi, dedene bak.');
  add(1,5,'Doktor','Bir, iki… Kaldır. Yavaş.');
  add(2,5,'Ahsen','Alperen!');add(2,5,'Sağlık görevlisi','Yolu açın, ambulansa geçiyoruz.');
  add(3,6,'Ahsen','Öteki nerede? İki çocuk vardı burada!');add(3,5,'Tamer','Sen Alperen’le git kızım. Ben buradayım.');
  add(4,5);add(4,5,'Ahsen','Oğlum… Sesimi duyuyor musun?');
  add(5,4,'Alperen','',[['Yücel’i sor','Anne… Yücel nerede?','Deden başında bekliyor mağaranın. Herkes orada.'],['Neredeyim?','Anne, ben neredeyim? Beni kim getirdi?','Nevşehir’deyiz. Seni mağaradan çıkardılar. Yücel’i hâlâ arıyorlar.']]);
  add(5,5,'Alperen','');add(4,6,'Ahsen','');add(4,4);
  add(22,5,'Doktor','Alperen, ben doktor Murat. Beni duyabiliyor musun?', [['Kardeşimi gördünüz mü?','Siz de oradaydınız. Kardeşimi gördünüz mü?','Seni ambulansa aldığımızda deden hâlâ onu çağırıyordu.'],['Başım ağrıyor','Başım çok ağrıyor. Ne oldu bana?','Başını çarpmışsın. Bir süre burada bizimle kalacaksın.']]);
  add(22,5,'Alperen','');add(23,6,'Doktor','');
  add(5,6,'Ahsen','En son nerede gördün kardeşini?',[
   ['Sarı misketi anlat','Misketi düştü. Almak için eğildim. Sonra…'],['Hatırlamaya çalış','Elini tuttum mu anne? Tutmuştum sanki…']]);
  add(5,6,'Alperen','');add(4,5,'Ahsen','Tamam oğlum. Zorlama kendini.');
  add(6,6,'Doktor','Muzaffer Bey, oğlunuz başına darbe almış. O güne ait bazı anıları eksik.');
  add(6,5,'Muzaffer','Peki geri gelir mi? Yücel’i nerede bıraktığını hatırlar mı?');
  add(6,6,'Doktor','Bunu şimdiden bilemeyiz. Biraz dinlensin.');add(5,5);
  const montageStart=seq.length;
  for(let words of ['Aramalar durunca İstanbul’a döndük. Babam her sokağa bir ilan astı.','Okul çıkışlarında beklerdik. Belki biri tanır diye.','Annem her pazartesi hastaneleri arardı. Bazen telefonu ben açardım.','Karakoldan her aradıklarında babam ceketini alıp koşardı.','İlk maaşımla köye bilet aldım. Otobüs kalkana kadar peronda bekledim. Binmedim.'])add(7,7,'Alperen',words);
  add(7,8);
  add(10,6,'Ahsen','Hâlâ uyanık mısın? Sabah yola çıkacaksınız.',[['Dedemin durumunu sor','Dedem şimdi nasıl?','Bugün daha iyiydi. Bana seni sordu.'],['Sen de gelecek misin?','Sen gelmeyecek misin bizimle?','Bu kez sen git. Ben hastaneyi arayıp sana haber veririm.']]);add(11,4,'Alperen','');add(10,5,'Ahsen','');
  add(11,6,'Alperen','Sen köyden döneli iki gün oldu anne. Dedem niye beni kendi aramadı?');
  add(10,6,'Ahsen','Hastaneye yatmadan önce beni aradı. “Salih’le konuştum, bunu Alperen görsün” dedi.');
  add(10,6,'Ahsen','Sandığa sana bir mektup bırakmış. Anahtar eski çınarın eve bakan yüzünde, kuş evinin altındaki bölmede.');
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
  add(11,5,'Alperen','');add(13,6,'Çınar','O zaman iyi ki anahtar bende. Sen biraz uyu, molada uyandırırım.');
  add(14,5,'Ahsen','Varınca arayın. Saat kaç olursa olsun.');
  tripScript(add);
  const menu=seq[menuIndex];
  function advance(){
   waiting=false;$('choices').replaceChildren();u=0;
   if(++i>=seq.length)return skip();
   let r=seq[i],n=r.shot,location=n<=3?0:n<=6||n===22||n===23?1:n<=14?2:3;
   if(location!==previous){previous=location;elapsed=0;fadeIn();renderer.shadowMap.needsUpdate=true}
   if(n>=15){
    if(n!==seq[i-1]?.shot)tripTime=0;
    if((n===19||n===21)&&tripTime===0){sound(59,17,.07,79);sound(610,18,.07,0,true)}
   }
   let tag=i>menuIndex&&n<10?'İSTANBUL  ·  EKİM 2006':n<4?'AKÇEÖREN  ·  17 AĞUSTOS 1989':n<7||n===22||n===23?'NEVŞEHİR  ·  18 AĞUSTOS 1989':n<10?'1989 — 2006':n<15?'İSTANBUL  ·  EKİM 2006':'NEVŞEHİR YOLU';
   if(n===10&&i<menuIndex&&seq[i-1]?.shot===8)fadeIn();
   line(n===15?'İSTANBUL  ·  GÜN DOĞMADAN':n===20?'BOZKIR DİNLENME TESİSLERİ':n===21?'NEVŞEHİR YOLU':n===19?'ANADOLU OTOYOLU':tag,r.name,r.words);
   if(!i)sound(1970,4,.025,1510);
   if(n===1&&!r.name){sound(113,1,.15,48);sound(430,3,.21,0,true)}
   if(n===12&&r.name==='Ahsen')sound(570,.55,.033,420);
   if(n===15&&tripTime===0){sound(43,20,.067,78);sound(430,23,.059,0,true)}
   if(n===17&&!r.name&&ac)knock(ac);if(n===1&&r.name==='Köylü')sound(505,3,.16,0,true)
  }
  function choices(r){
   waiting=true;
   let opts=r===menu?['İlanı çevir','Dedemin notlarına bak','Annemle konuş','Çınar’ı karşıla'].map((x,j)=>[x,j]).filter(([,j])=>j===3||!inspect.has(j)):r.opts;
   for(let [label,v] of opts){
    let b=document.createElement('button');b.textContent=label;b.onclick=()=>{
     if(r===menu&&v!==3){inspect.add(v);seq.splice(i+1,0,...memories[v].map(([shot,d,name,words])=>({shot,d,name,words})),menu)}
     else if(r!==menu){seq[i+1].words=v;let response=r.opts.find(b=>b[0]===label)[2];if(response)seq[i+2].words=response;if(!replay)remember('memory26_'+i,label)}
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
   if(r.shot>=15&&!waiting)tripTime+=min(dt,max(0,r.d-u+dt));
   if(u>=r.d&&!waiting){if(r.opts)choices(r);else{advance();return}}
   let n=r.shot,h=elapsed,p=min(1,u/r.d);
   if(n===7&&i>=montageStart&&i<=montageStart+5){
    $('place').style.opacity=0;
    if(i<montageStart+5)return search28(i-montageStart,p);
    veil.style.opacity=1;yearCard.style.display='grid';yearCard.style.opacity=smooth(u/.65)*smooth((8-u)/.66);
    yearCard.textContent=1989+clamp(Math.floor((u-.75)/.34),0,17);return
   }
   if(yearCard.style.display==='grid'){yearCard.style.display='none';fadeIn()}
   if(n>=15&&n<=21)return trip27(n,tripTime,dt,r);
   let {s,beacon}=sets[previous];
   let act=(k,...q)=>actor(s,k,...q);
   if(n<4){
    beacon.intensity=2+22*pow(.5+.5*cos(h*6),4);
    rescue27(s,h,n);
   }else if(n<=6||n===22||n===23){
    act('kid',0,.93,.71,0,h,'bed');actors.kid.b.LeftLowerArm.rotation.x=actors.kid.b.RightLowerArm.rotation.x=-.07;
    if(n===22||n===23)act('doc',-.84,0,.18,.97,h,'lean');else actors.doc.p.removeFromParent();act('mom',.78,0,-.46,-1.38,h,'lean');
    if(n===22)lens(.85,1.86,1.76,-.21,1.16,-.23,46);
    if(n===23)lens(.06,1.12,-.38,-.8,1.47,.16,47);
    if(n===4)lens(-.12,1.05,-.21,.76,1.44,-.34,48);
    if(n===5)lens(-.8,1.57,.36,0,.98,-.42,37);
    if(n===6)lens(-1.16-.17*p,1.38,.14,-2.3,1.74,-1.81,32);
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
   if(replay){$('menu').hidden=false;cam.position.copy(saved[5]);cam.quaternion.copy(saved[6]);GocukCast.render(cam)}else{village27()}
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
   from.y=0;path=[from];if(depotTrip?from.x>x-1.21:from.x<x+1.21){let side=from.z<z?-1:1;path.push(V(from.x,0,z+side*2.7),V(x+(depotTrip?-1.65:1.65),0,z+side*2.7))}
   path.push(V(x+(depotTrip?-1.62:1.62),0,z+.13));
   for(let j=1;j<path.length;j++)length+=path[j].distanceTo(path[j-1])
  }
  let walking=depotTrip&&from.z>25?41:length/1.45;
  if(depotTrip){torch.intensity=0;lit=false;$('flash').classList.remove('active');}
  const finish=()=>{
   if(depotTrip){switchZone(1);friend9.position.set(1.15,0,-1.4);friend9.rotation.y=-.3;passenger.visible=false;
    user.set(-2.45,0,4.35);yaw=.16;recordStage(6);begin();toast('Sanayi sitesi  ·  Eski kantar')}
   else if(entering)roll(false);else arrived26()
  };
  start((t,dt)=>{
   if(!loaded){job.time=0;return}
   let time=t-walking;
   if(depotTrip&&time>=5){
    let h=time-5;
    if(h<40)return photoDrive(h,dt);
    return industry27(h-40,dt)
   }else if(entering){
    if(time<0){
     if(depotTrip&&walking===41)return trail28(true,t,from);
     let dist=t*1.45;
     for(let i=1;i<path.length;i++){
      let a=path[i-1],b=path[i],l=a.distanceTo(b);if(dist>l){dist-=l;continue}
      let v=a.clone().lerp(b,dist/max(.001,l));actor(scene,'a',v.x,0,v.z,Math.atan2(b.x-a.x,b.z-a.z),t,'walk');break
     }
     lens(x-4.36,2.29,z+4.7,x-.85,1,z,57)
    }else{
     if(depotTrip){if(time>2.68)highway.visible=true;if(time<2.7)doors(time,false)}else{
      door27(scene,'a',1,time,false);passenger.visible=false;
      if(time>=2.64){actors.a.p.removeFromParent();passenger.visible=true}
     }
     lens(x+(depotTrip?-4.36:4.36),2.29,z+4.7,x,1,z,57);
     if(time>2.7){
      let h=time-2.7;
      if(depotTrip){
       let q=h/2.3,angle=PI*(1-q*q);
       steer27(1.9-2.21*(1+cos(angle)),12+2.21*sin(angle),angle,6.04*q,dt);
       if(q<.68)lens(-3.61,2.27,8.67,sedan.position.x,1,sedan.position.z,59);
       else localLens([.389,1.235,-.191],[.04,1.21,-4],70);
       sky.position.copy(cam.position);GocukCast.render(cam);return
      }
      sedan.position.z=z+.79*h*h;wheels.forEach(w=>w.rotation.x-=dt*5*h);
      lens(x+(depotTrip?-4.36:4.36),2.29,z+4.7,x,1,sedan.position.z,57);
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
 return {graze28,wake28,toArch28,reset28(n){awake28=n===5||n===1?0:1;point28=0},get active(){return !!job},setup27,open,tick,key,skip,fadeIn,transfer,depart:k=>ride(k?'kantar':'leave'),exit:v=>ride(v?'valley':'home')}
})();
