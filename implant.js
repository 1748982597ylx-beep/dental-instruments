/* Original schematic meshes. Coordinates are illustrative, not instrument specifications.
   Axial pieces run along X. A negative X working end faces the observer in the detail view. */
(() => {
'use strict';
const {sin,cos,PI,abs,min,max,pow}=Math;
const {Mesh,X,Y,Z,O,TAU,add,pathOf,SATIN,SLATE,OCEAN,TEAL,WHITE,BLUE,INK,GOLD,AMBER,MINT}=InstrumentMesh;
const shaft=(m,a,b,r,c=0,n=36)=>m.rod([a,0,0],[b,0,0],r,c,n);
const turn=(m,prof,c=0,n=52)=>m.loft(O,X,Y,prof,c,1,n);
const at=(x,r,a)=>[x,r*cos(a),r*sin(a)];
const linear=(a,b,t)=>a+(b-a)*t;
function cuts(m,a,b,r,count=24,depth=.14,c=0){
  m.patch(1,count*4,(u,v)=>at(linear(a,b,u),r-depth*pow(.5+.5*cos(TAU*v*count),2),TAU*v),c);
}
// An annular profile can turn back on itself to describe a bore or a recessed drive.
// Optional section 3 flattens one side, 4 sets a polygon, 5 offsets an angled post.
function wall(m,profile,c=0){
  const point=([x,r,flat=Infinity,sides=0,offset=0],a)=>{
    const d=sides?TAU/sides:1,rr=sides?r*cos(d/2)/cos(a%d-d/2):r;
    return [x,rr*cos(a)+offset,min(flat,rr*sin(a))];
  };
  for(let i=1;i<profile.length;i++){
    const prev=profile[i-1],next=profile[i];
    m.patch(1,60,(u,t)=>point(u?next:prev,t*TAU),c,true,next[5]??1);
  }
}
function socket(m,prof,r,sides=6,c=0,depth=3){
  const [x,R]=prof[0],end=prof.at(-1)[0],inner=[x+depth,r,Infinity,sides,0,.55];
  wall(m,[inner,[x+.2,r,Infinity,sides,0,.67],[x,r+.23,Infinity,sides],[x,R],...prof.slice(1),[end,.01]],c);
  shaft(m,x+depth-.02,x+depth+.08,r+.01,INK,sides||48);
}
function tube(m,a,b,r,hole,c=0){
  wall(m,[[a,hole],[a,r-.23],[a+.23,r],[b-.23,r],[b,r-.23],[b,hole],[a,hole,Infinity,0,0,.65]],c);
}
function ringZ(m,x,y,z,r,hole,h,mat=0){
  const p=[[hole,-h],[r-.25,-h],[r,-h+.25],[r,h-.25],[r-.25,h],[hole,h],[hole,-h]];
  for(let i=0;i<p.length-1;i++)m.patch(1,48,(u,t)=>{
    const [w,b]=p[i+u];return [x+w*cos(TAU*t),y+w*sin(TAU*t),z+b];
  },mat,true,i===5?.6:1);
}
function threaded(m,a,b,r0,r1,gap,rise,slots=0){
  const rad=t=>linear(r0,r1,t);
  const notch=a=>slots?pow(max(0,cos(a*slots)),4):0;
  m.patch(3,72,(u,v)=>at(linear(a,b,u),rad(u)*(1-.26*notch(v*TAU)),TAU*v),SATIN);
  const n=(b-a)/gap;
  m.patch(Math.ceil(60*n),6,(u,v)=>{
    const a0=u*n*TAU,r=rad(u),taper=min(1,u*30,(1-u)*30),rib=rise*min(1,(1-abs(2*v-1))*1.38);
    return at(linear(a,b,u)+(v-.5)*gap*.85,(r-.04+rib*taper)*(1-.45*notch(a0)),a0);
  },0,false,(u,v)=>.72+.28*sin(v*PI));
  turn(m,[[b-.05,r1],[b+.25,r1*.93],[b+.51,r1*.71]],SATIN);
}
function latch(m,x=8,len=24,r=2.25){
  const b=x+len;
  turn(m,[[x,r],[b-4.2,r],[b-4.1,r*.75],[b-2.7,r*.75],[b-2.6,r],[b-.4,r],[b,r*.89]]);
  m.box([b-2.9,0,r*.95],5.2,r*.86,r*.2,SATIN);
}
function tool(m,parts,x,span=25,detail=[18,28,7],iso=[19,18,16]){
  return m.finish(parts,[x,0,0],span,iso,[86,0,0],detail);
}
function part(m,parts,x,span,detail=[13,42,-58],iso=[12,26,-64]){
  return m.finish(parts,[x,0,0],span,iso,[90,0,-90],detail,[0,0,-90]);
}
function rotary(m,id){
  latch(m,7,25);
  turn(m,[[2,2.22],[2.6,2.56],[6.9,2.56],[7.4,2.22]]);
  const tail=[27,0,1.8],rc=(p,q,x,span,a)=>tool(m,[p,q,tail],x,span,a);
  function blade(a,b,n,twist,r,lines=[],flute=.42){
    // Marks follow the cutting lands and do not bridge the recessed flutes.
    m.patch(122,84,(u,v)=>{
      const x=linear(a,b,u),z=TAU*v* n,angle=TAU*(v+twist*u);
      return at(x,r(u)*(1-flute*pow(.5+.5*cos(z+.5*sin(z)),1.55)),angle);
    },0,true,(u,v)=>lines.some(x=>abs(linear(a,b,u)-x)<.4)?.29:1-.38*pow(.5+.5*cos(TAU*n*v),2));
  }
  switch(id){
    case 'round-drill':
      shaft(m,-22,3,1.65);
      blade(-31,-21,10,.065,t=>4.98*Math.sqrt(max(.0001,1-(t*2-1)**2)),[],.25);
      return rc([-27,1,4.4],[-15,0,1.6],-25,17,[24,36,-14]);
    case 'needle-drill':
      turn(m,[[-18,1.85],[-12,1.67],[1,1.92],[3,2.22]]);
      m.loft(O,X,Y,[[-34,.035,.035],[-31,1.05,.56],[-23,2.98,1.56],[-21,3.1,1.62],[-17,1.8,1.7]],0,1.85,32);
      return rc([-33,0,0],[-23,1.1,.98],-26,20,[26,12,12]);
    case 'pilot-drill':
      blade(-35,2.4,2,.69,t=>3.1*min(1,t*16),[-24,-20,-16,-12,-8],.58);
      shaft(m,4,5.6,2.61,TEAL);
      return rc([-32,0,2.4],[-16,1.3,1.5],-24,28,[24,23,10]);
    case 'tapered-drill':
      blade(-33,2.1,3,.33,t=>min(1,t*10)*(3.52+2.26*t),[-23,-19,-15,-11,-7]);
      turn(m,[[2,5.7],[2.4,5.5],[3,2.51]]);shaft(m,4,5.6,2.65,BLUE);
      return rc([-11,2,3],[-25,1,2.6],-17,38,[30,34,10]);
    case 'profile-drill':
      turn(m,[[-29,1.8],[-28.4,2.4],[-15,2.4],[-12,2.7]],SATIN);
      blade(-15,-3.4,6,.07,t=>min(6.6,2.4+t*5.4),[],.31);
      turn(m,[[-3.5,6.48],[-3,6.2],[-1.5,2.17],[3,2.17]]);
      shaft(m,4,5.6,2.65,GOLD);
      return rc([-7,2.6,4.4],[-23,0,2.4],-13,30,[18,27,-4]);
    case 'bone-tap':
      threaded(m,-31,-5,3.3,4.55,2.35,1.16,3);
      turn(m,[[-32,2],[-31,3.23],[-30,3.24]],SATIN);shaft(m,-5,3,2.58);
      shaft(m,4,5.6,2.65,OCEAN);
      return rc([-21,1,4.25],[-11,-2,3.11],-20,25,[18,12,5]);
    case 'drill-extender':
      socket(m,[[-15,4.15],[-14.6,4.7],[-10.7,4.7],[-10.5,4.2],[.8,4.2],[3,2.4]],2.36,0,0,9);
      for(let i=-9;i<0;i+=2.6)shaft(m,i,i+.5,4.3,SLATE);
      return rc([-15,0,0],[-7,0,4.21],-11,18,[15,58,-10]);
    case 'implant-driver':
      turn(m,[[-25,1.6],[-24.5,2.25],[-18,2.25]],0,6);
      turn(m,[[-19,1.98],[-18.4,2.52],[-16,2.52],[-15.5,3.14],[-13,3.14],[-12.7,2.91],[-5,2.91],[-3,3.67],[1,3.67],[3,2.44]]);
      shaft(m,-17.96,-16.71,2.6,OCEAN);shaft(m,-2,-.6,3.77,SLATE);
      return rc([-23,0,2],[-17,0,2.54],-18,21,[22,42,-7]);
  }
}
function measuring(m,id){
  if(id==='distance-indicator'){
    for(let i=0;i<4;i++){
      const t=(i-1.5)*.35,x=-cos(t)*55,y=sin(t)*55,z=1.55*i-2.32,r=4.15+.65*i;
      m.bar([0,0,z],[x+cos(t)*(r-1),y-sin(t)*(r-1),z],4.7,1.49,0,[sin(t),cos(t),0],.35);
      ringZ(m,x,y,z,r,1.7,1.38,[TEAL,SATIN,GOLD,OCEAN][i]);
      m.rod([0,0,z-.76],[0,0,z+.76],6.3,SATIN);
    }
    m.rod([0,0,-3.6],[0,0,3.6],3.74);m.box([0,0,3.7],4.25,.79,.26,SLATE);
    return m.finish([[-54,9,.2],[-28,-16,-2],[0,0,3.6]],[-50,9,1],36,[35,5,17],[75,0,0],[15,22,10]);
  }
  if(id==='align-pin'){
    turn(m,[[-32,1.91],[-31.5,2.48],[-5,2.48],[-3.5,3.14]]);
    ringZ(m,0,0,0,5,1.72,2.64);
    turn(m,[[3.5,3],[5,2.15],[27,2.15],[28,1.68]]);
    for(const x of [15,20,24])shaft(m,x,x+.64,2.21,SLATE);
    return tool(m,[[-20,0,2.4],[0,0,0],[20,0,2.1]],0,22,[21,8,23]);
  }
  if(id==='depth-gauge'){
    shaft(m,-34,-8,2.02);shaft(m,8,34,2.81);
    turn(m,[[-11,2.1],[-9.4,4.5],[9.5,4.5],[11,2.8]]);
    cuts(m,-8.8,8.8,4.83,26,.65);
    for(let i=0;i<5;i++)for(const s of [-1,1]){
      const x=s*(15+3.6*i);shaft(m,x,x+(i===2?1.48:.69),s>0?2.87:2.08,SLATE);
    }
    return tool(m,[[-33,0,1.8],[23,0,2.8],[0,0,4.55]],-23,28,[15,24,6]);
  }
  const probe=id==='implant-probe';
  turn(m,[[-44,2.23],[-38,4.5],[38,4.5],[43,probe?2:2.23]]);
  for(const s of [-1,1]){
    m.rod([s*13,0,0],[s*34,0,0],4.62,0,40,16);
    shaft(m,s*10,s*12,4.61,probe?AMBER:TEAL);
    if(probe&&s===1){m.ball([43,0,0],2,2,2,SATIN);continue}
    if(probe){
      m.bend([[-43,0,0,2.32],[-52,0,0,1.57],[-60,7,0,.98],[-62,7,0,.91],[-64,3,0,.89],[-70,-9,0,.67]],Z,AMBER);
      for(let j=0;j<4;j++)m.rod([-64.8-j*1.45,1.4-j*2.9,0],[-65.29-j*1.45,.42-j*2.9,0],.91,INK,14);
      m.ball([-70,-9,0],.72,.72,.72,AMBER);
    }else m.bend([[42,0,2.34,2.34],[49,0,1.56,1.67],[56,7,1.23,1.5],[60,7.3,1.1,1.46],[64,4,1.62,1],[67,-1,1.58,.81],[67.5,-4,.84,.39]].map(([x,y,r,h])=>[x*s,y*s,0,r,h]),Z,WHITE,.68);
  }
  return tool(m,probe?[[-68,-5,0],[-54,2,0],[24,0,4.6]]:[[-66,0,0],[-52,-3,0],[24,0,4.6]],probe?-61:-59,probe?29:26,[20,10,30]);
}
function drivers(m,id){
  if(id==='ratchet-adapter'||id==='hex-driver'){
    const hex=id==='hex-driver';
    if(hex){
      turn(m,[[-22,1.42],[-21.73,1.81],[-15.5,1.81]],0,6);
      turn(m,[[-16,1.62],[-14,2.1],[1,2.1],[2.5,3.85],[4,4.2]]);
      turn(m,[[3,5.26],[3.74,6.35],[15,6.35],[16,5.4]]);
      cuts(m,4.5,14.3,6.91,32,.63);
      shaft(m,7.8,9.2,7.02,OCEAN);
      return tool(m,[[-20,0,1.59],[-8,0,1.93],[10,0,6.5]],-19,11,[12,61,13],[24,18,18]);
    }
    socket(m,[[-13,4.6],[-12.6,5],[-9,5],[-8.8,4.54],[-1,4.54],[0,5.68],[1,6.5],[10.6,6.5],[11,6]],2.96,6,0,7);
    cuts(m,1.36,9.43,7.22,12,.96);
    shaft(m,-8.2,-7.32,4.61,SLATE);shaft(m,9.55,10.2,6.83,GOLD);
    return tool(m,[[-13,0,0],[10,2,5.86],[4,-3,5.9]],-9,17,[14,48,-5],[20,27,25]);
  }
  const torque=id==='torque-wrench';
  ringZ(m,0,0,0,9.25,6.44,4.11);
  ringZ(m,0,0,0,6.54,5.55,3.75,SLATE);
  for(let i=0;i<12;i++){
    const a=i*TAU/12,x=5.37*cos(a),y=5.37*sin(a);
    m.rod([x,y,-3.62],[x,y,3.62],.57,SATIN,12);
  }
  m.box([6.2,0,0],3.29,3.32,8,SLATE);
  turn(m,[[7,4.23],[11,4.34],[14,3.56],[80,3.56],[81,3.86],[84,3.86],[85.2,2.5],[89.6,2.5]]);
  cuts(m,80,84,4.1,24,.46);
  m.box([93,0,0],10,7.45,5.85,SATIN,1);
  m.box([92.4,0,2.98],5,.68,.15,SLATE);
  for(let s of [-1,1])m.bar([94.73,0,3],[92.56,s*1.9,3],.65,.26,SLATE);
  if(torque){
    turn(m,[[13,4.48],[14,5.43],[24,5.43],[26,4.55],[77,4.55],[78,4.1]]);
    cuts(m,15,23,5.98,18,.55);
    m.bend([[18,4.9,0,1.87],[21,8.2,0,1.42],[24,8.86,0,1.37],[85,8.86,0,1.37]],Z,SATIN);
    m.ball([86.6,8.86,0],4.8,3.6,2.7,SATIN);
    const arc=(t,d,z)=>[19+(54+d)*cos(.055+.48*t),(54+d)*sin(.055+.48*t),z];
    m.bend(pathOf(32,u=>[...arc(u,0,-2.4),1.18,5.1]),Z,SATIN,.19);
    for(let i=0;i<11;i++)m.bar(arc(i/10,4,-1.16),arc(i/10,i%2?1:-2.55,-1.16),i%2?.31:.59,.18,INK,Y,.04);
    return m.finish([[71,18,-1],[44,9,0],[0,6,3.85]],[69,14,-1],47,[22,11,8],[78,0,0],[15,12,-10]);
  }
  return tool(m,[[1,7,4],[48,0,3.5],[93,0,3]],3,31,[26,5,5],[25,10,16]);
}
const connect=(m,x)=>{
  turn(m,[[x,4.31],[x+1,4.18],[x+3,3.75],[x+5,3.74]],SATIN);
  turn(m,[[x+5,3.66],[x+8,3.66],[x+8.39,3.43]],0,6);
};
function component(m,id){
  if(id==='implant-body'){
    socket(m,[[-21,7.15],[-20.58,7.65],[-18.56,7.65],[-18.4,7.35],[-16.5,7.35],[-15,6.44]],4.3,6,SATIN,5.6);
    for(let i=0;i<3;i++)shaft(m,-18.15+.81*i,-17.76+.81*i,7.54);
    threaded(m,-15.32,19,6.51,4.49,3.17,1.95);
    turn(m,[[19,4.42],[20,4.24],[20.8,3.65],[21.45,2.04],[21.51,.08]],SATIN);
    return part(m,[[-21,0,0],[0,0,7.05],[20,0,2.9]],-14,26,[9,49,-65],[12,24,-59]);
  }
  if(id==='cover-screw'||id==='healing-abutment'){
    const isCap=id==='cover-screw',x=isCap?-4.3:-14.2;
    socket(m,isCap?[[x,7.26],[-4.1,7.93],[-3.6,8.49],[-2,8.49],[-1.02,7.62],[0,6.1]]:
      [[x,7.2],[-14,7.75],[-13.6,8.25],[-12.9,8.66],[-11,8.66],[-9.9,8.55],[-3,6.34],[-.5,5.8],[0,5.55]],2.54,6,0,3.68);
    shaft(m,-.1,2,2.95,SATIN);threaded(m,1.65,10,2.91,2.8,1.55,.73);
    return part(m,isCap?[[x,0,0],[-2,5,6.66],[6,0,3.3]]:[[-7,1,7.2],[x,0,0],[7,0,3]],x+2,24,[22,isCap?57:18,-77],[8,25,-72]);
  }
  if(id==='straight-abutment'||id==='angled-abutment'){
    const angle=id==='angled-abutment',d=angle?7.8:0;
    // The channel follows the offset of the post in this simplified cross-section.
    wall(m,[[-19,2.27,Infinity,0,d,0.54],[-19,4.7,Infinity,0,d],[-18.4,5.19,Infinity,0,d],
      [-5,6.3,Infinity,0,d*.15],[-3,6.66],[-3,7.98],[-2.44,8.27],[-1.6,8.27],[2.5,5.5],[3,4.22],[3,2.27],[-3,2.27,Infinity,0,0,.52],[-19,2.27,Infinity,0,d,.52]]);
    connect(m,3);
    return part(m,[[-14,d*.76,4.94],[-2,3,7.44],[8.7,0,3.4]],-9,28,[9,25,-81],[8,19,-83]);
  }
  if(id==='abutment-screw'){
    socket(m,[[-16,4.05],[-15.74,4.51],[-10.6,4.51],[-9,2.46]],2.34,6);
    shaft(m,-9.5,5.2,2.29);threaded(m,5.06,17,2.19,2.18,1.66,.77);
    return part(m,[[-15,0,3.43],[-1,0,2.3],[11,0,2.48]],-12,15,[18,48,-60],[32,21,-48]);
  }
}
function transfers(m,id){
  if(id==='implant-analog'){
    socket(m,[[-21,6.75],[-20.6,7.15],[-16,7.15],[-15,6.25],[-13,6.25],[-12,7.09],[-11,7.09],[-10.7,6.8,4.88],[8,6.8,4.88],[9,5.18],[19,5.18],[19.44,4.66]],3.69,6,SATIN,6.59);
    for(let i=0;i<3;i++)shaft(m,9.7+i*4,11.37+i*4,6.93);
    return part(m,[[-21,0,0],[-1,0,4.88],[14,0,6.9]],0,38,[13,18,-61],[23,19,-61]);
  }
  connect(m,5);
  if(id==='scanbody'){
    wall(m,[[-19,2.46],[-19,6.21,3.65],[-18.4,6.72,4.14],[-4,6.72,4.14],[-2.5,6.72],[.7,6.72],[1,6.28],[1,2.46],[-19,2.46,Infinity,0,0,.55]],WHITE);
    socket(m,[[.83,6.57],[2.73,6.57],[4.34,5.43],[5,4.42]],2.46,0,0,3.7);
    return part(m,[[-11,0,4.15],[-19,0,0],[3.3,1,5.6]],-13,22,[40,36,-65],[35,24,-71]);
  }
  if(id==='open-transfer'){
    turn(m,[[-15,5.62],[-14,6.38],[1,6.38],[5,4.35]],SATIN,6);
    for(let j=0;j<3;j++)turn(m,[[-15+j*5,7.1],[-14.6+j*5,7.61],[-13.15+j*5,7.61],[-12.87+j*5,7.1]],0,8);
    shaft(m,-27,-14.7,2.31);
    socket(m,[[-31,2.85],[-30.46,3.46],[-26.9,3.46],[-26.2,2.44]],1.63,6,0,3);
    cuts(m,-30.36,-27.2,3.77,22,.34);
    return part(m,[[-29,0,3],[-7,0,5.7],[9,0,3]],-14,29,[6,21,-72]);
  }
  turn(m,[[-12,4.33],[-9,4.58],[1,6.8],[3.6,5],[5,4.43]]);
  wall(m,[[-18,.01],[-18,6.11,4.62],[-17.32,6.78,5.06],[-16.45,6.78,5.06],[-16.3,5.95,4.83],[-11.3,5.95,4.83],[-10.96,7.29],[-9.76,7.29],[-9.54,.01]],TEAL);
  return part(m,[[-14,0,4.85],[-5,0,5.25],[8,0,3.5]],-10,23,[36,23,-46],[18,22,-66]);
}
function cassette(m){
  // Low-profile open cassette, hole rims and driver cradles.
  m.box([0,0,-5],104,61,10,SLATE,2.8);
  m.box([0,0,-.5],103.6,60.5,6,WHITE,2.5);
  m.box([0,0,2.34],99.4,56,1.28,SATIN,1);
  m.box([0,0,3.07],98.7,55.3,.91,WHITE,.56);
  for(const s of [-1,1]){
    m.box([s*35,-30.65,-3.89],13.6,1.5,6.4,OCEAN);
    m.box([s*35,-31.36,-2.81],9.8,.73,1.22,SLATE);
  }
  const colors=[OCEAN,TEAL,AMBER,BLUE,SLATE,TEAL];
  for(let i=0;i<6;i++){
    const x=-40+i*11.4,c=colors[i];
    m.box([x,24,3.69],9.6,2.09,.5,c);
    for(let j=0;j<3;j++){
      const y=16-j*12,r=1.05+i*.155;
      m.rod([x,y,3.39],[x,y,4.33],3.85,c,20);
      m.rod([x,y,4.26],[x,y,4.61],2.8,INK,18);
      if((i+j)%5!==3){
        const stop=10+(2-j)*3.48;
        m.rod([x,y,4.38],[x,y,stop],r,0,16);
        m.rod([x,y,stop-3.25],[x,y,stop-2.5],r+.13,c,16);
        m.loft([x,y,stop],Z,X,[[0,r],[j?1.5:3,j?r:1.13],[j?2:4.3,j?r*.72:.08]],0,1,14);
      }
    }
  }
  m.box([35,6,3.46],22,30,.68,OCEAN);
  for(const x of [29.8,40.4])for(const y of [-3.6,5.87,15.5]){
    m.rod([x,y,3.77],[x,y,4.43],3.45,INK);
    m.rod([x,y,4.43],[x,y,8.44],1.86);
    m.rod([x,y,8.35],[x,y,11.68],3.4,0,24,5);
    m.rod([x,y,11.55],[x,y,11.83],1.3,SLATE,6);
  }
  m.box([0,-20,3.82],92,11.55,.72,SLATE);
  ringZ(m,-37,-20,6.5,4.99,3.43,2.1);
  m.rod([-33,-20,6.5],[38,-20,6.5],1.71);
  for(const x of [-24,23])m.box([x,-20,6.6],4.5,8.1,5.6,TEAL);
  m.box([39,-20,6.5],7,5,4.54,SATIN);
  return m.finish([[-27,15,14],[5,4,4.69],[-35,-20,7.7]],[-11,5,6],68,[-43,-16,9],[-73,14,0],[-30,-13,11]);
}
function motor(m){
  m.box([0,0,0],81,39,57,WHITE,5);
  m.box([0,-9,0],82,8,57.7,OCEAN,3.2);
  m.box([0,-13.7,0],81,3.2,56.8,SLATE,2.4);
  for(const x of [-30,30])for(const z of [-20,20])m.box([x,-20,z],9,4.8,7,SLATE);
  m.box([-6,6,28.11],54.3,20.7,2.55,SLATE,1.98);
  m.box([-10,6,29.52],39,16.6,.68,OCEAN);
  m.box([-10,11.2,30.02],33.3,2,.3,TEAL);
  for(let i=0;i<7;i++)m.box([-25+i*3.7,2.52,30],2.28,2+i*.56,.3,i>=5?TEAL:WHITE);
  for(let i=0;i<3;i++)m.box([15.51,11-i*5,29.7],5,3,.72,i?SATIN:MINT);
  for(const x of [-29,-17,12]){
    ringZ(m,x,-9,29.08,3.28,2.21,1.6,SATIN);
    m.rod([x,-9,29.25],[x,-9,29.73],2.27,INK);
    for(const s of [-1,1])m.rod([x+s,-9,29.73],[x+s,-9,30.46],.39,GOLD);
  }
  m.box([39,3,7],7.8,29,30,SATIN,2.1);
  turn(m,[[41,13.3,13.3,3,7],[45.5,13.3,13.3,3,7]],SLATE);
  m.rod([45.5,3,7],[46.6,3,7],11.5,TEAL);
  for(let i=0;i<3;i++){
    const y=3+6.2*cos(i*TAU/3),z=7+6.2*sin(i*TAU/3);
    m.rod([46.4,y,z],[48.4,y,z],3.3,SATIN);
  }
  m.rod([46.4,3,7],[48.6,3,7],2.1,SLATE);
  for(let i=0;i<6;i++)m.box([-39.82,4,-21+i*3.4],1.7,14,1.2,SLATE);
  m.box([26,19,-18],9,3,9,SATIN);m.rod([26,20,-18],[26,22,-18],2.2,INK);
  return m.finish([[-13,6,29],[46,5,13],[-17,-9,30]],[-5,3,26],72,[19,-27,-2],[0,-80,0],[8,-9,0]);
}
function handpiece(m){
  turn(m,[[-24,4.8],[-17,6.7],[-6,9],[3,9.9],[36,9.9],[44,9.37],[59,8.74],[60,8.25]]);
  for(let i=0;i<6;i++)shaft(m,8+i*3.1,9+i*3.1,10.07,SATIN);
  shaft(m,35,39,9.98,TEAL);shaft(m,40,40.7,9.94,SLATE);
  turn(m,[[59,6.2],[60,6.35],[67,6.35],[68,5.93]]);
  shaft(m,67.79,68.25,4.85,INK);
  m.bend([[-22,0,0,5.61],[-26,0,0,5.3],[-32,1,0,4.9],[-49,9.31,0,4.24],[-59,9.31,0,4.5]],Z,0);
  m.loft([-60,0,0],Y,Z,[[-2,5.2],[-1,6.35],[12.42,6.35],[14,5.1]]);
  m.rod([-60,13,0],[-60,14.8,0],4.61,SATIN);
  m.rod([-60,-3,0],[-60,-1.79,0],4.48);
  m.rod([-60,-3.24,0],[-60,-3,0],2.16,INK);
  m.bend([[-54,-4,3,1],[-49,4,4.32,1],[-45,4.4,4.4,1],[-29,-3,4.5,1],[-11,-3,8.6,1],[9,-3,10.3,1]],Z,SATIN);
  m.rod([-15,-4.27,8.37],[-15,.11,8.37],1.8,OCEAN);
  return tool(m,[[-60,-3,0],[-46,4,4.4],[64,0,6]],-51,44,[-42,18,3],[-23,15,11]);
}
function guide(m){
  // Sculpted arch segment with open intaglio reliefs and a sleeved gap.
  for(const s of [-1,1]){
    m.bend(pathOf(20,t=>[s*(7.5+31*t),0,-15*t*t,7.7,4.1]),Y,MINT,.57);
    for(const [x,z] of [[16,-1.32],[30,-7.9]]){
      const angle=-s*(x===16?.24:.61);
      m.patch(14,48,(u,v)=>{
        const a=TAU*v,k=1+.49*u,r=5.48*k;
        return [x*s+r*cos(a)*cos(angle)-r*.84*sin(a)*sin(angle),-3.76+2.8*cos(u*PI),z+r*cos(a)*sin(angle)+r*.84*sin(a)*cos(angle)];
      },TEAL,true,(u)=>.5+u*.37);
    }
  }
  const sleeve=(r,R,y0,y1,c)=>{
    const p=[[r,y0],[R-.5,y0],[R,y0+.5],[R,y1-.5],[R-.5,y1],[r,y1],[r,y0]];
    for(let j=0;j<6;j++)m.patch(1,48,(u,v)=>{const [a,y]=p[j+u];return [a*cos(v*TAU),y,a*sin(v*TAU)]},c,true,j===5?.64:1);
  };
  sleeve(5,10.8,-6.6,9.2,MINT);sleeve(3.65,5.82,-7,10.4,0);
  return m.finish([[0,10,3],[29,5,-8],[-17,-6,3]],O,38,[39,14,-7],[-62,-8,0],[61,-6,7]);
}
function make({id}){
  const m=new Mesh();
  switch(id){
    case 'implant-kit':return cassette(m);
    case 'implant-motor':return motor(m);
    case 'implant-handpiece':return handpiece(m);
    case 'surgical-guide':return guide(m);
    case 'drill-stop':
      wall(m,[[-7,5.4],[-7,10.2],[-6.63,10.54],[-4.8,10.54],[-4.45,8.87],[6.5,8.87],[7,8.36],[7,5.4],[-7,5.4,Infinity,0,0,.6]],TEAL);
      return part(m,[[-7,0,0],[-6,4,9],[3,0,8.87]],-3,27,[5,62,-61],[4,36,-72]);
    case 'align-pin':case 'distance-indicator':case 'depth-gauge':case 'implant-probe':case 'implant-scaler':return measuring(m,id);
    case 'hex-driver':case 'ratchet-adapter':case 'ratchet':case 'torque-wrench':return drivers(m,id);
    case 'implant-body':case 'cover-screw':case 'healing-abutment':case 'straight-abutment':case 'angled-abutment':case 'abutment-screw':return component(m,id);
    case 'scanbody':case 'open-transfer':case 'closed-transfer':case 'implant-analog':return transfers(m,id);
    default:return rotary(m,id);
  }
}
window.Implant={make};
})();
