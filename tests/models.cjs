// Run directly with Node.js. No network or packages required.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
global.window=global;
for(const file of ['catalog','forceps','prostho-catalog','ortho-catalog','implant-catalog','instrument-mesh','prostho','ortho','implant','endo-catalog','endo','perio-catalog','perio','surgery-catalog','surgery','pediatric-catalog','pediatric','mucosa-catalog','mucosa','imaging-catalog','imaging','studio'])require('../'+file+'.js');
const all=ATLAS.flatMap(g=>g.items);
const ids=new Set(all.map(it=>it.id));
assert.equal(ids.size,all.length);
const silhouettes=new Set();
let n=0,views=0;
for(const group of ATLAS)for(const it of group.items){
  assert.ok(group.items.some(x=>x.id===it.pair)&&it.pair!==it.id,it.id+' needs a comparison partner');
  assert.equal(it.points.length,2);
  assert.ok(fs.readFileSync(path.resolve(__dirname,'..','images',it.id+'.webp')).length>1000);
  const o=window[group.model].make(it);
  if(it.variants){
    assert.equal(it.variants.length,2);
    const alt=window[group.model].make({...it,alt:true});
    assert.ok(alt.vertices.every(Number.isFinite));
    assert.notDeepEqual(o.vertices,alt.vertices);
    assert.ok(alt.faces.every(i=>i*9<alt.vertices.length));
  }
  assert.ok(o.vertices.every(Number.isFinite));
  assert.ok(o.faces.every(i=>i*9<o.vertices.length));assert.equal(o.faces.length%3,0);
  assert.equal(o.parts.length,3);
  if(it.parts){
    assert.equal(it.parts.length,3);
    assert.ok(it.use&&it.area&&it.clue&&it.difference);
    assert.ok(o.span>0);
  }
  if(group.id==='forceps')assert.ok(o.prongs[0][1]<0&&o.prongs[1][1]>0);
  for (const code of it.teeth||[]) {
    const q=Math.floor(code/10);
    if(it.primary){
      assert.ok(q>=5&&q<=8&&code%10>=1&&code%10<=5);
      assert.equal(q<7,it.jaw==='上颌');
      continue;
    }
    assert.ok(q>=1&&q<=4&&code%10>0&&code%10<9);
    assert.equal(q<3,it.jaw==='上颌');if(it.side)assert.equal(q,it.side<0?1:2);
  }
  if(it.side){
    const m=Studio.pose(o,'orient'),[left,right]=o.prongs.map(p=>Studio.dot(m,...p));
    assert.ok(left[0]<right[0]&&left[1]>0&&right[1]>0);
    if(it.shape==='molar')assert.equal(left[1]>right[1],it.side===-1);
  }
  for(const view of Object.keys(o.angles)){
    const m=Studio.pose(o,view);
    assert.ok(o.parts.flat().every(Number.isFinite)&&o.focus.every(Number.isFinite));
    const opts=view==='detail'||view==='orient'?{focus:view==='orient'&&o.lower?o.tip:o.focus,span:o.span}:{};
    const cam=Studio.camera(o,m,360,232,opts);
    let count=0,occupied=[];
    const context={createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}},putImageData(frame){
      for(let i=3;i<frame.data.length;i+=4)if(frame.data[i]){count++;occupied.push(i)}
    }};
    Studio.draw({width:360,height:232,getContext:()=>context},o,cam);
    assert.ok(count>900,it.id+' '+view+' is empty');
    if(view==='detail')silhouettes.add(occupied.join(','));
    views++;
  }
  n++;
}
assert.equal(silhouettes.size,n,'some instruments have identical close-ups');
console.log(n+' distinct models and '+views+' views passed. Checked finite geometry, side projection, tooth codes, pair links and image files.');
