/* Prosthodontic teaching models. */
(() => {
'use strict';
const {PI,sin,cos,hypot,max,min,sqrt,abs,floor,sign}=Math;
const {Mesh,X,Y,Z,O,add,sub,mix,norm,cross,pow,TAU,pathOf,hinge,SATIN,SLATE,OCEAN,TEAL,WHITE,RUBBER,BLUE,WOOD,DARKWOOD,DIAMOND,INK,GOLD,AMBER,MINT,colorStart,shades}=InstrumentMesh;
function perforations(m,n,k,surface,rx,ry,mat=SATIN){
    const seg=16;
    for(let i=0;i<n;i++)for(let j=0;j<k;j++){
      const point=(v,t,d)=>{
        const a=v*TAU,c=cos(a),s=sin(a),r=.5/max(abs(c),abs(s));
        return surface((i+.5+c*(rx+(r-rx)*t))/n,(j+.5+s*(ry+(r-ry)*t))/k,d);
      };
      for(const d of [0,1])m.patch(1,seg,(t,v)=>point(v,t,d),mat,true,d?.88:1);
      m.patch(1,seg,(u,v)=>point(v,0,u),0,true,.65);
    }
  }
function tray(m,upper){
  // Sample a horseshoe arch by arc length. A separate annulus connects
  // the two surfaces at each perforation, so the holes are open in 3D.
  const half=PI*12.5,leg=25,total=half+leg;
  const arch=(s,r,z)=>{
    const a=min(abs(s)/25,PI/2),back=max(0,abs(s)-half);
    return [(r+back*.07)*sin(a)*sign(s),r*cos(a)-5-back,z];
  };
  const holes=(...args)=>perforations(m,...args);
  const thick=.86;
  const deck=r=>upper?11.7/(1+Math.exp((r-14)*.5)):.9*((r-25)/10)**2;
  const wallH=s=>14.8-3.4*Math.exp(-((s/4.1)**2))-2.5*(abs(s)/total)**4;
  const bottom=(s,r,d=0)=>arch(s,r,deck(r)-d*thick);
  const start=upper?11:15;
  const outer=35;
  holes(29,upper?6:5,(u,v,d)=>bottom((2*u-1)*total,start+(outer-start)*v,d),.24,.25);
  if(upper){
    // Vault: the curved part and two sides meet the same posterior edge.
    for(let k=0;k<2;k++)holes(k?14:7,1,(u,v,d)=>bottom((2*u-1)*half,3+4*k+v*4,d),.22,.24);
    m.patch(3,36,(u,v)=>bottom((2*v-1)*half,.001+2.999*u),SATIN,false);
    m.patch(3,36,(u,v)=>bottom((2*v-1)*half,.001+2.999*u,1),SATIN,false);
    holes(5,6,(u,v,d)=>{
      const x=(u*2-1)*11;return [x*(1+v*leg*.07/11),-5-leg*v,deck(abs(x))-d*thick];
    },.23,.23);
    m.bend(Array.from({length:30},(_,i)=>[12.75*(i/14.5-1),-30,deck(11*abs(i/14.5-1))-.38,.50]),Y);
  }
  for(const r of upper?[outer]:[outer,start]){
    const dir=r===outer?1:-1;
    const wall=(s,v,d)=>arch(s,r+dir*(v*2.1+thick*d),deck(r)+v*(wallH(s)-(dir===1?0:2))-.4*d);
    holes(29,3,(u,v,d)=>wall((2*u-1)*total,v,d),.24,.225);
    for(const v of [0,1])m.bend(Array.from({length:95},(_,i)=>[...wall(total*(i/47-1),v,.46),v?.92:.77]),Z,0,1,12);
    for(const s of [-total,total])m.rod(wall(s,0,.5),wall(s,1,.5),.56);
  }
  for(const s of [-total,total])m.bend(Array.from({length:24},(_,i)=>[...bottom(s,start+(outer-start)*i/23,.5),.5]),Y,0,1,12);
  m.loft([0,0,0],Y,X,[[24,7,.6,0,.43],[32,7,.68,0,1.6],[36,7.1,.69,0,3.5],[40,8.8,.7,0,4.4],[50,10,.72,0,4.3],[54,9,.68,0,4.12],[58,6,.62,0,4],[60,3.6,.58,0,4],[60.5,1,.45,0,4]],0,.36);
  for(const x of [-4,4])m.rod([x,28,-1.6],[x,28,.6],1.35);
  for(let i=0;i<5;i++)m.rod([-5.7,42+2.4*i,-3.54],[5.7,42+2.4*i,-3.54],.27,SATIN,12);
  return m.finish([upper?[-8,-10,11.5]:[-14,-15,11.8],[37,0,14],[0,48,-3.5]],upper?[0,-6,6]:[0,3,5],54,[34,-11,-59],[-84,1,-15],[-29,14,-22]);
}
function bowl(m){
  m.loft(O,Z,X,[[0,30],[.45,31],[1,32],[5,32],[5.6,30],[7,29],[9,31],[12,35],[17,39.5],[23,43.1],[30,45.6],
    [40,48.4],[50,50.1],[60,51.5],[62,52.4],[62.4,53.3],[63,53.9],[64,54],[65.2,53.6],[65.8,52.6],[66,51.1],[65.8,50],
    [65.4,49.5],[64.7,49],[62,48.8],[50,47.2],[40,45.4],[30,42.8],[24,40],[18,36],[14,31],[11.5,24],[10,15],[9.5,7],[9.5,.01]],RUBBER,1,80,0,u=>u<.68?1:1-(u-.68)*.84);
  return m.finish([[-48,-19,65],[18,27,16],[16,-26,3]],[0,-32,54],72,[-58,-8,-4],[-90,0,0],[-44,0,0]);
}
function mixing(m){
  m.loft(O,X,Y,[[-86,.2,.18],[-85,5,.35],[-83,9,.55],[-80,11.2,.58],[-75,12.5,.6],[-58,12.8,.62],[-26,11.5,.7],[-16,11,.74],[-9,8.8,.9],[-5,6.3,1.25],[0,4.8,1.6],[13,4.3,1.75]],SATIN,.38);
  m.loft(O,X,Y,[[3,5.8,4],[5,7,5],[20,7.8,5.7],[48,8.7,6.4],[74,9.6,6.8],[83,9.4,6.7],[87,8,5.8],[89,4,3.4],[89.4,.4,.35]],WOOD,.66);
  m.loft(O,X,Y,[[2,6,4],[3,7.3,5.45],[10,7.6,5.55],[11,7.2,5.4]],0,.65);
  for(const [x,h] of [[23,5.92],[72,6.98]])m.rod([x,0,-h],[x,0,h],2.9);
  for(const s of [-1,1])m.bend([[10,7.5*s,0,.77],[49,8.55*s,0,.77],[79,9.4*s,0,.77],[85,8.7*s,0,.75]],Z,SATIN);
  return m.finish([[-62,-4,.65],[-7,0,1],[48,1,6]],[-53,0,0],86,[31,-9,21],[-84,0,0],[20,-15,5]);
}
function dispenser(m){
  // Twin cartridges feed a single conical static mixer.
  for(const s of [-1,1]){
    const z=s*11.3;
    m.rod([-32,12,z],[58,12,z],10.9,WHITE);
    m.rod([53,12,z],[62,12,z],9,SLATE);
    m.rod([61,12,z],[117,12,z],5.1,SATIN);
    m.rod([-38,12,z*.72],[-30,12,z],4.8,TEAL);
    for(const x of [-28,51])m.rod([x,12,z],[x+2.5,12,z],11.35,MINT);
    for(let i=0;i<8;i++)m.box([-18+i*8,13,z+s*10.8],.83,i%2?3.4:6,.5,OCEAN,.08);
  }
  m.box([117,12,0],8,17,39,SLATE,2);
  m.box([56,12,0],7,28,48,TEAL,2);
  m.box([72,8,0],25,37,46,OCEAN,4);
  m.box([76,26,0],17,5,28,SLATE);
  m.bar([71,0,0],[96,-84,0],29,35,SLATE,Z,4,.5);
  m.bar([76,-10,0],[95,-80,0],28,27,OCEAN,Z,4,.55);
  m.bar([52,-5,0],[45,-26,0],18,12,TEAL,Z,1.4);
  m.bend([[46,-23,0,8.9,5.7],[41,-34,0,9,5.2],[35,-50,0,9,4.7],[30,-59,0,9,4.9],[25,-63,0,8.1,3.6]],Z,TEAL,.55);
  m.box([52,-4,0],25,12,22,SLATE);
  m.rod([72,8,-24],[72,8,24],5);
  m.box([-33,12,0],5,20,36,MINT);
  m.rod([-49,12,0],[-36,12,0],11.4,TEAL);
  for(let i=0;i<14;i++){
    const a=i*TAU/14;m.rod([-48,12+cos(a)*11.5,sin(a)*11.5],[-38,12+cos(a)*11.5,sin(a)*11.5],.76,MINT,10);
  }
  m.loft([0,12,0],X,Y,[[-115,1.7],[-111,2.4],[-105,2.6],[-103,4.2],[-59,5.2],[-54,7.5],[-47,7.5]],MINT);
  for(let i=0;i<9;i++)m.rod([-102+i*5,12,0],[-100+i*5,12,0],4.34+.11*i,TEAL,20);
  m.bend([[-112,12,0,2.2],[-117,12,0,2.3],[-120,11,0,2.25],[-122,9,0,2.2],[-128,0,0,1.55]],Z,AMBER);
  return m.finish([[-74,12,4],[12,15,22],[82,-53,15]],[-81,12,3],114,[27,22,11],[80,0,0],[34,14,5]);
}
function bur(m,id){
  const profiles={
    'bur-cylinder':[[0,.927],[.035,.96],[.09,.962],[7.94,.962],[8.06,.94],[8.13,.78]],
    'bur-round':[[0,.05],[.06,.28],[.22,.51],[.47,.68],[.7,.72],[2,.77],[7.8,1.09],[8,1.07],[8.13,.83]],
    'bur-flat':[[0,.71],[.03,.74],[.08,.75],[2,.83],[7.8,1.09],[8,1.07],[8.13,.83]],
    'bur-ball':[[0,.03],[.04,.27],[.18,.54],[.42,.77],[.69,.879],[.9,.90],[1.2,.85],[1.45,.71],[1.65,.5],[1.72,.4]],
    'bur-wheel':[[0,.33],[.06,.98],[.19,1.75],[.33,2.06],[.54,2.22],[.76,2.26],[1,2.19],[1.2,1.98],[1.34,1.57],[1.46,.62]],
    'bur-flame':[[0,.055],[.45,.35],[1,.71],[2,1.24],[2.65,1.42],[3.15,1.45],[3.65,1.39],[4.14,1.18],[4.48,.86],[4.7,.54]]
  };
  const profile=profiles[id],len=profile.at(-1)[0],slim=id==='bur-ball'||id==='bur-wheel',offset=slim?5.1:len+.9;
  m.loft(O,X,Y,profile,DIAMOND,1,56);
  m.loft(O,X,Y,[[len-.12,slim?.37:.53],[len+.16,slim?.37:.56],[offset-.26,.72],[offset,.8],[19.8,.8],[19.97,.73],[20,.52]]);
  m.rod([offset,0,0],[offset+.79,0,0],.829,BLUE,40);
  const w=id==='bur-wheel'?2.26:id==='bur-flame'?1.45:.8;
  return m.finish([[len*.47,0,w],[slim?3.1:len+.31,0,.6],[16.4,0,.8]],[len*.44,0,0],max(w*3.7,len*1.28,4.5),[22,19,21],[0,53,0],[0,id==='bur-wheel'?30:17,8]);
}
function hand(m,packer){
  m.rod([-46,0,0],[46,0,0],4.25,0,48,77);
  for(const s of [-1,1]){
    const dir=[s,0,0];
    m.loft(O,dir,Y,[[44,4],[44.5,4.42],[46.5,4.42],[47,4],[49,3.95],[51,3.5],[53,2.35],[55,1.8],[58,1.72]]);
    m.rod([s*47,0,0],[s*48.2,0,0],4.03,packer?TEAL:BLUE);
    if(packer){
      const tt=s<0?1:.62;
      m.bend([[56,0,1.8],[61,0,1.5],[64,1,1.2],[68,4*tt,1.02],[71,5*tt,.91],[72,5*tt,.83],[73,4.7*tt,.78],[74,3.8*tt,.68],[75,2*tt,.56],[76,0,.44],[76.6,-1.8,.38],[76.9,-3.5,.38]].map(([x,y,r])=>[x*s,s*y,0,r]),Z);
      m.loft([76.8*s,-2.9*s,0],[.18*s,-s,0],[s,.18*s,0],[[0,.38,.37],[1,.54,.3],[2.3,.85,.24],[2.75,.91,.24],[2.99,.68,.23]],SATIN,.6);
    }else{
      const w=s<0?4.4:3;
      m.loft(O,dir,Y,[[56,1.48,1.4],[58,1.82,1.14],[61,2.4,.65],[64,w*.87,.43],[69,w,.38],[82,w,.36],[84,w*.9,.35],[85.5,w*.62,.26],[86,.2,.18]],SATIN,.45);
    }
  }
  return packer?m.finish([[-77,5.4,0],[-64,-1,1],[24,0,4]],[-74.8,0,0],18,[14,8,21],[75,0,0],[19,-16,9]):
    m.finish([[-78,1,.45],[0,0,4],[78,0,.38]],[-71.5,0,0],39,[28,11,21],[81,0,0],[23,-12,6]);
}
function shade(m){
  m.bar([-95,0,0],[95,0,0],29,20,SLATE,Y,3,.39);
  m.bar([-93,0,2],[93,0,2],24,19,WHITE,Y,2.8,.36);
  m.box([0,-5,11.2],152,3,1.1,SATIN);
  const arm=i=>(i-7.5)*11+(i>=5?2.3:0)+(i>=9?2.3:0)+(i>=13?2.3:0)-3.45;
  for(let i=0;i<16;i++){
    const x=arm(i);
    m.box([x,14,1],9,4.5,8,INK,.6);
    m.bar([x,13,1],[x,35,1],7,2.6,SATIN,X,.7);
    m.box([x,19,2],7.6,5.5,1.9,GOLD,.5);
    m.rod([x,24,1],[x,31,1],2.18);
    // Anatomical crown silhouette with a short, rounded incisal edge.
    m.loft([x,0,1],Y,X,[[27.5,.7,1],[28,2.3,2],[30,3.8,3.1],[34,4.52,3.44],[38,4.85,2.86,0,-.68],
      [41.8,4.97,2.21,0,-1.15],[42.8,4.6,1.9,0,-1.26],[43.35,3.2,1.32,0,-1.3],[43.58,.7,.38,0,-1.24]],colorStart+i,.69,26,0,u=>.9+.18*u);
  }
  return m.finish([[-51,36,4],[16,21,3],[70,-4,11]],[0,31,1],75,[18,-14,7],[86,0,0],[11,-10,4]);
}
function holder(m){
  for(const s of [-1,1]){
    const path=[[79,0,.65,3.5,.8],[75,0,1.15,5,.85],[56,0,3.1,5.7,.97],[28,0,5.2,5.7,1.11],
      [10,0,5.8,5.1,1.16],[-2,0,5.2,4.6,1.22],[-15,0,3.3,3.6,1.39],[-22,-1,2.7,3.1,1.42],[-25,-2,2.5,3,1.5],
      [-27,-4,2.2,2.9,1.6],[-29,-8,2.1,2.55,1.6],[-32,-15,2.04,2.55,1.53],[-47,-51,2,2.45,1.52],[-48,-53,2,2.12,1.36],[-48.4,-54,2,1.52,1.24]];
    m.bend(path.map(([x,y,z,w,h])=>[x,y,z*s,h,w]),Z,SATIN,.29,28);
    for(let i=0;i<18;i++){
      const x=4+i*2.25,z=6.78-abs(x-10)*.044;
      m.rod([x,-4.13,s*z],[x,4.13,s*z],.36,0,10);
    }
    for(let i=0;i<12;i++){
      const x=-31-i*1.36,y=-13-i*3.24;
      m.rod([x+1.8,y-.74,.52*s],[x-1.8,y+.74,.52*s],.24,0,10);
    }
  }
  m.rod([73,0,-2.18],[73,0,2.18],2.35);
  return m.finish([[-43,-41,3.5],[-26,-4,3.2],[40,1,6]],[-39,-33,0],62,[52,-13,-7],[87,0,0],[49,13,-16]);
}
function hammer(m){
  m.rod([-65,0,0],[83,0,0],2.85);
  m.rod([79,0,0],[85,0,0],10.3,0,40);
  m.rod([83,0,0],[86,0,0],7,SATIN);
  m.loft(O,X,Y,[[-9,7],[-8.5,9],[-7.5,10],[-3,10],[-1,9.5],[1,8.5],[4,7.9],[26,7.9],[29,8.5],[31,9.6],[33,10],[37,10],[38.5,9.4],[39,8]],0,1,40);
  m.rod([4,0,0],[26,0,0],8.15,0,48,24);
  for(const x of [-6,34,-58])m.rod([x,0,0],[x+2,0,0],x===-58?5.1:10.14,BLUE);
  m.rod([-64,0,0],[-49,0,0],5,0,32,17);
  m.bend([[-63,0,0,2.5],[-71,0,0,2.35],[-76,-.6,0,2],[-80,-2.8,0,1.88],[-83,-7,0,1.71],[-84,-12,0,1.6],[-84,-15,0,1.7],[-82,-17,0,1.84,1.4],[-79,-17,0,2.1,1.15],[-75,-16,0,2.45,.38]],Z);
  return m.finish([[-79,-17,0],[-33,0,2.85],[14,2,8]],[-76,-8,0],34,[18,-10,18],[80,0,0],[19,15,12]);
}
function knife(m){
  m.loft(O,X,Y,[[-47,3.7,3.4],[-45,5.4,4.92],[-39,6.1,5.2],[-17,6.44,5.8],[5,6.7,5.9],[25,6.36,5.7],[42,5.8,5],[46,4.3,4.1]],DARKWOOD,.75);
  for(const s of [-1,1]){
    m.rod([44*s,0,0],[50*s,0,0],4.9,GOLD);
    m.rod([46*s,0,0],[47*s,0,0],5.03);
  }
  m.loft(O,X,Y,[[-92,.12,.1,-6.2],[-90,1.1,.35,-5.6],[-86,3.14,.46,-4.1],[-81,5,.52,-2.35],[-74,6.54,.67,-1],[-66,6.95,.79,-.43],[-61,6.81,.87,-.28],[-57,5.72,.93,-.13],[-53,2.62,1.36],[-49,2.5,2]],SATIN,.84);
  m.loft(O,X,Y,[[49,1.89],[60,1.73],[64,2.24,1.3],[69,4.5,.76,0,.65],[77,5.25,.68,0,1.64],[84,4.93,.62,0,2.43],[86,3.7,.53,0,2.7],[87,1.72,.49,0,2.86]],SATIN,.51);
  return m.finish([[-74,1,.7],[4,0,5.7],[76,1,2]],[-72,-1,0],51,[23,11,22],[86,0,0],[12,-6,8]);
}
function surveyor(m){
  m.box([0,0,0],146,11,90,SLATE,3.1);
  m.box([0,6,0],140,5,84,SATIN,1.5);
  for(const x of [-60,60])for(const z of [-32,32])m.rod([x,-8,z],[x,-4,z],6,INK);
  const column=(x,a,b,r,mat=0,z=0)=>m.rod([x,a,z],[x,b,z],r,mat,36);
  column(-54,8,14,14,SLATE);column(-54,13,20,9);column(-54,18,133,5.9);
  column(-54,101,123,9,OCEAN);column(-54,124,130,7.2);
  m.bar([-54,113,0],[-3,113,-17],10,16,OCEAN);
  m.bar([-3,113,-17],[40,113,0],10,16,OCEAN);
  column(-3,105,120,9,SATIN,-17);
  column(-3,120,123,5,SLATE,-17);
  column(40,100,122,8.5,SLATE);
  column(40,89,137,3.9);column(40,86,98,4.5,SATIN);column(40,63,88,1.25);column(40,136,140,5.7,TEAL);
  m.rod([40,111,5],[40,111,14],3.45);
  m.rod([40,111,12],[40,111,16],5.9,TEAL);
  column(35,8,13,24,OCEAN);column(35,13,26,9);
  m.ball([35,26,0],11,11,11,SLATE);
  column(35,30,38,14);column(35,37,44,30,OCEAN);column(35,43,46,29.5,WHITE);
  for(let i=0;i<3;i++){
    const p=[35+cos(i*TAU/3)*24,47,sin(i*TAU/3)*24];
    m.box(p,8,11,10,SATIN);
    m.rod(add(p,Y,5),add(p,Y,8),3.7,SLATE,20);
  }
  m.rod([35,25,7],[35,25,25],2.4);
  m.rod([35,25,22],[35,25,30],5.8,TEAL);
  return m.finish([[40,74,1],[-12,114,-11],[48,43,16]],[36,74,0],76,[19,-23,-2],[0,81,0],[13,-21,0]);
}
// Flat cut-out sheet, with two faces and a rolled edge.
function plate(m,outline,t,mat){
  const pts=[];
  for(let i=0,n=outline.length;i<n;i++){
    const [a,b,c,d]=[-1,0,1,2].map(j=>outline[(i+j+n)%n]);
    for(let k=0;k<5;k++){
      const u=k/5;
      pts.push(b.map((x,j)=>x+.5*u*((c[j]-a[j])+u*(2*a[j]-5*x+4*c[j]-d[j]+u*(3*(x-c[j])+d[j]-a[j])))));
    }
  }
  const area=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);
  if(pts.reduce((v,p,i)=>v+area(O,p,pts[(i+1)%pts.length]),0)<0)pts.reverse();
  const indices=pts.map((_,i)=>i);
  const first=m.v.length/9;
  for(const z of [t/2,-t/2])for(const p of pts)m.point([...p,z],Z,mat);
  while(indices.length>2){
    const n=indices.length;
    const i=indices.findIndex((b,j)=>{
      const a=indices[(j+n-1)%n],c=indices[(j+1)%n];
      const [p,q,r]=[a,b,c].map(k=>pts[k]);
      return area(p,q,r)>0&&!indices.some(h=>h!==a&&h!==b&&h!==c&&area(p,q,pts[h])>=0&&area(q,r,pts[h])>=0&&area(r,p,pts[h])>=0);
    });
    if(i<0)throw Error('Self-intersecting plate');
    for(const offset of [first,first+pts.length])m.f.push(...[-1,0,1].map(k=>indices[(i+n+k)%n]+offset));
    indices.splice(i,1);
  }
  m.bend([...pts,pts[0]].map(([x,y])=>[x,y,0,t/2,t/2]),Z,SATIN,1,10,false);
}
function plane(m){
  const right=[[8,9],[16,24],[21,29],[26,27],[28,19],[26,11],[18,-3],[12,-18],[14,-25],[21,-27],[33,-22],
    [45,-7],[55,13],[63,33],[70,39],[78,38],[82,31],[80,18],[69,-32],[65,-45],[60,-48],[45,-48]];
  plate(m,[[0,5],...right,[0,-48],...right.slice().reverse().map(([x,y])=>[-x,y])],2.4,SATIN);
  return m.finish([[0,-8,1.2],[65,10,1.2],[-42,-44,1.2]],[0,-2,0],89,[-34,-13,-8],[-84,0,0],[-31,8,3]);
}
function willis(m){
  m.box([0,0,0],121,14,3.5,SATIN);
  m.box([57,12,0],5,36,12,SATIN);
  m.box([57,31,0],6.4,7,14,TEAL);
  m.box([-15,0,0],14,19,10,SLATE);
  m.box([-17,22,0],4,56,12,SATIN);
  m.box([-17,49,0],6,9,18,TEAL);
  m.rod([-15,0,4],[-15,0,9],4.27);
  for(let i=0;i<=100;i++){
    const x=54-i;
    m.box([x,i%10===0?2:i%5===0?3.3:4.74,1.76],i%10===0?.46:.29,i%10===0?9:i%5===0?6:3,.13,INK,.04);
  }
  for(let i=0;i<=10;i++)m.rod([54-i*10,-4.4,1.71],[54-i*10,-4.4,1.96],.78,BLUE,16);
  return m.finish([[-17,35,5.9],[12,2,1.7],[57,27,6]],[-7,7,0],72,[20,12,-8],[72,0,0],[14,20,4]);
}
function bow(m){
  // The outer ends carry inward-facing ear pieces. The fork sits on a
  // separate plane below the main bow and is supported by a transfer arm.
  for(const s of [-1,1]){
    m.bend([[0,-60,0,6,5],[62*s,-60,0,6,5],[73*s,-58,0,6,5],[78*s,-53,0,6,5],[80*s,-45,0,6,5],[80*s,56,0,6,5]],Z,OCEAN,.33);
    m.box([s*80,50,0],17,32,18,SLATE,1.3);
    m.rod([s*98,54,0],[s*56,54,0],3.8);
    m.rod([s*98,54,0],[s*93,54,0],6,TEAL);
    m.rod([s*61,54,0],[s*55,54,0],7,WHITE);
    m.ball([s*54,54,0],6,6.7,6.7,WHITE);
    m.rod([s*80,43,7],[s*80,43,15],5,TEAL);
    m.box([s*44,-60,0],18,13,14,SATIN);
    m.rod([s*45,-60,6],[s*45,-60,12],4.5);
  }
  const forkStart=m.v.length;
  const right=[[10,-5],[18,9],[22,18],[26,21],[31,17],[30,4],[26,-11],[17,-21]];
  plate(m,[[0,-9],...right,[0,-25],...right.slice().reverse().map(([x,y])=>[-x,y])],3.3,SATIN);
  for(let j=forkStart+2;j<m.v.length;j+=9)m.v[j]-=17;
  m.rod([-9,-21,-17],[-9,-89,-17],3.46);
  m.box([-9,-72,-17],18,15,14,SLATE);
  m.rod([-9,-72,-32],[-9,-72,13],3.3);
  m.box([-9,-62,0],15,26,13,SLATE);
  m.rod([-9,-72,6],[-9,-72,14],5.33,TEAL);
  m.rod([-9,-72,-17],[-27,-72,-17],3.6);
  m.rod([-28,-72,-17],[-23,-72,-17],6,TEAL);
  return m.finish([[-2,-18,-15],[80,1,6],[-55,54,5]],[0,-31,-11],102,[-41,12,-16],[-80,0,-8],[-28,11,-12]);
}
function articulator(m){
  for(const y of [0,97]){
    const upper=y===97,s=upper?-1:1;
    m.bar([-60,y,-36],[60,y,-36],14,27,OCEAN,Y,2);
    m.bar([0,y,-38],[0,y,66],37,14,OCEAN,X,2);
    m.rod([0,y+6*s,9],[0,y+13*s,9],27,SATIN,42);
    m.rod([0,y+12*s,9],[0,y+15*s,9],23,WHITE,42);
    m.rod([0,y-5*s,9],[0,y-12*s,9],11,SLATE);
  }
  for(const s of [-1,1]){
    const x=49*s;
    for(const z of [-41,-31])m.rod([x,2,z],[x,80,z],4.3,0,28);
    m.box([x,5,-36],18,17,22,SLATE);
    m.box([x,88,-36],20,22,29,OCEAN);
    m.rod([x,-14,-36],[x,-5,-36],9,INK);
    m.rod([35*s,79,-36],[63*s,79,-36],19,SLATE,48);
    m.rod([63*s,79,-36],[65*s,79,-36],17,SATIN,48);
    m.rod([65*s,79,-36],[70*s,79,-36],6,TEAL);
    m.rod([66*s,74,-49],[66*s,84,-23],1.53,SLATE,18);
    for(let i=0;i<=10;i++){
      const a=-.96+i*.19;
      m.rod([65*s,79+13*cos(a),-36+13*sin(a)],[65*s,79+16*cos(a),-36+16*sin(a)],.48,INK,10);
    }
    m.rod([x,100,-36],[x,110,-36],5);
    m.rod([x,107,-36],[x,111,-36],7,TEAL);
  }
  m.box([0,-9,56],30,9,24,INK);
  m.box([0,7,56],29,10,24,SLATE);
  m.box([0,14,56],28,4,23,SATIN);
  m.rod([0,16,56],[0,119,56],2.86);
  m.rod([0,116,56],[0,122,56],4.13,TEAL);
  m.rod([0,97,56],[0,97,74],3.5);
  m.rod([0,97,69],[0,97,75],5,SLATE);
  for(let i=0;i<8;i++)m.rod([0,55+i*4,56],[0,55.7+i*4,56],2.9,INK,16);
  return m.finish([[65,81,-32],[0,104,9],[0,57,58]],[48,79,-36],61,[16,-49,12],[0,-90,0],[14,-68,0]);
}
function scissors(m){
  hinge(m,3.55,2.25);
  for(const s of [-1,1]){
    m.bend([[0,0,s*.98,1.01,3.6],[7,1.3*s,s,1.18,3.3],[11,2*s,.6*s,1.39,2.1],
      [16,2.9*s,0,1.45,1.61],[55,6*s,0,1.93,1.77],[68,6.3*s,0,2.4,1.9],[73,6*s,0,2.45,1.85]],Z,0,.39);
    m.bend(pathOf(68,u=>[82+13.2*cos(TAU*u),s*(14.2+11.3*sin(TAU*u)),0,2.63,1.68]),Z,0,.62,20,false);
    // Curved blades, ground bevel along each cutting edge.
    const edge=(u,v)=>[-.4-u*25,s*(u*5.75+v*(4.3-4.13*u)),3.5*u**2+s*(.08+v*(1.83-1.51*u))];
    m.patch(24,3,edge,SATIN,false);
    m.patch(24,2,(u,v)=>{const p=edge(u,v);p[2]=3.5*u**2;return p},0,false);
    m.patch(24,3,(u,v)=>{const p=edge(u,1);p[2]=3.5*u**2+s*v*(1.91-1.51*u);return p},0,false);
    m.bend(pathOf(20,u=>[...edge(u,0),.14]),Z,0);
  }
  return m.finish([[-17,5,2],[0,0,2],[85,-25,0]],[-13,0,1],41,[22,11,16],[76,-10,0],[29,16,8]);
}
function crownPliers(m,id,bent){
  const contour=id==='contour-pliers',trial=id==='trial-remover';
  hinge(m,trial?6.5:5.6,4.25);
  for(const s of [-1,1]){
    const arm=(trial?(s>0?
      [[0,0,4.5],[12,3,3.3],[48,10,3.1],[75,13,3.8],[91,12.8,4.2],[101,12,3.65],[106,11.7,2],[107,11.7,.5]]:
      [[0,0,4.3],[12,3,3.1],[47,5,3.2],[75,5.6,3.5],[97,5.6,3.45],[106,5.6,2.5],[108,5.6,.4]]):
      [[0,0,4.6],[10,2.9,3.3],[18,6.2,2.9],[40,15.5,3.1],[56,21,3.45],[72,23.8,3.7],[85,23.8,3.8],[95,22.1,3.2],[102,20,1.7],[104,19,.45]]);
    m.bend(arm.map(([x,y,r])=>[x,y*s,0,min(4.2,r+.93),r]),Z,0,.62);
    if(trial){
      if(s<0)m.loft([0,-5.6,0],X,Y,[[42,3.36,4.03],[60,3.65,4.28],[84,3.75,4.29],[100,3.61,4.24],[104,3.31,4.08]],0,.61,44,40);
      // Rotate the entire padded jaw assembly about the hinge for the mandibular type.
      const a=bent?1.19:0,dir=[-sin(a)*s,cos(a)*s,0],q=(x,y,z)=>[x*cos(a)-y*s*sin(a),x*sin(a)+y*s*cos(a),z];
      m.bend([[0,0,4.3],[-6,4,3.15],[-10,6.2,2.25],[-16,6.8,1.9],[-21,6.5,1.9]].map(([x,y,r])=>[...q(x,y,0),3.8,r]),Z,0,.38);
      m.bar(q(-21,6.5,-6),q(-21,6.5,6),4,5.8,0,dir,.52);
      m.bar(q(-21,3.9,-6.8),q(-21,3.9,6.8),3.25,7.2,INK,dir,.48);
      for(const z of [-3.6,3.6])m.rod(q(-21,7.8,z),q(-21,14,z),1.25,INK);
    }else if(contour){
      m.bend([[0,0,0,4.6,5],[-8,4.05*s,0,4,3.45],[-16,6.55*s,0,3.7,2.23],[-24,7.35*s,0,3.48,1.8],[-30,7*s,0,3.3,1.7],[-32.6,6.5*s,0,2.75,1.5]],Z,0,.54);
    }else{
      m.bend([[0,0,0,4.1,4.5],[-8,3*s,0,3.55,3.04],[-20,7*s,0,3.23,2.18],[-28,9*s,0,3,2.2],[-31,9*s,0,3.2,2.37],[-34,7.8*s,0,3.5,2.5],[-35.4,6.5*s,0,3.5,2.2]],Z,0,.45);
      m.box([-35.5,7*s,0],5.6,4,12,0,.7);
      m.box([-35.5,4.2*s,0],7.8,3.5,14.3,INK,.79);
      for(let j=-5;j<=5;j+=2)m.bar([-39,2.43*s,j],[-32,2.43*s,j],.42,.61,SLATE);
    }
  }
  if(contour){
    m.ball([-30.7,5.23,0],3.82,3.6,3.91);
    // A true concave dish facing the ball.
    m.loft([-30.7,0,0],Y,X,[[-8.5,2.52],[-7,3.64],[-4.7,4.61],[-3.6,4.82],[-3.33,4.74],[-3.28,4.21],[-3.6,3.9],[-4.75,3],[-5.41,1.72],[-5.74,.04]]);
    return m.finish([[-31,4.1,3],[-31,-4.3,2],[68,-22,4]],[-25,0,0],45,[21,14,16],[78,-14,0],[24,30,2]);
  }
  if(trial){
    m.rod([18,-.5,0],[18,17,0],1.25);
    for(let j=0;j<11;j++)m.rod([18,7+j*.71,0],[18,7.34+j*.71,0],1.45,SATIN,16);
    m.rod([18,15.6,0],[18,19,0],3.65,0,30,7);
    const tip=bent?[-8,-19,4]:[-21,4,4];
    return m.finish([tip,[18,18,2],[70,-6,4]],[0,bent?-5:2,0],bent?89:70,[18,14,12],[80,0,0],[24,10,0]);
  }
  return m.finish([[-36,4,5],[-29,-9,2],[69,23,4]],[-25,0,0],59,[26,18,15],[80,0,0],[22,21,2]);
}

// The two sizes of sectional trays have open perforations. Impression
// compound is omitted so the floor, walls and retention holes remain visible.
function sectionTray(m,quad,alt){
  const dir=quad&&alt?-1:1,mat=quad?OCEAN:TEAL;
  const at=(u,r,z)=>{
    const a=quad?min(u/.58,1)*1.43:(u-.5)*2.51;
    const leg=quad?max(u-.58,0)*62:0;
    return [dir*((22+r)*sin(a)+leg*.14),(22+r)*cos(a)-leg,z];
  };
  const n=quad?10:9;
  perforations(m,n,2,(u,v,d)=>at(u,18*v-9,-1.45*d),.212,.149,mat);
  for(const s of [-1,1]){
    const h=u=>(s>0?11.6:8.2)-3.5*(2*u-1)**6;
    perforations(m,n,1,(u,v,d)=>at(u,s*(8.47+d+.53*v),v*h(u)),.22,.255,mat);
    for(const top of [0,1]){
      m.bend(pathOf(52,u=>[...at(u,s*(9+.53*top),top?h(u):-.26),1.24]),Z,mat,.7,16);
    }
    for(const u of [0,1])m.rod(at(u,9*s,-.2),at(u,s*9.53,h(u)),.87,mat);
  }
  for(const u of [0,1])m.bar(at(u,-9,-.67),at(u,9,-.67),1.69,2,mat,Z);
  const h0=quad?[dir*6,26,-.34]:[0,27,-.32],h1=[quad?-14*dir:0,52,.3];
  m.bar(h0,h1,13,3.14,mat,X,1.3,.25);
  const inset=mix(h0,h1,.52);
  m.bar(add(inset,Z,1.65),add(mix(h0,h1,.88),Z,1.65),9,.42,mat,X,.18);
  return m.finish([[...at(quad?.92:.52,6,0)],at(quad?.37:.22,-3,0),h1],at(.51,0,2),quad?58:48,[-43,8,quad?-17:22],[-81,0,0],[-28,19,15]);
}
// Woven screens use separate fine strands. The full arch has two
// retaining walls above AND below the screen. The bite frame stays flat.
function screenTray(m,triple){
  const mat=triple?TEAL:AMBER;
  const at=(u,v,z)=>{
    if(!triple)return [5*sin(PI*u)+16*v-8,23-45*u,z];
    const a=(u-.5)*5.12,t=min(PI/2,abs(a)),r=16+19*v,b=max(0,abs(a)-t);
    return [sign(a)*(r*sin(t)+b*3),r*cos(t)-24*b,z];
  };
  const n=triple?78:32;
  for(let i=0;i<=n;i++)m.rod(at(i/n,0,0),at(i/n,1,0),.19,WHITE,6);
  for(let i=1;i<=12;i++)m.bend(pathOf(triple?58:24,u=>[...at(u,i/13,.1),.185]),Z,WHITE,1,6);
  if(triple){
    for(const v of [0,1]){
      // Round posts connect the two retention rims on each side.
      const h=(u,s)=>s*(8-2.7*(2*u-1)**8);
      for(const s of [-1,1])m.bend(pathOf(96,u=>[...at(u,v,h(u,s)),1.19,1.03]),Z,mat,.66,16);
      m.bend(pathOf(96,u=>[...at(u,v,0),1.5,1.13]),Z,mat,.53,16);
      const count=v?25:18;
      for(let i=0;i<=count;i++){
        const u=i/count;
        m.bar(at(u,v,h(u,-1)),at(u,v,h(u,1)),2.47,2.5,mat,Y,.48,.61);
      }
    }
    for(const u of [0,1])m.rod(at(u,0,0),at(u,1,0),1.02,mat);
    m.loft(O,Y,X,[[33,7,1.9],[38,7,1.89],[42,5,1.66],[48,5,1.78],[55,8,1.91],[58,8.1,2],[62,6,1.95],[64,2,1.9]],mat,.57);
    m.ball([0,56,1.8],4.5,4.5,.37,MINT);
    return m.finish([[24,-9,.2],[-33,3,8],[0,54,1]],[23,6,0],54,[-49,1,20],[-80,0,14],[-48,24,8]);
  }
  for(const p of [0,1])for(const v of [0,1])m.ball(at(p,v,0),1.16,1.16,.85,mat);
  for(const v of [0,1])m.bend(pathOf(28,u=>[...at(u,v,0),.86,1.12]),Z,mat,.5);
  for(const s of [-1,1]){
    const cap=(t,r)=>[8*r*cos(t*PI),s*(22.5+5.6*r*sin(t*PI)),0];
    m.bend(pathOf(28,t=>[...cap(t,1),.86,1.14]),Z,mat,.53);
    for(let j=1;j<5;j++)m.rod(cap(j/10,1),cap(1-j/10,1),.17,WHITE,6);
    for(let j=1;j<12;j++){const p=cap(Math.acos(2*j/12-1)/PI,1);m.rod(p,[p[0],22.5*s,0],.17,WHITE,6)}
  }
  m.loft([-7,20,0],[-.65,.76,0],X,[[0,2.9,1],[6,3.55,1.1],[18,5.5,1.16],[30,8.9,1.3],[34,9.8,1.39],[37,8.8,1.39],[38,6.8,1.32]],mat,.42);
  m.bar([-17,32,1.18],[-28,45,1.38],5,.32,mat,X,.1);
  return m.finish([[5,-4,.1],[0,-28,0],[-24,43,1]],[4,-13,0],43,[-28,15,48],[-72,0,24],[-23,17,56]);
}

function polishing(m){
  m.loft(O,X,Y,[[0,.1],[.27,.27],[1.5,.93],[3.6,1.72],[5,2.07],[6.31,2.21],[6.61,2.17],[6.66,2.02]],TEAL,1,60);
  m.loft(O,X,Y,[[6.61,1.34],[6.74,1.44],[7.08,1.39],[7.21,1.19],[7.3,.9],[20.75,.9],[20.8,.76],[21.64,.76],[21.7,.9],[22.62,.9],[22.79,.75]]);
  m.rod([7.3,0,0],[7.52,0,0],1.01,GOLD);
  return m.finish([[3,.26,1.2],[6.9,0,1.21],[17,0,.9]],[4.2,0,0],12.5,[22,19,21],[0,53,0],[0,9,8]);
}
function digitalInstrument(m,scan){
  if(scan){
    // Optical window on the broad face of the scanning wand.
    m.loft(O,X,Y,[[-92,6.9,3.4],[-90,9.6,4.8],[-84,10.8,6.5],[-66,10.9,6.8],[-53,9.6,6.95],[-38,9.9,7.31],[-33,11,8.8]],SATIN,.52);
    m.box([-77,0,6.45],24,16.7,1.91,INK,1.3);
    m.box([-77,0,7.45],20.2,12.7,.65,OCEAN,.5);
    m.ball([-72,0,7.83],4.96,4.96,.36,SLATE);
    m.ball([-72,0,8.11],3.85,3.85,.32,INK);
    m.ball([-73,1,8.41],1.6,1.6,.12,TEAL);
    m.box([-84,0,7.91],2.9,10,.44,MINT,.2);
    m.loft(O,X,Y,[[-36,10.5,8.74],[-33,11.4,9.1],[-27,12.5,11.2],[-19,15.4,14.1],[-10,16.1,14.9],[2,16.3,15.56]],SLATE,.74);
    m.loft(O,X,Y,[[-10,16.54,15.52],[-4,17.1,16.1],[14,17.4,16.3],[36,16,14.5],[61,14.25,13.2],[85,13,11.67],[99,10.8,10.27],[103,9.5,9.34],[104,8.42,8.22]],WHITE,.77);
    m.loft(O,X,Y,[[-12,16.43,15.41],[-10,16.67,15.68]],TEAL,.77);
    m.loft(O,X,Y,[[97,11.45,10.88],[100,11,10.33],[104,9.82,9.77],[106,6,6]],SLATE,.81);
    m.ball([20,0,15.81],15,6.2,1.52,SLATE);
    m.ball([17,0,16.71],10,4.74,1.62,SATIN);
    m.box([41,0,14.59],7.8,1.68,.84,TEAL);
    for(const y of [-1,1])m.bend([[31,16*y,0,.43],[59,14.56*y,0,.42],[86,12.9*y,0,.46],[97,11.32*y,0,.31]],Z,SATIN);
    return m.finish([[-74,0,8],[-46,-8,4],[64,8,11]],[-67,0,1],71,[-29,13,17],[-89,0,0],[-15,19,9]);
  }
  // Spectrophotometer: curved probe, circular optical aperture and a
  // schematic indicator panel on the bulky handle.
  m.bend([[-76,-18,0,3.36],[-70,-7,0,3.79],[-61,4,0,4.33],[-50,11,0,5.64],[-40,14,0,6.61],[-31,14,0,7.42],[-18,10,0,9.8],[0,2,0,13.4],[20,-8,0,15.4],[38,-16,0,17.41],[55,-20,0,19.22],[68,-21,0,18.36],[75,-21,0,15.44],[77,-21,0,11.61]],Z,WHITE,.92,48);
  const tip=[-77,-20,0],axis=[-.48,-.88,0];
  m.loft(tip,axis,X,[[-3.6,3.34],[-1.9,4.16],[1.5,4.22],[2.5,3.75]],SATIN);
  m.loft(tip,axis,X,[[2.4,3.51],[2.7,3.55],[3.69,3.46],[3.84,2.9]],SLATE);
  m.loft(tip,axis,X,[[3.8,2.22],[3.95,2.17]],TEAL);
  m.loft([-29,13.7,0],[.97,-.24,0],Z,[[-1,8.01],[1.4,8.54]],TEAL);
  m.ball([17,-6,14.5],6,4,1.45,OCEAN);
  m.ball([54,-20,17.21],19,13.1,4.4,SATIN);
  m.box([54,-20,20.7],25,15,2.67,INK,1.12);
  for(let i=0;i<3;i++)m.box([47+i*4,-23+i*1.25,22.15],2.03,3.8+i*2.5,.44,MINT,.18);
  m.box([61,-20,22.1],5.6,9.1,.4,colorStart+1,.15);
  for(const x of [48,54,60])m.ball([x,-29,19.6],2.06,1.23,.9,SLATE);
  return m.finish([[...tip],[54,-20,22],[2,3,9]],[-65,-9,0],66,[18,16,7],[-80,-15,5],[17,48,4]);
}

function thicknessGauge(m){
  hinge(m,5.84,2.99);
  for(const s of [-1,1]){
    const jaw=[[0,0,1.49,5.1],[-7,4.5,1.2,3.84],[-13,9.25,.45,2.81],[-20,12.34,0,2.27],[-26,12.46,0,1.87],
      [-30,10.34,0,1.53],[-32.1,7.35,0,1.26],[-32.65,4.12,0,.87],[-32.65,1.27,0,.28]];
    m.bend(jaw.map(([x,y,z,r])=>[x,s*y,s*z,min(1.5,r),r]),Z,0,.48);
    const arm=[[0,0,1.47,4.86],[8,4.56,1.29,3.2],[20,7.86,1.22,2.81],[31,10.52,1.14,2.46],[39,12.42,1.01,2.27]];
    m.bend(arm.map(([x,y,z,w])=>[x,s*y,s*z,1.49,w]),Z,SATIN,.41);
  }
  m.bend(pathOf(38,u=>[10+u*23,-5.6+u*15.9+5.15*sin(u*PI),0,1.3,.61]),Z,SLATE,.43);
  const arc=(r,t,z)=>[r*cos(t),r*sin(t),z];
  for(const z of [-1.76,-.18])m.patch(2,60,(u,v)=>arc(39+11.8*u,-.45+v*.93,z),SATIN,false);
  for(const r of [39,50.8])m.patch(1,60,(u,v)=>arc(r,-.45+v*.93,-1.76+1.58*u),0,false);
  for(const t of [-.45,.48])m.patch(1,1,(u,v)=>arc(39+u*11.8,t,-1.76+1.58*v),0,false);
  for(let i=0;i<=40;i++){
    const a=-.415+.0215*i;
    m.rod(arc(i%5?47:44.6,a,-.09),arc(50,a,-.09),i%5?.136:.221,INK,10);
  }
  m.bend([[31,10.5,1.14,1.49,2.46],[40,12.72,1,1.16,2.06],[46,13.72,.69,.55,.87],[50,14,.42,.19,.21]],Z,0,.58);
  m.rod([40.32,-12.65,-1],[40.32,-12.65,.66],1.25,SLATE);
  return m.finish([[-32.65,1.27,0],[0,0,3],[47,-5,0]],[30,1,0],57,[16,-9,-14],[-63,13,7],[13,-6,-5]);
}
function crownSplitter(m,bent){
  m.loft(O,X,Y,[[-4,3,3],[-2,5,5],[6,7.58,6.58],[17,8.44,7.25],[43,8.44,7.25],[49,7.32,6.5],[51.46,4.7,4.29],[52,.35,.35]],SATIN,.62,44);
  for(let i=0;i<6;i++)m.loft(O,X,Y,[[14+i*4.22,8.5,7.36],[15.26+i*4.22,8.5,7.36]],0,.64,36);
  m.rod([-6,0,0],[-1.7,0,0],3.7,SLATE);
  m.loft(O,X,Y,[[-37,1.89],[-29,2.04],[-12,2.71],[-5,3.01]]);
  const blade=bent?[[-35,0,0,2.04,1.85],[-37,0,0,2.07,1.87],[-39,.85,0,2.15,1.86],[-40.1,3,0,2.23,1.78],[-40.1,9,0,2.54,1.34],[-40.1,13,0,2.69,.54],[-40.1,14.65,0,2.72,.28]]:
    [[-35,0,0,1.95,1.86],[-39,0,0,2.26,1.76],[-46,0,0,2.53,1.34],[-50,0,0,2.69,.54],[-51.6,0,0,2.72,.28]];
  m.bend(blade,Z,0,.39,36);
  return m.finish([bent?[-40,13,1.68]:[-50,0,1.72],bent?[-38,1,1.8]:[-21,0,2.2],[30,0,7.3]],
    bent?[-39,6,0]:[-45,0,0],bent?25:20,[25,17,12],[-61,18,7],[bent?27:57,21,7]);
}
function postInstrument(m,id,alt){
  const g=id==='gates',p=id==='peeso',polish=id==='onegloss';
  m.loft(O,X,Y,[[2,2.01],[4,2.77],[30,2.77],[30.14,2.04],[32,2.04],[32.1,2.77],[34.2,2.77],[34.74,2.28]]);
  if(polish){
    m.loft(O,X,Y,[[-7,3.01],[-5,3.06],[-4.7,2.26],[3,2.26]]);
    const profile=alt?[[-20,.01],[-20,7.15],[-19.72,7.46],[-6,4.2],[-5.96,2.04],[-5.96,.01]]:
      [[-11,.01],[-11.6,2.52],[-13,4.14],[-17,5.37],[-20,5.62],[-20,7.14],[-19.66,7.53],[-11,6.37],[-6.97,5.18],[-6.42,4.71],[-6.42,.01]];
    for(let i=1;i<profile.length;i++){
      const [x,r]=profile[i-1],[y,d]=profile[i];
      m.patch(2,64,(u,v)=>[x+(y-x)*u,(r+(d-r)*u)*cos(v*TAU),(r+(d-r)*u)*sin(v*TAU)],WHITE,true,alt||i>4?1:.58+.08*i);
    }
    return m.finish([[alt?-20:-17,0,alt?1.5:5.57],[-6,0,3],[15,0,2.77]],[-14,0,0],23,[20,32,19],[20,63,0],[18,54,-4]);
  }
  const tip=-37.9,neck=g?-27.5:p?-15:1.4;
  if(p||g){
    m.loft(O,X,Y,[[neck-1,1.02],[-4,1.02],[.6,1.53],[2.11,2.05]]);
    for(const i of [0,1,2])m.rod([18+2.83*i,0,0],[18.86+2.83*i,0,0],2.82,SLATE);
  }else{
    m.loft(O,X,Y,[[-1,2.03],[3.57,2.56],[4.23,2.68]]);
    m.rod([5,0,0],[8.1,0,0],2.91,BLUE);
  }
  m.patch(111,54,(u,v)=>{
    const a=TAU*(v+u*(g?.27:p?.73:.97)),flute=.5+.5*cos(TAU*v*3);
    const r=(g?2.21*pow(sin(PI*u),.73):p?2.05*min(1,u*9+.16,(1-u)*11+.39):
      min(1,u*19+.12)*(1.22+1.32*min(1,u*1.72)))*(1-.54*flute*flute);
    return [tip+u*(neck-tip),r*cos(a),r*sin(a)];
  },0,true,(u,v)=>.82-.18*cos(TAU*v*3));
  m.loft(O,X,Y,[[tip-1.32,.1],[tip-.32,.58],[tip+.93,.58]]);
  return m.finish([[g?-32.7:p?-29:-34,0,1.82],[p||g?-9:-10,0,p||g?1:2.37],[p||g?21:6,0,2.81]],
    [g?-33:p?-26:-23,0,0],g?16:p?29:36,[12,10,13],[70,9,0],[19,14,7]);
}
function plasterShears(m){
  hinge(m,6.46,3.18);
  for(const s of [-1,1]){
    m.bend([[0,0,1.48*s,1.73,5.73],[9,s*3.86,s*1.23,2.05,4.72],[15,s*8.2,0,2.44,3.88],[26,s*14.12,0,2.63,3.51],[41,s*18,0,2.88,3.28]],Z,0,.48);
    m.bend([[27,14.4*s,0,3,3.91],[29,14.91*s,0,4.18,5.08],[42,18.34*s,0,4.26,5.33],[64,21.21*s,0,4.39,5.63],[83,21.87*s,0,4.42,5.71],[94,19.88*s,0,4.11,5.35],[98,17.86*s,0,3.5,4.58],[99,17.36*s,0,1.87,2.75]],Z,OCEAN,.7);
    const edge=(u,v)=>[-u*29.8,s*(u*(14.4-9.6*u)+v*(6.05+4.45*sin(PI*u)-5.37*u)),s*(.08+min(v*3,1)*(2.9-1.3*u))];
    for(const z of [0,1])m.patch(33,6,(u,v)=>{const p=edge(u,v);p[2]*=z;return p},z?0:SATIN,false);
    m.patch(33,2,(u,v)=>{const p=edge(u,1);p[2]*=v;return p},0,false);
    m.bend(pathOf(24,u=>[...edge(u,0),.23]),Z,SATIN);
  }
  return m.finish([[-18,8,2.1],[0,0,3.23],[69,-20,4.08]],[-14,0,0],48,[16,11,14],[76,-14,6],[25,9,11]);
}

function make(item){
  const m=new Mesh(),id=item.id;
  switch(id){
    case 'thickness-gauge':return thicknessGauge(m);
    case 'splitter-straight':case 'splitter-angled':return crownSplitter(m,id==='splitter-angled');
    case 'post-drill':case 'gates':case 'peeso':case 'onegloss':return postInstrument(m,id,item.alt);
    case 'plaster-shears':return plasterShears(m);
    case 'crown-scissors':return scissors(m);
    case 'contour-pliers':case 'temp-forceps':case 'trial-remover':return crownPliers(m,id,item.alt);
    case 'tray-anterior':case 'tray-quadrant':return sectionTray(m,id==='tray-quadrant',item.alt);
    case 'tray-triple':case 'tray-bite':return screenTray(m,id==='tray-triple');
    case 'polish-point':return polishing(m);
    case 'scanner':case 'shade-meter':return digitalInstrument(m,id==='scanner');
  }
  if(id.startsWith('tray-'))return tray(m,id==='tray-upper');
  if(id.startsWith('bur-'))return bur(m,id);
  switch(id){
    case 'mix-bowl':return bowl(m);
    case 'mix-spatula':return mixing(m);
    case 'dispenser':return dispenser(m);
    case 'cord-packer':case 'cement-spatula':return hand(m,id==='cord-packer');
    case 'shade-guide':return shade(m);
    case 'paper-holder':return holder(m);
    case 'crown-remover':return hammer(m);
    case 'wax-knife':return knife(m);
    case 'surveyor':return surveyor(m);
    case 'fox-plane':return plane(m);
    case 'willis':return willis(m);
    case 'facebow':return bow(m);
    case 'articulator':return articulator(m);
    default:throw Error('Missing model '+id);
  }
}
window.Prostho={make};
})();
