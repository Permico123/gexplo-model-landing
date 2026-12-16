if(!document.body.classList.contains('no3d')){
const G=`
uniform float uThrow,uOil;
float terrain(vec2 q){return 1.2+2.7*exp(-(pow(q.x-5.,2.)+pow(q.y+4.5,2.))/24.)+1.5*exp(-(pow(q.x+7.5,2.)+pow(q.y-2.,2.))/28.)+.36*sin(.55*q.x+.3*q.y)+.24*sin(.9*q.y-.4*q.x+1.)+.1*sin(1.7*q.x+1.1*q.y)+.05*sin(3.1*q.y-2.3*q.x);}
float warp(vec2 q){return 1.25*sin(.27*q.x+.16*q.y+.5)+.75*sin(.24*q.y-.12*q.x+1.3)+.1*sin(.9*q.x+.7*q.y);}
float fault(vec3 p){return .93*p.x+.36*p.z+.32*p.y-5.6;}
float con(int i,vec2 q){float d=i==0?0.2:i==1?-1.5:i==2?-2.7:i==3?-4.6:-6.3;float k=i==0?.75:i==1?.95:1.1;return d+k*warp(q)+.09*sin(float(i)*2.1+1.1*q.x-.6*q.y);}
int lithS(vec3 p,float hang){float y=p.y+hang*uThrow;vec2 q=p.xz;if(y>con(0,q))return 0;if(y>con(1,q))return 1;if(y>con(2,q))return 2;if(y>con(3,q))return 3;if(y>con(4,q))return 4;return 5;}
int lith(vec3 p){return lithS(p,step(0.,fault(p)));}
float gOil(vec3 p){p.y+=step(0.,fault(p))*uThrow;vec2 q=p.xz;float m=.5*(con(1,q)+con(2,q));float h=.36+.16*(con(1,q)-con(2,q));return exp(-pow((p.y-m)/h,2.))*(.78+.3*sin(.34*p.x+.7)*cos(.31*p.z-.5)+.16*sin(.8*p.z+.5*p.x));}
float grade(vec3 p){if(uOil>.5)return gOil(p);p.y+=step(0.,fault(p))*uThrow;vec3 d=p-vec3(.6,-3.1,.8);float c=.88,s=.47;d=vec3(c*d.x+s*d.z,d.y+.16*d.x,-s*d.x+c*d.z);
float w=1.+.22*sin(1.3*p.x+.7*p.y)+.18*sin(1.1*p.z-1.4*p.y)+.1*sin(2.6*p.x+2.1*p.z);
return w*(.95*exp(-(d.x*d.x/13.+d.y*d.y/1.9+d.z*d.z/4.6))+.7*exp(-(pow(d.x-3.4,2.)/4.+pow(d.y+1.5,2.)/1.5+pow(d.z+1.2,2.)/2.6))+.5*exp(-(pow(d.x+4.2,2.)/5.+pow(d.y-.9,2.)/.9+pow(d.z-1.6,2.)/2.4)));}
float wt(vec2 q){return -.55+.6*(terrain(q)-1.2);}
void cons(vec2 q,out float c[5]){float w=warp(q),a=1.1*q.x-.6*q.y;c[0]=.2+.75*w+.09*sin(a);c[1]=-1.5+.95*w+.09*sin(2.1+a);c[2]=-2.7+1.1*w+.09*sin(4.2+a);c[3]=-4.6+1.1*w+.09*sin(6.3+a);c[4]=-6.3+1.1*w+.09*sin(8.4+a);}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
`;
const S=Math.sin,E=Math.exp,TH=1.55;
const terrain=(x,z)=>1.2+2.7*E(-((x-5)**2+(z+4.5)**2)/24)+1.5*E(-((x+7.5)**2+(z-2)**2)/28)+.36*S(.55*x+.3*z)+.24*S(.9*z-.4*x+1)+.1*S(1.7*x+1.1*z)+.05*S(3.1*z-2.3*x);
const warp=(x,z)=>1.25*S(.27*x+.16*z+.5)+.75*S(.24*z-.12*x+1.3)+.1*S(.9*x+.7*z);
const fault=(x,y,z)=>.93*x+.36*z+.32*y-5.6;
const CD=[.2,-1.5,-2.7,-4.6,-6.3],CK=[.75,.95,1.1,1.1,1.1];
const con=(i,x,z)=>CD[i]+CK[i]*warp(x,z)+.09*S(i*2.1+1.1*x-.6*z);
const lith=(x,y,z)=>{const Y=y+(fault(x,y,z)>=0?TH:0);for(let i=0;i<5;i++)if(Y>con(i,x,z))return i;return 5};
const grade=(x,y,z)=>{if(fault(x,y,z)>=0)y+=TH;let a=x-.6,b=y+3.1,c=z-.8;const dx=.88*a+.47*c,dy=b+.16*a,dz=-.47*a+.88*c;
 const w=1+.22*S(1.3*x+.7*y)+.18*S(1.1*z-1.4*y)+.1*S(2.6*x+2.1*z);
 return w*(.95*E(-(dx*dx/13+dy*dy/1.9+dz*dz/4.6))+.7*E(-((dx-3.4)**2/4+(dy+1.5)**2/1.5+(dz+1.2)**2/2.6))+.5*E(-((dx+4.2)**2/5+(dy-.9)**2/.9+(dz-1.6)**2/2.4)))};
const gOil=(x,y,z,s)=>{if(s===undefined?fault(x,y,z)>=0:s>0)y+=TH;const a=con(1,x,z),b=con(2,x,z),m=(a+b)/2,h=.36+.16*(a-b);return E(-(((y-m)/h)**2))*(.78+.3*S(.34*x+.7)*Math.cos(.31*z-.5)+.16*S(.8*z+.5*x))};
const FN=[grade,gOil];let sec=0;
const wt=(x,z)=>-.55+.6*(terrain(x,z)-1.2);
const BX=12,BZ=9,BY=-9;
const U={uThrow:{value:TH},uOil:{value:0},uCx:{value:1},uCz:{value:0},uCut:{value:.35},uGradeOn:{value:0},uAlt:{value:0},uWT:{value:0},uTime:{value:0},uFault:{value:0},
 uSun:{value:new THREE.Vector3(.45,.8,.55).normalize()},uCam:{value:new THREE.Vector3()}};
const COL=['#d8cfbe','#767f84','#2b3034','#b4b7b2','#82796d','#33393e'];
const LIT=`
uniform float uCx,uCz,uCut,uGradeOn,uAlt,uWT,uTime,uFault;uniform vec3 uSun,uCam;
vec3 pal(int i){return i==0?C0:i==1?C1:i==2?C2:i==3?C3:i==4?C4:C5;}
float bay(vec2 p){p=floor(mod(p,4.));float a=mod(p.x+2.*p.y,4.);return fract(dot(p,vec2(.0625*9.,.0625*5.))+.0625*a);}
float dith(){return .02+.96*bay(gl_FragCoord.xy);}
float cov(float d){return clamp(d/max(fwidth(d),1e-5)+.5,0.,1.);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
float fb(vec2 p){float w=fwidth(p.x)+fwidth(p.y);return .5*vn(p)+.3*mix(vn(p*2.7),.5,smoothstep(.15,.5,w))+.2*mix(vn(p*7.1),.5,smoothstep(.06,.22,w));}
float ln(float d,float w){float f=fwidth(d);return 1.-smoothstep(f*w*.5,f*(w*.5+1.),abs(d));}
float iso(float v,float w){float f=fwidth(v);return (1.-smoothstep(f*w*.5,f*(w*.5+1.),abs(fract(v)-.5)))*(1.-smoothstep(.25,.6,f));}
vec3 rock(int u,vec3 p,float s,float t){vec3 c=pal(u);vec2 q=vec2(s,t);float w=fwidth(s)+fwidth(t),k=1.-smoothstep(.05,.16,w);
 c*=.86+.28*fb(q*vec2(1.5,2.6)+float(u)*7.3);
 if(u==0){vec2 g=q*vec2(3.1,4.3);g.x+=.37*floor(g.y);vec2 ci=floor(g);float a=h21(ci),b=h21(ci+7.3);g=fract(g)-.5+vec2(a-.5,b-.5)*.5;g.y*=.75;float rr=.06+.13*a*b+.03*b;c*=1.-(.12+.16*b)*k*(1.-smoothstep(rr,rr+3.5*w,length(g)));c*=.95+.07*sin(t*5.);}
 else if(u==1){float b=sin(t*17.+.7*sin(s*.8));c*=1.+.07*k*b+.06*sin(t*5.3);}
 else if(u==2){float b=sin(t*31.+.9*sin(s*.6));c*=1.+.12*k*b;c+=.018*sin(t*7.);}
 else if(u==3){float r0=floor(t*1.8);vec2 g=vec2(fract(s*.8+.5*mod(r0,2.)),fract(t*1.8));vec2 e=min(g,1.-g);float jx=e.x/.8,jy=e.y/1.8;c*=1.-.24*(1.-smoothstep(.012,.012+1.6*w,min(jx,jy)));c*=.95+.1*h21(vec2(floor(s*.8+.5*mod(r0,2.)),r0));}
 else if(u==4){float b=sin(t*23.+1.2*sin(s*1.1)+.5*sin(s*2.7));c*=1.+.09*k*b+.05*sin(t*6.);}
 else{float a=fb(q*2.4+9.);c*=.82+.42*smoothstep(.35,.68,a);}
 return c;}
vec3 hot(float g){vec3 a=mix(mix(vec3(.42,.17,.06),vec3(.36,.22,.02),uOil),mix(vec3(.93,.45,.17),vec3(.96,.66,.12),uOil),smoothstep(.15,.65,g));return mix(a,mix(vec3(1.,.88,.68),vec3(1.,.95,.7),uOil),smoothstep(.75,1.25,g));}
bool gone(vec3 p){return p.x>uCx&&p.z>uCz;}
`.replace(/C(\d)(?=[:;])/g,(m,i)=>{const c=new THREE.Color(COL[i]);return`vec3(${[c.r,c.g,c.b].map(v=>(v**1.0).toFixed(3)).join(',')})`});
const mk=(v,f,u,o={})=>new THREE.ShaderMaterial({vertexShader:G+v,fragmentShader:G+LIT+f,uniforms:Object.assign({},U,u),side:THREE.DoubleSide,extensions:{derivatives:true},alphaToCoverage:!o.transparent,...o});
const scene=new THREE.Scene(),root=new THREE.Group();scene.add(root);
/* ---- walls ---- */
const wp=[],wk=[],wn=[];
const quad=(a,b,c,d,k,n)=>{for(const v of[a,b,c,a,c,d]){wp.push(...v);wk.push(k);wn.push(...n)}};
const T=5;
quad([-BX,BY,-BZ],[-BX,BY,BZ],[-BX,T,BZ],[-BX,T,-BZ],0,[-1,0,0]);quad([BX,BY,-BZ],[BX,BY,BZ],[BX,T,BZ],[BX,T,-BZ],0,[1,0,0]);
quad([-BX,BY,-BZ],[BX,BY,-BZ],[BX,T,-BZ],[-BX,T,-BZ],0,[0,0,-1]);quad([-BX,BY,BZ],[BX,BY,BZ],[BX,T,BZ],[-BX,T,BZ],0,[0,0,1]);
quad([-BX,BY,-BZ],[BX,BY,-BZ],[BX,BY,BZ],[-BX,BY,BZ],4,[0,-1,0]);
quad([0,BY,-BZ],[0,BY,BZ],[0,T,BZ],[0,T,-BZ],1,[1,0,0]);quad([-BX,BY,0],[BX,BY,0],[BX,T,0],[-BX,T,0],2,[0,0,1]);
{const f=(z,y)=>[(5.6-.36*z-.32*y)/.93,y,z];quad(f(-BZ,BY),f(BZ,BY),f(BZ,T),f(-BZ,T),3,[.93,.32,.36])}
const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wp,3));wg.setAttribute('kind',new THREE.Float32BufferAttribute(wk,1));wg.setAttribute('nn',new THREE.Float32BufferAttribute(wn,3));
const WV=`attribute float kind;attribute vec3 nn;uniform float uCx,uCz,uOff;varying vec3 vP,vN;varying float vK;
void main(){vec3 p=position;if(kind>.5&&kind<1.5)p.x=uCx;if(kind>1.5&&kind<2.5)p.z=uCz;vP=p;vN=nn;vK=kind;p.y+=uOff;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const WF=`varying vec3 vP,vN;varying float vK;uniform int uUnit;uniform float uAlpha;
void main(){vec3 p=vP;vec2 q=p.xz;int k=int(vK+.5);float a=cov(terrain(q)-p.y);if(a<=0.||abs(p.x)>12.001)discard;if(uAlpha<.999&&dith()>uAlpha)discard;
 bool in1=k==1||k==2;if(k==1){if(p.z<uCz||uCx>11.98||uCz>8.98)discard;}else if(k==2){if(p.x<uCx||uCz>8.98||uCx>11.98)discard;}else if(gone(p))discard;
 float c_[5];cons(q,c_);float fv=fault(p),hg=step(0.,fv),Y=p.y+hg*uThrow;int u;
 if(k==3){if(uUnit<0)discard;int a0=lithS(p,0.),b0=lithS(p,1.);if(a0==b0||(a0!=uUnit&&b0!=uUnit))discard;u=uUnit;hg=0.;Y=p.y;}
 else{u=Y>c_[0]?0:Y>c_[1]?1:Y>c_[2]?2:Y>c_[3]?3:Y>c_[4]?4:5;if(uUnit>=0){float up=uUnit==0?1e3:uUnit==1?c_[0]:uUnit==2?c_[1]:uUnit==3?c_[2]:uUnit==4?c_[3]:c_[4],lo=uUnit==0?c_[0]:uUnit==1?c_[1]:uUnit==2?c_[2]:uUnit==3?c_[3]:uUnit==4?c_[4]:-1e3;a*=min(cov(up-Y),cov(Y-lo));if(a<=0.||Y>up+.2||Y<lo-.2)discard;u=uUnit;}}
 float t=Y-warp(q),s=abs(vN.x)>.9?p.z:p.x;vec3 c=rock(u,p,s,t);
 float li=.62+.5*max(dot(normalize(vN),uSun),0.);
 /* soft occlusion: depth, inner corner, under the terrain */
 float ao=.66+.34*smoothstep(-9.5,1.5,p.y);if(in1){float d=k==1?p.z-uCz:p.x-uCx;ao*=.62+.38*(1.-exp(-d*.55));ao*=.8+.2*(1.-exp(-(p.y+9.)*.35));}
 c*=li*ao;
 if(k<3){float e=0.,m=1e3;for(int i=0;i<5;i++){float d=Y-c_[i];e=max(e,ln(d,1.5));m=min(m,abs(d));}
  c*=.86+.14*smoothstep(0.,.22,m);c=mix(c,vec3(.95,.96,.94),e*.6);
  c=mix(c,vec3(1.),ln(fv,2.2)*(.45+.55*uFault));
  if(uGradeOn>.01){float g=grade(p),m2=cov(g-uCut)*uGradeOn;c=mix(c,hot(g)*(.75+.3*li)*(.75+.25*ao),m2);float is=max(ln(g-uCut,2.),.35*iso(g*5.,1.)*step(uCut,g));c=mix(c,vec3(1.,.96,.88),is*uGradeOn*.85);}
  if(uAlt>.01){float ct=c_[2]-hg*uThrow,y2=c_[2]+.95*sin(.5*p.x+.3*p.z+.6)+.35;float d=ln(p.y-y2,3.4)*smoothstep(.36,.4,fract(s*1.4));float z=cov(p.y-min(y2,ct))*cov(max(y2,ct)-p.y);float h=(s+p.y)*2.2,hh=smoothstep(.5-fwidth(h),.5+fwidth(h),abs(fract(h)-.5)*2.);c=mix(c,vec3(0.,.83,.57),z*uAlt*(.35+.5*hh));c=mix(c,vec3(1.),d*uAlt);}
  if(uWT>.01){float w=wt(q);c=mix(c,c*vec3(.52,.72,.9)+vec3(.0,.03,.07),cov(w-p.y)*uWT*.75);c=mix(c,vec3(.62,.86,1.),ln(p.y-w,3.)*uWT);}
 }
 gl_FragColor=vec4(c,a);}`;
/* ---- grids ---- */
const grid=(nx,nz)=>{const g=new THREE.PlaneGeometry(2*BX,2*BZ,nx,nz);g.rotateX(-Math.PI/2);return g},gC=grid(72,54),gT=innerWidth<861?grid(140,106):grid(210,158);
const CV=`uniform int uI;uniform float uHang,uOff;varying vec3 vP;void main(){vec3 p=position;p.y=con(uI,p.xz)-uHang*uThrow;vP=p;p.y+=uOff;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const CF=`varying vec3 vP;uniform int uUnit,uI;uniform float uAlpha,uHang;
void main(){if(uAlpha<.999&&dith()>uAlpha)discard;vec3 p=vP;float a=cov(terrain(p.xz)-p.y);if(a<=0.||p.y<-9.||gone(p)||step(0.,fault(p))!=uHang)discard;
 float e=.05;vec3 n=normalize(vec3(con(uI,p.xz-vec2(e,0.))-con(uI,p.xz+vec2(e,0.)),2.*e,con(uI,p.xz-vec2(0.,e))-con(uI,p.xz+vec2(0.,e))));
 vec3 c=pal(uUnit);c*=.88+.24*fb(p.xz*1.3);vec3 V=normalize(uCam-p);float li=.42+.72*max(dot(n,uSun),0.);float sp=pow(max(dot(reflect(-uSun,n),V),0.),24.);c=c*li+vec3(1.,.97,.9)*sp*.16;
 float m=iso(p.y*1.5,1.);c=mix(c,vec3(1.),m*.16);
 float g=grade(p);if(uGradeOn>.01)c=mix(c,hot(g),smoothstep(uCut-fwidth(g),uCut+fwidth(g),g)*uGradeOn);
 gl_FragColor=vec4(c,a);}`;
const TV=`uniform float uOff,uLift;varying vec3 vP;void main(){vec3 p=position;p.y=terrain(p.xz);vP=p;p.y+=uOff+uLift;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const NT=`float e=.06;vec3 n=normalize(vec3(terrain(p.xz-vec2(e,0.))-terrain(p.xz+vec2(e,0.)),2.*e,terrain(p.xz-vec2(0.,e))-terrain(p.xz+vec2(0.,e))));`;
const TF=`varying vec3 vP;uniform int uUnit;uniform float uAlpha;void main(){if(uAlpha<.999&&dith()>uAlpha)discard;vec3 p=vP;if(gone(p))discard;int u=lith(p-vec3(0.,.004,0.));if(uUnit>=0&&u!=uUnit)discard;${NT}
 vec3 c=pal(u)*(.84+.32*fb(p.xz*1.1+float(u)*5.))*(.34+.7*max(dot(n,uSun),0.));c=mix(c,vec3(1.),iso(p.y*2.,1.)*.1);gl_FragColor=vec4(c,1.);}`;
const SF=`varying vec3 vP;uniform float uAlpha;void main(){if(dith()>uAlpha)discard;vec3 p=vP;if(gone(p))discard;${NT}
 float h=p.y;float li=.35+.95*pow(max(dot(n,uSun),0.),1.5);vec3 c=mix(vec3(.10,.115,.115),vec3(.36,.37,.35),smoothstep(.3,4.2,h))*li*1.35;
 c=mix(c,vec3(.82,.85,.83),iso(h*4.,1.)*.26);c=mix(c,vec3(0.,.83,.57),iso(h*.8,1.9)*.95);
 c+=vec3(1.)*.06*max(iso(p.x/3.+.5,1.),iso(p.z/3.+.5,1.));gl_FragColor=vec4(c,1.);}`;
const units=[];
for(let u=0;u<6;u++){const off={value:0},al={value:0},g=new THREE.Group(),b={uOff:off,uAlpha:al,uUnit:{value:u}};
 g.add(new THREE.Mesh(wg,mk(WV,WF,b)));g.add(new THREE.Mesh(gT,mk(TV,TF,{...b,uLift:{value:0}})));
 for(const i of[u-1,u])if(i>=0&&i<5)for(const h of[0,1])g.add(new THREE.Mesh(gC,mk(CV,CF,{...b,uI:{value:i},uHang:{value:h}})));
 g.children.forEach(m=>m.frustumCulled=false);root.add(g);units.push({g,off,al})}
const solidB={al:{value:1}};{const g=new THREE.Group(),b={uOff:{value:0},uAlpha:solidB.al,uUnit:{value:-1}};solidB.w=new THREE.Mesh(wg,mk(WV,WF,b));solidB.t=new THREE.Mesh(gT,mk(TV,TF,{...b,uLift:{value:0}}));solidB.w.frustumCulled=solidB.t.frustumCulled=false;g.add(solidB.w,solidB.t);root.add(g);solidB.g=g}
const topo={off:{value:0},al:{value:0}};topo.m=new THREE.Mesh(gT,mk(TV,SF,{uOff:topo.off,uAlpha:topo.al,uLift:{value:.035}}));topo.m.frustumCulled=false;root.add(topo.m);
/* ---- water ---- */
const water={al:{value:0}};
water.m=new THREE.Mesh(gT,mk(`varying vec3 vP;void main(){vec3 p=position;p.y=wt(p.xz);vP=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
`varying vec3 vP;uniform float uAlpha;void main(){vec3 p=vP;if(p.y>terrain(p.xz))discard;float e=.08;vec2 q=p.xz;vec3 n=normalize(vec3(wt(q-vec2(e,0.))-wt(q+vec2(e,0.))+.05*sin(q.x*5.+uTime*1.4),2.*e,wt(q-vec2(0.,e))-wt(q+vec2(0.,e))+.05*sin(q.y*4.-uTime)));
 vec3 V=normalize(uCam-p);float f=pow(1.-abs(dot(n,V)),2.5);float sp=pow(max(dot(reflect(-uSun,n),V),0.),60.);vec3 c=mix(vec3(.03,.3,.52),vec3(.7,.92,1.),f)+sp;float l=iso(p.y*2.5,1.2);c=mix(c,vec3(1.),l*.7);gl_FragColor=vec4(c,uAlpha*(.42+.4*f+l*.35));}`,{uAlpha:water.al},{transparent:true,depthWrite:false}));
