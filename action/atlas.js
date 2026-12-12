(() => {
  'use strict';
  const app = document.getElementById('app');
  const viewer = document.getElementById('viewer');
  const root = document.documentElement;
  const asset = path => '../assets/' + path;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const tall = matchMedia('(max-aspect-ratio: 4/5)');
  const arc = ['process','tools','mcp'];
  const arcLabels = ['디자인 프로세스','사용 도구','MCP 활용'];
  const storage = (key, value) => {
    try {
      if (value === undefined) return localStorage.getItem('atlas-' + key);
      localStorage.setItem('atlas-' + key, value);
    } catch { /* preferences are optional */ }
  };
  const prefs = { motion: storage('motion') !== 'false', sound: storage('sound') === 'true' };
  const motion = () => prefs.motion && !reduced.matches;
  const num = n => String(n).padStart(2, '0');
  const icon = name => `<i class="icon ${name}" aria-hidden="true"></i>`;
  const gear = `<button class="gear" type="button" data-settings aria-label="환경 설정">${icon('cog')}</button>`;
  const arrow = `<span class="arrow" aria-hidden="true"></span>`;
  const again = (dest, text) => `<a class="back" href="#/${dest}">${arrow}${text}</a>`;
  const cta = (dest,text,attr) => `<a href="#/${dest}" class="gold-action" ${attr}>${text} ${arrow}</a>`;
  const alias = {
    title:'start', map:'world', profile:'status', process:'archive/process', tools:'archive/tools',
    'huephoria/intro':'huephoria/1', 'huephoria/aden':'huephoria/3', 'huephoria/level':'huephoria/4',
    'huephoria/combat':'huephoria/5', 'huephoria/camera':'huephoria/5',
    'pioneer/begin':'pioneer/1', 'pioneer/rebuild':'pioneer/1', 'pioneer/risk':'pioneer/2',
    'pioneer/cards':'pioneer/3','pioneer/check':'pioneer/5','comma/space':'comma/1','comma/compare':'comma/3'
  };
  const homeFor = id => id + (id === 'archive' ? '/process' : '/1');
  let current = '', section = '', index = 0, selection = 0, page, imageView, fromCamera = false;
  let flight, frameTimer, frame = 0, playing, audio;
  function chime() {
    if (!prefs.sound) return;
    try {
      audio ||= new AudioContext();
      const tone = audio.createOscillator(), env = audio.createGain(), t = audio.currentTime;
      tone.frequency.value = 659;
      env.gain.setValueAtTime(.035,t);
      env.gain.exponentialRampToValueAtTime(.0001,t+.18);
      tone.connect(env).connect(audio.destination);
      tone.start(t); tone.stop(t+.19);
    } catch {}
  }
  function route() {
    const raw = location.hash.replace(/^#\/?(?:folio\/)?/,'').replace(/\/$/,'') || 'start';
    fromCamera = raw === 'huephoria/camera';
    const key = Object.hasOwn(alias,raw) ? alias[raw] : raw;
    if (['start','status','world'].includes(key)) return key;
    const [id,sub] = key.split('/');
    if (id === 'archive') return arc.includes(sub) ? 'archive/'+sub : 'archive/process';
    if (Object.hasOwn(stories,id)) return stories[id][Number(sub)-1] ? id+'/'+Number(sub) : homeFor(id);
    return 'world';
  }
  function start() {
    return `<main class="start">
      <div class="opening">
        <h1><span>GAME DESIGN</span>PORTFOLIO</h1>
        ${cta('status','시작하기','data-start')}
      </div>
      <footer class="signature">정지수 <span></span> 게임 시스템 · 콘텐츠 기획</footer>${gear}
    </main>`;
  }
  function intro() {
    return `<main class="status-screen">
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
              <div class="status-skill"><dt>플레이 검증</dt><dd>피오니어를 직접 해 보고, 첫 1분 안에 투자 결과를 볼 수 있도록 가게 강화를 첫 선택으로 바꿨습니다.</dd></div>
              <div class="status-skill"><dt>공간과 게임 규칙</dt><dd>콤마에서 읽던 책도 남겨 둘 수 있도록 정리 목표를 청결도 100%에서 여백 60–80%로 바꿨습니다.</dd></div>
            </dl>
          </div>
        </div>
        <footer class="status-actions">
          <a class="status-back" href="#/start">시작 화면</a>
          <a class="status-enter" data-map href="#/world">${icon('map')}월드 선택</a>
        </footer>
      </section>
    </main>`;
  }
  function worldMap() {
    return `<main class="world">
      <header class="top">${again('status','기획자 소개')}<h1>월드맵</h1>${gear}</header>
      <nav class="sheet" aria-label="월드 선택">
        <picture>
          <source media="${tall.media}" srcset="isles-tall.webp">
          <img class="sea" fetchpriority="high" alt="" src="archipelago.webp">
        </picture>
        ${Object.entries(worlds).map(([id,w],i) => {
          const [x,y,mx,my] = w.label;
          return `<a class="isle ${id}" data-island="${id}" href="#/${homeFor(id)}" style="--x:${x}%;--y:${y}%;--mx:${mx}%;--my:${my}%">
            <span class="isle-label">
              <span class="locator">${i===3?icon('book'):num(i+1)}</span>
              <strong>${w.name}</strong><span class="genre">${w.genre}</span>
            </span>
          </a>`;
        }).join('')}
      </nav>
    </main>`;
  }
  // Keep the picture in viewport coordinates while the destination renders underneath.
  // Shift the selected landmark toward the centre as the camera accelerates into it.
  function dive(id) {
    const img = app.querySelector('.sea');
    if (!img?.naturalWidth || !motion()) return;
    const r = img.getBoundingClientRect();
    const [x,y] = tall.matches ? worlds[id].tall : worlds[id].point;
    const px = r.width*x/100, py = r.height*y/100;
    const dx = innerWidth/2 - r.left - px, dy = innerHeight/2 - r.top - py;
    const overlay = document.createElement('div');
    overlay.className = 'flight';
    const copy = new Image();
    copy.src = img.currentSrc;
    Object.assign(copy.style,{width:r.width+'px',height:r.height+'px',left:r.left+'px',top:r.top+'px',transformOrigin: px+'px '+py+'px'});
    overlay.append(copy);
    document.body.append(overlay);
    flight = overlay;
    const timings = [[0,1,0],[.17,1.1,.16],[.38,1.48,.54],[.56,2.25,.86],[.72,3.7,.98],[.88,6.75,1],[1,10,1]];
    const duration = 820;
    copy.animate(timings.map(([offset,scale,aim])=>({
      offset, transform:`translate3d(${dx*aim}px,${dy*aim}px,0) scale(${scale})`
    })),{duration,fill:'both'});
    const fade = overlay.animate([{opacity:1},{opacity:1,offset:.62},{opacity:0}],{duration,fill:'both'});
    fade.onfinish = () => {overlay.remove(); if (flight===overlay) flight=null;};
  }
  function chapterLink(i) {return section+'/'+(section==='archive'?arc[i]:i+1);}
  function navigation() {
    const labels = section==='archive' ? arcLabels : phases.slice(0,stories[section].length).map(p=>p[0]);
    return `<header class="mast">
        <a class="map-back" data-return href="#/world">${icon('map')}월드맵</a>
        <div class="wordmark ${section}">${worlds[section].name}</div>${gear}
      </header>
      <nav class="steps" aria-label="${section==='archive'?'아카이브 목차':'디자인 프로세스'}">
        ${labels.map((label,i)=>`<a href="#/${chapterLink(i)}" ${i===index?'aria-current="step"':''}><small>${num(i+1)}</small>${label}</a>`).join('')}
      </nav>`;
  }
  function footer() {
    const labels = section==='archive' ? arcLabels : phases.slice(0,stories[section].length).map(p=>p[0]);
    const atEnd = index === labels.length-1;
    return `<footer class="pager">
      ${index ? again(chapterLink(index-1),labels[index-1]) : '<span></span>'}
      <span class="folio">${num(index+1)} <b>/</b> ${num(labels.length)}</span>
      <a data-next href="#/${atEnd?'world':chapterLink(index+1)}">${atEnd?'월드맵으로':labels[index+1]}${arrow}</a>
    </footer>`;
  }
  function studyText() {
    const entry = {...page, ...imageView.variant};
    const {tag,title,body,change,facts} = entry;
    return `<div class="essay-head"><div class="eyebrow">${tag}</div>
      <h1>${title.replace('\n','<br>')}</h1></div>
      <div class="essay-body">${body.map(p=>`<p>${p}</p>`).join('')}
      ${change ? `<div class="change"><span>${change[0]}</span><div>${change[1]} ${arrow} <b>${change[2]}</b></div></div>` :
        `<dl>${facts.map(([name,value])=>`<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>`}
      </div>`;
  }
  function visual() {
    const {src,caption,position,strip,frames,cutout,composition} = imageView;
    if(frames) {
      return `<div class="run-cycle">
          <button class="art-zoom" aria-label="현재 동작 확대"><img class="pose" src="${asset(book(frames[0]))}" alt="달리는 아덴">${icon('glass')}</button>
          <div class="timeline"><button data-play aria-label="달리기 재생"></button>
          ${frames.map((n,i)=>`<button data-frame="${i}" aria-label="${i+1}번째 동작"><img src="${asset(book(n))}" alt=""></button>`).join('')}</div>
        </div>`;
    }
    if(strip) return `<div class="strip ${composition||''}">${strip.map((n,i)=>`<button class="art-zoom" data-piece="${n}" aria-label="${i+1}번째 시안 확대"><img src="${asset(book(n))}" alt="${caption}">${icon('glass')}</button>`).join('')}</div>`;
    return `<button class="art-zoom ${cutout?'cutout':''}" aria-label="이미지 크게 보기">
      <img src="${asset(src)}" style="object-position:${position||'center'}" alt="${caption}" fetchpriority="high">${icon('glass')}</button>`;
  }
  function study() {
    return `<article class="case">
        <div class="essay" aria-live="polite">${studyText()}</div>
        <figure class="evidence">
          <div class="canvas">${visual()}</div>
          <div class="picks" role="group" aria-label="비교할 자료">${page.views.map((v,i)=>`<button data-view="${i}" aria-pressed="${i===selection}">${v.label}</button>`).join('')}</div>
          <figcaption aria-live="polite">${imageView.caption}</figcaption>
        </figure>
      </article>`;
  }
  function setFrame(n) {
    frame = n;
    app.querySelector('.pose').src=asset(book(imageView.frames[frame]));
    app.querySelectorAll('[data-frame]').forEach((node,i)=>node.setAttribute('aria-pressed',i===n));
  }
  function runFrames(on) {
    clearInterval(frameTimer);
    playing = on;
    const btn = app.querySelector('[data-play]');
    if (!btn) return;
    btn.textContent = on ? 'Ⅱ' : '▶';
    btn.setAttribute('aria-label',on?'동작 멈추기':'달리기 재생');
    if (on) frameTimer = setInterval(()=>setFrame((frame+1)%imageView.frames.length),1000/12);
  }
  function initAnimation() {
    if (imageView?.frames) { setFrame(0);runFrames(motion()); }
  }
  function switchView(i) {
    if (i===selection) return;
    clearInterval(frameTimer);
    selection=i; imageView=page.views[i];
    app.querySelector('.canvas').innerHTML = visual();
    app.querySelectorAll('[data-view]').forEach((node,n)=>node.setAttribute('aria-pressed',n===i));
    app.querySelector('.evidence figcaption').textContent = imageView.caption;
    app.querySelector('.essay').innerHTML = studyText();
    initAnimation();
  }
  function process() {
    return `<section class="shelf">
      <div class="preface">
        <span class="eyebrow">디자인 프로세스</span><h1>첫 10분을 설계하는<br>다섯 단계</h1>
        <p>어떤 선택을 반복하게 될지 먼저 생각합니다. 그 선택이 화면에 보이고, 실제로 해 봐도 재미있는지 차례로 확인합니다.</p>
      </div>
      <ol class="process-list">${phases.map(([label,question,detail,example,dest],i)=>`<li>
        <details ${i===0?'open':''} name="process">
          <summary><span>${num(i+1)}</span><b>${label}</b><strong>${question}</strong></summary>
          <div><p>${detail}</p><a href="#/${dest}">${example} ${arrow}</a></div>
        </details>
      </li>`).join('')}</ol>
    </section>`;
  }
  const examples = [
    '망토가 흘러야 할 방향을 선으로 그려 Codex에 전달했습니다. 낙하와 슬라이드 동작에서 수정 전후 픽셀을 프레임별로 대조했습니다.',
    'Claude Code와 Codex를 Unity에 연결했습니다. 휴포리아의 씬 목록을 살펴보고 콘솔에 남은 오류 메시지를 확인했습니다.',
    'Claude Code로 Blender에 연결해 피오니어의 마을을 시험 씬에서 살펴봤습니다. 건물의 재질과 아이소메트릭 카메라 구도를 비교했습니다.'
  ];
  function toolList(type,i) {
    const data=catalogs[type][i];
    const featured = type==='mcp' && i===0;
    return `<ul class="tools ${featured?'examples':''}">${data.items.map(([n,title,usage],j)=>`<li>
      <img width="42" height="42" src="${asset(book(n))}" alt=""><div>
      <b>${title}</b><p>${featured?examples[j]:usage}</p></div>
    </li>`).join('')}</ul>`;
  }
  function catalog(type) {
    const mcp=type==='mcp';
    return `<section class="shelf">
      <div class="preface">
        <span class="eyebrow">${mcp?'MCP 활용':'사용 도구'}</span>
        <h1>${mcp?'AI와 제작 도구를<br>연결한 작업':'작업별로 살펴보는<br>제작 도구'}</h1>
        <p>${mcp?'MCP를 통해 AI가 실제 작업 파일과 엔진의 상태를 확인할 수 있게 했습니다. 수정할 기준을 정하고 결과를 직접 대조했습니다.':'직접 기획한 규칙을 시제품으로 만들고, 플레이한 장면을 기록해 다시 검토합니다. 각 도구가 맡은 일을 작업별로 정리했습니다.'}</p>
        <div class="filters" role="group" aria-label="작업별 분류">
        ${catalogs[type].map(({label},i)=>`<button data-category="${i}" aria-pressed="${i===0}">${label} ${arrow}</button>`).join('')}</div>
      </div>
      <div class="tool-list" aria-live="polite">${toolList(type,0)}</div>
    </section>`;
  }
  function chapter() {
    const isArchive=section==='archive';
    if (!isArchive) {
      page=stories[section][index];
      selection=fromCamera ? 2 : page.selected||0;
      imageView=page.views[selection];
    }
    return `<main class="reader ${isArchive?'library':''}">
      ${navigation()}${!isArchive?study():index===0?process():catalog(arc[index])}${footer()}
    </main>`;
  }
  function openDialog(label,html,kind) {
    viewer.className=kind;
    viewer.innerHTML=`<header><h2 id="dialog-title">${label}</h2><button data-close aria-label="닫기">×</button></header>${html}`;
    viewer.showModal();
  }
  function enlarge(btn) {
    if (imageView.frames) runFrames(false);
    const path=btn.dataset.piece ? book(Number(btn.dataset.piece)) : (imageView.frames ? book(imageView.frames[frame]) : imageView.full||imageView.src);
    openDialog(imageView.label,`<div class="lightbox">
      <button data-zoom aria-label="원본 확대" aria-pressed="false"><img src="${asset(path)}" alt="${imageView.caption}"></button></div>
      <p>${imageView.caption}</p>`,'image-dialog');
    viewer.querySelector('img').addEventListener('load',e=>{
      const img=e.target;
      img.style.setProperty('--native', Math.max(img.naturalWidth, Math.min(1350,innerWidth*1.7))+'px');
    });
  }
  function settings() {
    openDialog('환경 설정',`<div class="controls">
      ${[['motion','월드 진입 효과'],['sound','선택 효과음']].map(([key,label])=>`<button data-pref="${key}" aria-pressed="${prefs[key]}" ${key==='motion'&&reduced.matches?'disabled':''}>${label}<span>${key==='motion'&&reduced.matches?'기기에서 줄임':prefs[key]?'켜짐':'꺼짐'}</span></button>`).join('')}
      <div>좌우 방향키로 단계를 넘기고 Esc로 월드맵에 돌아갈 수 있습니다.</div>
      <details><summary>제작 정보</summary><p>기획과 아트 디렉션 · 정지수<br>사이트 구현 · ChatGPT<br>시작 화면 · 정지수 제공</p><p>프로젝트 화면과 시안은 실제 작업 자료입니다. 휴포리아의 초기 원화와 채색, 수호골렘 디자인과 일부 모션은 팀원이 맡았습니다.</p>
      <p>메뉴 아이콘 · <a href="https://game-icons.net/" target="_blank" rel="noopener noreferrer">Lorc, Game-icons.net</a> · <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener noreferrer">CC BY 3.0</a><br>원본 형태를 유지하고 색과 크기를 조정했습니다.</p><p>본문 서체 · <a href="pretendard-license.txt" target="_blank" rel="noopener">Pretendard · SIL Open Font License</a></p></details>
      </div>`,'settings-dialog');
  }
  function render() {
    const dest=route();
    if (viewer.open) viewer.close();
    if (location.hash!=='#/'+dest) history.replaceState(null,'','#/'+dest);
    const prev = current;
    if (prev!=='world' && flight) {flight.remove();flight=null;}
    clearInterval(frameTimer);
    current = dest;
    const [id,number] = current.split('/');
    section=id;
    index=section==='archive' ? arc.indexOf(number) : Number(number||1)-1;
    page=imageView=null;
    root.dataset.section=section;
    root.classList.toggle('reduced-motion',!motion());
    const subtitle = worlds[section] ? worlds[section].name+' · '+(section==='archive'?arcLabels[index]:phases[index][0]) :
      ({start:'',status:'기획자 소개',world:'월드맵'})[section];
    document.title=(subtitle?subtitle+' | ':'')+'정지수 게임디자인 포트폴리오';
    app.innerHTML=section==='start'?start():section==='status'?intro():section==='world'?worldMap():chapter();
    document.querySelector('meta[name=theme-color]').content=getComputedStyle(document.body).backgroundColor;
    const h=app.querySelector('h1');
    h.tabIndex=-1;
    h.focus({preventScroll:true});
    window.scrollTo(0,0);
    if (prev && !flight && motion()) {
      const node=app.querySelector('.case,.shelf,.opening,.world');
      node?.animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:240,easing:'ease-out'});
    }
    initAnimation();
    if (section==='status') { const img=new Image();img.src=tall.matches?'isles-tall.webp':'archipelago.webp'; }
  }
  document.addEventListener('click',e=>{
    const el=e.target.closest('button,a');
    if (!el || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const d=el.dataset;
    if (!('pref' in d)) chime();
    if (d.island) dive(d.island);
    else if ('settings' in d) settings();
    else if ('close' in d) viewer.close();
    else if ('view' in d) switchView(Number(d.view));
    else if ('frame' in d) {runFrames(false); setFrame(Number(d.frame));}
    else if ('play' in d) runFrames(!playing);
    else if ('category' in d) {
      app.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',b===el));
      app.querySelector('.tool-list').innerHTML=toolList(arc[index],Number(d.category));
    } else if (el.classList.contains('art-zoom')) enlarge(el);
    else if ('zoom' in d) {
      const zoom=el.classList.toggle('actual');
      el.setAttribute('aria-pressed',zoom);
      el.setAttribute('aria-label',zoom?'화면에 맞추기':'원본 확대');
      const img=el.querySelector('img'), box=el.parentElement;
      box.scrollTo((img.clientWidth-box.clientWidth)/2,imageView?.full?0:(img.clientHeight-box.clientHeight)/2);
    } else if (d.pref) {
      const on=prefs[d.pref]=!prefs[d.pref];
      storage(d.pref,on); el.setAttribute('aria-pressed',on);
      el.querySelector('span').textContent=on?'켜짐':'꺼짐';
      chime();
    }
  });
  viewer.addEventListener('click',e=>{
    if (e.target===viewer) {
      const b=viewer.getBoundingClientRect();
      if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom) viewer.close();
    }
  });
  viewer.addEventListener('close',()=>{viewer.replaceChildren();});
  document.addEventListener('keydown',e=>{
    if (viewer.open||e.metaKey||e.altKey||e.ctrlKey||e.repeat) return;
    if (e.key==='Escape') {
      if (section==='world') location.hash='/status';
      else if (section==='status') location.hash='/start';
      else if (worlds[section]) location.hash='/world';
    }
    if (e.key==='Enter' && !e.target.closest('button,a,summary')) app.querySelector('[data-start],[data-map]')?.click();
    if (e.key==='ArrowRight') app.querySelector('[data-next],[data-start],[data-map]')?.click();
    if (e.key==='ArrowLeft') app.querySelector('.pager .back,.top .back,.status-back,[data-return]')?.click();
  });
  if ('scrollRestoration' in history) history.scrollRestoration='manual';
  window.addEventListener('hashchange',render);
  window.addEventListener('pagehide',()=>flight?.remove());
  render();
})();
