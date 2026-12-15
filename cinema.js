(() => {
  'use strict';
  const films = [
    {
      id:'home', name:'HOME', year:'2026', kind:'3D 애니메이션', duration:'05:40',
      poster:62, cuts:[62,119,159], scenes:['도시 위에서','낯선 기척','기억 속의 친구'],
      line:'폐허가 된 도시에서 홀로 살아가는 아이와, 아이를 뒤쫓는 괴물.',
      event:'인제대학교 웹툰영상학과 졸업전시 상영작',
      task:'스토리보드 · 캐릭터와 배경 디자인 · 3D 모델링 · 공동 리깅',
      process:[
        {
          label:'스토리보드',
          comparisons:[
            {
              board:[1,3],shot:'family',time:25,title:'아이의 얼굴에서 가족사진으로',
              sketch:'가족과 강아지가 함께 찍은 사진을 화면 가운데에 배치한 정면 콘티',
              alt:'컵라면과 통조림 사이에 놓인 가족사진을 정면에서 본 장면',
              text:'콘티에 아이와 액자를 각각 화면 가운데에 그렸다. 본편에서는 혼자 컵라면을 먹는 아이의 얼굴 위로 가족사진이 서서히 겹친다.'
            },
            {
              board:[3,9],shot:'key',time:151,title:'옷깃에서 꺼낸 열쇠',
              sketch:'한 손으로 목걸이 줄을 들어 올려 열쇠가 드러나는 콘티',
              alt:'아이의 손끝에서 목걸이 줄을 따라 내려온 열쇠',
              text:'손이 옷깃에 닿는 순간과 열쇠가 드러나는 순간을 두 칸으로 나눴다. 열쇠가 흔들리는 동안에도 화면 안에 들어오도록 아래쪽을 비웠다.'
            },
            {
              board:[8,12],shot:'mask',time:299,title:'화면을 가득 채운 괴물의 눈',
              sketch:'둥근 두 눈과 코끝만 남긴 괴물의 정면 콘티',
              alt:'얼굴 양옆이 화면 밖으로 잘리고 흰 두 눈이 크게 보이는 괴물',
              text:'괴물의 두 눈을 같은 높이에 그렸다. 본편에서는 얼굴을 더 가까이 잡아 검은 눈구멍 안에서 흰 눈이 도드라지게 했다.'
            },
            {
              board:[8,11],shot:'eyes',time:304,title:'서로 마주 보는 두 시선',
              sketch:'눈썹과 눈, 콧등까지 보이게 그린 아이의 정면 콘티',
              alt:'괴물의 눈에 이어 화면 가득 보이는 아이의 갈색 눈',
              text:'아이의 눈과 괴물의 눈을 각각 한 칸에 그렸다. 본편에서는 두 컷의 순서를 바꿔 괴물의 흰 눈을 먼저 보여주고 아이의 표정으로 이어갔다.'
            },
            {
              board:[8,10],shot:'tag',time:308,title:'시선이 멈춘 곳',
              sketch:'검은 털 사이로 REO가 적힌 목걸이를 가운데에 그린 콘티',
              alt:'검은 갈기 사이로 드러난 REO 이름표',
              text:'콘티에서 이름표 주변을 빗금으로 채워 글자가 먼저 보이게 했다. 본편에서는 검은 갈기 사이로 금속 표면이 밝게 드러난다.'
            }
          ]
        },
        {
          label:'배경 디자인',
          comparisons:[
            {
              board:[3,5],shot:'street',time:137,title:'아이의 눈높이에서 본 골목',
              sketch:'양옆 건물 사이로 길 끝의 건물이 보이는 1인칭 시점 콘티',
              alt:'그늘진 상가 사이로 노을빛을 받은 붉은 건물이 보이는 골목',
              text:'골목을 달리는 아이의 시점에서 길 양쪽의 선이 멀리서 모이게 그렸다. 가까운 상가는 그늘에 두고 길 끝의 붉은 건물에 노을빛을 더했다.'
            },
            {
              board:[2,1],shot:'map',time:73,title:'지도에서 내려다본 도시로',
              sketch:'격자로 나뉜 지도에 목적지를 동그라미로 표시한 콘티',
              alt:'낡은 지도 위 건물들 사이에 붉은 원으로 표시한 마트',
              text:'지도에 그린 길과 건물의 간격을 다음 장면의 도시와 맞췄다. 마트에 표시한 원을 향해 다가가면 지도 위 네모들이 건물 옥상으로 바뀐다.'
            },
            {
              board:[2,3],shot:'shop',time:78,title:'모퉁이에 남은 마트',
              sketch:'골목 건너 마트 입구를 향해 걷는 아이를 뒤에서 본 콘티',
              alt:'아이 뒤로 보이는 갈림길과 간판이 낡은 모퉁이 마트',
              text:'콘티에서는 아이가 걸어가는 방향에 마트 출입구를 뒀다. 본편에서는 길이 양옆으로 갈라지는 모퉁이에 낡은 간판을 걸어 입구를 표시했다.'
            },
            {
              board:[2,4],shot:'door-light',time:87,title:'문틈으로 들어오는 빛',
              sketch:'문이 열리며 어두운 실내에 빛이 들어오는 방향을 붉은 선으로 표시한 콘티',
              alt:'마트 안쪽에서 본 문이 조금 열리며 진열대 옆 바닥에 빛이 번지는 순간',
              text:'콘티에 문이 열리는 방향과 빛이 퍼지는 범위를 붉은 선으로 표시했다. 본편에서는 아이가 모습을 드러내기 전에 문틈으로 들어온 빛이 바닥을 비춘다.'
            },
            {
              board:[4,6],shot:'hallway',time:185,title:'복도를 달려오는 괴물',
              sketch:'좁은 복도에서 괴물이 카메라를 향해 달려오는 동선을 화살표로 그린 콘티',
              alt:'양옆으로 문이 늘어선 복도 한가운데에서 괴물이 정면으로 달려오는 순간',
              text:'복도 양쪽 벽과 바닥의 선을 괴물 뒤로 모았다. 괴물이 정면으로 달려올 때 카메라가 뒤로 빠지면서 양옆의 문틀이 빠르게 스쳐 간다.'
            }
          ]
        },
        {
          label:'캐릭터 디자인',title:'낡은 후드와 배낭',
          images:[
            ['캐릭터 시안','home-character.png','해진 후드와 배낭을 착용한 아이의 전신 디자인','concept'],
            ['3D 모델','home-character-model.png','팔을 옆으로 벌린 아이의 3D 모델','model'],
            ['본편 02:22','home-142.5.jpg','거리에서 고개를 든 아이']
          ],
          text:'Nano Banana와 GPT Image로 시안을 만들고 Photoshop에서 색과 형태를 다듬었다. 3D 모델에도 해진 소매와 배낭끈, 무릎의 붕대를 남겼다.'
        },
        {
          label:'모델링 · 리깅',title:'네 발로 움직이는 괴물',
          images:[
            ['표면 재질을 입힌 모델','home-creature-model.png','검은 갈기와 흰 얼굴이 대비되는 네 발 달린 괴물','model'],
            ['Maya 리깅 · 팀 공동 작업','home-creature-rig.png','괴물의 몸통과 네 발에 배치한 움직임 조절 장치와 와이어프레임','model']
          ],
          text:'Meshy로 괴물 모델을 만들고 팀원과 함께 Maya에서 리깅했다. 몸통과 발을 따로 움직일 수 있도록 등과 골반, 네 발에 컨트롤러를 달았다.'
        }
      ],
      url:'https://youtu.be/k07tDPCHOPo'
    },
    {
      id:'pitam', name:'피땀눈물', year:'2025', kind:'세로 숏폼', duration:'00:51', vertical:true,
      poster:39, cuts:[14,18,39], scenes:['추락','남겨진 사진','일상의 얼굴'],
      badge:'공모전 출품작', event:'제1회 안전한 대한민국 영상 공모전 출품작',
      task:'기획 · 스토리보드 · 사운드 · 모션',
      note:'산업재해 통계로 시작한 화면이 한 가족의 사진으로 이어집니다. 51초 동안 숫자에서 사람으로 시선을 옮겨 가며 안전 수칙이 지키는 일상을 보여 줍니다.',
      detail:'두 사람이 함께 만든 세로 영상입니다. Suno와 Nano Banana를 제작에 활용하고 Premiere Pro와 After Effects로 편집과 모션 작업을 진행했어요.',
      url:'https://youtu.be/UJsR1i_mpKk'
    },
    {
      id:'soso', name:'소소', year:'2026', kind:'웹툰', episode:'1화', comic:true,
      poster:3, titleArt:'soso-title.png', task:'글 · 그림',
      line:'나를 알아보지 못하던 엄마가<br>오늘은 내 이름을 불렀다.',
      event:'소소(小塑) · SF 미스터리 스릴러',
      note:'젊은 나이에도 치매에 걸리는 사람이 흔해진 세상. 세아는 자신을 낯선 학생으로 여기는 엄마를 돌본다.',
      detail:'어느 날 학교에서 돌아온 세아는 현관 앞에서 발을 멈춘다. 늘 어질러져 있던 집이 말끔히 정돈돼 있다. 그리고 엄마는 아무 일도 없었다는 듯 세아를 알아본다.',
      pages:[
        [25000,'세아가 집에 돌아온다.'],[25000,'베란다에 있는 엄마가 세아를 알아보지 못한다.'],
        [25000,'교실 창가에 앉아 있는 세아를 친구가 부른다.'],[25000,'말끔히 정돈된 집에서 세아가 엄마를 찾는다.'],
        [18978,'가족사진 앞에서 엄마와 세아가 마주한다.']
      ],
      // Page number and vertical fraction of the original strip.
      scenes:[['집',1,.026],['엄마',2,.075],['교실',3,.268]]
    },
    {
      id:'intro', name:'자기소개', year:'2026', kind:'실사 단편', duration:'02:01',
      poster:64, cuts:[1,54,64], scenes:['조명 아래','책상 위의 물건들','시선'],
      line:'가진 것을 모두 빼고도 나를 소개할 수 있을까?',
      event:'어깨걸이극락조 · 졸업작품',
      task:'이혁진과 공동 제작',
      note:'조명 하나가 책상 앞에 앉은 사람을 비춥니다. 회사원, 학부모, 가게 주인. 인물들은 저마다 자신을 소개합니다.',
      detail:'화면이 책상 위로 옮겨가면 열쇠와 합격증, 명함이 한 사람의 얼굴을 대신합니다. 그 물건들이 사라진 뒤, 카메라는 다시 같은 자리를 비춥니다.'
    }
  ];
  const frame = (f, n=f.poster) => `${f.id}-${n}.jpg`;
  const number = n => String(n).padStart(2, '0');
  const clock = t => `${number(Math.floor(t/60))}:${number(t%60)}`;
  // Each sheet has 12 panels, numbered left to right from 1.
  function comparisonImages({board:[sheet,panel],shot,time,sketch,alt}) {
    const column=(panel-1)%4+1, row=Math.ceil(panel/4);
    return [
      ['초기 콘티',`home-storyboard-${sheet}.png`,sketch,`board col-${column} row-${row}`],
      [`본편 ${clock(time)}`,`home-${shot}.jpg`,alt]
    ];
  }
  const icons = {
    read:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
    up:'<path d="M12 21V5m-7 7 7-7 7 7"/>',
    back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
    next:'<path d="M4 12h16m-7 7 7-7-7-7"/>',
    cross:'<path d="m5 5 14 14M19 5 5 19"/>',
    plus:'<path d="M4 12h16M12 4v16"/>',
    star:'<path stroke="none" fill="currentColor" d="M12 0Q13 11 24 12Q13 13 12 24Q11 13 0 12Q11 11 12 0"/>',
    play:'<path fill="currentColor" stroke="none" d="M5 3q0-2 2-1L22 11q1.7 1 0 2L7 22q-2 1-2-1Z"/>'
  };
  const icon = name => `<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none" aria-hidden="true">${icons[name]}</svg>`;
  const stars = Array.from({length:69},(_,n)=>`<i style="left:${(n*53.47)%100}%;top:${(n*19.17+n*n*.048)%100}%;--i:${n%5}"></i>`).join('');
  const themes = ['A','B','C'];
  function create(root, {theme, onClose, onChange, backLabel='포털 목록'}={}) {
    let mode = themes.includes(theme) ? theme : 'A', index=0, showing=false, layer='cover';
    const $ = selector => root.querySelector(selector);
    root.classList.add('cinema');
    root.setAttribute('role','dialog');
    root.innerHTML = `<div class="film-face"></div>
      <div class="film-notes" hidden>
        <div class="notes-shade" data-act="return"></div><section class="notes-sheet"></section>
      </div>
      <div class="film-player" hidden>
        <video controls playsinline preload="none"></video>
        <button type="button" class="film-return" data-act="return">${icon('back')}작품 소개</button>
        <div class="film-error" hidden>이 브라우저에서 영상을 재생할 수 없어요. <a target="_blank" rel="noopener noreferrer">YouTube에서 보기 ↗</a></div>
      </div>
      <section class="comic-reader" hidden>
        <header class="reader-bar">
          <button data-act="return">${icon('back')}작품 소개</button>
          <strong></strong>
          <div><span class="read-percent"></span><button data-act="first" aria-label="맨 위로">${icon('up')}</button></div>
          <i></i>
        </header>
        <div class="reader-scroll" tabindex="0" role="region" aria-label="웹툰 본문"></div>
      </section>`;
    const face=$('.film-face'), notes=$('.film-notes'), player=$('.film-player'), video=$('video');
    const reader=$('.comic-reader'), scroll=$('.reader-scroll');
    const progress=$('.reader-bar i'), percent=$('.read-percent');
    function trackReading() {
      if(layer!=='reader')return;
      const ratio=Math.max(0,Math.min(1,scroll.scrollTop/Math.max(1,scroll.scrollHeight-scroll.clientHeight)));
      progress.style.transform=`scaleX(${ratio})`;
      percent.textContent=Math.round(100*ratio)+'%';
    }
    scroll.addEventListener('scroll',trackReading,{passive:true});
    new ResizeObserver(trackReading).observe(scroll);
    const focus = el=>el?.focus({preventScroll:true});
    let opener, hideTimer, stream;
    const poster = f => `<img src="${frame(f)}" alt="" class="film-scene" draggable="false">`;
    function revealControls() {
      clearTimeout(hideTimer);
      player.classList.remove('quiet');
      if (!video.paused) hideTimer=setTimeout(()=>player.classList.add('quiet'),2400);
    }
    function cover(restore=false) {
      const was=layer;
      layer='cover'; face.inert=false;
      if(was==='video') {
        clearTimeout(hideTimer);
        video.pause();
        if(stream){stream.destroy();stream=null;}
        video.removeAttribute('src'); video.load();
        player.hidden=true;
      }
      if(was==='reader'){
        reader.hidden=true;
        scroll.replaceChildren();
        root.setAttribute('aria-label',films[index].name+' 작품 소개');
      }
      notes.hidden=true;
      if(restore) focus(opener);
    }
    function read(scene) {
      const f=films[index];
      layer='reader'; face.inert=true; reader.hidden=false;
      root.setAttribute('aria-label',f.name+' '+f.episode);
      $('.reader-bar strong').textContent=f.name+' · '+f.episode;
      scroll.innerHTML=`<div class="reader-paper">
        <div class="reader-credit" style="--logo:url('${f.titleArt}')">${f.task} &nbsp; 임푸름</div>
        ${f.pages.map(([height,description],i)=>`<img width="1080" height="${height}" src="${frame(f,i+1)}" alt="${description}" loading="lazy" decoding="async">`).join('')}
        <div class="reader-end"><strong>${f.episode} 끝</strong>
          <button data-act="first">${icon('up')}맨 위로</button>
          <button data-act="return">${icon('back')}작품 소개</button>
        </div></div>`;
      const cut=f.scenes[scene];
      const page=cut && scroll.querySelectorAll('img')[cut[1]-1];
      scroll.scrollTop=page ? page.offsetTop+page.offsetHeight*cut[2] : 0;
      focus(scroll); trackReading();
    }
    function play(at=0) {
      const f=films[index];
      layer='video'; face.inert=true; player.hidden=false; $('.film-error').hidden=true;
      const fallback=$('.film-error a');
      fallback.hidden=!f.url;
      fallback.href=f.url || '#';
      fallback.textContent='YouTube에서 보기 ↗';
      video.setAttribute('aria-label',f.name+' 영상');
      video.poster=frame(f);
      const playlist=`${f.id}-stream.m3u8`;
      if(window.Hls?.isSupported()){
        const hls=stream=new Hls({startPosition:at,backBufferLength:30,maxBufferLength:32});
        hls.on(Hls.Events.ERROR,(_,error)=>{
          if(error.fatal && stream===hls && layer==='video') $('.film-error').hidden=false;
        });
        hls.loadSource(playlist);
        hls.attachMedia(video);
      }else if(video.canPlayType('application/vnd.apple.mpegurl')){
        video.src=playlist;
        if(at>0)video.currentTime=at;
      }else{
        $('.film-error').hidden=false;
        revealControls();
        return;
      }
      focus(video);
      video.play().catch(e=>{ if(layer==='video' && e.name!=='AbortError' && e.name!=='NotAllowedError') $('.film-error').hidden=false; });
      revealControls();
    }
    let processPage=0;
    const positions=[];
    function showProcessPage(page,delta=0) {
      const section=films[index].process[page];
      const count=section.comparisons?.length||1;
      const position=((positions[page]||0)+delta+count)%count;
      processPage=page;
      positions[page]=position;
      const entry=section.comparisons?.[position]||section;
      const images=section.comparisons?comparisonImages(entry):entry.images;
      notes.querySelectorAll('[data-act="process"]').forEach((btn,i)=>{
        btn.setAttribute('aria-pressed',String(page===i));
      });
      $('.pair-nav').hidden=count<2;
      $('.pair-count').innerHTML=`<b>${number(position+1)}</b> / ${number(count)}`;
      $('.process-frames').innerHTML=images.map(([label,src,alt,view=''])=>`<figure>
          <div class="process-picture ${view}"><img draggable="false" src="${src}" alt="${alt}"></div>
          <figcaption>${label}</figcaption>
        </figure>`).join('');
      $('.process-body h3').textContent=entry.title;
      $('.process-body p').textContent=entry.text;
      $('.process-body').scrollTop=0;
    }
    function hasComparisons(){
      return layer==='notes' && films[index].process?.[processPage]?.comparisons?.length>1;
    }
    let swipeStart;
    notes.addEventListener('touchstart',e=>{
      swipeStart=hasComparisons() && e.touches.length===1 && e.target.closest('.process-frames') ? e.touches[0] : null;
    },{passive:true});
    notes.addEventListener('touchend',e=>{
      const start=swipeStart;
      swipeStart=null;
      if(!start || !hasComparisons())return;
      const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
      if(Math.abs(dx)>Math.max(28,Math.abs(dy)*1.5))showProcessPage(processPage,dx<0?1:-1);
    },{passive:true});
    notes.addEventListener('touchcancel',()=>{swipeStart=null;});
    function showNotes() {
      const f=films[index];
      layer='notes'; face.inert=true; notes.hidden=false;
      const heading=f.comic?'줄거리':'작업 노트';
      $('.notes-sheet').classList.toggle('process-sheet',!!f.process);
      if(f.process){
        $('.notes-sheet').innerHTML=`<header>
          <span>${icon('star')} ${f.name} <i></i> 작업 노트</span>
          <small>${f.event} · ${f.year} · 2인 제작 · ${f.duration}</small>
          <button data-act="return" aria-label="작업 노트 닫기">${icon('cross')}</button>
        </header>
        <div class="process-nav" role="group" aria-label="제작 과정">
          ${f.process.map((page,i)=>`<button data-act="process" data-page="${i}"><b>${number(i+1)}</b>${page.label}</button>`).join('')}
        </div>
        <div class="process-body" aria-live="polite" tabindex="0">
          <div class="process-frames"></div>
          <div class="process-caption">
            <h3></h3>
            <div class="pair-nav" role="group" aria-label="콘티와 본편 비교" hidden>
              <button data-act="pair" data-dir="-1" aria-label="이전 비교 컷" aria-keyshortcuts="ArrowLeft">${icon('back')}</button>
              <span class="pair-count"></span>
              <button data-act="pair" data-dir="1" aria-label="다음 비교 컷" aria-keyshortcuts="ArrowRight">${icon('next')}</button>
            </div>
          </div>
          <p></p>
        </div>
        <div class="process-credit"><strong>임푸름</strong><span>${f.task}</span>
          <a href="${f.url}" target="_blank" rel="noopener noreferrer">YouTube에서 보기 ↗</a>
        </div>`;
        positions.length=0;
        showProcessPage(0);
        focus($('.process-nav button'));
        return;
      }
      $('.notes-sheet').innerHTML=`<header><span>${icon('star')} ${heading}</span><button data-act="return" aria-label="${heading} 닫기">${icon('cross')}</button></header>
        <div class="notes-copy"><h2>${f.name}</h2><small>${f.event}</small>
        <p>${f.note}</p><p>${f.detail}</p><dl><dt>제작</dt><dd>${f.year} · ${f.comic?'웹툰 '+f.episode:'2인 공동 제작 · '+f.duration}</dd>
        <dt>임푸름</dt><dd>${f.task}</dd></dl>
        ${f.url?`<a href="${f.url}" target="_blank" rel="noopener noreferrer">YouTube에서 보기 ↗</a>`:''}</div>`;
      focus($('.notes-sheet button'));
    }
    function show(i=index,layout=mode) {
      cover();
      if(themes.includes(layout)) mode=layout;
      showing=true; index=(i+films.length)%films.length;
      const f=films[index], next=films[(index+1)%films.length];
      root.dataset.theme=mode;
      root.dataset.work=f.id;
      root.classList.toggle('portrait-film',!!f.vertical);
      root.classList.toggle('webtoon',!!f.comic);
      root.setAttribute('aria-label',f.name+' 작품 소개');
      const extra=f.comic?'글·그림 임푸름':mode!=='B'?f.duration:'';
      const meta=`<div class="film-meta">${f.year}<i></i>${f.kind}${extra?'<i></i>'+extra:''}</div>`;
      const top=`<header class="film-top">
        <button data-act="leave" class="film-back">${icon('back')}${backLabel}</button>
        <span class="film-no">${icon('star')} PORTAL&nbsp; ${number(index+1)}<i></i>${number(films.length)}</span>
        <button data-act="next" class="film-next" aria-label="다음 작품 · ${next.name}"><span>다음 작품</span>${icon('next')}</button></header>`;
      const more=`<button data-act="notes" class="film-more">${f.comic?'줄거리':'작업 노트'} ${icon('plus')}</button>`;
      const playLabel=`aria-label="${f.name} 처음부터 재생" data-act="play"`;
      const sky=`<div class="film-sky" aria-hidden="true">${stars}</div>`;
      const orbit=`<div class="orbit-rays" aria-hidden="true"><i></i><i></i><i></i>${icon('star')}${icon('star')}${icon('star')}</div>
          <div class="orbit-gate" aria-hidden="true"></div>`;
      if(f.comic){
        const start=`<button data-act="read" class="film-start">${icon('read')}${f.episode} 읽기</button>`;
        const title=`<h2 class="brush-title"><img src="${f.titleArt}" alt="${f.name}"></h2>`;
        if(mode==='C'){
          face.innerHTML=`<div class="comic-grain"></div>${top}
            <div class="strip-head">${title}${meta}${more}</div>
            <div class="strip">${f.scenes.map(([label,page],j)=>`<button class="cut" data-act="read" data-scene="${j}" aria-label="${label} 장면부터 읽기">
              <img src="${frame(f,page)}" alt=""><span class="cut-num">${number(j+1)}</span><span class="cut-cap">${icon('read')}${label}</span>
            </button>`).join('')}<span class="ink-star">${icon('star')}${icon('star')}</span></div>
            <div class="strip-foot"><span>컷을 누르면 그 장면부터 읽을 수 있어요</span>${start}</div>`;
        }else{
          const artwork=mode==='A'?`<div class="fill-image">${poster(f)}</div>
            <div class="poster-orbit" aria-hidden="true"><i></i>${icon('star')}${icon('star')}</div>`:
            `${orbit}<button class="orbit-book" data-act="read" aria-label="${f.name} ${f.episode} 읽기">${poster(f)}</button>`;
          face.innerHTML=`${sky}${artwork}${top}<div class="poster-copy">${meta}${title}<p>${f.line}</p>
            <div class="film-cta">${start}${more}</div></div>`;
        }
      } else if (mode==='A') {
        face.innerHTML=`<div class="fill-image" style="--still:url('${frame(f)}')">${poster(f)}</div>
          ${sky}${top}
          <div class="poster-copy">${meta}<h2>${f.name}</h2><p>${f.line || f.event}</p>
          <div class="film-cta"><button ${playLabel} class="film-start">${icon('play')}영상 재생</button>${more}</div></div>
          <div class="poster-orbit" aria-hidden="true"><i></i>${icon('star')}${icon('star')}</div>`;
      } else if(mode==='B') {
        face.innerHTML=`${sky}${orbit}${top}
          <button ${playLabel} class="orbit-screen">${poster(f)}<span class="orbit-play">${icon('play')}</span>
          <span class="orbit-time">${f.duration}</span></button>
          <div class="orbit-label"><div><h2>${f.name}</h2>${meta}</div>${more}</div>`;
      } else {
        face.innerHTML=`<div class="comic-grain"></div>${top}
          <div class="strip-head"><h2>${f.name}</h2>${meta}${more}</div>
          <div class="strip">${f.cuts.map((t,j)=>`<button class="cut" data-act="cut" data-time="${t}" aria-label="${f.scenes[j]} · ${clock(t)}부터 재생">
            <img src="${frame(f,t)}" alt=""><span class="cut-num">${number(j+1)}</span><span class="cut-cap">${icon('play')}${clock(t)}</span>
          </button>`).join('')}<span class="ink-star">${icon('star')}${icon('star')}</span></div>
          <div class="strip-foot"><span>장면을 누르면 그 컷부터 재생돼요</span>
          <button ${playLabel} class="film-start">${icon('play')}처음부터 재생</button></div>`;
      }
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
        face.animate([{opacity:.4,transform:'scale(1.025)'},{opacity:1,transform:'scale(1)'}],{duration:340,easing:'ease-out'});
      onChange?.(index,mode);
    }
    function close(){
      if(layer!=='cover'){cover(true);return;}
      onClose?.();
    }
    function step(dir){show(index+dir);focus($('.film-next'));}
    root.addEventListener('click',e=>{
      e.stopPropagation();
      const btn=e.target.closest('[data-act]');
      if(!btn)return;
      if(layer==='cover')opener=btn;
      switch(btn.dataset.act){
        case 'leave':close();break;
        case 'return':cover(true);break;
        case 'next':step(1);break;
        case 'notes':showNotes();break;
        case 'process':showProcessPage(+btn.dataset.page);break;
        case 'pair':showProcessPage(processPage,+btn.dataset.dir);break;
        case 'read':read(btn.dataset.scene);break;
        case 'first':scroll.scrollTop=0;focus(scroll);break;
        case 'play':play();break;
        case 'cut':play(+btn.dataset.time);break;
      }
    });
    video.addEventListener('error',()=>{if(layer==='video' && video.hasAttribute('src'))$('.film-error').hidden=false;});
    video.addEventListener('play',revealControls);
    video.addEventListener('pause',revealControls);
    player.addEventListener('pointermove',revealControls);
    player.addEventListener('pointerdown',revealControls);
    function key(e) {
      if(!showing || e.defaultPrevented || document.fullscreenElement)return;
      if(e.key==='Escape'){e.preventDefault();close();}
      else if(hasComparisons() && ['ArrowRight','ArrowLeft'].includes(e.key) && !e.altKey && !e.ctrlKey && !e.metaKey){
        e.preventDefault();showProcessPage(processPage,e.key==='ArrowLeft'?-1:1);
      }
      else if(layer==='cover' && ['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault(); step(e.key==='ArrowLeft'?-1:1);}
      else if(e.key==='Tab' && (layer!=='cover'||root.getAttribute('aria-modal')==='true')){
        const group=layer==='notes'?notes:layer==='video'?player:layer==='reader'?reader:face;
        const candidates=[...group.querySelectorAll('button,a,video,[tabindex="0"]')].filter(n=>n.getClientRects().length);
        if(e.shiftKey && document.activeElement===candidates[0]){e.preventDefault();focus(candidates.at(-1));}
        else if(!e.shiftKey && document.activeElement===candidates.at(-1)){e.preventDefault();focus(candidates[0]);}
      }
    }
    return {show, key, focus:()=>focus($('.film-back')), stop(){showing=false;cover();}, get current(){return index;}};
  }
  window.RamCinema={films,frame,create};
})();
