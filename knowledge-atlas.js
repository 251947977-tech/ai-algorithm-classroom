'use strict';

// Positions are percentages of the wide map. Narrow screens use a vertical path.
const atlasClusters = {
  linreg: {
    centre:[19,27],
    idea:{at:[7,13], mark:'x, y', zh:'歷史記錄', en:'Past records'},
    task:{at:[30,8], mark:'°C', zh:'雪糕店備貨', en:'Stock the shop'}
  },
  loss: {
    centre:[51,19],
    idea:{at:[43,5], mark:'|Δ|', zh:'預測誤差', en:'Prediction error'},
    task:{at:[64,8], mark:'↔', zh:'比較兩條線', en:'Compare two lines'}
  },
  gd: {
    centre:[78,38],
    idea:{at:[79,13], mark:'↘', zh:'下降方向', en:'Downhill direction'},
    task:{at:[92,29], mark:'↻', zh:'逐次修正', en:'Revise each guess'}
  },
  lr: {
    centre:[80,76],
    idea:{at:[91,57], mark:'η', zh:'調整幅度', en:'Step size'},
    task:{at:[92,89], mark:'±', zh:'試大步與小步', en:'Try two step sizes'}
  },
  overfit: {
    centre:[44,66],
    idea:{at:[31,47], mark:'?', zh:'未見過的數據', en:'Unseen data'},
    task:{at:[54,85], mark:'✓', zh:'用新記錄檢驗', en:'Test a new record'}
  },
  l2: {
    centre:[18,79],
    idea:{at:[8,57], mark:'w²', zh:'特徵權重', en:'Feature weights'},
    task:{at:[7,91], mark:'≈', zh:'減少單一線索的影響', en:'Limit one clue’s influence'}
  }
};

const atlasLinks = [
  {from:'linreg', to:'loss', bend:[35,18], zh:'檢查預測', en:'Check predictions'},
  {from:'loss', to:'gd', bend:[70,19], zh:'根據誤差改進', en:'Learn from errors'},
  {from:'gd', to:'lr', bend:[65,58], zh:'決定步幅', en:'Set the step size'},
  {from:'lr', to:'overfit', bend:[62,64], zh:'檢驗學習成果', en:'Test learning'},
  {from:'l2', to:'overfit', bend:[31,65], zh:'改善泛化', en:'Improve generalisation'},
  {from:'linreg', to:'overfit', bend:[53,28], outer:true, zh:'用新資料驗證', en:'Test on new data'}
];

function atlasPosition(wide, narrow) {
  return `style="--x:${wide[0]}%;--y:${wide[1]}%;--mobile-x:${narrow[0]}%;--mobile-y:${narrow[1]}%"`;
}

function knowledgeAtlas(lessons, {completed, started, next, count}, upperGrade) {
  const positions = new Map();
  const wideLines = [];
  const narrowLines = [];
  const clusters = lessons.map((lesson,index) => {
    const cluster = atlasClusters[lesson.slug];
    const mobileY = 7 + index * 16.5;
    const onLeft = index % 2 === 0;
    const mobileCentre = [onLeft ? 28 : 72,mobileY];
    positions.set(lesson.slug,{wide:cluster.centre,narrow:mobileCentre,name:lesson.name});
    const status = completed[index] ? '已點亮' : index === next ? (started ? '學習中' : '下一站') : '規劃中';
    const leaves = ['idea','task'].map((type,leafIndex) => {
      const leaf = upperGrade && lesson.slug === 'linreg' && type === 'task'
        ? {...cluster.task, zh:'運動會備水', en:'Plan water supplies'} : cluster[type];
      const mobileLeaf = [onLeft ? 76 : 24,mobileY + (leafIndex === 0 ? -3.8 : 3.5)];
      const spoke = (a,b) => `<line class="atlas-${type}" x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}"/>`;
      wideLines.push(spoke(cluster.centre,leaf.at));
      narrowLines.push(spoke(mobileCentre,mobileLeaf));
      return `<span class="atlas-leaf atlas-${type}" ${atlasPosition(leaf.at,mobileLeaf)}>
        <span class="atlas-symbol" aria-hidden="true">${leaf.mark}</span>
        <span class="atlas-leaf-name" data-en="${leaf.en}">${leaf.zh}</span></span>`;
    }).join('');
    return `<div role="group" aria-labelledby="atlas-name-${lesson.slug}">
      <button class="station atlas-hub" type="button" data-lesson="${index}" data-next="${index===next}" data-complete="${completed[index]}" ${atlasPosition(cluster.centre,mobileCentre)}>
        <span class="atlas-orb" aria-hidden="true"><span class="clay-icon icon-${lesson.slug}"></span></span>
        <span class="atlas-caption"><strong id="atlas-name-${lesson.slug}">${lesson.name}</strong><small>${status}</small></span>
      </button>${leaves}</div>`;
  }).join('');

  const labels = atlasLinks.map(link => {
    const a = positions.get(link.from), b = positions.get(link.to);
    const [cx,cy] = link.bend;
    wideLines.push(`<path class="atlas-course-line" d="M ${a.wide} Q ${cx},${cy} ${b.wide}"/>`);
    const narrowPath = link.outer
      ? `M ${a.narrow} Q 4,${a.narrow[1]} 4,${a.narrow[1]+7} V ${b.narrow[1]-7} Q 4,${b.narrow[1]} ${b.narrow}`
      : `M ${a.narrow} L ${b.narrow}`;
    narrowLines.push(`<path class="atlas-course-line" d="${narrowPath}"/>`);
    const wideMid = [(a.wide[0]+2*cx+b.wide[0])/4,(a.wide[1]+2*cy+b.wide[1])/4];
    const narrowMid = [link.outer ? 4 : (a.narrow[0]+b.narrow[0])/2,(a.narrow[1]+b.narrow[1])/2];
    return `<span class="atlas-relation${link.outer ? ' atlas-outer' : ''}" ${atlasPosition(wideMid,narrowMid)}>
      <span class="atlas-sr">${a.name}</span><span data-en="${link.en}">${link.zh}</span><span class="atlas-sr">${b.name}</span></span>`;
  }).join('');

  return `<section class="knowledge-atlas" aria-labelledby="atlas-heading">
    <header class="atlas-header">
      <div><h2 id="atlas-heading">我的知識地圖</h2>
        <p data-en="Select a course icon to explore its guiding question.">點選課程圖示，看看這門課要探究甚麼。</p></div>
      <p class="map-count">已點亮 ${count} / ${lessons.length} 站</p>
    </header>
    <ul class="atlas-key">
      <li class="key-course" data-en="Course">課程</li>
      <li class="key-idea" data-en="Key concept">核心概念</li>
      <li class="key-task" data-en="Learning activity">學習活動</li>
      <li class="key-link" data-en="Course connection">課程關聯</li>
    </ul>
    <div class="atlas-field">
      <svg class="atlas-wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <g class="atlas-wide">${wideLines.join('')}</g><g class="atlas-narrow">${narrowLines.join('')}</g>
      </svg>
      ${labels}${clusters}
    </div>
  </section>`;
}
