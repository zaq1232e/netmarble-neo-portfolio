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
            <p class="status-introduction">첫 10분을 직접 플레이하며 어디에서 선택하고 어디에서 막히는지 살핍니다.</p>
            <div class="status-contact">삼육대학교 아트앤디자인학과<br><a href="mailto:zaq1232e@naver.com">zaq1232e@naver.com</a></div>
          </div>
          <div class="status-skills">
            <h2>주요 역량</h2>
            <dl>
              <div class="status-skill"><dt>전투 밸런스 설계</dt><dd>휴포리아에서 짧은 대시만으로 회복을 반복할 수 있어 회복 시간을 0.6초에서 1.2초로 늘렸습니다.</dd></div>
              <div class="status-skill"><dt>플레이 검증</dt><dd>피오니어의 첫 수익까지 배울 규칙이 많았습니다. 1분 안에 결과를 보도록 첫 선택을 가게 강화로 바꿨습니다.</dd></div>
              <div class="status-skill"><dt>공간과 게임 규칙</dt><dd>콤마에서 읽던 책을 곁에 둘 수 있도록 정리 목표를 청결도 100%에서 여백 60–80%로 바꿨습니다.</dd></div>
            </dl>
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
      <header class="top">${again('status','기획자 소개')}<h1>월드맵</h1><span class="read-hint">스크롤로 전체 보기 ↓</span></header>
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
    return `<img src="${asset(src)}" alt="${alt}" loading="lazy" decoding="async" style="object-position:${position}">`;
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
      <p class="phase">${num(phase)} &nbsp; ${phaseLabels[i]}</p>
      <h3>${row.title.replace('\n','<br>')}</h3>
      <p>${row.body}</p>
      ${row.detail?`<p>${row.detail}</p>`:''}
      ${row.note?`<p class="note">${row.note}</p>`:''}
      ${row.finding?`<p class="finding"><b>재검증</b> ${row.finding}</p>`:''}
      ${row.changes && row.shots?pictures({changes:row.changes}):''}
      ${row.role?`<div class="role"><b>${row.role}</b><p>${row.work}</p></div>`:''}
    </div>`;
    return `<section class="stage ${!i?'hero':''} ${row.series?'sequence-stage':''}" id="${id}-${phase}" data-phase="${phase}">
      ${intro}
      ${figure?`<div class="evidence">${figure}</div>`:''}
      ${row.series?photos(row.series,'sequence'):''}
      ${row.question?`<p class="pending">${row.question}</p>`:''}
      ${row.pair?`<div class="camera"><h4>점프하기 전에 착지할 곳이 보이는가?</h4>${photos(row.pair,'sequence')}</div>`:''}
    </section>`;
  }
  function heading(id) {
    const {name,genre}=worlds[id];
    return `<header class="mast"><div class="measure">
      <h2 class="wordmark ${id}">${name}</h2>
      <span>${genre}</span>
      <a href="#/world" data-return>${icon('map')}월드맵</a>
    </div></header>`;
  }
  function project(id) {
    return `<article id="${id}" class="chapter" aria-label="${worlds[id].name}">
      ${heading(id)}<div class="measure">${stories[id].map((row,i)=>stage(id,row,i)).join('')}</div>
    </article>`;
  }
  function archive() {
    return `<article id="archive" class="chapter" aria-label="아카이브">
      ${heading('archive')}
      <div class="measure">
        <section id="archive-process" class="record">
          <h3>디자인 프로세스</h3>
          <ol>${method.map((desc,i)=>`<li><b><span>${num(i+1)}</span>${phaseLabels[i]}</b><p>${desc}</p></li>`).join('')}</ol>
        </section>
        <section id="archive-tools" class="record">
          <h3>사용 도구</h3>
          <dl>${practices.map(([use,names,example])=>`<div><dt>${use}</dt><dd><b>${names}</b><p>${example}</p></dd></div>`).join('')}</dl>
        </section>
        <section id="archive-mcp" class="record">
          <h3>MCP 활용</h3>
          <dl>${connections.map(([name,desc])=>`<div><dt>${name}</dt><dd>${desc}</dd></div>`).join('')}
            <div><dt>자료 조사</dt><dd>Steam에서 부정적인 리뷰를, Context7과 Microsoft Learn에서 Unity 입력 처리와 C# 문서를 확인했습니다. Firecrawl로 웹 본문을, YouTube Transcript로 공개 영상 자막을 읽고 Serena로 함수 호출 위치를 찾았습니다.</dd></div>
          </dl>
        </section>
        <footer class="credits">
          <div><b>정지수</b><a href="mailto:zaq1232e@naver.com">zaq1232e@naver.com</a></div>
          <small>아이콘 <a href="https://game-icons.net/" rel="noopener">Lorc · Game-icons.net</a> · <a href="https://creativecommons.org/licenses/by/3.0/" rel="noopener">CC BY 3.0</a> (크기와 색상 조정) &nbsp; / &nbsp; <a href="pretendard-license.txt">Pretendard · SIL OFL</a></small>
        </footer>
      </div>
    </article>`;
  }

  // Render once. Anchors are shortcuts into one continuous document.
  app.innerHTML=start()+intro()+worldMap()+Object.keys(stories).map(project).join('')+archive();
  const status=app.querySelector('.status-window');
  function showStatus(){
    status.classList.remove('status-window');
    void status.offsetWidth;
    status.classList.add('status-window');
  }
  function resolve(hash) {
    const raw = hash.replace(/^#\/?(?:folio\/)?/,'').replace(/\/$/,'')||'start';
    const key = Object.hasOwn(alias,raw) ? alias[raw] : raw;
    const [id,sub]=key.split('/');
    if(['status','start','world'].includes(id))return id;
    if(!Object.hasOwn(worlds,id))return 'world';
    const node=id+'-'+sub;
    return sub && sub!=='1' && sub!=='process' && document.getElementById(node) ? node : id;
  }
  function go(hash, focus=true) {
    const id=resolve(hash);
    const target=document.getElementById(id);
    if(id==='status' && motion())showStatus();
    target.scrollIntoView({block:'start',behavior:'instant'});
    if(focus){
      target.tabIndex=-1;
      target.focus({preventScroll:true});
    }
  }
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  if(!location.hash)history.replaceState(null,'','#/start');
  go(location.hash,false);
  // Maintain position if the webfont completes after a direct deep link.
  const initialHash=location.hash;
  if(!['start','status'].includes(resolve(initialHash))){
    const opening=new AbortController();
    const cancel=()=>opening.abort();
    for(const type of ['pointerdown','touchstart','wheel','keydown','hashchange']){
      window.addEventListener(type,cancel,{passive:true,signal:opening.signal});
    }
    document.fonts.ready.then(()=>requestAnimationFrame(()=>{
      if(!opening.signal.aborted && location.hash===initialHash)go(initialHash,false);
      cancel();
    }));
  }
  app.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#/"]');
    if(!link||event.ctrlKey||event.altKey||event.shiftKey||event.metaKey||event.button!==0)return;
    event.preventDefault();
    const hash=link.getAttribute('href');
    const island=link.dataset.island||link.dataset.landing;
    if(island)dive(island);
    if(location.hash!==hash)history.pushState(null,'',hash);
    go(hash);
  });
  window.addEventListener('hashchange',()=>go(location.hash));
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && scrollY>=document.getElementById('huephoria').offsetTop-1){
      e.preventDefault();
      app.querySelector('[data-return]').click();
    }
    if(e.key!=='Enter'||e.target.closest('a,button')||e.repeat)return;
    for(const el of app.querySelectorAll('[data-start],[data-map]')){
      const r=el.getBoundingClientRect();
      if(r.top>=0 && r.bottom<=innerHeight){el.click();break;}
    }
  });
})();
