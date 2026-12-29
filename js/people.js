// People: skinned bodies, photo heads, clothes, and a small procedural animation system.
import * as T from 'three';
const TY={s:[Int16Array,1/20000],t:[Int16Array,1/32767],b:[Uint8Array,1],c:[Int8Array,1/127],u:[Uint16Array,1]};
export function dec(s){const [C,k]=TY[s[0]],b=atob(s.slice(1)),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const a=new C(u.buffer);if(k===1)return a;const f=new Float32Array(a.length);for(let i=0;i<a.length;i++)f[i]=a[i]*k;return f}
export function canvasTex(w,h,f,srgb=true){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}

/* ---------- who wears what ---------- */
export const CAST={
abdullah:{n:'أبو شريف',full:'عبد الله',h:175,top:'bomber',c:'#6d1f31',pants:'#47617f',shoes:'#e9e7e2',zip:1,line:'بحل سؤال.',bag:'#17181b'},
anas:{n:'أوكتن',full:'أنس',h:180,top:'tee',c:'#1f2b52',trim:'#8c2338',print:'jersey',pants:'#6b5045',shoes:'#efeeea',line:'خليني أصور ريل للمتجر.'},
ahmad:{n:'أبو زرو',full:'أحمد الزرو',h:175,top:'tee',c:'#263850',pants:'#6d8fb3',shoes:'#efeeea',line:'يا هلا... تعال اقعد.'},
yaqoub:{n:'الروسي',full:'يعقوب',h:182,top:'tee',c:'#a5b9cd',pants:'#2c3440',shoes:'#efeeea',line:'أكلت هوا يا مسكين.'},
qusai:{n:'الختيار',full:'قصي',h:179,top:'tee',c:'#1c2740',trim:'#eef0f2',pants:'#4d6784',shoes:'#efeeea',line:'يلا طواف؟'},
mohib:{n:'الخليفة',full:'مهيب',h:175,top:'shirt',c:'#c9bfae',print:'plaid',p2:['#6f6a66','#3f4650','#efe9dc'],pants:'#b5a58a',shoes:'#4a3a30',line:'بتعرف كم ساعة قعدت على التصميم؟'},
yousef:{n:'العفوي',full:'يوسف',h:168,top:'shirt',c:'#eceae4',pants:'#2a3344',shoes:'#2a2a2d',line:'خلصت؟ طيب اسمع.'},
suhaib:{n:'أب شبانة',full:'صهيب شبانة',h:175,top:'tee',c:'#eeebe4',pants:'#5d7690',shoes:'#d9d7d2',bag:'#3d434c',line:'انا مش متوتررر!!'},
saad:{n:'',full:'سعد',h:180,top:'tee',c:'#5a9685',print:'swirl',pants:'#44474d',shoes:'#2d2e31',cup:1,thin:.95,line:'نعيب زماننا والعيب فينا.'},
awaysa:{n:'الخليفة',full:'محمد عوايصة',h:180,top:'tee',c:'#c59f7c',pants:'#2a2f3a',shoes:'#efeeea',thin:.95,line:'مختّم كل إشي، إلا الجامعة.'},
hussam:{n:'',full:'حسام عيسى',h:190,top:'long',c:'#28394b',pants:'#3a5474',shoes:'#6a3d28',papers:1,line:'هبل يهبلك.'},
motasem:{n:'عاصم',full:'معتصم',h:178,top:'shirt',c:'#e9e4e6',print:'check',p2:['#5a2238','#4a1a30','#2c1624'],pants:'#1f2024',shoes:'#2e3f63',line:'ما في إشي ما بعرفه.'},
momen:{n:'مؤ',full:'مؤمن',h:165,top:'shirt',c:'#492338',zip:1,pants:'#1e1f23',shoes:'#efeeea',bag:'#26272b',line:'الحكم هو السبب!'},
omar:{n:'أبو فنون',full:'عمر أبو فنون',h:177,top:'polo',c:'#d29d1f',pants:'#42618a',shoes:'#26272a',line:'المرة هاي الكنافة زابطة!'},
osama:{n:'شتوي',full:'أسامة الرجعي',h:188,top:'coat',c:'#eef0f2',under:'#7a1e36',pants:'#1c1d20',shoes:'#26272a',line:'أمن الجامعة. بطاقتك لو سمحت.'}
};
function clothTex(d,size){return canvasTex(size,size,(g,w,h)=>{g.fillStyle=d.c;g.fillRect(0,0,w,h);const Y=v=>h*(1-(.27+v*.72)),ty=y=>Y((y-.5)/1.02);
 if(d.print==='plaid'||d.print==='check'){const s=d.print==='check'?w/34:w/22;const [a,b,c]=d.p2;const alt=(o,wd,col,al)=>{g.globalAlpha=al;g.fillStyle=col;for(let x=o;x<w;x+=s*2)g.fillRect(x,0,wd,h);for(let y=o;y<h;y+=s*2)g.fillRect(0,y,w,wd);g.globalAlpha=1};if(d.print==='check'){alt(0,s*1.15,a,.62);alt(s*.4,s*.22,c,.5);alt(s*1.5,s*.12,b,.6)}else{alt(0,s*.75,a,.42);alt(s*1.1,s*.3,b,.45);alt(s*.3,s*.1,c,.9);alt(s*1.6,s*.1,b,.7)}}
 // cloth grain
 for(let i=0;i<w*h/90;i++){g.fillStyle=Math.random()<.5?'rgba(255,255,255,.045)':'rgba(0,0,0,.05)';g.fillRect(Math.random()*w,Math.random()*h,2,2)}
 // soft side shading
 for(const x of[.25,.75]){const q=g.createLinearGradient((x-.08)*w,0,(x+.08)*w,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(.5,'rgba(0,0,0,.16)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect((x-.08)*w,0,.16*w,h*.73)}
 if(d.trim){g.fillStyle=d.trim;if(d.print)g.fillRect(0,ty(1.462),w,ty(1.428)-ty(1.462));g.fillRect(w*.785,h*.87,w*.02,h*.13);if(d.print==='jersey'){g.fillRect(0,ty(.835),w,h*.03);g.globalAlpha=.9;for(const s of[-1,1]){g.beginPath();g.moveTo(w*(.5+s*.13),ty(1.44));g.lineTo(w*(.5+s*.16),ty(1.44));g.lineTo(w*(.5+s*.235),ty(.8));g.lineTo(w*(.5+s*.2),ty(.8));g.fill()}g.globalAlpha=1}}
 if(d.print==='jersey'){g.fillStyle='#f4efe2';g.textAlign='center';g.direction='rtl';g.font=`800 ${w*.05}px Cairo`;g.fillText('أوكتن',w*.5,ty(1.23));g.font=`800 ${w*.095}px Cairo`;g.fillText('١٠',w*.5,ty(1.09));g.font=`800 ${w*.13}px Cairo`;for(const x of[0,1]){g.fillText('١٠',w*x,ty(1.02));}g.font=`800 ${w*.05}px Cairo`;for(const x of[0,1])g.fillText('أوكتن',w*x,ty(1.27))}
 if(d.print==='swirl'){g.strokeStyle='#eef5f0';g.lineWidth=w*.0022;const x=w*.56,y=ty(1.24),k=w*.03;g.beginPath();g.moveTo(x-k,y+k*.8);g.bezierCurveTo(x-k*1.2,y-k,x+k*.6,y-k*1.4,x+k*.9,y-k*.2);g.bezierCurveTo(x+k,y+k,x-k*.4,y+k,x-k*.2,y);g.stroke()}
 if(d.zip){const x=w*.5;g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x-w*.006,ty(1.47),w*.012,h);g.fillStyle='#c9c9cc';g.fillRect(x-w*.0022,ty(1.47),w*.0044,ty(.76)-ty(1.47))}
 if(d.top==='shirt'&&!d.zip||d.top==='polo'){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(w*.516,ty(1.44),w*.0025,(d.top==='polo'?ty(1.27):ty(.78))-ty(1.44));for(let y=1.40;y>(d.top==='polo'?1.28:.8);y-=.095){g.fillStyle='rgba(40,40,45,.5)';g.beginPath();g.arc(w*.5,ty(y),w*.0045,0,7);g.fill();g.fillStyle='#f7f5ef';g.beginPath();g.arc(w*.5,ty(y)-1,w*.0034,0,7);g.fill()}}
 if(d.top==='shirt'||d.top==='coat'){g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=w*.0018;const px=w*.565,py=ty(1.27);g.strokeRect(px,py,w*.075,w*.085)}
 if(d.top==='coat'){g.strokeStyle='rgba(0,0,0,.2)';for(const s of[-1,1])g.strokeRect(w*(.5+s*.16)-w*.06,ty(.92),w*.12,w*.12);g.strokeStyle='rgba(0,0,0,.14)';g.beginPath();g.moveTo(0,ty(.95));g.lineTo(0,h*.73);g.stroke()}
 if(d.top==='bomber'){g.fillStyle='rgba(0,0,0,.2)';for(let x=0;x<w;x+=w/150)g.fillRect(x,ty(.83),w/400,ty(.77)-ty(.83));for(let x=0;x<w;x+=w/150)g.fillRect(x,0,w/400,ty(1.44));g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=w*.002;for(const s of[-1,1]){g.beginPath();g.moveTo(w*(.5+s*.1),ty(1.02));g.lineTo(w*(.5+s*.16),ty(.9));g.stroke()}g.beginPath();g.moveTo(0,ty(1.0));g.lineTo(w*.4,ty(1.0));g.moveTo(w*.6,ty(1.0));g.lineTo(w,ty(1.0));g.stroke()}
})}

/* ---------- skeleton ---------- */
const v3=(x,y,z)=>new T.Vector3(x,y,z);
const REST=[['hips',-1,0,.93,0],['spine',0,0,1.02,0],['chest',1,0,1.20,0],['neck',2,0,1.44,-.02],['head',3,0,1.51,0],
['uL',2,.150,1.362,-.018],['lL',5,.258,1.135,-.03],['hL',6,.330,.905,.012],['uR',2,-.150,1.362,-.018],['lR',8,-.258,1.135,-.03],['hR',9,-.330,.905,.012],
['tL',0,.09,.89,-.005],['sL',11,.1,.5,.006],['fL',12,.106,.09,-.016],['tR',0,-.09,.89,-.005],['sR',14,-.1,.5,.006],['fR',15,-.106,.09,-.016]];
const L1=v3(.258-.150,1.135-1.362,-.012).length(),L2=v3(.072,-.23,.042).length();
let BODY=null;const GEO={};
export async function loadBody(){BODY=await(await fetch('body.json')).json()}
function geo(k){if(GEO[k])return GEO[k];const e=BODY[k],g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(dec(e.p),3));g.setAttribute('normal',new T.BufferAttribute(dec(e.n),3));if(e.uv)g.setAttribute('uv',new T.BufferAttribute(dec(e.uv),2));g.setAttribute('skinIndex',new T.Uint8BufferAttribute(dec(e.si),4));const w=dec(e.sw);g.setAttribute('skinWeight',new T.BufferAttribute(w,4,true));g.setIndex(new T.BufferAttribute(dec(e.i),1));return GEO[k]=g}
function merged(id,parts){ // several body parts in one vertex-coloured mesh
 let nv=0,ni=0;const G=parts.map(p=>typeof p[0]==='string'?geo(p[0]):p[0]);for(const g of G){nv+=g.attributes.position.count;ni+=g.index.count}
 const P=new Float32Array(nv*3),N=new Float32Array(nv*3),C=new Float32Array(nv*3),SI=new Uint8Array(nv*4),SW=new Uint8Array(nv*4),I=new Uint16Array(ni);let o=0,q=0;const c=new T.Color();
 G.forEach((g,k)=>{const n=g.attributes.position.count;P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);SI.set(g.attributes.skinIndex.array,o*4);SW.set(g.attributes.skinWeight.array,o*4);c.set(parts[k][1]);const cl=parts[k][0]==='arms'&&parts[k][3]?new T.Color(parts[k][3]):null,c0=c.clone();for(let i=0;i<n;i++){let s=1;const y=P[(o+i)*3+1];if(cl)c.copy(y>1.225?cl:c0);if(parts[k][0]==='pants')s=.86+.14*Math.min(1,Math.abs(y-.86)*6);if(parts[k][0]==='pants'&&parts[k][2])s*=1+.22*Math.exp(-(((y-.66)/.14)**2))*Math.max(0,N[(o+i)*3+2]);C[(o+i)*3]=c.r*s;C[(o+i)*3+1]=c.g*s;C[(o+i)*3+2]=c.b*s}const ix=g.index.array;for(let i=0;i<ix.length;i++)I[q+i]=ix[i]+o;o+=n;q+=ix.length});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setAttribute('skinIndex',new T.BufferAttribute(SI,4));g.setAttribute('skinWeight',new T.BufferAttribute(SW,4,true));g.setIndex(new T.BufferAttribute(I,1));return g}
