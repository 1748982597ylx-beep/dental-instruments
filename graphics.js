/* Line icons, FDI reference strip and view shortcuts. */
(() => {
'use strict';
const paths={
  book:'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  compare:'<rect x="2" y="4" width="8" height="16" rx="2"/><rect x="14" y="4" width="8" height="16" rx="2"/>',
  quiz:'<path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/><rect x="8" y="2" width="8" height="4" rx="1.6"/><path d="m8.5 13.6 2.3 2.2 4.8-5.1"/>',
  star:'<path d="m12 2 3.08 6.37 6.92 1.02-5 4.94 1.18 6.97L12 18l-6.18 3.3L7 14.33 2 9.39l6.92-1.02Z"/>',
  share:'<path d="m8 10 8-4m-8 8 8 4"/><circle cx="5" cy="12" r="3"/><circle cx="18.7" cy="5" r="3"/><circle cx="18.7" cy="19" r="3"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9.4c.1-3.5 6-3.8 6-.3 0 2.4-3 2.3-3 4.5M12 17h.01"/>',
  expand:'<path d="M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5"/>',
  shrink:'<path d="M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
  reset:'<path d="M3 11a9 9 0 1 1 1.8 6.1M3 5v6h6"/>',
  eye:'<path d="M2 12s3.1-7 10-7 10 7 10 7-3.1 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  cube:'<path d="m12 2 9 5v10l-9 5-9-5V7Zm-9 5 9 5 9-5m-9 5v10"/>',
  search:'<circle cx="10.4" cy="10.4" r="7.25"/><path d="m16 16 5 5"/>',
  zoom:'<circle cx="10.4" cy="10.4" r="7.25"/><path d="m16 16 5 5M7 10.4h6.8M10.4 7v6.8"/>',
  rotate:'<path d="M19 7c2 1 3 2.5 3 4 0 3-4 5-10 5S2 14 2 11c0-1.5 1-3 3-4m4 6 3 3-3 3M8 5l4-2 4 2m-4-2v8"/>',
  pointer:'<path d="M7.8 12.7V5c0-2.4 3.4-2.4 3.4 0v6-2c0-2.2 3.4-2.2 3.4 0v2-1c0-2.2 3.4-2.2 3.4 0v2c0-2.2 3.4-2.2 3.4 0v3c0 4.6-2.4 7-7.3 7-2.6 0-4.5-.8-6-2.8l-4.8-6.1c-1.6-2.2 1-4.2 3-2.1l1.5 1.7Z"/>',
  scan:'<path d="M3 8V5a2 2 0 0 1 2-2h3m8 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3"/><circle cx="12" cy="12" r="4.2"/>',
  tooth:'<path d="M12 4.4C8 3 6.5 2 4 4.1.7 7 4 11.5 4.9 14c.8 2.3.8 7 3.1 7 2.4 0 1.6-7 4-7s1.6 7 4 7c2.3 0 2.3-4.7 3.1-7C20 11.5 23.3 7 20 4.1c-2.5-2.1-4-1.1-8 .3Zm0 0 2.2.7"/>',
  left:'<path d="M20 12H4m6-6-6 6 6 6"/>',right:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
  prev:'<path d="m15 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
  link:'<path d="m9 15 6-6M8 11l-3 3a4.3 4.3 0 1 0 6 6l3-3M10 7l3-3a4.3 4.3 0 1 1 6 6l-3 3"/>',
  bulb:'<path d="M9 17c0-2-4-4.2-4-8a7 7 0 0 1 14 0c0 3.8-4 6-4 8ZM10 21h4"/>',
  check:'<path d="m5 12 4.3 4.6L19 7"/>',close:'<path d="m5.5 5.5 13 13m0-13-13 13"/>',
  switch:'<path d="M3 7h18l-5-5m5 15H3l5 5"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 12v4"/>',
  chart:'<path d="M3 3v17h18M8 15v-4m5 4V6m5 9V9"/>'
};
window.icon=(id,size=19)=>'<svg class="ico" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+paths[id]+'</svg>';
const shapes=[
  'M3 22C4 17 6 3 9 2S14 16 15 22L15 30Q15 32 13 32H5Q3 32 3 30Z',
  'M4 23C5 16 7 3 10 3S13 18 14 23L14 30Q14 32 12 32H6Q4 32 4 30Z',
  'M3.4 23C5 15 7 1 9 1s4 13 5.6 22v6L9 33l-5.6-4Z',
  'M3 22Q4 2 6 3L9 15Q11 2 13 3L15 22V30L9 32 3 30Z',
  'M3 22Q6 3 9 3T15 22V30L9 32 3 30Z',
  'M1.5 22Q2 5 4 5L6 15Q8 3 9 3T12 15Q14 3 15 6T16.5 22V30Q13 33 9 31Q6 33 1.5 30Z',
  'M2 23Q1 4 4 5L7 16Q9 4 10 5L12 15Q14 4 15 8L16 23V30Q13 33 9 31Q6 33 2 30Z',
  'M2.5 23Q2 7 4 8L8 16Q11 5 13 8L15.5 23V30Q13 33 9 31Q6 33 2.5 30Z'
];
window.dentition=item=>{
  if(!item.jaw)return '';
  const upper=item.jaw==='上颌',a=upper?1:4,b=upper?2:3;
  const teeth=Array.from({length:16},(_,i)=>i<8?a*10+8-i:b*10+i-7);
  return `<section class="region"><h3>${icon('tooth')}对应牙位<span>${item.region}</span></h3>
  <div class="arch" role="img" aria-label="${item.jaw}牙位，${item.teeth.join('、')||'根钳不限定某一牙位'}" title="按面对患者的方向排列，左边为患者右侧">
    ${teeth.map(n=>{
      const t=n%10,wide=t>5;
      const path=!upper&&wide?'M2 23Q1 3 4 5L9 16Q14 3 15 6L16 23V30Q13 33 9 31Q6 33 2 30Z':
        !upper&&t===4?shapes[4]:shapes[t-1];
      const active=item.teeth.includes(n);
      return `<span class="${active?'lit':''}"><svg viewBox="0 0 18 35" aria-hidden="true"><g transform="${upper?'':'translate(0 35) scale(1 -1)'}"><path d="${path}"/><path d="M${wide?2:4} 22Q9 20 ${wide?16:14} 22" fill="none"/></g></svg>${n}</span>`;
    }).join('')}
  </div>${item.teeth.length?'':'<p class="root-note">按牙根归类，不限定单个牙位</p>'}</section>`;
};
})();
