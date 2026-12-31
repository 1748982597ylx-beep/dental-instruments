/* Dental radiology. The same geometry is used for the separate components and
   their locations. Scales are illustrative and never specify exposure settings. */
(() => {
'use strict';
const {Mesh,X,Y,Z,O,TAU,pathOf,SATIN,SLATE,OCEAN,TEAL,WHITE,RUBBER,BLUE,INK,MINT}=InstrumentMesh;
const {sin,cos,abs,sign,pow}=Math;
const sides=[-1,1],extra=[[241,189,40,.16],[33,155,107,.15],[219,53,55,.17],[244,176,174,.1],[199,226,238,.12],[49,113,224,.15],[160,178,195,.06]];
const firstExtra=new Mesh().finish().materials.length;
const [yellow,green,red,pink,ice,highlight,fog]=extra.map((_,i)=>firstExtra+i);
const iso=[18,-25,0];
function view(m,parts,focus,span,angle=iso,detail=angle,side=[9,76,0]){
  if(m.composing)return {parts,focus,span,angles:{detail}};
  const obj=m.finish(parts,focus,span,angle,side,detail);
  obj.materials=obj.materials.concat(extra);
  return obj;
}
// Compose parts in shared local coordinates. Highlight only the selected
// component, leaving the surrounding assembly neutral for orientation.
function assembly(m,builders,selected,full,angle){
  if(selected&&!builders[selected])throw Error('Missing component '+selected);
  const outer=m.composing;
  m.composing=true;
  let part;
  for(const [key,build] of Object.entries(builders)){
    const start=m.v.length,shape=build(m);
    if(!selected)continue;
    if(key===selected)part=shape;
    for(let i=start+7;i<m.v.length;i+=9){
      const dark=[INK,SLATE].includes(-m.v[i]);
      m.v[i]=key===selected?-(dark?BLUE:highlight):-(dark?fog:WHITE);
    }
  }
  m.composing=outer;
  return part?view(m,part.parts,part.focus,part.span,angle||full.angle,part.angles.detail):
    view(m,full.parts,full.focus,full.span,full.angle,full.detail);
}
// A through-hole has an actual inner wall, including on the rectangular insert.
function collar(m,[x,y,z],r,inner,d,mat,rect){
  const a=d/2,b=Math.min(d*.19,(r-inner)*.25,.8);
  const loops=[[r-b,-a],[r,-a+b],[r,a-b],[r-b,a],[inner+b,a,1],[inner,a-b,1],[inner,-a+b,1],[inner+b,-a,1],[r-b,-a]];
  m.patch(loops.length-1,80,(_,v,k)=>{
    const [radius,height,inside]=loops[k],square=rect&&inside,shape=t=>square?sign(t)*pow(abs(t),.14):t;
    return [x+radius*shape(cos(TAU*v)),y+radius*(square?.73:1)*shape(sin(TAU*v)),z+height];
  },mat);
}
function disk(m,x,y,z,r,d,mat){m.rod([x,y,z],[x,y,z+d],r,mat)}
function strip(m,path,r,mat=INK,axis=Z){
  m.bend(path.map(p=>[...p,r]),axis,mat,1,14);
}
function rib(m,x,y,z,n,w,step,mat){
  for(let i=0;i<n;i++)m.box([x,y+i*step,z],w,.5,.46,mat,.12);
}
function display(m,x,y,z,w,h){
  m.box([x,y,z],w,h,1.6,INK,1.1);
  m.box([x,y,z+.83],.9*w,.81*h,.3,SLATE);
  for(let i=0;i<3;i++)m.box([x+(.24*i-.24)*w,y,z+1.1],w*.13,h*.089,.42,i===2?MINT:ice);
}
function arm(m){
  m.bar([-49,11,0],[-9,56,0],7.6,9,WHITE,Z,1.1);
  m.bar([-9,56,0],[24,6,0],7.6,9,WHITE,Z,1.1);
  m.bar([-45,12,4.1],[-9,52,4.1],1.4,.95,SATIN,Z);
  m.bar([-9,52,4.1],[20,7,4.1],1.4,.95,SATIN,Z);
  for(const [x,y] of [[-49,11],[-9,56],[24,6]]){
    disk(m,x,y,-5.2,6.35,10.4,SATIN);disk(m,x,y,5,5,1.2,WHITE);disk(m,x,y,6,2,.6,TEAL);
  }
  m.rod([24,6,0],[24,-7,0],4.1,SLATE);
  return view(m,[[-9,56,6],[8,32,4],[24,-6,1]],[-9,49,0],39,[11,23,0]);
}
function tube(m){
  m.box([24,-21,0],32,27,35,WHITE,4);
  m.rod([24,-7,0],[24,-12,0],8,SATIN);
  m.rod([24,-6,0],[24,-7.9,0],5.2,TEAL);
  m.box([24,-21,-11],32.4,27.2,1.2,SATIN);
  disk(m,24,-21,15,11.9,6,SLATE);disk(m,24,-21,20,9,1.2,INK);
  disk(m,24,-21,21,4,.4,TEAL);
  for(let i=0;i<6;i++)m.box([39.7,-26+i*2,-4],.9,.7,10,SLATE);
  return view(m,[[24,-21,21],[39,-21,3],[24,-7,3]],[24,-21,17],37,[23,-32,0]);
}
function pid(m){
  collar(m,[24,-21,38],10.8,9.1,34,WHITE);
  collar(m,[24,-21,22.5],11.7,8.87,4,SATIN);
  collar(m,[24,-21,53.8],11.3,8.87,3.7,TEAL);
  return view(m,[[24,-12,55],[34,-21,37],[24,-32,22]],[24,-21,52],34,[18,-52,0],[18,-26,0]);
}
function aperture(m){
  collar(m,[24,-21,56.5],12.5,10.6,4.1,SLATE);
  collar(m,[24,-21,59.2],12.6,7.5,3,TEAL,true);
  for(const s of sides)m.box([24+s*12.4,-21,57.7],2.8,5,5,SATIN);
  return view(m,[[24,-15.45,60],[32,-19,60],[13,-19,56]],[24,-21,59],24,[14,26,0],[2,6,0],[8,65,0]);
}
function intraoral(m,selected){
  return assembly(m,{
    wall(m){
      m.box([-83,10,0],14,36,18,WHITE,2);
      m.box([-90,10,0],3,40,23,SATIN);
      m.box([-64,11,0],34,10,10,WHITE,1);
      m.rod([-77,4,0],[-77,18,0],6.5,SLATE);
      for(const y of [-3,24])disk(m,-83,y,9,1,.4,INK);
    },
    'xray-arm':arm,'xray-head':tube,'round-pid':pid,...(selected==='rect-collimator'?{'rect-collimator':aperture}:{})
  },selected,{parts:[[24,-21,55],[-9,56,6],[-83,11,7]],focus:[24,-20,19],span:68,angle:[17,-36,0],detail:[14,-44,0]});
}
function timer(m){
  m.box(O,44,60,13,WHITE,3);m.box([0,0,-4],44.2,60.1,1.6,SATIN);
  display(m,0,17,6.4,34,13);
  for(let j=0;j<2;j++)for(let i=-1;i<=1;i++){
    const x=i*12,y=4-j*10;
    m.box([x,y,7],9,6.8,2,j||i?SATIN:OCEAN);
    m.box([x,y,8.1],4,1,.36,WHITE);
    if(i===1)m.box([x,y,8.2],1,4,.36,WHITE);
  }
  disk(m,7,-19,6,7.2,1.2,SLATE);disk(m,7,-19,7,5.8,2.8,yellow);
  for(let i=0;i<3;i++)disk(m,-15+i*4,-19,6.2,1.1,.9,i===0?green:SATIN);
  return view(m,[[0,17,7],[11,4,8],[7,-19,9]],[0,12,7],50,[14,21,-6]);
}
function sensor(m){
  m.box([-22,4,0],32,43,6,INK,2.4);
  m.box([-22,4,2.6],30,41,1.9,SLATE,1.8);
  m.box([-22,4,3.39],26,37,.72,INK);
  disk(m,-31,19,3.72,1.12,.23,MINT);
  m.loft([-22,-15,0],[0,-1,0],X,[[0,4,2.7],[3,4.4,3],[9,2.6,2],[13,2.3,2]],SLATE,.69);
  for(let i=0;i<4;i++)m.rod([-22,-20-i*2,0],[-22,-21-i*2,0],3.8-.36*i,INK);
  strip(m,[[-22,-27,0],[-22,-31,0],...pathOf(26,u=>[-9-13*cos(u*Math.PI),-31-13*sin(u*Math.PI),0]).slice(1),[4,8,0],...pathOf(24,u=>[18-14*cos(u*Math.PI),8+14*sin(u*Math.PI),0]).slice(1),[32,-21,0]],1.62,INK);
  return view(m,[[-22,-31,0],[-22,-20,1],[-23,9,3]],[-21,-19,0],43,[20,21,-12],[25,17,6]);
}
function sleeve(m,long){
  const len=long?110:44,r=long?12:14;
  // Closed rounded seam to the left, rolled hollow mouth at the right.
  m.patch(40,44,(u,v)=>{
    const a=v*TAU,k=long?1-.27*Math.min(1,Math.max(0,(u-.22)*6)):1;
    const s=t=>sign(t)*pow(abs(t),.46);
    return [len*(u-.5)+.65*sin(a*4)*u,r*k*s(cos(a))*(.96+.025*cos(13*u)),(.28+(long?2.8:5.9)*u**2)*s(sin(a))+.55*sin(13*u+a)];
  },ice);
  for(const s of sides)strip(m,pathOf(40,u=>[len*(u-.5),s*(r+.15)*(long?1-.27*Math.min(1,Math.max(0,(u-.22)*6)):1)*(.96+.025*cos(13*u)),.4*sin(13*u)]),.42,SATIN);
  m.box([-len/2,0,0],2,r*2,1.7,SATIN);
  for(let i=0;i<3;i++)m.box([-len/2+3+i*1.3,0,.62],.46,2*r-.6,.4,WHITE);
  strip(m,pathOf(54,u=>[len/2+.6*sin(u*TAU*4),(long?8.7:13.7)*sign(cos(u*TAU))*pow(abs(cos(u*TAU)),.46),(long?3.1:6.15)*sign(sin(u*TAU))*pow(abs(sin(u*TAU)),.46)]),.66,TEAL,X);
  return view(m,[[-len/2,1,0],[-3,r*(long?.7:1),0],[len/2,0,4]],[-len*.42,0,0],long?40:32,[19,-28,-17],[23,6,-9],[13,-72,0]);
}
function plate(m){
  m.box(O,46,34,1.38,SLATE,.43);m.box([0,0,.69],45.7,33.7,.35,OCEAN);
  m.box([0,0,-.69],45.5,33.6,.4,ice);disk(m,-17,11,.86,1.45,.16,WHITE);
  m.box([13,-11,-1],12,5,.3,WHITE);
  for(let i=0;i<9;i++)m.box([8.5+i*1.05,-11,-1.28],.3+i%3*.2,3,.33,SLATE);
  return view(m,[[-22,5,0],[3,-2,1],[-17,11,1]],[-15,9,0],29,[30,18,-14],[50,22,-17],[59,13,0]);
}
function envelope(m){
  m.box(O,55,37,1.4,INK);
  m.box([1,0,.78],48,33,.9,SLATE);
  for(const s of sides)m.box([0,s*16.9,1.1],54,1.4,.6,SATIN);
  m.box([-25,0,1.13],4,34,.95,ice);
  m.box([-21,0,1.45],2,33,.88,TEAL);
  m.box([20,0,2.38],5.2,29,2.7,WHITE);
  for(let i=0;i<3;i++)m.box([-17+i,0,1.3],.38,29,.32,INK);
  return view(m,[[-25,0,2],[0,0,1],[20,0,3]],[-19,1,1],40,[19,-26,-9],[18,28,2],[56,-15,0]);
}
function scanner(m){
  m.box([0,0,-2],65,59,50,WHITE,7);
  m.box([0,1,21],59,50,9,SATIN,3);
  m.box([0,1,24],54,44,7,SLATE,3);
  display(m,0,12,28,29,13);disk(m,20,12,27,2,2,MINT);
  m.box([0,-4,28],43,8,4,INK,1);m.box([0,-5,30],36,.88,.4,MINT);
  m.box([0,-19,27],44,7,2,INK);
  m.box([0,-23,37],48,2,24,TEAL);
  for(const s of sides){
    m.box([s*23,-22,37],2,5,24,TEAL);
    m.box([s*22,-29,10],7,4,14,SLATE);
  }
  for(let i=0;i<5;i++)m.box([32,7-i*3,-10],1.2,1,17,SLATE);
  return view(m,[[0,-4,30],[0,12,28],[16,-22,44]],[0,-4,28],54,[16,-30,0],[22,-9,0]);
}
function film(m){
  for(const [k,color] of [SATIN,INK,SLATE,INK,pink].entries()){
    const x=k*8-16,z=k*2-4;
    m.box([x,-k*2,z],33,42,.78,color,.2);
    if(!k)for(let j=0;j<10;j++)m.bar([-31,16-3.45*j,z+.45],[-24,12-3.45*j,z+.45],.38,.29,WHITE);
  }
  m.box([16,-8,4.53],30,39,.55,WHITE);
  m.box([16,-15,4.84],29,20,.29,pink);
  m.box([16,1,4.88],19,.75,.23,SLATE);
  for(let j=0;j<3;j++)m.box([16,-12-3*j,5],16+j*2,.7,.32,SLATE);
  disk(m,26,7,4.9,1.25,.45,SATIN);
  return view(m,[[-22,10,-1.5],[-13,6,.4],[18,-1,5]],[-11,8,0],44,[18,29,-7],[25,31,-4],[25,65,0]);
}
// Aiming rings face the receptor. The metal rod stays outside the open field.
function aimingRing(m,mat=BLUE){
  collar(m,[0,0,55],30,26,5.5,mat);
  collar(m,[0,-31,55],5.35,1.92,11.5,mat);
  for(const s of sides)m.box([28*s,0,57.9],3,1.1,.45,WHITE);
  return view(m,[[0,-31,61],[21,20,57],[0,26,56]],[0,-28,55],32,[15,-31,0],[17,-21,0],[5,70,0]);
}
function aimingArm(m,post=false){
  const x=post?24:0;
  strip(m,[[0,-31,79],[0,-31,36],[0,-31,24],[x,-31,18],[x,-30,16],[x,-28,15],[x,-15,15]],1.52,0,X);
  m.box([x,-15,15],9,3,3,SATIN);
  for(const s of sides)m.rod([x+3*s,-15,15],[x+3*s,-9.5,15],1.3,post?yellow:BLUE);
  return view(m,[[x,-10,15],[x,-29,16],[0,-31,63]],[x,-18,16],38,[18,-65,0],[12,-31,0],[38,56,0]);
}
function holder(m,id){
  const post=id==='xcp-back',endo=id==='xcp-endo',mat=post?yellow:endo?green:BLUE;
  const x=post?24:0,h=post?28:40,w=post?40:28;
  return assembly(m,{
    'aim-ring':m=>aimingRing(m,mat),'aim-arm':m=>aimingArm(m,post),
    receiver(m){
      m.box([0,0,-3],w,h,5.9,INK,1.8);m.box([0,0,-.3],w-3,h-3,1.3,SLATE,1.1);
      m.box([0,0,-7],w+3,h+3,2.5,mat);
      for(const s of sides)m.box([(w+1)*.5*s,1,-3],3,10,10,mat);
      if(post)m.box([14,-7,2],33,5,6,mat);
      if(endo){
        for(const s of sides)m.box([s*10,-7,11],5,5,24,mat);
        m.box([0,-7,22],24,5,4,mat);
        m.box([0,-11,19],11,4,10,mat);
      }else{
        m.box([x,-8,11],13,6,24,mat,1);
        for(let i=0;i<7;i++)m.box([x,-4.7,3+i*2.7],11,.74,1,mat);
      }
    }
  },id.startsWith('aim-')?id:null,{parts:[endo?[0,-7,11]:[0,4,0],endo?[14,1,0]:[x,-6,13],[-28,0,55]],focus:[post?8:0,0,1],span:post?50:57,angle:[endo?41:22,post?-46:46,-7],detail:[endo?54:26,-22,-3]},[18,53,-6]);
}
function grip(m){
  for(const s of sides){
    m.bar([-55,5*s,-s],[54,3*s,s],6,8,WHITE);
    m.box([s*48,0,s*5],18,12,3.6,ice);
    for(let i=0;i<7;i++)m.box([s*(39+i*2.55),0,s*7],.92,11,.86,SATIN);
    m.box([s*31,0,s*4],4,23,6,WHITE);
  }
  m.box([-47,7,0],24,12,8,WHITE);m.box([48,-8,0],16,18,8,WHITE);
  disk(m,9,0,-6,7,12,WHITE);disk(m,9,0,6,4,.9,0);disk(m,9,0,7,1.4,.4,INK);
  return view(m,[[-44,9,4],[9,0,6],[49,-11,2]],[-43,3,0],41,[37,9,-11],[-22,21,-9]);
}
// CBCT coordinate system. Column is behind the head, the source and
// detector are opposite each other on the horizontal rotation axis.
function column(m){
  m.box([0,0,-49],24,178,21,WHITE,3);
  for(const s of sides){
    m.box([s*10.9,0,-41],2.6,174,4,SLATE);
    m.box([s*9,0,-38],1.6,175,2.4,SATIN);
    m.box([s*24,-88,-16],13,6,88,SATIN,2.5);
  }
  m.box([0,-87,-47],61,8,27,WHITE);
  m.box([0,47,-48],29,78,26,SATIN,2);
  m.box([0,47,-34],20,73,4,WHITE);
  return view(m,[[-10,-25,-39],[13,43,-47],[20,-86,8]],[0,1,-45],65,[11,-43,0],[15,37,0]);
}
function rotor(m){
  m.box([0,69,18],120,12,26,WHITE,4);
  m.box([0,64,18],110,3,24,SATIN,1);
  m.rod([0,72,18],[0,78,18],16,SLATE);
  m.rod([0,75,18],[0,77,18],16.4,TEAL);
  for(const s of sides){
    m.box([51*s,61,18],18,15,25,WHITE,2.8);
    m.box([51*s,54,18],16,3,20,SLATE);
  }
  return view(m,[[0,77,26],[-23,69,30],[51,54,23]],[0,74,18],47,[27,-22,-5],[24,21,0]);
}
function emitter(m){
  m.box([-51,32,18],22,43,28,WHITE,3);
  m.box([-51,46,18],22.6,3,28.2,TEAL);
  m.box([-40,33,18],3,22,18,SATIN);
  m.box([-38,33,18],2,12,9,SLATE);
  m.box([-36.9,33,18],.4,8,6,INK);
  for(let i=0;i<5;i++)m.box([-52,16+i*1.55,31.9],9,.64,.52,SLATE);
  return view(m,[[-37,33,18],[-52,28,32],[-51,52,20]],[-39,33,18],29,[14,-60,0],[12,-71,0],[0,17,0]);
}
function detector(m){
  m.box([51,48,18],12,12,18,SATIN);
  m.box([48,31,18],11,40,38,WHITE,2.7);
  m.box([42.2,31,18],3,38,36,INK,1.2);
  m.box([40.5,31,18],1.3,33,32,SLATE,.42);
  m.box([39.8,31,18],.45,30,29,OCEAN);
  m.box([40,32,34.4],1.2,8,1,MINT);
  return view(m,[[40,31,18],[41,32,35],[51,53,18]],[41,30,21],38,[14,62,0],[11,75,0],[0,-15,0]);
}
function stop(m){
  disk(m,0,85,30,6.6,1.4,SLATE);disk(m,0,85,31,6,1.2,yellow);
  disk(m,0,85,32,2.2,3,INK);disk(m,0,85,34.5,4.6,3.8,red);disk(m,0,85,38.15,3.9,.5,red);
  return view(m,[[0,85,38],[-5,85,32],[6,85,30]],[0,85,36],13,[16,39,-4],[32,41,0]);
}
function gantry(m,selected){
  return assembly(m,{
    'cbct-column':column,bridge(m){
      m.box([0,85,-9],36,15,81,WHITE,4);
      m.box([0,79,-9],35,3,78,SATIN,2);
      m.box([0,3,-19],18,13,42,WHITE,2);
      m.box([0,7,-30],24,22,14,SATIN,2);
    },
    'cbct-rotor':rotor,'cbct-source':emitter,'cbct-panel':detector,
    'cbct-rest':m=>support(m),'emergency-stop':stop
  },selected,{parts:[[-28,70,26],[0,11,26],[-10,-40,-38]],focus:[0,37,17],span:125,angle:[12,31,0],detail:[7,-28,0]},
    selected==='cbct-source'?[17,-34,0]:selected==='emergency-stop'?[18,12,0]:[12,34,0]);
}
function workstation(m){
  m.box([-12,10,0],80,47,5,INK,2);m.box([-12,10,2.5],76,43,.5,SLATE);
  // Generic cross sections, no clinical images or patient data.
  for(const x of [-29,7])for(const y of [0,20]){
    m.box([x,y,3],34,18,.48,INK);
    const front=x<0&&y===20;
    m.bend(pathOf(26,u=>[x+11*cos(u*3.14),y-3+8*sin(u*3.14),3.5,1.23]),Z,front?SATIN:y?MINT:ice,1,9);
    for(let i=0;i<6;i++)m.box([x-7.5+3*i,y+(front?1:-2),3.75],2,2+i%3,1.1,SATIN);
    if(x<0){m.box([x,y,4.41],.33,16,.21,TEAL);m.box([x,y,4.4],27,.35,.21,TEAL)}
  }
  m.box([-12,-18,0],8,14,5,SATIN);m.box([-12,-25,0],30,2,18,SLATE);
  m.box([42,-1,0],19,51,37,SLATE,2);m.box([42,-2,18],17,47,3,INK);
  disk(m,42,16,20,1.5,.8,TEAL);rib(m,42,-20,19.5,9,12,1.23,SLATE);
  m.box([-12,-25,22],51,2,16,SLATE,.85);
  for(let i=0;i<4;i++)for(let j=0;j<12;j++)m.box([-34+4*j,-23.7,16.5+3.6*i],3.5,1,2.98,SATIN);
  m.ball([23,-24,21],4,2.4,6,WHITE);
  return view(m,[[-20,18,3],[-10,-24,20],[42,14,19]],[-12,11,0],59,[18,-20,0],[8,-9,0]);
}
function temples(m){
  for(const s of sides){
    m.box([s*11,7,10],20,5,7,SATIN);
    m.bend([[s*19,7,10,2.3,3.6],[s*20,9,10,2.5,3.6],[s*20,13,11,2.5,3.5],[s*19,33,15,2,3],[s*18,39,17,2.3,3.7]],X,WHITE,.44);
    m.box([18*s,39,17],4.8,12,10,SLATE,1.6);
    m.box([15.5*s,39,17],2.3,11,9.4,TEAL,1.4);
    m.rod([20*s,39,17],[21.4*s,39,17],3.3,SATIN);
  }
  return view(m,[[-15,39,17],[19,22,13],[-11,7,10]],[-17,36,16],24,[14,-26,0],[16,-42,0]);
}
function chin(m){
  m.bend(pathOf(28,u=>{
    const x=(u-.5)*22;
    return [x,10+x*x*.034,27,5.5,1.7-.35*abs(x/11)];
  }),Z,ice,.51);
  m.box([0,7,27],9,5.5,7,SLATE,1);
  return view(m,[[0,11.6,27],[10,14,29],[0,5,30]],[0,11,26],22,[24,26,0],[28,5,0]);
}
function grips(m){
  for(const s of sides){
    m.bend([[s*15,3,21,2],[s*18,2,24,2],[s*20,0,25,2],[s*20,-5,25,2],[s*20,-21,25,2],[s*19,-24,25,2],[s*17,-25,25,2],[s*13,-25,25,2]],Z,SATIN,.75);
    m.rod([20*s,-3,25],[20*s,-20,25],2.85,SLATE);
    for(let i=0;i<3;i++)m.rod([20*s,-16-i*1.4,25],[20*s,-16.6-i*1.4,25],2.93,TEAL);
  }
  return view(m,[[20,-14,27],[-18,-24,26],[-16,3,21]],[19,-14,25],28,[18,26,0],[19,-19,0]);
}
function adjuster(m){
  disk(m,11,3,28,1.8,6,SLATE);disk(m,11,3,33,4.8,4,TEAL);
  for(let i=0;i<27;i++){
    const a=TAU*i/27;disk(m,11+4.72*cos(a),3+4.72*sin(a),33.2,.31,3.6,SLATE);
  }
  disk(m,11,3,37,4,.21,SLATE);
  strip(m,pathOf(18,u=>[11+2.85*cos(.4+2.36*u),3+2.85*sin(.4+2.36*u),37.4]),.18,WHITE);
  m.box([13.35,3.85,37.5],1.34,.4,.25,WHITE);
  return view(m,[[15.8,3,35],[11,4,37],[11,3,30]],[14.4,3,36],10,[24,-40,0],[18,-51,0]);
}
function panel(m){
  m.box([-7,3,30],21,7.5,2.5,SLATE,1);
  for(const s of sides){
    const x=-9+4.1*s;
    disk(m,x,3,31,3,.8,OCEAN);
    strip(m,[[x-1.65,3-.75*s,31.9],[x,3+1.08*s,31.9],[x+1.65,3-.75*s,31.9]],.27,WHITE);
  }
  disk(m,.55,3,31,.98,.8,MINT);
  return view(m,[[-12,3,32],[.55,3,32],[-16,6,31]],[-9,3,31],13,[14,19,-7],[13,15,0]);
}
function stand(m){
  m.box([0,8,17],10,3,8,WHITE);
  m.box([0,13,17],5.7,8.5,5.7,ice);
  m.box([0,17,17],8,2.4,7.5,TEAL);
  m.box([0,18,17],4,.8,3,INK);
  return view(m,[[0,18.4,17],[2.8,13,17],[0,8,21]],[0,17,17],13,[23,28,0],[47,32,0]);
}
function bite(m,offset){
  const x=offset?7:0,mat=offset?OCEAN:MINT;
  m.box([0,18.7,17],3.8,4,3,SLATE);
  m.box([x*.5,21,17],x+6,2,5.6,mat);
  m.box([x,21,22],6,2,11,mat);
  m.box([x,22.4,25.8],6.3,2.5,1.34,TEAL);
  m.box([x,19.9,25.8],6.3,1.7,1.34,TEAL);
  for(let i=0;i<3;i++)m.box([x,22,20.5+i*1.45],5.5,.4,.44,mat);
  return view(m,[[x,23.5,25.8],[x*.46,21.8,17.5],[0,17,17]],[x*.74,21,23],offset?14:11,[44,-35,-5],[64,14,0],[90,0,0]);
}
function support(m,selected){
  const offset=selected==='bite-offset';
  return assembly(m,{
    frame(m){
      m.box([0,3,13],29,8,34,WHITE,4);
      m.box([0,3,19],39,8,22,WHITE,3);
      m.box([0,.5,19],39.3,1.4,22.3,SATIN);
    },
    'temple-pads':temples,'chin-rest':chin,'patient-grips':grips,'position-pad':panel,'temple-knob':adjuster,'bite-post':stand,
    [offset?'bite-offset':'bite-standard']:m=>bite(m,offset)
  },selected,{parts:[[-15,39,17],[0,11,27],[20,-13,26]],focus:[0,16,21],span:46,angle:[16,29,0],detail:[28,21,0]},
    selected?.startsWith('bite-')?[24,-23,0]:[15,18,0]);
}
function remote(m){
  m.loft([-15,0,0],Y,X,[[-22,4,3],[-20,6,5],[-17,6.6,5.6],[0,6.1,5.7],[13,9,7.2],[19,9,7.2],[22,7,6]],WHITE,.52);
  m.rod([-15,21,0],[-15,24,0],6,SLATE);m.rod([-15,23,0],[-15,27,0],4.2,yellow);
  m.rod([-15,-20,0],[-15,-27,0],3.3,INK);
  m.box([-15,13,6.95],7,7,.6,TEAL,1);
  rib(m,-15,-14,5.52,6,6,2,SLATE);
  strip(m,[[-15,-24,0],...pathOf(22,u=>[-3-12*cos(u*Math.PI),-27-10*sin(u*Math.PI),0]),[9,-22,0]],1.1,INK);
  strip(m,pathOf(160,u=>[12.6-3.6*cos(10*TAU*u),-22+40*u,3.6*sin(10*TAU*u)]),1.02,INK,Y);
  m.rod([9,18,0],[9,28,0],1.1,INK);
  return view(m,[[-15,27,0],[-15,0,5],[13,-8,3]],[-15,20,0],29,[26,20,-8],[26,-22,0]);
}
// Shared identification panel. The room fixtures and wearable items are
// examples for comparison, not an instruction to use all of them together.
function garment(m,short){
  const edge=(u,s)=>short?[s*(8+17*Math.sin(u*2.32)),4-23*u,12+u*2]:
    [s*(21+8*u),27-68*u,5+2*sin(u*3)];
  const outline=(u,v)=>{
    const [x,y,z]=edge(u,1);
    return [x*v,y-(short?7:4)*(1-v*v)*u**4,z-(short?6:7)*v*v];
  };
  for(const s of sides){
    m.patch(28,34,(u,v)=>{const [x,y,z]=outline(u,v*2-1);return [x,y,z+s*.82]},OCEAN,false);
    strip(m,pathOf(28,u=>outline(u,s)),1.05,SLATE);
  }
  for(const t of [0,1])strip(m,pathOf(36,u=>outline(t,u*2-1)),1.04,SLATE);
  if(short){
    const arc=u=>.28+u*(TAU-.56);
    m.bend(pathOf(68,u=>[16*sin(arc(u)),7,-12*cos(arc(u)),6.2,1.15]),Y,TEAL,.21);
    for(const s of sides)strip(m,pathOf(60,u=>[16*sin(arc(u)),7+s*5.9,-12*cos(arc(u))]),.78,SLATE,Y);
    m.box([0,7,-11.6],15,8,2.1,SLATE);m.box([5,7,-12.8],8,6,.8,SATIN);
    m.box([0,-4,13.5],10,4,.7,ice);
    return view(m,[[14,11,4],[7,-12,12],[0,7,-12]],[0,5,1],38,[27,-25,0],[50,24,0]);
  }
  for(const s of sides){
    m.bend([[14*s,25,1,7.2,1],[16*s,33,0,6.7,1],[17*s,43,-2,6.5,1],[17*s,46,-6,6.5,1],[17*s,47,-13,6.5,1],[16*s,43,-20,6,1],[14*s,32,-21,5,1]],X,OCEAN,.26);
    strip(m,[[7*s,27,4],[9*s,33,1],[10.5*s,43,-1],[10.5*s,46,-5],[10.5*s,47,-13],[10*s,43,-20],[9*s,32,-21]],1,SLATE,X);
  }
  m.box([0,34,-21],25,6.5,2,SLATE);m.box([2,34,-22],10,5,1,SATIN);
  m.box([0,12,7.6],15,6,.48,ice);rib(m,0,11,8,2,10,2,TEAL);
  return view(m,[[0,27,5],[17,45,-4],[20,-22,3]],[0,33,-1],55,[13,23,-6],[20,17,0]);
}
function cap(m){
  m.patch(34,64,(u,v)=>{
    const a=1.57*u;return [24*cos(a)*cos(TAU*v),18*sin(a),28*cos(a)*sin(TAU*v)];
  },OCEAN);
  m.bend(pathOf(64,u=>[24*cos(TAU*u),-3,28*sin(TAU*u),4,1.4]),Y,OCEAN,.24);
  for(const y of [-7,.5])strip(m,pathOf(64,u=>[24.3*cos(TAU*u),y,28.4*sin(TAU*u)]),.78,SLATE,Y);
  m.box([0,-3,-28],16,6,2.2,SATIN);m.box([-4,-3,-29.2],9,4,1.2,SLATE);
  return view(m,[[0,16,9],[22,-3,13],[0,-3,-29]],[2,7,0],45,[16,-38,-5],[19,-19,0],[-38,17,0]);
}
function badge(m){
  m.box([0,-3,0],40,30,8,SLATE,2);
  m.box([0,-3,4],38,28,2,ice);
  m.box([0,14,-2],13,10,2.5,SATIN);
  m.rod([-8,18,-1],[8,18,-1],1.8,SLATE);
  m.bar([0,18,0],[0,10,5],12,1.5,SATIN,X);
  m.box([0,10,5],12,2.4,3,INK);
  m.box([-10,-3,5],13,21,1.4,TEAL);
  disk(m,-10,.5,5.7,3.6,.86,SLATE);
  m.box([7,-3,5],17,19,.72,WHITE);
  rib(m,7,-.3,5.6,2,12,3,SLATE);
  for(let i=0;i<11;i++)m.box([1.3+i*1.12,-8,5.6],.35+.17*(i%3),4,.5,INK);
  return view(m,[[0,17,1],[-9,-2,6],[8,-7,6]],[0,11,1],27,[13,25,-8],[26,-29,0]);
}
function warning(m){
  const corners=[[-28,-19,0],[0,29,0],[28,-19,0],[-28,-19,0]];
  for(const s of sides)m.patch(1,1,(u,v)=>[(v-.5)*56*(1-u),-19+48*u,1.3*s],yellow,false);
  for(let i=0;i<3;i++)m.bar(corners[i],corners[i+1],3.2,2.9,INK,Z);
  for(const p of corners.slice(0,3))m.ball(p,1.6,1.6,1.6,INK);
  disk(m,0,-3,1.3,2.55,.42,INK);
  for(let i=0;i<3;i++)m.patch(1,22,(u,v)=>{
    const a=(i/3+v/6)*TAU;
    return [(4.4+10*u)*cos(a),-3+(4.4+10*u)*sin(a),1.6];
  },INK,false);
  return view(m,[[7,2,2],[-15,-13,1],[0,28,0]],[0,-3,1],38,[10,17,0],[1,5,0],[4,68,0]);
}
function lightbox(m){
  m.box(O,72,24,7,SATIN,1.6);m.box([0,0,4],68,21,8,WHITE,2);
  m.box([0,0,8],62,16,5,red,1.5);
  for(const s of sides)disk(m,s*32,0,7.8,1.12,.51,SLATE);
  // A simple illuminated X and warning bars, not a reproduction of signage.
  for(const s of sides)m.bar([-24,s*4,10.55],[-18,-s*4,10.55],1.6,.32,WHITE,Z);
  for(let i=0;i<2;i++)m.box([4,2.2-i*4.5,10.56],32+i*6,1.37,.27,ice);
  return view(m,[[1,3,10.5],[32,0,7.8],[-35,0,1]],[-18,0,9],32,[21,28,0],[13,-14,0]);
}

const builds={
  'thyroid-collar':m=>garment(m,true),'dental-apron':m=>garment(m,false),'shield-cap':cap,'dose-badge':badge,'radiation-sign':warning,'room-lamp':lightbox,
  'intraoral-unit':intraoral,'xray-arm':arm,'xray-head':tube,'round-pid':pid,'rect-collimator':aperture,'xray-timer':timer,
  'rv-sensor':sensor,'sensor-cover':m=>sleeve(m,true),'psp-plate':plate,'plate-envelope':envelope,'plate-scanner':scanner,'film-packet':film,
  'xcp-front':m=>holder(m,'xcp-front'),'xcp-back':m=>holder(m,'xcp-back'),'xcp-endo':m=>holder(m,'xcp-endo'),
  'film-grip':grip,'aim-ring':aimingRing,'aim-arm':aimingArm,
  'cbct-unit':gantry,'cbct-column':column,'cbct-rotor':rotor,'cbct-source':emitter,'cbct-panel':detector,'cbct-workstation':workstation,
  'cbct-rest':support,'temple-pads':temples,'chin-rest':chin,'patient-grips':grips,'temple-knob':adjuster,'position-pad':panel,
  'bite-post':stand,'bite-standard':m=>bite(m,false),'bite-offset':m=>bite(m,true),'bite-sheath':m=>sleeve(m,false),'emergency-stop':stop,'exposure-remote':remote
};
function make({id,alt}){
  const m=new Mesh();
  if(!alt)return builds[id](m);
  if(id.startsWith('aim-'))return holder(m,id);
  if(id.startsWith('cbct-')||id==='emergency-stop')return gantry(m,id);
  if(['xray-arm','xray-head','round-pid','rect-collimator'].includes(id))return intraoral(m,id);
  return support(m,id);
}
window.Imaging={make};
})();