const M1=new T.Matrix4(),M2=new T.Matrix4(),Q1=new T.Quaternion(),Q2=new T.Quaternion();
const basis=(m,d,p)=>{const x=d.clone().normalize(),z=x.clone().cross(p).normalize(),y=z.clone().cross(x);return m.makeBasis(x,y,z)};
const AR={};for(const [s,k] of[[1,'L'],[-1,'R']]){const S=v3(s*.150,1.362,-.018),E=v3(s*.258,1.135,-.03),W=v3(s*.330,.905,.012);const po=v3(s*.4,.2,-1).normalize();AR[k]={s,S,d1:E.clone().sub(S),d2:W.clone().sub(E),po,b1:basis(new T.Matrix4(),E.clone().sub(S),po).invert(),b2:basis(new T.Matrix4(),W.clone().sub(E),po).invert()}}
const Hm=v3(0,0,0),Ed=v3(0,0,0),DN=v3(0,-1,0);
function armIK(P,k,t,pole){const a=AR[k],u=P.b['u'+k],l=P.b['l'+k];Hm.copy(t).sub(a.S);let L=Hm.length();const mx=(L1+L2)*.998;if(L>mx){Hm.multiplyScalar(mx/L);L=mx}if(L<.12){Hm.multiplyScalar(.12/L);L=.12}
 const ca=(L1*L1+L*L-L2*L2)/(2*L1*L),dir=Hm.clone().normalize(),pl=pole.clone().addScaledVector(dir,-pole.dot(dir)).normalize();Ed.copy(dir).multiplyScalar(L1*ca).addScaledVector(pl,L1*Math.sqrt(Math.max(0,1-ca*ca)));
 const d2=Hm.clone().sub(Ed);M1.multiplyMatrices(basis(M2,Ed,pl),a.b1);Q1.setFromRotationMatrix(M1);M1.multiplyMatrices(basis(M2,d2,pl),a.b2);Q2.setFromRotationMatrix(M1);u.quaternion.copy(Q1);l.quaternion.copy(Q1).invert().multiply(Q2)}

