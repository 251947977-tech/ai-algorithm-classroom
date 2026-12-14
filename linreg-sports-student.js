'use strict';

const get = id => document.getElementById(id);
const stateKey = 'dl-student-linreg-56-sports-v1';
const finishKey = 'dl-local-linreg-56-hk';
const compare = get('compare-form');
const validate = get('validate-form');
const recommend = get('recommend-form');
const trust = get('trust-form');
const meanA = sportsMeanAbsoluteError('A').toFixed(1);
const meanB = sportsMeanAbsoluteError('B').toFixed(1);
const heldPrediction = sportsPredict('A',sportsHoldout.temperature);
const residual = heldPrediction-sportsHoldout.actual;
const expectedPrediction = sportsPredict('A',sportsForecast.expected);
const hotPrediction = sportsPredict('A',sportsForecast.hot);
let state = {};
try { state = JSON.parse(localStorage.getItem(stateKey)) ?? {}; } catch {}
function save() {
  try { localStorage.setItem(stateKey,JSON.stringify(state)); return true; }
  catch { return false; }
}
function feedback(id,text,success=false) {
  const status = get(id);
  status.textContent = text;
  status.dataset.success = String(success);
  status.hidden = false;
}
const stepBar = document.querySelector('.sports-steps');
const stepButtons = [...stepBar.querySelectorAll('[data-sports-step]')];
const stepIds = stepButtons.map(button=>button.dataset.sportsStep);
function updateSteps() {
  const done = [state.observed || state.compared,state.compared,state.validated,state.sheet,state.reflection];
  stepButtons.forEach((button,index)=>{
    button.dataset.done = String(Boolean(done[index]));
    if(button.dataset.sportsStep===state.step)button.setAttribute('aria-current','step');
    else button.removeAttribute('aria-current');
  });
  get('next-validate').hidden = !state.compared;
  get('next-recommend').hidden = !state.validated;
  get('next-trust').hidden = !state.sheet;
}
function showStep(id, focus=false) {
  if(!stepIds.includes(id))id='observe';
  state.step = id;
  for(const step of stepIds)get(step).hidden = step!==id;
  updateSteps();
  if(focus) {
    if(location.hash && location.hash!=='#'+id) {
      try { history.replaceState(null,'','#'+id); } catch {}
    }
    get(id+'-title').focus({preventScroll:true});
    stepBar.scrollIntoView({block:'nearest'});
  }
  save();
}
for(const button of stepButtons)button.addEventListener('click',()=>showStep(button.dataset.sportsStep,true));
for(const button of document.querySelectorAll('[data-sports-next]')) {
  button.addEventListener('click',()=>{
    if(button.dataset.sportsNext==='compare')state.observed=true;
    showStep(button.dataset.sportsNext,true);
  });
}
window.addEventListener('hashchange',()=>showStep(location.hash.slice(1)));
function insertRecords() {
  for (const [x,actual] of sportsRecords) {
    const row = get('sports-data').insertRow();
    const heading = document.createElement('th');
    heading.scope = 'row';
    heading.textContent = x+'℃';
    row.append(heading);
    for (const value of [actual,sportsPredict('A',x),sportsPredict('B',x)]) row.insertCell().textContent = value;
  }
}
function drawChart() {
  const canvas = get('sports-chart');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const x = temperature => 78 + (temperature-20)*57;
  const y = water => 325 - (water-90)*3.3;
  function segment(x1,y1,x2,y2,color,width=1,dash=[]) {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dash);
    ctx.moveTo(x1,y1);
    ctx.lineTo(x2,y2);
    ctx.stroke();
  }
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.font = '17px system-ui,sans-serif';
  ctx.fillStyle = '#4d6483';
  for (let water=90;water<=170;water+=10) {
    segment(x(20),y(water),x(30),y(water),'#d9e7f5');
    ctx.fillText(water,34,y(water)+5);
  }
  for (let temperature=20;temperature<=30;temperature+=2) {
    segment(x(temperature),y(90),x(temperature),y(170),'#d9e7f5');
    ctx.fillText(temperature,x(temperature)-10,350);
  }
  segment(x(20),y(90),x(30),y(90),'#759ac3',2);
  segment(x(20),y(90),x(20),y(170),'#759ac3',2);
  const english = new URLSearchParams(location.search).get('lang')==='en';
  ctx.fillText(english?'Water (L)':'用水量（公升）',20,36);
  ctx.fillText(english?'Temperature (°C)':'氣溫（℃）',278,382);
  if (get('show-line-a').checked) segment(x(20),y(sportsPredict('A',20)),x(30),y(sportsPredict('A',30)),'#7250b6',4);
  if (get('show-line-b').checked) segment(x(20),y(sportsPredict('B',20)),x(30),y(sportsPredict('B',30)),'#a45424',4,[9,6]);
  for (const [temperature,water] of sportsRecords) {
    ctx.beginPath();
    ctx.setLineDash([]);
    ctx.arc(x(temperature),y(water),6,0,2*Math.PI);
    ctx.fillStyle = '#3676bb';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}
