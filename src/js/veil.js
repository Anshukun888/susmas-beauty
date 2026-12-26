import {WebGLRenderer,Scene,PerspectiveCamera,PlaneGeometry,ShaderMaterial,Mesh,DoubleSide} from 'three';
// A sheet of red organza with a gold scalloped hem. lift 0 = hanging, 1 = gathered away above.
const vs=`uniform float L,T,W,H;uniform vec2 M;varying vec2 u;varying vec3 n,p;
vec3 cloth(vec2 q){float x=q.x*2.-1.,d=1.-q.y;
 float l=smoothstep(0.,1.,clamp(L*1.5-.5*pow(abs(x),2.1),0.,1.));
 float g=1.-l*.93;float y=-d*H*g;
 float a=mix(.018,.05,l)*H;
 float pl=sin(x*15.+sin(d*3.+T*.5)*.8)*.55+sin(x*31.+1.7+d*2.)*.22;
 float ho=sin(d*26.+x*2.)*l;
 float wind=sin(T*1.1+x*3.+d*4.)*.35*d+sin(T*.7-x*5.)*.18*d;
 float z=a*(pl*(.5+d*.8)+ho*1.1+wind*1.3)+l*H*.10*sin(d*3.1416)+ (M.x*x+M.y*(d-.5))*H*.03*d;
 float X=x*W*.5*(1.-.10*l*sin(d*3.14))+sin(T*.9+d*3.)*W*.006*d;
 float sag=(1.-x*x)*H*.045*(1.-l);
 return vec3(X,y-sag*d,z);}
void main(){u=uv;float e=.004;vec3 a=cloth(uv),b=cloth(uv+vec2(e,0.)),c=cloth(uv+vec2(0.,e));n=normalize(cross(b-a,c-a));p=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(a,1.);}`;
const fs=`precision highp float;uniform float T,W,H,A;varying vec2 u;varying vec3 n,p;
float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5);}
void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;
 float nx=floor(W/46.);float sx=fract(u.x*nx)*2.-1.;float hem=.018*sqrt(max(0.,1.-sx*sx));
 float y=u.y*H/900.;if(y<.018-hem)discard;
 vec3 l=normalize(vec3(-.45,.6,.75));float d=max(dot(N,l),0.),r=pow(1.-abs(N.z),1.1);
 vec3 red=mix(vec3(.36,.012,.035),vec3(.86,.05,.09),d);red+=pow(max(dot(reflect(-l,N),vec3(0.,0.,1.)),0.),18.)*vec3(.5,.18,.14);
 float al=mix(.60,.97,smoothstep(.0,.75,r));
 float wv=(sin(u.x*W*2.1)*sin(u.y*H*2.1))*.03;al+=wv;
 vec3 gold=mix(vec3(.45,.24,.05),vec3(1.,.83,.45),d)+pow(max(dot(reflect(-l,N),vec3(0.,0.,1.)),0.),10.)*.5;
 float b=smoothstep(.040,.036,y-.018+hem*.0)*1.;float b2=smoothstep(.004,.002,abs(y-.058));
 vec2 g=vec2(u.x*W,u.y*H)/74.;vec2 id=floor(g);vec2 f=fract(g+vec2(mod(id.y,2.)*.5,0.))-.5;float an=atan(f.y,f.x);float fl=max(smoothstep(.062,.045,length(f)*(1.+.34*cos(an*8.))),smoothstep(.018,.008,length(f-vec2(0.,-.13))))*step(.075,y);
 float gm=max(max(b,b2),fl);float tw=.75+.6*step(.93,h(id+floor(T*2.)))*fl;
 vec3 col=mix(red,gold*tw,gm);al=max(al,gm*.98);gl_FragColor=vec4(col,al*A);}`;
export function makeVeil(canvas){
 const r=new WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'});
 r.setPixelRatio(Math.min(devicePixelRatio,innerWidth<821?1.5:1.6));
 const s=new Scene,cam=new PerspectiveCamera(32,1,10,9000);
 const m=new ShaderMaterial({vertexShader:vs,fragmentShader:fs,transparent:true,side:DoubleSide,depthWrite:false,uniforms:{L:{value:1},T:{value:0},W:{value:1},H:{value:1},A:{value:1},M:{value:{x:0,y:0}}}});
 const me=new Mesh(new PlaneGeometry(1,1,170,150),m);me.frustumCulled=false;s.add(me);let vw=1,vh=1;
 return{size(w,h){vw=w;vh=h;r.setSize(w,h,false);cam.aspect=w/h;cam.position.z=h/2/Math.tan(16*Math.PI/180);cam.updateProjectionMatrix()},
  place(cx,top,w,h){me.position.set(cx-vw/2,vh/2-top,0);m.uniforms.W.value=w;m.uniforms.H.value=h},
  draw(L,t,a=1,mx=0,my=0){const u=m.uniforms;u.L.value=L;u.T.value=t;u.A.value=a;u.M.value.x=mx;u.M.value.y=my;r.render(s,cam)},
  end(){m.dispose();me.geometry.dispose();r.dispose();r.forceContextLoss()}}
}
