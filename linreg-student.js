const byId = id=>document.getElementById(id);
const initialLine = [41,41];
const stored = classroomJson(storageKeys.lesson,{});
const stages = [...document.querySelectorAll('[data-stage]')];
const steps = [...document.querySelectorAll('.step')];
const readingStep = 4;
const reviewStep = 5;
const state = {
  seen:new Set(Array.isArray(stored.seen)?stored.seen.filter(i=>Number.isInteger(i)&&i>=0&&i<7):[]),
  done:Array.from({length:stages.length},(_,i)=>stored.done?.[i]===true),
  step:Number.isInteger(stored.step)&&stored.step>=0&&stored.step<stages.length?stored.step:0,
  line:validLine(stored.line)?stored.line:[...initialLine],
  best:validLine(stored.best)?stored.best:null,
  firstGuess:[45,65,90].includes(stored.firstGuess)?stored.firstGuess:null,
  finalStock:[45,65,90].includes(stored.finalStock)?stored.finalStock:null,
  courseFinished:classroomRead(storageKeys.passed)==='passed'
};
const fitChart = byId('fit-chart');
const fitInputs = [byId('fit-left'),byId('fit-right')];
const stockTemp = byId('stock-temp');
const dataGraph = byId('data-chart');
let selectedDay = -1;
let viewedLine = 'A';
const checkedLines = new Set(['A']);
let stockChoice = null;
let openingGuess = null;
let drag = null;
function validLine(line){
  return Array.isArray(line)&&line.length===2&&line.every(value=>Number.isFinite(value)&&value>=12&&value<=74);
}
function save(){
  classroomWrite(storageKeys.lesson,JSON.stringify({seen:[...state.seen],done:state.done,step:state.step,line:state.line,best:state.best,firstGuess:state.firstGuess,finalStock:state.finalStock}));
}
function number(value){return Number(value.toFixed(1)).toLocaleString('zh-TW')}
function status(id,message,success=false){
  const el=byId(id);
  el.textContent=message;
  el.hidden=false;
  el.dataset.success=String(success);
}
function updateProgress(){
  steps.forEach((button,i)=>{
    button.dataset.done=String(state.done[i]);
    if(i===state.step)button.setAttribute('aria-current','step');
    else button.removeAttribute('aria-current');
  });
  ['data','fit','compare','stock','reading'].forEach((key,i)=>{byId('next-from-'+key).hidden=!state.done[i]});
  const finished=state.done.every(Boolean);
  if(finished){
    state.courseFinished=true;
    classroomWrite(storageKeys.passed,'passed');
  }
  byId('finish').hidden=!finished||state.step!==reviewStep;
  byId('complete-review').hidden=finished;
  if(state.done[readingStep]){
    status('reading-note','約 19 頁。25 分鐘在 20 和 30 分鐘的中間，所以可以用 15 和 23 頁的中間值來估計。',true);
    for(const option of document.querySelectorAll('[data-reading-answer]'))option.disabled=true;
  }
  if(finished && state.finalStock!==null){
    byId('shop-results').hidden=false;
    byId('result-first').textContent=state.firstGuess===null?'未記錄':state.firstGuess+' 杯';
    byId('result-stock').textContent=state.finalStock+' 杯';
    byId('result-actual').textContent=stockDay.actual+' 杯';
    const reflection=byId('shop-reflection');
    reflection.hidden=false;
    reflection.textContent=state.firstGuess===state.finalStock
      ?'你保留了原來的猜測。哪條證據讓你對它更有把握？'
      :state.firstGuess===null?'哪條證據幫你決定備貨量？':'看完數據後，你改了備貨量。哪條證據讓你改變了主意？';
  }
  if(state.courseFinished)byId('back-course').href='./DeepLearning101-桌面三页预览.html?courseResult=linreg#courses';
}
function showStep(index,focus=false){
  byId('opening').hidden=true;
  byId('shop-steps').hidden=false;
  state.step=index;
  stages.forEach((panel,i)=>{panel.hidden=i!==index});
  if(index===3)renderStock();
  updateProgress();
  save();
  if(focus)byId('step-title-'+index).focus();
}
function complete(index){
  state.done[index]=true;
  updateProgress();
  save();
}

