/* Original illustrative geometry. Local +X = working end, Y = opening,
 * +Z = posterior offset for the maxillary models. Units are arbitrary.
 * The 3-D meshes are sampled from bent spines and shaped cross-sections. */
(() => {
'use strict';
const {sin,cos,PI,abs,max,min,pow,sqrt,hypot} = Math;
const mix=(a,b,t)=>a+(b-a)*t, unit=t=>max(0,min(t,1));
const smooth=t=>{t=unit(t);return t*t*(3-2*t)};
function curve(knots,t) {
  if(t<=knots[0][0]) return knots[0].slice(1);
  let i=1;
  while(i<knots.length&&t>knots[i][0]) i++;
  if(i===knots.length) return knots[i-1].slice(1);
  const a=knots[max(i-2,0)], b=knots[i-1],c=knots[i],d=knots[min(i+1,knots.length-1)];
  const L=c[0]-b[0],u=(t-b[0])/L,v=1-u;
  return b.slice(1).map((p,j)=>{
    const k=j+1, q=c[k];
    return mix(p,q,u*u*(1+2*v))+u*v*L*(v*(q-a[k])/(c[0]-a[0])-u*(d[k]-p)/(d[0]-b[0]));
  });
}
// arc length, transverse half width of rim, gap, bend offset, beginning/end of S, lower bend radius and start
const profiles = {
  straight:[43,3.8,2.7,0,-1,1],
  premolar:[44,3.65,3.0,15,-22,25],
  molar:   [45,5.25,4.0,20,-23,27],
  third:   [59,5.1,4.0,22,0,29],
  root:    [58,1.8,0.85,21,3,26],
  horn:    [45,5.05,3.7,22,-27,24],
  lowFront:[40,2.88,0.67,0,-1,1,10,8],
  lowPre:  [42,3.97,2.52,0,-1,1,11,8],
  lowMolar:[43,5.1,4,0,-1,1,11,9],
  lowThird:[58,5.04,3.9,0,-1,1,12,18],
  lowRoot: [49,1.44,0.55,0,-1,1,10,8],
  lowHorn: [44,4.1,3.0,0,-1,1,10,8]
};
function make(item) {
  const {shape,side}=item;
  const [length,width,gap,rise,start,end,radius,lead]=item.profile||profiles[shape];
  const lower=!!radius, root=shape==='root'||shape==='lowRoot', horn=shape==='lowHorn';
  const vertices=[],faces=[],parts=[];
  function grid(rows,n,point,closed=true){
    const from=vertices.length/9,N=n+1;
    const p=Array.from({length:rows+1},(_,i)=>Array.from({length:N},(_,j)=>point(i,j/n*2*PI,j)));
    for(let i=0;i<=rows;i++) for(let j=0;j<=n;j++){
      const q=p[i][j], a=p[max(0,i-1)][j], b=p[min(rows,i+1)][j];
      const c=p[i][j===0?(closed?n-1:0):j-1],d=p[i][j===n?(closed?1:n):j+1];
      const ax=b[0]-a[0],ay=b[1]-a[1],az=b[2]-a[2],bx=d[0]-c[0],by=d[1]-c[1],bz=d[2]-c[2];
      const nx=ay*bz-az*by,ny=az*bx-ax*bz,nz=ax*by-ay*bx;
      const l=hypot(nx,ny,nz)||1;
      vertices.push(q[0],q[1],q[2],nx/l,ny/l,nz/l,q[3]??1,q[4]??0,q[5]??0);
      if(i&&j){
        const k=from+i*N+j;
        faces.push(k-N-1,k-N,k,k,k-1,k-N-1);
      }
    }
  }
  const headHeight=x=>rise*smooth((x-start)/(end-start));
  const gripHeight=x=>{
    const sag=lower?5.4:shape==='straight'?1.6:rise*.34;
    return headHeight(x)-sag*sin(PI*smooth((-x-5)/134)) + (lower?-3:rise*.15)*smooth((-x-98)/35);
  };
  // Cross-hatched grip. The two arms are intentionally slightly different at the palm end.
  const handle=[
    [1,1.7,4.1,4.1],[7,3.9,3.94,4.13],[12,5.25,3.54,3.9],
    [19,6.45,3.28,3.58],[26,8,3.53,3.87],[35,10.8,4.1,4.28],
    [49,14.6,4.74,4.65],[70,18.4,5.03,4.94],[93,20.2,5.04,4.98],
    [109,20.4,4.93,4.86],[120,19.45,4.7,4.69],[125,18.45,4.51,4.54],
    [127,18,4.15,4.18],[128.5,17.59,3.37,3.45],[129.5,17.3,2.15,2.31],
    [130,17.14,.82,.86],[130.08,17.13,.02,.02]
  ];
  function grip(t,s){
    const [mid,w,h]=curve(handle,t);
    // Short pediatric grips retain the full joint and use independent beak profiles.
    const k=(s===1?1:.966)*(item.gripScale||1);
    return [-t*k,s*(mid-(s===1?1.45:-1.1)*smooth((t-81)/50)),gripHeight(-t*k),w,h];
  }
  for (const sign of [-1,1]) {
    const ticks=[1,3,5,7,9,11,13,15,18,21,25,29,33,35,36,36.3,36.6,37,37.5,38,38.1,38.4,39,40,43,46,50,54,59,64,69,74,79,84,89,94,99,104,109,114,118,120,121,121.4,121.6,121.9,122.4,123,124,125,126,127,127.9,128.5,129,129.5,129.85,130,130.08];
    grid(ticks.length-1,52,(i,a)=>{
      const t=ticks[i], [x,y,z,w,h]=grip(t,sign);
      const c=cos(a),s=sin(a),bend=smooth((t-27)/24)*.21;
      const fy=c*pow(max(.001,abs(c)),-bend),fz=s*pow(max(.001,abs(s)),-bend);
      const [x0,y0,z0]=grip(max(1,t-.3),sign),[x1,y1,z1]=grip(min(130.08,t+.3),sign);
      const r=t===36.3||t===121.9?-.085:0;
      const shade=(.76+.24*smooth((t-5)/16))*(r<0?.62:1)*(.9+.1*smooth(.9+sign*c));
      return [x-((y1-y0)*fy*w+(z1-z0)*fz*h)/(x1-x0),y+fy*(w+r),z+fz*(h+r),
        shade,t,a*24/(2*PI)];
    });
  }
  // The hinge, including a countersunk pivot, is continuous with the tilted neck.
  function frame(t) {
    if(lower&&t>lead){
      const f=min((t-lead)/radius,PI/2),ext=max(0,t-lead-radius*PI/2);
      return [lead+radius*sin(f),-radius*(1-cos(f))-ext,cos(f),-sin(f)];
    }
    const k=(headHeight(t+.1)-headHeight(t-.1))*5, s=1/hypot(1,k);
    return [t,headHeight(t),s,s*k];
  }
  const base=frame(0);
  const pos=(x,y,z,ao=1)=>[base[0]+x*base[2]-z*base[3],y,base[1]+z*base[2]+x*base[3],ao];
  const joint=[[-13,6.6,3.25],[-11,7.47,4.21],[-8,7.9,4.64],[-5,8.02,4.98],[-1,8.09,5.2],[2,8.05,5.16],[5,7.87,4.95],[8,7.67,4.58],[11,7.39,3.84],[12,6.6,3.45]];
  const jt=[-13,-12.87,-12.6,-12,-11,-10,-9,-8,-7,-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6,7,8,9,10,11,11.7,11.92,12];
  grid(jt.length-1,64,(i,a)=>{
    const t=jt[i], [w,h]=curve(joint,t);
    const c=cos(a), s=sin(a),b=1-.24*smooth((abs(t+.5)-9.7)/2.9);
    return pos(t,b*w*c*pow(max(abs(c),.001),-.38),b*h*s*pow(max(abs(s),.001),-.38),b);
  });
  for (const sign of [-1,1]){
    const rings=[[6.25,3.9,.48],[6.1,4.54,.56],[5.91,4.99,.75],[5.68,5.20,1],[5.5,5.25,1],[5.23,5.17,.66],[5.05,5.1,.25],[4.91,5.08,.2],[4.81,5.24,.54],[4.63,5.4,1],[4.3,5.52,1],[3.89,5.61,1],[2.89,5.74,1],[1.22,5.82,1],[.01,5.84,1]];
    grid(rings.length-1,96,(i,a)=>{const [r,z,ao]=rings[i];return pos(r*cos(a),r*sin(a),sign*z,ao)});
    // Machined slot on the front of the screw.
    if(sign===1){
      const strip=[[-.58,.01,.92],[-.5,.07,.85],[-.39,.074,.48],[-.3,.072,.13],[.29,.072,.13],[.40,.074,.56],[.53,.078,1],[.58,.01,.9]];
      grid(40,strip.length-1,(i,a,j)=>{
        const [v,h,o]=strip[j],u=(i-20)*.2;
        return pos(u*.867-v*.498,u*.498+v*.867,5.845-.016*(u*u+v*v)+h,o);
      },false);
    }
  }
  // A concave inner surface, convex outer wall and rolled terminal edge.
  // On asymmetric models the patient-right buccal branch is local -Y.
  const cusp=s=>shape==='lowMolar'||(shape==='molar'&&s===side);
  function beak(u,a,sign,cap=0){
    const v=sin(a),c=cos(a), tooth=shape==='horn',hook=horn||tooth&&sign===side;
    const fork=tooth&&sign!==side, point=cusp(sign);
    const w0=width*(shape==='molar'&&sign!==side?.85:1);
    const uEnd=length, t=(u-3)/(length-3), flare=smooth(t*1.62),tighten=smooth((t-.55)/.48);
    // Each contour of a triangular projection or split beak ends at a different station.
    const tip=point?(item.primary?3.9:6.65)*(1-sqrt(.009+v*v))-.6:fork?2.1-5.95*(1-sqrt(.003+v*v)):hook?1.1:1.3-2.15*v*v;
    const k=u+tip*smooth((t-.70)/.30);
    const [x,z,tx,tz]=frame(k);
    let h=mix(4.35,w0,smooth(t*1.23))+.36*sin(PI*t);
    let mid=3.73+(root?1.41:3.65+(w0-4)*.43)*flare;
    let edge=mix(3.65,root?1.45:2.65,smooth(t*1.25))+.13*sin(t*PI);
    mid=mix(mid,gap+.25,tighten);
    const shell=smooth((t-.27)/.49),cc=sqrt(max(0,1-v*v));
    const end=smooth((t-.84)/.16);
    edge=mix(edge,root?.43:.69,end);
    let crown=(root?.9:1.87)*shell*(1-v*v);
    let y=mid+c*edge+crown;
    if(point||fork) y-=max(0,tip)*.23*tighten;
    if(hook){
      const theta=PI*.865*unit((t-.24)/.76);
      const r=sin(theta);
      mid=3.88+smooth(t/.62)*7.46-pow(unit((t-.64)/.36),2)*8.88;
      h=(4.14+.52*r)*(1-.962*pow(t,3.25));
      edge=(3.7-.81*t)*(1-.938*pow(t,3.0));
      y=mid+c*edge;crown=0;
    }
    const inner=smooth(-c*4)*smooth((t-.55)/.11)*smooth((1-t)/.05);
    const ridge=hook?0:inner*(.5+.5*cos((uEnd-u)*6.72));
    const fade=cos(cap*PI/2), terminal=sin(cap*PI/2)*.38*cc;
    if(cap>0)y=mix(mid+crown-(point||fork?max(0,tip)*.23:0), y,fade);
    const w=v*h;
    const shade=(.78+.22*smooth((u-6)/11))*(1-.24*inner)*(1-ridge*.26);
    return [x+tx*terminal-tz*w, sign*(y+ridge*.112), z+tz*terminal+tx*w,shade];
  }
  for(const s of [-1,1]){
    const steps=118;
    const sections=Array.from({length:steps+1},(_,i)=>[mix(3,length,i/steps),0]);
    sections.push([length,.32],[length,.65],[length,.89],[length,1]);
    grid(sections.length-1,64,(i,a)=>beak(sections[i][0],a,s,sections[i][1]));
  }
  const tipCenter=frame(length-3);
  const tip=beak(length-8,.51,1);
  parts.push(tip.slice(0,3),pos(0,0,5.82).slice(0,3),grip(90,-1).slice(0,3));
  const neck=frame(length*.67);
  return {vertices:Float32Array.from(vertices),faces:Uint32Array.from(faces),parts,
    center:[-40,0,0],focus:[neck[0],0,neck[1]],tip:[tipCenter[0],0,tipCenter[1]],lower,prongs:[-1,1].map(s=>beak(length-1.85,.18,s).slice(0,3)),
    // View from the front of the patient with the upper beaks directed upwards.
    angles:{iso:[lower?-37:(shape==='straight'?23:39),lower?-25:-10,lower?162:rise>0?164:160],front:[0,0,180],side:[-90,0,180],
      detail:lower?[40,-38,165]:[side?38:28,side?-9:-25,side?170:164],orient:lower?[180,90,90]:[180,0,90]}};
}
window.Forceps={make};
})();
