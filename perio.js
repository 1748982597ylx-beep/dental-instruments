/* Original, non-dimensional teaching models. Slender blades, marks and
   tip profiles have extra relief for the working-end view on small screens. */
(() => {
'use strict';
const {PI,sin,cos,sqrt,abs,hypot}=Math;
const {Mesh,X,Y,Z,O,add,sub,norm,mix,cross,TAU,pathOf,SATIN,SLATE,OCEAN,TEAL,WHITE,BLUE,INK,GOLD,AMBER,MINT,DIAMOND,colorStart}=InstrumentMesh;
const both=[-1,1];
const rot=(p,s)=>[p[0]*s,p[1]*s,p[2]];
function finish(m,parts,focus,span,detail=[28,-18,-21],iso=[21,12,-16],side=[-85,5,0]){
  return m.finish(parts,focus,span,iso,side,detail,[0,0,0]);
}
function handle(m,band,dual=true){
  m.rod([-28,0,0],[28,0,0],3.45,0,42);
  for(const s of both){
    if(s>0&&!dual){
      m.loft(O,X,Y,[[26,3.4],[35,3.4],[38,2.8],[39,.6]],0);
      continue;
    }
    const dir=[s,0,0];
    m.loft(O,dir,Y,[[10,3.45],[11,3.83],[29.5,3.83],[31,3.45]],0,1,40,25);
    m.loft(O,dir,Y,[[30,3.62],[31,3.5],[33,3.42],[34,2.8],[36,1.65],[38,1.43],[39,1.1]]);
    for(const x of [10.7,29.4,33.2])m.rod([s*x,0,0],[s*(x+.32),0,0],x===33.2?3.45:3.85,SLATE);
    m.rod([s*30.4,0,0],[s*32.6,0,0],3.68,band);
    m.rod([s*35.5,0,0],[s*36,0,0],1.99,SATIN);
  }
}
// The first section starts in the ferrule. The final line sets the axis
// against which the blade face is tilted.
function neck(m,s,pts,r=.76){
  const a=pts.map(p=>rot(p,s)),i=a.length-1;
  const path=[[38*s,0,0,1.14]];
  for(let j=0;j<i;j++){
    const p=a[j],u=mix(p,j?a[j-1]:path[0],.15),v=mix(p,a[j+1],.15),rad=r+(1.04-r)*(1-j/i);
    for(let k=0;k<=4;k++)path.push([...mix(mix(u,p,k/4),mix(p,v,k/4),k/4),rad]);
  }
  m.bend([...path,[...a[i],r]],Z,0,1,28);
  return [a[i],norm(sub(a[i],a[i-1]))];
}
function probe(m,id){
  handle(m,id==='unc15'?BLUE:id==='williams'?SLATE:TEAL,false);
  const unc=id==='unc15',cpi=id==='cpi-probe',len=unc?15:cpi?11.5:10;
  const [end]=neck(m,-1,[[46,0,0],[52,-3,0]],.69);
  const axis=norm([-.46,1,.04]),tip=add(end,axis,len*1.5);
  const at=n=>add(tip,axis,-1.5*n);
  m.loft(tip,axis.map(v=>-v),Z,[[0,.4],[len*1.5,.71]],SATIN);
  const lines=cpi?[5.5,8.5,11.5]:unc?Array.from({length:15},(_,i)=>i+1):[1,2,3,5,7,8,9,10];
  for(const i of lines){
    const start=cpi&&i===5.5?3.5:unc&&i%5===0?i-1:i-.18;
    m.rod(at(start),at(i),.445+.31*i/len,INK,30);
  }
  const size=cpi?.86:.39;m.ball(tip,size,size,size,SATIN);
  return finish(m,[tip,at(4.5),[-46,0,0]],at(len*.62),unc?33:28,[8,-8,19]);
}
function nabers(m){
  handle(m,TEAL);
  for(const s of both){
    const [p]=neck(m,s,[[44,0,0],[49,3,0]]);
    const at=t=>add(p,[s*11*(sin(2.22*t-.4)+sin(.4)),s*11*(cos(2.22*t-.4)-cos(.4)),.82*t]);
    const path=t=>[...at(t),.81-.44*t];
    m.bend(pathOf(64,path),Z,SATIN);
    for(const t of [0,.25,.5,.75])m.bend(pathOf(9,u=>{
      let [x,y,z,r]=path(t+.102*u);return [x,y,z,r+.034];
    }),Z,INK);
    m.ball(at(1),.37,.37,.37,SATIN);
    if(s<0)m.left=[at(1),at(.5),[-22,0,0]];
  }
  return finish(m,m.left,[-56,5,0],31,[14,-10,-21]);
}
// Local frames. Values encode the path of both shanks, blade direction,
// blade length, half width and optional out-of-plane cant.
const heads={
  'gracey-1': [[[45,0,0],[49,1,0],[59,-.4,0]],1,6,1.04,0],
  'gracey-3': [[[44,0,0],[48,4,.3],[58,3,.2]],1,5.6,1.06,.09],
  'gracey-5': [[[43,0,0],[51,5,1],[63,3,0]],1,6.3,1.12,.11],
  'gracey-7': [[[45,0,0],[51,7,1],[61,3.4,0]],1,6.2,1.08,.05],
  'gracey-9': [[[44,0,0],[52,10,2.1],[62,4,0]],1,5.8,1.04,.24],
  'gracey-11': [[[44,0,0],[50,7,2],[54,3,.4],[62,1,0]],1,6.2,1.12,.13],
  'gracey-13': [[[45,0,0],[50,9,-1],[54,10,1.4],[61,5,0]],-1,6,1.12,-.08],
  'gracey-15': [[[45,0,0],[50,9,-1],[54,10,1.4],[61,5,0]],1,6,1.1,.15],
  'gracey-17': [[[43,0,0],[49,11,-2],[54,12,1],[64,6,0]],-1,4.9,1,-.15],
  'gracey-extended': [[[44,0,0],[50,7,2],[54,3,.4],[67,-.25,0]],1,6.2,.99,.13],
  'gracey-mini': [[[44,0,0],[50,7,2],[54,3,.4],[67,-.25,0]],1,3.1,.97,.13],
  columbia:[[[43,0,0],[49,6,2],[55,3,0]],1,7.4,1.35,.08],
  langer:[[[44,0,0],[50,8,2],[54,5,1],[62,2,0]],1,6.7,1.27,.2],
  barnhart:[[[45,0,0],[49,4,1],[61,4,0]],1,7.45,1.04,.14],
  'straight-sickle':[[[46,0,0],[52,3,0],[57,1,0]],1,8,1.54,0],
  'sickle-h6':[[[46,0,0],[50,2,0],[55,1,0]],1,7.5,1.18,0],
  'sickle-204':[[[43,0,0],[50,9,1],[55,7,2],[59,2,0]],1,7.9,1.38,-.12],
  'odu-explorer':[[[43,0,0],[49,8,2],[54,4,1],[63,1,0]],1,5.25,.37,.17]
};
function blade(m,id){
  const [pts,sign,len,w,cant]=heads[id],gracey=id.startsWith('gracey'),sickle=id.includes('sickle'),wire=id==='odu-explorer';
  const ring=gracey?TEAL:sickle?OCEAN:wire?SLATE:GOLD;
  handle(m,ring);
  let parts,focus;
  for(const s of both){
    const [p,t]=neck(m,s,pts,wire?.46:.8);
    const u=norm(add(cross(Z,t),Z,cant)),e=u.map(x=>x*sign);
    const axis=norm(cross(t,e)),tilt=gracey?s*20*PI/180:0;
    const width=add(axis.map(x=>cos(tilt)*x),t,sin(tilt));
    const depth=norm(cross(e,width));
    const curve=id==='straight-sickle'?0:sickle?4:wire?1.45:1.65;
    const at=f=>add(add(p,e,f*len),t,curve*f*(1.2-f)+.2);
    if(wire)m.bend(pathOf(22,f=>[...at(f),.46-.431*f]),Z);
    else {
      // A flat face and a separate back preserve crisp cutting edges.
      // Sickle blades have triangular sections. Curettes have a semicircular
      // back and a rounded toe, with the face offset on area-specific blades.
      const vertex=(f,v,z)=>{
        const r=sickle?.02+.98*(1-f)**.74:sqrt(Math.max(.0001,1-Math.max(0,(f-.8)/.2)**2));
        return add(add(at(f),width,w*v*r),depth,w*(z*r-.32*(sickle?r:1)));
      };
      m.patch(40,2,(f,v)=>vertex(f,v*2-1,0),0,false);
      m.patch(40,sickle?2:24,(f,v)=>sickle?vertex(f,1-2*v,1.22*(1-abs(2*v-1))):vertex(f,cos(v*PI),sin(v*PI)),0,false);
      for(const end of [0,1])m.patch(1,20,(u,v)=>vertex(end,2*v-1,u*(sickle?1.22*(1-abs(2*v-1)):sqrt(4*v*(1-v)))),0,false);
      m.ball(p,.86,.86,.86,0);
    }
    if(s===-1){
      const mid=rot(pts.at(-2),s);
      parts=wire?[at(1),mid,[-19,0,0]]:[at(1),at(.48),mix(mid,p,.27)];
      focus=mix(mix(mid,p,.32),at(.57),.49);
    }
  }
  return finish(m,parts,focus,24,sign>0?[-30,48,-17]:[16,55,-17],[19,10,-14]);
}
function paddle(m,id){
  const file=id==='perio-file',kidney=id==='kirkland',spear=id==='orban',back=id==='back-hoe',md=id==='hoe-md';
  const knife=kidney||spear;
  handle(m,knife?AMBER:file?TEAL:SLATE);
  let parts,focus;
  for(const s of both){
    const pts=md?[[44,0,0],[50,6,2],[57,3,4]]:back?[[43,0,0],[49,4,0],[53,2,0]]:knife?[[46,0,0],[52,5,0]]:[[45,0,0],[56,3,0]];
    const [p]=neck(m,s,pts,knife?1.05:.89);
    if(knife){
      const e=norm(rot([1,.33,0],s)),a=norm(cross(Z,e));
      const l=spear?13:11;
      m.loft(p,e,a,spear?[[0,.95,.64],[3,2.3,.6],[l,.04,.04]]:[[0,1,.7],[2,1.55,.77,.3],[4,2.24,.82,1.1],[7,3.02,.75,1.67],[9,2.7,.58,1.52],[10.5,1.59,.42,1.39],[11,.19,.19,1.22]],0,1.75,48);
      if(s<0){
        parts=[add(add(p,e,l),a,spear?0:1.22),add(add(p,e,5),a,spear?1.6:3.94),[-47,-1,0]];
        focus=add(p,e,3);
      }
    }else{
      const e=norm(rot(back?[-.3,-1,.15]:md?[.4,-.72,1.2]:file?[.66,-.84,.28]:[.58,-1,.12],s));
      const wide=norm(cross(e,md?Y:X)),d=norm(cross(e,wide)),l=file?9:back?8:5.4;
      const at=(r,z=0)=>add(add(p,e,r),d,z);
      if(back)m.bend([[...p,1.2,.9],[...add(at(2),X,1.1*s),1.7,.98],[...add(at(4),X,1.44*s),2.15,1],[...add(at(6),X,1.06*s),2.28,.96],[...at(l),2.28,.16]],wide,0,.3);
      else m.loft(p,e,wide,[[0,1.08,.84],[1.6,1.85,.81],[l-1,1.96,.75],[l,1.93,file?.65:.1]],0,.3);
      if(file)for(let i=0;i<7;i++){
        const a=at(1.8+i,.73);
        m.loft(a,e,wide,[[0,1.78,.025],[.63,1.85,.26,0,.18],[.81,1.8,.025]],SATIN,.25);
      }
      if(s<0){parts=[at(l),at(.47*l),rot(mix(pts.at(-2),pts.at(-1),.37),s)];focus=at(l*.33)}
    }
  }
  return finish(m,parts,focus,knife?26:23,knife?[19,13,8]:md?[50,-12,-19]:file?[-82,52,-15]:[-53,39,-15],knife?[22,11,-18]:[-37,21,-17]);
}
function marker(m){
  for(const s of both){
    m.bend([[39,0,0,3.45,.78],[36,s*.54,0,3.5,.78],[12,s*2.3,0,3.8,.77],[-18,4.5*s,0,3.28,.73],[-27,5*s,0,2.4,.66],[-36,s*5.3,0,.76,.61]],Z,0,.21);
    for(let i=0;i<17;i++)m.box([-17+i*1.28,s*(5.33-i*.09),0],.52,.44,6,SLATE,.1);
  }
  m.rod([-36,-5.3,0],[-54,-5.3,0],.68,SATIN);
  for(let i=1;i<=9;i++)m.rod([-54+i*1.78,-5.3,0],[-53.53+i*1.78,-5.3,0],.73,INK);
  m.bend([[-36,5.3,0,.75],[-45,5.3,0,.74],[-46,4.7,0,.67],[-46,.25,0,.08]],Z);
  return finish(m,[[-46,.25,0],[-51,-5.3,0],[-7,4,0]],[-45,0,0],29,[15,-12,-14]);
}
function saliva(m){
  const path=[[41,0,0,2.2],[-17,0,0,2.2],...pathOf(20,t=>[-17-13*sin(t*1.84),13-13*cos(t*1.84),0,2.2]).slice(1)];
  m.bend(path,Z,WHITE);
  const p=path.at(-1).slice(0,3),e=norm(sub(p,path.at(-2))),w=cross(e,Z);
  m.rod(p,add(p,e,10),2.91,BLUE);
  m.rod(add(p,e,9.6),add(p,e,10.4),2.63,OCEAN);
  for(let j=0;j<8;j++){
    const a=j*TAU/8,k=add(add(p,Z,2.86*cos(a)),w,2.86*sin(a));
    m.rod(add(k,e,3.15),add(k,e,9.1),.41,INK,12);
  }
  m.rod([40.9,0,0],[41.05,0,0],1.63,SLATE);
  return finish(m,[add(p,e,7),[-26,4,0],[41,0,0]],add(p,e,2),29,[18,-15,13]);
}
function insert(m,id){
  const ball=id==='furcation-tip',fine=id==='sub-tip',ring=ball?GOLD:fine?TEAL:BLUE;
  for(let j=-3;j<=3;j++)m.bar([11,j*.72,0],[49,j*.72,0],.6,3.3,SATIN,Y,.13);
  m.loft(O,X,Y,[[-21,1.26],[-18,3.6],[-15,4.43],[.5,4.6],[3,3.69],[12,3.28],[13,2.5]],SLATE);
  m.rod([-15,0,0],[1,0,0],4.66,ring);
  for(let x=-14;x<1;x+=2)m.rod([x,0,0],[x+.61,0,0],4.87,ring);
  m.rod([6,0,0],[8.2,0,0],3.77,INK);
  m.rod([-24,0,0],[-20,0,0],1.59);
  const bend=ball?2.07:fine?1.36:1.87,r=ball?9.6:fine?16:9.3;
  const at=t=>[-24-r*sin(bend*t),r*(1-cos(bend*t)),1.6*t*t];
  m.bend(pathOf(24,t=>[...at(t),1.37-(fine?1.11:ball?.92:.48)*t,1.29-(fine?1.05:ball?.9:.74)*t]),Z,0,ball||fine?1:.54);
  if(ball)m.ball(at(1),1.08,1.08,1.08,SATIN);
  return finish(m,[at(1),[-9,0,0],[35,0,0]],at(.59),29,[19,-8,22]);
}
function polish(m,id){
  if(id==='prophy-paste'){
    m.loft(O,Z,X,[[-6,8],[-5.8,8.37],[3.5,10.75],[3.7,12],[4.5,12],[4.7,10.1],[3,9.85]],TEAL);
    m.loft(O,Z,X,[[3,9.87],[3.8,9.6],[4.06,6],[4.16,1]],colorStart+1);
    m.bend(pathOf(84,t=>[8.1*t*cos(14*t),8.1*t*sin(14*t),4.2-.44*t,.06+.31*sin(PI*t)]),Z,colorStart+3);
    return finish(m,[[0,0,4],[11,0,4],[-7,0,-5]],[0,0,2],26,[-27,12,-16],[-51,0,4],[90,0,0]);
  }
  const cup=id==='prophy-cup';
  m.loft(O,X,Y,[[-.6,2.2],[1,2.2],[1.3,1.28],[6,1.28],[6.4,.89]]);
  m.bend(pathOf(125,t=>[1.4+4.65*t,1.27*cos(t*TAU*6),1.27*sin(t*TAU*6),.22]),X,SATIN,1,9);
  if(cup){
    m.loft(O,X,Y,[[-.3,2.37],[-1,2.59],[-3,2.81],[-6.65,4],[-6.85,3.98],[-6.85,3.45],[-4,2.25],[-2,1.81]],TEAL);
    m.rod([-2.1,0,0],[-1,0,0],1.92,MINT);
    for(let j=0;j<6;j++){
      let a=j*PI/3;
      m.bar([-2.1,0,0],[-6.3,3.3*cos(a),3.3*sin(a)],.47,.63,MINT,[0,-sin(a),cos(a)],.09);
    }
  }else{
    m.rod([-2,0,0],[0,0,0],2.25,GOLD);
    for(let i=0;i<89;i++){
      const a=i*2.4,r=1.9*sqrt(i/89);
      m.rod([-1.9,r*cos(a),r*sin(a)],[-7.98-.24*cos(17*i),r*1.56*cos(a),r*1.56*sin(a)],.146,i%3?colorStart+2:colorStart+7,8);
    }
  }
  return finish(m,[[-6.7,2,1],[-3.1,0,1],[4,0,0]],[-4,0,0],12,[20,53,-16],[19,35,-17],[0,75,0]);
}
function device(m,id){
  const air=id==='air-polisher',accent=air?TEAL:BLUE;
  m.box([0,0,-1],56,35,16,WHITE,4);
  m.box([0,-.2,-6.1],56.2,35.1,1.58,SLATE,.89);
  m.box([0,-17.35,.5],46,1.7,10,SLATE,1);
  for(const x of [-16,16]){
    m.rod([x,-17,0],[x,-21,0],4.38,SATIN);
    m.rod([x,-20.9,0],[x,-21.6,0],3.62,accent);
    m.box([x,-21.6,2],.56,.4,2.11,WHITE,.09);
  }
  for(let i=0;i<7;i++)m.box([(i-3)*2.7,-18.24,.2],1.52,.45,1.2+i*.51,i<5?MINT:INK,.18);
  if(air){
    m.loft([0,0,6],Z,X,[[0,12],[3,12],[5,11],[16,11],[17,10]],MINT);
    m.rod([0,0,21],[0,0,24],12,SLATE);
    m.rod([0,0,24],[0,0,25],10,TEAL);
    for(let j=0;j<5;j++)m.box([0,-11.13,11+j*1.7],j%2?2:4,.34,.51,SLATE);
  }else{
    m.box([0,1,7.1],36,19,1,SLATE,1.65);
    m.box([-6,1,7.7],19,13,.5,INK);
    for(let x=-12;x<=0;x+=3)m.box([x,1,8],1.41,8+x*.4,.33,MINT);
    m.rod([11,1,7.2],[11,1,11],5.48,accent);
    m.rod([11,1,11],[11,1,11.43],4,WHITE);
  }
  m.bend([[26,7,0,1.38],[35,7,0,1.38],[40,1,0,1.38],[43,-19,0,1.38],[41,-25,1,1.38],[37,-29,2,1.38],[25,-29,2,1.38]],Z,SLATE);
  const base=[0,-29,2];
  m.loft(base,X,Y,[[-17,1.8],[-14,3.2],[-11,3.74],[21,3.5],[25,2.6],[26,1.7]],SATIN);
  m.rod([-13,-29,2],[-2,-29,2],3.91,accent);
  const tip=air?[-32,-24,10]:[-32,-24,5];
  m.bend([[-16,-29,2,1.69],[-24,-29,2,1.46],[-27,-28,3,1.27],[...tip,air?1.12:.31]],Z);
  if(air)m.rod(tip,add(tip,[-.1,.08,.15]),.75,INK);
  return finish(m,[air?tip:[-6,-29,3],air?[0,0,24]:[42,-9,0],[-19,-12,6]],air?[-5,-4,11]:[-2,-18,3],air?56:55,[-44,13,-6],[-45,-13,-12],[-76,21,1]);
}
function extra(m,id){
  if(id==='saliva-ejector')return saliva(m);
  if(id==='pocket-marker')return marker(m);
  if(id==='ultra-unit'||id==='air-polisher')return device(m,id);
  if(id.endsWith('-tip'))return insert(m,id);
  if(id.startsWith('prophy-'))return polish(m,id);
  if(id==='perio-stone'){
    m.box(O,48,16,6,DIAMOND,1);
    return finish(m,[[-3,2,3],[-22,-7,2],[12,-8,0]],[-15,0,0],30,[-34,17,-13],[-35,24,-16]);
  }
  if(id==='test-stick'){
    m.rod([-29,0,0],[29,0,0],3.8,MINT,48);
    for(let i=8;i<26;i+=2)m.rod([i,0,0],[i+1,0,0],4,TEAL);
    return finish(m,[[-29,0,0],[-9,0,3],[16,0,3]],[-22,0,0],24,[16,39,-18],[12,22,-17]);
  }
  if(['perio-file','hoe-md','hoe-bl','back-hoe','kirkland','orban'].includes(id))return paddle(m,id);
  throw Error('Unknown periodontal model '+id);
}

function make({id}){
  const m=new Mesh();
  if(heads[id])return blade(m,id);
  if(['williams','unc15','cpi-probe'].includes(id))return probe(m,id);
  if(id==='nabers')return nabers(m);
  return extra(m,id);
}
window.Perio={make};
})();
