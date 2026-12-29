// Real windows: a surface that shows the plaza as it is right now, with sashes that open.
import * as T from 'three';
// One material per opening-pair: the picture is rendered from the matching place, sharp when you are close and blurred from far away.
export const viewMat=()=>new T.ShaderMaterial({uniforms:{t:{value:null},vp:{value:new T.Matrix4()},k:{value:1},e:{value:new T.Vector3()},r:{value:new T.Vector2(6,19)},l:{value:4.2}},side:T.DoubleSide,fog:false,
 vertexShader:'varying vec4 c;varying vec3 q;uniform mat4 vp;void main(){vec4 w=modelMatrix*vec4(position,1.);q=w.xyz;c=vp*w;gl_Position=projectionMatrix*viewMatrix*w;}',
 fragmentShader:`varying vec4 c;varying vec3 q;uniform sampler2D t;uniform float k,l;uniform vec2 r;uniform vec3 e;
void main(){vec2 u=clamp(c.xy/c.w*.5+.5,.001,.999);float b=smoothstep(r.x,r.y,distance(q,e));vec3 o;
if(b<.004)o=textureLod(t,u,0.).rgb;else{float L=b*l;vec2 p=exp2(L)*1.1/vec2(textureSize(t,0));o=textureLod(t,u,L).rgb*.2;for(int i=0;i<8;i++){float a=float(i)*.7854;o+=textureLod(t,clamp(u+vec2(cos(a),sin(a))*p*(i%2==0?1.:1.7),.001,.999),L).rgb*.1;}o=mix(o,vec3(dot(o,vec3(.333)))*1.08+.02,.16*b);}
gl_FragColor=vec4(o*k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
export const VIEW={mat:viewMat()};
// what stands in an opening while nobody is near enough to look through it
export const FAR=new T.MeshBasicMaterial({color:0xbfd3dc,side:T.DoubleSide});
// the inside of a doorway, from depth a to depth b behind it: back, sides, floor and ceiling in one piece
export const nook=(w,h,a,b,y=.012)=>{b-=.025;w-=.03;h-=.012;const P=[],U=[],q=(p,u)=>{for(const i of[0,1,2,0,2,3]){P.push(...p[i]);U.push(...u[i])}},W=w/2,e=[[0,0],[1,0],[1,1],[0,1]],s=[[0,0],[.02,0],[.02,1],[0,1]];q([[-W,y,-b],[W,y,-b],[W,h,-b],[-W,h,-b]],e);if(b>a){q([[-W,y,-a],[-W,y,-b],[-W,h,-b],[-W,h,-a]],s);q([[W,y,-b],[W,y,-a],[W,h,-a],[W,h,-b]],s);q([[-W,y,-a],[W,y,-a],[W,y,-b],[-W,y,-b]],s);q([[-W,h,-b],[W,h,-b],[W,h,-a],[-W,h,-a]],s)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.computeVertexNormals();return g};
const S=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.5,...o});let MF,MG;
// ax = world x of the wall point, y = middle height, ry = direction into the room
export function makeWindow(G,x,y,z,ry,w,h,can=false){MF||=S(0x24443a,{metalness:.25});MG||=S(0xcfe6ea,{transparent:true,opacity:.13,metalness:.5,roughness:.03,depthWrite:false,side:T.DoubleSide,envMapIntensity:1.6});
 const F=new T.Group();F.position.set(x,y,z);F.rotation.y=ry;G.add(F);const v=new T.Mesh(new T.PlaneGeometry(w,h),VIEW.mat);v.position.z=.012;F.add(v);
 const b=(P,a,c,d,e,f,g)=>{const m=new T.Mesh(new T.BoxGeometry(e,f,g),MF);m.position.set(a,c,d);m.castShadow=true;m.receiveShadow=true;P.add(m);return m};
 for(const e of[-1,1]){b(F,e*(w/2+.03),0,.05,.08,h+.14,.12);b(F,0,e*(h/2+.03),.05,w+.14,.08,.12)}const sill=new T.Mesh(new T.BoxGeometry(w+.3,.05,.24),S(0xe6e2d8,{roughness:.6}));sill.position.set(0,-h/2-.09,.1);sill.receiveShadow=true;F.add(sill);
 const sash=[-1,1].map(e=>{const s=new T.Group(),q=w/2;s.position.set(e*w/2,0,.07);F.add(s);for(const u of[0,1])b(s,-e*(u*(q-.05)+.025),0,0,.05,h,.045);for(const u of[-1,1])b(s,-e*q/2,u*(h/2-.025),0,q,.05,.045);const g=new T.Mesh(new T.PlaneGeometry(q-.1,h-.1),MG);g.position.x=-e*q/2;g.renderOrder=3;s.add(g);const k=b(s,-e*(q-.05),-.05,.04,.025,.14,.03);return s});
 return{x,y,z,ry,w,h,can,view:v,sash,o:0,open:false,r:Math.hypot(w,h)/2}}
export const swing=(q,dt)=>{const t=q.open?1:0;if(q.o===t)return;q.o+=Math.max(-dt*1.3,Math.min(dt*1.3,t-q.o));const k=q.o*q.o*(3-2*q.o);q.sash[1].rotation.y=k*1.75;q.sash[0].rotation.y=-k*1.5};
