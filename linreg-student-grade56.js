'use strict';
const find = id => document.getElementById(id);
const saveKey = 'dl-student-linreg-56-v1';
const passedKey = 'dl-local-linreg-56';
const answerKey = {s:'2', e:'up', m:'below'};
const predictionHeights = [.77,.64,.81,.50,.61,.40,.55,.32,.41,.20];
const steps = [...document.querySelectorAll('.steps .step')];
const sections = steps.map(link => find(link.hash.slice(1)));
const slope = find('slope');
const intercept = find('intercept');
const quiz = find('quiz');
let prediction = '';
let fitChecked = false;
let gap = 0;
let completed = false;

function mse(k, b) {
  return fitPoints.reduce((sum, [x,y]) => sum + (k*x+b-y)**2, 0) / fitPoints.length;
}
const meanX = fitPoints.reduce((sum,[x]) => sum+x,0)/fitPoints.length;
const meanY = fitPoints.reduce((sum,[,y]) => sum+y,0)/fitPoints.length;
const bestSlope = fitPoints.reduce((sum,[x,y]) => sum+(x-meanX)*(y-meanY),0)
  / fitPoints.reduce((sum,[x]) => sum+(x-meanX)**2,0);
const bestMse = mse(bestSlope, meanY-bestSlope*meanX);

function showStatus(id, message, success = false) {
  const status = find(id);
  status.textContent = message;
  status.dataset.success = String(success);
  status.hidden = !message;
}
function markStep(index, done) {
  steps[index].dataset.done = String(done);
}
function saveProgress() {
  try {
    localStorage.setItem('dl-desktop-started-56', 'yes');
    localStorage.setItem(saveKey, JSON.stringify({
      prediction, k:slope.valueAsNumber, b:intercept.valueAsNumber, fitChecked,
      answers:Object.fromEntries(new FormData(quiz))
    }));
  } catch {}
}
function applyPrediction() {
  for (const button of document.querySelectorAll('[data-guess]')) {
    button.setAttribute('aria-pressed', String(button.dataset.guess === prediction));
  }
  const predicted = Boolean(prediction);
  find('lab-locked').hidden = predicted;
  find('lab').hidden = !predicted;
  find('prediction-next').hidden = !predicted;
  markStep(0, predicted);
  if (predicted) {
    showStatus('guess-feedback', prediction === 'b'
      ? '答對了。現實數據通常分布在直線兩側。'
      : '可以繼續。現實數據有波動，散點通常分布在直線兩側。', prediction === 'b');
  }
}
function drawPlot(canvas, experiment) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {width,height} = canvas;
  const pad = 32;
  const px = x => pad + (x + 1.2) / 2.4 * (width - 2*pad);
  const py = y => height - pad - (y + 1.6) / 3.4 * (height - 2*pad);
  function line(x1,y1,x2,y2,stroke,weight=1,dash=[]) {
    ctx.beginPath();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = weight;
    ctx.setLineDash(dash);
    ctx.moveTo(x1,y1);
    ctx.lineTo(x2,y2);
    ctx.stroke();
  }
  function dot(x,y) {
    ctx.beginPath();
    ctx.arc(x,y,6,0,2*Math.PI);
    ctx.fillStyle = '#5687d3';
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#fff';
    ctx.setLineDash([]);
    ctx.stroke();
  }
  ctx.clearRect(0,0,width,height);
  for (let x = pad; x <= width-pad; x += 26) line(x,pad,x,height-pad,'#d9e7f5');
  for (let y = pad; y <= height-pad; y += 26) line(pad,y,width-pad,y,'#d9e7f5');
  if (!experiment) {
    predictionHeights.forEach((v,i) => dot(pad+24+i*(width-2*pad-48)/9,v*height));
    return;
  }
  line(pad,py(0),width-pad,py(0),'#759ac3',2);
  line(px(0),pad,px(0),height-pad,'#759ac3',2);
  const k = slope.valueAsNumber;
  const b = intercept.valueAsNumber;
  ctx.save();
  ctx.beginPath();
  ctx.rect(pad,pad,width-2*pad,height-2*pad);
  ctx.clip();
  for (const [x,y] of fitPoints) line(px(x),py(y),px(x),py(k*x+b),'#ba6637',2,[5,4]);
  line(px(-1.2),py(-1.2*k+b),px(1.2),py(1.2*k+b),'#8b63d0',4);
  for (const [x,y] of fitPoints) dot(px(x),py(y));
  ctx.restore();
  ctx.font = '18px system-ui';
  ctx.fillStyle = '#4d6483';
  ctx.fillText('x',width-pad+10,py(0)+6);
  ctx.fillText('y',px(0)-6,pad-9);
  ctx.fillText('0',px(0)-18,py(0)+19);
}
function updateFit() {
  const k = slope.valueAsNumber;
  const b = intercept.valueAsNumber;
  const error = mse(k,b);
  gap = Math.max(0,error-bestMse);
  find('slope-value').textContent = k.toFixed(2);
  find('intercept-value').textContent = b.toFixed(2);
  find('mse').textContent = error.toFixed(4);
  find('gap').textContent = gap.toFixed(4);
  find('fit-gap').textContent = prediction ? gap.toFixed(4) : '—';
  drawPlot(find('fit-chart'),true);
}
function changeFit() {
  fitChecked = false;
  markStep(1, false);
  showStatus('fit-feedback','');
  if (!completed) showStatus('challenge-result','');
  updateFit();
  saveProgress();
}
function showStage(focusHeading = false) {
  const index = Math.max(0,steps.findIndex(link => link.hash === location.hash));
  sections.forEach((section,i) => {
    section.hidden = i !== index;
    if (i === index) steps[i].setAttribute('aria-current','step');
    else steps[i].removeAttribute('aria-current');
  });
  if (index === 2) markStep(2,true);
  if (focusHeading) {
    sections[index].querySelector('h2').focus({preventScroll:true});
    sections[index].scrollIntoView({block:'nearest'});
  }
}

