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
const stepLinks = [...document.querySelectorAll('.sports-steps a')];
const stages = stepLinks.map(link=>get(link.hash.slice(1)));
const header = document.querySelector('.platform-header');
function updateSteps() {
  const done = [state.observed || state.compared,state.compared,state.validated,state.sheet,state.reflection];
  stepLinks.forEach((link,index)=>{ link.dataset.done = String(Boolean(done[index])); });
  get('validation-record').hidden = !state.compared;
  for(const [form,note,ready] of [
    [validate,'validation-locked',state.compared],
    [recommend,'recommend-locked',state.validated],
    [trust,'trust-locked',state.sheet]
  ]) {
    form.querySelector('button').disabled = !ready;
    get(note).hidden = Boolean(ready);
  }
}
function focusStep(id) {
  const stage = stages.find(section=>section.id===id) || stages[0];
  stage.querySelector('h2').focus({preventScroll:true});
  stage.scrollIntoView({block:'start'});
}
function trackReadingPosition() {
  if(intro.open) return;
  const boundary = header.offsetHeight + 16;
  let current = stages[0];
  for(const stage of stages) {
    if(stage.getBoundingClientRect().top <= boundary) current = stage;
  }
  if(Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) current = stages.at(-1);
  for(const link of stepLinks) {
    if(link.hash === '#'+current.id) link.setAttribute('aria-current','step');
    else link.removeAttribute('aria-current');
  }
  if(current.id !== state.step) {
    state.step = current.id;
    save();
  }
}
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
  updateSteps();
});
validate.addEventListener('submit',event=>{
  event.preventDefault();
  if (!state.compared) return;
  if (Number(validate.elements.prediction.value)!==heldPrediction || Number(validate.elements.error.value)!==Math.abs(residual)) {
    feedback('validate-status','試試取 26℃ 和 28℃ 預測值的中間值，再比較和實際的 151 公升差多少。');
    return;
  }
  state.validated = true;
  save();
  feedback('validate-status','正確。這場少估了 9 公升，比過往記錄中的平均差距大。',true);
  updateSteps();
});
recommend.addEventListener('submit',event=>{
  event.preventDefault();
  if (!state.validated) return;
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
  updateSteps();
});
trust.addEventListener('submit',event=>{
  event.preventDefault();
  if (!state.sheet) return;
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
}
if (state.validated) {
  validate.elements.prediction.value = heldPrediction;
  validate.elements.error.value = Math.abs(residual);
}
if (state.sheet && typeof state.sheet.reason==='string' && typeof state.sheet.confidence==='string') {
  for (const field of ['inside','outside','stock','reason','confidence']) recommend.elements[field].value = state.sheet[field];
  showSheet(state.sheet);
}
if (state.reflection) {
  trust.elements.choice.value = '29';
  trust.elements.evidence.value = state.reflection;
  feedback('trust-status','已完成課程。你可以再看看自己寫下的資料。',true);
  get('finish-actions').hidden = false;
}

const intro = get('sports-intro');
{
  const {expected, hot} = sportsForecast;
  const runner = ['小跑手', 'Runner'];
  const helper = ['籌備組機器人', 'Sports Day robot'];
  const lines = [
    [0, runner, '最後一圈了，大家加油！', 'Last lap! Come on, everyone!'],
    [2.47, runner, '衝過終點啦！', 'We made it across the finish line!'],
    [3.9, runner, '呼，好渴呀！可以給我一瓶水嗎？', 'Whew, I’m thirsty! Can I have some water?'],
    [5.99, helper, '接好！先喝口水，休息一下。', 'Here you go! Have a drink and take a break.'],
    [8.66, runner, '明天全校都來比賽，這些水夠嗎？', 'Will we have enough water for the whole school tomorrow?'],
    [10.95, helper, '天氣預報說，明天運動會有 ' + expected + '°C。', 'The forecast for Sports Day is ' + expected + '°C.'],
    [13.38, helper, '帶少了不夠喝，帶多了又很難搬。', 'Too little and we’ll run out. Too much and it’s hard to carry.'],
    [15.91, helper, '如果升到 ' + hot + '°C，還能照原計畫備水嗎？', 'What if it reaches ' + hot + '°C? Would the same plan still work?'],
    [18.84, helper, '我找到了往年七場運動會的用水記錄。', 'Here are the water records from seven past sports days.'],
    [21.64, runner, '咦？同樣是 24°C，用水量卻不同！', 'Look! Two days at 24°C used different amounts of water!'],
    [24.64, helper, '你能用這些記錄，估一估明天要準備多少公升水嗎？', 'Can you use these records to estimate how many litres we need tomorrow?']
  ];
  mountLessonStory({
    dialog: 'sports-intro', scenes: [0, 10.95, 18.84, 29], lines, guest: runner,
    chapterNames: [['跑到補水站', 'At the water station'], ['運動會天氣預報', 'Sports Day forecast'], ['往年用水記錄', 'Past water use']],
    openOnLoad: !location.hash,
    onEnter: () => focusStep('observe')
  });
}
updateSteps();
new ResizeObserver(()=>{
  document.documentElement.style.setProperty('--sports-header-height',header.offsetHeight+'px');
  trackReadingPosition();
}).observe(header);
window.addEventListener('scroll',trackReadingPosition,{passive:true});
function followLegacyLink() {
  if(location.hash === '#formulas') focusStep('trust');
}
window.addEventListener('hashchange',followLegacyLink);
window.addEventListener('load',followLegacyLink);