/* ---------- one person ---------- */
const sph=new T.SphereGeometry(1,20,14);let seed=9;const R=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
export class Person{
 constructor(o){this.o=o;this.g=new T.Group();const sc=(o.h||175)/175;this.sc=sc;this.g.scale.set(sc*(o.thin||1),sc,sc*(o.thin||1));this.g.userData.p=this;
  const bones=REST.map(()=>new T.Bone());this.b={};REST.forEach((r,i)=>{const b=bones[i];b.name=r[0];this.b[r[0]]=b;const p=r[1]<0?[0,0,0]:REST[r[1]].slice(2);b.position.set(r[2]-p[0],r[3]-p[1],r[4]-p[2]);if(r[1]>=0)bones[r[1]].add(b)});this.g.add(bones[0]);this.g.updateMatrixWorld(true);
  const inv=REST.map(r=>new T.Matrix4().makeTranslation(-r[2],-r[3],-r[4]));this.sk=new T.Skeleton(bones,inv);
  this.a={v:0,ph:R()*6,sit:0,seat:.45,talk:0,laugh:0,hl:v3(.24,.9,.05),hr:v3(-.24,.9,.05),hx:0,hy:0,jaw:0,bl:0,lean:0,turn:0,sh:0};this.pose='idle';this.t=R()*50;this.look=null;this.nextBlink=1+R()*4;this.dest=null;this.heading=0;this.pos=this.g.position;this.speed=0;this.meshes=[]}
 skin(g,m,cast=true){const s=new T.SkinnedMesh(g,m);s.bind(this.sk,new T.Matrix4());s.castShadow=cast;s.receiveShadow=true;s.frustumCulled=false;this.g.add(s);this.meshes.push(s);return s}
 prop(bone,mesh,x,y,z){const r=REST.find(r=>r[0]===bone);mesh.position.set(x-r[2],y-r[3],z-r[4]);mesh.castShadow=true;this.b[bone].add(mesh);return mesh}
 dispose(){this.g.removeFromParent();this.g.traverse(o=>{if(o.isMesh&&!o.userData.keep){o.geometry.dispose()}})}
 /* animation */
 update(dt,cam){const a=this.a,b=this.b;this.t+=dt;const t=this.t,k=1-Math.exp(-dt*9),kk=1-Math.exp(-dt*5);
  if(this.dest)this.walkStep(dt);
  const sitT=this.pose.startsWith('sit')?1:0;a.sit+=(sitT-a.sit)*(this.snap?1:kk);a.v+=(this.speed-a.v)*k;const s=a.sit,w=Math.min(1,a.v/1.2)*(1-s),run=Math.max(0,Math.min(1,(a.v-2.2)/2));
  a.ph+=dt*(a.v*(run>.5?2.35:3.55)/this.sc);const c=Math.sin(a.ph),c2=Math.cos(a.ph),br=Math.sin(t*1.7)*.5;
  const lift=w*(.012+.03*run)*Math.abs(c2);b.hips.position.y=.93-(.93-a.seat-.10)*s+lift-w*.012;b.hips.position.z=-.04*s;
  const sw=(.46+.32*run)*(this.girl?.74:1);for(const [q,sg] of[['L',1],['R',-1]]){const f=c*sg,fc=c2*sg;const th=-f*sw*w-1.50*s-.02,kn=w*(Math.max(0,fc)*(.95+.75*run)+.1)+1.50*s+.02;b['t'+q].rotation.set(th,0,(sg*(.02+.09*s)));b['s'+q].rotation.x=kn;b['f'+q].rotation.x=-(th+kn)*.75*(1-s)-w*.1*f}
  b.hips.rotation.y=c*.10*w;b.hips.rotation.x=-.02*s;b.spine.rotation.y=-c*.08*w;b.spine.rotation.x=.03*w+.14*run+.10*s+a.lean*.5;b.chest.rotation.x=br*.012+a.lean*.5+.02*s;
  // laughter
  a.laugh+=((this.laughing?1:0)-a.laugh)*k;a.talk+=((this.talking?1:0)-a.talk)*k;const lg=a.laugh*Math.sin(t*17)*.5+.5*a.laugh;b.chest.rotation.x+=lg*.07;b.chest.rotation.y=c*-.1*w+Math.sin(t*.9)*.02;b.chest.rotation.z=Math.sin(t*.43+a.ph)*.012*(1-w);
  // hand targets, in the chest's rest frame
  const TL=this.TL||=v3(0,0,0),TR=this.TR||=v3(0,0,0),PL=this.PL||=v3(0,0,0),PR=this.PR||=v3(0,0,0);PL.set(.5,-.1,-1);PR.set(-.5,-.1,-1);
  const arm=(1-.0)*w;TL.set(.235,.885+run*.2*w,.03-c*.26*arm*(1+run*.3)+run*.12*w);TR.set(-.235,.885+run*.2*w,.03+c*.26*arm*(1+run*.3)+run*.12*w);
  const ps=this.pose,ge=a.talk*(1-w);
  if(s>.02){const hy=1.062+(this.npc?.004:0)+(this.girl?.022:0);TL.lerp(v3(.105,hy,.285),s);TR.lerp(v3(-.105,hy,.285),s);PL.set(.62,-.55,-.7);PR.set(-.62,-.55,-.7)}
  if(ps==='sitphone'||ps==='phone'){const m=Math.sin(t*7)*.004;TL.set(.045,1.13+m,.29);TR.set(-.045,1.13-m,.29);PL.set(.8,-1,-.3);PR.set(-.8,-1,-.3)}
  else if(ps==='film'){TR.set(-.10,1.40,.40);PR.set(-.8,-1,-.2)}
  else if(ps==='sitsmoke'||ps==='smoke'){const u=(t*.15+(this.o.h%7)*.13)%1,e=u<.1?u/.1:u<.27?1:u<.38?1-(u-.27)/.11:0,q=e*e*(3-2*e)*(1-a.talk);TR.set(-.17,s>.5?1.05:1.06,s>.5?.27:.2).lerp(v3(-.052,1.462,.158),q);PR.set(-1,-.9,-.15).lerp(v3(-.75,-1,-.1),q);if(s>.5)TL.set(.115,1.066,.28);this.puff=u>.44&&u<.62&&a.talk<.3;this.draw=u>.13&&u<.27&&q>.5;this.exh=((this.exh||0)+((this.puff?1:0)-(this.exh||0))*k)}
  else if(ps==='cup'||ps==='sitcup'){const u=(t*.09)%1,e=u<.1?u/.1:u<.18?1:u<.28?1-(u-.18)/.1:0,q=e*e*(3-2*e)*(1-a.talk);TR.set(-.13,1.10,.27).lerp(v3(-.03,1.46,.17),q);PR.set(-1,-1,-.2)}
  else if(ps==='clasp'){TL.set(.035,.99,.19);TR.set(-.035,1.0,.2);PL.set(1,-.3,-.5);PR.set(-1,-.3,-.5)}
  else if(ps==='cross'){TL.set(-.10,1.16,.17);TR.set(.10,1.13,.2);PL.set(1,-.6,-.1);PR.set(-1,-.6,-.1)}
  else if(ps==='papers'){TL.set(.07,1.10,.25);PL.set(1,-.6,-.4)}
  else if(ps==='hips'){TL.set(.19,1.0,.05);TR.set(-.19,1.0,.05);PL.set(1,.1,-.3);PR.set(-1,.1,-.3)}
  if(ps==='sweep'){const u=Math.sin(t*2.3);TL.set(.13+.10*u,1.13,.30);TR.set(-.10+.17*u,.90,.36);PL.set(.8,-.7,-.4);PR.set(-.9,-.4,-.4);b.chest.rotation.y+=u*.13;b.spine.rotation.x+=.10}
  else if(ps==='cheer'){const j=Math.max(0,Math.sin(t*7.4+this.o.h));TL.set(.27,1.72+.10*j,.10);TR.set(-.27,1.72+.10*Math.max(0,Math.sin(t*7.4+this.o.h+.7)),.10);PL.set(1,-.2,-.4);PR.set(-1,-.2,-.4);b.hips.position.y+=j*.16}
  else if(ps==='clap'||ps==='sitclap'){const u=Math.abs(Math.sin(t*8.6+this.o.h));TL.set(.02+.10*u,1.20,.33);TR.set(-.02-.10*u,1.20,.33);PL.set(.9,-.7,-.3);PR.set(-.9,-.7,-.3)}
  else if(ps==='ready'){TL.set(.30,.98,.27);TR.set(-.30,.98,.27);PL.set(1,.1,-.4);PR.set(-1,.1,-.4);for(const[q,sg]of[['L',1],['R',-1]]){b['t'+q].rotation.set(-.42,0,sg*.16);b['s'+q].rotation.x=.72;b['f'+q].rotation.x=-.3}b.hips.position.y-=.075;b.spine.rotation.x+=.22}
  else if(ps==='dive'){TL.set(.12,1.83,.12);TR.set(-.12,1.83,.12);PL.set(1,.2,-.4);PR.set(-1,.2,-.4);for(const q of['L','R'])b['t'+q].rotation.x=q==='L'?-.25:.1}
  else if(ps==='whistle'){TR.set(-.02,1.5,.13);PR.set(-1,-.6,-.1)}
  if(this.kick>0){this.kick-=dt;const k=1-this.kick/.55,w1=k<.42?-(k/.42):k<.62?-1+(k-.42)/.2*2.1:1.1*(1-(k-.62)/.38);b.tR.rotation.x=-w1*.95+(k<.42?.1:0);b.sR.rotation.x=k<.42?1.15*k/.42:k<.6?1.15*(1-(k-.42)/.18):.05;b.spine.rotation.x+=k<.5?.10:-.08;TL.set(.42,1.22,.12);TR.set(-.30,1.08,-.2)}
  // in the air: knees up, arms out
  if(this.air>.01){const k=this.air;for(const[q,sg]of[['L',1],['R',-1]]){const u=sg>0?1:.45;b['t'+q].rotation.x+=(-.85*u-b['t'+q].rotation.x)*k;b['s'+q].rotation.x+=(1.15*u+.15-b['s'+q].rotation.x)*k;b['f'+q].rotation.x+=(.35-b['f'+q].rotation.x)*k}TL.lerp(v3(.40,1.24,.16),k);TR.lerp(v3(-.40,1.24,.16),k);PL.set(.6,-.6,-.6);PR.set(-.6,-.6,-.6)}
  // the bag hangs from the right hand
  if(this.carry&&!(this.bend>0)&&!ps.startsWith('sit')){TR.lerp(v3(-.265,.875,.03+Math.sin(a.ph)*.05*w),.92);PR.set(-.6,-.1,-1)}
  // hands on the wall, one after the other, then up on it
  if(this.climb){const c=this.climb,m=Math.sin(c.u*6.283);if(c.k<=0){TL.set(.19,1.70+.17*Math.max(0,m),.27);TR.set(-.19,1.70+.17*Math.max(0,-m),.27);PL.set(1,-.5,-.35);PR.set(-1,-.5,-.35);for(const[q,g]of[['L',-m],['R',m]]){const u=.5+.5*g;b['t'+q].rotation.set(-.35-.95*u,0,q==='L'?.16:-.16);b['s'+q].rotation.x=.65+1.05*u;b['f'+q].rotation.x=-.25}b.spine.rotation.x+=.05}
   else{const o=c.o||0,u=Math.sin(Math.min(1,o*1.1)*3.14159);TL.set(.20,1.02,.34);TR.set(-.20,1.02,.34);PL.set(1,-.1,-.5);PR.set(-1,-.1,-.5);b.spine.rotation.x+=.55*u;b.chest.rotation.x+=.18*u;b.tL.rotation.set(-1.75*u,0,.12);b.sL.rotation.x=1.75*u+.05;b.tR.rotation.set(-.35*u,0,-.06);b.sR.rotation.x=.75*u+.05}}
  // reaching: down to the floor, to a seat, or over the shoulder
  if(this.bend>0){const T1=this.bendTo,k=this.bk=Math.min(1,(this.bk||0)+dt*4.2);if(T1==='shoulder'){TR.lerp(v3(-.10,1.36,.16),k);TL.lerp(v3(.10,1.34,.17),k*.8);PR.set(-1,-.4,.1)}else{const d=T1==='floor'?1:T1==='seat'?.62:.25;b.spine.rotation.x+=.62*d*k;b.chest.rotation.x+=.30*d*k;b.hips.position.y-=.24*d*k;b.hips.position.z-=.06*d*k;for(const q of['L','R']){b['t'+q].rotation.x-=.85*d*k;b['s'+q].rotation.x+=1.25*d*k;b['f'+q].rotation.x-=.4*d*k}TR.lerp(v3(-.13,1.02-.12*d,.50),k)}}else this.bk=Math.max(0,(this.bk||0)-dt*5);
  if(ge>.02&&!/phone|film/.test(ps)){const e=ge*.9,m=Math.sin(t*3.1),n=Math.sin(t*2.3+1);TR.lerp(v3(-.20+.05*n,1.14+.07*m,.27+.05*n),e*(ps.includes('smoke')||ps.includes('cup')?.0:1));TL.lerp(v3(.22+.04*m,1.08+.05*n,.24),e*(ps==='papers'?0:.65))}
  if(a.sh>.01){TR.lerp(v3(-.05,1.13+Math.sin(t*13)*.022*a.sh,.46),a.sh);PR.set(-.7,-1,-.4)}
  if(this.point){TR.set(-.16,1.33,.5);PR.set(-.6,-1,0)}
  if(this.wave){TR.set(-.28+Math.sin(t*9)*.07,1.62,.16);PR.set(-1,-.5,-.2)}
  if(a.laugh>.05&&!/phone/.test(ps))TL.lerp(v3(.05,1.04,.17),a.laugh*.8);
  const hk=this.snap?1:1-Math.exp(-dt*11);a.hl.lerp(TL,hk);a.hr.lerp(TR,hk);armIK(this,'L',a.hl,PL);armIK(this,'R',a.hr,PR);
  if(this.broom&&ps==='sweep')this.sweepAt();
  // head: look at someone, nod while talking
  let hx=0,hy=0;if(this.look){const L=this.look.isVector3?this.look:this.look.eyePos(Ed);const dx=L.x-this.pos.x,dz=L.z-this.pos.z,d=Math.hypot(dx,dz);let y=Math.atan2(dx,dz)-this.g.rotation.y;y=Math.atan2(Math.sin(y),Math.cos(y));hy=Math.max(-1.05,Math.min(1.05,y));if(Math.abs(y)>2.3)hy=0;hx=-Math.max(-.4,Math.min(.4,Math.atan2(L.y-this.eyeY(),d)))}else if(/phone/.test(ps))hx=.42;else hy=Math.sin(t*.31)*.16*(1-w);
  if(ps==='sitphone'&&this.look&&!this.talking&&!this.attend){hx=.42;hy=0}
  if(/smoke/.test(ps)){hx-=.2*(this.exh||0);if(this.cigTip){const g=this.draw?1:.45;this.cigTip.material.color.setRGB(1,.30+.25*g,.08+.1*g);this.cigTip.scale.setScalar(this.draw?1.35:1)}}
  a.hx+=(hx-a.hx)*(this.snap?1:kk);a.hy+=(hy-a.hy)*(this.snap?1:kk);const lean=b.spine.rotation.x+b.chest.rotation.x+b.hips.rotation.x;b.neck.rotation.set(a.hx*.4-lean*.45+a.talk*Math.sin(t*4.3)*.02,a.hy*.4,0);b.head.rotation.set(a.hx*.6-lean*.45+a.talk*Math.sin(t*5.1)*.035-a.laugh*.12,a.hy*.6-c*0,a.talk*Math.sin(t*2.2)*.03+Math.sin(t*.7)*.01);
  if(this.face){const o=this.talking?Math.max(0,.45+.55*Math.sin(t*15)*Math.sin(t*6.3+1)):this.laughing?.75:0;a.jaw+=(o-a.jaw)*(1-Math.exp(-dt*26));this.face.morphTargetInfluences[0]=a.jaw;this.nextBlink-=dt;if(this.nextBlink<0){a.bl=.13;this.nextBlink=1.6+R()*4.5}a.bl-=dt;this.lids.visible=a.bl>0}
  if(this.snap)this.snap=false;
  if(cam){const d=cam.position.distanceTo(this.pos);const v=d<(this.o.far||95)&&!(this.nearHide&&d<this.nearHide);if(this.g.visible!==v&&!this.hidden)this.g.visible=v;if(this.fine)this.fine.visible=d<15}}
 // the broom hangs between the two hands and always reaches the ground
 sweepAt(){const h=this.a.hl,l=this.a.hr,d=Ed.copy(l).sub(h).normalize();this.broom.position.set(h.x-REST[2][2],h.y-REST[2][3],h.z-REST[2][4]);this.broom.quaternion.setFromUnitVectors(DN,d)}
 eyeY(){return this.pos.y+(1.62-(.93-this.a.seat-.10)*this.a.sit)*this.sc}
 eyePos(v=v3(0,0,0)){const f=this.g.rotation.y;return v.set(this.pos.x+Math.sin(f)*.05,this.eyeY(),this.pos.z+Math.cos(f)*.05)}
 at(x,z,ry,pose){this.dest=null;this.pos.set(x,this.H?this.H(x,z,this.pos.y):this.pos.y,z);if(ry!==undefined)this.face_(ry);if(pose)this.setPose(pose);this.speed=0;this.a.v=0;this.snap=true;return this}
 face_(r){this.g.rotation.y=r;return this}
 faceTo(p){const q=p.pos||p;this.turnTo=Math.atan2(q.x-this.pos.x,q.z-this.pos.z);return this}
 setPose(p){if(p==='papers'&&!(this.pos.x>560&&this.pos.x<640))p='idle';this.pose=p;if(this.phone)this.phone.visible=/phone|film/.test(p);if(this.cig)this.cig.visible=/smoke/.test(p);if(this.cup)this.cup.visible=/cup/.test(p)||!!(!/phone/.test(p)&&this.o.cup&&!/sit$/.test(p));if(this.papers)this.papers.visible=p==='papers';if(this.bagM){const v=!/^sit/.test(p);for(const m of this.bagM)m.visible=v&&!this.bagOff;this.bagF.visible=!v&&(!this.bagOff||!!this.carry);if(this.bagHand&&this.carry)this.bagHand.visible=v}return this}
 walkTo(pts,sp=1.45){return new Promise(r=>{this.path=(Array.isArray(pts[0])?pts:[pts]).map(p=>v3(p[0],0,p[1]));this.dest=this.path.shift();this.ws=sp;this.done=r;if(this.pose.startsWith('sit'))this.setPose(this.o.papers?'papers':'idle')})}
 stop(){this.dest=null;this.speed=0;const d=this.done;this.done=null;d&&d()}
 walkStep(dt){const dx=this.dest.x-this.pos.x,dz=this.dest.z-this.pos.z,d=Math.hypot(dx,dz);if(d<.12+this.ws*dt){this.dest=this.path.shift()||null;if(!this.dest){this.speed=0;const f=this.done;this.done=null;f&&f()}return}this.speed=this.ws;const y=Math.atan2(dx,dz);let e=y-this.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));this.g.rotation.y+=e*Math.min(1,dt*8);this.pos.x+=dx/d*this.ws*dt;this.pos.z+=dz/d*this.ws*dt;if(this.H)this.pos.y+=(this.H(this.pos.x,this.pos.z,this.pos.y)-this.pos.y)*Math.min(1,dt*14)}
 turning(dt){if(this.turnTo===undefined||this.dest)return;let e=this.turnTo-this.g.rotation.y;e=Math.atan2(Math.sin(e),Math.cos(e));this.g.rotation.y+=e*Math.min(1,dt*6);if(Math.abs(e)<.01)this.turnTo=undefined}
}
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
const matVC=new T.MeshStandardMaterial({vertexColors:true,roughness:.82});
const NOLIDS=new T.MeshBasicMaterial();
let QUAL=1;export const setQuality=q=>{QUAL=q};
/* ---------- a named character ---------- */
export async function makeStar(id,hero=false){const o=CAST[id],P=new Person(o);P.id=id;
 const [e,tex]=await Promise.all([fetch(`heads/${id}.json`).then(r=>r.json()),new T.TextureLoader().loadAsync(`heads/${id}${QUAL>0?'':'_s'}.webp`)]);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=QUAL>0?8:2;const bmp=QUAL>0?await new T.TextureLoader().loadAsync(`heads/${id}_b.webp`):null;
 const short=o.top==='tee'||o.top==='polo',parts=[[short?'arms':'hands',e.skin,0,o.c],['pants',o.pants,/^#[3-6]/.test(o.pants)],['shoes',o.shoes],['soles',o.shoes==='#e9e7e2'||o.shoes==='#efeeea'?'#dcd9d2':'#c9c4ba']];
 P.skin(merged(id,parts),matVC);P.skin(geo(o.top),std(0xffffff,{map:clothTex(o,QUAL>0?1024:512),roughness:o.top==='bomber'?.72:.88,side:o.top==='coat'?T.DoubleSide:T.FrontSide}));
 if(o.under){const u=geo('tee').clone(),q=u.attributes.position=u.attributes.position.clone(),n=u.attributes.normal;for(let i=0;i<q.count;i++)q.setXYZ(i,q.getX(i)*(Math.abs(q.getX(i))>.17?.93:1)-n.getX(i)*.012,q.getY(i),q.getZ(i)-n.getZ(i)*.008);{const c1=new T.Color(o.under),c2=new T.Color(o.c),a=new Float32Array(q.count*3);for(let i=0;i<q.count;i++){const c=Math.abs(q.getX(i))<.088&&q.getZ(i)>-.01?c1:c2;a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}u.setAttribute('color',new T.BufferAttribute(a,3));P.skin(u,std(0xffffff,{vertexColors:true}))}}else if(o.top==='shirt'||o.top==='polo'||o.top==='bomber'){const u=new T.Mesh(new T.CylinderGeometry(.058,.085,.07,20,1),std(o.top==='bomber'?'#6b6a45':e.skin));P.prop('chest',u,0,1.432,-.022)}
 // head
 const H=new T.Group();H.scale.setScalar(1.13);H.rotation.x=.03;P.prop('head',H,0,1.503,.024);P.head=H;
 const sk=new T.MeshStandardMaterial({map:tex,color:0xc4c0be,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.17,roughness:.58,envMapIntensity:.75,...(bmp?{bumpMap:bmp,bumpScale:1.1}:{})});// sides of the head: colour carried from the front of the photo round to the ear, painted per vertex
 sk.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 side;varying vec4 vSide;varying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSide=side;vOP=position;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vSide;varying vec3 vOP;float hS(vec3 p){return fract(sin(dot(floor(p),vec3(12.99,78.23,37.72)))*43758.55);}').replace('#include <map_fragment>','#include <map_fragment>\nvec3 sC=vSide.rgb*vSide.rgb*(.93+.14*hS(vOP*1500.));diffuseColor.rgb=mix(diffuseColor.rgb,sC*diffuse,vSide.a);').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance=mix(totalEmissiveRadiance,emissive*sC,vSide.a);')};
 const g=new T.BufferGeometry(),p=dec(e.p);g.setAttribute('side',new T.BufferAttribute(dec(e.sc),4,true));g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('uv',new T.BufferAttribute(dec(e.uv),2));g.setIndex(new T.BufferAttribute(dec(e.i),1));g.computeVertexNormals();const jw=dec(e.jaw),mo=new Float32Array(p.length);for(let i=0;i<jw.length;i++){mo[i*3+1]=-.0085*jw[i]/255;mo[i*3+2]=-.0025*jw[i]/255}g.morphAttributes.position=[new T.BufferAttribute(mo,3)];g.morphTargetsRelative=true;
 const mk=(g,m,c=true)=>{const x=new T.Mesh(g,m);x.castShadow=c;x.receiveShadow=true;H.add(x);return x};P.face=mk(g,sk);
 const bg=(a,b,extra)=>{const q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(dec(a),3));q.setIndex(new T.BufferAttribute(dec(b),1));if(extra)extra(q);q.computeVertexNormals();return q};
 const hc=new T.Color(e.hair).multiplyScalar(.62);mk(bg(e.hp,e.hi),new T.MeshStandardMaterial({color:hc,roughness:.8}));
 mk(bg(e.np,e.ni,q=>{const c=dec(e.nc),f=new Float32Array(c.length),k=new T.Color();for(let i=0;i<c.length;i+=3){k.setRGB(c[i]/255,c[i+1]/255,c[i+2]/255,T.SRGBColorSpace);f[i]=k.r;f[i+1]=k.g;f[i+2]=k.b}q.setAttribute('color',new T.BufferAttribute(f,3))}),matVC);
 P.fine=new T.Group();H.add(P.fine);
 {const m=std(new T.Color(e.skin).multiplyScalar(.74),{roughness:.7});for(const d of[-1,1]){const x=mk(bg(BODY.ear.p,BODY.ear.i),m);x.position.set(d*.0735,e.ear-.002,-.050);x.rotation.set(-.12,d<0?Math.PI-.36+.72:-.36,d*-.12);x.scale.set(.95,.9,.9)}}
 P.lids=mk(bg(e.lp,e.li),std(e.lid,{side:T.DoubleSide,roughness:.6}),false);P.lids.visible=false;
 // wet eyes
 {const g2=P.lids.geometry,m=mk(g2,new T.MeshStandardMaterial({color:0x000000,roughness:.04,metalness:0,transparent:true,opacity:.16,envMapIntensity:3,side:T.DoubleSide,depthWrite:false}),false);m.receiveShadow=false;m.renderOrder=2;P.fine.add(m)}
 // beard, moustache and brow hairs
 {const n=g.attributes.normal,L=[[dec(e.bd),QUAL>0?(hero?3600:3000):700,0],[dec(e.bw),QUAL>0?620:0,1]],pos=[],nor=[],col=[],c=v3(0,0,0),N=v3(0,0,0),d=v3(0,0,0),q=v3(0,0,0),hh=new T.Color(e.hair).multiplyScalar(.8);for(const[ls,ct,br]of L){if(ls.length<(br?4:25))continue;const cn=Math.min(ct,ls.length*(br?7:9));for(let k=0;k<cn;k++){const i=ls[R()*ls.length|0];c.fromArray(p,i*3);N.set(n.getX(i),n.getY(i),n.getZ(i));c.x+=(R()-.5)*.0042;c.y+=(R()-.5)*.0042;c.addScaledVector(N,.0003);if(br)d.set(Math.sign(c.x)*1,.25-Math.abs(c.x)*5,-.2);else d.set(c.x*3+(R()-.5)*.5,-1,.05+(R()-.5)*.3);d.addScaledVector(N,-d.dot(N)).normalize().addScaledVector(N,br?.1:.24+.2*R()).normalize();const Ln=(br?.0042:.0043)*(.6+.8*R()),W=.00022+.00016*R();q.crossVectors(d,N).normalize().multiplyScalar(W);const v=.4+R()*.8;pos.push(c.x-q.x,c.y-q.y,c.z-q.z,c.x+q.x,c.y+q.y,c.z+q.z,c.x+d.x*Ln,c.y+d.y*Ln,c.z+d.z*Ln);for(let z=0;z<3;z++){nor.push(N.x,N.y,N.z);col.push(hh.r*v,hh.g*v,hh.b*v)}}}
  if(pos.length){const s=new T.BufferGeometry();s.setAttribute('position',new T.Float32BufferAttribute(pos,3));s.setAttribute('normal',new T.Float32BufferAttribute(nor,3));s.setAttribute('color',new T.Float32BufferAttribute(col,3));P.fine.add(new T.Mesh(s,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.7})))}}
 {const sd=dec(e.sd),n=g.attributes.normal,cnt=QUAL>0?(hero?7500:5200):1500,pos=new Float32Array(cnt*9),nor=new Float32Array(cnt*9),col=new Float32Array(cnt*9),c=v3(0,0,0),N=v3(0,0,0),d=v3(0,0,0),q=v3(0,0,0);let k=0,gd=0;const hh=new T.Color(e.hair);
  while(k<cnt&&gd++<cnt*5){const i=sd[R()*sd.length|0];c.fromArray(p,i*3);const top=Math.min(1,Math.max(0,(c.y-e.ear-.045)/.05));if(c.z>.0&&(top<.75||R()<.45))continue;N.set(n.getX(i),n.getY(i),n.getZ(i));c.addScaledVector(N,.002+.004*top*R());c.x+=(R()-.5)*.008;c.y+=(R()-.5)*.008;c.z+=(R()-.5)*.008;d.set(.45*top+(R()-.5)*.4,-.75*(1-top),.65*top-.35*(1-top)+(R()-.5)*.35);d.addScaledVector(N,-d.dot(N)).normalize().addScaledVector(N,.12+.2*R()).normalize();const L=(.006+.013*top)*(.6+.7*R()),W=.00042+.0003*R();q.crossVectors(d,N).normalize().multiplyScalar(W);const v=.35+R()*.75;const a=[c.x-q.x,c.y-q.y,c.z-q.z,c.x+q.x,c.y+q.y,c.z+q.z,c.x+d.x*L,c.y+d.y*L-.0015*top,c.z+d.z*L];pos.set(a,k*9);for(let z=0;z<3;z++){nor.set([N.x,N.y,N.z],k*9+z*3);col.set([hh.r*v,hh.g*v,hh.b*v],k*9+z*3)}k++}
  const s=new T.BufferGeometry();s.setAttribute('position',new T.BufferAttribute(pos,3));s.setAttribute('normal',new T.BufferAttribute(nor,3));s.setAttribute('color',new T.BufferAttribute(col,3));P.fine.add(new T.Mesh(s,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.65})))}
 props(P,o);P.setPose(o.papers?'papers':o.cup?'cup':'idle');P.snap=true;P.update(.016);return P}
