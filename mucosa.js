/* Oral medicine. Parametric teaching illustrations. Dimensions are local
   to the object. Edges, apertures and bristles are enlarged for clarity. */
(() => {
'use strict';
const {PI,sin,cos,sqrt,abs}=Math;
const {Mesh,X,Y,Z,O,TAU,pathOf,hinge,SATIN,SLATE,OCEAN,TEAL,WHITE,BLUE,INK,GOLD,AMBER,MINT,DIAMOND,colorStart}=InstrumentMesh;
const pair=[-1,1],maple=colorStart+1,light=colorStart+5;
function finish(m,parts,span,focus=parts[0],iso=[-21,14,-13],detail=iso,side=[-86,0,0]){
  return m.finish(parts,focus,span,iso,side,detail);
}
function oval(m,c,a,b,r,mat=0){
  m.patch(56,14,(u,v)=>[c[0]+(a+r*cos(TAU*v))*cos(TAU*u),c[1]+(b+r*cos(TAU*v))*sin(TAU*u),c[2]+r*sin(TAU*v)],mat);
}
function ridges(m,lo,hi,r,n,mat,dy=0){
  for(let i=0;i<n;i++){
    const a=TAU*i/n,y=r*cos(a)+dy,z=r*sin(a);
    m.rod([lo,y,z],[hi,y,z],Math.min(.63,r*.07),mat,9);
  }
}
// A curved outline extruded perpendicular to the face. Each section has
// a variable pair of edges so the scoop or notch is visible on both sides.
function sheet(m,rows,t,mat,z=0){
  m.loft([0,0,z],X,Y,rows.map(([x,l,h])=>[x,(h-l)/2,t/2,(h+l)/2]),mat,.105,32);
}
function blade(m){
  const end=s=>pathOf(12,u=>[s*(60+7.8*sin(u*1.56)),7.8*cos(u*1.56),1.14]);
  m.loft(O,X,Y,[...end(-1).reverse(),...end(1)],maple,.26);
  for(const s of pair)for(let j=0;j<9;j++){
    const start=-58+9*cos(j*4),len=54+54*abs(sin(j*9));
    m.bend(pathOf(10,u=>[start+u*len,1.53*(j-4)+.24*sin(7*u+3*j),s*1.138,.018+.065*sin(PI*u),.023]),Y,j%3?light:colorStart+2,1,7);
  }
  return finish(m,[[-64,1,1],[0,2,1],[47,-7,0]],39,[-56,0,0],[-25,14,-14],[-30,21,-26]);
}
function weider(m){
  // Rounded, lobed working end and raised cross ridges.
  const outline=[[-57,6,7],[-56,3.99,9.5],[-54,2,11.6],[-52,.12,12.8],[-51,0,13.1],[-47,0,13.4],[-40,0,12],[-33,0,9.6],[-27,0,6.2],[-23,0,4.6]];
  for(const s of pair)sheet(m,outline.map(([x,a,b])=>[x,s===1?a-.04:-b,s===1?b:.04]),2.6,0);
  for(let i=0;i<9;i++){
    const x=-50.5+i*2.55,w=10.5-.026*(x+43)**2;
    m.bar([x,-w,1.32],[x,w,1.32],.94,.76,0,X);
  }
  m.bend([[-24,0,0,4.8,1.28],[-19,0,0,4,1.36],[-16,0,1,3.8,1.4],[-8,0,9,3.8,1.5],[-5,0,10,4,1.5],[5,0,10,5.2,1.7],[52,0,10,6,1.72],[55,0,10,5,1.5],[56,0,10,2,1.3]],Y,0,.24);
  for(let i=0;i<3;i++)m.bar([6,(i-1)*2.1,11.61],[47,(i-1)*2.1,11.61],.55,.34,SLATE);
  return finish(m,[[-45,4,1],[-13,0,4],[39,-1,11]],42,[-41,0,0],[-31,11,-15],[-28,23,-20]);
}
function lamp(m,head){
  const y=head?-28:0,ax=(a,b,r,mat=0)=>m.rod([a,y,0],[b,y,0],r,mat);
  if(head){
    m.patch(80,16,(u,v)=>[(36+1.4*Math.sign(cos(v*TAU))*sqrt(abs(cos(v*TAU))))*cos(u*TAU),
      4+(29+1.4*Math.sign(cos(v*TAU))*sqrt(abs(cos(v*TAU))))*sin(u*TAU),6.5*Math.sign(sin(v*TAU))*abs(sin(v*TAU))**.3],SLATE);
    m.box([0,33,0],21,6,16,INK,1.5);
    m.rod([0,35,0],[0,39,0],6,TEAL);
    m.box([0,-25,0],22,6,11,SATIN);
    for(const s of pair){
      m.box([s*8,-30,0],2.7,12,8,WHITE);
      ax(s*7,s*10,3.3,SLATE);
      m.rod([s*8,-33,0],[s*10,-33,0],2.5,TEAL);
    }
    m.rod([0,-30,0],[0,-44,0],7.6,WHITE);
    m.rod([0,-41,0],[0,-47,0],8.1,INK);
    m.rod([0,-42,0],[0,-43,0],8.2,TEAL);
    m.rod([0,-47,0],[0,-47.5,0],6.55);
    m.rod([0,-47.5,0],[0,-48,0],4.8,light);
    m.ball([0,-48,0],3,.8,3,WHITE);
    return finish(m,[[0,-48,1],[9,-33,0],[30,16,4]],39,[0,-37,0],[-54,-24,20],[-40,-25,20],[0,0,7]);
  }
  ax(-54,53,5.9,SLATE);ax(-57,-40,6.3,TEAL);ax(-59,-56,6.55);ax(-59.2,-59,5.1,INK);
  ax(-59.35,-59,4.17,light);m.ball([-59.3,0,0],.55,2.5,2.5,WHITE);
  ax(41,51,6.23);ax(52,56,4.36,TEAL);
  m.bend([[48,5,0,1.7,.44],[46,8.5,0,1.9,.48],[16,8.7,0,1.9,.5],[11,6.4,0,2.1,.54],[9,7.2,0,1.4,.4]],Z,SATIN,.35);
  for(let x=-38;x<-26;x+=3)ax(x,x+.85,6,SATIN);
  return finish(m,[[-59,0,0],[27,8.6,0],[54,0,0]],31,[-51,0,0],[-25,24,-12],[-14,59,-19]);
}
function ruler(m,fan){
  if(fan){
    const radius=60,xy=(r,a)=>[-32+r*cos(a),-20+r*sin(a),.83];
    sheet(m,[[-36,-20,-14],[-33.5,-20,25],[-31,-20,37],...pathOf(48,u=>[-30+u*58,-20,sqrt(radius**2-(2+u*58)**2)-20+.01]).slice(0,-1)],1.58,WHITE);
    // Leave a genuine notch at the lower corner.
    m.box([-34.5,-22,0],2.8,5.3,1.58,TEAL);m.box([-.5,-22,0],53,5.3,1.58,TEAL);
    m.box([-28.4,-21.5,0],3.5,4.5,1.58,TEAL);
    for(let i=0;i<34;i++){
      const a=.24+.038*i;m.bar(xy(i%5?55:51,a),xy(58,a),i%5?.41:.82,.18,SLATE,Y,.06);
    }
    for(let i=1;i<=3;i++)m.bend(pathOf(30,u=>xy(11*i,.19+1.18*u).concat(.36)),Z,OCEAN,1,9);
    return finish(m,[[-31,-22,0],[10,20,1],[-16,0,1]],54,[-21,-10,0],[-17,14,-8],[-26,6,-8],[-81,0,0]);
  }
  m.box(O,99,16,1.36,WHITE);
  m.box([0,-5,.69],97,3.7,.24,TEAL);
  for(let i=0;i<=50;i++){
    const h=i%10===0?8:i%5===0?6:3.6;
    m.box([1.86*(i-25),7.8-h/2,.72],i%5?.34:.72,h,.17,INK,.04);
  }
  return finish(m,[[-29,5,.8],[0,7.8,0],[31,-4,0]],38,[-30,0,0],[-17,10,-12],[-19,8,-12],[-81,0,0]);
}
function photo(m,dark){
  if(dark){
    sheet(m,[[-54,12,16],[-53,3,19],[-52,-16,21],[-50,-20,21.5],[-47,-21,21.5],[-43,-20,21.4],[-36,-17,21.2],[-29,-15,20.7],[-22,-15,20.2],[-15,-17,19.8],[-10,-19,19],[-7,-18,18],[1,-8,9],[7,-6.5,6.5],[48,-6,6],[53,-5,5],[55,-2,2]],2,INK);
    for(let i=0;i<7;i++)m.box([23+i*3,0,1.02],.78,8,.25,SLATE,.1);
    return finish(m,[[-30,-1,1],[-22,-15,0],[33,1,1]],58,[-30,0,0],[-24,13,-12],[-32,10,-14]);
  }
  const p=[[-57,7],[-56,14],[-54,20],[-51,24],[-47,26],[-38,27.3],[-23,26.8],[25,20],[47,19],[52,17.5],[55,15],[56,9]];
  const face=(cut,depth,mat)=>sheet(m,p.map(([x,w])=>[x*(1-cut*.023),-w+cut,w-cut]),depth,mat);
  face(0,2,SLATE);face(.72,2.3,0);face(1.15,2.42,SATIN);
  for(const s of pair){
    for(const x of [-23,-17])m.bar([x-14,23,s*1.22],[x+10,-22,s*1.22],x===-23?4.2:1.8,.07,WHITE,Y,.02);
  }
  return finish(m,[[-29,0,1],[-52,-20,0],[47,1,1]],64,[-35,0,0],[-28,11,-13],[-29,17,-12],[-82,0,0]);
}
function slide(m,box){
  if(!box){
    m.box(O,75,25,1.6,MINT,.32);m.box(O,74.5,24.55,1.67,SATIN);
    for(const s of pair){
      m.box([-28.2,0,s*.84],17.6,24.4,.17,WHITE);
      m.bar([6,-11,s*.85],[18,11,s*.85],2.1,.05,WHITE,Y,.02);
      m.bar([11,-11,s*.85],[23,11,s*.85],.71,.05,WHITE,Y,.02);
    }
    return finish(m,[[6,3,1],[-30,0,1],[37,0,0]],49,[-17,0,0],[-21,18,-12],[-31,14,-15],[-82,0,0]);
  }
  m.box([0,-23,-2],76,44,3,TEAL,1);
  for(const s of pair){
    m.box([0,-23+21*s,0],74,2,3,TEAL);
    m.box([36*s,-23,0],2,41,3,TEAL);
    m.rod([s*32,0,1],[s*10,0,1],1.5,SLATE);
    const y=-23+10.4*s;
    m.box([0,y,-.32],67,19,.88,MINT);
    for(const d of pair)m.box([d*31,y,1],4,9,2.5,TEAL);
  }
  m.box([0,-23,.1],73,1.82,2.94,TEAL);
  m.box([0,-46,0],14,4,4,SLATE);
  const a=.61,p=(x,t,z)=>[x,t*cos(a)-z*sin(a),1+t*sin(a)+z*cos(a)];
  m.bar(p(-38,22,-.5),p(38,22,-.5),43,1.4,TEAL,[0,cos(a),sin(a)]);
  for(const x of [-37,37])m.bar(p(x,1,-1.5),p(x,43,-1.5),1.7,2.3,MINT,X);
  m.bar(p(-7,44,-1.2),p(7,44,-1.2),4,3,SLATE,[0,cos(a),sin(a)]);
  return finish(m,[[5,-13,1],[26,0,1],[0,-46,1]],69,[0,-21,0],[-14,-27,-10],[-22,8,-3]);
}
function sampling(m,brush){
  if(!brush){
    m.rod([-57,0,0],[68,0,0],1.64,maple);
    m.loft(O,X,Y,[[-68,.26],[-67,2.6],[-65,3.7],[-61,4],[-55,3.7],[-51,3],[-48,1.89]],WHITE);
    for(let j=0;j<6;j++)m.bend(pathOf(22,u=>{
      const a=TAU*(j/6+u*.37),r=3.97-1.35*(u-.32)**2*2;
      return [-65+u*13,r*cos(a),r*sin(a),.115];
    }),Y,SATIN,1,6);
    return finish(m,[[-59,1,2],[-3,1,0],[64,0,0]],32,[-57,0,0],[-24,12,-13],[-25,18,-20]);
  }
  m.rod([-66,0,0],[-31,0,0],.69,SLATE);
  m.ball([-66,0,0],.9,.91,.91,WHITE);
  for(let j=0;j<145;j++){
    const u=j/144,a=TAU*14.76*u,x=-64+22*u,r=3.5+2.9*u;
    m.rod([x,0,0],[x-.68,r*cos(a),r*sin(a)],.274,j%4===1?MINT:TEAL,7);
  }
  m.loft(O,X,Y,[[-34,1.46],[-32,2.1],[-9,2.35],[0,3.1],[54,3.85],[59,3.5],[61,.75]],WHITE);
  for(let x=15;x<40;x+=3)m.rod([x,0,0],[x+1,0,0],3.68,TEAL);
  return finish(m,[[-57,3,0],[-38,0,0],[28,1,2]],35,[-55,0,0],[-21,21,-13],[-20,29,-13]);
}
function meter(m){
  m.loft(O,X,Y,[[-9,5,3],[-5,8.6,5],[1,11,6.1],[30,12,6.3],[56,11,6],[61,9.1,5],[64,6.6,4],[65,2,2]],WHITE,.51);
  m.bend([[-59,3,4,3.9,2],[-45,3,4,3.7,2.1],[-21,0,0,3.55,3.3],[-7,0,0,4.8,3.83]],Y,SATIN,.5);
  m.box([-59,3,4],14,11,4,OCEAN,1.4);m.box([-59,3,6.08],11,9,.63,SLATE);
  m.rod([-59,3,6.36],[-59,3,6.64],3.72,SATIN);
  m.box([20,0,6.1],29,18,1.54,SLATE,1.2);m.box([20,0,7],24,14,.45,MINT);
  for(let i=0;i<3;i++)m.box([13+7*i,0,7.26],4,1.26,.22,SLATE);
  m.rod([46,0,5.95],[46,0,7.76],5.4,TEAL);oval(m,[46,0,7.79],2.6,2.6,.34,WHITE);
  return finish(m,[[-60,3,6],[-30,1,2],[21,3,7]],31,[-56,3,3],[-25,15,-14],[-30,31,-15]);
}
function cup(m){
  // Open rim, inner wall and closed bottom.
  const profile=[[-24,.15],[-24,15],[-23,16],[21,21],[22,22.23],[24,22.23],[24,19.92],[22,19.56],[-22,14.8],[-22,.17]];
  m.patch(profile.length-1,66,(_,v,i)=>[profile[i][1]*cos(TAU*v),profile[i][0],profile[i][1]*sin(TAU*v)],SATIN);
  for(let j=0;j<16;j++){
    const y=-19+j*2.52,r=16+(y+23)*5/44+.14;
    m.bend(pathOf(9,u=>{const a=(u-.5)*(j%5?.41:.83);return [r*sin(a),y,r*cos(a),.33]}),Y,OCEAN,1,8);
  }
  for(const s of pair)m.bend(pathOf(36,u=>[21.7*cos(u*PI),22+s*.16,21.7*sin(u*PI),.45]),Y,MINT,1,7);
  return finish(m,[[1,-3,18],[-15,24,12],[7,-23,14]],49,[0,-1,18],[24,18,-7],[12,8,-6],[1,90,0]);
}
function strip(m,buffer){
  m.box(O,84,10,1.16,WHITE);
  m.box([34,0,.57],14,9.6,.15,buffer?SLATE:OCEAN);
  if(buffer){
    for(let j=0;j<3;j++)m.box([-34+13*j,0,1.22],9.6,9.4,1.3,maple,.35);
  }else m.box([-30,0,1],21,9.28,.9,light);
  return finish(m,[[-35,0,1],[buffer?-27:0,2,.6],[33,0,.6]],buffer?49:40,
    [buffer?-21:-26,0,0],[-27,8,-14],[-32,9,-9],[-80,0,0]);
}
// The active end is a continuous thin-walled ring. Do not cap the lumen.
function punch(m){
  const edge=[[-38,6],[-57,6],[-60,5.67],[-60,5.35],[-57,5.29],[-38,5.15]];
  m.patch(edge.length-1,68,(_,v,i)=>[edge[i][0],edge[i][1]*cos(TAU*v),edge[i][1]*sin(TAU*v)],0,true,u=>u>.66?.55:1);
  m.rod([-39,0,0],[-36,0,0],5.8,INK);
  m.loft(O,X,Y,[[-38,6.58],[-32,6.64],[-28,7.57],[-23,7.57],[-19,6.38],[42,6.5],[52,7.26],[57,6.83],[58,6]],TEAL);
  m.rod([-34,0,0],[-32,0,0],6.94,WHITE);
  ridges(m,-22,44,6.53,18,MINT);
  m.rod([47,0,0],[50,0,0],7.36,WHITE);
  return finish(m,[[-60,4,0],[-47,-5,1],[18,1,6]],23,[-56,0,0],[-12,34,-15],[-22,58,-22]);
}
function forceps(m){
  // Opposed hollow bowls. Offset the two halves to reveal both rims.
  for(const s of pair){
    const at=(u,v)=>{
      const a=TAU*v,t=u*PI*.499,r=cos(t),x=r*cos(a)*6.65;
      return [-64+x,s*(3.92-.4*x+3.18*sin(t)),3.65*r*sin(a)];
    };
    m.patch(13,46,at,0);
    m.patch(12,46,(u,v)=>{
      const [x,y,z]=at(u,v);
      return [-64+(x+64)*.86,y-s*.78*sin(u*PI*.5),z*.78];
    },SLATE);
    m.patch(1,46,(u,v)=>{const [x,y,z]=at(0,v);return [-64+(x+64)*(1-.14*u),y,z*(1-.22*u)]},0);
    m.bend([[-58,2*s,0,1.25,2.2],[-54,.44*s,0,1.4,2],[-49,s,0,1.22,2]],Y,0,.4);
    m.bend([[18,0,s*.9,1.7,1.35],[23,3.6*s,0,1.8,1.5],[35,9*s,0,1.6,1.5],[51,13*s,0,1.68,1.48]],Y,0,.45);
    oval(m,[61,14*s,0],10.9,8.2,1.77);
  }
  for(const x of [-53,18])m.rod([x,0,-2.35],[x,0,2.35],x<0?2.2:4.1);
  m.rod([-53,0,2.35],[-53,0,2.63],1.12,SLATE);
  m.rod([18,0,2.35],[18,0,2.55],2.14,SATIN);
  m.bar([-50,-1,0],[18,-1,0],3.33,3.6);
  m.rod([-50,1.6,0],[20,1.6,0],.94,SLATE);
  for(const x of [-41,7])m.rod([x,0,0],[x+2,0,0],2.92);
  return finish(m,[[-66,4,1],[-18,1.5,0],[61,-6,0]],29,[-61,0,0],[-27,19,-12],[34,34,-17]);
}
function clamp(m){
  oval(m,[-48,0,7.5],12.5,9.1,1.74);
  m.loft([-48,0,-7.5],Z,X,[[-1.6,11.6,8.3],[-1,14.1,10.5],[1,14.1,10.5],[1.6,12.9,9.4]],0,.96,52);
  for(const s of pair){
    m.bend([[-36,0,s*7.5,2.3,1.45],[-20,0,7*s,3.8,1.36],[3,0,6*s,4,1.27],[36,0,3.1*s,4.57,1.2],[51,0,s,3.7,1.25],[55,0,s,1.7,1.24]],Y,0,.41);
    for(let x=11;x<37;x+=2)m.rod([x,-3.8,s*(7.15-.081*x)],[x,3.8,s*(7.15-.081*x)],.32,0,8);
  }
  m.rod([-14,0,-10],[-14,0,15],1.68,SLATE);
  for(let i=-4;i<6;i+=1.4)m.rod([-14,0,i],[-14,0,i+.62],1.88);
  m.rod([-14,0,8],[-14,0,13.5],5.38);
  for(let i=0;i<22;i++){
    const a=i*TAU/22,x=-14+cos(a)*5.42,y=sin(a)*5.42;m.rod([x,y,8.1],[x,y,13.42],.37,0,7);
  }
  return finish(m,[[-49,9,7.5],[-48,-7,-7],[-14,1,13]],49,[-46,0,1],[-47,22,-11],[-39,30,-13]);
}
function adson(m){
  for(const s of pair){
    m.loft(O,X,Y,[[-58,.75,1.44,6.7*s],[-40,1.12,1.83,6.65*s],[-31,1.1,2.8,6.5*s],[-25,1.5,6.48,6.2*s],[-18,1.58,7.54,5.91*s],[8,1.44,7.47,4.72*s],[16,1.34,5.45,4.1*s],[29,1.25,4,3*s],[47,1.36,3.84,1.26*s],[55,1.48,2.89,1.1*s],[57,1.39,.61,s]],0,.31);
    for(let j=0;j<17;j++){
      const x=-22+j*1.91,y=s*(7.58-j*.091);
      m.rod([x,y,-6.46],[x,y,6.46],.51,0,10);
    }
    for(const z of s===1?[0]:[-.99,.99])
      m.loft([-57.22,6.35*s,z],[0,-s,0],X,[[0,.96,.55],[1.55,.83,.45,-.11],[2.57,.21,.21,-.19]],0,.31);
  }
  return finish(m,[[-57.2,-5,0],[-8,7,2],[53,0,1]],22,[-53,0,0],[-49,13,-14],[38,51,-18],[-74,10,0]);
}
function fixative(m){
  m.loft(O,X,Y,[[-22,6.8],[-18,7.2],[-16,11.93],[-14,13.2],[41,13.2],[43,12]],WHITE);
  m.rod([-25,0,0],[-19,0,0],7.77,SLATE);ridges(m,-24.8,-20,7.8,26,SATIN);
  m.rod([-30,0,0],[-25,0,0],3.88,WHITE);
  m.rod([-43,0,0],[-29,0,0],6.2,TEAL);
  m.rod([-36,0,4.9],[-36,0,6.81],2.15,WHITE);
  m.rod([-36,0,6.83],[-36,0,7.11],1.1,INK);
  m.rod([-7,0,0],[30,0,0],13.36,OCEAN);
  m.rod([-5,0,0],[16,0,0],13.5,MINT);
  for(let i=0;i<3;i++)m.box([6+2.7*i,0,13.49],.99,i===0?11:8,.21,SLATE,.06);
  return finish(m,[[-36,0,6.9],[-41,1,4],[21,1,13]],31,[-34,0,0],[-12,22,-16],[-25,25,-15]);
}
function jar(m){
  const ring=(a,b,r,mat)=>m.rod([0,a,0],[0,b,0],r,mat,56);
  ring(-25,16,20,SATIN);ring(-22,-20,20.2,SLATE);
  ring(14,18,18,WHITE);ring(16,26,21.6,TEAL);
  for(let i=0;i<48;i++){
    const a=TAU*i/48,x=21.58*cos(a),z=21.58*sin(a);m.rod([x,16.4,z],[x,25.56,z],.56,TEAL,9);
  }
  const sticker=(r,u,v)=>[r*sin(u),v,r*cos(u)];
  m.patch(1,56,(u,v)=>sticker(20.23,(v-.5)*3.6,10-27*u),WHITE,false);
  for(let i=0;i<4;i++)m.bend(pathOf(24,u=>sticker(20.26,(u-.5)*1.54,5-5*i).concat(i?.32:.85)),Y,i?DIAMOND:OCEAN,1,8);
  return finish(m,[[0,20,20],[4,-6,20],[-7,-24,14]],49,[0,16,9],[22,12,-9],[23,24,-6],[5,90,0]);
}
function paperwork(m,bag){
  const line=(x,y,w,h,mat=SLATE,z=.54)=>m.box([x,y,z],w,h,.12,mat,.04);
  if(bag){
    m.box(O,66,90,.88,MINT);
    for(const s of pair)m.box([s*31,0,.48],2.5,89,.33,TEAL,.05);
    for(const y of [34,38])m.bar([-32,y,.76],[32,y,.76],1.93,1.35,SLATE);
    m.box([0,-9,.65],59,66,.51,SATIN);
    line(0,23,59,2.4,TEAL,1.11);line(0,-41,58,1.7,TEAL,1.11);
    m.box([0,-6,1.04],37,33,.3,light);
    // Three lobes around the central hub of the transport warning mark.
    for(let j=0;j<3;j++){
      const a=j*TAU/3;
      m.bend(pathOf(36,t=>{const u=a+.39+(TAU-.78)*t;return [6.12*sin(a)+6.1*sin(u),-6+6.12*cos(a)+6.1*cos(u),1.32,.15+1.34*sin(PI*t)]}),Z,INK,1,8);
    }
    oval(m,[0,-6,1.35],6.86,6.86,.82,INK);
    return finish(m,[[5,36,1.3],[10,11,1],[-31,-30,.5]],72,[0,18,0],[-17,21,-10],[-13,6,-7],[-80,0,0]);
  }
  m.box(O,63,87,.94,WHITE);
  line(0,36,51,4,TEAL);
  for(let i=0;i<3;i++){
    line(0,29-5*i,51,.49);line(-25,26.5-5*i,1,3.15,TEAL);line(4,26.5-5*i,1,3.15,TEAL);
  }
  for(const s of pair){
    for(const w of [9,12.2])m.bend(pathOf(34,t=>[-13+w*cos(PI*t),2+s*(1+8*sin(PI*t)),.63,.45]),Z,OCEAN,1,8);
    for(let i=0;i<6;i++)line(14,12-4*i+s*.28,23,.38,DIAMOND);
  }
  for(let j=0;j<5;j++)line(0,-16-j*5,51,.58,j?DIAMOND:TEAL);
  return finish(m,[[-14,6,.5],[11,26,.5],[7,-31,.5]],46,[-9,2,0],[-17,18,-11],[-13,6,-4],[-80,0,0]);
}
function make({id}){
  const m=new Mesh();
  switch(id){
    case 'tongue-blade':return blade(m);
    case 'weider':return weider(m);
    case 'exam-light':case 'exam-headlight':return lamp(m,id==='exam-headlight');
    case 'mucosa-ruler':case 'opening-scale':return ruler(m,id==='opening-scale');
    case 'photo-mirror':case 'photo-contrast':return photo(m,id==='photo-contrast');
    case 'glass-slide':case 'slide-mailer':return slide(m,id==='slide-mailer');
    case 'oral-swab':case 'oral-brush':return sampling(m,id==='oral-brush');
    case 'moisture-meter':return meter(m);
    case 'saliva-cup':return cup(m);
    case 'saliva-ph':case 'saliva-buffer':return strip(m,id==='saliva-buffer');
    case 'biopsy-punch':return punch(m);
    case 'biopsy-cup':return forceps(m);
    case 'chalazion':return clamp(m);
    case 'adson':return adson(m);
    case 'cyto-fix':return fixative(m);
    case 'specimen-jar':return jar(m);
    case 'specimen-bag':case 'pathology-form':return paperwork(m,id==='specimen-bag');
    default:throw Error('Unknown oral medicine model '+id);
  }
}
window.Mucosa={make};
})();
