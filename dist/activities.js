let rowVariant=0;
const meaningFeedback=[
  'Life matches the ankh. Its loop, crossbar, and stem distinguish it from the disk and the ripples.',
  'Sun fits the round disk beside the outlined sign. Look again at the outlined sign with a loop and crossbar.',
  'Water fits the ripples beside the outlined sign. Look again at the outlined sign with a loop and crossbar.'
];
function judge(message,ok){
  const box=$('#feedback');
  box.className='feedback'+(ok?'':' error');
  box.textContent=message;
}
function meaningPanel(){
  return `<div class="translation"><div class="word-row meaning-row">
    <div class="target-sign">${svg('ankh')}</div>${svg('sun')}${svg('water')}
    </div></div><p class="exercise-text">What does the outlined sign mean?</p>
    <div class="choices">${['Life','Sun','Water'].map((x,i)=>`<button class="choice" data-answer="${i}">${x}</button>`).join('')}</div>`;
}
function readingPanel(){
  const bird=svg('bird',rowVariant?'class="mirror"':'');
  return `<div class="order-display reading-row" role="img" aria-label="Two birds with beaks pointing ${rowVariant?'left':'right'}, with a framed sun above water between them.">
    ${bird}<div class="stack">${svg('sun')}${svg('water')}</div>${bird}</div>
    <form id="read-form"><fieldset><legend>1. Which way across the row?</legend>
    ${radios('direction',[['ltr','Left to right'],['rtl','Right to left']])}</fieldset>
    <fieldset><legend>2. Which order inside the frame?</legend>
    ${radios('stack',[['water','Water then sun'],['sun','Sun then water']])}</fieldset>
    <div class="read-actions"><button class="primary">Check both choices</button>
    <button type="button" class="quiet" id="other-row">Try the other row</button></div></form>`;
}
function radios(name,choices){
  return choices.map(([value,label])=>`<label><input type="radio" name="${name}" value="${value}" required> ${label}</label>`).join('');
}
function bindReading(){
  $('#other-row').onclick=()=>{rowVariant=1-rowVariant;renderLesson();$('#read-form input').focus()};
  const form=$('#read-form');
  form.onchange=()=>{const box=$('#feedback');box.className='';box.textContent=''};
  form.onsubmit=e=>{
    e.preventDefault();
    const data=new FormData(form),left=!!rowVariant;
    const direction=data.get('direction')===(left?'ltr':'rtl'),stack=data.get('stack')==='sun';
    const edge=left?'left':'right';
    const across=direction?`Direction matches. The beaks point to the ${edge} edge, where this row begins.`:'Recheck the direction. Trace from the edge the beaks point toward.';
    const inside=stack?'Stack order matches. The sun sits above the water.':'Recheck the stack. You chose water first, but the sun is above it.';
    judge(across+' '+inside,direction&&stack);
    if(direction&&stack)mark();
  };
}
const photoExamples=[
  {id:'544320',title:'Where would you start reading?',question:'Where would you start reading this inscription, and what visual clue helped you decide?',scope:'Examine only the upper of these two lines.',alt:'Two horizontal lines carved on a stela. In the upper line, the birds have their beaks on the right.',size:'0 0 1650 310',back:'<rect x="1580" y="53" width="40" height="118"/><path class="reading-arrow" d="M1588 37 H1240 M1272 20 L1240 37 L1272 54"/><rect x="1170" y="56" width="112" height="111"/>',explanation:'Begin at the marked right edge of the upper line. The outlined bird faces that edge. The arrow shows how to read the line from right to left.',object:'Stela of the Steward Mentuwoser',credit:'12.184 · Gift of Edward S. Harkness, 1912'},
  {id:'545701',title:'What does this sign do here?',question:'What job do you think this sign is doing here? What in the surrounding inscription helped you decide?',scope:'Examine the outlined sign on the underside of the scarab.',alt:'A scarab seal with two looped crosses flanking a pillar above two carved eyes. The left cross is outlined.',size:'0 0 315 430',front:'<rect x="79" y="55" width="54" height="84"/>',back:'<ellipse cx="163" cy="90" rx="37" ry="53"/><ellipse cx="159" cy="218" rx="116" ry="48"/>',explanation:'The outlined ankh stands for life. The circled pillar and paired eyes show how it belongs to a group of protective symbols on this scarab.',object:'Scarab Inscribed with Hieroglyphs',credit:'20.1.23 · Rogers Fund and Edward S. Harkness Gift, 1920'}
];
function photoCards(){
  return `<p class="lede">Two objects, two close looks. Think through each question, then compare your observation with the marked photograph. This activity is ungraded.</p>
  <div class="photo-pair">${photoExamples.map((c,i)=>`<article class="museum-object photo-card"><div class="object-caption"><div class="eyebrow">Field notes · 0${i+1}</div><h2>${c.question}</h2><p class="scope">${c.scope}</p></div>
  <figure><div class="plate plate-${i}"><img src="photos/${c.id}.jpg" alt="${c.alt}"><svg aria-hidden="true" viewBox="${c.size}"><g class="sign-outline">${c.front||''}</g><g class="clue-overlay" hidden>${c.back}</g></svg></div></figure>
  <div class="object-caption"><button type="button" class="primary reveal" aria-expanded="false" aria-controls="clues-${i}">Reveal visual clues</button>
  <p id="clues-${i}" hidden>${c.explanation}</p><p class="photo-credit"><a href="https://www.metmuseum.org/art/collection/search/${c.id}" target="_blank" rel="noopener noreferrer">${c.object}</a><br>The Metropolitan Museum of Art · ${c.credit}<br>Open Access (CC0) · Detail with annotations</p></div></article>`).join('')}</div>`;
}
function bindPhotoCards(){
  document.querySelectorAll('.reveal').forEach(b=>b.onclick=()=>{
    const show=b.getAttribute('aria-expanded')==='false';
    b.setAttribute('aria-expanded',String(show));
    b.closest('article').querySelector('.clue-overlay').toggleAttribute('hidden',!show);
    document.getElementById(b.getAttribute('aria-controls')).hidden=!show;
    b.textContent=show?'Return to original photograph':'Reveal visual clues';
  });
}
