'use strict';

const courseTopics = [
  {slug:'linreg', name:'預測模型', question:'AI 怎樣用過去的記錄預測明天？'},
  {slug:'loss', name:'模型的預測評估', question:'怎樣看出哪一種預測更接近實際結果？'},
  {slug:'gd', name:'模型的訓練與優化', question:'AI 猜錯了，下一次怎樣改進？'},
  {slug:'lr', name:'模型的學習步幅', question:'每次調整多一點或少一點，AI 會學得怎樣？'},
  {slug:'overfit', name:'模型的泛化能力', question:'AI 是沒學到規律，還是只記住了舊答案？'},
  {slug:'l2', name:'模型訓練的穩定性', question:'怎樣讓 AI 不過分依賴某一條線索？'}
];

for (const prompt of document.querySelectorAll('[data-course-question]')) {
  const topic = courseTopics.find(course => course.slug === prompt.dataset.courseQuestion);
  if (topic) prompt.textContent = topic.question;
}
