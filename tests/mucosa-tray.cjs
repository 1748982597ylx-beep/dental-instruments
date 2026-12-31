// Run at the project root with Node and pngjs. A cell contains the whole
// instrument and a separately rendered working end, avoiding scaled-up pixels.
const fs=require('node:fs'),path=require('node:path'),{PNG}=require('pngjs');
global.window=global;
for(const name of ['catalog','ortho-catalog','implant-catalog','prostho-catalog','endo-catalog','perio-catalog','surgery-catalog','pediatric-catalog','instrument-mesh','studio','surgery','forceps','implant','pediatric','mucosa-catalog','mucosa','ortho','prostho','trays'])require(path.resolve(name+'.js'));
const {mucosaIds:ids,mucosaShared,mucosaTop,mucosaWidth,mucosaSheetHeight:height}=TrayPractice.sprites;
const out=new PNG({width:2400,height});
ids.forEach((id,i)=>{
  const key=mucosaShared[id]||id;
  const group=ATLAS.find(g=>g.items.some(v=>v.id===key));
  const obj=window[group.model].make(group.items.find(v=>v.id===key));
  const standing=['saliva-cup','specimen-jar'].includes(id);
  for(const zoom of [false,true]){
    const top=mucosaTop.has(id);
    const w=zoom?300:mucosaWidth(id),h=zoom?336:top?246:510;
    const x=i%8*300+(300-w)/2,y=Math.floor(i/8)*846+(zoom?510:(510-h)/2);
    const [rx,ry]=obj.angles.iso;
    const m=zoom?Studio.pose(obj,'detail'):top||standing?Studio.pose(obj):Studio.rotate(rx,ry,-90);
    const cam=Studio.camera(obj,m,w,h,zoom?{focus:obj.focus,span:(obj.span||62)*1.08}:{width:.94,height:.944});
    const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),putImageData:frame=>{
      // Leave a transparent gutter so adjacent details never bleed into a slot.
      const pad=zoom?4:0;
      for(let j=pad;j<h-pad;j++)out.data.set(frame.data.subarray(4*(w*j+pad),4*(w*(j+1)-pad)),4*((y+j)*out.width+x+pad));
    }};
    Studio.draw({width:w,height:h,getContext:()=>ctx},obj,cam);
  }
});
fs.writeFileSync(process.argv[2]||'mucosa-tray.png',PNG.sync.write(out));