const chart = {left:62,right:548,top:32,bottom:262};
const px = temperature=>chart.left+(temperature-16)*(chart.right-chart.left)/16;
const py = cups=>chart.bottom-cups*(chart.bottom-chart.top)/80;
const cupsAt = pixel=>80*(chart.bottom-pixel)/(chart.bottom-chart.top);
function lineSvg(x1,y1,x2,y2,klass,attributes=''){
  return `<line class="${klass}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${attributes}/>`;
}
function graphFrame(){
  const temps=[16,18,20,22,24,26,28,30,32];
  const cups=[0,20,40,60,80];
  return cups.map(y=>lineSvg(chart.left,py(y),chart.right,py(y),'grid')+`<text x="54" y="${py(y)+4}" text-anchor="end">${y}</text>`).join('')
    +temps.map(x=>lineSvg(px(x),chart.top,px(x),chart.bottom,'grid')+`<text x="${px(x)}" y="282" text-anchor="middle">${x}°</text>`).join('')
    +lineSvg(chart.left,chart.top,chart.left,chart.bottom,'axis')
    +lineSvg(chart.left,chart.bottom,chart.right,chart.bottom,'axis')
    +'<text x="62" y="21">賣出（杯）</text><text x="548" y="305" text-anchor="end">氣溫（℃）</text>';
}
const frameSvg=graphFrame();
function plotPoints(interactive=false){
  return iceCreamDays.map(([x,y],i)=>{
    const circle=`<circle cx="${px(x)}" cy="${py(y)}" r="${interactive?8:6}" class="dot" data-active="${interactive&&selectedDay===i}"/>`;
    return interactive?`<g class="pick-dot" data-point="${i}"><title>${x}℃，賣了 ${y} 杯</title><circle cx="${px(x)}" cy="${py(y)}" r="16" fill="transparent"/>${circle}</g>`:circle;
  }).join('');
}
function plotLine(line,residual=false,editable=false){
  const measure=residual?iceCreamDays.map(([x,y])=>lineSvg(px(x),py(y),px(x),py(predictCups(line,x)),'residual')).join(''):'';
  const start=editable?18:16,end=editable?30:32;
  const visible=lineSvg(px(start),py(predictCups(line,start)),px(end),py(predictCups(line,end)),'prediction');
  if(!editable)return measure+visible;
  return measure+visible+lineSvg(px(18),py(line[0]),px(30),py(line[1]),'','stroke="transparent" stroke-width="24" data-drag="line" pointer-events="stroke"')
    +line.map((value,i)=>`<circle class="handle" r="12" cx="${px(i===0?18:30)}" cy="${py(value)}" data-drag="${i}"/>`).join('');
}
function renderData(){
  dataGraph.innerHTML=frameSvg+plotPoints(true);
  for(const button of byId('day-buttons').children){
    const index=Number(button.dataset.day);
    button.dataset.seen=String(state.seen.has(index));
    button.setAttribute('aria-pressed',String(selectedDay===index));
  }
}
function viewDay(index){
  const [temperature,cups]=iceCreamDays[index];
  selectedDay=index;
  state.seen.add(index);
  status('day-note',`${temperature}℃，賣了 ${cups} 杯。已看 ${state.seen.size} / 7 天。`);
  renderData();
  save();
}
function renderFit(){
  fitChart.innerHTML=frameSvg+plotLine(state.line,true,true)+plotPoints();
  fitInputs.forEach((input,i)=>{input.value=state.line[i]});
  const error=averageDistance(state.line);
  byId('fit-metric').textContent=`平均猜錯約 ${number(error)} 杯`;
  return error;
}
function frameY(event){
  const matrix=fitChart.getScreenCTM();
  if(!matrix)return chart.bottom;
  return new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse()).y;
}
function changeLine(line){
  state.line=line;
  const error=renderFit();
  if(!state.best || error<averageDistance(state.best))state.best=[...line];
  status('fit-note',error<=3?'太棒了！這條線很會預測。':error<=7?'不錯！你的線更貼近這些點了。':'這條線有點偏離大家啦，再調一調。',error<=3);
}
function renderCompare(){
  const line=sampleLines[viewedLine];
  byId('compare-chart').innerHTML=frameSvg+plotLine(line,true)+plotPoints();
  byId('compare-metric').textContent=`線 ${viewedLine} 平均猜錯約 ${number(averageDistance(line))} 杯`;
  for(const button of document.querySelectorAll('[data-line]'))button.setAttribute('aria-pressed',String(button.dataset.line===viewedLine));
}
function renderStock(){
  const line=state.done[1]&&state.best?state.best:sampleLines.B;
  const temp=stockTemp.valueAsNumber;
  if(!Number.isFinite(temp)||temp<18||temp>32){
    byId('stock-metric').textContent='請輸入 18 到 32 之間的氣溫。';
    return;
  }
  const amount=Math.round(predictCups(line,temp));
  byId('stock-metric').textContent=`預測 ${temp}℃ 約賣 ${amount} 杯`;
  byId('stock-chart').innerHTML=frameSvg+plotLine(line)+plotPoints()
    +lineSvg(px(temp),chart.bottom,px(temp),py(amount),'guide-line')
    +lineSvg(chart.left,py(amount),px(temp),py(amount),'guide-line')
    +`<circle cx="${px(temp)}" cy="${py(amount)}" r="8" fill="#27a17c" stroke="#fff" stroke-width="2"/>`;
}

