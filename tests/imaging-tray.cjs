// From the project root with Node and pngjs. Each row of six items has
// a matching row rendered at a closer camera position, not a scaled crop.
const fs=require('node:fs'),{PNG}=require('pngjs');
global.window=global;
for(const file of ['catalog','instrument-mesh','studio','imaging-catalog','imaging'])require('../'+file+'.js');
const items=ATLAS.find(v=>v.id==='imaging').items;
const width=360,height=270,cols=6;
const out=new PNG({width:cols*width,height:Math.ceil(items.length/cols)*2*height});
items.forEach((item,i)=>{
  const obj=Imaging.make(item);
  for(const zoom of [false,true]){
    const x=i%cols*width,y=(Math.floor(i/cols)*2+Number(zoom))*height;
    const cam=Studio.camera(obj,Studio.pose(obj,zoom?'detail':'iso'),width,height,
      zoom?{focus:obj.focus,span:obj.span*1.14}:{width:.9,height:.92});
    const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:frame=>{
      for(let j=4;j<height-4;j++)out.data.set(frame.data.subarray(4*(width*j+4),4*(width*(j+1)-4)),4*((y+j)*out.width+x+4));
    }};
    Studio.draw({width,height,getContext:()=>ctx},obj,cam);
  }
});
fs.writeFileSync(process.argv[2]||'imaging-tray.png',PNG.sync.write(out));
