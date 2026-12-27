/* Small orthographic triangle renderer, used both for the interactive view
   and for the thumbnail sheets. Runs on Canvas 2D, including without WebGL. */
(() => {
'use strict';
const {min,max,abs,sqrt,sin,cos,exp,pow,PI,ceil,floor,hypot}=Math;
const R=PI/180;
const mul=(a,b)=>Array.from({length:9},(_,i)=>{
  const n=i-i%3,j=i%3;
  return a[n]*b[j]+a[n+1]*b[j+3]+a[n+2]*b[j+6];
});
function rotate(x,y,z){
  x*=R;y*=R;z*=R;
  return mul([cos(z),-sin(z),0,sin(z),cos(z),0,0,0,1],mul([cos(y),0,sin(y),0,1,0,-sin(y),0,cos(y)],[1,0,0,0,cos(x),-sin(x),0,sin(x),cos(x)]));
}
function dot(m,x,y,z){
  return [x*m[0]+y*m[1]+z*m[2],x*m[3]+y*m[4]+z*m[5],x*m[6]+y*m[7]+z*m[8]];
}
function pose(obj,view='iso'){return rotate(...obj.angles[view])}
function bounds(obj,m){
  const p=obj.vertices;
  let l=1e5,r=-1e5,b=1e5,t=-1e5;
  for(let i=0;i<p.length;i+=9){
    const x=p[i]*m[0]+p[i+1]*m[1]+p[i+2]*m[2], y=p[i]*m[3]+p[i+1]*m[4]+p[i+2]*m[5];
    l=min(l,x);r=max(r,x);b=min(b,y);t=max(t,y);
  }
  return [r-l,t-b,(l+r)/2,(t+b)/2];
}
function camera(obj,m,w,h,opt={}){
  const [dx,dy,cx,cy]=bounds(obj,m);
  let scale=min(w*(opt.width||.82)/dx,h*(opt.height||.78)/dy);
  let x=cx,y=cy;
  if(opt.focus){
    [x,y]=dot(m,...opt.focus);
    scale=min(w/(opt.span||67),h/((opt.span||67)*.8));
  } else if(opt.origin) {
    [x,y]=dot(m,...opt.origin);scale=opt.scale;
  }
  const k=scale*(opt.zoom||1);
  const ox=w/2-x*k+(opt.panX||0),oy=h/2+y*k+(opt.panY||0);
  return {m,k,ox,oy,scale,origin:dot([m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]],x,y,0),
    project(p){const d=dot(m,...p);return [ox+k*d[0],oy-k*d[1]]}};
}
// Reflections from a soft studio ceiling, two strip lights and dark flags.
const N=512;
let mat;
function steel(){
  mat=new Float32Array(N*N);
  const bell=(x,w)=>exp(-x*x/(w*w));
  const box=(v,c,r,f)=>.5+.5*Math.tanh((r-abs(v-c))/f);
  for(let j=0;j<N;j++) for(let i=0;i<N;i++){
    const u=i*2/(N-1)-1,v=j*2/(N-1)-1,w=sqrt(max(.00001,1-u*u-v*v));
    const x=2*u*w,y=2*v*w,z=2*w*w-1;
    const h=y+.28*x-.18*z;
    let v1=118+28*y+12*z+13*x;
    v1+=94*box(h,.53,.25,.075)+25*bell(h-.33,.055);
    v1+=54*box(h,.08,.089,.031);
    v1-=76*box(h,-.196,.119,.044)+22*bell(h+.23,.036);
    v1+=74*bell(h+.452,.131)-45*box(h,-.79,.179,.07);
    v1+=64*box(x+.42*z,-.72,.113,.04)+51*box(x-.27*y,.74,.081,.048);
    v1-=69*box(x-.12*y,.97,.081,.055)+26*box(x+.16*y,-.94,.092,.03);
    v1+=z<0 ? 28*bell(z+.65,.051)-47*bell(z+.88,.098):0;
    v1=v1*(.83+.17*w)+42*pow(1-w,4);
    mat[i+j*N]=max(30,min(255,v1));
  }
}
function draw(canvas,obj,cam){
  if(!mat)steel();
  const ctx=canvas.getContext('2d'),W=canvas.width,H=canvas.height,{m,k,ox,oy}=cam;
  const im=ctx.createImageData(W,H), pix=im.data;
  const depth=new Float32Array(W*H).fill(-1e8);
  const data=obj.vertices, tri=obj.faces;
  const p=new Float32Array(data.length);
  for(let i=0;i<p.length;i+=9){
    const x=data[i],y=data[i+1],z=data[i+2],nx=data[i+3],ny=data[i+4],nz=data[i+5];
    p[i]=ox+k*(m[0]*x+m[1]*y+m[2]*z);
    p[i+1]=oy-k*(m[3]*x+m[4]*y+m[5]*z);
    p[i+2]=m[6]*x+m[7]*y+m[8]*z;
    p[i+3]=m[0]*nx+m[1]*ny+m[2]*nz;
    p[i+4]=m[3]*nx+m[4]*ny+m[5]*nz;
    p[i+5]=m[6]*nx+m[7]*ny+m[8]*nz;
    p[i+6]=data[i+6];p[i+7]=data[i+7];p[i+8]=data[i+8];
  }
  const pattern=min(1,k*.145);
  for(let i=0;i<tri.length;i+=3){
    const A=tri[i]*9,B=tri[i+1]*9,C=tri[i+2]*9;
    const material=obj.materials?.[-data[A+7]];
    const x=p[A],y=p[A+1],u=p[B],v=p[B+1],s=p[C],t=p[C+1];
    const left=max(0,ceil(min(x,u,s))),right=min(W-1,floor(max(x,u,s)));
    const bot=max(0,ceil(min(y,v,t))),top=min(H-1,floor(max(y,v,t)));
    if(left>right||bot>top) continue;
    const det=(u-x)*(t-y)-(v-y)*(s-x);
    if(abs(det)<1e-7) continue;
    const dx1=(t-y)/det,dy1=(x-s)/det,dx2=(y-v)/det,dy2=(u-x)/det;
    for(let j=bot;j<=top;j++){
      let b=(left-x)*dx1+(j-y)*dy1,c=(left-x)*dx2+(j-y)*dy2;
      for(let h=left,id=j*W+left;h<=right;h++,id++,b+=dx1,c+=dx2){
        const a=1-b-c;
        if(a<-.00002||b<-.00002||c<-.00002)continue;
        const zd=p[A+2]*a+p[B+2]*b+p[C+2]*c;
        if(zd<=depth[id])continue;
        depth[id]=zd;
        let nx=p[A+3]*a+p[B+3]*b+p[C+3]*c, ny=p[A+4]*a+p[B+4]*b+p[C+4]*c;
        const nz=p[A+5]*a+p[B+5]*b+p[C+5]*c;
        const inv=(nz<0?-1:1)/sqrt(nx*nx+ny*ny+nz*nz+.000001);
        nx*=inv;ny*=inv;
        const ao=p[A+6]*a+p[B+6]*b+p[C+6]*c;
        let l=mat[((nx*255.49+255.5)|0)+(((ny*255.49+255.5)|0)<<9)];
        const at=p[A+7]*a+p[B+7]*b+p[C+7]*c;
        if(at>38&&at<121.45){
          const around=p[A+8]*a+p[B+8]*b+p[C+8]*c;
          const r1=at*.77+around,r2=at*.77-around;
          const f=r1-floor(r1),g=r2-floor(r2),m1=min(f,1-f),m2=min(g,1-g);
          const crest=min(m1,m2),slope=m2<m1?(g<.5?-45:43):(f<.5?-23:28);
          const q=crest<.077?-70:crest<.149?-34:crest<.433?slope:45;
          l=l*.69+29+pattern*q*(.42+.58*abs(nz*inv));
        }
        // Fine brushed finish and cool reflected light in the shadows.
        let grain=(id*1597334677)>>>0;
        grain=((grain>>>10)^grain)&31;
        if(material){
          // Colored polymers, enamel samples and matte diamond grit.
          const z=nz*inv, diffuse=.52+.53*max(0,-.3*nx+.51*ny+z*.81);
          const spec=material[3], diff=diffuse*(1-spec*.5)*ao;
          const shine=(l-82)*spec*ao + (grain-15.5)*(material[4]||.19);
          const px=id*4;
          pix[px]=material[0]*diff+shine;pix[px+1]=material[1]*diff+shine;
          pix[px+2]=material[2]*diff+shine;pix[px+3]=255;
          continue;
        }
        l=l*ao+((grain-16)*.39);
        const cool=min(1,(264-l)/94);
        const px=id*4;
        pix[px]=l-10*cool;pix[px+1]=l-1.5*cool;pix[px+2]=l+11*cool;pix[px+3]=255;
      }
    }
  }
  ctx.putImageData(im,0,0);
  return im;
}
window.Studio={rotate,mul,dot,pose,bounds,camera,draw};
})();