insertRecords();
drawChart();
for (const id of ['show-line-a','show-line-b']) get(id).addEventListener('change',drawChart);

function unlock(validation, next) {
  get(validation+'-locked').hidden = true;
  get(next+'-body').hidden = false;
}
function showSheet(sheet) {
  get('sheet-values').textContent = '29℃ 預測 '+sheet.inside+' 公升 · 建議準備 '+sheet.stock+' 公升 · 34℃ 預測 '+sheet.outside+' 公升';
  get('sheet-reason').textContent = sheet.reason;
  get('sheet-confidence').textContent = sheet.confidence;
  get('sheet').hidden = false;
}

compare.addEventListener('submit',event=>{
  event.preventDefault();
  const answers = new FormData(compare);
  if (Number(answers.get('a'))!==Number(meanA) || Number(answers.get('b'))!==Number(meanB)) {
    feedback('compare-status','再核對兩種預測各自與實際相差多少，平均值保留一位小數。');
    return;
  }
  if (answers.get('line')!=='A') {
    feedback('compare-status','平均值算對了。哪種預測平均與實際相差較少？');
    return;
  }
  state.compared = true;
  save();
  feedback('compare-status','正確。A 方案的預測平均與實際相差較少。',true);
  unlock('validation','validation');
  updateSteps();
});
validate.addEventListener('submit',event=>{
  event.preventDefault();
  if (Number(validate.elements.prediction.value)!==heldPrediction || Number(validate.elements.error.value)!==Math.abs(residual)) {
    feedback('validate-status','試試取 26℃ 和 28℃ 預測值的中間值，再比較和實際的 151 公升差多少。');
    return;
  }
  state.validated = true;
  save();
  feedback('validate-status','正確。這場少估了 9 公升，比過往記錄中的平均差距大。',true);
  unlock('recommend','recommend');
  updateSteps();
});
recommend.addEventListener('submit',event=>{
  event.preventDefault();
  const sheet = Object.fromEntries(new FormData(recommend));
  if (Number(sheet.inside)!==expectedPrediction || Number(sheet.outside)!==hotPrediction) {
    feedback('recommend-status','再核對 29℃ 和 34℃ 時的預測用水量。A 方案每升高 1℃ 增加 6 公升。');
    return;
  }
  if (Number(sheet.stock)<=expectedPrediction) {
    feedback('recommend-status','這次任務要預留備用水。請填入高於 29℃ 預測值的備水量，再說明預留理由。');
    return;
  }
  sheet.reason = sheet.reason.trim();
  sheet.confidence = sheet.confidence.trim();
  if (!sheet.reason || !sheet.confidence) {
    feedback('recommend-status','請補上選擇預測方案、備水理由和你對 34℃ 預測的判斷。');
    return;
  }
  state.sheet = sheet;
  const saved = save();
  showSheet(sheet);
  feedback('recommend-status',saved?'建議單已保存在這個瀏覽器。':'建議單已顯示。此瀏覽器無法保存，請先複製你的建議。',true);
  unlock('trust','trust');
  updateSteps();
});
trust.addEventListener('submit',event=>{
  event.preventDefault();
  const {choice,evidence} = Object.fromEntries(new FormData(trust));
  if(choice!=='29') {
    feedback('trust-status','先想想，哪個溫度在過往 20–30℃ 的記錄範圍內？');
    return;
  }
  if(!evidence.trim()) {
    feedback('trust-status','請寫下一項作決定前還想查的資料。');
    return;
  }
  state.reflection = evidence.trim();
  save();
  try { localStorage.setItem(finishKey,'passed'); } catch {}
  feedback('trust-status','完成了。29℃ 在過往記錄的範圍內，比 34℃ 的預測更有把握。真正備水前，還可以查參賽人數、比賽時長和較熱日子的用水量。',true);
  get('finish-actions').hidden = false;
  updateSteps();
});
if (state.compared) {
  compare.elements.a.value = meanA;
  compare.elements.b.value = meanB;
  compare.elements.line.value = 'A';
  unlock('validation','validation');
}
if (state.validated) {
  validate.elements.prediction.value = heldPrediction;
  validate.elements.error.value = Math.abs(residual);
  unlock('recommend','recommend');
}
if (state.sheet && typeof state.sheet.reason==='string' && typeof state.sheet.confidence==='string') {
  for (const field of ['inside','outside','stock','reason','confidence']) recommend.elements[field].value = state.sheet[field];
  showSheet(state.sheet);
  unlock('trust','trust');
}
if (state.reflection) {
  trust.elements.choice.value = '29';
  trust.elements.evidence.value = state.reflection;
  feedback('trust-status','已完成課程。你可以再看看自己寫下的資料。',true);
  get('finish-actions').hidden = false;
}