function props(P,o){const add=(b,m,x,y,z)=>P.prop(b,m,x,y,z);
 {const G=new T.Group();const m=new T.Mesh(new T.BoxGeometry(.074,.15,.009),std(0x17181b,{roughness:.35}));G.add(m);const s=new T.Mesh(new T.PlaneGeometry(.066,.138),new T.MeshBasicMaterial({color:0x9fc7e8}));s.position.z=.0052;s.rotation.y=0;G.add(s);G.rotation.set(-1.9,Math.PI,0);P.phone=add('hR',G,-.335,.84,.075);G.position.set(-.012,-.085,.055);G.visible=false}
 {const m=new T.Mesh(new T.CylinderGeometry(.0046,.0046,.058,10),std(0xf6f3ec));const fl=new T.Mesh(new T.CylinderGeometry(.0048,.0048,.026,10),std(0xc98f4e));fl.position.y=-.042;m.add(fl);const as=new T.Mesh(new T.CylinderGeometry(.0044,.0047,.009,8),std(0x8f8b86));as.position.y=.0335;m.add(as);const e=new T.Mesh(new T.SphereGeometry(.0050,8,6),new T.MeshBasicMaterial({color:0xff6a2a}));e.position.y=.0375;m.add(e);m.rotation.set(1.95,.0,.35);P.cig=add('hR',m,-.35,.8,.06);m.position.set(-.022,-.128,.052);m.visible=false;P.cigTip=e}
 if(o.cup){const G=new T.Mesh(new T.CylinderGeometry(.036,.027,.085,20),std(0x7a2420));const lid=new T.Mesh(new T.CylinderGeometry(.0325,.0325,.004,20),std(0x3a1d10));lid.position.y=.041;G.add(lid);P.cup=add('hR',G,-.35,.8,.06);G.position.set(-.012,-.075,.06);G.rotation.set(1.35,0,0)}
 if(o.papers){const G=new T.Group();for(let i=0;i<4;i++){const m=new T.Mesh(new T.BoxGeometry(.21,.297,.002),std(0xf6f4ec));m.position.set(i*.004,i*.005,i*.004);m.rotation.z=(i-1.5)*.05;G.add(m)}G.rotation.set(-.3,0,0);P.papers=add('chest',G,.02,1.16,.20)}
 if(o.beads){const G=new T.Group();for(let i=0;i<22;i++){const a=i/22*6.283,b=new T.Mesh(sph,std(0x141416,{roughness:.3}));b.scale.setScalar(.0055);b.position.set(Math.sin(a)*.022,-.05+Math.cos(a)*.055,0);G.add(b)}P.beads=add('hR',G,-.35,.8,.05);G.position.set(-.02,-.13,.03)}
 if(o.bag){const B=std(o.bag),G=new T.Group();const m=new T.Mesh(new T.CapsuleGeometry(.125,.17,6,14),B);m.scale.set(1.12,1,.62);G.add(m);const m2=new T.Mesh(new T.CapsuleGeometry(.09,.06,6,12),B);m2.scale.set(1.15,1,.55);m2.position.set(0,-.07,-.075);G.add(m2);add('chest',G,0,1.18,-.215);for(const s of[-1,1]){const c=new T.CatmullRomCurve3([v3(s*.09,1.36,-.16),v3(s*.115,1.435,-.05),v3(s*.115,1.38,.085),v3(s*.125,1.22,.135),v3(s*.165,1.06,.06),v3(s*.13,1.02,-.12)]);const t=new T.Mesh(new T.TubeGeometry(c,24,.016,6),B);t.scale.set(1,1,1);add('chest',t,0,0,0);t.position.set(0,-1.2,0);(P.bagM||=[G]).push(t)}P.bagF=G.clone();P.bagF.position.set(.31,.2,.4);P.bagF.rotation.set(-.12,.5,0);P.bagF.scale.setScalar(.9);P.bagF.traverse(m=>{m.castShadow=true});P.bagF.visible=false;P.g.add(P.bagF)}
}
/* ---------- background students: no facial features ---------- */
const NG={},NL={};
// cheap far version: snap vertices to a small grid and drop the triangles that collapse
const coarse=(g,c=.034)=>{const p=g.attributes.position.array,ix=g.index.array,m=new Map(),r=new Uint16Array(p.length/3),o=[];for(let i=0;i<r.length;i++){const k=Math.round(p[i*3]/c)+','+Math.round(p[i*3+1]/(c*1.25))+','+Math.round(p[i*3+2]/c)+','+(g.attributes.color.array[i*3]*40|0);if(!m.has(k))m.set(k,i);r[i]=m.get(k)}for(let i=0;i<ix.length;i+=3){const a=r[ix[i]],b=r[ix[i+1]],d=r[ix[i+2]];if(a!==b&&b!==d&&a!==d)o.push(a,b,d)}const q=g.clone();q.setIndex(o);return q};const matVC2=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,side:T.DoubleSide});
const rigid=(g,b,...ms)=>{for(const m of ms)g.applyMatrix4(m);const n=g.attributes.position.count,si=new Uint8Array(n*4),sw=new Uint8Array(n*4);for(let i=0;i<n;i++){si[i*4]=b;sw[i*4]=255}g.setAttribute('skinIndex',new T.BufferAttribute(si,4));g.setAttribute('skinWeight',new T.BufferAttribute(sw,4,true));return g};
const mS=(x,y,z)=>new T.Matrix4().makeScale(x,y,z),mT=(x,y,z)=>new T.Matrix4().makeTranslation(x,y,z),mX=a=>new T.Matrix4().makeRotationX(a);
const shell=(rows,cols,f,wf)=>{const p=[],si=[],sw=[],ix=[];for(let r=0;r<rows;r++)for(let c=0;c<=cols;c++){const v=f(r/(rows-1),c/cols*Math.PI*2+Math.PI);p.push(...v);const w=wf(v);let q=0;for(let k=0;k<4;k++){const e=w[k]||[0,0];si.push(e[0]);const u=k===3?255-q:Math.min(255-q,Math.round(e[1]*255));q+=u;sw.push(u)}}for(let r=0;r<rows-1;r++)for(let c=0;c<cols;c++){const a=r*(cols+1)+c,b=a+1,d=a+cols+1;ix.push(a,b,d,b,d+1,d)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(p),3));g.setIndex(ix);g.computeVertexNormals();const n=g.attributes.normal;for(let r=0;r<rows;r++){const a=r*(cols+1),b=a+cols,x=n.getX(a)+n.getX(b),y=n.getY(a)+n.getY(b),z=n.getZ(a)+n.getZ(b),l=Math.hypot(x,y,z)||1;for(const k of[a,b])n.setXYZ(k,x/l,y/l,z/l)}g.setAttribute('skinIndex',new T.BufferAttribute(new Uint8Array(si),4));g.setAttribute('skinWeight',new T.BufferAttribute(new Uint8Array(sw),4,true));return g};
const ss=(a,b,x)=>{if(a>b)return 1-ss(b,a,x);x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},lp=(L,y)=>{for(let i=0;i<L.length-1;i++)if(y<=L[i][0]&&y>=L[i+1][0]){const k=(L[i][0]-y)/(L[i][0]-L[i+1][0]);return L[i].map((v,j)=>v+(L[i+1][j]-v)*k)}return y>L[0][0]?L[0]:L[L.length-1]};
// scarf over the head: closed everywhere except an oval round the face
const scarfHead=()=>shell(13,26,(u,b)=>{const A0=.60,lip=u<.001?.93:u<.09?1.035:1.0,a=A0+(Math.PI-A0)*Math.max(0,(u-.08)/.92),k=(1+.012*Math.sin(b*5+a*3))*lip;return[.0945*Math.sin(a)*Math.cos(b)*k,1.606+(.128*Math.sin(a)*Math.sin(b)-.012*Math.max(0,-Math.sin(b))*Math.sin(a))*k,.002+.113*Math.cos(a)*(k>1?1.0:k)]},()=>[[4,1]]);
// and round the neck, down over the shoulders and the chest
const DR=[[1.575,.066,.078,.006],[1.52,.078,.090,.000],[1.485,.090,.098,-.006],[1.455,.118,.110,-.012],[1.43,.160,.121,-.014],[1.40,.197,.134,-.012],[1.36,.214,.146,-.008],[1.31,.212,.152,-.002],[1.25,.200,.153,.002],[1.20,.192,.150,.004]];
const scarfNeck=()=>shell(15,26,(u,t)=>{const f=Math.max(0,Math.cos(t)),y=1.575-u*(.265+.09*f),q=lp(DR,y),bk=Math.cos(t)<0?1+.30*ss(1.54,1.43,y):1,k=1+.016*Math.sin(t*6+y*22)*ss(1.5,1.38,y);return[q[1]*Math.sin(t)*k,y,q[3]+q[2]*Math.cos(t)*k*bk]},v=>{const h=ss(1.43,1.52,v[1]);return[[4,h],[2,1-h]]});
// a long skirt; the lower part is shared between the legs so it bends when she sits or walks
const SK=[[1.02,.146,.114],[.95,.152,.122],[.86,.166,.134],[.79,.184,.152],[.70,.194,.158],[.5,.198,.166],[.30,.205,.178],[.10,.216,.19]];
const skirt=()=>shell(17,28,(u,t)=>{const y=1.02-u*.925,q=lp(SK,y),k=1+.022*Math.sin(t*8)*ss(.8,.2,y);return[q[1]*Math.sin(t)*k,y,-.004+q[2]*Math.cos(t)*k]},v=>{const l=ss(-.11,.11,v[0]),h=ss(.80,.93,v[1]),s=1-ss(.44,.58,v[1]);const L=[[0,h],[11,(1-h)*l*(1-s)],[14,(1-h)*(1-l)*(1-s)],[12,(1-h)*l*s],[15,(1-h)*(1-l)*s]].sort((a,b)=>b[1]-a[1]).slice(0,4),t=L.reduce((a,b)=>a+b[1],0);return L.map(e=>[e[0],e[1]/t])});
export function makeNPC(i,girl,kit){const cols=['#2f3b4c','#7b2f2f','#d8d3c6','#3f5a49','#8a8f98','#22252b','#b7906a','#51627d','#e6e2d8','#6a4a63','#35506b','#a3553d'],pc=['#2a3344','#3d5573','#1f2126','#8d7f68','#4b4e55'],sk=['#cf9f7f','#c08d6b','#dcb093'],hc=['#1b1614','#2c211b','#3a2a20'];const o={h:girl?160+i%5*2.5:168+i*5%17,far:75,thin:.94+(i*7%5)*.035};const P=new Person(o);
 const L=i%26,key=(girl?'g':'b')+L+(kit?kit.c+(kit.p||'')+(kit.k||''):''),top=girl?'long':kit?'tee':['tee','shirt','long','bomber','polo'][L%5],short=top==='tee'||top==='polo',safe=c=>girl&&c==='#b7906a'?'#5b463c':c,tc=kit?kit.c:safe(cols[(L*7+3)%12]);
 if(!NG[key]){const pa=[[short?'arms':'hands',sk[L%3],0,tc],['pants',girl?tc:kit&&kit.p||pc[L%5]],['shoes',L%2?'#e8e6e0':'#2a2a2d'],['soles','#cfcac0'],[top,tc],
  [rigid(new T.SphereGeometry(1,16,12),4,mS(.076,.112,.094),mT(0,1.6,.012)),sk[L%3]],[rigid(new T.CylinderGeometry(.05,.056,.13,12),4,mT(0,1.48,-.018)),sk[L%3]]];
  if(girl){let hj=safe(cols[(L*5+1)%12]);if(hj===tc)hj=safe(cols[(L*5+4)%12]);pa.push([scarfHead(),hj],[scarfNeck(),hj],[skirt(),tc])}
  else pa.push([rigid(new T.SphereGeometry(1,16,12,0,6.284,0,1.55),4,mS(.082,.112,.102),mX(-.32),mT(0,1.618,.004)),hc[L%3]]);
  if(kit&&kit.k==='work')pa.push([rigid(new T.CylinderGeometry(.093,.097,.075,20),4,mS(1,1,1.12),mT(0,1.69,.004)),kit.cap],[rigid(new T.CylinderGeometry(.1,.1,.01,20,1,false,-1.1,2.2),4,mS(.92,1,1.2),mX(.2),mT(0,1.66,.055)),kit.cap],...[1.02,1.2].map(y=>[rigid(new T.CylinderGeometry(.178,.178,.035,28,1,true),y>1.1?2:1,mS(1,1,.74),mT(0,y,-.002)),'#e9edf0']));
  if(L%3===1&&!kit){const bc=['#23262b','#4a3a2c','#2c3f55'][L%3===1?(L/3|0)%3:0];pa.push([rigid(new T.CapsuleGeometry(.12,.17,4,10),2,mS(1.1,1,.6),mT(0,1.18,-.2)),bc]);for(const e of[-1,1])pa.push([rigid(new T.TorusGeometry(.13,.014,5,12,3.4),2,new T.Matrix4().makeRotationY(Math.PI/2),mT(e*.115,1.28,-.02)),bc])}
  NG[key]=merged(key,pa);NL[key]=coarse(NG[key]);if(L%3===1&&!kit){NG[key+'n']=merged(key,pa.slice(0,-3));NL[key+'n']=coarse(NG[key+'n'])}}
 P.skin(NG[key],girl?matVC2:matVC);P.npc=true;P.girl=girl;P.hasBag=L%3===1&&!kit;P.lod=[NG[key],NL[key]];P.wear=b=>{if(!P.hasBag||P.bagOn===b)return;P.bagOn=b;const k=b?key:key+'n';P.lod=[NG[k],NL[k]];P.lo=undefined;P.meshes[0].geometry=NG[k]};P.bagOn=true;
 {const G=new T.Group(),m=new T.Mesh(new T.BoxGeometry(.074,.15,.009),std(0x17181b,{roughness:.35})),q=new T.Mesh(new T.PlaneGeometry(.066,.138),new T.MeshBasicMaterial({color:0x9fc7e8}));q.position.z=.0052;G.add(m,q);G.rotation.set(-1.9,Math.PI,0);P.phone=P.prop('hR',G,-.335,.84,.075);G.position.set(-.012,-.085,.055);G.visible=false}
 {const G=new T.Mesh(new T.CylinderGeometry(.036,.027,.085,12),std(i%2?0xefe9dc:0x7a2420));P.cup=P.prop('hR',G,-.35,.8,.06);G.position.set(-.012,-.075,.06);G.rotation.set(1.35,0,0);G.visible=false}
 P.setPose('idle');P.snap=true;P.update(.016);return P}