iceCreamDays.forEach(([temperature],i)=>{
  const button=document.createElement('button');
  button.type='button';
  button.className='plain point-btn';
  button.dataset.day=i;
  button.textContent=temperature+'℃';
  byId('day-buttons').append(button);
});
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-first-guess],[data-step],[data-day],[data-point],[data-line],[data-vote],[data-stock]');
  if(!button)return;
  const {firstGuess,step,day,point,line,vote,stock}=button.dataset;
  if(firstGuess!==undefined){
    openingGuess=Number(firstGuess);
    for(const option of document.querySelectorAll('[data-first-guess]'))option.setAttribute('aria-pressed',String(option===button));
    byId('open-records').disabled=false;
    return;
  }
  if(step!==undefined)showStep(Number(step),true);
  if(day!==undefined||point!==undefined)viewDay(Number(day??point));
  if(line){
    viewedLine=line;
    checkedLines.add(line);
    renderCompare();
  }
  if(vote){
    if(checkedLines.size<2){status('vote-note','先切換一下線 A 和線 B，比較後再選。');return}
    if(vote==='B'){
      status('vote-note','選對了！線 B 整體更貼近，所以更適合預測。',true);
      complete(2);
    }else status('vote-note','看看兩條線的平均猜錯距離，哪個數字更小？再試一次。');
  }
  if(stock){
    stockChoice=Number(stock);
    for(const option of document.querySelectorAll('[data-stock]'))option.setAttribute('aria-pressed',String(option===button));
  }
});
byId('open-records').addEventListener('click',()=>{
  if(openingGuess===null)return;
  state.firstGuess=openingGuess;
  showStep(0,true);
});
byId('find-trend').addEventListener('click',()=>{
  if(state.seen.size<3){
    status('trend-note',`再點開 ${3-state.seen.size} 個不同的點，就來看看規律。`);
    return;
  }
  status('trend-note','你發現了嗎？天氣越熱，銷量整體越高。',true);
  complete(0);
});
fitInputs.forEach((input,i)=>input.addEventListener('input',()=>{
  const line=[...state.line];line[i]=input.valueAsNumber;changeLine(line);save();
}));
fitChart.addEventListener('pointerdown',event=>{
  const handle=event.target.closest('[data-drag]');
  if(!handle||drag)return;
  event.preventDefault();
  drag={id:event.pointerId,part:handle.dataset.drag,origin:cupsAt(frameY(event)),line:[...state.line]};
  fitChart.setPointerCapture(event.pointerId);
});
fitChart.addEventListener('pointermove',event=>{
  if(drag?.id!==event.pointerId)return;
  const delta=Math.round(cupsAt(frameY(event))-drag.origin);
  const line=[...drag.line];
  if(drag.part==='line'){
    const move=Math.max(12-Math.min(...line),Math.min(74-Math.max(...line),delta));
    changeLine(line.map(value=>value+move));
  }else{
    const i=Number(drag.part);
    line[i]=Math.min(74,Math.max(12,line[i]+delta));
    changeLine(line);
  }
});
for(const kind of ['lostpointercapture','pointerup','pointercancel']){
  fitChart.addEventListener(kind,event=>{if(drag?.id===event.pointerId){drag=null;save()}});
}
byId('reset-fit').addEventListener('click',()=>{changeLine([...initialLine]);save()});
byId('check-fit').addEventListener('click',()=>{
  if(averageDistance(state.line)<=3){
    status('fit-note','過關啦！你找到了很會猜的線。',true);
    complete(1);
  }else status('fit-note','再挪一挪！讓這條線平均猜錯不超過 3 杯。');
});
stockTemp.addEventListener('input',renderStock);
byId('submit-stock').addEventListener('click',()=>{
  if(stockChoice===null){status('stock-note','先選一個備貨量，再提交答案。');return}
  stockTemp.value=stockDay.temperature;
  renderStock();
  if(stockChoice<stockDay.actual){status('stock-note',`模擬營業結果：賣出了 ${stockDay.actual} 杯。準備 ${stockChoice} 杯可能不夠賣。`);return}
  if(stockChoice>stockDay.actual+6){status('stock-note',`模擬營業結果：賣出了 ${stockDay.actual} 杯。準備 ${stockChoice} 杯可能會剩下不少。`);return}
  status('stock-note',`好主意！模擬營業結果是 ${stockDay.actual} 杯，準備 ${stockChoice} 杯很合適。`,true);
  state.finalStock=stockChoice;
  complete(3);
});

