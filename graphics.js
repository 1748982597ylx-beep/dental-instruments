/* Line icons, FDI reference strip and view shortcuts. */
(() => {
'use strict';
const paths={
  // Original optical silhouettes at a 24-unit grid. The categories keep
  // the same symbol across the library, comparison, quiz and tray views.
  forceps:'<g transform="rotate(-28 12 12)"><path d="M9 2.4c-.2 2.5.3 4.4 1.8 5.4M15 2.4c.2 2.5-.3 4.4-1.8 5.4M9.5 5l1.5-.8m3.5.8L13 4.2"/><circle cx="12" cy="9.5" r="2.1"/><path d="M10.5 11c-2 2.2-4 6.1-3.6 10M13.5 11c2 2.2 4 6.1 3.6 10"/></g>',
  prostho:'<path d="M9 4.1c-4.4-2-7.2.7-6.2 5.6l1.1 5.6c.4 2 2 2.6 4.2 1.8q3.9-1.3 7.8 0c2.2.8 3.8.2 4.2-1.8l1.1-5.6c1-4.9-1.8-7.6-6.2-5.6l-3 1.2zM4 14q8-2.8 16 0M12 5.3l1.9.8M7 19.9q5-1.6 10 0"/>',
  ortho:'<rect x="1.8" y="5" width="9" height="14" rx="3"/><rect x="13.2" y="5" width="9" height="14" rx="3"/><path d="M.8 12h3.4m4 0h7.5m4 0h3.5"/><rect x="4.3" y="10" width="4" height="4" rx=".9"/><rect x="15.7" y="10" width="4" height="4" rx=".9"/>',
  implant:'<path d="M9 2.4c-3.3-.8-4.7 1-4.3 4l.6 3.2h13.4l.6-3.2c.4-3-1-4.8-4.3-4l-3 .8zM8.7 9.8l.9 9.4 1.6 2.6h1.6l1.6-2.6.9-9.4M7.4 13.5l9.2-2m-8.8 5 8.4-2m-8 5 7.5-2"/>',
  endo:'<path d="M12 4c-4-2.1-8.8-2-8.8 3.2 0 2.7 1.7 4.5 2.1 7.2.5 3.6 1.5 6.6 2.9 6.6 2.4 0 1.4-8 3.8-8s1.4 8 3.8 8c1.4 0 2.4-3 2.9-6.6.4-2.7 2.1-4.5 2.1-7.2C20.8 2 16 1.9 12 4Z"/><path d="M8.2 7.5Q12 10 15.8 7.5M7.6 10.4l.8 2.1m8-2.1-.8 2.1M12 8.9V13"/>',
  perio:'<path d="M4 15Q7 11 12 13T21 11v8.8H3v-4M6 12C3 6 5 2 9 3l3 .9 3-.9c4-1 6 2 4 7M8 16.5h1m4.5.2h1"/><path d="m1.5 4 2.1 6.1L4 12"/>',
  surgery:'<path d="m8.7 12.1 8.7-9.2a2.4 2.4 0 0 1 3.5 3.3l-8.8 9.3zM8.7 12.1l-3.1 3.3-3.4 6.4 5.9-2.3 4-4m-5.7 2.2 3.7-4.1m1.3-4.2 3.4 3.3m-1.6-5.1 3.3 3.2"/>',
  pediatric:'<path d="M12 5.1C8.9 3.4 5.4 3.3 4 6.4c-1.6 3.6 1.3 6.6 1.9 9.7.6 2.9 1.6 4.8 3 4.8 1.9 0 1.4-5.3 3.1-5.3s1.2 5.3 3.1 5.3c1.4 0 2.4-1.9 3-4.8.6-3.1 3.5-6.1 1.9-9.7-1.4-3.1-4.9-3-8-1.3Z"/><path d="M9.5 11.4q2.5 2.5 5 0M9 8.2v1m6-1v1"/>',
  mucosa:'<path d="M2 10.6C5 9.3 7.3 5 10 6l2 1 2-1c2.7-1 5 3.3 8 4.6-2.2 4.1-5.5 7-10 7s-7.8-2.9-10-7Z"/><path d="M2 10.6q4-.2 7.5-1.1l2.5.4 2.5-.4q3.5.9 7.5 1.1M6 11q6 4 12 0"/>',
  imaging:'<rect x="2.7" y="3" width="18.6" height="18" rx="3.2"/><path d="M5.5 7.4V6h1.7M16.8 18h1.7v-1.4M12 7.6C8.8 5.8 7 8 8.6 11.3c.8 1.8.3 3.5 1.6 5.2.9.7.7-3.8 1.8-3.8s1 4.5 1.8 3.8c1.3-1.7.8-3.4 1.6-5.2C17 8 15.2 5.8 12 7.6Z"/>',
  appearance:'<circle cx="12" cy="12" r="9"/><path fill="currentColor" stroke="none" d="M12 3v18a9 9 0 0 0 0-18Z"/>',
  sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 1v2.6M12 20.4V23M1 12h2.6M20.4 12H23M4.2 4.2l1.9 1.9M17.9 17.9l1.9 1.9m0-15.6-1.9 1.9M6.1 17.9l-1.9 1.9"/>',
  moon:'<path d="M20.8 14A9.2 9.2 0 0 1 10 3.2 9.1 9.1 0 1 0 20.8 14Z"/>',

  book:'<path d="M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  compare:'<rect x="2" y="4" width="8" height="16" rx="2"/><rect x="14" y="4" width="8" height="16" rx="2"/>',
  quiz:'<path d="M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2"/><rect x="8" y="2" width="8" height="4" rx="1.6"/><path d="m8.5 13.6 2.3 2.2 4.8-5.1"/>',
  star:'<path d="m12 2 3.08 6.37 6.92 1.02-5 4.94 1.18 6.97L12 18l-6.18 3.3L7 14.33 2 9.39l6.92-1.02Z"/>',
  share:'<path d="M12 15V2m-4 4 4-4 4 4M8 10H5.7A1.7 1.7 0 0 0 4 11.7v8.1a1.7 1.7 0 0 0 1.7 1.7h12.6a1.7 1.7 0 0 0 1.7-1.7v-8.1a1.7 1.7 0 0 0-1.7-1.7H16"/>',
  help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9.4c.1-3.5 6-3.8 6-.3 0 2.4-3 2.3-3 4.5M12 17h.01"/>',
  expand:'<path d="M9 3H3v6m0-6 6.6 6.6M15 21h6v-6m0 6-6.6-6.6"/>',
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
  const upper=item.jaw==='上颌',shift=item.primary?4:0,n=item.primary?5:8;
  const a=(upper?1:4)+shift,b=(upper?2:3)+shift;
  const teeth=Array.from({length:n*2},(_,i)=>i<n?a*10+n-i:b*10+i-n+1);
  return `<section class="region"><h3>${icon('tooth')}${item.primary?'乳牙牙位':'对应牙位'}<span>${item.region}</span></h3>
  <div class="arch${item.primary?' primary-arch':''}" role="img" aria-label="${item.jaw}牙位，${item.teeth.join('、')||'根钳不限定某一牙位'}" title="按面对患者的方向排列，左边为患者右侧">
    ${teeth.map(n=>{
      const t=n%10,wide=t>(item.primary?3:5);
      const path=!upper&&wide?'M2 23Q1 3 4 5L9 16Q14 3 15 6L16 23V30Q13 33 9 31Q6 33 2 30Z':
        item.primary&&wide?shapes[t+1]:!upper&&t===4?shapes[4]:shapes[t-1];
      const active=item.teeth.includes(n);
      return `<span class="${active?'lit':''}"><svg viewBox="0 0 18 35" aria-hidden="true"><g transform="${upper?'':'translate(0 35) scale(1 -1)'}"><path d="${path}"/><path d="M${wide?2:4} 22Q9 20 ${wide?16:14} 22" fill="none"/></g></svg>${n}</span>`;
    }).join('')}
  </div>${item.teeth.length?'':'<p class="root-note">按牙根归类，不限定单个牙位</p>'}</section>`;
};
})();
