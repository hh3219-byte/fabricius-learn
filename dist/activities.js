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
  {image:'544320.jpg',museum:museums[0],record:'https://www.metmuseum.org/art/collection/search/544320',scope:'Examine only the upper of these two lines.',alt:'Two horizontal lines carved on a stela. In the upper line, the birds have their beaks on the right.',size:'0 0 1650 310',back:'<rect x="1580" y="53" width="40" height="118"/><path class="reading-arrow" d="M1588 37 H1240 M1272 20 L1240 37 L1272 54"/><rect x="1170" y="56" width="112" height="111"/>',explanation:'Begin at the marked right edge of the upper line. The outlined bird faces that edge. The arrow shows how to read the line from right to left.',object:'Stela of the Steward Mentuwoser',credit:'12.184 · Gift of Edward S. Harkness, 1912 · The Met Open Access (CC0). Cropped and annotated.'},
{
  "image": "545701.jpg",
  museum: museums[0],
  "record": "https://www.metmuseum.org/art/collection/search/545701",
  "object": "Scarab Inscribed with Hieroglyphs",
  "scope": "Examine the outlined looped cross on the underside of the scarab.",
  "alt": "Two looped crosses flank a pillar above two eyes. The left cross is outlined.",
  "size": "0 0 315 430",
  "front": "<rect x=\"79\" y=\"55\" width=\"54\" height=\"84\"/>",
  "back": "<ellipse cx=\"163\" cy=\"90\" rx=\"37\" ry=\"53\"/><ellipse cx=\"159\" cy=\"218\" rx=\"116\" ry=\"48\"/>",
  "explanation": "The ankh stands for life. Beside the pillar and the paired eyes, it contributes to a protective design on this scarab.",
  "credit": "20.1.23 · Rogers Fund and Edward S. Harkness Gift, 1920 · The Met Open Access (CC0). Cropped, rotated and annotated."
},
{
  "image": "va-shabti.jpg",
  museum: museums[1],
  "record": "https://collections.vam.ac.uk/item/O5407/",
  "object": "Shabti",
  "scope": "Follow only the middle column on the front of the figure, beneath the crossed arms.",
  "alt": "Black signs are stacked between long painted lines on the front of a blue funerary figure.",
  "size": "0 0 576 768",
  "zoom": [
    190,
    300,
    190,
    375
  ],
  "back": "<rect x=\"277\" y=\"381\" width=\"39\" height=\"40\"/><rect x=\"271\" y=\"423\" width=\"42\" height=\"77\"/><path class=\"reading-arrow\" d=\"M324 397 L309 539 M302 522 L309 539 L319 524\"/>",
  "explanation": "Begin just below the arms, at the top of the marked column. The painted dividers keep the stacked signs in a single strip. Follow that strip downward.",
  "credit": "C.61-1915 · <a href=\"https://www.vam.ac.uk/info/va-websites-terms-conditions/\">Non-commercial educational use</a> · © Victoria and Albert Museum, London. Teaching marks are separate overlays."
},
{
  "image": "va-kohl.jpg",
  museum: museums[1],
  "record": "https://collections.vam.ac.uk/item/O340477/",
  "object": "Fragment of a kohl jar",
  "scope": "Look at the long oval frame outlined in white and the small signs inside it.",
  "alt": "A narrow green jar fragment bears black signs. An oval with a short bar encloses a group of signs.",
  "size": "0 0 660 768",
  "zoom": [
    255,
    220,
    120,
    260
  ],
  "front": "<rect x=\"313\" y=\"319\" width=\"50\" height=\"127\" rx=\"14\"/>",
  "back": "<ellipse cx=\"342\" cy=\"377\" rx=\"15\" ry=\"41\"/>",
  "explanation": "The oval is a cartouche. The circled signs sit together inside it, marking them as a royal name. The museum identifies this jar’s inscription as naming Amenhotep III and one of his wives.",
  "credit": "C.408-1917 · <a href=\"https://www.vam.ac.uk/info/va-websites-terms-conditions/\">Non-commercial educational use</a> · © Victoria and Albert Museum, London. Teaching marks are separate overlays."
},
{
  "image": "tetisheri.jpg",
  museum: museums[2],
  "record": "https://egyptianmuseumcairo.eg/artefacts/stela-of-the-king-ahmose/",
  "object": "Tetisheri Stela",
  "scope": "Read the upper of the two horizontal lines in this detail below the offering scene.",
  "alt": "Two horizontal lines of carved signs. A bird beside an oval name frame in the upper line has its beak on the right.",
  "size": "0 0 855 162",
  "back": "<rect x=\"814\" y=\"32\" width=\"35\" height=\"58\"/><rect x=\"153\" y=\"34\" width=\"58\" height=\"52\"/><path class=\"reading-arrow\" d=\"M830 23 H690 M705 14 L690 23 L705 30\"/>",
  "explanation": "Begin at the right edge of the upper line. The outlined bird beside the name frame faces right. Read from the side it faces and continue left.",
  "credit": "CG 34002 · Photograph by Paul James Cowie, detail by JMCC1. <a href=\"https://commons.wikimedia.org/wiki/File:Stela_of_Ahmose_Honouring_Tetisheri_(Egyptian_Museum_CG_34002)_d2.jpg\">Source photograph</a> · <a href=\"https://creativecommons.org/licenses/by/2.0/\">CC BY 2.0</a>. Further cropped and annotated."
},
  {image:'narmer.png',museum:museums[2],record:'https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/',object:'Narmer Palette',scope:'Look at the outlined fish and the carving directly below it.',alt:'A catfish sits above a chisel in a rectangular frame carved like a palace façade. The fish is outlined.',size:'0 0 218 195',front:'<rect x="16" y="24" width="190" height="62" rx="7"/>',back:'<ellipse cx="103" cy="135" rx="24" ry="49"/>',explanation:'The fish writes the first part of Narmer’s name. The circled chisel writes the rest. Both sit inside a palace-shaped frame used for a royal name.',credit:'<a href="https://commons.wikimedia.org/wiki/File:Narmer_Palette_verso_serekh.png">Photograph detail</a> · Public domain (Wikimedia Commons). Annotations added.',reading:'https://smarthistory.org/palette-of-king-narmer/'}
];
const museumPrompts=['Where would you start reading, and what visual clue helped you decide?','What job is the outlined sign doing here? What in the surrounding inscription helped you decide?'];
function photoCards(museum){
  return `<p class="lede">Explore two inscriptions from this museum. Think through each question, then compare your observation with the marked photograph. This activity is ungraded.</p>
  <div class="photo-pair">${photoExamples.filter(c=>c.museum===museum).map((c,i)=>`<article class="museum-object photo-card"><div class="object-caption"><div class="eyebrow">Field notes · 0${i+1}</div><h2>${museumPrompts[i]}</h2><p class="scope">${c.scope}</p></div>
  <figure><div class="photo-window" ${windowStyle(c)}><div class="plate plate-${i}" ${plateStyle(c)}><img src="photos/${c.image}" alt="${c.alt}"><svg aria-hidden="true" viewBox="${c.size}"><g class="sign-outline">${c.front||''}</g><g class="clue-overlay" hidden>${c.back}</g></svg></div></div><figcaption><strong>${c.museum.name} · ${c.museum.city}</strong><br><a class="object-record" href="${c.record}" target="_blank" rel="noopener noreferrer">${c.object}</a></figcaption></figure>
  <div class="object-caption"><button type="button" class="primary reveal" aria-expanded="false" aria-controls="clues-${i}">Reveal visual clues</button>
  <p id="clues-${i}" hidden>${c.explanation}${c.reading?' <a href="'+c.reading+'">Read the interpretation at Smarthistory</a>':''}</p><p class="photo-credit">${c.credit}</p></div></article>`).join('')}</div>`;
}
function windowStyle(c){
  if(!c.zoom)return '';
  const [,,w,h]=c.zoom;return 'style="position:relative;overflow:hidden;margin:auto;max-width:340px;aspect-ratio:'+w+'/'+h+'"';
}
function plateStyle(c){
  if(!c.zoom)return '';
  const [x,y,w,h]=c.zoom, width=Number(c.size.split(' ')[2]);
  return 'style="position:absolute;max-width:none;width:'+100*width/w+'%;left:'+(-100*x/w)+'%;top:'+(-100*y/h)+'%"';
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
