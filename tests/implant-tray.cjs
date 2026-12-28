// At project root run with Node and pngjs. Convert the output to a lossless
// or high quality WebP at the same dimensions. Keep the catalog order.
const fs=require('node:fs'),path=require('node:path'),{PNG}=require('pngjs');
global.window=global;
for(const f of ['catalog','implant-catalog','prostho-catalog','ortho-catalog','instrument-mesh','studio','implant','prostho','trays'])require(path.resolve(f+'.js'));
const {modelIds,landscape,cellHeight}=TrayPractice.sprites;
const cols=8,w=300,h=510;
const out=new PNG({width:cols*w,height:Math.ceil(modelIds.length/cols)*h});
modelIds.forEach((id,i)=>{
  const group=ATLAS.find(g=>g.items.some(v=>v.id===id));
  const obj=window[group.model].make({id});
  const m=landscape.includes(id)?Studio.pose(obj,'iso'):Studio.rotate(...obj.angles.iso.slice(0,2),-90);
  const height=cellHeight(id);
  const camera=Studio.camera(obj,m,w,height,{width:.95,height:.95});
  const destX=i%cols*w,destY=Math.floor(i/cols)*h+(h-height)/2;
  const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
    putImageData:frame=>{
      for(let y=0;y<height;y++)out.data.set(frame.data.subarray(4*w*y,4*w*(y+1)),4*((y+destY)*out.width+destX));
    }};
  Studio.draw({width:w,height,getContext:()=>ctx},obj,camera);
});
fs.writeFileSync(process.argv[2]||'implant-tray.png',PNG.sync.write(out));
