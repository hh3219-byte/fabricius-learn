let rowVariant=0;
const rows=[
  {edge:'right',signs:['bird','sun','bird'],labels:['Bird on the left, beak pointing right','Round sun disk','Bird on the right, beak pointing right'],valid:[0,2]},
  {edge:'left',signs:['water','bird','sun'],labels:['Water ripples','Bird with its beak pointing left','Round sun disk'],valid:[1]},
  {edge:'right',photo:true,labels:['Left bird, facing right','Middle bird, facing right','Upright strokes'],valid:[0,1]}
];
function judge(message,ok){
  const box=$('#feedback');box.className='feedback'+(ok?'':' error');box.textContent=message;
}
function readingPanel(){
  const r=rows[rowVariant];
  const signs=r.labels.map((label,i)=>`<button type="button" data-clue="${i}" aria-label="${label}" aria-pressed="false">${r.photo?'':svg(r.signs[i],r.edge==='left'?'class="face-left"':'')}</button>`).join('');
  return `<div class="read-practice"><div class="eyebrow">Practice ${rowVariant+1} of 3</div>
    <p>${r.photo?'Read this detail from the Tetisheri Stela. Choose where to enter this section of the line.':'Read this horizontal practice row.'}</p>
    <div class="read-strip ${r.photo?'on-stone':''}" role="group" aria-label="Choose one outlined sign as evidence">
    ${r.photo?'<img src="read-row.jpg" alt="Carved row with two birds and upright strokes">':''}${signs}</div>
    <div class="row-ends" role="group" aria-label="Select the starting end">${['left','right'].map(v=>`<button type="button" data-edge="${v}" aria-pressed="false">${v==='left'?'Left':'Right'} end</button>`).join('')}</div>
    ${rowVariant===0?`<fieldset class="confidence"><legend>How confident are you? <small>Reflection only</small></legend>
    ${['I’m sure','I’m unsure','I’m guessing'].map(v=>`<label><input type="radio" name="confidence"> ${v}</label>`).join('')}</fieldset>`:''}
    <button id="check-row" class="primary" disabled>Check my two choices</button>
    ${r.photo?'<small class="practice-credit">Egyptian Museum · Tetisheri Stela. Photo by Paul James Cowie, detail by JMCC1, further cropped. <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a></small>':''}</div>`;
}
function bindReading(){
  const check=$('#check-row'),panel=$('.read-practice'),r=rows[rowVariant];
  const selected=key=>panel.querySelector('[data-'+key+'][aria-pressed="true"]');
  function ready(){check.disabled=!selected('edge')||!selected('clue')||(rowVariant===0&&!panel.querySelector('input:checked'))}
  for(const key of ['edge','clue'])panel.querySelectorAll('[data-'+key+']').forEach(b=>b.onclick=()=>{
    panel.querySelectorAll('[data-'+key+']').forEach(x=>x.setAttribute('aria-pressed',String(b===x)));
    $('#feedback').replaceChildren();$('#feedback').className='';ready();
  });
  panel.querySelectorAll('input').forEach(x=>x.onchange=ready);
  check.onclick=()=>{
    const edge=selected('edge').dataset.edge===r.edge,clue=r.valid.includes(Number(selected('clue').dataset.clue));
    const message=edge&&clue?`Both choices match. The bird’s beak points ${r.edge}, so start at the ${r.edge} end.`:
      edge?'You found the starting point. Now look at the bird’s face. Which way is it facing?':
      clue?'The bird is a useful clue. Keep it selected and choose the end its beak points toward.':
      'Recheck both choices. Find a face in the row, then start at the end it faces.';
    judge(message,edge&&clue);
    if(edge&&clue){
      if(rowVariant===rows.length-1){mark();return}
      const next=document.createElement('button');next.className='primary advance-row';next.textContent='Next practice item';
      next.onclick=()=>{rowVariant++;renderLesson();$('.read-strip button').focus()};$('#feedback').append(next);
    }
  };
}
const meaningFeedback=[
  'You identified the picture: a game board. Here it represents the sound “mn” in Amun’s name.',
  'Yes. The sign pictures a game board and writes the sound “mn” in Amun’s name.',
  'The outline can look like furniture. It pictures a game board and writes the sound “mn” in Amun’s name.'
];
function meaningPanel(){
  return `<div class="name-practice"><figure class="name-plate"><div class="name-visual">
    <img src="tutankhamun.svg" alt="Vertical birth-name cartouche of Tutankhamun. Near the top, the game board has a row of pegs.">
    <span class="board-mark" aria-hidden="true"></span><span class="amun-mark" hidden aria-hidden="true"></span></div>
    <figcaption><strong>Tutankhamun’s birth name</strong><p>The rectangle with pegs near the top pictures a game board. Egyptian scribes could use a familiar picture to write part of a name.</p>
    <button type="button" class="quiet" id="name-order" aria-expanded="false" aria-controls="order-note">Show the reading order</button>
    <p id="order-note" hidden>The bracket marks Amun’s name. It is written at the top to honor the god. In the king’s name, read Tut and ankh below it, then return to Amun: Tut-ankh-Amun.</p></figcaption></figure>
    <p><strong>What does the game-board sign represent here?</strong></p>
    <div class="choices">${['A game being played','The sound “mn”','A table'].map((x,i)=>`<button class="choice" data-meaning="${i}">${x}</button>`).join('')}</div>
    <div id="meaning-result" role="status"></div>
    <section class="self-check" hidden><strong>Self-reflection · self-checked</strong>
    <label for="own-words">What does the sign look like, and what does it write here? Say it aloud or write a sentence. Your explanation is not graded.</label><textarea id="own-words" rows="2"></textarea>
    <details><summary>Compare with a model explanation</summary><p>I see a board with playing pieces. In Amun’s name I use it for the sound “mn.”</p></details></section></div>`;
}
function bindMeaning(){
  const order=$('#name-order');
  function showOrder(show){order.setAttribute('aria-expanded',String(show));order.textContent=show?'Hide the reading order':'Show the reading order';$('#order-note').hidden=!show;$('.amun-mark').hidden=!show}
  order.onclick=()=>showOrder(order.getAttribute('aria-expanded')==='false');
  document.querySelectorAll('[data-meaning]').forEach(b=>b.onclick=()=>{
    const i=Number(b.dataset.meaning);
    document.querySelectorAll('[data-meaning]').forEach(x=>x.classList.remove('selected','correct'));
    b.classList.add(i===1?'correct':'selected');$('.board-mark').classList.add('answered');
    const result=$('#meaning-result');result.className=i===1?'feedback':'feedback error';result.textContent=meaningFeedback[i];
    showOrder(true);$('.self-check').hidden=false;if(i===1)mark();
  });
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
