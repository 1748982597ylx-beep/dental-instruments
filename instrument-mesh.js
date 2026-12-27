/* Parametric teaching models. Coordinates are local to each instrument,
   and are deliberately independent of manufacturing dimensions. */
(() => {
'use strict';
const {PI,sin,cos,hypot,max,min,sqrt,abs,floor,sign}=Math, TAU=2*PI;
const X=[1,0,0],Y=[0,1,0],Z=[0,0,1],O=[0,0,0];
const add=(p,q,s=1)=>p.map((x,i)=>x+q[i]*s);
const sub=(p,q)=>add(p,q,-1);
const norm=v=>v.map(x=>x/(hypot(...v)||1));
const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a];
const mix=(p,q,s)=>add(p,sub(q,p),s);
const pow=(x,n)=>sign(x)*(abs(x)<1e-10?0:abs(x)**n);
// Materials use diffuse RGB, specular strength and optional roughness.
const materials=[null,[190,205,218,.47],[57,74,97,.36],[44,127,177,.24],[57,174,181,.18],
 [225,232,235,.14],[74,144,217,.09],[46,99,186,.32],[172,99,52,.12],[111,66,44,.08],
 [147,151,153,.07,4],[37,47,59,.21],[198,163,102,.55],[244,156,68,.21],[134,212,207,.11]];
const SATIN=1,SLATE=2,OCEAN=3,TEAL=4,WHITE=5,RUBBER=6,BLUE=7,WOOD=8,DARKWOOD=9,DIAMOND=10,INK=11,GOLD=12,AMBER=13,MINT=14;
const shades=[[243,227,195],[234,212,172],[228,199,150],[219,185,138],[203,168,120],
 [248,236,208],[243,223,180],[233,203,148],[222,183,118],[228,215,191],[209,193,165],
 [197,178,142],[184,163,132],[230,205,172],[219,191,159],[204,181,142]];
const colorStart=materials.length;
shades.forEach(c=>materials.push([...c,.13]));
class Mesh {
  constructor(){this.v=[];this.f=[]}
  point(p,n,mat=0,ao=1,u=0,v=0){
    this.v.push(...p,...n,ao,mat?-mat:u,v);return this.v.length/9-1;
  }
  quad(a,b,c,d){this.f.push(a,b,c,a,c,d)}
  // A patch with independent rows, allowing creases between adjoining patches.
  patch(rows,cols,fn,mat=0,loop=true,ao=1,knurl=0){
    const base=this.v.length/9,w=cols+1;
    const p=Array.from({length:rows+1},(_,r)=>Array.from({length:w},(_,s)=>fn(r/rows,s/cols,r,s)));
    for(let r=0;r<=rows;r++)for(let s=0;s<=cols;s++){
      const l=p[r][s?s-1:loop?cols-1:0],h=p[r][s<cols?s+1:loop?1:cols];
      const a=norm(sub(p[r][s],p[max(0,r-1)][s])),b=norm(sub(p[min(rows,r+1)][s],p[r][s]));
      const n=norm(cross(add(a,b),sub(h,l)));
      const i=this.point(p[r][s],n,mat,typeof ao==='function'?ao(r/rows,s/cols):ao,knurl?42+knurl*r/rows:0,s/cols*16);
      if(r&&s)this.quad(i-w-1,i-w,i,i-1);
    }
    return base;
  }
  // Swept superellipses along an axis. Profile rows are distance, two
  // radii, and optional transverse offsets. Setting exponent=1 gives circles.
  loft(p,axis,wide,prof,mat=0,exp=1,steps=36,knurl=0,ao=1){
    const e=norm(axis),f=norm(cross(e,wide)),d=cross(f,e);
    const section=(r,v)=>{
      const [s,y,z=y,h=0,k=0]=prof[r],a=v*TAU;
      return add(add(add(p,e,s),d,h+y*pow(cos(a),exp)),f,k+z*pow(sin(a),exp));
    };
    this.patch(prof.length-1,steps,(_,v,r)=>section(r,v),mat,true,ao,knurl);
    for(const r of [0,prof.length-1]){
      const center=mix(section(r,0),section(r,.5),.5),base=this.point(center,e,mat);
      for(let i=0;i<=steps;i++){
        const j=this.point(section(r,i/steps),e,mat);
        if(i)this.f.push(base,j-1,j);
      }
    }
  }
  bar(p,q,w,h,mat=0,wide=Y,bevel=.35,exp=.26){
    const t=sub(q,p),s=hypot(...t),b=min(bevel,w*.35,h*.35,s*.24),a=w*.5,c=h*.5;
    this.loft(p,t,wide,[[0,a-b,c-b],[b*.29,a-b*.29,c-b*.29],[b,a,c],[s-b,a,c],[s-b*.29,a-b*.29,c-b*.29],[s,a-b,c-b]],mat,exp,24);
  }
  box(p,w,h,d,mat=0,b=.45){this.bar(add(p,X,-w/2),add(p,X,w/2),h,d,mat,Y,b,.19)}
  rod(p,q,r,mat=0,steps=28,k=0){
    const t=sub(q,p),s=hypot(...t),b=min(r*.17,s*.22,.55);
    this.loft(p,t,abs(norm(t)[1])<.85?Y:Z,[[0,r-b],[b*.3,r-b*.3],[b,r],[s-b,r],[s-b*.3,r-b*.3],[s,r-b]],mat,1,steps,k);
  }
  ball(p,a,b=a,c=a,mat=0){
    this.patch(18,32,(u,v)=>{
      const t=(u-.5)*(PI-.0003);
      return add(p,[a*cos(t)*cos(v*TAU),b*sin(t),c*cos(t)*sin(v*TAU)]);
    },mat);
  }
  // Swept section with a transported frame, for a bent wire or blade.
  bend(path,wide,mat=0,exp=1,steps=22,caps=true){
    const section=path.map(([x,y,z,w,h=w],i)=>{
      const t=norm(sub(path[min(i+1,path.length-1)].slice(0,3),path[max(i-1,0)]));
      const f=norm(cross(t,wide));wide=cross(f,t);
      return {p:[x,y,z],w,h,t,d:wide,f};
    });
    const at=(r,v)=>{
      const {p,w,h,d,f}=section[r];return add(add(p,d,w*pow(cos(v*TAU),exp)),f,h*pow(sin(v*TAU),exp));
    };
    this.patch(path.length-1,steps,(_,v,r)=>at(r,v),mat);
    if(caps)for(const r of [0,path.length-1]){
      const {p,t}=section[r],j=this.point(p,t,mat);
      for(let i=0;i<=steps;i++){
        const k=this.point(at(r,i/steps),t,mat);
        if(i)this.f.push(j,k-1,k);
      }
    }
  }
  finish(parts,focus,span,iso,side=[-90,0,0],detail=iso,front=[0,0,0]){
    return {vertices:new Float32Array(this.v),faces:new Uint32Array(this.f),materials,
      parts,focus,span,angles:{iso,front,side,detail}};
  }
}
const pathOf=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n));
function hinge(m,r,h){
  m.rod([0,0,-h],[0,0,h],r);
  for(const s of [-1,1]){
    m.rod([0,0,s*h],[0,0,s*(h+.18)],r*.59,SLATE);
    m.rod([0,0,s*(h+.14)],[0,0,s*(h+.39)],r*.49,SATIN);
    m.bar([-r*.32,r*.18,s*(h+.41)],[r*.32,-r*.18,s*(h+.41)],.45,.16,SLATE);
  }
}
window.InstrumentMesh={Mesh,X,Y,Z,O,add,sub,mix,norm,cross,pow,TAU,pathOf,hinge,SATIN,SLATE,OCEAN,TEAL,WHITE,RUBBER,BLUE,WOOD,DARKWOOD,DIAMOND,INK,GOLD,AMBER,MINT,colorStart,shades};
})();
