const upperGrade = document.body.dataset.grade === '56';
const phases = upperGrade ? [
  {name:'觀察數據', minutes:7, goal:'從散點看出趨勢，辨認用水量的其他影響因素。', script:'同樣是 24℃，為什麼兩場運動會會用掉不同的水量？', activity:'先投屏播放開場動畫，接著請學生比較兩場 24℃ 的記錄，提出參賽人數與比賽時長等因素。', anchor:'observe', intro:true},
  {name:'比較預測線', minutes:10, goal:'用同一組資料計算兩條線的平均絕對誤差。', script:'你選哪條線？請用兩個誤差數字說服籌備組。', activity:'先請各組目測，再用七筆預測值核算 MAE。A 線約 2.4 公升，B 線約 6.4 公升。', anchor:'compare'},
  {name:'驗證預測', minutes:7, goal:'用一場未參與選線的記錄測試模型。', script:'對這場 27℃ 的運動會，A 線預測的水量和實際用水差多少？', activity:'完成選線後才揭曉記錄。請各組比較 9 公升與先前 2.4 公升的平均誤差。', anchor:'validate'},
  {name:'提交備水建議單', minutes:10, goal:'把模型預測和實際備水決定說清楚。', script:'29℃ 應準備多少水？如果升到 34℃，你會信這個數字到什麼程度？', activity:'請學生提交預測、備水量、預留理由及對外插的判斷，並互相檢查理由。', anchor:'recommend'},
  {name:'公式學習', minutes:6, goal:'用專業符號表達斜率、截距、殘差與 MAE。', script:'A 線的 6 代表什麼？為什麼 27℃ 的殘差是負數？', activity:'從建議單的計算回推 ŷ = kx + b 與 MAE 公式，最後比較 MAE 與最小二乘法的評估方式。', anchor:'formulas'}
] : [
  {name:'情境導入', minutes:3, goal:'建立“要用數據幫店長做決定”的任務。', script:'同學們，今天我們要開一家冰淇淋店。店長有一個問題：明天天氣很熱，我該準備多少杯冰淇淋？數據能幫我們嗎？', activity:'先投屏播放冰淇淋店開場，按「下一步」帶學生看完四幕。請學生說說店長為什麼需要預測。', projection:'intro'},
  {name:'猜猜賣多少', minutes:5, goal:'先憑直覺預測，再比較大家的答案。', script:'如果氣溫是 20℃、25℃ 或 30℃，你猜店裡各會賣多少杯？', activity:'讓學生各自寫下三次猜測，請兩位學生說明理由，再進入真實數據。'},
  {name:'數據點的秘密', minutes:6, goal:'能把一個圓點讀成一天的氣溫和銷量。', script:'這裡有 7 天的記錄。橫著看是氣溫，豎著看是銷量。點不會說話，但放在一起，好像在告訴我們一個秘密。', activity:'接著投屏課件中的「看看數據」，帶學生做「點點的秘密」。請學生解釋為什麼“整體更高”比“每個點都更高”更準確。'},
  {name:'拉線大挑戰', minutes:10, goal:'用手調整預測線，理解整體貼近和豎直距離。', script:'現在請你們當預測線設計師。線可以上下移動，也可以變斜。每一條小豎線，都是這條線猜錯的距離。我們要找一條讓整體猜錯最少的線。', activity:'先試拖整條線，再拖兩端。問：你的線只穿過一個點，就一定更合適嗎？記錄各組最佳誤差。', studentStep:1},
  {name:'誤差小偵探', minutes:5, goal:'比較線 A 和線 B，說明為什麼要看整體。', script:'誤差不是罰站，而是點和線之間豎著量出來的距離。一個點猜錯很多，和很多點都猜錯一點點，我們要看整體。', activity:'先切換兩條線讓小組投票。請學生用豎線長短或平均猜錯距離解釋選擇，再公布線 B。', studentStep:2},
  {name:'預測新的一天', minutes:5, goal:'用線讀出 30℃ 的預測銷量，再權衡缺貨和浪費。', script:'線找到了，現在它要幫店長做決定。明天 30℃，你們覺得備多少杯比較合適？', activity:'請學生從橫軸 30℃ 向上找到線，再橫著讀銷量。提交前請每組說出理由。', studentStep:3},
  {name:'換個問題再試試', minutes:4, goal:'把預測方法用到另一個生活情境。', script:'閱讀 10、20、30 分鐘時，分別讀了 8、15、23 頁。讀 25 分鐘大約能讀幾頁？', activity:'請學生指出兩個變量、描述趨勢，畫線估計並說明理由。參考預測約 19 頁。', studentStep:4},
  {name:'總結與通關', minutes:2, goal:'能用自己的話解釋什麼是線性回歸。', script:'數據點能告訴我們規律。我們找一條整體最貼近這些點的直線，再用它來預測新的情況。這就是線性回歸。', activity:'邀請學生補全三句話：每個點代表……、我怎麼選預測線……、這條線能幫我……。', studentStep:5}
];
const el = id=>document.getElementById(id);
const phaseNavigation=el('phase-nav');
const phaseContent=el('phase-content');
const clock=el('phase-clock');
const toggle=el('timer-toggle');
let currentPhase=0;
let remaining=phases[0].minutes*60;
let deadline=null;
let interval=null;

