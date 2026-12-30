// Un solo shader per tutta la scena: materiali procedurali, volume di luce precalcolato, riflesso dello schermo.
import * as THREE from 'three';
export const comuni = { uT: { value: 0 }, uAmbra: { value: new THREE.Color('#ffc08a') }, uCasa: { value: new THREE.Color('#ffe6cd') }, uCielo: { value: new THREE.Color('#e9e2da') } };

// Decodifica un volume di tools/bake.mjs in cinque texture 3D a mezza precisione (interpolazione senza bande).
export function volume(L) {
  const s = atob(L.b), n = L.g[0] * L.g[1] * L.g[2], hf = THREE.DataUtils.toHalfFloat, t = Array.from({ length: 5 }, () => new Uint16Array(n * 4)), B = i => s.charCodeAt(i);
  const uno = hf(1); void uno;
  for (let c = 0; c < n; c++) {
    const o = c * 20, m = [0, 1, 2, 3].map(a => (B(o + a) / 255) ** 2 * L.mx[a < 3 ? 0 : 1]), w = (B(o + 19) / 255) ** 2 * L.mx[2];
    for (let a = 0; a < 4; a++) { t[0][c * 4 + a] = hf(m[a]); for (let e = 0; e < 3; e++) t[1 + e][c * 4 + a] = hf((B(o + 4 + e * 4 + a) - 128) / 127 * m[a]); }
    for (let e = 0; e < 3; e++) t[4][c * 4 + e] = hf((B(o + 16 + e) - 128) / 127 * w); t[4][c * 4 + 3] = hf(w);
  }
  return t.map(d => { const x = new THREE.Data3DTexture(d, ...L.g); x.format = THREE.RGBAFormat; x.type = THREE.HalfFloatType; x.minFilter = x.magFilter = THREE.LinearFilter; x.needsUpdate = true; return x; });
}
// Uniform di un ambiente (sala o edificio). `inv` porta dal mondo alle coordinate del volume.
export function ambiente(L, inv) {
  const v = volume(L), d = L.max.map((x, i) => x - L.min[i]);
  return { uV0: { value: v[0] }, uVx: { value: v[1] }, uVy: { value: v[2] }, uVz: { value: v[3] }, uVs: { value: v[4] }, uInv: { value: inv }, uMin: { value: new THREE.Vector3(...L.min) }, uDim: { value: new THREE.Vector3(...d) },
    uGuad: { value: new THREE.Vector4(1, 1, 1, 1) },   // film, lampade, cielo, sole
    uBuio: { value: 1 }, uSala: { value: 0 }, uFilm: { value: null }, uSch: { value: new THREE.Vector4() }, uTaglio: { value: new THREE.Vector2(0, 1) }, uVel: { value: new THREE.Color() }, uStrisce: { value: Array.from({ length: 12 }, () => new THREE.Vector3(0, -99, 0)) } };
}
const RUMORE = /* glsl */`
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.5+vn(p*2.03+7.)*.27+vn(p*4.1+3.)*.15+vn(p*8.3)*.08;}
`;
export function materiale(amb, { seat = false, lato = THREE.FrontSide } = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0, side: lato, dithering: true });
  const extra = seat ? { uHover: { value: -1 }, uAlza: { value: 0 }, uMappa: { value: 0 }, uMia: { value: -1 } } : {};
  m.userData.u = { ...amb, ...extra }; m.customProgramCacheKey = () => 'lumina' + (seat ? 'S' : '');
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, comuni, amb, extra);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 aMat;varying vec4 vMat;varying vec3 vP,vNw,vO;
${seat ? 'attribute float aStato;varying float vSt,vHo;uniform float uHover,uAlza,uMappa,uMia;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vMat=aMat;vO=position;
${seat ? 'vHo=float(gl_InstanceID)==uHover?uAlza:0.;transformed.y+=.09*vHo;vSt=aStato*uMappa;if(float(gl_InstanceID)==uMia)transformed*=0.;' : ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{vec4 q=vec4(transformed,1.);vec3 n0=normal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;n0=mat3(instanceMatrix)*n0;
#endif
vP=(modelMatrix*q).xyz;vNw=mat3(modelMatrix)*n0;}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler3D;
uniform sampler3D uV0,uVx,uVy,uVz,uVs;uniform mat4 uInv;uniform vec3 uMin,uDim,uVel,uAmbra,uCasa,uCielo;uniform vec4 uGuad,uSch;uniform vec2 uTaglio;uniform float uBuio,uT,uSala;uniform sampler2D uFilm;uniform vec3 uStrisce[12];
varying vec4 vMat;varying vec3 vP,vNw,vO;${seat ? 'varying float vSt,vHo;' : ''}
${RUMORE}
vec3 irr(vec3 c,vec3 X,vec3 Y,vec3 Z,vec3 n){vec3 l=sqrt(X*X+Y*Y+Z*Z)+1e-6,q=.5+.5*(X*n.x+Y*n.y+Z*n.z)/l,r=min(l/(c+1e-6),vec3(.98)),p=1.+2.*r,a=(1.-r)/(1.+r);return c*(a+(1.-a)*(p+1.)*pow(max(q,1e-4),p));}
vec3 luceVol(vec3 pl,vec3 nl,float ao){vec3 u=(pl+nl*.17-uMin)/uDim;vec4 c=texture(uV0,u),X=texture(uVx,u),Y=texture(uVy,u),Z=texture(uVz,u),S=texture(uVs,u);
 vec3 f=irr(c.rgb,X.rgb,Y.rgb,Z.rgb,nl)*uGuad.x,l=irr(c.aaa,X.aaa,Y.aaa,Z.aaa,nl)*uGuad.y,k=irr(S.www,S.xxx,S.yyy,S.zzz,nl)*uGuad.z;
 return (f*mix(vec3(1.12,.98,.8),vec3(1.),uSala)+l*uCasa*uSala+k*uCielo*uSala)*ao;}
`)
      .replace('#include <color_fragment>', `#include <color_fragment>
vec3 nW=normalize(vNw)*(gl_FrontFacing?1.:-1.),nL=normalize(mat3(uInv)*nW),pL=(uInv*vec4(vP,1.)).xyz;float aoP=vMat.w,rug=vMat.y,rilievo=0.,lucido=0.,px=length(fwidth(vP));
int kk=int(vMat.x+.5);vec2 g2=abs(nW.y)>.6?vP.xz:abs(nW.x)>.6?vP.zy:vP.xy;
if(kk==1){vec2 q=g2/vec2(1.8,.9);q.x+=.5*mod(floor(q.y),2.);vec2 id=floor(q),f=fract(q);float t=h21(id),v=fbm(vec2(g2.x*.7+t*30.,g2.y*7.+t*9.)),b=vn(vec2(g2.x*9.,g2.y*46.)+t*50.);vec2 e=min(f,1.-f)*vec2(1.8,.9);float j=mix(1.,smoothstep(.002,.005+px,min(e.x,e.y)),clamp(.012/(px+.001),.12,1.));
 diffuseColor.rgb*=(.93+.1*t)*(.78+.44*v)*mix(1.,.93+.1*b,smoothstep(.03,.0,px));diffuseColor.rgb*=mix(.62,1.,j);rug=.32+.22*v+.4*(1.-j);lucido=1.;}
else if(kk==2){float a=vP.y;vec2 q=abs(nW.y)>.6?vP.xz:vec2(vP.x+vP.z,a);float t=h21(vec2(floor(q.x*11.),3.)),v=fbm(vec2(q.x*34.+t*20.,q.y*1.3+t*7.));diffuseColor.rgb*=(.7+.35*t)*(.62+.75*v);rug=mix(.62,.42,v);}
else if(kk==3){float v=vn(vP.xz*vec2(130.,130.)+vP.y*90.),w=fbm(vP.xz*2.3);float d=smoothstep(.012,.002,px);diffuseColor.rgb*=(.8+.4*w)*mix(1.,.45+1.1*v,d);rug=1.;}
else if(kk==4){float w=vn(vO.xy*vec2(9.,13.)+vP.xz*3.),t=vn(vec2(vO.x*230.+vO.z*61.,vO.y*230.+vO.z*197.));diffuseColor.rgb=uVel*(.86+.28*w)*mix(1.,.8+.4*t,smoothstep(.006,.001,px));
 vec2 b=abs(vO.xy-vec2(0.,.72));float cuc=max(b.x-.235,b.y-.265);if(nL.z>.3&&vO.z>.25)aoP*=1.-.5*smoothstep(.006+px,.0,abs(cuc))*smoothstep(.02,.004,px);}
else if(kk==5){float w=fbm(vO.xy*vec2(7.,8.)+vP.xz*2.),t=vn((vO.xy+vO.zz)*vec2(120.,130.));diffuseColor.rgb=uVel*(.62+.62*w)*mix(1.,.9+.2*t,smoothstep(.006,.001,px));rug=.34+.25*w+.08*t;lucido=.8;}
else if(kk==6){vec2 q=g2/vec2(1.5,.75);q.x+=.5*mod(floor(q.y),2.);float t=h21(floor(q)),v=fbm(g2*1.4+t*13.),s=vn(g2*31.);vec2 f=fract(q),e=min(f,1.-f)*vec2(1.5,.75);float j=mix(1.,smoothstep(.002,.008+px,min(e.x,e.y)),clamp(.012/(px+.001),.18,1.));diffuseColor.rgb*=(.9+.14*t)*(.76+.46*v)*(.92+.16*s)*mix(.6,1.,j);rug=.85;}
else if(kk==7){float t=h21(floor(g2/vec2(1.1,2.8))),v=fbm(g2*5.);diffuseColor.rgb*=(.85+.2*t)*(.85+.3*v);vec2 f=fract(g2/vec2(1.1,2.8));diffuseColor.rgb*=mix(.4,1.,smoothstep(.0,.012+px,min(f.x,1.-f.x)*1.1));rug=.75;}
else if(kk==8){float v=fbm(g2*3.),t=vn(g2*vec2(38.,31.));diffuseColor.rgb*=(.5+.8*v)*(.6+.8*t);rug=1.;}
else if(kk==9){float t=vn(vP.xz*160.+vP.y*vec2(210.,170.)),w=fbm(vec2(pL.z,pL.y)*1.7);diffuseColor.rgb*=(.8+.35*w)*mix(1.,.7+.6*t,smoothstep(.01,.002,px));rug=.95;}
else if(kk==10){vec2 q=pL.xz/vec2(1.2,.6),f=fract(q);vec2 e=min(f,1.-f)*vec2(1.2,.6);diffuseColor.rgb*=(.8+.3*h21(floor(q)))*mix(.35,1.,smoothstep(.0,.01+px,min(e.x,e.y)));rug=.95;}
else if(kk==11){float a=(vP.x+vP.z)*7.;float f=fract(a);diffuseColor.rgb*=mix(.75,mix(.5,1.,smoothstep(0.,.25,min(f,1.-f))),smoothstep(.1,.02,px))*(.8+.4*fbm(g2*1.5));rug=.7;}
${seat ? `if(kk==4||kk==5){float oc=smoothstep(.5,1.,vSt)*(1.-smoothstep(1.,1.5,vSt)),cf=smoothstep(1.5,2.,vSt);float gr=dot(diffuseColor.rgb,vec3(.3,.5,.2));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.022,.021,.021)+gr*.12,oc);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.42,.09),cf);}` : ''}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(rug,.05,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vMat.z;')
      .replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight );directLight.color*=uGuad.w;'))
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
vec3 vW=normalize(cameraPosition-vP),alb=diffuseColor.rgb;float nv=clamp(dot(nW,vW),0.,1.);vec3 Eg=luceVol(pL,nL,aoP);
reflectedLight.indirectDiffuse+=Eg*alb*(1.-vMat.z*.6);
if(kk==4||kk==9){float sh=pow(1.-nv,3.);reflectedLight.indirectDiffuse+=Eg*(alb*1.6+.012)*sh;}
if(vMat.z>.1)reflectedLight.indirectSpecular+=luceVol(pL,normalize(mat3(uInv)*reflect(-vW,nW)),aoP)*alb*1.8;
if(uSala>.5){ // schermo riflesso da pelle, metalli e legni
 vec3 r=normalize(mat3(uInv)*reflect(-vW,nW));float sd=uSch.x;if(r.z<-.02&&(lucido>.1||vMat.z>.1||rug<.6)){float t=(sd-pL.z)/r.z;vec2 h=pL.xy+r.xy*t,uv=vec2(h.x/uSch.y+.5,(h.y-uSch.w)/uSch.z);float bl=.04+rug*.35;vec2 a=smoothstep(vec2(-bl),vec2(bl),uv)*smoothstep(vec2(1.+bl),vec2(1.-bl),uv);uv=clamp(uv,0.,1.);uv.y=uTaglio.x+uv.y*uTaglio.y;float F=mix(.04+.7*pow(1.-nv,5.),.8,vMat.z);
  reflectedLight.indirectSpecular+=textureLod(uFilm,uv,4.+rug*5.).rgb*a.x*a.y*F*uGuad.x*(1.-rug*.6)*aoP;}
 if(abs(nL.y)<.8&&pL.y>.0-9.)for(int i=0;i<12;i++){vec3 q=uStrisce[i];float dl=abs(pL.z-q.y),lt=step(0.,pL.x*q.x)*smoothstep(abs(q.x)-.6,abs(q.x)-.3,abs(pL.x));reflectedLight.indirectDiffuse+=alb*uAmbra*lt*smoothstep(q.z-.5,q.z+.4,pL.y)*(exp(-dl*5.5)*1.5+exp(-dl*1.5)*.2)*1.5;}
}else{float F=pow(1.-nv,5.)*lucido;reflectedLight.indirectSpecular+=vec3(1.,.86,.68)*F*.35*aoP;}
${seat ? 'if(vHo>.0){totalEmissiveRadiance+=vHo*vec3(1.,.62,.2)*(.1+1.3*pow(1.-nv,2.))+vHo*alb*.8;}if(vSt>1.5&&(kk==4||kk==5))totalEmissiveRadiance+=vec3(.34,.17,.03)*(vSt-1.);' : ''}`)
      .replace('#include <opaque_fragment>', 'if(uSala<.5)outgoingLight=mix(outgoingLight,vec3(.62,.4,.25),smoothstep(44.,74.,length(vP.xz)));outgoingLight*=uBuio;\n#include <opaque_fragment>');
  };
  return m;
}

// Aloni additivi: quadrati con uv, aTipo 0 = sfuma lungo v, 1 = tondo, 2 = sfuma ai due lati di v.
export class Aloni {
  constructor() { this.p = []; this.u = []; this.c = []; this.i = []; }
  quad(a, b, c, d, col, t = 0, u0 = 0, u1 = 1) { const o = this.p.length / 3; this.p.push(...a, ...b, ...c, ...d); this.u.push(u0, 0, t, u1, 0, t, u1, 1, t, u0, 1, t); for (let i = 0; i < 4; i++) this.c.push(...col); this.i.push(o, o + 1, o + 2, o, o + 2, o + 3); }
  fine(uBuio, uK) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('aU', new THREE.Float32BufferAttribute(this.u, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i);
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { uBuio, uK }, vertexShader: 'attribute vec3 aU,color;varying vec3 vU,vC;void main(){vU=aU;vC=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: 'varying vec3 vU,vC;uniform float uBuio,uK;void main(){float a;if(vU.z<.5){float e=min(vU.x,1.-vU.x);a=pow(1.-vU.y,2.6)*smoothstep(0.,.08,e);}else if(vU.z<1.5){float r=length(vU.xy-.5)*2.;a=pow(max(1.-r,0.),2.4);}else{float r=abs(vU.y-.5)*2.;a=pow(1.-r,3.)*smoothstep(0.,.1,min(vU.x,1.-vU.x));}gl_FragColor=vec4(vC*a*uBuio*uK,1.);\n#include <colorspace_fragment>\n}' });
    const q = new THREE.Mesh(g, m); q.renderOrder = 5; return q;
  }
}
