const $=s=>document.querySelector(s),app=$('#app');
const paths={ankh:'M100 91 C32 45 70 9 100 15 C130 9 168 45 100 91 M100 91 L100 185 M55 106 L145 106',reed:'M90 185 L90 80 C89 49 110 21 120 12 C124 58 110 89 90 111 M90 91 L117 38 M91 116 L111 75',water:'M25 72 L50 52 L75 72 L100 52 L125 72 L150 52 L175 72 M25 110 L50 90 L75 110 L100 90 L125 110 L150 90 L175 110 M25 148 L50 128 L75 148 L100 128 L125 148 L150 128 L175 148',bird:'M22 151 C49 140 50 112 65 91 C77 72 109 72 129 84 L148 75 L137 61 C118 48 109 23 129 20 C150 16 163 36 158 49 L181 55 L159 64 C151 89 153 114 145 134 C132 155 107 161 80 156 L22 170 L46 146 M73 101 C75 126 111 147 139 137 M105 157 L102 183 L125 183 M129 153 L129 182 L149 182 M146 36 L147 36',eye:'M18 91 Q92 21 182 91 Q100 150 18 91 M70 65 Q47 100 86 118 M113 61 Q141 94 112 121 M28 62 Q104 9 174 63 M94 125 L94 180 L131 151 M94 151 Q50 158 61 184',sun:'M100 25 A75 75 0 1 0 100 175 A75 75 0 1 0 100 25 M100 93 A7 7 0 1 0 100 107 A7 7 0 1 0 100 93'};
const svg=(name,extra='')=>`<svg viewBox="0 0 200 200" ${extra} aria-label="${name} hieroglyph" role="img"><path d="${paths[name]}"/></svg>`;
const lessons=[{title:'Tracing',icon:'𓋹',heading:'Every symbol starts with a line.',desc:'For thousands of years, Egyptian scribes used pictures to record the world around them. Start with the ankh, a sign associated with life.',task:'Trace the ankh',hint:'Draw over the guide with your mouse or finger. Follow the loop, stem, and crossbar.'},{title:'Drawing',icon:'𓇋',heading:'A little memory. A little magic.',desc:'A scribe learned signs through careful observation and practice. Look closely at this reed leaf, a sign used for the sound j (often written i).',task:'Draw from memory',hint:'Study the reed leaf, then draw it when the guide disappears. You can look again whenever you need.'},{title:'Identifying',icon:'𓂀',heading:'A picture with a purpose.',desc:'Hieroglyphs take their shapes from everyday life: people, animals, plants, and objects. Some represent sounds; others help express meaning.',task:'What can you see?',hint:'Look at the shape in the panel. Choose the object that inspired this hieroglyph.'},{title:'Reconstructing',icon:'𓆓',heading:'Bring the past back to life.',desc:'Carved signs can be damaged by time. Egyptologists compare surviving details with known signs to reconstruct what is missing.',task:'Complete the missing lines',hint:'This ankh has lost its crossbar and part of its stem. Draw them back in, using the faint guide.'},{title:'Read order',icon:'𓅓',heading:'Follow the faces.',desc:'Hieroglyphs can run from left to right or right to left. Look at the people and animals: begin reading on the side they face.',task:'Find the reading direction',hint:'These birds face right. Which direction should you read this row?'},{title:'Translating',icon:'𓊹',heading:'From signs to meaning.',desc:'Reading a text means combining sounds, words, and context. This final exercise explores a common wish expressed through three familiar signs.',task:'Make a connection',hint:'Use the sign meanings below to interpret this simplified group. Historical translation also needs grammar and context.'}];
const museumStageIndex = lessons.length;
const stages = [...lessons, {title:'Museums', icon:'𓉐'}];
let progress=[];try{progress=JSON.parse(localStorage.getItem('fabricius-learn-progress')||'[]').filter(n=>Number.isInteger(n)&&n>=0&&n<stages.length)}catch{}let current=-1,strokes=[],activeStroke=null,feedback='',timer=null,showGuide=true,memorizing=false;
function save(){try{localStorage.setItem('fabricius-learn-progress',JSON.stringify(progress))}catch{}}
function cards(){return stages.map((l,i)=>`<button class="lesson-card ${progress.includes(i)?'done':''}" data-lesson="${i}"><span class="num">${progress.includes(i)?'✓ COMPLETED':String(i+1).padStart(2,'0')}</span><span class="icon" aria-hidden="true">${l.icon}</span><strong>${l.title}</strong></button>`).join('')}
function art(){return `<div class="hero-art"><span class="art-tag">THE LANGUAGE OF ANCIENT EGYPT</span><svg viewBox="0 0 520 360" aria-hidden="true"><g stroke="#bdb7a4" stroke-width="1"><path d="M165 45v270M345 45v270M25 205h470"/></g><g transform="translate(30 50) scale(.68)"><path d="${paths.bird}"/></g><g transform="translate(186 20) scale(.68)"><path d="${paths.ankh}"/></g><g transform="translate(352 45) scale(.68)"><path d="${paths.reed}"/></g><g transform="translate(25 215) scale(.63)"><path d="${paths.eye}"/></g><g transform="translate(190 213) scale(.65)"><path d="${paths.water}"/></g><g transform="translate(367 219) scale(.53)"><path d="${paths.sun}"/></g><path d="M182 176h143M188 183h132M200 190h108" stroke="#bdb7a4" stroke-width="1"/></svg><div class="art-label"><span>A STORY IN EVERY SYMBOL</span><span>𓂀</span></div></div>`}
function bindCards(){document.querySelectorAll('[data-lesson]').forEach(b=>b.onclick=()=>{closeDialog();openLesson(+b.dataset.lesson)})}
function home(){clearTimeout(timer);current=-1;app.innerHTML=`<div class="landing"><section class="hero"><div><div class="eyebrow">Discover • Learn • Decipher</div><h1>An ancient language.<br>A new way to <em>learn.</em></h1><p class="lede">Unlock the world of Egyptian hieroglyphs. Get hands-on with the signs, sounds, and stories of an extraordinary civilisation.</p><div class="hero-actions"><button class="primary" id="start">${progress.length === stages.length ? 'Explore museums' : progress.length ? 'Continue learning' : 'Start learning'}</button><span class="quiet">6 interactive lessons + museum exploration</span></div><p class="small-note">No experience needed. Just a little curiosity.</p></div>${art()}</section><section class="journey"><div class="section-top"><h2>Your journey into hieroglyphs</h2><span>${progress.length?`${progress.length} of ${stages.length} stages completed`:'Explore at your own pace'}</span></div><div class="lesson-grid">${cards()}</div></section></div>`;$('#start').onclick=()=>openLesson(progress.length === stages.length ? museumStageIndex : stages.findIndex((_, i) => !progress.includes(i)));bindCards()}
function openLesson(i){clearTimeout(timer);current=i;if(i===museumStageIndex){renderMuseums();window.scrollTo({top:0});return}strokes=[];feedback='';showGuide=i!==1;memorizing=i===1;renderLesson();window.scrollTo({top:0,behavior:'smooth'})}
function drawPanel(){return `<div class="drawing-area"><canvas id="drawing" width="600" height="340" aria-label="Drawing area for ${lessons[current].title.toLowerCase()}"></canvas><span class="canvas-label">${current===1?'YOUR DRAWING':'TRACE THE PALE LINES'}</span>${memorizing?`<div class="memorize">${svg('reed')}<p>Look closely at the reed leaf</p><button class="primary" id="ready">I'm ready to draw</button></div>`:''}</div><div class="tools"><div class="tool-buttons"><button id="undo">Undo</button><button id="clear">Clear</button>${current===1?'<button id="peek">Look again</button>':''}</div><button class="primary" id="check-drawing" ${memorizing?'disabled':''}>Check drawing</button></div>`}
function renderLesson() {
  const lesson = lessons[current];
  const isDrawing = [0, 1, 3].includes(current);

  app.innerHTML = `
    <div class="workspace">
      ${sectionNavigation()}
      <div class="lesson-layout">
        <section class="lesson-copy">
          <div class="eyebrow">Lesson ${String(current + 1).padStart(2, '0')} of 07 · ${lesson.title}</div>
          <h1>${lesson.heading}</h1>
          <p>${lesson.desc}</p>
          <div class="instruction"><strong>${lesson.task}</strong>${lesson.hint}</div>
          <div class="lesson-pager">
            ${current > 0 ? '<button class="quiet" id="previous">Previous lesson</button>' : ''}
            <button class="primary" id="next" ${progress.includes(current) ? '' : 'disabled'}>
              ${current === 5 ? 'Explore museums' : 'Next lesson'}
            </button>
          </div>
        </section>
        <section class="exercise" aria-label="${lesson.title} exercise">
          <div class="exercise-header">
            <span>${lesson.task}</span>
            <span class="pill">${isDrawing ? 'Drawing practice' : 'Try it yourself'}</span>
          </div>
          <div id="exercise-body">${isDrawing ? drawPanel() : quizPanel()}</div>
          <div id="feedback" aria-live="polite"></div>
        </section>
      </div>
    </div>`;

  bindSectionNavigation();

  $('#all-lessons').onclick = home;
  if ($('#previous')) $('#previous').onclick = () => openLesson(current - 1);
  $('#next').onclick = () => openLesson(current + 1);
  if (isDrawing) setupCanvas();
  else bindQuiz();
}

function sectionNavigation() {
  return `
    <div class="lesson-bar">
      <button class="back" id="all-lessons">All lessons</button>
      <nav class="lesson-sections" aria-label="Jump to a section">
        ${stages.map(({ title }, index) => `
          <button type="button" data-section="${index}" ${index === current ? 'aria-current="step"' : ''}>
            ${title}
          </button>`).join('')}
      </nav>
    </div>`;
}

function renderMuseums() {
  app.innerHTML = `
    <div class="workspace museum-workspace">
      ${sectionNavigation()}
      <div class="eyebrow">Stage 07 · Museums</div>
      <h1>Explore the collections.</h1>
      <p class="lede">Choose a museum to see two real objects from Egypt.</p>
      <div class="museum-picker" role="group" aria-label="Choose a museum">
        ${museums.map(({ name, city }, index) => `
          <button type="button" data-museum="${index}" aria-pressed="false">
            <strong>${name}</strong><span>${city}</span>
          </button>`).join('')}
      </div>
      <section id="museum-objects" aria-label="Selected museum objects"></section>
    </div>`;
  bindSectionNavigation();
  $('#all-lessons').onclick = home;
  const museumButtons = app.querySelectorAll('[data-museum]');
  museumButtons.forEach(button => {
    button.onclick = () => {
      museumButtons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      showMuseum(museums[Number(button.dataset.museum)]);
    };
  });
}

function showMuseum(museum) {
  const exhibit = $('#museum-objects');
  exhibit.innerHTML = `
    <h2 tabindex="-1">${museum.name} · ${museum.city}</h2>
    <div class="museum-objects">
      ${museum.objects.map(object => `
        <article class="museum-object">
          <figure>
            <img src="${object.image}" alt="${object.name}" referrerpolicy="no-referrer">
            <figcaption>${object.credit || museum.name}</figcaption>
          </figure>
          <div class="object-caption">
            <p class="object-date">${object.date}</p>
            <h3>${object.name}</h3>
            <p>${object.description}</p>
            <a href="${object.source}" target="_blank" rel="noopener noreferrer">View museum record<span class="sr-only"> for ${object.name}</span></a>
          </div>
        </article>`).join('')}
    </div>
    <button class="primary museum-finish" id="finish-museums">Finish journey</button>`;
  exhibit.querySelector('h2').focus({ preventScroll: true });
  exhibit.querySelectorAll('img').forEach(image => {
    image.addEventListener('error', () => {
      const notice = document.createElement('p');
      notice.className = 'museum-photo-notice';
      notice.textContent = 'Photo unavailable. You can still see it in the museum record below.';
      image.replaceWith(notice);
    });
  });
  $('#finish-museums').onclick = () => {
    if (!progress.includes(museumStageIndex)) {
      progress.push(museumStageIndex);
      save();
    }
    complete();
    window.scrollTo({ top: 0 });
  };
}

function bindSectionNavigation() {
  app.querySelectorAll('[data-section]').forEach(button => {
    button.onclick = () => {
      const index = Number(button.dataset.section);
      if (index === current) return;
      openLesson(index);
      app.querySelector('.lesson-sections [aria-current]').focus({ preventScroll: true });
    };
  });
}
function quizPanel(){if(current===2)return `<div class="quiz-art">${svg('eye')}</div><div class="choices">${['An eye','A basket','A mountain','A mouth'].map((x,i)=>`<button class="choice" data-answer="${i}">${x}</button>`).join('')}</div>`;if(current===4)return `<div class="order-display">${svg('bird')}${svg('bird')}${svg('bird')}</div><p class="exercise-text">The birds are facing the right edge of the row. Where do you begin?</p><div class="choices"><button class="choice" data-answer="1">Left to right</button><button class="choice" data-answer="0">Right to left</button></div>`;return `<div class="translation"><div class="word-row">${svg('ankh')}${svg('sun')}${svg('water')}</div><div class="word-key"><span><b>Ankh</b>Life</span><span><b>Sun</b>Sun / day</span><span><b>Water</b>Water</span></div></div><p class="exercise-text">Which meaning belongs to the first sign, the ankh?</p><div class="choices">${['Life','A new day','The river','A journey'].map((x,i)=>`<button class="choice" data-answer="${i}">${x}</button>`).join('')}</div>`}
function bindQuiz(){document.querySelectorAll('[data-answer]').forEach(b=>b.onclick=()=>{document.querySelectorAll('.choice').forEach(x=>x.classList.remove('selected','correct'));const ok=+b.dataset.answer===0;b.classList.add(ok?'correct':'selected');if(ok){mark();setFeedback(['','','Exactly. It is an eye. This familiar shape can carry different sound values and meanings in different contexts.','','That’s right. Begin on the right and read toward the left, meeting the birds face to face.','Correct. The ankh is associated with life. See how real objects use signs like these in the next stage.'][current],true)}else setFeedback(current===4?'Look at the beaks. Begin on the side the birds are facing.':'Take another look at the sign and try again.',false)})}
function mark(){if(!progress.includes(current)){progress.push(current);save()}$('#next').disabled=false}
function setFeedback(text,ok){$('#feedback').className='feedback'+(ok?'':' error');$('#feedback').innerHTML=`<strong>${ok?'Beautifully done.':'Keep exploring.'}</strong>${text}`}
function setupCanvas(){const canvas=$('#drawing'),ctx=canvas.getContext('2d');let target=new Path2D(paths[current===1?'reed':'ankh']);function base(context,color,line=5){context.save();context.translate(200,55);context.scale(1.1,1.1);context.strokeStyle=color;context.lineWidth=line;context.lineCap='round';context.lineJoin='round';context.stroke(target);context.restore()}
function paint(){ctx.clearRect(0,0,600,340);if(showGuide)base(ctx,'#d8d2c1',6);if(current===3){ctx.save();ctx.translate(200,55);ctx.scale(1.1,1.1);ctx.strokeStyle='#56574a';ctx.lineWidth=5;ctx.lineCap='round';ctx.stroke(new Path2D('M100 91 C32 45 70 9 100 15 C130 9 168 45 100 91 M100 91 L100 125'));ctx.restore()}ctx.strokeStyle='#36382f';ctx.lineWidth=5;ctx.lineCap='round';ctx.lineJoin='round';for(const s of strokes){ctx.beginPath();s.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));if(s.length===1)ctx.lineTo(s[0].x+.1,s[0].y);ctx.stroke()}}
const point=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*600/r.width,y:(e.clientY-r.top)*340/r.height}};canvas.onpointerdown=e=>{if(memorizing)return;e.preventDefault();canvas.setPointerCapture(e.pointerId);activeStroke=[point(e)];strokes.push(activeStroke);paint()};canvas.onpointermove=e=>{if(!activeStroke)return;activeStroke.push(point(e));paint()};canvas.onpointerup=canvas.onpointercancel=()=>activeStroke=null;
$('#undo').onclick=()=>{strokes.pop();paint()};$('#clear').onclick=()=>{strokes=[];paint();$('#feedback').innerHTML='';$('#feedback').className=''};
const reveal=()=>{memorizing=false;$('.memorize')?.remove();$('#check-drawing').disabled=false;showGuide=false;paint()};if($('#ready'))$('#ready').onclick=reveal;
if($('#peek'))$('#peek').onclick=()=>{showGuide=!showGuide;$('#peek').textContent=showGuide?'Hide guide':'Look again';paint()};
$('#check-drawing').onclick=()=>{const length=strokes.reduce((t,s)=>t+s.slice(1).reduce((v,p,i)=>v+Math.hypot(p.x-s[i].x,p.y-s[i].y),0),0);if(length<35){setFeedback('Add some lines to your drawing, then check it again.',false);return}const targetCanvas=document.createElement('canvas');targetCanvas.width=600;targetCanvas.height=340;const tc=targetCanvas.getContext('2d');if(current===3){target=new Path2D('M100 125 L100 185 M55 106 L145 106')}base(tc,'#000',20);const mask=tc.getImageData(0,0,600,340).data;const inkCanvas=document.createElement('canvas');inkCanvas.width=600;inkCanvas.height=340;const ic=inkCanvas.getContext('2d');ic.lineWidth=22;ic.lineCap='round';ic.lineJoin='round';for(const s of strokes){ic.beginPath();s.forEach((p,i)=>i?ic.lineTo(p.x,p.y):ic.moveTo(p.x,p.y));ic.stroke()}const ink=ic.getImageData(0,0,600,340).data;let total=0,hit=0,drawn=0;for(let n=3;n<mask.length;n+=4){if(mask[n]>30){total++;if(ink[n]>30)hit++}if(ink[n]>30)drawn++}const recall=hit/Math.max(total,1),precision=hit/Math.max(drawn,1),score=Math.round(100*(recall*.72+precision*.28));const ok=recall>.45&&precision>.25;if(ok)mark();setFeedback(`${ok?'The key lines are in place.':'Try following the shape more closely.'} Shape match: <b>${score}%</b>. ${current===1?'Use “Look again” if you need a reminder.':'Aim for the loop, stem, and crossbar.'} <span style="display:block;font-size:11px;color:var(--muted);margin-top:6px">Local guide comparison · practice feedback, not AI recognition</span>`,ok);target=new Path2D(paths[current===1?'reed':'ankh'])};paint()}
function complete(){app.innerHTML=`<section class="completion"><div class="big">𓋹</div><div class="eyebrow" style="justify-content:center">${progress.length===stages.length?'Journey complete':'Your journey so far'}</div><h1>A new way to see the past.</h1><p>You’ve completed ${progress.length} of ${stages.length} stages. Keep looking closely: every line can be a clue to a sound, an object, or a story from ancient Egypt.</p><button class="primary" id="return">${progress.length===stages.length?'Explore the lessons again':'Back to your lessons'}</button></section>`;$('#return').onclick=home}
function closeDialog(){$('#dialog').close()}
$('#about-btn').onclick=()=>{$('#dialog-content').innerHTML='<div class="eyebrow">About this experience</div><h2>Ancient signs.<br>Hands-on discovery.</h2><p>This independent recreation is inspired by the six-stage Learn experience in Google Arts & Culture’s Fabricius. It is not affiliated with Google or the original project.</p><p>Explore tracing, drawing, identification, reconstruction, reading direction, and a simple meaning exercise. Drawings are compared locally with a guide; no machine learning service is used. Progress stays in this browser.</p><p>These introductory activities simplify a complex writing system. They are a starting point for discovery, not an academic translation tool.</p><p><a href="https://artsandculture.google.com/experiment/fabricius/gwHX41Sm0N7-Dw" target="_blank" rel="noreferrer">Visit the original Fabricius experiment</a></p><button id="reset" class="quiet">Reset lesson progress</button>';$('#reset').onclick=()=>{progress=[];save();closeDialog();home()};$('#dialog').showModal()};$('#menu-btn').onclick=()=>{$('#dialog-content').innerHTML=`<h2>Choose a lesson</h2><div class="lesson-grid">${cards()}</div>`;bindCards();$('#dialog').showModal()};$('.close').onclick=closeDialog;$('#dialog').onclick=e=>{if(e.target===$('#dialog'))closeDialog()};$('.brand').onclick=e=>{e.preventDefault();home()};$('#learn-nav').onclick=home;home();
