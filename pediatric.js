/* Original illustrations. Coordinates are independent for each model.
   The openings, tips and differences in contour are enlarged for study. */
(() => {
'use strict';
const {PI,sin,cos,sqrt,exp}=Math;
const {Mesh,X,Y,Z,O,TAU,add,pathOf,pow,SATIN,SLATE,OCEAN,TEAL,WHITE,BLUE,INK,GOLD,AMBER,MINT,DIAMOND}=InstrumentMesh;
const both=[-1,1];
function done(m,parts,span,focus=parts[0],iso=[-22,14,-16],detail=iso,side=[-90,0,0]){
  return m.finish(parts,focus,span,iso,side,detail);
}
// Use the same machined hinge as in the permanent series. Shortening the
// grip alone would not reproduce the different necks, tips or openings.
const forceps={
 'pedo-150s':['premolar',[36,3.13,2.05,9,-13,20],.78],
 'pedo-151s':['lowPre',[36,3.18,2.05,0,-1,1,9,8],.78],
 'pedo-upper-front':['straight',[31,2.56,1.65,0,-1,1],.69],
 'pedo-lower-front':['lowFront',[31,2.13,.86,0,-1,1,8,7],.69],
 'pedo-upper-molar':['molar',[39,4.85,3.23,17,-15,23],.72],
 'pedo-lower-molar':['lowMolar',[37,4.55,3.14,0,-1,1,9,9],.72]
};
function primary(id){
  const [shape,profile,gripScale]=forceps[id];
  const o=Forceps.make({shape,profile,gripScale,primary:true,side:0});
  o.span=shape==='lowMolar'?45:40;
  // End-on projection is not used for the primary series.
  delete o.angles.orient;
  if(o.lower)o.angles.iso=[-51,-18,162];
  return o;
}
function needle(m){
  m.loft(O,X,Y,[[-47,.04],[-45,.68],[-4,.68],[24,.71],[26,.05]],0);
  m.loft(O,X,Y,[[-8,1.6],[-7,2.7],[-1,3.63],[0,4.3],[10,4.4],[11,5.1],[13,5.1],[14,3.7]],TEAL);
  for(let i=0;i<12;i++){
    const y=4.36*cos(i*TAU/12),z=4.36*sin(i*TAU/12);
    m.rod([.6,y,z],[9.7,y,z],.35,MINT,9);
  }
  m.loft([0,-10,0],X,Y,[[-33,2.9],[-32.3,3.49],[-9,4],[6,4.4],[7,5.31],[12,5.31],[12.5,4.9]],WHITE,.88);
  m.rod([12.51,-10,0],[12.7,-10,0],4.23,SLATE);
  m.rod([7,-10,0],[9,-10,0],5.4,TEAL);
  return done(m,[[-44,0,0],[4,3,0],[-12,-7,2]],28,[-40,0,0],[-23,12,-9],[0,-10,-24]);
}
function cartridge(m){
  m.loft(O,X,Y,[[-39,4.76],[-31,4.98],[-27,7],[-25,7.25],[35,7.25],[39,7.16]],MINT);
  m.rod([-41,0,0],[-34,0,0],6.05);
  m.rod([-41.05,0,0],[-41.2,0,0],3.6,INK);
  m.rod([-35,0,0],[-33.7,0,0],6.17,SLATE);
  m.rod([-15,0,0],[13,0,0],7.32,WHITE);
  for(const x of [-14,-9,11])m.rod([x,0,0],[x+1.5,0,0],7.39,x>0?BLUE:TEAL);
  for(let i=0;i<7;i++)m.box([-4+1.66*i,0,7.24],.57,2.8,.31,SLATE);
  m.rod([28,0,0],[38,0,0],7.36,SLATE);
  for(const x of [29,32,35])m.rod([x,0,0],[x+.8,0,0],7.5,INK);
  m.rod([39,0,0],[39.5,0,0],5.99,INK);
  return done(m,[[-41,0,1],[19,3,6],[34,0,7]],32,[-33,0,0],[-14,20,-15],[-19,46,-22]);
}
function dose(m,paint){
  const y=5;
  if(paint){
    m.box([2,y,0],54,18,2.6,TEAL,1.2);
    m.box([0,y,1.4],43,15,1.1,MINT);
    m.box([-11,y,2.1],16,12,1.2,WHITE);
    m.loft([-11,y,2.5],Z,X,[[0,6,4.5],[1,5,4],[1,4,3.55],[.35,3.9,3]],AMBER,.52);
    m.box([10,y,2.1],18,3.4,.7,TEAL);
    m.loft([0,-11,0],X,Y,[[-34,.43,1.22],[-33,1.5,1.3],[-25,1.73,1.35]],AMBER,.4);
    m.rod([-26,-11,0],[-21,-11,0],1.94);
    m.loft([0,-11,0],X,Y,[[-22,1.8],[0,2.01],[17,2.9],[31,2.2],[32,1.5]],BLUE);
    for(let i=0;i<6;i++)m.rod([10+2*i,-11,0],[11+2*i,-11,0],2.99,OCEAN);
    return done(m,[[-30,-11,0],[12,-11,2],[-11,y,3]],27,[-26,-11,0],[-32,8,-12]);
  }
  m.loft([-6,y,0],Z,X,[[-7,11,8],[-6,12,9],[3,14,11],[3.1,16,13],[4,16,13],[4,12,9],[1.1,11.3,8]],WHITE,.61);
  m.box([-6,y,1.1],21.4,14.7,.97,AMBER,1);
  m.loft([0,y,0],X,Y,[[1,12,.28,0,4],[5,12,.28,0,4.3],[9,12,.28,0,6.5],[18,12,.28,0,14],[24,10,.28,0,16]],TEAL,.42);
  m.rod([-25,-14,0],[32,-14,0],1.02,WHITE);
  m.ball([-25,-14,0],6.5,2.56,2.56,WHITE);
  return done(m,[[-9,y,2],[15,y,11],[-24,-14,1]],40,[-6,y,2],[-33,-13,-14]);
}
function gauze(m){
  for(let i=0;i<4;i++)m.box([i*.6,i*.63,1.8*i],43,41,1.93,WHITE,.86);
  for(let i=-18;i<=18;i+=2){
    m.rod([-19,i+2,6.34],[22,i+2,6.34],.29,SATIN,7);
    m.rod([i+2,-18,6.36],[i+2,21,6.36],.28,SATIN,7);
  }
  m.bar([-18,21.4,6.04],[21,21.4,6.04],1.65,.98,WHITE);
  return done(m,[[4,7,6.4],[12,21,6],[-21,-11,1]],34,[2,11,5],[-37,23,-15],[-42,13,-8]);
}
// The side hole runs through the bite block. The two surfaces diverge
// toward the broad end and carry individual transverse ridges.
function bite(m){
  const surface=(u,v,s)=>{
    const a=v*TAU,x=cos(a),y=sin(a),r=1/Math.max(Math.abs(x),Math.abs(y));
    const px=17*x*r,py=(9+.215*px)*y*r;
    return [x*3*(1-u)+px*u,y*3*(1-u)+py*u,9*s];
  };
  m.patch(2,64,(u,v)=>surface(1,v,2*u-1),TEAL);
  for(const s of both){
    m.patch(3,64,(u,v)=>surface(u,v,s),MINT);
    for(let i=0;i<9;i++){
      const x=-14+i*3.54,y=s*(9+.215*x);
      m.rod([x,y,-8.93],[x,y,8.93],.77,MINT,12);
    }
    m.bar([17,-14,s*9],[17,14,s*9],2.8,2.1,TEAL,Z);
  }
  m.patch(2,64,(u,v)=>surface(0,v,2*u-1),OCEAN);
  return done(m,[[-9,7,0],[5,10,3],[0,3,9]],38,[3,5,5],[-29,23,-11],[-16,16,-9]);
}
function rolls(m){
  for(const s of both){
    const y=12*s;
    m.loft([0,y,0],X,Y,[[-31,.5],[-30,5],[-29,6],[-26,6.7],[26,6.7],[29,6],[30,5],[31,.5]],WHITE);
    m.rod([-32,y,0],[-30.8,y,0],3.86,SATIN);
    for(const x of [-13,13]){
      m.bend(pathOf(23,t=>[x,y+7*cos(t*4.7),7*sin(t*4.7),1.7,.85]),X,BLUE,.52);
      m.bar([x,y,7],[x,0,11],3.35,1.73,BLUE,X);
    }
  }
  m.bar([-15,0,11],[15,0,11],3.35,1.65,BLUE);
  return done(m,[[-23,12,4],[13,-13,7],[-2,0,11]],44,[4,0,6],[-26,14,-9]);
}
function pad(m){
  const shape=(v,r,h)=>{
    const a=v*TAU,x=cos(a),y=sin(a);
    const dip=9*exp(-x*x*7)*Math.max(0,y);
    return [r*26*pow(x,.81),r*(20*pow(y,.84)-dip),h];
  };
  const lines=[[.001,-1],[.92,-1],[1,-.45],[1,.5],[.96,1],[.91,1],[.90,.83],[.87,.83],[.86,1.25],[.6,1.6],[.001,1.7]];
  m.patch(lines.length-1,80,(_,v,i)=>shape(v,...lines[i]),WHITE);
  m.bend(pathOf(64,t=>[...shape(t,.916,1.04),.48]),Z,AMBER,1,10);
  for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++){
    if(i*i+j*j>11)continue;
    m.rod([i*5,j*5,1.49],[i*5,j*5,1.74],.52,SATIN,7);
  }
  return done(m,[[0,10,1.3],[-10,-4,1.5],[22,5,1]],37,[7,10,0],[-31,-12,-12],[-36,17,-17],[-77,0,0]);
}
function suction(m){
  m.bend([[-36,-13,0,2.85],[-43,-10,0,2.85],[-48,-7,0,2.85],[-49,0,0,2.85],[-46,6,0,2.85],[-40,9,0,2.85],[47,9,0,2.85]],Z,WHITE);
  m.loft([-33,-15,0],X,Y,[[-12,3,2],[-9,7,4],[7,7,4],[12,4,3]],WHITE,.55);
  for(let i=-3;i<4;i++)m.bar([-33+i*2.6,-19,3.66],[-33+i*2.6,-11,3.66],.75,.38,SATIN,X);
  m.rod([-9,9,0],[3,9,0],3.9,MINT);
  m.bar([-3,8,0],[-3,-15,0],4.5,2.1,WHITE,Z);
  m.ball([-3,-17,0],1.85,7.4,6.4,WHITE);
  m.rod([47,9,0],[47.16,9,0],2.01,SLATE);
  return done(m,[[-33,-15,4],[-3,-15,4],[36,9,2]],42,[-34,-11,0],[-25,-18,-14]);
}
function syringe(m,etch){
  const tone=etch?BLUE:INK,light=etch?WHITE:SLATE;
  const w=etch?7.6:5.3,x=etch?-31:-26;
  m.loft(O,X,Y,[[x-6,2.83],[x-4,3.3],[x-2,w*.84],[x,w],[16,w],[18,w-.22]],etch?WHITE:INK);
  m.rod([x-9,0,0],[x-5,0,0],3.36,tone);
  m.loft(O,X,Y,[[x-16,1.1],[x-13,2.4],[x-10,2.5],[x-9,3.8],[x-8,3.8]],etch?OCEAN:INK,.82);
  const end=x-(etch?24:33);
  m.bend([[x-14,0,0,1],[x-19,0,0,.9],[x-20,-.35,0,.88],[end,-(etch?5:11),0,.76]],Z,etch?SATIN:SLATE);
  if(etch){
    m.box([-9,0,w-.38],30,6.2,1.21,OCEAN);
    for(let i=-6;i<=6;i++)m.box([-9+2.1*i,2.64-i%2*.46,w+.22],.41,1.39,.2,WHITE);
  }else{
    m.rod([-22,0,0],[6,0,0],w+.12,WHITE);
    m.rod([-21,0,0],[-19,0,0],w+.21,TEAL);
    for(let i=0;i<3;i++)m.box([-8,-1.6+i*1.5,w+.15],12-i*2,.61,.51,SLATE);
  }
  m.loft(O,X,Y,[[15,w+1,5],[16,w+5.9,6],[18,w+5.9,6],[19,w+3.8,5.6]],light,.57);
  const l=etch?39:50;
  for(const [a,b] of [[w*1.18,1.6],[1.6,w*1.18]])m.bar([18,0,0],[l,0,0],a,b,light);
  m.rod([l-1,0,0],[l+2,0,0],w+1.75,light);
  return done(m,[[end+2,etch?-3:-9,0],[-7,0,w],[etch?17:39,etch?10:0,1]],etch?36:43,[x-14,-2,0],
    [etch?-21:17,-10,etch?-12:-15],[-18,18,-9]);
}
function paper(m){
  const red=InstrumentMesh.shades.length+InstrumentMesh.colorStart;
  m.box([-20,6,0],49,12,.73,red,.2);
  m.bar([-46,-1,0],[46,-1,0],3,2.1,MINT);
  m.bar([2,-6,0],[46,-6,0],2.5,2,MINT);
  m.bar([45,-6,0],[45,-1,0],3.2,2,MINT,X);
  m.box([3,-3.2,0],6,8,2.25,MINT);
  for(let i=0;i<5;i++)m.rod([-42+i*9,-.76,1],[-42+i*9,-.76,1.44],.82,OCEAN);
  const o=done(m,[[-25,6,0],[-6,-1,1],[30,-6,1]],39,[-19,3,0],[-27,13,-14],[-15,8,-16],[-71,0,0]);
  o.materials=o.materials.concat([[205,58,52,.11]]);return o;
}
function shield(m){
  m.loft(O,X,Y,[[-40,15,.83],[-39,18,1.65],[-37,19,1.82],[1,19,1.82],[4,18,1.8],[12,7,1.6],[15,5.2,1.43],[36,5.2,1.4]],AMBER,.23);
  for(const s of both)m.bar([35,s*3.85,0],[43,s*3.85,0],2.83,2.8,AMBER);
  m.box([43,0,0],2.8,10.42,2.8,AMBER);
  m.box([24,0,1.42],16,4.2,.5,INK);
  return done(m,[[-19,13,1],[10,8,1],[34,0,1]],61,[-13,0,0],[-28,18,-12],[-31,22,-15],[-77,0,0]);
}
function prophy(m,cup){
  const x=cup?-52:-27,tone=cup?BLUE:TEAL;
  m.loft([x,0,0],X,Y,[[-5,3],[-3,4],[13,3.8],[24,4.9],[29,7],[47,7],[49,6.7]],tone,.83);
  for(const s of both)m.bar([x+30,0,7*s],[x+46,0,7*s],2.4,1.3,cup?OCEAN:MINT);
  m.rod([x,-5,0],[x,6,0],5.46,tone);
  m.rod([x,5.5,0],[x,7.1,0],4.36,WHITE);
  if(cup){
    m.loft([x,0,0],Y,X,[[7,3.8],[9,3.64],[15,4.56],[17,5.38],[17.6,5.36],[17.6,4.3],[14,3.38],[10,1]],SLATE);
    m.loft(O,X,Y,[[-4,7.1],[-1,7.5],[18,8.9],[31,9.61],[44,9.9],[46,9.3],[47,8.61],[51,8.61]],SATIN);
    m.rod([43,0,0],[48,0,0],10.01,BLUE);
    m.rod([51,0,0],[54,0,0],7.36);
    for(const s of both)m.rod([54,3*s,0],[59,3*s,0],2.39,GOLD);
  }else{
    m.rod([x,7,0],[x,11,0],4.1,WHITE);
    for(let i=0;i<14;i++){
      const a=TAU*i/14;
      m.bend([[x+3*cos(a),10,3*sin(a),.76],[x+2*cos(a),14,2*sin(a),.68],[x+.45*cos(a),19,.45*sin(a),.19]],Z,WHITE,1,8);
    }
    m.loft([x,0,0],Y,X,[[10,3.1],[14,2.04],[20,.1]],WHITE);
    m.rod([22,0,0],[29,0,0],1.5,WHITE);
    for(let i=0;i<8;i++)m.rod([4+2*i,0,0],[4.7+2*i,0,0],7.27,MINT);
  }
  return done(m,[[x,16,2],[x,-1,5],[cup?27:14,1,7]],28,[x+3,10,0],[32,-10,-15],[49,-20,-11]);
}
function fluoride(m){
  // Continuous curved channel with a rounded rim and separate anterior tab.
  const profile=[[-6,6],[-7,5],[-7,-4],[-6,-6],[6,-6],[7,-4],[7,5],[6,6],[5.7,5],[5,-3],[-5,-3],[-5.7,5],[-6,6]];
  function at(u,i){
    const a=(u-.5)*PI,r=17+profile[i][0];
    return [-r*cos(a)+6*u*(u-1)+18*Math.pow(2*u-1,10),r*sin(a),profile[i][1]];
  }
  m.patch(70,profile.length-1,(u,v,i,j)=>at(u,j),BLUE);
  for(const u of [0,1])m.patch(2,5,(a,b,i,j)=>{
    const p=at(u,j+1),q=at(u,12-j);return p.map((v,k)=>v+(q[k]-v)*a);
  },OCEAN,false);
  m.loft([-22,0,-2],[-1,0,0],Y,[[0,6,2],[10,4.4,1.6],[25,5.2,1.7],[27,4,1.5]],BLUE,.41);
  for(let i=0;i<4;i++)m.rod([-37-2.4*i,-4,-.27],[-37-2.4*i,4,-.27],.49,OCEAN,10);
  return done(m,[[-15,12,-2],[13,-23,5],[-39,0,0]],43,[-10,5,1],[-38,14,-20],[-30,11,-18]);
}
// Hollow stainless crown, continuous band, or anterior shell. The same rim
// sections are reused where a space maintainer is soldered to a crown.
function shell(m,x,y,mode){
  const band=mode==='band',front=mode==='front',mat=front?InstrumentMesh.colorStart+InstrumentMesh.shades.length:0;
  const rim=front?[[0,.89],[1,.91],[7,1],[14,1.11],[20,1.14],[21,1.12]]:[[0,.83],[1,.86],[4,.98],[8,1.03],[11,1.01],[13,.94],[14,.84]];
  const rows=band?rim.slice(0,5):rim;
  const cap=(i,v,t=1,inner=0)=>{
    const [z,r]=rows[i],a=TAU*v;
    const u=pow(cos(a),.68),b=pow(sin(a),.68);
    const w=(r-inner*.08)*t;
    return [x+11*w*u,y+(front?7-5*z/21:10)*w*b,z+(front?0:.66*cos(2*a)*(1-z/14))*t];
  };
  const last=rows.length-1;
  for(const j of [0,1])m.patch(last,56,(u,v,i)=>cap(i,v,1,j),mat,true,j?.66:1);
  for(const level of band?[0,last]:[0])m.patch(2,56,(u,v)=>cap(level,v,1,u),mat);
  if(!band)for(const j of [0,1])m.patch(32,56,(u,v)=>{
    const ratio=.001+.999*u,[a,b,z]=cap(last,v,ratio,j),dx=a-x,dy=b-y;
    const hill=front?.45:4.9*exp(-((Math.abs(dx)-5.1)**2+(Math.abs(dy)-4.6)**2)/17);
    return [a,b,z-j*1.28+(hill+.24)*(1-u**6)];
  },mat,true,j?.57:1);
}
function maintainer(m,id){
  if(id==='lingual-arch'){
    for(const s of both){
      shell(m,24,s*32,'band');
      m.bend([[20,s*23,6,1.4],[13,s*21,6,1.4],[15,s*18,6,1.4],[19,s*16,6,1.4],[18,s*14,6,1.4],[13,s*14,6,1.4],[6,s*20,6,1.4],[0,s*22,6,1.4]],Z);
    }
    m.bend(pathOf(40,t=>[-32*sin(t*PI),22*cos(t*PI),6,1.4]),Z);
    return done(m,[[-32,0,6],[17,17,6],[21,-22,8]],47,[12,22,6],[-39,5,-18],[-39,9,-11]);
  }
  const band=id==='band-loop',shoe=id==='distal-shoe';
  shell(m,17,0,band?'band':'molar');
  for(const s of both){
    m.ball([11,s*9,6],3.2,1.8,1.9,SATIN);
    m.bend([[15,s*9,6,1.24],[7,s*10,6,1.2],[-2,s*9,6,1.19],[-17,s*8,5.9,1.2],[-22,s*7,6,1.2]],Z);
  }
  if(shoe){
    m.bar([-22,-7,6],[-22,7,6],2.5,2.5,0,X);
    m.loft([-22,0,6],[0,0,-1],Y,[[0,7,1.1],[6,6,1.04],[18,5,.78],[19.5,4,.6],[20,2,.4]],SATIN,.37);
    return done(m,[[-22,1,-12],[-9,-8,6],[16,3,16]],44,[-17,0,0],[-55,28,-12],[-58,35,-8]);
  }
  m.bend(pathOf(22,t=>[-22-2.1*sin(PI*t)+3.7*sin(PI*t)**4,7*cos(PI*t),6,1.21]),Z);
  return done(m,[[-20,0,6],[11,-10,6],[21,6,band?11:15]],36,[15,0,8],[-34,16,-13],[-31,18,-16]);
}
function make({id}){
  if(Object.hasOwn(forceps,id))return primary(id);
  const m=new Mesh();
  switch(id){
    case 'anesthetic-short':return needle(m);
    case 'anesthetic-cartridge':return cartridge(m);
    case 'topical-pack':case 'varnish-dose':return dose(m,id==='varnish-dose');
    case 'gauze-pad':return gauze(m);
    case 'ped-bite':return bite(m);
    case 'roll-holder':return rolls(m);
    case 'dry-pad':return pad(m);
    case 'mand-evac':return suction(m);
    case 'etch-gel':case 'fissure-sealant':return syringe(m,id==='etch-gel');
    case 'paper-fork':return paper(m);
    case 'light-shield':return shield(m);
    case 'prophy-motor':case 'prophy-cone':return prophy(m,id==='prophy-motor');
    case 'fluoride-tray':return fluoride(m);
    case 'pedo-ssc':case 'pedo-strip':{
      const front=id==='pedo-strip';
      shell(m,0,0,front?'front':'molar');
      const o=done(m,front?[[0,0,21],[3,5,9],[-8,-3,0]]:[[5,5,17],[-5,9,8],[-7,-6,0]],front?29:32,
        [0,0,front?17:14],[-57,16,front?-15:16],front?[-61,10,-10]:[-23,8,-21],[-90,56,0]);
      if(front)o.materials=o.materials.concat([[169,208,230,.45]]);
      return o;
    }
    case 'band-loop':case 'crown-loop':case 'distal-shoe':case 'lingual-arch':return maintainer(m,id);
    default:throw Error('Unknown pediatric model '+id);
  }
}
window.Pediatric={make};
})();
