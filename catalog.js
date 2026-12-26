// 名称按牙位归类。编号只用于本图鉴，不对应厂商货号。
// 同一类有不同形制。条目描述的是这里展示的教学模型。
(() => {
  const series = {id:'forceps', name:'拔牙钳', unit:'把', quizPrompt:'这是哪一把牙钳？', model:'Forceps', detail:'钳喙', parts:['钳喙','关节','钳柄']};
  const rows = [
    {
      id:'upper-anterior', name:'上颌前牙钳', en:'Maxillary anterior forceps',
      jaw:'上颌', type:'直钳', feature:'对称钳喙', region:'切牙、尖牙', teeth:[11,12,13,21,22,23],
      alias:'上前牙钳 上颌切牙钳 上颌尖牙钳', pair:'upper-premolar', shape:'straight',
      points:['侧面看，钳喙与钳柄基本在一条直线上。','两侧钳喙对称，内面凹，喙端呈圆弧形。'],
      clue:'先从侧面看钳喙和钳柄是否在同一直线上。',
      difference:'从侧面看，前牙钳平直，前磨牙钳在关节附近有两处反向弯曲。'
    },
    {
      id:'upper-premolar', name:'上颌前磨牙钳', en:'Maxillary premolar forceps',
      jaw:'上颌', type:'反角式', feature:'对称钳喙', region:'第一、第二前磨牙', teeth:[14,15,24,25],
      alias:'上前磨牙钳 上万用钳 上颌双尖牙钳', pair:'upper-anterior', shape:'premolar',
      points:['侧面看，关节两端反向弯曲，呈浅 S 形。','两喙宽度相近，边缘圆钝，均无中央尖突。'],
      clue:'切到侧面找浅 S 形，再看两喙有无尖突。',
      difference:'两者都有对称的圆弧形喙端。浅 S 形弯曲是这把前磨牙钳的线索。'
    },
    ...['右','左'].map((side,i)=>({
      id:'upper-molar-'+(i?'l':'r'), name:'上颌'+side+'侧磨牙钳', en:'Maxillary '+(i?'left':'right')+' molar forceps',
      jaw:'上颌', type:'反角式', feature:'非对称钳喙', region:side+'上第一、第二磨牙', teeth:i?[26,27]:[16,17],
      alias:side+'上后牙钳 '+side+'上磨牙钳 上颌磨牙钳 上颌第一二磨牙钳 上颌第一磨牙钳 上颌第二磨牙钳', pair:'upper-molar-'+(i?'r':'l'), shape:'molar', side:i?1:-1,
      points:['颊侧喙缘有三角形尖突，腭侧呈圆弧形。','切到「辨侧」，尖突在画面'+(i?'右':'左')+'方，对应患者'+side+'侧。'],
      clue:'在「辨侧」视角找到有单个尖突的颊侧喙。画面左边是患者右侧。',
      difference:'将两把都切到「辨侧」。单个尖突位于颊侧，面向患者时，患者的右侧在观察者左边。'
    })),
    {
      id:'upper-third', name:'上颌第三磨牙钳', en:'Maxillary third molar forceps',
      jaw:'上颌', type:'刺枪式', feature:'对称钳喙', region:'第三磨牙', teeth:[18,28],
      alias:'上颌智齿钳 上智齿钳 上颌第三磨牙钳', pair:'upper-root', shape:'third',
      points:['从侧面看，工作端向一侧偏移，前段延伸较长。','这一型的两喙宽而内凹，末端圆弧状，无单侧尖突。'],
      clue:'侧面有明显错位，工作端延长。比较喙端是宽圆还是细窄。',
      difference:'两把都呈刺枪形。第三磨牙钳的末端较宽，根钳从中段开始逐渐变细。'
    },
    {
      id:'upper-root', name:'上颌根钳', en:'Maxillary root forceps',
      jaw:'上颌', type:'刺枪式', feature:'细长钳喙', region:'上颌牙根', teeth:[],
      alias:'上牙根钳 上颌牙根钳 上颌残根钳 刺刀形', pair:'upper-third', shape:'root',
      points:['侧面轮廓呈阶梯状，钳喙和钳柄的长轴错开。','两喙逐渐收细、靠拢，末端比第三磨牙钳窄得多。'],
      clue:'注意阶梯状侧面和细长、相互靠近的喙端。',
      difference:'同为刺枪式，这把根钳窄而长，第三磨牙钳的工作端仍保持较大宽度。'
    },
    ...['右','左'].map((side,i)=>({
      id:'upper-horn-'+(i?'l':'r'), name:'上颌'+side+'侧牛角钳', en:'Maxillary '+(i?'left':'right')+' cowhorn forceps',
      jaw:'上颌', type:'牛角式', feature:'非对称钳喙', region:side+'上第一、第二磨牙', teeth:i?[26,27]:[16,17],
      alias:'上颌牛角钳 上牛角钳 '+side+'上牛角钳 分叉喙', pair:'upper-molar-'+(i?'l':'r'), shape:'horn', side:i?1:-1,
      points:['颊侧喙延伸成一个长弯尖，腭侧喙端有缺口，分成两尖。','「辨侧」视角中，单个长尖在画面'+(i?'右':'左')+'方，对应患者'+side+'侧。'],
      clue:'一边是长弯尖，一边有缺口。用「辨侧」查看单尖在哪一边。',
      difference:'比较同侧的两把钳。牛角钳的颊侧尖更长，腭侧有缺口，普通磨牙钳的腭侧呈圆弧。'
    })),
    {
      id:'lower-anterior', name:'下颌前牙钳', en:'Mandibular anterior forceps',
      jaw:'下颌', type:'直角式', feature:'窄而对称', region:'切牙、尖牙', teeth:[31,32,33,41,42,43],
      alias:'下前牙钳 下颌切牙钳 下颌尖牙钳 鹰嘴钳', pair:'lower-premolar', shape:'lowFront',
      points:['侧面看，短钳喙与钳柄接近直角，呈鹰嘴形。','两喙窄而对称，圆弧形喙端相距很近。'],
      clue:'侧面近直角，钳喙较短、窄，喙端几乎相接。',
      difference:'两者均接近直角。比较钳喙特写，前牙钳更窄，两端靠得更近。'
    },
    {
      id:'lower-premolar', name:'下颌前磨牙钳', en:'Mandibular premolar forceps',
      jaw:'下颌', type:'直角式', feature:'对称钳喙', region:'第一、第二前磨牙', teeth:[34,35,44,45],
      alias:'下前磨牙钳 下万用钳 下颌双尖牙钳 鹰嘴钳', pair:'lower-anterior', shape:'lowPre',
      points:['钳喙与柄近直角，喙端较下颌前牙钳宽。','两喙相对，边缘圆滑无尖突，喙端之间有小间隙。'],
      clue:'在近直角的几把中，找中等宽度、喙端留小缝的一把。',
      difference:'比较喙端宽度和间隙。本组前磨牙钳的两喙比前牙钳宽，间隙也稍大。'
    },
    {
      id:'lower-molar', name:'下颌磨牙钳', en:'Mandibular molar forceps',
      jaw:'下颌', type:'直角式', feature:'双侧尖突', region:'第一、第二磨牙', teeth:[36,37,46,47],
      alias:'下颌第一二磨牙钳 下颌第一磨牙钳 下颌第二磨牙钳 下颌后牙钳 鹰嘴钳', pair:'lower-horn', shape:'lowMolar',
      points:['两侧钳喙宽厚，颊侧和舌侧的喙缘中央各有一个尖突。','尖突较短，两旁仍可见宽阔的喙缘。这一型不分左右。'],
      clue:'寻找两枚短尖突，看看尖突两侧是否还有宽阔的喙缘。',
      difference:'普通磨牙钳的尖突长在宽喙缘中央。牛角钳的整条钳喙逐渐收成弯尖。'
    },
    {
      id:'lower-third', name:'下颌第三磨牙钳', en:'Mandibular third molar forceps',
      jaw:'下颌', type:'直角式', feature:'宽圆钳喙', region:'第三磨牙', teeth:[38,48],
      alias:'下颌智齿钳 下智齿钳', pair:'lower-molar', shape:'lowThird',
      points:['本型关节前的一段较长，向下弯成近直角。','两喙宽大，内面凹陷，喙缘平滑无中央尖突。'],
      clue:'侧看前段延长，再确认宽阔的喙缘上有没有短尖突。',
      difference:'本组第三磨牙钳采用圆喙型。普通下颌磨牙钳的两个喙缘中央各有一个尖突。'
    },
    {
      id:'lower-root', name:'下颌根钳', en:'Mandibular root forceps',
      jaw:'下颌', type:'直角式', feature:'细长钳喙', region:'下颌牙根', teeth:[],
      alias:'下牙根钳 下颌牙根钳 下颌残根钳', pair:'lower-anterior', shape:'lowRoot',
      points:['钳喙向下转折，转折后的工作段细而长。','两侧钳喙越接近末端越窄，尖端相互靠近。'],
      clue:'与同颌前牙钳相比，转弯后的工作段更长、更细。',
      difference:'两把的喙端靠得都很近。下颌根钳转折后的工作段更细长，前牙钳的喙端稍宽。'
    },
    {
      id:'lower-horn', name:'下颌牛角钳', en:'Mandibular cowhorn forceps',
      jaw:'下颌', type:'牛角式', feature:'双侧弯尖', region:'第一、第二磨牙', teeth:[36,37,46,47],
      alias:'下牛角钳 牛角形 牛角状', pair:'lower-molar', shape:'lowHorn',
      points:['两喙呈半圆形，末端像牛角一样向内收尖。','每侧都是一枚长弯尖，尖旁没有宽阔的喙缘。'],
      clue:'观察两侧是否都像一对向内弯曲的牛角。',
      difference:'看尖突两侧。牛角钳没有宽喙缘，普通下颌磨牙钳保留宽喙缘，中央才是尖突。'
    }
  ];
  window.ATLAS = [{...series, items:rows.map((v,i)=>({...v, no:String(i+1).padStart(2,'0')}))}];
})();
