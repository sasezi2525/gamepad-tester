'use strict';
const popnDisplay=document.createElement('div');popnDisplay.id='popn-display';popnDisplay.hidden=true;
const popnColors=['#ece8cf','#dfbb45','#269f7d','#416bb4','#ce4b4b','#416bb4','#269f7d','#dfbb45','#ece8cf'];
let popnShapes='';
for(let i=0;i<9;i++){const x=90+i*67.5,y=i%2===0?281:178;popnShapes+='<circle id="popn-zone-'+i+'" cx="'+x+'" cy="'+y+'" r="37" fill="'+popnColors[i]+'" stroke="#b7c9da" stroke-width="3"/><text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" font-size="22" font-weight="700" fill="#081626" pointer-events="none">'+String.fromCharCode(65+i)+'</text>'}
popnDisplay.innerHTML='<svg viewBox="0 0 720 390" role="img" aria-label="RU014。上段B D F H、下段A C E G Iの9ボタン" style="width:100%;max-height:390px"><path d="M166 47Q180 29 211 29H510Q541 29 554 50L686 279Q707 334 655 351H64Q13 334 35 279Z" fill="#1a3838" stroke="#a7bbc9" stroke-width="4"/>'+popnShapes+'<rect id="popn-zone-9" x="186" y="65" width="58" height="29" rx="13" fill="#34465e" stroke="#b7c9da"/><rect id="popn-zone-10" x="270" y="65" width="58" height="29" rx="13" fill="#34465e" stroke="#b7c9da"/><text x="215" y="120" text-anchor="middle" fill="#e5edf7" font-size="15">SELECT</text><text x="299" y="120" text-anchor="middle" fill="#e5edf7" font-size="15">START</text></svg>';
$('music-cards').before(popnDisplay);
const beforePopnLayout=updateLayout;
updateLayout=function(p){beforePopnLayout(p);popnDisplay.hidden=activeLayout!=='popn'};
function popnFrameUI(now){if(activeLayout==='popn'){const p=selected();musicCards.forEach((item,i)=>{const lit=!!p&&((p.buttons[musicMap[i]]?.value||0)>.5||now<item.until),zone=$('popn-zone-'+i);zone.setAttribute('fill',lit?'#60f4c4':(popnColors[i]||'#34465e'));zone.setAttribute('stroke',lit?'#fff':'#b7c9da');zone.setAttribute('stroke-width',lit?'7':'3');zone.setAttribute('aria-label',musicKinds.popn[i]+(lit?'：ON':'：OFF'))})}requestAnimationFrame(popnFrameUI)}
updateLayout(selected());requestAnimationFrame(popnFrameUI);
