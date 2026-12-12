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
          const x=(w.label[0]-l)*100/width, y=(w.label[1]-t)*100/height;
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
  // Keep the picture in viewport coordinates while the destination renders underneath.
  // Shift the selected landmark toward the centre as the camera accelerates into it.
  function dive(id) {
    const img = app.querySelector('.sea');
    if (!img?.naturalWidth || !motion()) return;
    const r = img.getBoundingClientRect();
    const [x,y] = worlds[id].point;
    const px = r.width*x/100, py = r.height*y/100;
    const dx = innerWidth/2 - r.left - px, dy = innerHeight/2 - r.top - py;
    const overlay = document.createElement('div');
    overlay.className = 'flight';
    overlay.setAttribute('aria-hidden','true');
    const copy = new Image();
    copy.src = img.currentSrc;
    Object.assign(copy.style,{width:r.width+'px',height:r.height+'px',left:r.left+'px',top:r.top+'px',transformOrigin: px+'px '+py+'px'});
    overlay.append(copy);
    document.body.append(overlay);
    const timings = [[0,1,0],[.17,1.1,.16],[.38,1.48,.54],[.56,2.25,.86],[.72,3.7,.98],[.88,6.75,1],[1,10,1]];
    const duration = 620;
    copy.animate(timings.map(([offset,scale,aim])=>({
      offset, transform:`translate3d(${dx*aim}px,${dy*aim}px,0) scale(${scale})`
    })),{duration,fill:'both'});
    const fade = overlay.animate([{opacity:1},{opacity:1,offset:.62},{opacity:0}],{duration,fill:'both'});
    fade.onfinish = () => overlay.remove();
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
    {key:'process', title:'디자인 프로세스', body:()=>`
      <ol>${method.map((desc,i)=>`<li><b><span>${num(i+1)}</span>${phaseLabels[i]}</b><p>${desc}</p></li>`).join('')}</ol>`},
    {key:'tools', title:'사용 도구', body:()=>`
      <dl>${practices.map(([use,names,example])=>`<div><dt>${use}</dt><dd><b>${names}</b><p>${example}</p></dd></div>`).join('')}</dl>`},
    {key:'mcp', title:'MCP 활용', body:()=>`
      <dl>${connections.map(([name,desc])=>`<div><dt>${name}</dt><dd>${desc}</dd></div>`).join('')}
        <div><dt>자료 조사</dt><dd>Steam에서 부정적인 리뷰를, Context7과 Microsoft Learn에서 Unity 입력 처리와 C# 문서를 확인했습니다. Firecrawl로 웹 본문을, YouTube Transcript로 공개 영상 자막을 읽고 Serena로 함수 호출 위치를 찾았습니다.</dd></div>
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
      <h2>${entry.title}</h2>${entry.body()}
    </section>${entry.key==='mcp'?credits:''}`;
  }

  // Page turns change the design step. Evidence within a step is always visible.
  function chapter(id,index,pages){
    const href=i=>'#/'+id+'/'+pages[i].key;
    const last=index===pages.length-1;
    return `<article id="${id}" class="chapter" aria-label="${worlds[id].name}">
      ${heading(id)}
      <nav class="steps measure" aria-label="${id==='archive'?'아카이브 목차':'디자인 프로세스'}">
        ${pages.map(({title},i)=>`<a href="${href(i)}" ${i===index?'aria-current="step"':''}><small>${num(i+1)}</small>${title}</a>`).join('')}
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
    return {id:name, label:worlds[name].name+' · '+pages[index].title,
      html:chapter(name,index,pages), path:name+'/'+pages[index].key};
  }

  function render(){
    const {id,html,label,path}=route();
    if(location.hash!=='#/'+path)history.replaceState(null,'','#/'+path);
    document.querySelector('.flight')?.remove();
    if(app.firstElementChild?.id==='world' && Object.hasOwn(worlds,id))dive(id);
    app.innerHTML=html;
    const scene=app.firstElementChild;
    document.title=label?label+' | '+title:title;
    document.querySelector('meta[name=theme-color]').content=getComputedStyle(scene).getPropertyValue('--bg').trim();
    scene.tabIndex=-1;
    scene.focus({preventScroll:true});
    window.scrollTo(0,0);
    if(id==='status'){
      const map=new Image();
      map.src='archipelago.webp?v=20261212-original';
    }
  }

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
