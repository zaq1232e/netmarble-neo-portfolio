(() => {
  'use strict';
  const app = document.getElementById('app');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const asset = src => '../assets/' + (typeof src === 'number' ? book(src) : src);
  const motion = () => !reduced.matches;
  const num = n => String(n).padStart(2, '0');
  const icon = name => `<i class="icon ${name}" aria-hidden="true"></i>`;
  const arrow = '<span class="arrow" aria-hidden="true"></span>';
  const again = (dest, text) => `<a class="back" href="#/${dest}">${arrow}${text}</a>`;
  const cta = (dest,text,attr) => `<a href="#/${dest}" class="gold-action" ${attr}>${text}</a>`;
  const alias = {
    title:'start', map:'world', profile:'status', process:'archive/process', tools:'archive/tools',
    'huephoria/intro':'huephoria/1', 'huephoria/aden':'huephoria/3', 'huephoria/level':'huephoria/4',
    'huephoria/combat':'huephoria/5', 'huephoria/camera':'huephoria/5',
    'pioneer/begin':'pioneer/1', 'pioneer/rebuild':'pioneer/1', 'pioneer/risk':'pioneer/2',
    'pioneer/cards':'pioneer/3','pioneer/check':'pioneer/5','comma/space':'comma/1','comma/compare':'comma/3'
  };
  const homeFor = id => id + (id === 'archive' ? '/process' : '/1');

  function start() {
    return `<section class="start" id="start" aria-label="게임디자인 포트폴리오">
      <div class="opening">
        <h1><span>GAME DESIGN</span>PORTFOLIO</h1>
        ${cta('status','시작하기','data-start')}
      </div>
      <footer class="signature">정지수 <span></span> 게임 시스템 · 콘텐츠 기획</footer>
    </section>`;
  }
  function intro() {
    return `<section class="status-screen" id="status" aria-label="기획자 소개">
      <div class="status-scene" aria-hidden="true"><img class="title-art" src="overlook.webp" alt=""></div>
      <section class="status-window system-panel" aria-label="기획자 상태창">
        <header class="status-head">
          <span class="status-heading"><i aria-hidden="true"></i>상태창</span>
          <span class="status-signal"><i aria-hidden="true"></i>시스템 가동</span>
        </header>
        <div class="status-content">
          <div class="status-identity">
            <div class="status-emblem" aria-hidden="true">${icon('book')}</div>
            <p class="status-profession">게임 시스템 · 콘텐츠 기획</p>
            <h1>정지수</h1>
            <div class="status-contact">삼육대학교 아트앤디자인학과<br><a href="mailto:zaq1232e@naver.com">zaq1232e@naver.com</a></div>
          </div>
          <div class="status-skills">
            <h2>첫 10분, 어느 순간에<br>한 번 더 해 보고 싶어질까?</h2>
            <div class="profile-text">
              <p class="status-skill">디자인을 전공한 게임 기획자입니다. 직접 플레이하면서 다음 행동을 망설였던 순간, 같은 행동만 반복해도 이길 수 있었던 순간을 찾습니다.</p>
              <p class="status-skill">휴포리아에서는 적을 피해 물러나는 거리를 바꿔 가며 회복 시간을 조정했습니다. 피오니어에서는 첫 투자 결과를 더 빨리 볼 수 있게 게임의 시작부터 다시 설계했습니다.</p>
            </div>
          </div>
        </div>
        <footer class="status-actions">
          <a class="status-back" href="#/start">시작 화면</a>
          <a class="status-enter" data-map href="#/world">${icon('map')}월드맵</a>
        </footer>
      </section>
    </section>`;
  }
  function worldMap() {
    const entries = Object.entries(worlds);
    const marker = i => i===3 ? icon('book') : num(i+1);
    return `<section class="world" id="world" aria-label="월드맵">
      <header class="top">${again('status','기획자 소개')}<h1>월드맵</h1></header>
      <nav class="sheet" aria-label="월드 선택">
        <div class="geography">
          <img class="sea" fetchpriority="high" src="archipelago.webp?v=20261212-original" alt="왼쪽 성채와 오른쪽 마을, 앞쪽 해안이 중앙의 아카이브와 다리로 이어진 월드맵">
          ${entries.map(([id,w],i)=>`<a class="pin" tabindex="-1" aria-label="${w.name} 입장" href="#/${homeFor(id)}" data-landing="${id}" style="left:${w.point[0]}%;top:${w.point[1]}%">${marker(i)}</a>`).join('')}
        </div>
        ${entries.map(([id,w],i) => {
          const [l,t,width,height]=w.area;
          const x=(w.point[0]-l)*100/width, y=(w.point[1]-t)*100/height;
          return `<a class="isle ${id}" data-island="${id}" href="#/${homeFor(id)}" style="--left:${l}%;--top:${t}%;--w:${width}%;--h:${height}%;--x:${x}%;--y:${y}%">
            <span class="isle-label">
              <span class="locator">${marker(i)}</span>
              <strong>${w.name}</strong><span class="genre">${w.genre}</span>
            </span>
          </a>`;
        }).join('')}
      </nav>
    </section>`;
  }
  // Carry the selected name from the artwork into the chapter heading.
  // The illustrated map stays at its native scale throughout the cut.
  function mapOrigin(map,id){
    const name=map.querySelector('[data-island="'+id+'"] strong');
    const range=document.createRange();
    range.selectNodeContents(name);
    const r=range.getBoundingClientRect();
    const box=map.getBoundingClientRect();
    return {map,name,r,box};
  }

  function enterWorld({map,name,r,box},scene){
    const heading=scene.querySelector('.wordmark');
    const range=document.createRange();
    range.selectNodeContents(heading);
    const end=range.getBoundingClientRect();
    if(!end.width || !r.width || r.bottom<0 || r.top>innerHeight)return;
    const dx=r.left+r.width/2-end.left-end.width/2;
    const dy=r.top+r.height/2-end.top-end.height/2;
    const ratio=r.width/end.width;
    const bounds=heading.getBoundingClientRect();
    heading.style.transformOrigin=(end.left+end.width/2-bounds.left)+'px '+(end.top+end.height/2-bounds.top)+'px';
    // Keep one wordmark on screen. The rest of the map dissolves into
    // the chapter's own background while its opening spread is laid out.
    map.removeAttribute('id');
    map.classList.add('flight');
    map.inert=true;
    map.setAttribute('aria-hidden','true');
    name.style.visibility='hidden';
    Object.assign(map.style,{top:box.top+'px',left:box.left+'px',width:box.width+'px',height:box.height+'px'});
    document.body.append(map);
    const ease='cubic-bezier(.22,.8,.2,1)';
    const from='translate3d('+dx+'px,'+dy+'px,0) scale('+ratio+')';
    const ink=getComputedStyle(heading).color;
    heading.animate([
      {transform:from,color:"#fff1cd",offset:0},{transform:from,color:"#fff1cd",offset:.09,easing:'cubic-bezier(.56,.01,.17,1)'},
      {transform:'translate3d(0,0,0) scale(1)',color:ink}
    ],{duration:615});
    map.querySelectorAll('.isle,.top,.pin').forEach(el=>{
      el.animate([{opacity:1},{opacity:0}],{duration:155,fill:'forwards'});
    });
    const exit=map.animate([{opacity:1},{opacity:0}],{duration:410,easing:'cubic-bezier(.43,0,.43,1)',fill:'forwards'});
    exit.onfinish=()=>map.remove();
    for(const [selector,delay] of [['.mast span,.mast a',345],['.steps',385],['.reading',430],['.pager',450]]){
      scene.querySelectorAll(selector).forEach(el=>el.animate([
        {opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'translateY(0)'}
      ],{duration:260,delay,fill:'backwards',easing:ease}));
    }
  }

  // Match the old and new underline in viewport space. Each step may have
  // a different width, and a reader can jump directly across several steps.
  function turnPage(scene,old){
    const line=scene.querySelector('.step-ink');
    const end=line.getBoundingClientRect();
    if(!end.width || !old.width)return;
    const offset=old.left-end.left;
    if(Math.abs(offset)<1)return;
    const direction=offset<0?1:-1;
    const delta=old.width/end.width;
    line.animate([
      {transform:'translateX('+offset+'px) scaleX('+delta+')'},
      {transform:'translateX(0) scaleX(1)'}
    ],{duration:365,easing:'cubic-bezier(.37,.01,.16,1)'});
    scene.querySelector('.reading').animate([
      {opacity:.12,transform:'translate3d(0,'+direction*14+'px,0)'},
      {opacity:1,transform:'translate3d(0,0,0)'}
    ],{duration:270,easing:'cubic-bezier(.18,.7,.25,1)'});
  }
  function picture(src,alt,position='center') {
    return `<img src="${asset(src)}" alt="${alt}" decoding="async" style="object-position:${position}">`;
  }
  function photos(items,style='') {
    return `<div class="photos ${style} count-${items.length}">${items.map(([src,caption,extra,full])=>{
      const titled=style==='sequence';
      const large=full?`<a class="original" href="${asset(full)}" target="_blank" rel="noopener">전체 도면 ↗</a>`:'';
      return `<figure>${picture(src,caption,titled?'center':extra)}
        <figcaption>${titled?`<b>${caption}</b>${extra}`:caption}${large}</figcaption></figure>`;
    }).join('')}</div>`;
  }
  function pictures(row) {
    if(row.shots) return photos(row.shots);
    if(row.poses) {
      const [a,b,...run]=row.poses;
      return `<div class="motion-study">
          <figure>${picture(a,'초기 원화의 아덴')}<figcaption>초기 원화</figcaption></figure>
          <figure>${picture(b,'부츠를 없앤 아덴')}<figcaption>전시 도트</figcaption></figure>
          <figure class="run">${run.map((n,i)=>picture(n,`달리기 ${i+1}번째 프레임`)).join('')}
            <figcaption>달리기 · 6프레임</figcaption></figure>
        </div>`;
    }
    if(row.cards) {
      const [a,b,c]=row.cards;
      return `<div class="card-study">
        <figure>${picture(a,'네잎클로버 초기 시안')}<figcaption>초기 시안</figcaption></figure>
        <figure>${picture(b,'네잎클로버 채택 시안')}<figcaption>채택 시안</figcaption></figure>
        <figure>${picture(c,'게임의 일반 카드 세 장')}<figcaption>일반 카드 선택 화면</figcaption></figure>
      </div>`;
    }
    if(row.changes) return `<dl class="changes">${row.changes.map(([label,before,after])=>
      `<div><dt>${label}</dt><dd>${before}<span>→</span><b>${after}</b></dd></div>`).join('')}</dl>`;
    return '';
  }
  function stage(id,row,i) {
    const phase = i+1;
    const figure=pictures(row);
    const intro = `<div class="copy">
      <h2>${row.title.replace('\n','<br>')}</h2>
      <p>${row.body}</p>
      ${row.detail?`<p>${row.detail}</p>`:''}
      ${row.note?`<p class="note">${row.note}</p>`:''}
      ${row.finding?`<p class="finding"><b>재검증</b> ${row.finding}</p>`:''}
      ${row.changes && row.shots?pictures({changes:row.changes}):''}
      ${row.role?`<div class="role"><b>${row.role}</b><p>${row.work}</p></div>`:''}
    </div>`;
    return `<section class="stage ${!i?'hero':''} ${row.series?'sequence-stage':row.pair?'review-stage':row.shots?.length===2?'compare-stage':''}" id="${id}-${phase}" data-phase="${phase}">
      ${intro}
      ${figure?`<div class="evidence">${figure}</div>`:''}
      ${row.series?photos(row.series,'sequence'):''}
      ${row.test?`<div class="validation"><h3>${row.test[0]}</h3><p>${row.test[1]}</p></div>`:''}
      ${row.question?`<p class="pending">${row.question}</p>`:''}
      ${row.pair?`<div class="camera"><h3>점프하기 전에 착지할 곳이 보이는가?</h3>${photos(row.pair,'sequence')}</div>`:''}
    </section>`;
  }
  function heading(id) {
    const {name,genre}=worlds[id];
    return `<header class="mast"><div class="measure">
      <h1 class="wordmark ${id}">${name}</h1>
      <span>${genre}</span>
      <a href="#/world" data-return>${icon('map')}월드맵</a>
    </div></header>`;
  }

  const records = [
    {key:'process', title:'디자인 프로세스', lead:'첫 10분 안에 어떤 선택을 하게 될지 정하고 직접 플레이하며 확인합니다.', body:()=>`
      <ol>${method.map((desc,i)=>`<li><b><span>${num(i+1)}</span>${phaseLabels[i]}</b><p>${desc}</p></li>`).join('')}</ol>`},
    {key:'tools', title:'사용 도구', lead:'시안은 같은 조건에서 비교하고, 규칙은 직접 플레이한 뒤 채택합니다.', body:()=>`
      <dl>${practices.map(([use,names,example])=>`<div><dt>${use}</dt><dd><b>${names}</b><p>${example}</p></dd></div>`).join('')}</dl>`},
    {key:'mcp', title:'MCP 활용', lead:'AI가 작업 도구에서 직접 확인할 항목을 정하고, 수정 전후를 제가 다시 비교합니다.', body:()=>`
      <dl>${connections.map(([name,desc])=>`<div><dt>${name}</dt><dd>${desc}</dd></div>`).join('')}
        <div><dt>자료 조사</dt><dd>Steam 리뷰에서 플레이어가 불편을 겪은 구간을 찾았습니다. Context7과 Microsoft Learn으로 Unity 입력 처리와 C# 문서를 확인하고 Serena로 함수 호출 위치를 찾았습니다. Firecrawl과 YouTube Transcript로 공개 글과 영상 자막을 검토했습니다.</dd></div>
      </dl>`}
  ];
  function record(index){
    const entry=records[index];
    const credits=`
      <footer class="credits">
        <div><b>정지수</b><a href="mailto:zaq1232e@naver.com">zaq1232e@naver.com</a></div>
        <small>아이콘 <a href="https://game-icons.net/" rel="noopener">Lorc · Game-icons.net</a> · <a href="https://creativecommons.org/licenses/by/3.0/" rel="noopener">CC BY 3.0</a> (크기와 색상 조정) &nbsp; / &nbsp; <a href="pretendard-license.txt">Pretendard · SIL OFL</a></small>
      </footer>`;
    return `<section id="archive-${entry.key}" class="record">
      <div class="record-heading"><h2>${entry.title}</h2>${entry.lead?`<p>${entry.lead}</p>`:''}</div>${entry.body()}
    </section>${entry.key==='mcp'?credits:''}`;
  }

  // Page turns change the design step. Evidence within a step is always visible.
  function chapter(id,index,pages){
    const href=i=>'#/'+id+'/'+pages[i].key;
    const last=index===pages.length-1;
    return `<article id="${id}" class="chapter" aria-label="${worlds[id].name}">
      ${heading(id)}
      <nav class="steps measure" aria-label="${id==='archive'?'아카이브 목차':'디자인 프로세스'}">
        ${pages.map(({title},i)=>`<a href="${href(i)}" ${i===index?'aria-current="step"':''}><small>${num(i+1)}</small>${title}${i===index?'<i class="step-ink" aria-hidden="true"></i>':''}</a>`).join('')}
      </nav>
      <div class="reading measure">
        ${id==='archive'?record(index):stage(id,stories[id][index],index)}
      </div>
      <footer class="pager">
        <div class="measure">
          ${index?`<a class="back" data-prev href="${href(index-1)}" aria-label="이전 단계, ${pages[index-1].title}">${arrow}${pages[index-1].title}</a>`:'<span></span>'}
          <span class="folio">${num(index+1)} <b>/</b> ${num(pages.length)}</span>
          ${last?`<a class="forward" data-finish href="#/world">월드맵으로${arrow}</a>`:
            `<a class="forward" data-next href="${href(index+1)}" aria-label="다음 단계, ${pages[index+1].title}">${pages[index+1].title}${arrow}</a>`}
        </div>
      </footer>
    </article>`;
  }

  const scenes = {start, status:intro, world:worldMap};
  const labels = {start:'', status:'기획자 소개', world:'월드맵'};
  const title = document.title;
  function route(){
    const raw=location.hash.replace(/^#\/?(?:folio\/)?/,'').replace(/\/$/,'')||'start';
    const [name,sub]=(Object.hasOwn(alias,raw)?alias[raw]:raw).split('/');
    if(!Object.hasOwn(worlds,name)){
      const id=Object.hasOwn(scenes,name)?name:'world';
      return {id, label:labels[id], html:scenes[id](), path:id};
    }
    const pages=name==='archive'?records:stories[name].map((_,i)=>({key:String(i+1),title:phaseLabels[i]}));
    const index=Math.max(0,pages.findIndex(entry=>entry.key===sub));
    return {id:name, index, label:worlds[name].name+' · '+pages[index].title,
      html:chapter(name,index,pages), path:name+'/'+pages[index].key};
  }

  function render(){
    const {id,html,label,path,index}=route();
    if(location.hash!=='#/'+path)history.replaceState(null,'','#/'+path);
    document.querySelector('.flight')?.remove();
    const previous=app.firstElementChild;
    const origin=motion() && previous?.id==='world' && Object.hasOwn(worlds,id)?mapOrigin(previous,id):null;
    const oldLine=motion() && previous?.id===id?previous.querySelector('.step-ink')?.getBoundingClientRect():null;
    swipe=null;
    app.innerHTML=html;
    const scene=app.firstElementChild;
    document.title=label?label+' | '+title:title;
    document.querySelector('meta[name=theme-color]').content=getComputedStyle(scene).getPropertyValue('--bg').trim();
    scene.tabIndex=-1;
    scene.focus({preventScroll:true});
    window.scrollTo(0,0);
    if(origin)enterWorld(origin,scene);
    if(oldLine)turnPage(scene,oldLine);
    if(index!==undefined && stories[id]?.[index+1] && !navigator.connection?.saveData){
      // Decode only the following spread once this one has been drawn.
      requestAnimationFrame(()=>{
        if(!scene.isConnected)return;
        const next=stories[id][index+1];
        const art=[...(next.shots||[]),...(next.series||[]),...(next.pair||[])].map(([src])=>src);
        for(const src of [...art,...(next.poses||[]),...(next.cards||[])]){
          const preload=new Image();
          preload.fetchPriority='low';
          preload.src=asset(src);
          preload.decode().catch(()=>{});
        }
      });
    }
    if(id==='status'){
      const map=new Image();
      map.src='archipelago.webp?v=20261212-original';
    }
  }

  // A wheel gesture changes at most one step. If a page is taller than
  // the viewport, the gesture first belongs to the native document scroll.
  function atEdge(dir){
    const el=document.scrollingElement;
    return dir>0?el.scrollTop+el.clientHeight>=el.scrollHeight-2:el.scrollTop<=2;
  }
  function adjacent(dir){
    return app.querySelector(dir>0?'[data-next]':'[data-prev]');
  }
  const wheel={time:-Infinity,turn:-Infinity,dir:0,travel:0,consumed:false};
  window.addEventListener('wheel',event=>{
    if(!app.querySelector('.chapter') || event.defaultPrevented || event.ctrlKey || event.metaKey ||
       event.altKey || event.shiftKey || Math.abs(event.deltaX)>=Math.abs(event.deltaY))return;
    const dir=Math.sign(event.deltaY);
    const now=performance.now();
    const turned=dir!==wheel.dir;
    if(turned || now-wheel.time>165){
      wheel.travel=0;
      wheel.consumed=now-wheel.turn<(turned?125:375);
    }
    wheel.dir=dir;
    wheel.time=now;
    if(!atEdge(dir)){
      wheel.consumed=true;
      return;
    }
    const el=adjacent(dir);
    if(!el)return;
    event.preventDefault();
    if(wheel.consumed)return;
    const unit=event.deltaMode===1?17:event.deltaMode===2?innerHeight:1;
    wheel.travel+=Math.abs(event.deltaY)*unit;
    if(wheel.travel<38)return;
    wheel.consumed=true;
    wheel.turn=now;
    el.click();
  },{passive:false});

  let swipe=null;
  window.addEventListener('touchstart',event=>{
    swipe=null;
    if(event.touches.length!==1 || !app.querySelector('.chapter'))return;
    const {clientX:x,clientY:y}=event.touches[0];
    swipe={x,y,first:atEdge(-1),last:atEdge(1)};
  },{passive:true});
  window.addEventListener('touchcancel',()=>{swipe=null;},{passive:true});
  window.addEventListener('touchend',event=>{
    const start=swipe;
    swipe=null;
    if(!start || event.touches.length || !event.changedTouches.length)return;
    const touch=event.changedTouches[0];
    const dy=start.y-touch.clientY;
    if(Math.abs(dy)<65 || Math.abs(dy)<1.5*Math.abs(start.x-touch.clientX))return;
    const dir=Math.sign(dy);
    if((dir>0?start.last:start.first)&&atEdge(dir))adjacent(dir)?.click();
  },{passive:true});

  document.addEventListener('keydown',event=>{
    if(event.repeat||event.altKey||event.ctrlKey||event.metaKey)return;
    let link;
    if(event.key==='Escape'||event.key==='ArrowLeft'){
      if(event.key==='ArrowLeft')link=app.querySelector('[data-prev]');
      link??=app.querySelector('[data-return],.top .back,.status-back');
    }else if(event.key==='ArrowRight'){
      link=app.querySelector('[data-next],[data-finish],[data-start],[data-map]');
    }else if(event.key==='Enter'&&!event.target.closest('a,button')){
      link=app.querySelector('[data-start],[data-map]');
    }
    if(link){event.preventDefault();link.click();}
  });
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  if(!location.hash)history.replaceState(null,'','#/start');
  window.addEventListener('hashchange',render);
  window.addEventListener('pagehide',()=>document.querySelector('.flight')?.remove());
  render();
})();