for(const option of document.querySelectorAll('[data-reading-answer]')){
  option.addEventListener('click',()=>{
    if(option.dataset.readingAnswer==='19'){
      complete(readingStep);
      byId('next-from-reading').focus();
    }
    else status('reading-note','再試一次。看看 20 分鐘和 30 分鐘分別讀了幾頁，估計這兩個頁數中間的值。');
  });
}
byId('complete-review').addEventListener('click',()=>{
  const unfinished = state.done.slice(0,reviewStep).findIndex(done=>!done);
  if(unfinished!==-1){
    status('review-note','請先完成前面的挑戰，再回來通關。');
    return;
  }
  byId('review-note').hidden=true;
  complete(reviewStep);
  byId('finish-title').focus();
});

classroomWrite(storageKeys.started,'yes');
renderData();
renderFit();
renderCompare();
renderStock();
const linkedStep = location.hash.match(/^#step-([1-6])$/);
const resumeStep = state.done[3] && !state.done[readingStep] && state.step===3 ? readingStep : state.step;
if(!linkedStep && state.firstGuess===null && !state.seen.size && !state.done.some(Boolean) && !state.step){
  byId('opening').hidden=false;
  byId('shop-steps').hidden=true;
  stages.forEach(panel=>{panel.hidden=true});
}else showStep(linkedStep ? Number(linkedStep[1])-1 : resumeStep);

const intro = byId('shop-intro');
const introBeats = [
  {prop:'', text:'歡迎來到我的冰淇淋店！每天開門前，我都要決定準備多少杯冰淇淋。'},
  {prop:'？', text:'天氣預報說明天有 30℃。備少了可能不夠賣，備多了又會浪費。唉，到底該備多少杯呢？'},
  {prop:'', text:'先進店看看吧。我把過去 7 天的氣溫和賣出的杯數記在了小票上。每一張，都是一天的記錄。'},
  {prop:'', text:'你們能用這些記錄幫我預測一下嗎？我想知道，明天 30℃，店裡該準備多少杯冰淇淋。'}
];
byId('intro-tickets').innerHTML=iceCreamDays.map(([temperature,cups],i)=>`<li style="--ticket-delay:${i*210}ms"><small>第 ${i+1} 天</small><strong>${temperature}℃</strong><span>${cups} 杯</span></li>`).join('');
let currentIntroBeat = 0;
function showIntroBeat(index){
  const beat=introBeats[index];
  byId('intro-scene').dataset.beat=String(index);
  byId('intro-prop').textContent=beat.prop;
  byId('intro-prop').hidden=!beat.prop;
  byId('intro-tickets').hidden=index<2;
  byId('intro-caption').textContent=beat.text;
}
function playIntro(index=0){
  currentIntroBeat=index;
  if(!intro.open)intro.showModal();
  showIntroBeat(index);
  const last=index===introBeats.length-1;
  byId('intro-progress').textContent=`第 ${index+1} 幕 / 共 ${introBeats.length} 幕`;
  byId('skip-intro').hidden=last;
  byId('next-intro').hidden=last;
  byId('intro-actions').hidden=!last;
  if(last)byId('enter-prediction').focus();
  else byId('next-intro').focus();
}
byId('next-intro').addEventListener('click',()=>playIntro(Math.min(currentIntroBeat+1,introBeats.length-1)));
byId('skip-intro').addEventListener('click',()=>playIntro(introBeats.length-1));
byId('replay-intro').addEventListener('click',()=>playIntro());
byId('enter-prediction').addEventListener('click',()=>intro.close());
intro.addEventListener('close',()=>{
  if(!byId('opening').hidden)document.querySelector('[data-first-guess]').focus();
  else byId('step-title-'+state.step).focus();
});
if(!linkedStep)playIntro();
