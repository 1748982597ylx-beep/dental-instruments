(() => {
'use strict';
const {min,max,hypot,round}=Math;
const limit=(x,a,b)=>max(a,min(b,x));
const names={iso:'立体',front:'正面',side:'侧面',detail:'钳喙特写',orient:'辨侧'};
const tools={plus:'放大',minus:'缩小',reset:'复位',expand:'全屏',shrink:'退出全屏'};
const button=(id)=>`<button class="tool" data-tool="${id}" title="${tools[id]}" aria-label="${tools[id]}">${icon(id,18)}</button>`;
const viewButtons=(orient,series)=>Object.keys(names).filter(id=>id!=='orient'||orient).map(id=>`<button data-view="${id}" aria-pressed="false">${id==='iso'?icon('cube',17):''}${id==='detail'?series.detail+'特写':names[id]}</button>`).join('');
const modelCache=new Map();
function model(item,series){
  const key=item.id+(item.alt?"/alt":"");
  if(!modelCache.has(key)) {
    if(modelCache.size>=4) modelCache.delete(modelCache.keys().next().value);
    modelCache.set(key,window[series.model].make(item));
  }
  return modelCache.get(key);
}
class Viewer {
  constructor(root,item,series,options={}){
    this.root=root;this.options=options; this.series=series;
    const {quiz,small,labels=true}=options;
    this.showLabels=labels&&!quiz&&!small;
    this.item=item;this.obj=model(item,series);
    this.spots=new Map();
    root.className='viewer'+(small?' compact':'');
    const alt=quiz?'待辨认的三维器械':item.name+'三维模型';
    root.innerHTML=`
      <div class="stage">
        <canvas role="img" tabindex="0" aria-label="${alt}，拖动或按方向键旋转，按加减键缩放，双击复位"></canvas>
        <svg class="leaders" aria-hidden="true"></svg><div class="labels"></div>
      </div>
      ${quiz||small?'':`<button class="toggle" data-tool="labels" aria-pressed="${this.showLabels}"><span>结构标注</span><i></i></button>`}
      <div class="expand">${button('expand')}</div>
      <div class="zoom" role="group" aria-label="缩放和复位">${button('plus')}${button('minus')}${button('reset')}</div>
      <div class="presets" role="group" aria-label="选择视角">${viewButtons(series.id==='forceps'&&(quiz||small||item.side),series)}</div>
      <div class="hint">${icon('rotate',18)}<span>拖动旋转</span></div>`;
    this.stage=root.querySelector('.stage');this.canvas=root.querySelector('canvas');
    this.svg=root.querySelector('.leaders');this.labels=root.querySelector('.labels');
    this.expand=root.querySelector('.expand');
    this.author=document.getElementById('atlas-author').textContent;
    this.bind();
    this.refresh=new ResizeObserver(()=>this.paint(false));
    this.refresh.observe(this.stage);
    this.preset(options.view||'iso',false);
  }
  preset(view,emit=true){
    if(!this.obj.angles[view])view='iso';
    this.view=view;this.rot=Studio.pose(this.obj,view);
    this.zoom=1;this.pan=[0,0];this.moved=false;
    this.root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===view));
    this.paint(false);
    if(emit)this.options.change?.(this,'view');
  }
  bind(){
    const {root,canvas}=this;
    this.action=e=>{
      const btn=e.target.closest('button');
      if(!btn)return;
      const {tool,view}=btn.dataset;
      if(view) this.preset(view);
      else if(tool==='labels'){
        this.showLabels=!this.showLabels;btn.setAttribute('aria-pressed',this.showLabels);
        this.options.onLabels?.(this.showLabels);this.paint(false);
      } else if(tool==='reset')this.preset('iso');
      else if(tool==='expand'||tool==='shrink')this.fullscreen();
      else if(tool==='plus'||tool==='minus')this.scale(tool==='plus'?1.23:1/1.23);
    };
    root.addEventListener('click',this.action);
    canvas.addEventListener('dblclick',()=>this.preset('iso'));
    canvas.addEventListener('keydown',e=>{
      const a={ArrowLeft:[0,-10],ArrowRight:[0,10],ArrowUp:[-10,0],ArrowDown:[10,0]}[e.key];
      if(a)this.turn(a[0],a[1]);
      else if(e.key==='+'||e.key==='=')this.scale(1.2);
      else if(e.key==='-')this.scale(1/1.2);
      else if(e.key==='Home'||e.key==='0')this.preset('iso');
      else return;
      e.preventDefault();e.stopPropagation();
    });
    canvas.addEventListener('wheel',e=>{
      if(e.ctrlKey||e.metaKey)return;
      e.preventDefault();
      const r=canvas.getBoundingClientRect();
      this.scale(Math.exp(-limit(e.deltaY*(e.deltaMode===1?16:1),-100,100)*.0026),e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2);
    },{passive:false});
    canvas.addEventListener('pointerdown',e=>{
      if(e.button!==0&&e.button!==1)return;
      canvas.setPointerCapture(e.pointerId);
      this.spots.set(e.pointerId,[e.clientX,e.clientY]);canvas.classList.add('holding');
    });
    canvas.addEventListener('pointermove',e=>{
      const old=this.spots.get(e.pointerId);
      if(!old)return;
      const dx=e.clientX-old[0],dy=e.clientY-old[1];
      if(!dx&&!dy)return;
      this.spots.set(e.pointerId,[e.clientX,e.clientY]);
      if(this.spots.size>=2){
        const other=[...this.spots].find(([id])=>id!==e.pointerId)[1];
        const d=hypot(old[0]-other[0],old[1]-other[1]);
        const r=canvas.getBoundingClientRect();
        this.pan[0]+=dx*.5;this.pan[1]+=dy*.5;
        this.scale(hypot(e.clientX-other[0],e.clientY-other[1])/max(1,d),
          (e.clientX+other[0]-r.width)/2-r.left,(e.clientY+other[1]-r.height)/2-r.top);
      } else if(e.shiftKey||e.buttons===4){
        this.pan[0]+=dx;this.pan[1]+=dy;this.change();
      } else this.turn(dy*.53,dx*.53);
    });
    const up=e=>{
      this.spots.delete(e.pointerId);
      if(!this.spots.size){canvas.classList.remove('holding');this.queue(false)}
    };
    for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,up);
  }
  turn(x,y){
    this.rot=Studio.mul(Studio.rotate(x,y,0),this.rot);this.moved=true;
    this.change();
  }
  scale(r,x=0,y=0){
    const z=limit(this.zoom*r,.55,5);
    this.pan=[x-(x-this.pan[0])*z/this.zoom,y-(y-this.pan[1])*z/this.zoom];
    this.zoom=z;this.change();
  }
  change(){
    this.pan=this.pan.map((v,i)=>{
      const lim=(i?this.h:this.w)*.46*this.zoom;return limit(v,-lim,lim);
    });
    this.queue(true);this.options.change?.(this,'transform');
  }
  sync(src,kind){
    if(kind==='view'||src.view!==this.view)this.preset(src.view,false);
    if(kind==='view')return;
    const from=Studio.pose(src.obj,src.view);
    const inv=[from[0],from[3],from[6],from[1],from[4],from[7],from[2],from[5],from[8]];
    this.rot=Studio.mul(Studio.mul(src.rot,inv),Studio.pose(this.obj,this.view));
    this.pan=[src.pan[0]*this.w/src.w,src.pan[1]*this.h/src.h];
    this.zoom=src.zoom;this.moved=src.moved;this.queue(true);
  }
  queue(fast){
    if(!fast){cancelAnimationFrame(this.raf);this.raf=null}
    if(!this.raf)this.raf=requestAnimationFrame(()=>{this.raf=null;this.paint(fast)});
    clearTimeout(this.final);
    if(fast)this.final=setTimeout(()=>this.paint(false),115);
  }
  paint(fast){
    const w=this.w=this.stage.clientWidth,h=this.h=this.stage.clientHeight;
    if(!w||!h||!this.root.isConnected)return;
    const density=fast?min(1,650/w):min(2.75,max(2,devicePixelRatio),Math.sqrt(2800000/(w*h)));
    const W=round(w*density),H=round(h*density),el=this.canvas;
    // Render to the outer edge, even when zoomed past the normal framing.
    const box=this.root,x0=this.stage.offsetLeft,y0=this.stage.offsetTop;
    const bw=box.clientWidth,bh=box.clientHeight;
    el.style.cssText='top:'+(-y0)+'px;left:'+(-x0)+'px;width:'+bw+'px;height:'+bh+'px';
    if(el.width!==round(bw*density))el.width=round(bw*density);
    if(el.height!==round(bh*density))el.height=round(bh*density);
    const mobile=w<550;
    const opts={width:mobile?.89:.82,height:mobile?.79:.81};
    const obj=this.obj;
    const preset=Studio.pose(obj,this.view);
    if(this.view==='detail'){
      opts.focus=obj.focus;opts.span=obj.span||(mobile?58:59);
    }else if(this.view==='orient'){
      opts.focus=obj.lower?obj.tip:obj.focus;opts.span=obj.lower?61:68;
    }else{
      const base=Studio.camera(obj,preset,W,H,opts);
      opts.origin=base.origin;opts.scale=base.scale;
    }
    const shift=this.view==='orient'&&obj.lower ? .16 : 0;
    const cam=Studio.camera(obj,this.rot,W,H,{...opts,zoom:this.zoom,panX:this.pan[0]*density,panY:this.pan[1]*density+shift*H});
    const frame=Studio.draw(el,obj,{...cam,ox:cam.ox+x0*density,oy:cam.oy+y0*density});
    this.sign(bw,bh);
    this.project=p=>cam.project(p).map(v=>v/density);
    this.annotate((x,y)=>frame.data[(round((y+y0)*density)*el.width+round((x+x0)*density))*4+3]>0);
  }
  // Keep the credit in screen coordinates, including in fullscreen and canvas captures.
  sign(width,height){
    const el=this.canvas,ctx=el.getContext('2d'),button=this.expand;
    const size=width<270?10:limit(round(width/56),12,14);
    const x=button.offsetLeft-(width<240?8:14),y=button.offsetTop+button.offsetHeight/2;
    ctx.save();
    ctx.setTransform(el.width/width,0,0,el.height/height,0,0);
    ctx.font='550 '+size+'px "PingFang SC","Microsoft YaHei",sans-serif';
    ctx.letterSpacing='.09em';
    ctx.textAlign='right';ctx.textBaseline='middle';ctx.lineJoin='round';
    const dark=document.documentElement.dataset.theme==='dark';
    ctx.lineWidth=2;ctx.strokeStyle=dark?'rgba(30,32,37,.85)':'rgba(250,251,253,.78)';
    ctx.fillStyle=dark?'#c2c6ce':'#70747c';
    ctx.strokeText(this.author,x,y);
    ctx.fillText(this.author,x,y);
    this.signatureLeft=x-ctx.measureText(this.author).width-this.stage.offsetLeft;
    this.signatureBottom=y+size/2-this.stage.offsetTop;
    ctx.restore();
  }
  annotate(occupied){
    const {showLabels,view,w,h,obj,project}=this;
    const small=w<540, height=min(1,h/380);
    this.svg.innerHTML='';this.labels.innerHTML='';
    if(!project)return;
    const add=(p,tx,ty,text,key,sign)=>{
      const [x,y]=project(p),q=w<235?10:small?11:13;
      if(x<6||y<5||x>w-7||y>h-6)return;
      const tw=((text.includes(' · ')?text.length-1.45:text.length)*q+(w<235?8:small?14:22))*.5;
      tx=limit(tx,tw+6,w-tw-6);ty=limit(ty,22,h-17);
      if(tx+tw>this.signatureLeft-5)ty=max(ty,this.signatureBottom+20);
      const dx=tx>x?-1:1;
      if(!sign&&Math.abs(x-tx)<tw+4&&Math.abs(y-ty)<30)return;
      const end=tx+dx*(tw-3),knee=end+dx*min(small?9:20,Math.abs(x-end)*.35);
      this.svg.insertAdjacentHTML('beforeend',`<path d="M${x} ${y} L${knee} ${ty} H${end}"/><circle cx="${x}" cy="${y}" r="${small?3.45:4.4}"/>`);
      const label=document.createElement(key?'button':'span');label.textContent=text;
      label.style.left=tx+'px';label.style.top=ty+'px';label.className='pin'+(sign?' anatomy':'');
      if(key){label.dataset.view=key;label.title=key==='detail'?'查看'+this.series.detail+'特写':'切换视角'}
      this.labels.append(label);
    };
    if(view==='orient'&&!this.moved&&(showLabels||this.options.small||this.options.quiz)){
      for(const [i,s] of [-1,1].entries()){
        let text=s===-1?'患者右侧':'患者左侧';
        if(!this.options.quiz&&this.item.side)text=this.item.side===s?'颊侧 · '+(s===-1?'患者右':'患者左'):'腭侧';
        if(w<235)text=this.item.side===s?'颊侧':'腭侧';
        if(w<235&&!this.item.side)continue;
        add(obj.prongs[i],w*(.5+s*(w<235?.37:.31)),h*(w<235?.42:obj.lower?.4:.32),text,null,true);
      }
      return;
    }
    if(!showLabels||view==='orient')return;
    if(this.item.parts){
      // Choose legible callouts in the empty space around the rendered object.
      // The same anchors follow the model when the student turns it.
      const placed=[],anchors=obj.parts.map(project);
      const targets=view==='detail'?[0]:[0,1,2];
      for(const i of targets){
        const [x,y]=anchors[i],caption=this.item.parts[i];
        const half=caption.length*(small?5.8:6.9)+(small?9:14);
        const gap=small?30:38,rx=min(w*.23,max(half+27,w*.157)),ry=h*.24;
        let best=Infinity,pick;
        for(const dist of [1,1.5,.78,2.1])for(let k=0;k<16;k++){
          const angle=k*Math.PI/8;
          const tx=limit(x+rx*dist*Math.cos(angle),half+9,w-half-13);
          const ty=limit(y+ry*dist*Math.sin(angle),gap,h-20);
          const dx=Math.abs(tx-x),dy=Math.abs(ty-y);
          if(dx<half+14&&dy<gap)continue;
          if(placed.some(([a,b,r])=>Math.abs(a-tx)<half+r+10&&Math.abs(b-ty)<gap))continue;
          let cost=dist*6+Math.abs(dx-rx)*.11+Math.abs(dy-ry*.75)*.09;
          // Keep the short head and the hinge of primary forceps apart.
          if(this.item.primary&&view==='iso'&&!this.moved){
            if(i===1&&ty>y)cost+=55;
            if(i===0&&ty<y)cost+=42;
            if(i===1&&tx<x)cost+=12;
          }
          if(dx<half+10)cost+=13;
          if(tx>x!==x>w/2)cost+=5;
          if(tx>w-half-48&&ty>h-90)cost+=35;
          for(const [ax,ay] of anchors)if(Math.abs(tx-ax)<half+9&&Math.abs(ty-ay)<22)cost+=100;
          for(let u=-half;u<=half;u+=10)for(const v of [-12,0,12])if(occupied(tx+u,ty+v))cost+=4;
          for(const a of [.2,.4,.6,.8])if(occupied(x+(tx-x)*a,y+(ty-y)*a))cost+=2;
          if(cost<best){best=cost;pick=[tx,ty,half]}
        }
        if(pick){
          placed.push(pick);
          add(obj.parts[i],pick[0],pick[1],caption,!i&&view!=='detail'?'detail':null);
        }
      }
      return;
    }
    if(view==='detail'){
      if(this.moved)return;
      const side=this.item.side;
      const tips=obj.prongs.map(project);
      const top=tips[0][1]<tips[1][1]?0:1;
      const detail=sign=>side?sign===side?(this.item.shape==='horn'?'颊侧长尖':'颊侧尖突'):(this.item.shape==='horn'?'腭侧缺口':'腭侧圆喙'):{
        lowHorn:'牛角形长尖',lowMolar:'中央尖突',lowRoot:'细窄喙端',root:'细窄喙端',lowFront:'窄圆喙缘'
      }[this.item.shape]||'圆弧形喙缘';
      for(const [i,sgn] of [-1,1].entries()){
        if(!side&&i!==top)continue;
        const above=i===top;
        const tx=small?(obj.lower?w*.165:above?w*.48:w*.21):w*.15;
        const ty=above?Math.min(tips[i][1]-43,h*.20):Math.max(tips[i][1]+46,h*.76);
        add(obj.prongs[i],tx,ty,detail(sgn),null,false);
      }
      return;
    }
    const pt=obj.parts.map(project);
    const compact=small||h<320;
    const pos=[[small?.26:obj.lower?.071:.079,small?.60:obj.lower?.61:.47],[.47,.116],[.84,.19]];
    if(view==='front'||view==='side'){
      pos[0]=[.17,.19];pos[1]=[.4,.78];pos[2]=[.8,.15];
    }
    if(this.moved||this.zoom!==1||this.pan.some(Boolean)){
      pt.forEach(([x,y],i)=>{
        const up=y>h*.55||i===1&&y>h*.28;
        pos[i]=[x/w+(x>w*.6?-.15:.15),(y+(up?-1:1)*height*78)/h];
      });
    }
    const seen=[];
    obj.parts.forEach((p,i)=>{
      let tx=pos[i][0]*w,ty=pos[i][1]*h;
      if(compact&&i===1)ty=max(27,ty);
      if(this.moved&&seen.some(([sx,sy])=>hypot(sx-tx,sy-ty)<62))return;
      seen.push([tx,ty]);
      add(p,tx,ty,this.series.parts[i],i===0?'detail':null);
    });
  }
  fullscreen(force){
    const enter=force??!this.root.classList.contains('full');
    this.root.classList.toggle('full',enter);document.body.classList.toggle('viewing',enter);
    this.root.querySelector('.expand').innerHTML=button(enter?'shrink':'expand');
    this.root.querySelector('.expand button').focus({preventScroll:true});
    this.options.expanded?.(enter);
  }
  close(){
    this.refresh.disconnect();this.root.removeEventListener('click',this.action);
    cancelAnimationFrame(this.raf);clearTimeout(this.final);this.spots.clear();
    if(this.root.classList.contains('full'))this.fullscreen(false);
  }
}
window.Viewer=Viewer;
})();
