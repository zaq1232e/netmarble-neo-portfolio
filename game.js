(() => {
  'use strict';
  const action = document.documentElement.dataset.edition==='pearl'||new URLSearchParams(location.search).get('edition')==='action';
  const app=document.querySelector('#app'), dialog=document.querySelector('#detail-dialog'), P=window.PORTFOLIO_ENTRY;
  const edition=action?'캐릭터 액션·게임디자인':'게임 기획·AI 협업';
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon=id=>window.ARCHIVE_ICONS.icon(id)||'<span aria-hidden="true">×</span>';
  const mark=()=>window.ARCHIVE_ICONS.seal();
  const read=(key,def)=>{try{return localStorage.getItem('jisu-'+key+'-v2')??def}catch{return def}};
  const save=(key,val)=>{try{localStorage.setItem('jisu-'+key+'-v2',val?'on':'off')}catch{}};
  let sound=read('sound','off')==='on',motion=read('motion',matchMedia('(prefers-reduced-motion: reduce)').matches?'off':'on')==='on',audioCtx;
  const exploration={world:'huephoria'};
  const saveExploration=()=>{try{sessionStorage.setItem('jisu-last',exploration.world)}catch{}};
  try{exploration.world=sessionStorage.getItem('jisu-last')||exploration.world}catch{}
  let current={},touchArmed=null,worldPointerType='',returnFocus,turns=[],viewer=0;
  const media={"18":["i18.webp",634,399],"20":["i20.webp",1672,928],"22":["i22.webp",1500,928],"26":["i26.jpg",1400,810],"27":["i27.jpg",1920,1080],"29":["i29.jpg",844,496],"30":["i30.webp",374,540],"32":["i32.jpg",780,624],"33":["i33.webp",248,472],"37":["i37.webp",368,416],"39":["i39.webp",360,424],"41":["i41.webp",360,432],"43":["i43.webp",368,408],"45":["i45.webp",368,384],"47":["i47.webp",368,408],"50":["i50.webp",900,474],"51":["i51.webp",816,459],"54":["i54.webp",237,118],"56":["i56.webp",237,118],"58":["i58.webp",237,118],"61":["i61.webp",768,512],"62":["i62.webp",768,512],"63":["i63.webp",768,512],"65":["i65.webp",1214,480],"67":["i67.webp",209,105],"68":["i68.jpg",1280,720],"70":["i70.jpg",1280,720],"71":["i71.webp",356,442],"73":["i73.webp",355,522],"76":["i76.webp",352,58],"85":["i85.webp",256,256],"87":["i87.webp",256,256],"89":["i89.webp",256,256],"91":["i91.webp",256,256],"93":["i93.webp",256,256],"95":["i95.webp",256,256],"107":["i107.webp",256,256],"109":["i109.webp",256,256],"111":["i111.webp",256,256],"113":["i113.webp",256,256],"115":["i115.webp",256,256],"117":["i117.webp",256,256],"119":["i119.webp",256,256],"121":["i121.webp",256,256],"123":["i123.webp",256,256],"125":["i125.webp",256,256],"127":["i127.webp",256,256],"128":["i128.webp",256,256],"130":["i130.webp",256,256],"132":["i132.webp",256,256],"134":["i134.webp",256,256],"136":["i136.webp",256,256],"138":["i138.webp",256,256],"140":["i140.webp",256,256],"142":["i142.webp",256,256],"144":["i144.webp",256,256],"209":["i209.jpg",900,507],"212":["i212.jpg",900,507],"213":["i213.jpg",900,507],"257":["i257.webp",256,256],"262":["i262.webp",256,256],"265":["i265.webp",256,256],"268":["i268.webp",256,256],"309":["i309.jpg",1600,900],"311":["i311.jpg",1600,900],"313":["i313.jpg",1600,900],"315":["i315.jpg",1600,900]};
  const assetBase=document.documentElement.dataset.assets||'';
  const file=id=>assetBase+'assets/'+(media[id]?'book/'+media[id][0]:id);
  const photo=(id,caption,load='lazy')=>`<img src="${file(id)}" alt="${esc(caption)}" ${media[id]?'width="'+media[id][1]+'" height="'+media[id][2]+'"':''} loading="${load}" decoding="async">`;
  const names={85:'Claude Code',87:'Codex',89:'ChatGPT',91:'Gemini',93:'PixelLab',95:'Suno',107:'Unity',109:'Google Drive',111:'GitHub',113:'ComfyUI',115:'Midjourney',117:'Aseprite',119:'Clip Studio Paint',121:'Photoshop',123:'Blender',125:'Figma',127:'InDesign',128:'OBS',130:'ElevenLabs',132:'Freesound',134:'Steam',136:'Context7',138:'Microsoft Learn',140:'Firecrawl',142:'Serena',144:'YouTube Transcript'};
  const logos=items=>`<ul class="tool-list">${items.map(([id,what])=>`<li>${photo(id,'')}<b>${names[id]}</b><span>${what}</span></li>`).join('')}</ul>`;
  const zoom=(id,caption)=>`<button type="button" class="zoom" data-zoom="${id}" data-label="${esc(caption)}" aria-label="${esc(caption)} 확대">${photo(id,caption)}${icon('expand')}</button>`;
  const fig=(id,caption,style='')=>`<figure class="proof ${style}">${zoom(id,caption)}<figcaption>${caption}</figcaption></figure>`;
  const gallery=(items,style='')=>`<div class="gallery ${style}" style="--cols:${items.length===3?3:2}">${items.map(([id,cap])=>fig(id,cap,style)).join('')}</div>`;
  const compare=(slides,active=0,style='')=>`<div class="compare ${style}"><div class="options" role="group" aria-label="비교할 화면 선택">${slides.map(([label],i)=>`<button data-frame="${i}" aria-pressed="${active===i}">${label}</button>`).join('')}</div><div class="frames" aria-live="polite">${slides.map(([,id,label],i)=>`<div ${i===active?'':'hidden'}>${fig(id,label,style)}</div>`).join('')}</div></div>`;
  const sequence=(ids,caption,run=false)=>`<figure class="sequence ${run?'run':''}">${run?`<div class="runner">${photo(ids[0],'아덴 달리기 프레임','eager')}<button data-action="run" aria-pressed="false">동작 재생</button></div>`:''}<div class="film" style="--count:${ids.length}">${ids.map((id,i)=>`<button ${run?'data-step="'+i+'" aria-pressed="'+(i===0)+'"':'data-zoom="'+id+'" data-label="'+esc(caption)+' · '+(i+1)+'"'}>${photo(id,caption+' · '+(i+1))}</button>`).join('')}</div><figcaption>${caption}</figcaption></figure>`;
  const note=(key,copy)=>`<aside class="note"><b>${key}</b><p>${copy}</p></aside>`;
  const row=(label,title,text,image)=>`<section class="block split"><div><p class="kicker">${label}</p><h2>${title}</h2><p>${text}</p></div>${image}</section>`;
  const journey=(label,title,items,style='')=>`<section class="block"><p class="kicker">${label}</p><h2>${title}</h2><div class="triptych">${items.map(([id,cap,copy])=>`<div>${fig(id,cap,style)}<p>${copy}</p></div>`).join('')}</div></section>`;
  const facts=(title,items)=>`<section class="block"><h2>${title}</h2><ol class="facts">${items.map(([k,n,p])=>`<li><small>${k}</small><strong>${n}</strong><p>${p}</p></li>`).join('')}</ol></section>`;
  const fold=(title,html)=>`<details class="fold"><summary>${title}</summary>${html}</details>`;
  const D=window.buildChapters({action,fig,gallery,row,compare,sequence,note,journey,logos,facts,fold});
  const worldFor=id=>D.worlds.find(w=>w.id===id)||D.worlds[0];
  let selection=Math.max(0,D.worlds.findIndex(w=>w.id===exploration.world));
  const route=k=>k.includes('/')?'#/folio/'+k:'#/'+k;
  const link=(k,label,cls='')=>`<a href="${route(k)}" class="${cls}">${label}</a>`;
  const order=['status','process',...D.records.map(r=>r.key),'tools'];
  const titles={start:'시작 화면',status:'기획자 소개',process:'디자인 프로세스',world:'월드 선택',tools:'도구와 MCP'};
  const rec=k=>D.records.find(p=>p.key===k);
  const label=k=>titles[k]||rec(k)?.nav||'목차';
  const navLabel=k=>rec(k)?worldFor(rec(k).world).name+' · '+label(k):label(k);
    const islandOutlines = {
    "huephoria": "250,195 265,160 290,138 343,117 380,115 420,97 452,92 488,75 527,55 545,32 592,18 662,23 742,53 827,50 874,30 922,32 960,18 1020,15 1074,28 1157,23 1210,40 1247,58 1314,57 1359,73 1417,82 1445,105 1424,130 1445,145 1485,180 1455,207 1404,212 1384,245 1365,265 1334,280 1344,295 1289,314 1260,340 1224,350 1167,360 1114,374 1060,369 1002,379 945,405 912,410 912,429 872,440 885,455 837,455 802,435 747,437 678,425 610,404 592,380 550,380 502,365 455,335 443,299 392,299 348,264 302,259 280,240 255,225",
    "comma": "32,305 53,274 97,262 137,255 177,260 207,252 252,257 290,280 302,297 278,319 227,325 215,344 265,350 308,355 348,364 378,377 423,374 465,400 508,422 543,447 577,464 620,471 663,482 707,496 743,527 752,564 722,582 673,587 657,567 613,564 587,546 548,541 537,516 495,511 458,509 433,497 390,497 375,514 408,526 420,552 438,574 490,582 497,599 555,594 605,617 658,649 672,672 645,694 612,711 573,719 543,741 490,757 463,774 478,794 520,803 545,796 592,784 627,791 657,828 635,851 588,856 558,869 510,868 463,878 412,876 362,876 330,854 293,854 267,839 235,836 198,828 168,799 133,793 108,764 88,741 42,716 35,682 22,652 28,634 15,601 17,571 35,541 35,506 23,476 38,449 68,425 55,404 78,382 112,385 127,374 87,367 50,347 28,332",
    "pioneer": "785,659 830,622 840,597 882,586 864,561 875,539 905,521 939,512 967,486 1015,471 1052,474 1089,450 1127,429 1185,414 1227,407 1245,380 1295,364 1339,340 1367,319 1397,307 1434,317 1465,287 1500,270 1554,267 1589,280 1605,307 1644,344 1657,384 1639,414 1654,449 1652,484 1655,516 1654,554 1660,602 1650,636 1649,676 1634,704 1650,741 1632,786 1589,816 1539,843 1500,854 1465,871 1427,894 1380,906 1327,903 1277,903 1234,893 1184,888 1157,866 1114,848 1132,828 1174,814 1212,789 1247,769 1207,761 1167,756 1147,734 1097,734 1035,722 990,722 949,747 907,762 864,762 820,739 812,706 785,697"
  };
  // The original map remains the only bitmap. Remove each island's interior
  // from the fixed foundation before compositing its soft-edged movable layer.
  // This avoids leaving a second mountain/roof underneath the enlarged copy.
  const worldFoundation = () => `<svg class="world-foundation" viewBox="0 0 1672 941" aria-hidden="true" focusable="false"><defs><mask id="world-foundation-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1672" height="941"><rect width="1672" height="941" fill="white"/>${D.worlds.map(w=>`<polygon class="island-base-hole" data-points="${islandOutlines[w.id]}" data-x="${w.x*16.72}" data-y="${w.y*9.41}" points="${islandOutlines[w.id]}" fill="black" transform="translate(${w.x*16.72} ${w.y*9.41}) scale(.97) translate(${-w.x*16.72} ${-w.y*9.41})"/>`).join('')}</mask></defs><image href="${assetBase}assets/world-sea.png" width="1672" height="941" mask="url(#world-foundation-mask)"/></svg>`;
  const islandSurface = w => `<svg class="island-surface" viewBox="0 0 1672 941" preserveAspectRatio="xMidYMid meet" aria-hidden="true" focusable="false"><defs><filter id="island-soft-${w.id}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="4"/></filter><mask id="island-mask-${w.id}" maskUnits="userSpaceOnUse" x="-40" y="-40" width="1752" height="1021"><polygon points="${islandOutlines[w.id] || ''}" fill="white" filter="url(#island-soft-${w.id})"/></mask></defs><g class="island-cutout" data-points="${islandOutlines[w.id] || ''}" style="transform-origin:${(w.x*16.72).toFixed(3)}px ${(w.y*9.41).toFixed(3)}px"><image href="${assetBase}assets/world-sea.png" width="1672" height="941" mask="url(#island-mask-${w.id})"/></g><polygon class="island-hit" points="${islandOutlines[w.id] || ''}"/></svg>`;

  function ping(type='focus') {
    if (!sound) return;
    try {
      audioCtx ||= new (window.AudioContext || window.webkitAudioContext)();
      audioCtx.resume();
      const o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime;
      o.type='sine'; o.frequency.setValueAtTime(type==='enter'?440:660,t); o.frequency.exponentialRampToValueAtTime(type==='enter'?880:440,t+.12);
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.035,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+.18);
      o.connect(g);g.connect(audioCtx.destination);o.start(t);o.stop(t+.2);
    } catch {}
  }
  function applyPreferences(){document.documentElement.classList.toggle('reduced-motion',!motion);}

  function renderWorld(){
    touchArmed=null;worldPointerType='';
    app.innerHTML=`<main class="world-screen world-natural screen" id="main-content" tabindex="-1"><div class="world-ambient" aria-hidden="true"></div><div class="world-vignette" aria-hidden="true"></div>
      <header class="world-navigation"><button data-action="title">시작 화면</button><h1 class="world-select-heading" tabindex="-1">월드 선택</h1><div><button data-action="index">전체 목차</button><button data-action="settings" aria-label="환경 설정">${icon("settings")}</button></div></header>
      <div class="map-viewport"><div class="world-plane"><img class="world-art" src="${assetBase}assets/world-sea.png" alt="바다 너머의 휴포리아 성문, 왼쪽의 comma, 마을, 오른쪽의 피오니어 항구">${worldFoundation()}
        ${D.worlds.map((w,i)=>`<button class="world-node ${i===selection?'selected':''}" style="--x:${w.x}%;--y:${w.y}%;--accent:${w.accent}" data-world="${w.id}" data-index="${i}" aria-label="${esc(w.name)} — ${esc(w.title)} 기획 기록 보기" aria-describedby="world-interaction-hint">${islandSurface(w)}<span class="island-name">${esc(w.name)}<span class="island-genre">${w.genre}</span><small class="island-touch-hint">한 번 더 눌러 입장</small></span></button>`).join('')}
      </div></div>
      <nav class="world-list" aria-label="프로젝트 순서">${D.worlds.map(w=>`<a href="#/folio/${w.id}/${w.first}"><strong>${w.name}</strong><span>${w.question}</span></a>`).join("")}</nav><footer class="world-bottom"><p id="world-interaction-hint"><span class="world-pointer-guide">원하는 월드를 선택하세요 · 방향키 선택 · Enter 입장</span><span class="world-touch-guide">섬을 선택한 뒤 한 번 더 눌러 입장</span></p><button data-action="process">디자인 프로세스</button><button data-action="tools">도구와 MCP</button></footer></main>`;
    updateSelection(false);
  }
  function updateSelection(withSound=true){
    const w=D.worlds[selection];
    exploration.world=w.id;saveExploration();
    app.querySelectorAll('.world-node').forEach((b,i)=>{
      b.classList.toggle('selected',i===selection);b.classList.toggle('is-armed',b.dataset.world===touchArmed);
      b.classList.toggle('is-raised',i===selection&&(worldPointerType==='mouse'||touchArmed===b.dataset.world||document.activeElement===b));
      b.setAttribute('aria-current',i===selection?'true':'false');
    });
    // The world camera stays fixed. Only a clipped island responds to selection.
    if(withSound)ping();
  }


  app.addEventListener('pointerover',e=>{
    const node=e.target.closest('.world-node');
    if(node&&e.pointerType==='mouse'&&!P?.isActive()){
      worldPointerType='mouse';touchArmed=null;const changed=Number(node.dataset.index)!==selection;selection=Number(node.dataset.index);updateSelection(changed);
    }
  });
  app.addEventListener('pointerout',e=>{
    if(current.view!=='world'||e.pointerType!=='mouse')return;
    const from=e.target.closest('.world-node'),to=e.relatedTarget?.closest?.('.world-node');
    if(from&&!to){worldPointerType='';app.querySelectorAll('.world-node').forEach(b=>b.classList.remove('is-raised'));}
  });
  app.addEventListener('pointerdown',e=>{
    if(current.view!=='world')return;
    worldPointerType=e.pointerType||'';
    if(!e.target.closest('.world-node')&&touchArmed){touchArmed=null;updateSelection(false);}
  });
  app.addEventListener('focusin',e=>{
    const node=e.target.closest('.world-node');
    if(node){if(!['touch','pen'].includes(worldPointerType))worldPointerType='keyboard';selection=Number(node.dataset.index);updateSelection(false);}
  });
  app.addEventListener('pointermove',e=>{
    if(!motion||current.view!=='start')return;
    const s=app.querySelector('.title-scene');
    s.style.setProperty('--look-x',((e.clientX/innerWidth-.5)*12)+'px');
    s.style.setProperty('--look-y',((e.clientY/innerHeight-.5)*8)+'px');
  });

  function renderStart(){
    app.innerHTML=`<main class="title-screen screen" id="main-content" tabindex="-1">
    <div class="title-scene" aria-hidden="true"><img class="title-art" src="${assetBase}assets/title-v2.webp" alt="" fetchpriority="high"></div>
    <div class="title-shade"></div><div class="title-grain"></div>
    <div class="title-composition">${mark()}<p class="title-overline">JISU · GAME DESIGN ARCHIVE</p><h1 tabindex="-1">PORTFOLIO</h1>
    <div class="title-divider"><i></i><span>${action?'전투에서 배운 기술로 다시 찾는 길':'플레이어가 한 번 더 도전하는 순간을 설계합니다'}</span><i></i></div></div>
    <div class="title-menu"><button class="start-choice" data-action="status">시작하기</button><div class="quick">${link('world','월드 선택')}<button data-action="index">전체 목차</button></div></div>
    <footer class="title-footer"><button class="title-identity" data-action="status">정지수 <i>·</i> ${edition}</button><button class="quiet-button" data-action="settings">${icon('settings')}환경 설정</button></footer></main>`;
  }
  function bookHead(active){
    return `<header class="book-head"><a href="#/world" class="map-link" aria-label="월드맵">${icon("map")}<span>월드맵</span></a><nav aria-label="주요 목차">${[['status','기획자 소개'],['process','디자인 프로세스'],...D.worlds.map(w=>[w.id+'/'+w.first,w.name]),['tools','도구와 MCP']].map(([k,name])=>link(k,name,k.split('/')[0]===active?'active':'')).join('')}</nav><div class="book-buttons"><button data-action="index" aria-label="전체 목차">${icon('book')}<span>목차</span></button><button data-action="settings" aria-label="환경 설정">${icon('settings')}</button></div></header>`;
  }
  function nextLine(k){
    const i=order.indexOf(k),prev=order[i-1]||'start',next=order[i+1]||'status';
    return `<nav class="pages" aria-label="앞뒤 기록">${link(prev,'<small>이전</small>'+navLabel(prev))}<span>${String(i+1).padStart(2,'0')} / ${order.length}</span>${link(next,'<small>'+(k==='tools'?'처음으로':'다음')+'</small>'+navLabel(next))}</nav>`;
  }
  function wrap(section,body){
    return `<div class="journal ${section}">${bookHead(section)}<main id="main-content" tabindex="-1">${body}</main></div>`;
  }
  function profile(){
    const skills=[
      ['huephoria/combat','전투 밸런스','회복 시간을 0.6초에서 1.2초로 늘리고 같은 거리에서 다시 대시했습니다.'],
      ['huephoria/aden','비주얼 디렉션','아덴의 상징을 정하고, 모션 초안에서 망토와 다리를 직접 고쳤습니다.'],
      ['pioneer/check','AI 구현 검수','카드 없이도 추첨되는 복권을 찾아 보유 조건과 연출 순서를 바로잡았습니다.']
    ];
    return wrap('status',`<div class="profile-layout">
      <section class="identity"><p class="kicker">기획자 상태창 <i></i> 시스템·콘텐츠 기획</p><h1>정지수</h1><p class="school">삼육대학교 아트앤디자인학과</p>
      <h2>첫 10분, 어느 순간에<br>한 번 더 해 보고 싶어질까?</h2>
      <p>디자인을 전공한 게임 기획자입니다. ${action?'공격을 준비하는 자세가 읽히는지, 대시한 뒤 착지할 곳이 보이는지 직접 조작하며 확인합니다. 캐릭터의 동작과 화면 구도, 지형을 함께 조정합니다.':'직접 플레이하며 같은 행동만 반복해도 이기는 구간을 찾습니다. AI와 함께 수정안을 구현하고 다시 해 보며, 수치를 조정할지 규칙을 바꿀지 결정합니다.'}</p>
      <a class="mail" href="mailto:zaq1232e@naver.com">zaq1232e@naver.com</a>
      </section><section class="abilities"><h2>주요 기획 역량</h2>${(action?[1,0,2]:[0,2,1]).map(i=>{const [k,t,c]=skills[i];return link(k,`<b>${t}</b><span>${c}</span>`)}).join('')}
      ${link('tools',`<span>${[85,87,89,91,93,95].map(n=>photo(n,names[n])).join('')}</span><b>도구와 MCP</b>`,'mini-tools')}</section>
      </div><section class="project-strip" aria-label="세 프로젝트">${D.worlds.map(w=>link(w.id+'/'+w.first,`<div class="cover">${photo(w.cover,w.genre,'eager')}<strong>${w.name}</strong></div><h3>${w.question}</h3><p>${w.role}</p>`)).join('')}</section>${nextLine('status')}`);
  }
  function processPage(){
    return wrap('process',`<div class="process-scene" aria-hidden="true"><img class="title-art" src="${assetBase}assets/title-v2.webp" alt=""></div><div class="spread-top"><p class="kicker">디자인 프로세스</p><h1>첫 10분의 재미를 설계하는 다섯 단계</h1></div>
    <ol class="method">${D.steps.map(([phase,title,body,output,k,cap],i)=>`<li><div class="medallion">${['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ'][i]}</div><h2>${phase}</h2><h3>${title}</h3><p>${body}</p><strong>${output}</strong>${link(k,cap)}</li>`).join('')}</ol>
    <div class="map-invite">${link('world',icon('map')+'월드 선택','primary')}${link('huephoria/intro','휴포리아부터 순서대로 읽기')}</div>${nextLine('process')}`);
  }
  function chapter(record){
    const w=worldFor(record.world);
    return wrap(w.id,`<nav class="chapters" aria-label="${w.name} 세부 기록">${D.records.filter(r=>r.world===w.id).map(r=>link(r.key,r.nav,r===record?'active':'')).join('')}</nav>
    <article><header class="intro-copy"><span class="project-title">${w.name}</span><span>${w.genre}</span><span>${record.stage}</span></header>
    <section class="hero"><div class="hero-copy"><h1>${record.title}</h1><p>${record.lead}</p><div class="role"><b>내 역할</b><span>${record.role}</span></div>${logos(record.tools)}</div><div class="hero-art">${record.hero}</div></section>
    <div class="phase-line" aria-label="현재 디자인 단계">${D.steps.map(([s],i)=>`<span class="${record.phases.includes(i)?'on':''} ${w.id==='comma'&&i>2?'future':''}">${s}${w.id==='comma'&&i>2?'<small>미진행</small>':''}</span>`).join('')}</div>
    ${record.body}</article>${nextLine(record.key)}`);
  }
  function toolPage(){
    const groups=[
      ['기획 · 구현 · 협업',[[85,'시제품·규칙 구현, 동선도 제작'],[87,'주민 동선 설계 협업·모션 보정'],[89,'규칙 비교·초기 카드 원화'],[91,'방 구도·물건 배치 비교'],[107,'전투·레벨 구현, 빌드 확인'],[109,'기준 이미지·결정 기록 공유'],[111,'프로젝트 저장소 연결']]],
      ['캐릭터 · 도트 · 3D',[[93,'캐릭터 도트와 모션 초안'],[113,'자세별 외형 비교'],[115,'비주얼 콘셉트 시안'],[117,'모션 시트와 픽셀 대조'],[119,'캐릭터 그림 보정'],[121,'그래픽 보정·편집'],[123,'3D 재질·카메라 시험']]],
      ['편집 · 녹화 · 사운드',[[125,'화면 편집·MCP 연결'],[127,'지면 레이아웃 편집'],[128,'게임 창 테스트 녹화'],[95,'피오니어 상황별 배경음악'],[130,'음성·효과음 연결 시험'],[132,'효과음 자료실 연결 시험']]]
    ];
    return wrap('tools',`<div class="spread-top"><p class="kicker">도구와 MCP</p><h1>시안을 만들고, 게임 안에서 확인하는 과정</h1><p>Claude Code에서 Codex에 기획 검토를 요청하고, PixelLab API로 만든 모션 후보를 직접 비교했습니다.</p></div>
    <div class="cases">${[['huephoria/aden','Aseprite MCP','아덴의 망토 보정','망토를 고칠 방향을 선으로 표시해 Codex에 전달하고, 낙하와 슬라이드 동작의 보정 전후 픽셀을 비교했습니다.'],['huephoria/camera','Unity MCP','휴포리아 씬 점검','Claude Code와 Codex를 Unity에 연결해 씬 목록과 콘솔의 오류 메시지를 확인했습니다.'],['pioneer/check','Blender MCP','마을 카메라 시험','Claude Code와 Blender를 연결해 시험 씬에서 건물의 재질과 아이소메트릭 카메라 구도를 확인했습니다.']].map(([k,tag,title,body])=>link(k,`<div class="kicker">${tag}</div><h2>${title}</h2><p>${body}</p>`)).join('')}</div>
    <div class="tools-grid">${groups.map(([name,items])=>`<section><h2>${name}</h2>${logos(items)}</section>`).join('')}</div>
    <section class="research"><h2>자료 조사와 코드 탐색에 연결한 MCP</h2>${logos([[134,'게임 정보와 부정적 리뷰'],[136,'Unity 입력 문서'],[138,'C# 공식 문서'],[140,'공개 웹페이지 본문'],[142,'C# 함수와 호출 위치'],[144,'공개 영상 자막']])}</section>
    <footer class="sign"><b>정지수 · 시스템·콘텐츠 기획</b><a class="mail" href="mailto:zaq1232e@naver.com">zaq1232e@naver.com</a></footer>${nextLine('tools')}`);
  }
  function openModal(title,html,cls=''){
    if(!dialog.open)returnFocus=document.activeElement;
    dialog.className=cls;
    dialog.innerHTML=`<div class="dialog-head"><h2 id="dialog-title">${title}</h2><button data-action="close" class="icon-button" aria-label="닫기">×</button></div>${html}`;
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
    dialog.querySelector('[data-action=close]').focus({preventScroll:true});
  }
  function index(){
    openModal('전체 목차',`<div class="contents"><nav>${['start','status','process','world','tools'].map(k=>link(k,label(k))).join('')}</nav>${D.worlds.map(w=>`<section><h3>${w.name}</h3>${D.records.filter(r=>r.world===w.id).map(r=>link(r.key,r.nav,current.key===r.key?'active':'')).join('')}</section>`).join('')}</div>`);
  }
  function settings(){
    openModal('환경 설정',`<div class="settings-body">${[['motion','화면 전환 효과',motion],['sound','선택 효과음',sound]].map(([k,c,v])=>`<button class="setting-row" data-action="${k}" aria-pressed="${v}">${c}<b>${v?'켜짐':'꺼짐'}</b></button>`).join('')}<button class="text-action" data-action="credits">이미지·제작 안내</button></div>`);
  }
  function showcase(n){
    viewer=(n+turns.length)%turns.length;
    const source=turns[viewer];
    openModal(source.dataset.label,`<div class="viewer-frame"><button data-action="magnify" aria-label="원본 크기 전환">${photo(source.dataset.zoom,source.dataset.label,'eager')}</button></div><div class="viewer-nav"><button data-action="previous" ${turns.length<2?'disabled':''}>이전 이미지</button><span>${viewer+1} / ${turns.length}</span><button data-action="next" ${turns.length<2?'disabled':''}>다음 이미지</button></div>`,'viewer');
  }
  const aliases={'archive/pioneer':'pioneer/begin','archive/method':'huephoria/combat','archive/camera':'huephoria/camera','archive/implementation':'huephoria/camera','archive/pixel':'huephoria/aden','archive/ready-pose':'huephoria/aden','archive/pixel-review':'huephoria/aden','archive/direction':'huephoria/aden','archive/colour':'huephoria/intro','huephoria/abilities':'huephoria/intro','huephoria/journey':'huephoria/intro','huephoria/exhibition':'huephoria/camera','huephoria/foreground':'huephoria/level','huephoria/route':'huephoria/level','huephoria/direction':'huephoria/level','comma/screen':'comma/compare','overview':'status','codex/creator':'status'};
  function decode(){
    let key=location.hash.replace(/^#\/?/,'').replace(/^(folio|region)\//,'').replace(/^hue\//,'huephoria/').replace(/^codex\/(?!creator)/,'');
    key=Object.hasOwn(aliases,key)?aliases[key]:key;
    if(key==='archive')key='pioneer/begin';
    if(D.worlds.some(w=>w.id===key))key+='/'+worldFor(key).first;
    return Object.hasOwn(titles,key)||rec(key)?key:'start';
  }
  let timer=null;
  function halt(){
    clearInterval(timer);timer=null;
    const btn=app.querySelector('[data-action="run"]');
    if(btn){btn.textContent='동작 재생';btn.setAttribute('aria-pressed','false')}
  }
  function setStep(i){
    const strip=[...app.querySelectorAll('[data-step]')];
    if(!strip.length)return;
    strip.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    app.querySelector('.runner img').src=strip[i].querySelector('img').src;
  }
  function render(){
    halt();P.sync(location.hash);
    if(dialog.open)dialog.close();
    const k=decode(),record=rec(k);
    if(location.hash!==route(k))history.replaceState(null,'',route(k));
    current={key:k,view:record?'folio':k};
    document.title=(k==='start'?'':navLabel(k)+' | ')+'정지수 · '+edition+' 포트폴리오';
    if(k==='world')renderWorld();
    else if(k==='start')renderStart();
    else if(record){
      selection=D.worlds.findIndex(w=>w.id===record.world);
      exploration.world=record.world;saveExploration();
      app.innerHTML=chapter(record);
    }else app.innerHTML=k==='tools'?toolPage():k==='process'?processPage():profile();
    for(const a of app.querySelectorAll('a.active'))a.setAttribute('aria-current','page');
    app.querySelectorAll('h1').forEach(n=>{n.tabIndex=-1;n.focus({preventScroll:true})});
    app.querySelectorAll('nav .active').forEach(a=>a.scrollIntoView({block:'nearest',inline:'nearest'}));
    window.scrollTo(0,0);
  }
  function go(k){P.cancel();if(dialog.open)dialog.close();if(location.hash===route(k))render();else location.hash=route(k)}
  function travel(id){
    if(P.isActive())return;
    const w=worldFor(id),destination=route(id+'/'+w.first);
    selection=D.worlds.indexOf(w);updateSelection(false);ping('enter');
    try{P.begin(w,{targetHash:destination,motion})}catch{P.cancel()}
    location.hash=destination;
  }
  document.addEventListener('click',event=>{
    const b=event.target.closest('a,button');
    if(!b)return;
    if(b.matches('.skip-link')){event.preventDefault();app.querySelector('main').focus();return}
    if(b.matches('a')){
      if(dialog.open)dialog.close();
      if(b.hash===location.hash){event.preventDefault();window.scrollTo(0,0)}
      if(b.hash==='#/world'&&current.key==='process'&&!event.ctrlKey&&!event.metaKey){
        const landmark=app.querySelector('.title-art');
        if(landmark)P.beginStart({targetHash:b.hash,motion});
      }
      return;
    }
    const {world,action:key,zoom:z,frame,step}=b.dataset;
    if(world){
      const touch=event.detail>0&&(['touch','pen'].includes(worldPointerType)||matchMedia('(hover:none) and (pointer:coarse)').matches);
      if(touch&&touchArmed!==world){touchArmed=world;selection=D.worlds.findIndex(w=>w.id===world);updateSelection();return}
      travel(world);return;
    }
    if(z){turns=[...app.querySelectorAll('[data-zoom]')].filter(el=>el.getClientRects().length);showcase(turns.indexOf(b));return}
    if(frame!=null){
      const c=b.closest('.compare');
      c.querySelectorAll('[data-frame]').forEach((n,i)=>n.setAttribute('aria-pressed',String(i===+frame)));
      c.querySelectorAll('.frames>div').forEach((n,i)=>n.hidden=i!==+frame);
      return;
    }
    if(step!=null){halt();setStep(+step);return}
    if(!key)return;
    ping('enter');
    switch(key){
      case 'run':{
        if(timer){halt();break}
        let i=+app.querySelector('[data-step][aria-pressed=true]').dataset.step;
        b.textContent='일시 정지';b.setAttribute('aria-pressed','true');
        timer=setInterval(()=>{i=(i+1)%6;setStep(i)},1000/12);break;
      }
      case 'title':go('start');break;
      case 'index':index();break;
      case 'settings':settings();break;
      case 'close':dialog.close();break;
      case 'magnify':b.classList.toggle('original');break;
      case 'previous':showcase(viewer-1);break;
      case 'next':showcase(viewer+1);break;
      case 'motion':case 'sound':{
        const v=key==='motion'?(motion=!motion):(sound=!sound);save(key,v);applyPreferences();if(!motion)P.cancel();
        b.setAttribute('aria-pressed',String(v));b.querySelector('b').textContent=v?'켜짐':'꺼짐';break;
      }
      case 'credits':openModal('이미지·제작 안내',`<div class="source-body"><p>기획과 아트 디렉션 · 정지수<br>사이트 구현과 월드 일러스트 · ChatGPT</p><p>게임 화면과 제작 시안은 프로젝트 작업 자료입니다. 휴포리아의 초기 원화와 채색, 수호골렘 디자인과 일부 모션은 팀원이 맡았습니다. 각 기록에 사용 도구와 직접 수행한 작업을 구분했습니다.</p>${window.ARCHIVE_ICONS.credit()}</div>`);break;
      default:if(Object.hasOwn(titles,key))go(key);
    }
  });
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>{if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})});
  window.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const delta=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;
    if(dialog.open){if(delta&&dialog.classList.contains('viewer')){e.preventDefault();showcase(viewer+delta)}return}
    if(e.key==='Escape'){go(current.view==='folio'?'world':'start');return}
    if(e.target.closest('.options,.film')){if(delta){const btns=Array.from(e.target.parentNode.children),b=btns[(btns.indexOf(e.target)+delta+btns.length)%btns.length];e.preventDefault();b.focus();b.click()}return}
    if(e.key==='Enter'&&!e.repeat&&!e.target.closest('button,a,summary')){
      e.preventDefault();if(current.view==='world')travel(D.worlds[selection].id);
      else if(current.view==='start')go('status');else if(current.view==='status')go('process');else if(current.view==='process')go('world');
    }
    if(delta&&current.view==='world'){e.preventDefault();worldPointerType='keyboard';touchArmed=null;selection=(selection+delta+D.worlds.length)%D.worlds.length;updateSelection();app.querySelectorAll('.world-node')[selection].focus({preventScroll:true})}
    else if(delta&&order.includes(current.key)){const target=order[order.indexOf(current.key)+delta];if(target){e.preventDefault();go(target)}}
  });
  window.addEventListener('hashchange',render);
  window.addEventListener('pagehide',()=>{halt();P.cancel()});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)halt()});
  applyPreferences();render();
})();
