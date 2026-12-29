/* Purpose-built teaching meshes, not plans for manufacture. Blade relief,
   edge thickness and fine grooves are exaggerated for small screens. */
(() => {
'use strict';
const {PI,sin,cos,sqrt,abs,max}=Math;
const {Mesh,X,Y,Z,O,add,norm,mix,cross,TAU,pathOf,hinge,SATIN,SLATE,OCEAN,TEAL,WHITE,BLUE,INK,GOLD,AMBER,MINT,DIAMOND}=InstrumentMesh;
const both=[-1,1];
const finish=(m,a,b,c,span,detail=[-22,-18,-15],iso=[-20,10,-15],focus=a,side=[-90,0,0])=>
  m.finish([a,b,c],focus,span,iso,side,detail);
function grip(m,light=false){
  const d=light?7:10;
  m.loft(O,X,Y,[[-21,2.1],[-19,4],[-17,4],[-17,5.3],[-8,d*.86],[18,d],[43,d*1.08],[52,d*1.02],[55,d*.87],[56,d*.45]],SATIN,.74,36);
  m.rod([-20,0,0],[-18.8,0,0],4.1);
  m.rod([-17,0,0],[-16.4,0,0],5.42,SLATE);
  for(let j=0;j<4;j++)m.rod([49+j,0,0],[49.4+j,0,0],d*(1.072-.013*j),DIAMOND);
  for(const s of both)m.bar([4,0,s*d*.96],[33,0,s*d*1.055],3,.22,DIAMOND);
}
function stem(m,double=true){
  m.rod([-34,0,0],[34,0,0],3.58);
  for(const s of both){
    m.loft(O,[s,0,0],Y,[[12,3.56],[13,4.06],[31,4.06],[32,3.56]],0,1,32,19);
    m.rod([s*32,0,0],[s*33,0,0],3.7,SLATE);
    if(double||s<0)m.loft(O,[s,0,0],Y,[[33,3.61],[35,3.55],[37,2.05],[40,1.35]]);
  }
}
// Each row is x, half-width, thickness, concavity and vertical offset.
function flutedBlade(m,rows){
  const at=(i,t,s)=>{
    const [x,w,h,c,y=0]=rows[i];
    return [x,y+w*t,c*t*t+h*s];
  };
  for(const s of both){
    m.patch(rows.length-1,20,(_,v,i)=>at(i,2*v-1,s),0,false);
    m.patch(rows.length-1,2,(_,v,i)=>at(i,s,2*v-1),0,false);
  }
  for(const i of [0,rows.length-1])m.patch(1,20,(u,v)=>at(i,2*v-1,2*u-1),0,false);
}
function elevator(m,id){
  const left=id.endsWith('-l'),s=left?-1:1;
  if(id==='t-elevator'){
    m.loft([27,0,0],Y,Z,[[-29,4],[-28,5],[-24,5.2],[-21,4.6],[21,4.6],[24,5.2],[28,5],[29,4]],0,1,32,30);
    m.rod([-39,0,0],[26,0,0],2.2);
    m.rod([18,0,0],[23,0,0],3.1);
    m.bend([[-36,0,0,2],[-41,0,0,2.7,2],[-43,2,0,2.7,1.7],[-45,9,0,.4,.3]],Y,0,.65);
    return finish(m,[-43,4,0],[-12,0,0],[27,-21,0],27);
  }
  if(id==='periotome'){
    stem(m,false);m.bend([[-38,0,0,1.8],[-44,0,0,1.4],[-45,1,0,1.3],[-51,11,0,.87]],Z);
    m.loft([-50,9,0],[-.48,.88,0],Y,[[0,1,.79],[3,1.96,.42],[15,1.86,.32],[16,1.6,.14],[16.4,.97,.05]],0,.3);
    return finish(m,[-55,19,0],[-44,0,0],[15,0,0],31,[28,-26,19],[-21,15,-6],[-52,14,0]);
  }
  if(id==='straight-elevator'||id==='luxator'){
    const thin=id==='luxator';
    grip(m,thin);
    m.loft(O,X,Y,[[-49,1.54],[-45,1.92],[-27,2.45],[-20,2.67]]);
    flutedBlade(m,thin?[[-46,1.8,1.6,0],[-49,2.1,.76,.18],[-55,3.3,.34,.55],[-61,3.21,.18,.54]]:
      [[-46,1.9,1.7,.12],[-49,2.47,1.26,.5],[-55,3.22,.79,1.62],[-62,3.2,.65,1.55],[-64,2.6,.57,.94],[-65,1.5,.46,.42],[-65.4,.1,.36,.03]]);
    if(thin)for(let i=-4;i<=4;i++)m.loft([-60.8,i*.72,.027*i*i],[-1,0,0],Y,[[0,.38,.19],[.82,.07,.055]],0,.52,10);
    return finish(m,[-57,1,1],[-34,0,0],[17,4,8],27,thin?[28,-24,-20]:[-33,-32,-16]);
  }
  grip(m,id==='root-pick'||id.startsWith('tip-'));
  if(id.startsWith('cryer')){
    m.loft(O,X,Y,[[-46,2.3],[-30,2.6],[-20,2.9]]);
    m.bend([[-42,0,0,2.45],[-47,0,0,2.5],[-50,s,0,2.3,3],[-51,3*s,0,2,3.6],[-52,5*s,0,1.1,3],[-54,10*s,.6,.14,.16]],Y,0,.51);
    return finish(m,[-52,5*s,1],[-43,0,0],[20,4,8],26,[19,-50,-19],[-21,-24,-12]);
  }
  const pick=id==='root-pick';
  m.bend([[-20,0,0,2.43],[-34,0,0,1.82],[-39,s,0,1.35],[-47,8*s,0,1.13],[-49,9*s,0,1],[-51,8*s,0,.99],[-58.45,-.46*s,0,pick?.65:.92]],Z);
  if(pick)m.loft([-58,.12*s,0],[-.86,-s,0],Z,[[0,.75],[8,.53],[13,.1]]);
  else {
    const p=[-58,0,0],dir=norm([-.68,-s,0]);
    m.loft(p,dir,Z,[[0,1,.88],[2,1.32,.64],[7,1.2,.35],[8,.51,.24]],0,.54);
    for(let j=0;j<6;j++){
      const q=add(add(p,dir,2.53+j*.84),[s,-.68,0],.4);
      m.rod(add(q,Z,-1.03),add(q,Z,1.03),.24);
    }
  }
  return finish(m,[-61,-4*s,0],[-49,s*9,0],[20,5,5],pick?39:34,[14,-28,-4],[-9,6,-9],[pick?-58:-54,pick?-s:s,0]);
}
function doubleEnded(m,id){
  stem(m);
  const flat=id==='bone-file',cup=id==='surgical-spoon',wide=id==='molt-nine';
  for(const s of both){
    const y=wide?0:s*(id==='gingival-separator'&&s>0?2:9);
    m.bend([[s*39,0,0,1.56],[s*44,0,0,1.45],[s*47,y*.2,0,1.24],[s*53,y*.88,0,1.15],[s*56,y,0,1.19]],Z);
    if(cup){
      const r=s<0?3.45:2.55;
      m.patch(20,48,(u,v)=>{
        const a=u*PI,t=v*TAU;
        return [s*61+1.54*r*sin(a)*cos(t),y+r*sin(a)*sin(t),-s*(1.85*sin(a)**2-1.62+.44*cos(a))];
      });
      m.rod([s*55,y,0],[s*58,y,0],.88);
    }else{
      const w=wide?(s<0?5.2:2.84):flat?(s<0?4.4:3.3):2.35;
      const l=wide?16:flat?12:8;
      m.loft([s*55,y,0],[s,0,0],Y,[[0,1.22,1.19],[2,w*.66,1.15],[l*.45,w,.99,0,.3],
        [l*.77,w*(wide&&s>0?.5:.99),.72,0,.82],[l*.94,w*(wide&&s>0?.18:.71),.48,0,1.19],[l,.12,.29,0,1.38]],0,.6);
      if(flat)for(let j=0;j<9;j++){
        const x=3+j*.94,h=w*(j===0||j===8?.76:.96);
        m.bar([(55+x)*s,y-h,s*(.94+.06*x)],[(55+x)*s,y+h,s*(.94+.06*x)],.42,.44,0,X,.055,.8);
      }
    }
  }
  const y=wide?0:-9;
  return finish(m,[wide?-65:-61,y,1],wide?[1,0,3]:[-48,y*.45,0],[62,-y,0],wide?28:21,
    cup?[-26,-12,-25]:flat?[152,-12,-21]:[21,-21,-19],[flat?166:-14,-8,wide?-14:-9]);
}
function support(m,id){
  if(id==='mouth-prop'){
    m.loft(O,X,Y,[[-19,9,10],[-17,11,12],[16,16,12],[19,14,10]],AMBER,.25);
    for(const s of both){
      for(let j=0;j<10;j++){
        const x=-16+3.55*j;
        m.bar([x,s*(13.57+x*.15),-11],[x,s*(13.57+x*.15),11],2.38,2.23,AMBER,X,.55,.47);
      }
      for(const x of [-8,7]){
        m.rod([x,0,s*11.75],[x,0,s*12.16],2.56,DIAMOND);
        m.rod([x,0,s*12],[x,0,s*12.24],2.21,INK);
      }
      m.bar([-17,8*s,12],[18,13*s,12],2.3,2.9,AMBER);
    }
    return finish(m,[-5,13,3],[17,-4,8],[-8,0,12],42,[48,-17,-5],[26,-29,-12],[0,4,0]);
  }
  if(id==='minnesota'){
    const profile=[[-63,10,4],[-62,11,8],[-60,12,10],[-56,11,11],[-51,6,11],[-45,3,11],[-31,3,11],[-25,4,10],[-16,12,9],[-10,15,9],[0,14,8.6],[41,3,10],[48,2,11],[52,4,11],[56,11,11],[56,17,10],[56,19,8],[56,20,3]];
    m.bend(profile.map(([x,y,w])=>[x,y,0,w,1.34]),Z,0,.31,28);
    return finish(m,[-43,3,7],[-15,13,4],[34,5,5],61,[-48,-18,-8],[-42,17,-12],[-37,7,0],[-90,0,0]);
  }
  const wash=id==='curved-irrigator';
  const tube=wash?[[-23,0,0,2.23],[-33,0,0,1.86],[-43,1,0,1.6],[-51,4,0,1.33],[-56,8,0,1.08],[-60,14,0,.94]]:
    [[56,0,0,6.41],[39,0,0,6.41],[38,0,0,6.87],[36,0,0,6.87],[35,0,0,6],[-31,0,0,3.57],[-36,1,0,3.35],[-40,3,0,3.16],[-57,19,0,2.73]];
  for(const k of [1,.68])m.bend(tube.map(([x,y,z,r])=>[x,y,z,r*k]),Z,k===1?(wash?WHITE:MINT):SLATE,1,32,false);
  const p=wash?[-60,14,0]:[-57,19,0],v=norm(wash?[-4,6,0]:[-17,16,0]);
  m.rod(add(p,v,-.35),p,wash?.93:2.73,wash?WHITE:MINT);
  m.rod(p,add(p,v,.12),wash?.61:1.99,INK);
  if(!wash){
    m.rod([56,0,0],[56.1,0,0],5.2,INK);
    return finish(m,p,[-36,1,0],[40,0,0],33,[27,42,14],[-25,-12,-8],[-49,12,0]);
  }
  m.rod([-27,0,0],[-21,0,0],3.85,WHITE);
  m.rod([-21,0,0],[28,0,0],8.14,WHITE);
  m.rod([19,0,0],[24,0,0],8.25,SLATE);
  for(let j=0;j<16;j++)m.box([-18+2.21*j,.8,8.13],.43,j%5?2.4:5.06,.19,BLUE);
  m.box([28,0,0],2.94,29,14,WHITE,1);
  for(const w of [2,11])m.box([43,0,0],29,w,13-w,TEAL);
  m.rod([56,0,0],[59,0,0],9,TEAL);
  return finish(m,p,[-6,0,8],[47,0,0],43,[-17,-22,-5],[-19,-11,-11],[-44,5,0]);
}
function ring(m,p,w,h,r,mat=0){
  m.bend(pathOf(48,t=>[p[0]+w*cos(t*TAU),p[1]+h*sin(t*TAU),p[2],r,r*1.09]),Z,mat,.75,12,false);
}
function rings(m,id){
  const holder=id==='needle-driver',clamp=id==='hemostat',gag=id==='mouth-gag',suture=id==='suture-shears';
  const len=holder?62:gag?46:suture?49:56;
  const spread=gag?24:suture?14:11;
  const lock=holder||clamp||gag;
  for(const s of both){
    const r=holder?2.22:1.75;
    m.bend([[-3,0,s,1.05,2.62],[5,s*.97,s,1.12,2.66],[16,s*spread*.21,s*.62,1.39,r],
      [len-12,s*(spread-4),0,1.43,r],[len-7,s*(spread-5),0,1.71,r]],Z,0,.5);
    ring(m,[len+3,s*spread,0],11,9,r*.89,holder?GOLD:0);
    if(lock){
      const x=len-(gag?26:16),h=gag?14:6;
      m.bar([x,h*s,.73*s],[x,-s*(gag?11:2),.73*s],3.84,1.55,0,X);
      for(let j=0;j<(gag?9:4);j++)m.box([x+1.5,(h-1-1.34*j)*s,.73*s],2,.71,1.41,SLATE);
    }
    if(gag){
      m.bend([[3,0,s,1.1,2.73],[-7,3*s,s,1.92,2.66],[-19,13*s,0,2.1,2.43],[-31,15*s,0,2.66,2.94],[-35,10*s,0,2.71,2.71]],Z);
      m.rod([-34,s*11,-4],[-34,s*11,12],3.91,WHITE);
      for(let j=0;j<5;j++)m.rod([-34,s*11,j*2],[-34,s*11,j*2+.55],4.18,WHITE);
    }else if(holder||clamp){
      const n=holder?19:35;
      const at=(x,offset=0)=>[-x,offset-s*(.52+x*(holder?.122:.076))+(clamp?x*x*.007:0),x<5?s*.91:0];
      m.bend([[...at(0),1.25,2.4],[...at(6),2.6,1.93],[...at(n*.63),holder?2.59:1.69,holder?1.79:1.22],
        [...at(n-.9),holder?2.13:1.24,holder?1.6:.89],[...at(n),holder?1.4:.73,holder?.98:.57]],Z,0,.45);
      for(let j=8;j<n-1;j+=1.13){
        const q=at(j,s*(holder?1.7:1.95-.035*j)),w=holder?2.2:1.73-.021*j;
        m.rod(add(q,Z,-w),add(q,Z,w),.237,0,10);
        if(holder)m.rod(add(add(q,Z,-w),X,-.61),add(add(q,Z,w),X,.6),.18,DIAMOND,10);
      }
    }else{
      const n=suture?23:35;
      const rows=suture?[[0,2.8,0],[6,2.3,1.4],[14,2,2.21],[17,2,2.55],[18,1.92,2.65],
        [19,1.95,2.8],[20,1.92,2.92],[21.5,1.82,3.2],[22.5,1.33,3.26],[n,.42,3.25]]:
        [[0,2.66,0],[6,2.1,1.14],[18,1.73,2.12],[31,1.18,3.25],[n,.22,3.49]];
      m.loft(O,[-1,0,0],Y,rows.map(([x,w,y])=>{
        const d=suture&&s>0&&x>=18&&x<=20?(x===19?1.32:.91):0;
        return [x,w-d,x===n?.19:.71,-s*(y+d),s*.72+(suture?0:x*x*.0038)];
      }),0,.31);
    }
  }
  hinge(m,lock?3.87:3,2.31);
  const head=gag?[-34,11,7]:holder?[-14,2,1]:clamp?[-29,8,1]:suture?[-19,-2,1]:[-29,3,3];
  return finish(m,head,lock?[len-(gag?26:16),0,1]:[0,0,2],[len+5,-spread-7,1],
    gag?48:holder?32:clamp?48:suture?28:38,gag?[37,-23,5]:holder?[-40,22,-17]:clamp?[28,-20,-8]:[-21,-12,-11],
    [gag?32:23,-13,-11],gag?[-28,0,3]:holder?[-12,0,0]:clamp?[-20,3,0]:suture?[-16,0,0]:[-24,0,2]);
}
function rongeur(m){
  for(const s of both){
    m.bend([[-5,0,s*1.9,2.1,3.1],[4,s,s*1.9,2.17,3.56],[17,7*s,0,3.3,2.54],
      [37,15*s,0,4,2.69],[55,19*s,0,4,2.81],[69,19*s,0,3.76,2.25],[79,16*s,0,2.73,1.83],[81,15*s,0,.74,.62]],Z,0,.57);
    m.bend([[48,16*s,0,3,.67],[43,14*s,0,3,.65],[35,7*s,0,2.8,.63],[25,0,0,2.52,.46]],Z,0,.2);
    m.rod([47,17*s,-3.7],[47,17*s,3.7],1.57);
    m.bend([[2,0,-1.91*s,2.06,3.2],[-6,-2.45*s,-1.78*s,2.13,2.46],[-12,-3.35*s,0,3,2.54],
      [-18,-3.7*s,0,3.3,2.18],[-24,-4*s,0,2.71,1.84],[-26,-3.2*s,0,1.22,.74]],Z,0,.55);
    m.ball([-19,-2.2*s,0],6.6,.98,2.53,SLATE);
  }
  hinge(m,4.9,4.22);
  return finish(m,[-20,4,1],[0,0,4],[34,-6,2],39,[55,16,-11],[29,-15,-9],[-16,0,0]);
}
function scalpel(m,hook){
  m.loft(O,X,Y,[[-35,2,1],[-30,2.95,1.22],[-21,4.15,1.39],[12,4.34,1.42],[46,5.82,1.5],[51,5.54,1.34],[55,3.75,1.18],[56,.51,.8]],0,.34);
  for(const s of both){
    for(let j=0;j<11;j++)m.bar([-21+j*2,-3.7,1.37*s],[-21+j*2,3.7,1.37*s],.87,.52,0,X,.16,.5);
    for(let j=0;j<9;j++)m.box([10+j*4,-3.3,s*1.42],.32,j%4?1.42:2.3,.14,SLATE);
  }
  m.bar([-48,0,0],[-31,0,0],3.51,1.63);
  m.box([-43,0,.98],10,1.34,.37,SLATE);
  if(hook)m.bend([[-34,0,.56,.41,1.23],[-40,0,.56,.42,2.45],[-47,.3,.56,.42,2.86],
    [-54,.5,.56,.38,2.91],[-57,-.33,.56,.33,2.79],[-60,-2.5,.56,.3,2.31],[-61,-6,.56,.27,1.56],
    [-60,-9,.56,.18,.84],[-58,-11,.56,.09,.06]],Z,0,.51);
  else m.loft([-34,0,.52],[-1,0,0],Y,[[0,1.15,.36],[5,2.14,.39],[13,2.44,.42,-.2],
    [17,3.45,.4,-1.23],[21,3.73,.37,-1.52],[25,3.12,.27,-.85],[27,2.04,.22,.17],[29,.11,.07,2.31]],0,.47);
  return finish(m,hook?[-59,-10,0]:[-59,-3,0],hook?[-55,-2,0]:[-51,2,0],[1,0,1],40,
    [-16,-13,-16],[24,12,-16],[-51,hook?-4:0,0]);
}
function tissue(m){
  for(const s of both){
    m.loft(O,X,Y,[[-64,.51,1,7*s],[-57,.78,1.3,6.94*s],[-18,.91,2.29,6*s],[-8,1.09,3.7,5.6*s],[13,1.16,4.84,4.37*s],[41,1.3,4.02,2*s],[54,1.73,4,1.4*s],[57,1,1.8,s]],0,.43);
    for(let j=0;j<18;j++){
      const x=-6+1.7*j;m.rod([x,(6.57-j*.09)*s,-3.63],[x,(6.57-j*.09)*s,3.63],.32,0,10);
    }
    for(let j=0;j<7;j++)m.rod([-62+j,(6.32-j*.017)*s,-.98],[-62+j,(6.32-j*.017)*s,.98],.31,0,10);
    for(const z of s<0?[-.66,.66]:[0])m.loft([-63.55,s*7,z],[0,-s,0],X,[[0,.61,.39],[2,.26,.21]],0,.36);
  }
  return finish(m,[-63,6,0],[8,5,2],[54,0,2],25,[-21,15,-16],[43,9,-16],[-58,0,0]);
}
function packet(m){
  m.box(O,81,43,1.89,WHITE);
  m.box([0,0,1],73,36,.57,0);
  m.box([0,0,1.3],71.7,34.8,.54,WHITE);
  m.box([-26,0,1.61],18,34,.18,OCEAN);
  for(let i=0;i<6;i++)m.box([-27,10-i*3,1.72],i%3?10:7,i%3?.71:1.44,.18,WHITE);
  for(let j=0;j<4;j++)ring(m,[15,0,2.06],14+j*1.14,8+j*1.14,.49,INK);
  m.bend([[-2.5,0,2.07,.42],[-3,4,2.1,.42],[-7,6,2.08,.42],[-6,10,2.05,.42],[-8,12,2.08,.42],[-12,9,2.1,.42]],Z,INK);
  m.bend(pathOf(30,t=>[-4+11.6*cos(2.29+3.6*t),.46+11.6*sin(2.29+3.6*t),2.21,t<.7?.83:2.7*(1.02-t)]),Z,DIAMOND);
  m.box([16,0,2.56],7,28,.72,WHITE);
  return finish(m,[-13,-6,2],[31,1,2],[-28,11,2],39,[-17,9,2],[34,14,-9],[-5,0,2]);
}
function bur(m,round,start,axis,r){
  const w=norm(cross(axis,abs(axis[1])>.8?X:Y)),h=cross(axis,w);
  const pos=(x,y=0,z=0)=>add(add(add(start,axis,r*x),w,r*y),h,r*z);
  m.loft(start,axis,w,[[round?1.46:6.3,.71],[round?4:7,.66],[9,.98],[24,.98],[24.15,.84]].map(a=>a.map(t=>t*r)),0,1,22);
  m.patch(round?23:48,64,(u,v)=>{
    const a=TAU*v+u*(round?1.3:.44),l=round?1.61*sin(PI*u):1.26*(.81+.19*u)*(.88+.12*abs(sin(PI*u*8))**.4);
    const radius=l*(.75+.25*abs(sin(TAU*v*4))**.61);
    return pos(round?1.65-1.66*cos(PI*u):6.41*u,radius*cos(a),radius*sin(a));
  },0,true,(_,v)=>.71+.29*abs(sin(TAU*v*4))**.6);
  if(!round)m.rod(pos(.01),pos(.12),.84*r);
}
function rotary(m,id){
  if(id==='surgical-angle'){
    m.loft(O,X,Y,[[-52,4.4],[-42,5.3],[-26,5.9],[-16,6.25,6.25,-1],[-1,8,8,-6.8],[7,9.21,9.21,-8],
      [16,9.66,9.66,-8],[50,9.92,9.92,-8],[53,9,9,-8]]);
    for(const x of [12,16,47,52])m.rod([x,-8,0],[x+1,-8,0],x===52?9.44:10,x===16?AMBER:SLATE);
    const u=norm([1,1,0]),p=[-53,0,0],f=d=>add(p,u,d);
    m.loft(p,u,Z,[[-10,3],[-9,4],[-7,4.1],[-6,6.34],[-4,6.71],[8,6.71],[9,6],[10,5.76]]);
    m.rod(f(10),f(10.6),5,SLATE);m.rod(f(10.6),f(11.46),4.48);
    m.rod(f(-11),f(-10),2.36,INK);
    m.bend([[-57,-12,4,.97],[-49,-7,5,1.16],[-21,-7,4,1.15],[-1,-13,7,1.23],[25,-13,9,1.31],[39,-13,12,1.33]],Z);
    m.rod([25,-13,9],[37,-13,11.6],2.14,TEAL);
    m.rod([53,-8,0],[60,-8,0],7.5,DIAMOND);
    m.rod([60,-8,0],[61,-8,0],6.86,INK);
    return finish(m,p,[-22,-7,4],[54,-8,0],47,[14,23,-6],[14,9,-15],[-47,-1,2]);
  }
  if(id==='surgical-burs'){
    m.loft(O,Y,X,[[-11,22],[-10,24],[-8,25],[-2,25],[-1,24],[0,23]],MINT);
    m.rod([0,-8,0],[0,-5,0],25.1,TEAL);
    for(let j=0;j<9;j++){
      const x=17*cos(j*TAU/9),z=17*sin(j*TAU/9);
      m.rod([x,-.12,z],[x,.19,z],2.37,INK);
      if(j!==2&&j!==4)bur(m,j%2,[x,25+2*(j%3),z],[0,-1,0],1.4);
    }
    return finish(m,[17,23,0],[3,0,17],[-18,-7,13],53,[25,-26,0],[29,-21,-9],[2,14,2],[14,89,0]);
  }
  const ball=id==='surgical-round';
  bur(m,ball,[-53,0,0],X,4.35);
  return finish(m,[ball?-47:-42,3,1],ball?[-31,0,0]:[-30,0,0],[24,1,3],ball?24:41,
    [14,ball?24:17,-17],[14,12,-18],[ball?-45:-39,0,0]);
}
function make({id}){
  const m=new Mesh();
  switch(id){
    case 'straight-elevator':case 'luxator':case 'cryer-l':case 'cryer-r':case 't-elevator':case 'periotome':
    case 'tip-elevator-l':case 'tip-elevator-r':case 'root-pick':return elevator(m,id);
    case 'molt-nine':case 'gingival-separator':case 'surgical-spoon':case 'bone-file':return doubleEnded(m,id);
    case 'mouth-prop':case 'minnesota':case 'surgical-suction':case 'curved-irrigator':return support(m,id);
    case 'rongeur':return rongeur(m);
    case 'surgical-chisel':
      m.loft(O,X,Y,[[-66,4.13,.12,0,1.67],[-59,4.06,1.91],[-39,3.45,2.12],[-22,3.67,2.96]],0,.28);
      m.loft(O,X,Y,[[-24,3.67],[-21,5],[-15,5],[47,5],[49,4.74],[55,4.71],[56,5.31],[59,5.31]],0,.8,32,44);
      m.rod([-18,0,0],[-17,0,0],5.13,SLATE);
      return finish(m,[-66,0,1],[-60,0,1],[55,0,0],31,[-32,14,-21],[-34,12,-13],[-57,0,0]);
    case 'blade-12':case 'blade-15':return scalpel(m,id==='blade-12');
    case 'tissue-forceps':return tissue(m);
    case 'hemostat':case 'mouth-gag':case 'needle-driver':case 'tissue-shears':case 'suture-shears':return rings(m,id);
    case 'suture-pack':return packet(m);
    case 'surgical-angle':case 'surgical-round':case 'surgical-fissure':case 'surgical-burs':return rotary(m,id);
    default:throw Error('Unknown surgical model '+id);
  }
}
window.Surgery={make};
})();
