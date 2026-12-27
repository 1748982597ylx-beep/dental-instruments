// Produce an orthographic contact sheet for the small tray buttons.
// Run at the project root with Node + pngjs; export the resulting RGBA PNG
// to ortho-tray.webp at original dimensions. IDs are shared with trays.js.
const fs=require('node:fs'),path=require('node:path'),{PNG}=require('pngjs');
global.window=global;
for(const f of ['catalog','ortho-catalog','instrument-mesh','studio','ortho','trays'])
  require(path.resolve(f+'.js'));
const {upright,flat}=TrayPractice.sprites;
const cols=5,w=260,h=760,rowHeight=300;
const top=Math.ceil(upright.length/cols)*h;
const out=new PNG({width:cols*w,height:top+Math.ceil(flat.length/3)*rowHeight});
const pose={
  'separator-pliers':[17,6],'ortho-scaler':[42,10],mathieu:[10,1],'bite-stick':[1,0],
  'band-remover':[12,17],'anterior-tweezer':[-48,5],'posterior-tweezer':[-48,5],
  'ligature-director':[-50,0],coon:[8,2],'bird-beak':[31,18],'arch-bender':[37,12],
  'distal-cutter':[26,8],howe:[28,5],'ligature-cutter':[20,9],'lip-retractor':[-32,6],
};
function draw(id,i,small){
  const obj=Ortho.make({id}),width=small?430:w,height=small?rowHeight:h;
  const m=small?Studio.pose(obj,'iso'):Studio.rotate(...pose[id],-90);
  const camera=Studio.camera(obj,m,width,height,{width:.94,height:.94});
  const destX=i%(small?3:cols)*width,destY=(small?top:0)+Math.floor(i/(small?3:cols))*height;
  const ctx={createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),
    putImageData:frame=>{
      for(let y=0;y<height;y++)out.data.set(frame.data.subarray(4*width*y,4*width*(y+1)),4*((y+destY)*out.width+destX));
    }};
  Studio.draw({width,height,getContext:()=>ctx},obj,camera);
}
upright.forEach((id,i)=>draw(id,i,false));
flat.forEach((id,i)=>draw(id,i,true));
fs.writeFileSync(process.argv[2]||'ortho-tray.png',PNG.sync.write(out));