try {
  const saved = JSON.parse(localStorage.getItem(saveKey));
  if (saved) {
    if (['a','b','c'].includes(saved.prediction)) prediction = saved.prediction;
    if (Number.isFinite(saved.k)) slope.value = saved.k;
    if (Number.isFinite(saved.b)) intercept.value = saved.b;
    fitChecked = Boolean(saved.fitChecked);
    for (const name of Object.keys(answerKey)) {
      if (saved.answers?.[name]) quiz.elements[name].value = saved.answers[name];
    }
  }
  completed = localStorage.getItem(passedKey) === 'passed';
} catch {}
applyPrediction();
drawPlot(find('prediction-chart'),false);
updateFit();
markStep(1, fitChecked && gap < .01);
if (completed) {
  markStep(2,true);
  markStep(3,true);
  find('finish').hidden = false;
}
showStage();

for (const button of document.querySelectorAll('[data-guess]')) {
  button.addEventListener('click',() => {
    prediction = button.dataset.guess;
    applyPrediction();
    updateFit();
    saveProgress();
  });
}
for (const input of [slope,intercept]) input.addEventListener('input',changeFit);
find('reset-fit').addEventListener('click',() => {
  slope.value = 0;
  intercept.value = 0;
  changeFit();
});
find('check-fit').addEventListener('click',() => {
  if (!prediction) {
    showStatus('fit-feedback','請先做預測，再調整實驗中的直線。');
    return;
  }
  fitChecked = gap < .01;
  markStep(1,fitChecked);
  showStatus('fit-feedback',fitChecked ? '實驗達標。' : '還差一點。請將差值調到小於 0.01，再檢查。', fitChecked);
  saveProgress();
});
quiz.addEventListener('change',saveProgress);
quiz.addEventListener('submit',event => {
  event.preventDefault();
  const answers = new FormData(quiz);
  const fitPassed = Boolean(prediction) && fitChecked && gap < .01;
  const correct = Object.entries(answerKey).filter(([name,answer]) => answers.get(name)===answer).length;
  const total = correct + Number(fitPassed);
  if (total !== 4) {
    showStatus('challenge-result',fitPassed ? total+' / 4 通過。再檢查選擇題。' : total+' / 4 通過。請先完成第 1 題的擬合目標。');
    return;
  }
  completed = true;
  try { localStorage.setItem(passedKey,'passed'); } catch {}
  markStep(2,true);
  markStep(3,true);
  find('finish').hidden = false;
  showStatus('challenge-result','4 / 4 通過。你已完成線性回歸單元。',true);
  saveProgress();
});
window.addEventListener('hashchange',() => showStage(true));