/* ---------- cleaning workers ---------- */
export function makeWorker(i){const P=makeNPC(i,false,{c:'#d8691f',p:'#2c4a5e',k:'work',cap:'#2c4a5e'});const G=new T.Group(),m=(g,c,y,z=0)=>{const o=new T.Mesh(g,std(c));o.position.set(0,y,z);o.castShadow=true;G.add(o)};m(new T.CylinderGeometry(.013,.013,1.5,8),'#b98a4e',-.55);m(new T.BoxGeometry(.40,.05,.07),'#7d4a2a',-1.27);m(new T.BoxGeometry(.42,.12,.09),'#c9a552',-1.345);P.broom=G;P.b.chest.add(G);P.setPose('sweep');P.o.far=95;return P}
/* ---------- the guard at the main gate ---------- */
export function makeGuard(){const P=new Person({h:188,thin:1.24,far:95}),sk='#94643f',nv='#18233a';
 P.skin(merged('guard',[['arms',sk],['pants','#10151f'],['shoes','#141416'],['soles','#141416'],['shirt',nv],
  [rigid(new T.SphereGeometry(1,22,16),4,mS(.084,.114,.098),mT(0,1.6,.012)),sk],[rigid(new T.CylinderGeometry(.066,.078,.14,16),4,mT(0,1.475,-.018)),sk],[rigid(new T.SphereGeometry(1,20,14,0,6.284,0,1.5),4,mS(.09,.1,.106),mX(-.16),mT(0,1.622,.006)),'#17120f'],
  // cap with a peak and a badge
  [rigid(new T.CylinderGeometry(.103,.095,.062,24),4,mS(1,1,1.1),mX(-.08),mT(0,1.682,.006)),nv],[rigid(new T.CylinderGeometry(.092,.105,.022,24),4,mS(1,1,1.1),mX(-.08),mT(0,1.722,.003)),nv],[rigid(new T.CylinderGeometry(.1,.1,.009,24,1,false,-1.1,2.2),4,mS(.92,1,1.15),mX(.22),mT(0,1.652,.05)),'#0c0f16'],[rigid(new T.CylinderGeometry(.015,.015,.012,8),4,mX(1.5),mT(0,1.69,.116)),'#d9b24a'],
  // belly, belt, radio, epaulettes
  [rigid(new T.SphereGeometry(1,22,16),1,mS(.152,.15,.12),mT(0,1.055,.045)),nv],[rigid(new T.CylinderGeometry(.165,.165,.05,28),0,mS(1,1,.79),mT(0,.915,.012)),'#0b0c0f'],[rigid(new T.BoxGeometry(.055,.04,.015),0,mT(0,.915,.147)),'#c9a24a'],[rigid(new T.BoxGeometry(.045,.11,.04),0,mT(-.165,.9,.05)),'#15171b'],[rigid(new T.CylinderGeometry(.005,.005,.1,6),0,mT(-.175,1.0,.05)),'#15171b'],
  ...[-1,1].map(e=>[rigid(new T.BoxGeometry(.1,.014,.05),2,new T.Matrix4().makeRotationZ(-e*.42),mT(e*.12,1.43,-.015)),'#c9a24a'])]),matVC);
 const lab=(t,w,h,x,y,z,bg,ry=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:canvasTex(256,Math.round(256*h/w),(g,W,Hh)=>{g.fillStyle=bg;g.fillRect(0,0,W,Hh);g.strokeStyle='#d9b24a';g.lineWidth=8;g.strokeRect(4,4,W-8,Hh-8);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`800 ${Hh*.62}px Cairo`;g.fillText(t,W/2,Hh*.56,W*.86)}),roughness:.8}));m.rotation.y=ry;return P.prop('chest',m,x,y,z)};lab('أمن',.095,.045,.085,1.285,.127,'#101828').rotation.x=-.12;lab('أمن الجامعة',.2,.062,0,1.31,-.162,'#101828',Math.PI);
 P.npc=true;P.setPose('clasp');P.snap=true;P.update(.016);return P}