const intro = get('sports-intro');
const beats = [
  ['','操場準備好了。運動會快開始，籌備組負責讓每位參賽者都有足夠的水。'],
  ['29℃','今年預計 29℃。水準備得太少可能不夠，準備得太多又難搬運。我們有什麼依據？'],
  ['','我們找到了往年七場運動會的氣溫和用水記錄。你能用這些資料找出較接近實際的預測方案嗎？'],
  ['34℃？','還有一場記錄先保留驗證。如果氣溫升到 34℃，你還會用同一種預測來做決定嗎？']
];
let beat = 0;
for (const [temperature,actual] of sportsRecords) {
  const card = document.createElement('li');
  const label = document.createElement('strong');
  const amount = document.createElement('span');
  label.textContent = temperature+'℃';
  amount.textContent = actual+' 公升';
  card.append(label,amount);
  get('intro-tickets').append(card);
}
function showBeat(index) {
  beat = index;
  const [prop,caption] = beats[index];
  get('intro-scene').dataset.beat = String(index);
  get('intro-prop').textContent = prop;
  get('intro-prop').hidden = !prop;
  get('intro-caption').textContent = caption;
  get('intro-tickets').hidden = index!==2;
  get('intro-progress').textContent = '第 '+(index+1)+' 幕 / 共 '+beats.length+' 幕';
  get('next-intro').hidden = index===beats.length-1;
  get('intro-actions').hidden = index!==beats.length-1;
  if (index===beats.length-1) get('enter-prediction').focus();
}
function playIntro() {
  intro.showModal();
  showBeat(0);
}
function closeIntro() {
  intro.close();
  showStep('observe',true);
}
get('open-intro').addEventListener('click',playIntro);
get('skip-intro').addEventListener('click',()=>{
  intro.close();
  showStep(state.step,true);
});
get('enter-prediction').addEventListener('click',closeIntro);
get('next-intro').addEventListener('click',()=>showBeat(beat+1));
get('replay-intro').addEventListener('click',()=>{
  showBeat(0);
  get('next-intro').focus();
});
const requestedStep = location.hash.slice(1) || state.step;
const initialStep = requestedStep==='formulas' ? 'trust' : requestedStep;
showStep(initialStep);
if (!location.hash) playIntro();
