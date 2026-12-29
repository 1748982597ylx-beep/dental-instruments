/* Parametric illustrations for operative dentistry and endodontics. The long
   axis normally runs from the working end (-X) to the handle (+X).
   Relief and thin structures are exaggerated for recognition on small displays. */
(() => {
'use strict';
const {sin,cos,PI,abs,min,max,sqrt}=Math;
const {Mesh,X,Y,Z,O,TAU,add,pathOf,hinge,SATIN,SLATE,OCEAN,TEAL,WHITE,BLUE,INK,GOLD,AMBER,MINT,DIAMOND,colorStart}=InstrumentMesh;
const sides=[-1,1],orange=AMBER;
const axis=(m,a,b,r,c=0,k=0)=>m.rod([a,0,0],[b,0,0],r,c,36,k);
const turn=(m,p,c=0,n=48)=>m.loft(O,X,Y,p,c,1,n);
const wire=(m,pts,r,c=0,wide=Z)=>m.bend(pts.map(p=>[...p,r]),wide,c,1,16);
const tube=(m,p,dir,w,r,ri,d,c=0,n=60)=>{
  const e=dir===Z?Y:dir===Y?X:Z;
  const a=dir===Z?X:dir===Y?Z:Y;
  const prof=[[ri,0],[r-.2,0],[r,.2],[r,d-.2],[r-.2,d],[ri,d],[ri,0]];
  for(let j=0;j<prof.length-1;j++)m.patch(1,n,(u,v)=>{
    const [radius,h]=prof[j+u],t=TAU*v;
    return add(add(add(p,dir,h),a,radius*cos(t)),e,radius*sin(t)*w);
  },c,true,j===5?.68:1);
};
const circ=(m,x,y,z,r,ri,h,c=0)=>tube(m,[x,y,z-h/2],Z,1,r,ri,h,c);
const iso=[24,16,-14];
function show(m,parts,focus,span,view=iso,detail=[18,22,-9],side=[-80,-8,0],front=[0,0,0]){
  return m.finish(parts,focus,span,view,side,detail,front);
}
function rib(m,a,b,r,c=0){
  m.patch(4,96,(u,v)=>[a+(b-a)*u,(r+.16*cos(v*TAU*24))*cos(v*TAU),(r+.16*cos(v*TAU*24))*sin(v*TAU)],c);
}
function grip(m,a=-30,b=30,c=0,r=3.3){
  turn(m,[[a,r*.52],[a+1,r*.83],[a+2,r],[b-2,r],[b-1,r*.83],[b,r*.52]],c);
  for(let x of [a+3,b-15]){
    axis(m,x,x+12,r+.18,c===0?0:c,19);
    for(const dx of [-.2,12.2])axis(m,x+dx-.23,x+dx+.23,r+.19,SLATE);
  }
}
// Twisted polygonal flutes. A Hedström file has a stepped relief, distinct
// from the continuous twisted edges of the K-file and reamer.
function flute(m,x0,len,r0,r1,turns,lobes,c=0,mode='k'){
  const rows=Math.ceil(turns*lobes*14);
  m.patch(rows,48,(u,v)=>{
    const a=TAU*v,t=(v-u*turns)*lobes,h=t-Math.floor(t);
    const radius=mode==='h'?.59+.41*(h<.13?h/.13:(1-h)/.87):
      mode==='bur'?.71+.29*(1-abs(h-.35)**.64):
      cos(PI/lobes)/cos((h-.5)*TAU/lobes);
    const r=(r0+(r1-r0)*u)*radius;
    return [x0+u*len,r*cos(a),r*sin(a)];
  },c);
}
function latch(m,x,b,r,c){
  turn(m,[[x,r*.7],[x+1.2,r],[b-5,r],[b-4.65,r*.68],[b-3,r*.68],[b-2.7,r],[b-.33,r],[b,r-.28]],c);
  m.box([b-2,0,r*.83],4,r*1.15,.18,SLATE);
  for(let i=0;i<2;i++)axis(m,x+3+1.7*i,x+3.9+1.7*i,r+.09,TEAL);
}
function files(m,id){
  const isH=id==='h-file',isK=id==='k-file',isMachine=id==='rotary-file',spiral=id==='lentulo',barb=id==='broach';
  if(barb){
    axis(m,-48,13,.64,SATIN);
    turn(m,[[-51,.04],[-48,.64]]);
    for(let i=0;i<25;i++){
      let a=i*2.4,x=-47+i*1.45;
      const pt=(dx,r,h)=>[x+dx,r*cos(a),r*sin(a),h];
      m.bend([pt(0,.45,.42),pt(.8,1.24,.31),pt(2.42,1.88,.025)],X,0,.55,10);
    }
  }else if(spiral){
    const coil=pathOf(520,t=>[-49+t*48,(1.12+t*1.02)*cos(t*TAU*13),(1.12+t*1.02)*sin(t*TAU*13)]);
    wire(m,coil,.46,SATIN,X);wire(m,[[-1,2.14,0],[.2,2,0],[1,.55,0],[3,0,0]],.53);
    axis(m,2,14,1);
  }else{
    const r=isMachine?3.05:2.08;
    flute(m,-48,44,.65,r,isH?16:isK?5:2.85,isH?1:isK?4:3,isMachine?GOLD:0,isH?'h':'k');
    turn(m,[[-49.2,.05],[-48,.63],[-47.7,.44]],isMachine?GOLD:0);
    turn(m,[[-4.3,r*.65],[-4,r],[-3,r],[-2,1.27],[15,1.27]]);
    for(let i=0;i<3;i++)axis(m,4+i*2,4.65+i*2,1.32,SLATE);
    tube(m,[-.8,0,0],X,1,5.35,1.18,2.7,TEAL);
  }
  if(spiral||isMachine){
    if(spiral)wire(m,pathOf(100,u=>[4+8*u,1.5*cos(u*TAU*5),1.5*sin(u*TAU*5)]),.53,0,X);
    latch(m,12,46,3.5,spiral?GOLD:SATIN);
  }else{
    const c=barb?AMBER:BLUE;
    turn(m,[[12,3.6],[12.6,5.7],[14,6.1],[16,6.1],[17,5.3],[37,5.3],[40,6],[44,5.4],[45,4]],c);
    for(let j=0;j<7;j++)axis(m,18+3*j,19.4+3*j,5.94,c);
    for(let j=0;j<10;j++){
      let a=j*TAU/10;
      m.rod([18,5.26*cos(a),5.26*sin(a)],[38,5.26*cos(a),5.26*sin(a)],.54,c,12);
    }
    axis(m,44.9,45.4,3.4,WHITE);
  }
  return show(m,[[-23,1,1],[barb||spiral?6:.5,0,barb||spiral?1:5],[31,0,4]],[-21,0,0],
    barb?18:spiral?23:isH?17:isMachine?28:22,[14,20,-15],[0,8,-13]);
}
function burs(m,id){
  const ball=id==='access-round';
  if(ball){
    m.patch(46,96,(u,v)=>{
      const b=PI*(u*.93+.001),a=TAU*v+.74*u;
      const r=6.7*sin(b)*(1-.19*(.5+.5*cos(v*TAU*8))**2);
      return [-39-6.7*cos(b),r*cos(a),r*sin(a)];
    });
    turn(m,[[-35,2.9],[-30,1.92],[-14,2.6],[-5,3.3],[42,3.3],[43,3]]);
  }else{
    m.ball([-42,0,0],2.8,3.1,3.1);
    axis(m,-42,-39,3.1);flute(m,-39,34,3.1,5,.28,6,0,'bur');
    turn(m,[[-5.3,3.4],[-5,4.83],[-4,4.3],[-2,3],[4,3]]);
    axis(m,3,43,3.12,GOLD);
  }
  return show(m,[[ball?-42:-43,0,2.35],[ball?-25:-22,0,3],[24,0,3]],ball?[-38,0,0]:[-33,0,0],ball?23:34);
}
function hollowSpoon(m,x,y,r,c=0){
  for(let f of [0,1])m.patch(16,48,(u,v)=>{
    const t=u*TAU*.25,a=v*TAU;
    return [x+r*1.13*sin(t)*cos(a),y+r*sin(t)*sin(a),(f?.45:.08)-r*(f?.56:.63)*cos(t)];
  },c,true,f?.87:1);
  m.patch(1,48,(u,v)=>[x+r*1.13*cos(v*TAU),y+r*sin(v*TAU),.08+.37*u],c);
}
function hand(m,id){
  const spoon=id.endsWith('spoon'),probe=id==='endo-explorer',glick=id==='glick',short=id==='woodson-fill',composite=id==='resin-instrument';
  const single=['hook-probe','oral-mirror','spreader','plugger','liner-tool','beavertail'].includes(id);
  const start=single?-23:-30,end=single?49:30;
  grip(m,start,end,composite?SLATE:0);
  const base=[0,0,3],tail=[31,0,2];
  if(id==='oral-mirror'){
    turn(m,[[-40,1.7,1.7,0,-6.5],[-34,1.7,1.7,0,-3.7],[-27,1.8,1.8,0,-.5],[-23,2.2]]);
    const rim=m.v.length;
    circ(m,-46,0,0,11.2,10.1,2.3);m.rod([-46,0,-1.45],[-46,0,.72],10.11,SATIN);
    m.rod([-46,0,.7],[-46,0,.82],9.92,WHITE);
    for(let i=rim;i<m.v.length;i+=9){
      const x=m.v[i]+46,z=m.v[i+2],a=m.v[i+3],b=m.v[i+5];
      m.v[i]=-46+.8*x+.6*z;m.v[i+2]=.8*z-.6*x;
      m.v[i+3]=.8*a+.6*b;m.v[i+5]=.8*b-.6*a;
    }
    return show(m,[[-46,1,.8],[-46,-10.6,.65],tail],[-45,0,0],34,[21,-16,-13],[18,-30,-12]);
  }
  if(id==='hook-probe'){
    m.bend([[-23,0,0,1.8],[-31,0,0,1.3],[-36,1,0,.95],...pathOf(28,t=>[-38-6*sin(PI*t*1.29),-4+6*cos(PI*t*1.29),0,.85-.81*t])],Z);
    return show(m,[[-33.3,-7.65,0],[-43.7,-4,0],tail],[-38,-4,0],24);
  }
  if(probe||spoon){
    const neck=id==='dentin-spoon'?37:49,tip=probe?58:neck+4;
    for(let s of sides){
      m.bend([[30*s,0,0,1.84],[(neck-3)*s,0,0,1.18],[neck*s,s,0,1],[(neck+1)*s,3*s,0,.91],[(tip-(spoon?1.4:0))*s,(spoon?5:15)*s,0,spoon?.78:.06]],Z);
      if(spoon)hollowSpoon(m,tip*s,6.7*s,id==='dentin-spoon'?3.36:2.52);
    }
    return show(m,[[-tip,probe?-15:-6.7,0],[-neck+3,0,1],base],[-tip+3,probe?-8:-5,0],probe?26:id==='dentin-spoon'?19:22,[23,14,-6],[27,8,-26]);
  }
  if(id==='beavertail'||id==='liner-tool'){
    const b=id==='beavertail';
    m.bend([[-23,0,0,1.76],[-32,0,0,1.25],[-38,-5,0,1],[-41,-6,0,.89]],Z);
    if(b)m.loft([-39,-6,0],[-1,0,0],Y,[[0,1,.7],[3,2,.8],[7,3.4,1.12],[10,3.7,1],[12,3.05,.82],[13,1.92,.6],[13.6,.3,.2]]);
    else m.ball([-42,-6,0],1.69);
    return show(m,[[b?-48:-42,-6,1],[-34,-2,0],tail],[-43,-5,0],b?25:17);
  }
  if(id==='spreader'||id==='plugger'||short||glick){
    const pointed=id==='spreader',len=short?6:glick?15:18,x=short?36:glick?38:35;
    const a=[-x,-.7,0],q=[-len*.4,-len,0],r=short?1.92:1.28;
    m.bend([[start,0,0,1.94],[-x+2,0,0,1.54],[...a,r]],Z);
    m.loft(a,q,Z,[[0,r],[.53,r],[Math.hypot(...q)-.2,pointed?.13:short?1.93:.99],[Math.hypot(...q),pointed?.02:short?1.88:.97]]);
    if(!short)for(let i=0;i<4;i++){
      let t=.13+.119*i;m.rod(add(a,q,t),add(a,q,t+.023),r-(pointed?1.1:.23)*t+.066,SLATE);
    }
    if(!single)paddle(m,1,2.75,0);
    return show(m,[add(a,q),single?add(a,q,.26):base,single?tail:[43,6,0]],add(a,q,short?.65:.75),short?17:glick?19:15,[17,21,-6],[-15,25,-39]);
  }
  for(let s of sides)paddle(m,s,s<0?3.5:1.78,GOLD);
  return show(m,[[-46,-6,.7],[-36,-3,0],base],[-43,-5,0],24);
}
function paddle(m,s,r,c){
  m.bend([[30*s,0,0,1.68],[34*s,s,0,1.28],[39*s,6*s,0,1.06]],Z,c);
  m.loft([38*s,6*s,0],[s,0,0],Y,[[0,1,.71],[3,r,.56],[10,r,.54],[11,r*.85,.43]],c,.4);
}
function pliers(m,lock){
  for(let s of sides){
    m.bend([[46,0,0,3.2,.74],[40,.7*s,0,3.5,.8],[6,4*s,0,3.55,.79],[-18,4.35*s,0,3.24,.83],[-32,3.1*s,0,1.6,.9],[-41,1.6*s,0,.83,.67],[-50,1.05*s,-9,.58,.54]],Z,0,.26);
    for(let i=0;i<17;i++){
      let x=-14+i*1.34;m.rod([x,(5.18-.015*(x+14))*s,-3],[x,(5.18-.015*(x+14))*s,3],.23,SATIN,10);
    }
  }
  if(lock){
    m.box([-19,0,0],2.6,13,2.6,SATIN);
    m.box([-17,6.64,0],8,1.36,5,SLATE);
    m.rod([-20,6.3,0],[-20,7.9,0],1.74);
  }
  return show(m,[[-50,0,-9],[-19,5.15,0],[lock?10:43,2,0]],[lock?-32:-38,0,-3],lock?50:37,[49,17,-11],[43,8,-13]);
}

function isolation(m,id){
  if(id==='dam-sheet'){
    // Three perforations. Tile the sheet into rectangles and sweep outward from real holes.
    const h=(x,y)=>1.45*sin(x*.14+y*.07)+1.04*cos(.19*y)+.001*x*y;
    for(let i=0;i<3;i++){
      const x=(i-1)*18,a=i===0?-39:x-9,b=i===2?39:x+9;
      function edge(v,u,z){
        const w=v*4,j=min(3,Math.floor(w)),q=w-j;
        const dx=[b,b-(b-a)*q,a,a+(b-a)*q][j]-x,dy=[74*q-37,37,37-74*q,-37][j];
        const r=3.1*(1-u)/Math.hypot(dx,dy)+u,X=x+r*dx,Y=r*dy;
        return [X,Y,h(X,Y)+z];
      }
      for(const z of [0,-.46])m.patch(20,128,(u,v)=>edge(v,u,z),TEAL);
      m.patch(1,128,(u,v)=>edge(v,0,-.46*u),OCEAN);
    }
    return show(m,[[0,3.1,h(0,3.1)],[-22,19,0],[36,-35,0]],[-2,0,0],60,[39,-12,-16],[27,0,8],[-63,18,0]);
  }
  if(id==='dam-template'){
    m.box(O,77,74,1.54,WHITE);
    m.box([0,0,.83],.65,65,.16,OCEAN);
    for(const s of sides)for(let i=0;i<16;i++){
      const t=(i-7.5)*.208,x=25*sin(t),y=s*(5+23*cos(t));
      m.rod([x,y,.77],[x,y,1.03],i<4||i>11?1.52:1.08,BLUE);
    }
    m.box([0,0,.82],64,.58,.12,TEAL);
    return show(m,[[16,23,1],[0,-5,1],[38,10,0]],[0,17,0],57,[29,-9,-16],[22,9,-10],[-65,5,0]);
  }
  if(id==='dam-frame'){
    for(let s of sides){
      m.bar([s*32,-34,0],[s*32,35,4],4.6,5,WHITE,X);
      for(let j=0;j<4;j++)m.loft([s*32,-27+18*j,.35+j], [s,1,0],Z,[[0,1.65],[4,1.25],[8,.2]],SATIN);
      m.ball([s*32,35,4],2.22,2.22,2.43,WHITE);
    }
    m.box([0,-34,0],68,5,5,WHITE);
    return show(m,[[-37,14,3],[32,23,3],[0,-34,0]],[-32,8,2],42,[27,22,-12],[27,-12,-14],[-66,23,3]);
  }
  if(id==='dam-clamp'){
    for(let s of sides){
      const x=17*s;
      circ(m,x,0,0,7.35,3.2,2.4);
      m.box([x,-8.7,0],11.3,9.2,2.3);
      m.box([x,8.75,0],11.3,9.2,2.3);
      m.box([22.7*s,.2,0],3.3,13.5,2.33);
      m.box([27*s,2,1],8.65,9.3,1.72);
      m.bend(pathOf(32,t=>[s*(6.7+4.6*sin(t*PI)),10-20*t,-2.4*sin(t*PI),2.55,1.06]),X,0,.31);
      for(let f of sides)m.bar([6.85*s,10*f,0],[14*s,10*f,0],4.48,2.18);
    }
    m.bend(pathOf(40,t=>[17*cos(PI*t),12+8*sin(PI*t),1+19*sin(PI*t),2.9,1.38]),Y,0,.33);
    return show(m,[[-17,2.7,0],[0,20,20],[28,2,1]],[-12,3,1],46,[45,9,-12],[23,17,-16]);
  }
  if(id==='dental-floss'){
    m.loft([16,0,0],Z,Y,[[-9,15,17],[-7,19,20],[5,19,20],[7,17,19]],WHITE,.48);
    m.loft([16,0,0],Z,Y,[[7,17,19],[8,18,19],[11,16,17]],TEAL,.45);
    m.box([0,5,10],5,4,2,SLATE);
    wire(m,[[1,5,11],[-12,7,12],...pathOf(42,u=>[-28+15*cos(u*TAU*1.11),5+14*sin(u*TAU*1.11),10-8*u]),[-6,21,2]],.91,WHITE);
    return show(m,[[-42,6,6],[0,5,10],[20,-4,11]],[-20,8,6],55,[25,12,-20]);
  }
  if(id==='endo-shears'){
    for(let s of sides){
      circ(m,38,10.1*s,0,9.7,7.32,2.45);
      m.bar([0,0,s],[31,7.1*s,0],3.2,2.1);
      m.loft([0,0,s],[-1,-s*.11,0],Y,[[0,3.26,1],[7,3,.95],[26,1.3,.63],[30,.27,.41]],0,.32);
    }
    hinge(m,3.7,2.2);
    return show(m,[[-23,-2,1],O,[39,18,0]],[-15,0,0],42);
  }
  for(let s of sides){
    m.bend([[0,0,s],[7,s*6,s],[22,s*8,.6*s],[38,13*s,0],[48,14*s,0],[54,12*s,0]].map(([x,y,z],i)=>[x,y,z,i?2.56:3.4,i?2.21:1.3]),Y,0,.43);
    m.ball([54,12*s,0],2.29,2.54,2.07);
  }
  hinge(m,5.45,2.89);
  if(id==='dam-punch'){
    m.bend([[-1,0,1],[-7,6,2],[-20,12,2],[-27,11,2],[-31,9,2]].map(p=>[...p,2.72,2]),Z,0,.39);
    m.bend([[-1,0,-1],[-8,-7,-1],[-24,-9,-1],[-29,-8,-1],[-31,-5.5,-1]].map(p=>[...p,2.55,2]),Z,0,.44);
    // Six bores, each contained within one radial sector of the wheel.
    for(let i=0;i<6;i++){
      const a=TAU*i/6,r=.75+.22*i;
      const edge=t=>[6.5*cos(a)+r*cos(t),6.5*sin(a)+r*sin(t)];
      const outer=t=>{
        const c=cos(t-a),s=sin(t-a),q=min((sqrt(121-6.5**2*s*s)-6.5*c),abs(s)*sqrt(3)-c>0?6.5/(abs(s)*sqrt(3)-c):1e4);
        return [6.5*cos(a)+q*cos(t),6.5*sin(a)+q*sin(t)];
      };
      for(let z of [-4,1])m.patch(1,120,(u,t)=>{let [x,y]=(u?outer:edge)(t*TAU);return [x-31,y-7,z]},SATIN);
      m.patch(1,42,(u,t)=>{const [x,y]=edge(t*TAU);return [x-31,y-7,u*5-4]},SLATE);
    }
    circ(m,-31,-7,-1.5,11.04,10.65,5,SATIN);m.rod([-31,-7,1],[-31,-7,2],2.2,SLATE);
    m.rod([-31,9,2],[-31,4,2],2.66);m.rod([-31,5,2],[-31,.9,2],.84);
    m.bar([13,-7,-.42],[24,7,.21],1.8,1.28,SLATE,X);
    return show(m,[[-31,-8,1],[-31,3,2],[39,13,1]],[-29,-4,.5],44,[19,20,-14],[24,14,-12]);
  }
  for(let s of sides){
    m.bend([[0,0,s,3.4,1.31],[-9,5.3*s,s,2.3,1.84],[-24,5.45*s,0,2.08,1.64],[-33,2.7*s,0,1.14,1.28],[-36,2.45*s,0,.9,.88],[-38,4.84*s,0,.72,.8]],Y);
  }
  m.box([15,0,2.74],5,21,1.1,SATIN);m.rod([15,7.8,3],[15,7.8,4],1.64,SLATE);
  for(let j=0;j<6;j++)m.box([15,-8+j*1.55,3.26],4.8,.59,.21,SLATE);
  return show(m,[[-38,-4.8,0],[15,4,3.3],[43,-14,2]],[-30,0,0],34);
}
function auxiliaries(m,id){
  if(id==='suction-tip'){
    m.patch(8,64,(u,t)=>{let a=t*TAU;return [-39+10*cos(a)+u*(83-10*cos(a)),8*cos(a),8*sin(a)]},WHITE);
    m.patch(8,64,(u,t)=>{let a=t*TAU;return [-39+10*cos(a)+u*(83-10*cos(a)),6.76*cos(a),6.76*sin(a)]},MINT,true,.57);
    m.patch(1,64,(u,t)=>{let a=t*TAU;return [-39+10*cos(a),(6.76+1.24*u)*cos(a),(6.76+1.24*u)*sin(a)]},WHITE);
    tube(m,[35,0,0],X,1,8.5,6.75,9,WHITE);
    return show(m,[[-49,-8,0],[-36,4,0],[40,0,8]],[-38,0,0],38,[15,33,-12],[8,46,-10]);
  }
  if(id==='air-tip'){
    wire(m,[[-39,-16,0],[-24,-1.5,0],[-21,-.27,0],[-19,0,0],[35,0,0]],2.27);
    m.rod([-39.13,-16.13,0],[-39,-16,0],1.2,INK);
    turn(m,[[29,2.6],[31,3.2],[35,3.2],[35.15,2.2],[37,2.2],[37.2,3.1],[41,3.1],[41.3,2.74]]);
    return show(m,[[-39,-16,0],[-22,-.7,2],[36,0,2.3]],[-34,-10,0],26,[23,18,-1],[15,42,-6]);
  }
  if(id==='aspirator'){
    // Open metal frame around a cartridge.
    axis(m,-35,6,3.9,MINT);
    for(let s of sides){
      m.box([-15,s*4.57,0],40,1.41,5.6);
      m.bend([[10,0,0,3.8,2.7],[10,9*s,0,1.56,2.67],[8,s*13,0,1.4,2.6],[6.3,s*14.1,0,1.25,2.4]],X);
    }
    turn(m,[[-48,1.25],[-45,1.5],[-44,3],[-40,3],[-38,5.3],[-34,5.3]]);
    axis(m,3,12,5.64);axis(m,12,17,3.87);axis(m,17,32,1.8);
    circ(m,41,0,0,10.4,8.4,3.55);
    return show(m,[[-16,0,4],[9,10,2],[42,9,1]],[-11,0,0],58);
  }
  if(id==='irrigator'){
    axis(m,-19,23,6.46,WHITE);axis(m,-12,20,6.6,MINT);axis(m,-12,-9,6.71,SLATE);
    for(let i=0;i<21;i++){
      const x=-9+1.42*i;
      m.patch(1,14,(u,v)=>[x+.31*u,6.68*cos(1.52+v*(i%5?.38:.73)),6.68*sin(1.52+v*(i%5?.38:.73))],SLATE);
    }
    m.box([23,0,0],1.44,21,12,WHITE);m.box([35,0,0],24,8,2,WHITE);m.box([35,0,0],24,2,8,WHITE);axis(m,46,48,8.1,WHITE);
    turn(m,[[-29,1.13],[-27,2.53],[-20,3],[-19.5,4.2],[-18,4.2]],TEAL);
    wire(m,[[-29,0,0],[-41,0,0],[-51,-3,0]],.59);
    return show(m,[[-49,-2.4,0],[4,0,6.7],[39,0,3.8]],[-37,-1,0],37);
  }
}

function desk(m,id){
  if(id==='file-stop'){
    circ(m,0,0,0,13,1.95,4.4,TEAL);
    return show(m,[[0,2,2],[4,5,2.16],[13,0,0]],O,25,[24,8,5],[12,8,0],[-65,0,0]);
  }
  if(id==='endo-ruler'){
    m.box(O,64,18,2,SATIN);
    for(let j=0;j<=35;j++){
      const h=j%5===0?13:6.8;
      m.box([j*1.68-29.4,8-h/2,1.09],j%5?.3:.54,h,.18,INK);
    }
    tube(m,[-6,0,-15.1],X,1,15,13.7,12);
    m.box([0,0,-1.65],13,10,2);
    return show(m,[[-18,4,1],[25,-6,1],[0,0,-30]],[-11,2,0],36,[-48,25,-7],[-10,8,-8],[-78,35,3]);
  }
  if(id==='bur-block'){
    m.rod([0,0,-10],[0,0,2],24,MINT,54);
    m.rod([0,0,-11],[0,0,-8],24.3,TEAL,54);
    for(let j=0;j<12;j++){
      const x=17*cos(TAU*j/12),y=17*sin(TAU*j/12);
      m.rod([x,y,2],[x,y,2.25],2.1,SLATE);
      if(j>1&&j<9){
        m.rod([x,y,2],[x,y,18],.87);
        if(j%2)m.ball([x,y,19],1.7,1.7,1.83);
        else m.loft([x,y,17],Z,X,[[0,1],[1,1.73],[5,.96]],j%4?DIAMOND:GOLD);
      }
    }
    return show(m,[[17,0,2],[0,17,17],[0,-24,-6]],[10,4,8],48,[-45,8,-10],[-34,27,-1],[-75,26,0]);
  }
  if(id==='file-stand'){
    m.box([0,0,-14],70,30,2.5,SLATE);m.box(O,70,30,4.1,SATIN);
    for(let s of sides)m.box([s*33.5,0,-6],3,30,16);
    m.box([0,-14,-5.3],70,2,11,SATIN);
    for(let i=0;i<=36;i++)m.box([i*1.8-32.4,-15.12,-6],.41,.24,i%5?4:8,SLATE);
    for(let j=0;j<16;j++){
      let x=(j%8)*8.15-28.5,y=j<8?-6:6;
      m.rod([x,y,2.05],[x,y,2.24],2.51,INK);
      if([1,3,7,9,10,11,12,13,14].includes(j)){
        let mat=[BLUE,WHITE,AMBER,TEAL,INK,GOLD,BLUE][j%7];
        m.rod([x,y,2.2],[x,y,10],.88);m.rod([x,y,8],[x,y,19],2.82,mat);
        for(let z=10;z<18;z+=2)m.rod([x,y,z],[x,y,z+.94],3.09,mat);
      }
    }
    return show(m,[[-12,-6,2],[12,6,18],[0,-15,-5]],[-10,-4,7],49,[-54,15,-7],[-36,16,-9],[-76,15,0]);
  }
  if(id==='paper-point'||id==='gutta-point'){
    const paper=id==='paper-point',c=paper?WHITE:orange;
    m.box([18,0,-1.83],32,34,4,paper?colorStart+2:TEAL);
    for(let i=-3;i<=3;i++){
      let y=i*4.31,a=-32+(i%3)*1.32;
      m.loft([a,y,1.63],X,Y,[[0,.17],[28,1.34],[50,1.76],[56,1.81]],c);
      if(!paper) m.rod([21,y,1.63],[26,y,1.63],1.85,[WHITE,AMBER,BLUE,TEAL,WHITE,AMBER,BLUE][i+3]);
    }
    if(paper){
      m.box([16,0,3.47],27,34,1.24,WHITE);
      for(let x of [7,11])m.box([x,0,4.17],1.7,32,.24,TEAL);
    }else for(let x of [9,29])m.box([x,0,2],2.5,34,4.3,MINT);
    return show(m,[[-31,0,2],[-8,8.6,2.6],[18,0,4]],[-18,0,1],paper?39:41,[17,10,-12],[9,15,-8],[-56,5,0]);
  }
  const apex=id==='apex-locator';
  const c=apex?TEAL:OCEAN;
  m.loft([16,1,0],Z,X,[[-9,17,20],[-7,20,22],[3,20,22],[7,17.6,20]],WHITE,.38);
  m.box([16,1,6.82],35,39,2,c,1);
  m.box([16,apex?4:9,8],29,apex?29:15,1.6,SLATE);
  m.box([16,apex?4:9,8.7],26,apex?26:12,.45,MINT);
  if(apex){
    for(let i=0;i<10;i++)m.box([18+i*.41,-6+i*2.14,9],10-i*.64,1.49,.25,i<3?AMBER:OCEAN);
    wire(m,[[6,14,9.13],[7,12,9.13],[8,1,9.13],[10,-4,9.13],[11,8,9.13],[13,14,9.13]],.55,INK,Z);
    for(let x of [9,16,23])m.rod([x,-13,8],[x,-13,9],2.3,WHITE);
  }else{
    for(let i=0;i<7;i++)m.box([6+3*i,9,9],1.48,5,.36,TEAL);
    m.rod([22,-8,8],[22,-8,12],5.6,INK);
    m.box([20,-6,12],1,4,.5,WHITE);
    m.rod([8,-8,8],[8,-8,9],2,AMBER);
  }
  const cord=(x,y,w)=>wire(m,pathOf(36,t=>[x+w*(1-cos(t*PI))/2,y-15*sin(t*PI),-.7]),.86,SLATE,Z);
  if(apex){
    cord(-35,-12,43);cord(-14,-17,38);
    m.rod([-35,-13,0],[-35,8,0],2.72,TEAL);
    m.rod([-35,5,0],[-35,15,0],1.45);
    wire(m,[[-35,15,0],[-35,18,0],[-38,18,0],[-38,15,0]],.66);
    m.rod([-14,-18,0],[-14,-9,0],1.65,BLUE);
    wire(m,[[-14,-10,0],[-14,9,0],...pathOf(22,t=>[-19+5*cos(PI*t),9+6*sin(t*PI),0]),[-24,6,0]],1.17);
  }else{
    cord(-25,-15,39);
    m.rod([-25,-16,0],[-25,12,0],3.42,SLATE);
    m.rod([-25,9,0],[-25,14,0],3.66,BLUE);
    wire(m,[[-25,14,0],[-25,23,0],[-32,28,0]],1.11);
    m.ball([-32,28,0],1.69);
  }
  return apex?show(m,[[19,5,9],[-35,14,1],[-19,15,0]],[15,4,6],52,[21,16,-5],[6,0,0],[-61,15,0]):
    show(m,[[-32,28,0],[-25,0,3],[15,8,9]],[-25,17,0],35,[19,18,4],[19,19,15],[-61,15,0]);
}
function powered(m,id){
  if(id==='gutta-gun'){
    m.loft([-1,-3,0],[.23,-1,0],Z,[[0,6,8],[18,5.4,7.3],[32,6,9],[34,5.5,8]],WHITE,.52);
    m.bend([[-13,-6,0,3.6,2.23],[-14,-14,0,3.6,2.35],[-12,-19,0,3,2.15],[-9,-20,0,3,2]],Z,TEAL,.32);
    turn(m,[[-31,3],[-26,6.8],[-20,7.53],[12,9.1],[19,8],[21,6.5]],WHITE);
    axis(m,-30,-23,5.96,SLATE);axis(m,11,17,8.91,TEAL);axis(m,21,33,2.16);axis(m,32,35,6.33,OCEAN);
    wire(m,[[-30,0,0],[-41,0,0],[-48,-11,0]],1.04,GOLD);
    return show(m,[[-45,-6,0],[-14,4,6],[4,-26,4]],[-38,-4,0],34,[22,15,-4]);
  }
  const motor=id==='endo-motor',lamp=id==='curing-light';
  turn(m,[[-23,4.2],[-20,6.4],[-14,7.9],[1,8.67],[37,7.74],[44,6.52],[46,4]],WHITE);
  axis(m,36,40,7.97,motor?TEAL:SLATE);
  m.box([4,0,8.24],29,9,1.61,SLATE);
  m.rod([-6,0,8.7],[-6,0,10.4],3.54,motor?TEAL:BLUE);
  m.box([8,0,9],13.45,6.3,.32,MINT);
  for(let i=0;i<4;i++)m.box([4+i*2.3,0,9.2],1.45,4.2,.25,OCEAN);
  if(motor){
    axis(m,-29,-21,4.32);
    m.bend([[-27,0,0,4.14],[-31,1,0,3.26],[-39,6,0,2.55],[-47,6,0,2.07]],Z);
    tube(m,[-47,0,0],Y,1,4.26,1.32,10);
    m.rod([-47,9.1,0],[-47,10.5,0],3.56,SATIN);
    return show(m,[[-47,0,0],[-6,0,10],[10,0,9]],[-42,4,0],31,[-32,20,-9],[-49,21,-14]);
  }
  if(lamp){
    tube(m,[-25,0,0],X,1,17.5,4,1.7,orange);
    wire(m,[[-21,0,0],[-36,0,0],[-40,-1,0],[-43,-3,0],[-47,-11,0]],4.15,SLATE);
    m.rod([-46.93,-10.95,0],[-47.2,-11.45,0],3.6,MINT);
    return show(m,[[-47,-11,0],[-25,14,6],[-6,0,10]],[-36,-3,0],47,[32,27,-11],[33,39,-14]);
  }
  turn(m,[[-32,1.75],[-31,2.81],[-23,4.75],[-19,4.61]],BLUE);
  m.bend([[-32,0,0,1.69],[-41,0,0,1.36],[-43,-.82,0,1.25],[-48,-15,0,.45]],Z,GOLD);
  return show(m,[[-48,-15,0],[-26,0,3],[-6,0,10]],[-42,-7,0],28);
}

function restorative(m,id){
  if(id==='section-ring'){
    for(let s of sides){
      m.bend(pathOf(40,t=>[s*(21*sin(2.83*t)),21*cos(2.83*t),2.5,1.6,2.1]),Z,0,.64);
      m.loft([s*7,-20,-11],Z,X,[[0,3.21,2.11],[4,3.21,2.3],[12,3.87,4.5],[16,2.8,3]],TEAL,.46);
    }
    return show(m,[[-7,-20,-7],[20,3,3],[0,-19,0]],[0,-17,-2],42,[-35,22,-13],[-22,10,-17],[-69,0,0]);
  }
  if(id==='section-band'){
    function pt(t,s,h){
      const a=(s-.5)*2.75;
      const b=.51+.49*sqrt(max(0,1-(2*s-1)**2));
      const rad=27+3*sin(t*PI)-h;
      return [rad*sin(a),(t-.5)*30*b+1.3*cos(a),rad*cos(a)-19];
    }
    for(let h of [0,.82])m.patch(18,52,(t,s)=>pt(t,s,h),SATIN,false);
    for(let i of [0,1]){
      m.patch(1,52,(h,s)=>pt(i,s,.82*h),0,false);
      m.patch(1,18,(h,t)=>pt(t,i,.82*h),0,false);
    }
    return show(m,[[0,1.3,11],[0,-13.7,8],[26,0,-12]],[-2,0,1],58,[34,24,-9],[35,-31,7]);
  }
  if(id==='wood-wedge'){
    m.loft(O,X,Y,[[-34,.25,.21,3],[-24,2,1.61,1],[-3,4.74,5.68],[22,6.7,7.12],[27,7,7.73],[31,7.15,7.73]],colorStart+3,1,3);
    return show(m,[[-30,2,0],[0,4,0],[30,0,3]],[-20,1,0],34,[23,28,-14],[28,25,-9],[-70,20,0]);
  }
  if(id==='microbrush'){
    m.bend([[49,0,0,2.1],[47,0,0,2.63],[-21,0,0,2.41],[-31,0,0,1.55],[-34,-2,0,1.47],[-42,-10,0,1.27]],Z,TEAL);
    m.ball([-43,-11,0],2.85,2.95,2.8,WHITE);
    for(let j=0;j<94;j++){
      const y=2*j/94-1,a=j*2.4,r=sqrt(1-y*y),v=[r*cos(a),y,r*sin(a)];
      m.rod(add([-43,-11,0],v,2.42),add([-43,-11,0],v,3.65+.28*cos(j)),.24,WHITE,7);
    }
    return show(m,[[-43,-11,3],[-32,-1,0],[23,0,2]],[-40,-8,0],21);
  }
  if(id==='finishing-strip'){
    const f=(x,s,z)=>[x,4.28*(2*s-1),2.84*sin(.126*x)+4.2*s*sin(.079*x)+z];
    for(const [a,b,c] of [[-45,-6,DIAMOND],[-6,6,WHITE],[6,45,BLUE]]){
      for(let z of [0,.53])m.patch(58,5,(u,v)=>f(a+(b-a)*u,v,z),c,false);
      for(let side of [0,1])m.patch(58,1,(u,v)=>f(a+(b-a)*u,side,v*.53),c,false);
    }
    return show(m,[[-20,0,0],O,[38,0,0]],O,37,[24,20,-13],[19,29,-8],[-63,0,7]);
  }
  if(id==='matrix-retainer'){
    for(let y of sides)m.box([-16,y*4.54,0],37,2.56,4.81);
    m.box([-30,0,0],9,11,5.11);m.box([-35,0,0],4,21,4);
    for(let j=-1;j<=1;j++)m.box([-42,7.7*j,0],12,3.48,5.54);
    m.box([-15,0,0],9,6.81,7.83,SATIN);m.rod([-15,0,3.82],[-15,0,4.72],2,SLATE);
    axis(m,-11,39,2.6);axis(m,1,23,5.45);rib(m,4,21,5.57);
    for(let j=0;j<8;j++)axis(m,23+j*1.57,23.85+j*1.57,3.03,SATIN);
    axis(m,36,44,6);rib(m,36,44,6.08);
    return show(m,[[-42,-6,2],[-15,0,4],[39,0,6]],[-38,0,0],34);
  }
}
function make({id}){
  const m=new Mesh();
  switch(id){
    case 'k-file':case 'h-file':case 'k-reamer':case 'broach':case 'lentulo':case 'rotary-file':return files(m,id);
    case 'access-round':case 'endo-z':return burs(m,id);
    case 'cotton-pliers':case 'endo-lock':return pliers(m,id==='endo-lock');
    case 'oral-mirror':case 'hook-probe':case 'endo-explorer':case 'endo-spoon':case 'dentin-spoon':case 'liner-tool':
    case 'beavertail':case 'resin-instrument':case 'glick':case 'woodson-fill':case 'spreader':case 'plugger':return hand(m,id);
    case 'dam-sheet':case 'dam-template':case 'dam-frame':case 'dam-forceps':case 'dam-punch':case 'dam-clamp':
    case 'dental-floss':case 'endo-shears':return isolation(m,id);
    case 'apex-locator':case 'pulp-tester':case 'endo-ruler':case 'file-stand':case 'bur-block':
    case 'file-stop':case 'paper-point':case 'gutta-point':return desk(m,id);
    case 'endo-motor':case 'heat-pen':case 'curing-light':case 'gutta-gun':return powered(m,id);
    case 'aspirator':case 'irrigator':case 'air-tip':case 'suction-tip':return auxiliaries(m,id);
    default:return restorative(m,id);
  }
}
window.Endo={make};
})();