function showClock(){
  const seconds=deadline===null?remaining:Math.max(0,Math.ceil((deadline-Date.now())/1000));
  clock.textContent=[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
  if(deadline!==null&&seconds===0){
    pauseClock();
    toggle.textContent='重新計時';
    el('timer-note').textContent='本環節時間到。';
  }
}
function pauseClock(){
  if(deadline!==null)remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  deadline=null;
  if(interval!==null)clearInterval(interval);
  interval=null;
}
function resetClock(){
  pauseClock();
  remaining=phases[currentPhase].minutes*60;
  el('timer-note').textContent='';
  toggle.textContent='開始計時';
  showClock();
}
function showPhase(index){
  currentPhase=index;
  for(const button of phaseNavigation.children){
    if(Number(button.dataset.phase)===index)button.setAttribute('aria-current','step');
    else button.removeAttribute('aria-current');
  }
  for(const section of phaseContent.children)section.hidden=Number(section.dataset.phaseDetails)!==index;
  el('phase-next').disabled=index===phases.length-1;
  resetClock();
}
let elapsed=0;
phaseNavigation.innerHTML=phases.map((p,i)=>`<button class="phase-btn" type="button" data-phase="${i}"><span>${i+1}. ${p.name}</span><small>${p.minutes} 分鐘</small></button>`).join('');
phaseContent.innerHTML=phases.map((p,i)=>{
  const start=elapsed;
  elapsed+=p.minutes;
  const projection=upperGrade?{href:'./线性回归-学生端-5-6年级.html'+(p.intro?'':'#'+p.anchor),label:p.intro?'投屏播放開場':'投屏打開本環節'}
    :p.projection==='intro'?{href:'./线性回归-学生端.html',label:'投屏播放開場'}
    :p.studentStep===undefined?null:{href:`./线性回归-学生端.html#step-${p.studentStep+1}`,label:'投屏打開本關'};
  const link=projection?`<div class="actions"><a class="primary" href="${projection.href}" target="_blank" rel="noopener">${projection.label}</a></div>`:'';
  return `<section class="phase-details" data-phase-details="${i}" hidden>
    <span class="tag">${start}–${elapsed} 分鐘</span><h3>${p.name}</h3>
    <p>${p.goal}</p><blockquote class="script">“${p.script}”</blockquote><p>${p.activity}</p>${link}
  </section>`;
}).join('');
phaseNavigation.addEventListener('click',event=>{
  const button=event.target.closest('[data-phase]');
  if(button)showPhase(Number(button.dataset.phase));
});
toggle.addEventListener('click',()=>{
  if(deadline!==null){
    pauseClock();
    toggle.textContent='繼續計時';
    showClock();
    return;
  }
  if(remaining===0)resetClock();
  deadline=Date.now()+remaining*1000;
  toggle.textContent='暫停計時';
  interval=setInterval(showClock,250);
  showClock();
});
el('timer-reset').addEventListener('click',resetClock);
el('phase-next').addEventListener('click',()=>showPhase(Math.min(currentPhase+1,phases.length-1)));
el('print-plan').addEventListener('click',()=>window.print());
if (upperGrade) {
  el('lesson-data').innerHTML = sportsRecords.map(([x,y]) =>
    `<tr><th scope="row">${x}</th><td>${y}</td><td>${sportsPredict('A',x)}</td><td>${sportsPredict('B',x)}</td></tr>`).join('');
  el('sample-answer').textContent = `A 線 MAE 約 ${sportsMeanAbsoluteError('A').toFixed(1)} 公升，B 線約 ${sportsMeanAbsoluteError('B').toFixed(1)} 公升。`;
} else {
el('lesson-data').innerHTML=iceCreamDays.map(([x,y],i)=>`<tr><th scope="row">第 ${i+1} 天</th><td>${x}</td><td>${y}</td></tr>`).join('');
el('sample-answer').textContent=`講解參考：線 A 平均猜錯 ${averageDistance(sampleLines.A).toFixed(1)} 杯，線 B 平均猜錯 ${averageDistance(sampleLines.B).toFixed(1)} 杯。用線 B 估計 30℃ 賣約 63 杯，模擬營業結果為 64 杯。`;
}
const groupStorageKey = upperGrade ? 'dl-teacher-linreg-groups-56-sports-v1' : storageKeys.groups;
function formatGroupError(error) { return upperGrade ? error.toFixed(1)+' 公升' : error.toFixed(1)+' 杯'; }
const savedGroups=classroomJson(groupStorageKey,{});
const groups={};
for(const [key,record] of Object.entries(savedGroups)){
  if(!/^第 [1-8] [组組]$/.test(key)||!record||!Number.isFinite(record.error)||record.error<0)continue;
  const group=key.replace('组','組');
  const previous=groups[group];
  groups[group]={error:Math.min(record.error,previous?.error??Infinity),note:record.note||previous?.note||''};
}
function displayGroups(){
  const tbody=el('group-table');
  tbody.replaceChildren();
  for(const [key,record] of Object.entries(groups).sort(([a],[b])=>a.localeCompare(b))){
    const row=document.createElement('tr');
    const values=[key,formatGroupError(record.error),record.note||'—'];
    for(const [index,text] of values.entries()){
      const cell=document.createElement('td');
      if(index===2)cell.dataset.userContent='';
      cell.textContent=text;
      row.append(cell);
    }
    tbody.append(row);
  }
}
el('group-form').addEventListener('submit',event=>{
  event.preventDefault();
  const id=el('group-id').value;
  const error=el('group-error').valueAsNumber;
  if(!Number.isFinite(error)||error<0||error>80)return;
  const best=Math.min(error,groups[id]?.error??Infinity);
  groups[id]={error:best,note:el('group-note').value.trim()||groups[id]?.note||''};
  const saved=classroomWrite(groupStorageKey,JSON.stringify(groups));
  displayGroups();
  el('group-feedback').textContent=`${id}的最佳誤差為 ${formatGroupError(best)}。${saved?'':'瀏覽器未保存到本地，重新整理後記錄會丟失。'}`;
});
showPhase(0);
displayGroups();