water.m.frustumCulled=false;water.m.renderOrder=3;root.add(water.m);
const dot_=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.55,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
const NP=520,fp=new Float32Array(NP*3),fs=[];const seed=i=>{fs[i]={x:(Math.random()*2-1)*BX,z:(Math.random()*2-1)*BZ,a:Math.random()*5}};for(let i=0;i<NP;i++)seed(i);
const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.BufferAttribute(fp,3));
const flow=new THREE.Points(fg,new THREE.PointsMaterial({map:dot_,color:0xffffff,size:.24,transparent:true,opacity:0,depthWrite:false}));flow.frustumCulled=false;flow.renderOrder=4;root.add(flow);
function stepFlow(dt){const e=.1;for(let i=0;i<NP;i++){const p=fs[i];const gx=(wt(p.x+e,p.z)-wt(p.x-e,p.z))/(2*e),gz=(wt(p.x,p.z+e)-wt(p.x,p.z-e))/(2*e),m=Math.hypot(gx,gz)+.05;p.x-=gx/m*dt*1.5;p.z-=gz/m*dt*1.5;p.a-=dt;if(p.a<0||Math.abs(p.x)>BX||Math.abs(p.z)>BZ||m<.07){seed(i);p.a=2+Math.random()*4}fp[3*i]=p.x;fp[3*i+1]=wt(p.x,p.z)+.06;fp[3*i+2]=p.z}fg.attributes.position.needsUpdate=true}
stepFlow(.01);
/* ---- grade field, surface nets ---- */
const NN=innerWidth<861?[[66,40,56],[66,56,56]]:[[84,50,70],[84,64,66]],lo=[[-8.6,-8.6,-7.2],[-12.6,-6.8,-9.6]],hi=[[9,.4,8.2],[12.6,1.8,9.6]],OO=lo,HH=NN.map((n,q)=>n.map((m,a)=>(hi[q][a]-lo[q][a])/(m-1)));let N=NN[0],O=OO[0],H=HH[0];const id=(i,j,k)=>i+N[0]*(j+N[1]*k);const FF=[[0],[1,-1],[1,1]].map(([q,sd])=>{N=NN[q];const F=new Float32Array(N[0]*N[1]*N[2]),O=OO[q],H=HH[q],g=FN[q];
for(let k=0;k<N[2];k++)for(let j=0;j<N[1];j++)for(let i=0;i<N[0];i++)F[id(i,j,k)]=(i&&j&&k&&i<N[0]-1&&j<N[1]-1&&k<N[2]-1)?g(O[0]+i*H[0],O[1]+j*H[1],O[2]+k*H[2],sd):0;return F});N=NN[0];let F=FF[0];
const CE=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]];
function nets(iso){if(!sec)return net1(iso,[],[],[]);const P=[],I=[],T=[];F=FF[1];net1(iso,P,I,T,-1);F=FF[2];return net1(iso,P,I,T,1)}
function net1(iso,P,I,T,sd=0){const ix=new Int32Array(F.length).fill(-1),v=new Float32Array(8);
 for(let k=0;k<N[2]-1;k++)for(let j=0;j<N[1]-1;j++)for(let i=0;i<N[0]-1;i++){let m=0;for(let c=0;c<8;c++){v[c]=F[id(i+(c&1),j+(c>>1&1),k+(c>>2&1))];if(v[c]>iso)m|=1<<c}if(!m||m===255)continue;
  let x=0,y=0,z=0,n=0;for(const[a,b]of CE)if((m>>a&1)!==(m>>b&1)){const t=(iso-v[a])/(v[b]-v[a]);x+=(a&1)+t*((b&1)-(a&1));y+=(a>>1&1)+t*((b>>1&1)-(a>>1&1));z+=(a>>2&1)+t*((b>>2&1)-(a>>2&1));n++}
  ix[id(i,j,k)]=P.length/3;T.push(sd);P.push(O[0]+(i+x/n)*H[0],O[1]+(j+y/n)*H[1],O[2]+(k+z/n)*H[2])}
 const q=(a,b,c,d,f)=>{if(a<0||b<0||c<0||d<0)return;f?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(let k=1;k<N[2]-1;k++)for(let j=1;j<N[1]-1;j++)for(let i=1;i<N[0]-1;i++){const s=F[id(i,j,k)]>iso;
  if(s!==(F[id(i+1,j,k)]>iso))q(ix[id(i,j-1,k-1)],ix[id(i,j,k-1)],ix[id(i,j,k)],ix[id(i,j-1,k)],s);
  if(s!==(F[id(i,j+1,k)]>iso))q(ix[id(i-1,j,k-1)],ix[id(i-1,j,k)],ix[id(i,j,k)],ix[id(i,j,k-1)],s);
  if(s!==(F[id(i,j,k+1)]>iso))q(ix[id(i-1,j-1,k)],ix[id(i,j-1,k)],ix[id(i,j,k)],ix[id(i-1,j,k)],s)}
 if(sd<0)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('side',new THREE.Float32BufferAttribute(T,1));g.setIndex(I);g.computeVertexNormals();return g}
const OV=`attribute float side;varying float vS;varying vec3 vP,vN;uniform float uGrow;void main(){vS=side;vec3 c=vec3(.6,-3.1,.8);vP=position;vN=normal;vec3 p=uOil>.5?vec3(position.x,mix(-3.,position.y,uGrow),position.z):c+(position-c)*uGrow;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
const oreU={uAlpha:{value:0},uGrow:{value:1}};
const oreF=`varying float vS;varying vec3 vP,vN;uniform float uAlpha;void main(){if(uAlpha<.999&&dith()>uAlpha||uOil>.5&&fault(vP)*vS<0.)discard;vec3 n=normalize(vN),V=normalize(uCam-vP);if(dot(n,V)<0.)n=-n;float f=pow(1.-max(dot(n,V),0.),2.2);float li=.5+.6*max(dot(n,uSun),0.);float sp=pow(max(dot(reflect(-uSun,n),V),0.),38.);
 float b=.5+.5*sin(vP.y*9.);vec3 c=mix(mix(vec3(.66,.27,.09),vec3(.95,.48,.2),b*.4+.35),mix(vec3(.72,.43,.04),vec3(.98,.7,.16),b*.4+.35),uOil)*li;c+=vec3(1.,.74,.45)*f*.6+vec3(1.,.95,.88)*sp*.75;gl_FragColor=vec4(c,1.);}`;
const haloF=`varying float vS;varying vec3 vP,vN;uniform float uAlpha;void main(){if(abs(vP.x)>12.||abs(vP.z)>9.)discard;vec3 n=normalize(vN),V=normalize(uCam-vP);float f=pow(1.-abs(dot(n,V)),1.8),al=mix(.04+.42*f,.2+.5*f,uOil);vec3 c=mix(vec3(1.,.62,.34),vec3(1.,.78,.28),uOil);if(uOil>.5){float d=fault(vP)*vS;al*=cov(d);c=mix(c,vec3(1.,.93,.72),ln(d,2.2)*.8);}gl_FragColor=vec4(c,uAlpha*al);}`;
const ore=new THREE.Mesh(new THREE.BufferGeometry(),mk(OV,oreF,oreU)),halo=new THREE.Mesh(nets(.16),mk(OV,haloF,oreU,{transparent:true,depthWrite:false}));
ore.frustumCulled=halo.frustumCulled=false;halo.renderOrder=2;root.add(ore,halo);
/* ---- block model ---- */
const BS=[[.5,.5,.5],[.75,.25,.75]],CC=[[],[]],SC=[50,300];for(let x=-8;x<9;x+=.5)for(let y=-8;y<0;y+=.5)for(let z=-6.5;z<8;z+=.5){const g=grade(x,y,z);if(g>.12)CC[0].push([x,y,z,g])}
for(let x=-11.6;x<12;x+=.75)for(let y=-6.4;y<1.4;y+=.25)for(let z=-8.6;z<9;z+=.75){const g=gOil(x,y,z);if(g>.25)CC[1].push([x,y,z,g])}
let cells=CC[0];
const tmpM=new THREE.Matrix4(),tmpC=new THREE.Color();
const heat=g=>{const s=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)},t=s(.15,.6,g),w=s(.75,1.25,g);const a=sec?[.36,.22,.02]:[.42,.17,.06],b=sec?[.96,.66,.12]:[.93,.45,.17],c=sec?[1,.95,.7]:[1,.88,.68];return tmpC.setRGB(...[0,1,2].map(i=>(a[i]+(b[i]-a[i])*t)*(1-w)+c[i]*w))};
const solid=()=>new THREE.MeshLambertMaterial({transparent:false});
const blocks=new THREE.InstancedMesh(new THREE.BoxGeometry(.9,.9,.9),solid(),Math.max(CC[0].length,CC[1].length));blocks.frustumCulled=false;root.add(blocks);
scene.add(new THREE.HemisphereLight(0xf2f5f4,0x14181a,.85));const sun=new THREE.DirectionalLight(0xffffff,.75);sun.position.set(9,16,11);scene.add(sun);
let stats={v:0,g:0};
function setCut(c){U.uCut.value=c;ore.geometry.dispose();ore.geometry=nets(c);if(sec){halo.geometry.dispose();halo.geometry=ore.geometry.clone()}let n=0,s=0;for(const[x,y,z,g]of cells)if(g>=c){blocks.setMatrixAt(n,tmpM.makeScale(...BS[sec]).setPosition(x,y,z));blocks.setColorAt(n,heat(g));n++;s+=g}blocks.count=n;blocks.instanceMatrix.needsUpdate=true;if(blocks.instanceColor)blocks.instanceColor.needsUpdate=true;stats=0}
/* ---- drillholes ---- */
const DH=[[-6,-3.5,60,78],[-3.6,-5,80,74],[-4.2,0.6,70,76],[-1.6,-2.6,90,80],[-1.2,3.2,20,72],[1,-4.6,130,74],[1.6,.2,60,82],[2.4,4.2,300,70],[4.2,-1.8,250,76],[4.6,2.4,280,74],[7.4,-.8,255,68],[-7.6,3.4,75,70],[-2.6,6.2,30,66],[7.6,4.6,290,70]];
const IV=[[],[]],LN=[[],[]],HD=[[],[]],seg=.34;let iv=IV[0],lines=LN[0];
DH.forEach(([x,z,az,dp],h)=>{let y=terrain(x,z),a=az*Math.PI/180,d=dp*Math.PI/180,L=h%3===0?9.4:8.2;lines.push(x,y,z,x,y+.75,z);for(let s=0;s<L;s+=seg){const D=d-.018*s*1.2,X=x+Math.cos(D)*S(a)*seg,Z=z+Math.cos(D)*Math.cos(a)*seg,Y=y-S(D)*seg;if(Y<BY+.2)break;const m=[(x+X)/2,(y+Y)/2,(z+Z)/2],g=grade(...m);iv.push({h,s,m,a:[x,y,z],b:[X,Y,Z],g,u:lith(...m)});x=X;y=Y;z=Z}HD[0].push([DH[h][0],terrain(DH[h][0],DH[h][1])+.8,DH[h][1]])});
{let w=0;const mid=(x,z)=>{const y=(con(1,x,z)+con(2,x,z))/2;return y-(fault(x,y-TH/2,z)>=0?TH:0)};for(const[px,pz,xs,dz,len]of[[2.4,-.6,[1.1,2.4,3.7],1,7.4],[-5.2,1.4,[-7,-5.2,-3.4],1,6.6],[-5.2,.6,[-7,-5.2,-3.4],-1,8.2],[9.4,-.4,[8.4,10.4],1,8]])xs.forEach((lx,n)=>{const ox=px+(n-(xs.length-1)/2)*.36,y0=terrain(ox,pz),R=1.5,pts=[];LN[1].push(ox,y0,pz,ox,y0+.75,pz);HD[1].push([ox,y0+.8,pz]);const yl=mid(lx,pz+dz*R),ko=yl+R;
for(let y=y0;y>ko;y-=.2)pts.push([ox+(lx-ox)*Math.min(1,Math.max(0,(y0-y)/(y0-ko)-.25)/.75)**1.5,y,pz]);for(let a=0;a<1.5708;a+=.12)pts.push([lx,ko-R*S(a),pz+dz*R*(1-Math.cos(a))]);for(let d=R;d<len;d+=.2){const z=pz+dz*d;if(Math.abs(z)>8.8)break;pts.push([lx,mid(lx,z),z])}
let s=0,acc=0,A=pts[0];for(let i=1;i<pts.length;i++){const B=pts[i],L=Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]);if(L<.3&&i<pts.length-1)continue;const m=[0,1,2].map(j=>(A[j]+B[j])/2),g=gOil(...m),lat=Math.abs(B[2]-pz)>R;IV[1].push({h:w,s,L,m,a:A,b:B,g,u:lith(...m),st:lat&&(++acc%3===0)});s+=L;A=B}w++})}
const cyl=new THREE.CylinderGeometry(1,1,1,18),holes=new THREE.InstancedMesh(cyl,new THREE.MeshLambertMaterial(),Math.max(IV[0].length,IV[1].length));holes.frustumCulled=false;root.add(holes);
const up=new THREE.Vector3(0,1,0),va=new THREE.Vector3(),vb=new THREE.Vector3(),qq=new THREE.Quaternion(),vs=new THREE.Vector3();
let hshown=-1;
function layHoles(t){if(Math.abs(t-hshown)<.002)return;hshown=t;iv.forEach((o,i)=>{va.set(...o.a);vb.set(...o.b);const L=va.distanceTo(vb);qq.setFromUnitVectors(up,vs.copy(vb).sub(va).normalize());const on=o.s/(sec?13.5:9.6)<t?1:.0001,r=(sec?(o.st?.24:.075):o.g>.15?.085+.1*Math.min(1,o.g):.05)*on;tmpM.compose(vs.copy(va).add(vb).multiplyScalar(.5),qq,new THREE.Vector3(r,L*(o.st?.42:1.03)*on,r));holes.setMatrixAt(i,tmpM);holes.setColorAt(i,sec?tmpC.set(o.st?'#ffffff':'#aeb6b3'):o.g>.15?heat(o.g):tmpC.set('#cfd4d1'))});holes.instanceMatrix.needsUpdate=true;holes.instanceColor.needsUpdate=true;holes.count=iv.length}
const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(LN[0],3));const collars=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xffffff,transparent:true}));root.add(collars);
const hg=new THREE.InstancedMesh(new THREE.SphereGeometry(.13,24,16),new THREE.MeshBasicMaterial({color:0xffffff}),20);const heads=()=>{HD[sec].forEach((p,i)=>hg.setMatrixAt(i,tmpM.makeTranslation(...p)));hg.count=HD[sec].length;hg.instanceMatrix.needsUpdate=true};heads();hg.frustumCulled=false;root.add(hg);
/* ---- scattered raw data ---- */
const NS=1300,sp=new Float32Array(NS*3),s0=[];for(let i=0;i<NS;i++){const o=IV[0][i%IV[0].length];s0.push([o.m[0],o.m[1],o.m[2],(Math.random()-.5)*30,(Math.random()-.4)*17,(Math.random()-.5)*24])}
const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(sp,3));const scat=new THREE.Points(sg,new THREE.PointsMaterial({map:dot_,color:0xe8eeec,size:.26,transparent:true,opacity:0,depthWrite:false}));scat.frustumCulled=false;root.add(scat);
function mess(k,t){for(let i=0;i<NS;i++){const q=s0[i],w=.35*k;sp[3*i]=q[0]+(q[3]-q[0])*k+w*S(t*.5+i);sp[3*i+1]=q[1]+(q[4]-q[1])*k+w*S(t*.4+i*1.7);sp[3*i+2]=q[2]+(q[5]-q[2])*k+w*S(t*.45+i*.6)}sg.attributes.position.needsUpdate=true}
/* ---- frame ---- */
const bl=[];const B=(a,b)=>bl.push(...a,...b);for(const y of[BY])for(const s of[-1,1]){B([-BX,y,s*BZ],[BX,y,s*BZ]);B([s*BX,y,-BZ],[s*BX,y,BZ])}
for(let x=-BX;x<=BX;x+=4)B([x,BY,BZ],[x,BY,BZ+.5]);for(let z=-BZ;z<=BZ;z+=3)B([BX,BY,z],[BX+.5,BY,z]);
const fr=new THREE.BufferGeometry();fr.setAttribute('position',new THREE.Float32BufferAttribute(bl,3));const frame=new THREE.LineSegments(fr,new THREE.LineBasicMaterial({color:0xb8c4c0,transparent:true,opacity:.3}));root.add(frame);
const sh=new THREE.Mesh(new THREE.PlaneGeometry(46,38),new THREE.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 u;uniform float a;void main(){vec2 d=max(abs(u)-vec2(.5,.45),0.);gl_FragColor=vec4(0.,0.,0.,a*.75*exp(-dot(d,d)*22.));}',uniforms:{a:{value:1}}}));sh.rotation.x=-Math.PI/2;sh.position.y=BY-.5;scene.add(sh);
const floor=new THREE.GridHelper(90,45,0x9fb0aa,0x9fb0aa);floor.material.transparent=true;floor.material.opacity=.07;floor.position.y=BY-.6;scene.add(floor);scene.fog=new THREE.Fog(0x070a0a,40,85);
function setSector(k){sec=k;U.uOil.value=k;F=FF[k];N=NN[k];O=OO[k];H=HH[k];cells=CC[k];iv=IV[k];lg.setAttribute('position',new THREE.Float32BufferAttribute(LN[k],3));heads();hshown=-1;halo.geometry.dispose();halo.geometry=nets(k?.3:.16)}
window.GEO={solidB,shadow:sh,floor,BY,setSector,SC,get iv(){return iv},scene,root,U,units,topo,water,flow,stepFlow,ore,halo,oreU,blocks,setCut,calc:c=>{let n=0,s=0;for(const q of cells)if(q[3]>=c){n++;s+=q[3]}const b=BS[sec],k=SC[sec];return{v:n*b[0]*b[1]*b[2]*k**3/1e6,g:n?s/n:0}},holes,layHoles,collars,hg,scat,mess,frame};
}
