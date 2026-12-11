(() => {
  const lang = new URLSearchParams(location.search).get('lang')==='en' ? 'en' : 'zh-Hant';
  document.documentElement.lang = lang;
  for(const control of document.querySelectorAll('[data-platform-lang]')){
    control.setAttribute('aria-pressed',String(control.dataset.platformLang===lang));
    control.addEventListener('click',()=>{
      if(control.dataset.platformLang===lang)return;
      const url=new URL(location.href);
      if(control.dataset.platformLang==='en')url.searchParams.set('lang','en');
      else url.searchParams.delete('lang');
      location.href=url.href;
    });
  }
  if(lang!=='en')return;

  const terms = new Map(`
AI 演算法教學平台 · 登入入口|AI Algorithms Learning Platform · Entry
登入入口|Platform entry
AI 演算法教學平台 · 登入|AI Algorithms Learning Platform · Sign in
登入平台|Sign in
登入身分|Sign-in role
姓名|Name
學號|Student ID
教師編號|Teacher ID
密碼|Password
修改密碼|Change password
登入|Sign in
目前為試用模式，密碼只會帶回本頁的登入欄位。|In this demo, the new password is only applied to the sign-in field on this page.
新密碼|New password
確認新密碼|Confirm new password
套用密碼|Apply password
目前可直接登入，欄位可留空。|You can sign in with all fields left blank.
請輸入相同的新密碼與確認密碼。|Enter a new password and confirm it with the same value.
已套用至登入欄位。|Applied to the sign-in field.
選擇登入入口|Choose how to enter
依你的年級或身分進入平台。|Select your grade or role.
3–4 年級學生|Grades 3–4 students
5–6 年級學生|Grades 5–6 students
進入 3–4 年級學習桌面|Open the Grades 3–4 learning dashboard
進入 5–6 年級學習桌面|Open the Grades 5–6 learning dashboard
教師|Teacher
查看兩個年級的教案與備課筆記|Access lesson plans and preparation notes for both grade levels
進入備課工作台|Open teacher workspace
3–4 年級備課|Grades 3–4 Prep
5–6 年級備課|Grades 5–6 Prep
其他課程教案|Other lesson plans
3–4 年級|Grades 3–4
5–6 年級|Grades 5–6
選擇年級|Choose a grade
年級|Grade
教師備課|Teacher Prep
學生端|Student dashboard
觀察散點，調整斜率和截距，完成擬合與四題挑戰。|Explore scatter points, adjust the slope and intercept, and complete the four-part fitting challenge.
觀察斜率、截距和殘差，找一條更貼近散點的直線。|Explore slope, intercept, and residuals to find a line that better fits the data.
全部站點已點亮|All stops unlocked
線性回歸 · 5–6 年級 · 學生端|Linear Regression · Grades 5–6 · Student Lesson
小學 5–6 年級 · 第 1 課時|Grades 5–6 · Lesson 1
小學 5–6 年級 · 完整探究版 · 40 分鐘|Grades 5–6 · Full investigation · 40 min
學習步驟|Learning steps
先別學，先預測|Make a prediction first
十個高低錯落的散點從左到右排列|Ten scatter points at varying heights, arranged from left to right
十個帶有波動的數據點從左到右排列。如果只能畫一條直線來代表整體趨勢，你預測這些點會怎樣分布？|Ten data points vary in height from left to right. If one straight line represents the overall trend, where do you expect the points to fall?
A. 全部在線上|A. All on the line
B. 線上方和下方都有點|B. Some above and some below the line
C. 全部在線上方|C. All above the line
去驗證我的猜測|Test my prediction
答對了。現實數據通常分布在直線兩側。|Correct. Real data points often fall on both sides of the line.
可以繼續。現實數據有波動，散點通常分布在直線兩側。|Keep going. Real data varies, and points often fall on both sides of the line.
調整斜率和截距|Adjust slope and intercept
先做一個預測來解鎖實驗。猜錯也可以繼續。|Make a prediction to unlock the experiment. Any answer lets you continue.
去做預測|Make a prediction
散點、擬合直線和豎直殘差|Scatter points, fitted line, and vertical residuals
藍點是真實數據，紫線是預測線，橙色虛線表示每個點的殘差。|Blue dots are observed values, the purple line is the prediction, and dashed orange segments are residuals.
先調斜率，讓直線貼近散點的方向，再調截距來上下移動。|Start with the slope to match the overall direction, then adjust the intercept to move the line up or down.
斜率 k|Slope k
截距 b|Intercept b
均方誤差|Mean squared error
距最優擬合|Difference from best fit
重置實驗|Reset experiment
直線怎麼做預測？|How does a line make predictions?
單變量線性模型有兩個參數。斜率 k 表示 x 每增加 1 單位，預測值改變多少。截距 b 是 x 等於 0 時的預測值。|A one-variable linear model has two parameters. The slope k is the change in the prediction for each unit increase in x. The intercept b is the prediction at x = 0.
殘差是預測值減去實際值。把每個殘差平方後求平均，就得到均方誤差。|A residual is the predicted value minus the observed value. Square each residual and take the mean to get mean squared error.
這個實驗用均方誤差評估直線。「距最優擬合」是目前的均方誤差減去這組數據能達到的最小均方誤差。|This experiment scores lines by mean squared error. “Difference from best fit” subtracts the smallest possible mean squared error from the current one.
展示數學|Show the math
令 x̄、ȳ 表示兩組數據的平均值，最小二乘法給出的最優斜率和截距如下。|Let x̄ and ȳ be the means of the x and y values. Least squares gives the following best-fit slope and intercept.
最優擬合直線經過數據中心 (x̄, ȳ)。更複雜的模型可以用梯度下降，逐步尋找更合適的參數。|The best-fit line passes through (x̄, ȳ). More complex models can use gradient descent to find better parameters step by step.
把直線調準，再挑戰三道題|Fit the line, then answer three questions
第 1 題 · 調整斜率和截距，使目前均方誤差與最優值的差小於 0.01。|1. Adjust the slope and intercept until the mean squared error is less than 0.01 above the best possible value.
回到實驗|Back to the experiment
檢查我的結果|Check my result
先調斜率讓線貼近散點的方向，再用截距把整條線移上去或移下來。|Match the overall direction with the slope, then shift the whole line with the intercept.
第 2 題 · 在 y = 2x + 1 上，x 增加 1，y 增加多少？|2. In y = 2x + 1, how much does y increase when x increases by 1?
斜率表示 x 每增加一個單位，y 改變多少。|The slope tells you how much y changes for each unit increase in x.
第 3 題 · 只增加截距 b，直線會怎樣？|3. What happens to the line when only the intercept b increases?
整體上移|It shifts up
變得更陡|It gets steeper
繞原點旋轉|It rotates around the origin
截距是 x = 0 時的預測值。改變截距不會改變斜率。|The intercept is the predicted value at x = 0. Changing it leaves the slope unchanged.
第 4 題 · 一個點的殘差是 −0.3，代表什麼？|4. What does a residual of −0.3 mean?
預測值比實際值低 0.3|The prediction is 0.3 below the observed value
預測值比實際值高 0.3|The prediction is 0.3 above the observed value
這個點不在圖上|The point is outside the plot
殘差等於預測值減去實際值。|A residual equals the predicted value minus the observed value.
提交挑戰|Submit challenge
線性回歸挑戰完成！|Linear regression challenge complete!
查看我的知識地圖|View my knowledge map
請先做預測，再調整實驗中的直線。|Make a prediction, then adjust the line in the experiment.
實驗達標。|Fit target reached.
還差一點。請將差值調到小於 0.01，再檢查。|Adjust the line until the difference is below 0.01, then check again.
4 / 4 通過。你已完成線性回歸單元。|4 / 4 passed. You completed the linear regression unit.
選擇要準備的年級與課程。|Choose the grade and lesson you’re preparing for.
試做學生課件，確認斜率、截距滑桿與四題挑戰能用|Try the student lesson and check the sliders and challenge.
試算一組斜率和截距，確認擬合差值小於 0.01|Try a slope and intercept that put the fit difference below 0.01.
準備殘差為負的例子，讓學生解釋預測偏高還是偏低|Prepare a negative residual example and ask whether the prediction is high or low.
備好方格紙與直尺，供無屏活動使用|Prepare graph paper and rulers for the offline activity.
用均方誤差找擬合直線|Fit a line using mean squared error
十個實驗散點|Ten experiment points
數據點|Data point
四題挑戰參考答案|Challenge answer key
投屏打開本環節|Project this lesson step
最小擬合差值|Smallest fit difference
AI 演算法教學平台|AI Algorithms Learning Platform
AI 演算法教學平台 · 教師端|AI Algorithms Learning Platform · Teacher
AI 演算法教學平台 · 教師備課工作台|AI Algorithms Learning Platform · Teacher Workspace
DeepLearning101 · 學習桌面|DeepLearning101 · Learning Dashboard
主導航|Main navigation
首頁|Home
課程|Courses
我的|My Profile
AI 學習嚮導|AI Learning Guide
語言|Language
關閉|Close
關閉課程詳情|Close course details
線性回歸|Linear Regression
做冰淇淋店的小參謀，找一條最會預測的線。|Help the ice cream shop find a line that predicts sales.
損失函數|Loss Functions
量化模型預測得準不準。|Measure how far off a model’s predictions are.
梯度下降|Gradient Descent
觀察模型如何一步步減小誤差。|Watch a model reduce its error step by step.
學習率|Learning Rate
判斷模型每一步該邁多大。|Decide how big each step should be.
過擬合與欠擬合|Overfitting and Underfitting
分辨模型是學得太少，還是記得太死。|Tell whether a model learned too little or memorized too much.
L2 正則化|L2 Regularization
限制參數過大，幫助模型應對新數據。|Keep parameters small so the model can handle new data.
藍白小機器人|Blue-and-white robot
機器人向導|Robot guide
機器人老師|Robot teacher
修改頭像|Change Avatar
待上線|Coming Soon
已完成|Completed
開始上課|Start Lesson
待上課|Locked
再來看看直線是怎麼做預測的吧！|Let’s see again how a line helps us make predictions!
準備好了嗎？接著上次的進度學吧！|Ready to pick up where you left off?
準備好了嗎？跟我一起開始第一課吧！|Ready? Let’s start the first lesson!
開始學習|Start Learning
機器人專屬主題課|Robot Special Course
拓展科普应用课程|Enrichment Courses in Applied Science
我的知識地圖|My Knowledge Map
有個概念沒懂？問問我|Stuck on an idea? Ask me.
熱身導入|Warm-up
認識數據點|Read the Data Points
拉線大挑戰|Line-Fitting Challenge
誤差小能手|Compare the Errors
預測備貨|Predict and Stock
總結|Wrap-up
先預測|Make a Prediction
動手實驗|Try an Experiment
理解原理|Understand the Idea
完成挑戰|Complete the Challenge
上課時間線|Lesson Timeline
建議節奏 · 40 分鐘|Suggested Pace · 40 min
完整探究版 · 40 分鐘|Full Investigation · 40 min
生活預測|Everyday Predictions
把冰淇淋店的預測方法用在閱讀記錄上。看看閱讀時間和頁數之間有什麼規律。|Use the ice cream shop’s prediction method with a reading log. Look for a pattern between reading time and pages read.
三次閱讀記錄|Three Reading Sessions
閱讀時間（分鐘）|Reading Time (minutes)
讀完的頁數|Pages Read
讀 25 分鐘，大概能讀幾頁？|About how many pages can you read in 25 minutes?
15 頁|15 pages
19 頁|19 pages
27 頁|27 pages
先找出 25 分鐘介於哪兩筆記錄之間。|First, find the two entries that 25 minutes falls between.
約 19 頁。25 分鐘在 20 和 30 分鐘的中間，所以可以用 15 和 23 頁的中間值來估計。|About 19 pages. 25 minutes is halfway between 20 and 30, so estimate halfway between 15 and 23 pages.
再試一次。看看 20 分鐘和 30 分鐘分別讀了幾頁，估計這兩個頁數中間的值。|Try again. Look at the page counts for 20 and 30 minutes and estimate halfway between them.
試著用自己的話回答這三個問題，再核對重點。|Try answering these three questions in your own words, then check the key ideas.
一個數據點代表什麼？|What does one data point represent?
一筆記錄包含兩個數值，例如一天的氣溫和冰淇淋銷量。|One record pairs two values, such as a day’s temperature and ice cream sales.
怎麼選預測線？|How do you choose a prediction line?
比較整體誤差，找一條整體更貼近數據點的直線。|Compare errors across all points and find a straight line that fits them better overall.
預測線能幫你做什麼？|What can a prediction line help you do?
用已知的規律估計新情況，例如 25 分鐘大概能讀幾頁。|Use a pattern to estimate a new result, such as how many pages you can read in 25 minutes.
用直線描述數據的整體趨勢，再據此做估計，就是這堂課練習的線性回歸。|Linear regression uses a straight line to describe an overall trend and make estimates.
完成課程|Finish the Lesson
請先完成前面的挑戰，再回來通關。|Complete the earlier challenges before finishing the lesson.
小學 3—4 年級 · 完整探究版 · 40 分鐘|Grades 3–4 · Full Investigation · 40 min
情境導入|Set the Scene
猜猜賣多少|Guess the Sales
數據點的秘密|Explore the Data Points
誤差小偵探|Error Detective
預測新的一天|Predict a New Day
換個問題再試試|Try a New Problem
總結與通關|Wrap-up and Completion
數據觀察|Observe the Data
誤差比較|Compare Errors
請學生說說店長為什麼需要預測。|Ask why the shop owner needs a forecast.
先投屏播放冰淇淋店開場，按「下一步」帶學生看完四幕。請學生說說店長為什麼需要預測。|Project the ice cream shop opening and click Next through all four scenes. Ask why the shop owner needs a forecast.
先憑直覺預測，再比較大家的答案。|Make a first guess, then compare answers.
如果氣溫是 20℃、25℃ 或 30℃，你猜店裡各會賣多少杯？|How many cups would the shop sell at 20°C, 25°C, and 30°C?
讓學生各自寫下三次猜測，請兩位學生說明理由，再進入真實數據。|Ask students to record three guesses. Invite two students to explain their reasoning before looking at the actual data.
把預測方法用到另一個生活情境。|Apply the prediction method to a new everyday situation.
閱讀 10、20、30 分鐘時，分別讀了 8、15、23 頁。讀 25 分鐘大約能讀幾頁？|A reader read 8 pages in 10 minutes, 15 in 20, and 23 in 30. About how many pages can they read in 25 minutes?
請學生指出兩個變量、描述趨勢，畫線估計並說明理由。參考預測約 19 頁。|Ask students to identify both variables, describe the trend, and draw a line to explain their estimate. About 19 pages is a reasonable prediction.
從數據到預測|From Data to Predictions
從畫一條直線開始，再學會判斷預測有多準。|Start with a straight line, then see how close its predictions are.
模型怎麼學習|How Models Learn
看模型怎麼減少誤差，以及每一步應該邁多大。|See how a model reduces error and chooses a step size.
讓模型學得更穩|Helping Models Generalize
理解過擬合、欠擬合，以及如何用正則化改善模型。|Explore overfitting, underfitting, and how regularization helps.
進階主題|Advanced Topics
兩節進階課已預留，具體內容公布後會更新。|Two advanced lessons are planned. Details will be added when announced.
講師|Instructor
待確認|To be confirmed
講師 · 待確認|Instructor · To be confirmed
課時待定|Lesson TBD
課名和學習內容待公布。|Lesson title and content to be announced.
課程週次|Course weeks
週次|Weeks
已點亮|Unlocked
下一站|Next stop
學習中|In progress
待學習|Not started
已獲得|Earned
待解鎖|Locked
林木木|Lin Mumu
學號 · 未分配|Student ID · Not assigned
學習勳章|Learning Badges
六站已全部點亮|All six stops unlocked
課程項目類型|Project type
正式項目|Core Projects
拓展項目|Extension Projects
預計用時|Estimated Time
完成前面的課時後即可開始上課。|Finish the previous lesson to unlock this one.
複習課時|Review Lesson
標記已完成|Mark Complete
備課工作台|Teacher Workspace
課程教案|Lesson Plans
我的備課|My Preparation
四個主題，每週一課。|Four themes, one lesson each week.
開課前確認|Before Class
試玩學生端，確認彈窗、拖線和備貨按鈕能用|Try the student lesson and check the intro, line dragging, and stock buttons.
看過 40 分鐘教案，確定需要重點討論的環節|Review the 40-minute plan and choose what to discuss in depth.
分好小組，明確每組的記錄員和講解員|Assign groups and choose a recorder and presenter for each.
備好白板、數據貼紙和毛線|Prepare a whiteboard, data stickers, and yarn.
備課筆記|Preparation Notes
寫下想追問的問題、需要調整的節奏或課堂安排。|Note follow-up questions, pacing changes, or class arrangements.
保存筆記|Save Notes
備課筆記和清單保存在當前瀏覽器。|Notes and checklists are saved in this browser.
教案可用 · 40–45 分鐘|Plan available · 40–45 min
教案待準備 · 計劃 40–45 分鐘|Plan pending · 40–45 min planned
課時待上線|Lesson coming soon
打開教師教案|Open Teacher Plan
預覽學生課件|Preview Student Lesson
已保存在此瀏覽器|Saved in this browser
當前瀏覽器無法保存，請先複製筆記。|This browser could not save your notes. Copy them now.
找到最會預測的那條線 · 學生端|Find the Best Prediction Line · Student
找到最會預測的那條線 · 教師端|Find the Best Prediction Line · Teacher
冰淇淋店的小參謀|The Ice Cream Shop’s Little Adviser
跳過動畫|Skip Intro
過去七天的營業記錄|Sales records from the past seven days
機器人店長|Robot Shopkeeper
下一步|Next
重播|Replay
去預測|Let’s Predict
返回課程|Back to Courses
明天有 30℃，店長該準備多少杯冰淇淋？來當小店參謀，用過去 7 天的記錄幫店長出主意！|It will be 30°C tomorrow. How many cups should the shop prepare? Use seven days of sales to help the shopkeeper decide!
找到最會預測的那條線|Find the Best Prediction Line
開店前|Before Opening
猜猜明天能賣多少杯？|How many cups will sell tomorrow?
天氣預報說明天有 30℃。你還沒看帳本，先憑感覺猜一個數量。|Tomorrow’s forecast is 30°C. Make a guess before opening the sales ledger.
第一次猜測|First guess
記下猜測，打開帳本|Save Guess and Open the Ledger
遊戲進度|Game progress
看看數據|Explore the Data
畫預測線|Draw a Prediction Line
看看誤差|Compare Errors
預測一下|Make a Prediction
點點的秘密|What Do the Dots Tell Us?
一個點就是店裡一天的記錄。點開至少 3 個點，找找它們的規律。|Each point is one day at the shop. Open at least three points and look for a pattern.
氣溫與銷量的七個數據點|Seven data points for temperature and sales
翻翻七天的小票|Read the Seven Receipts
點開圖上的圓點，或者選一個溫度。|Select a dot on the chart or choose a temperature.
發現規律|Find the Pattern
繼續畫預測線|Go to the Prediction Line
紫色直線像一根預測繩。拖動整條線，或拖它的兩個圓把手。橙色豎線越短，說明猜得越接近。|The purple line is your prediction rope. Drag the whole line or either round handle. Shorter orange marks mean closer guesses.
可以上下拖動的預測線與數據點。也可用旁邊的滑塊。|Drag the line up or down, or use the sliders beside the chart.
左邊把手|Left Handle
右邊把手|Right Handle
讓線整體貼近這些點。穿過一個點還不夠哦。|Make the line close to the whole group of points. Hitting just one point is not enough.
檢查預測線|Check the Line
再試一次|Try Again
給我一點提示|Show a Hint
先讓左邊靠近 18℃ 的點，再把右邊往熱天銷量多的方向抬高。|Move the left end near the 18°C point, then raise the right end toward the hotter days with more sales.
繼續比較誤差|Continue to Error Comparison
誤差就是猜錯的距離。切換兩條線，看看哪條線的橙色豎線整體更短。|An error is how far off a guess is. Switch lines and see which has shorter orange marks overall.
兩條候選線與數據點的距離對比|Compare the distances from two candidate lines to the data points
切換查看候選線|Switch between candidate lines
看看線 A|Show Line A
看看線 B|Show Line B
你選哪條線？|Which line would you choose?
選線 A|Choose Line A
選線 B|Choose Line B
先看看兩條線，再比較它們。|Look at both lines, then compare them.
繼續幫店長備貨|Help Stock the Shop
預測備貨小老闆|Stock the Shop
先在圖裡找預測銷量，再決定準備多少杯。預測是一個估計，實際銷量可能不同。|Read the predicted sales from the chart, then decide how many cups to prepare. Actual sales can differ.
從新氣溫沿引導線讀出預測銷量|Read predicted sales for a new temperature using the guide lines
如果氣溫是幾度？|What temperature would you like to try?
可以試不同氣溫。備貨挑戰用 30℃。|Try different temperatures. The stocking challenge uses 30°C.
30℃，你會準備多少杯？|How many cups will you prepare for 30°C?
選擇備貨量|Choose how many cups to stock
開門營業|Open the Shop
先讀圖，再選一個備貨量。|Read the chart, then choose how many cups to stock.
小參謀，任務完成了！|Mission complete, adviser!
第一次猜|First Guess
最後備貨|Final Stock
模擬實際銷量|Simulated Sales
點放在一起能看出規律。找一條整體最貼近點的直線，就能用它預測新的情況。這就是線性回歸。|Points show patterns together. A line that fits them overall can predict new situations. That’s linear regression.
查看學習勳章|View Learning Badges
課堂用的是模擬數據。氣溫和銷量一起變化，只能說明有規律，不能證明氣溫是唯一原因。|This lesson uses simulated data. Temperature and sales moving together does not prove temperature is the only cause.
未記錄|Not recorded
你保留了原來的猜測。哪條證據讓你對它更有把握？|You kept your first guess. What evidence made you more confident?
哪條證據幫你決定備貨量？|What evidence helped you decide how much to stock?
看完數據後，你改了備貨量。哪條證據讓你改變了主意？|You changed your order after seeing the data. What evidence changed your mind?
賣出（杯）|Sold (cups)
氣溫（℃）|Temperature (°C)
太棒了！這條線很會預測。|Great! This line makes good predictions.
不錯！你的線更貼近這些點了。|Nice! Your line is closer to the points.
這條線有點偏離大家啦，再調一調。|This line is a bit far from the points. Try adjusting it.
請輸入 18 到 32 之間的氣溫。|Enter a temperature between 18 and 32.
先切換一下線 A 和線 B，比較後再選。|Switch between Line A and Line B before choosing.
選對了！線 B 整體更貼近，所以更適合預測。|That’s right! Line B is closer overall, so it’s a better choice for predictions.
看看兩條線的平均猜錯距離，哪個數字更小？再試一次。|Compare the average errors. Which number is smaller? Try again.
你發現了嗎？天氣越熱，銷量整體越高。|Did you notice? Overall, warmer days had higher sales.
過關啦！你找到了很會猜的線。|You did it! You found a line that makes good predictions.
再挪一挪！讓這條線平均猜錯不超過 3 杯。|Try another adjustment. Aim for an average error of 3 cups or fewer.
先選一個備貨量，再提交答案。|Choose how many cups to prepare first.
歡迎來到我的冰淇淋店！每天開門前，我都要決定準備多少杯冰淇淋。|Welcome to my ice cream shop! Every day I decide how many cups to prepare.
天氣預報說明天有 30℃。備少了可能不夠賣，備多了又會浪費。唉，到底該備多少杯呢？|Tomorrow will be 30°C. Too few cups and I’ll run out. Too many and they’ll go to waste. How many should I prepare?
先進店看看吧。我把過去 7 天的氣溫和賣出的杯數記在了小票上。每一張，都是一天的記錄。|Come inside! I recorded the temperature and cups sold for the past seven days. Each receipt shows one day.
你們能用這些記錄幫我預測一下嗎？我想知道，明天 30℃，店裡該準備多少杯冰淇淋。|Can you use these records to predict how many cups I should prepare for 30°C tomorrow?
打開學生課件|Open Student Lesson
教師端 · 數據與預測|Teacher View · Data and Predictions
小學 4—6 年級 · 建議 40–45 分鐘 · 按 40 分鐘教案排課|Grades 4–6 · 40–45 min suggested · 40-minute plan
課堂環節|Lesson phases
課堂流程|Lesson Plan
本環節剩餘時間|Time Left in This Phase
開始計時|Start Timer
重置計時|Reset Timer
下一環節|Next Phase
列印教案|Print Lesson Plan
學習目標與觀察重點|Learning Goals and What to Watch For
能解釋一個點表示一天的氣溫和銷量。|Explain that each point stands for a day’s temperature and sales.
能說出要找整體貼近的線，並用豎直距離比較兩條線。|Explain why a line should fit the points overall and compare two lines using vertical distances.
能用線讀出新氣溫對應的大概銷量，說明自己的備貨理由。|Use the line to estimate sales at a new temperature and explain the stocking decision.
小學階段不推導公式、不手算斜率截距。提醒孩子同時變化不等於互為因果。|Skip formula derivations and manual slope or intercept calculations. Remind students that changing together does not prove cause and effect.
查看教師參考公式|Show Formula for Teachers
預測線可寫作|The prediction line can be written as
。課件顯示的是平均絕對誤差，把每個真實銷量和預測銷量之差取絕對值，再求平均。|. The activity shows mean absolute error: average the absolute differences between actual and predicted sales.
遊戲以平均猜錯不超過 3 杯作為過關閾值。它鼓勵找到一條足夠貼近的線。平均絕對誤差與常見的最小二乘目標各有定義。|Students pass with an average error of no more than 3 cups. Mean absolute error and least squares are different measures of fit.
七天模擬數據|Seven Days of Simulated Data
記錄|Record
銷量（杯）|Sales (cups)
無屏備選|No-Screen Alternative
用白板畫氣溫和銷量坐標，貼上 7 張數據貼。|Draw axes for temperature and sales on a whiteboard. Place seven data stickers.
各組用毛線或長直尺擺出預測線，留意整體離點的距離。|Ask each group to place a line with yarn or a ruler and notice its overall distance from the points.
拿小紙條量每個點到線的豎直距離，比較兩條線。|Compare two lines by measuring vertical distances with paper strips.
用另一張顏色的貼紙標出 30℃，沿預測線讀出大概銷量，再說出備貨建議。|Mark 30°C in a different color, read the estimated sales, and make a stocking recommendation.
小組記錄|Group Records
用編號記錄每組的最佳誤差和解釋。記錄保存在當前瀏覽器，跨設備不自動同步。|Record each numbered group’s best error and explanation. Records stay in this browser.
小組編號|Group Number
平均猜錯（杯）|Average Error (cups)
觀察記錄|Observation Notes
例如：會解釋為什麼看整體|Example: explains why the whole pattern matters
小組|Group
最佳誤差|Best Error
投屏播放開場|Present the Intro
投屏打開本關|Present This Activity
重新計時|Restart Timer
本環節時間到。|Time’s up for this phase.
繼續計時|Resume Timer
暫停計時|Pause Timer
建立“要用數據幫店長做決定”的任務。|Introduce the task: help the shopkeeper decide using data.
同學們，今天我們要開一家冰淇淋店。店長有一個問題：明天天氣很熱，我該準備多少杯冰淇淋？數據能幫我們嗎？|Today we’re opening an ice cream shop. Tomorrow will be hot. How many cups should we prepare? Can data help us?
先投屏播放冰淇淋店開場，按「下一步」帶學生看完四幕。點「去預測」後請學生舉手猜一猜，再請兩位學生說說理由。|Present the four intro scenes with Next. Choose Let’s Predict, then invite guesses and ask two students to explain theirs.
能把一個圓點讀成一天的氣溫和銷量。|Read one point as a day’s temperature and sales.
這裡有 7 天的記錄。橫著看是氣溫，豎著看是銷量。點不會說話，但放在一起，好像在告訴我們一個秘密。|Here are seven days of records. Temperature runs across, and sales go up. What do the points tell us together?
接著投屏課件中的「看看數據」，帶學生做「點點的秘密」。請學生解釋為什麼“整體更高”比“每個點都更高”更準確。|Present Explore the Data. Ask why “higher overall” describes the points better than “each point is higher.”
用手調整預測線，理解整體貼近和豎直距離。|Adjust a line and use vertical distances to judge its overall fit.
現在請你們當預測線設計師。線可以上下移動，也可以變斜。每一條小豎線，都是這條線猜錯的距離。我們要找一條讓整體猜錯最少的線。|You are prediction-line designers. Move or tilt the line. Each short vertical mark is a miss. Find a line that stays close overall.
先試拖整條線，再拖兩端。問：你的線只穿過一個點，就一定更合適嗎？記錄各組最佳誤差。|Drag the whole line, then its ends. Does passing through one point make it better? Record each group’s best error.
比較線 A 和線 B，說明為什麼要看整體。|Compare Line A and Line B and explain why the overall pattern matters.
誤差不是罰站，而是點和線之間豎著量出來的距離。一個點猜錯很多，和很多點都猜錯一點點，我們要看整體。|An error is the vertical distance between a point and the line. Compare one big miss with several small misses by looking at the whole set.
先切換兩條線讓小組投票。請學生用豎線長短或平均猜錯距離解釋選擇，再公布線 B。|Switch between lines and let groups vote. Ask them to explain using distances or average error, then reveal Line B.
用線讀出 30℃ 的預測銷量，再權衡缺貨和浪費。|Read predicted sales at 30°C and weigh the risks of running out or wasting stock.
線找到了，現在它要幫店長做決定。明天 30℃，你們覺得備多少杯比較合適？|Now let’s use our line. Tomorrow will be 30°C. How many cups should the shop prepare?
請學生從橫軸 30℃ 向上找到線，再橫著讀銷量。提交前請每組說出理由。|Ask students to move up from 30°C to the line, then across to sales. Have groups explain their reasoning before submitting.
能用自己的話解釋什麼是線性回歸。|Explain linear regression in your own words.
數據點能告訴我們規律。我們找一條整體最貼近這些點的直線，再用它來預測新的情況。這就是線性回歸。|Data points show patterns. We find a straight line close to the points overall and use it to make new predictions. That is linear regression.
邀請學生補全三句話：每個點代表……、我怎麼選預測線……、這條線能幫我……。|Ask students to finish: “Each point stands for…,” “I chose my line by…,” and “This line can help me….”
瀏覽器未保存到本地，重新整理後記錄會丟失。|The browser could not save this record. It will be lost on refresh.
`.trim().split('\n').map(row=>row.split('|')));

  function translate(text) {
    const key=text.trim();
    if(!key)return text;
    let value=terms.get(key);
    if(value===undefined){
      value=translateDynamic(key);
    }
    return value===undefined?text:text.replace(key,value);
  }
  function translateDynamic(key) {
    for(const [pattern,replace] of patterns){
      if(pattern.test(key))return key.replace(pattern,replace);
    }
  }
  const patterns = [
    [/^“(.+)”$/,(_,line)=>`“${translate(line)}”`],
    [/^第 (\d+) 課時 · (.+)$/,(_,i,tail)=>`Lesson ${i} · ${translate(tail)}`],
    [/^第 (\d+) 週 · (.+) · (.+)$/,(_,i,name,status)=>`Week ${i} · ${translate(name)} · ${translate(status)}`],
    [/^第 (\d+) 週 · (.+)$/,(_,i,tail)=>`Week ${i} · ${translate(tail)}`],
    [/^第 ([\d–]+) 週$/,'Week $1'],
    [/^第 (\d+) 天$/,'Day $1'],
    [/^第 (\d+) 組$/,'Group $1'],
    [/^([\d–]+) 分鐘$/,'$1 min'],
    [/^([\d.]+)\s*杯$/,'$1 cups'],
    [/^第 (\d+) 幕 \/ 共 (\d+) 幕$/,'Scene $1 of $2'],
    [/^(\d+)\. (.+)$/,(_,i,name)=>`${i}. ${translate(name)}`],
    [/^線性回歸 · 第 (\d+) 課時$/,'Linear Regression · Lesson $1'],
    [/^([\d.]+)℃，賣了 (\d+) 杯。已看 (\d+) \/ (\d+) 天。$/,'$1°C, sold $2 cups. Viewed $3 of $4 days.'],
    [/^([\d.]+)℃，賣了 (\d+) 杯$/,'$1°C, sold $2 cups'],
    [/^平均猜錯約 ([\d.]+) 杯$/,'Average error: about $1 cups'],
    [/^線 ([AB]) 平均猜錯約 ([\d.]+) 杯$/,'Line $1 misses by about $2 cups on average'],
    [/^預測 ([\d.]+)℃ 約賣 (\d+) 杯$/,'Prediction at $1°C: about $2 cups'],
    [/^再點開 (\d+) 個不同的點，就來看看規律。$/,'Open $1 more points to see the pattern.'],
    [/^模擬營業結果：賣出了 (\d+) 杯。準備 (\d+) 杯可能不夠賣。$/,'Simulated sales: $1 cups. Stocking $2 cups could leave you short.'],
    [/^模擬營業結果：賣出了 (\d+) 杯。準備 (\d+) 杯可能會剩下不少。$/,'Simulated sales: $1 cups. Stocking $2 cups could leave extras.'],
    [/^好主意！模擬營業結果是 (\d+) 杯，準備 (\d+) 杯很合適。$/,'Good choice! Simulated sales were $1 cups, so stocking $2 works well.'],
    [/^講解參考：線 A 平均猜錯 ([\d.]+) 杯，線 B 平均猜錯 ([\d.]+) 杯。用線 B 估計 30℃ 賣約 63 杯，模擬營業結果為 64 杯。$/,'Teaching note: Line A averages $1 cups of error and Line B averages $2. Line B predicts about 63 cups at 30°C. Simulated sales are 64 cups.'],
    [/^第 (\d+) 組的最佳誤差為 ([\d.]+) 杯。(.+)?$/,(_,i,cups,note)=>`Group ${i}’s best error is ${cups} cups.${note?' '+translate(note):''}`],
    [/^(\d) \/ 4 通過。再檢查選擇題。$/,'$1 / 4 passed. Check your multiple-choice answers.'],
    [/^(\d) \/ 4 通過。請先完成第 1 題的擬合目標。$/,'$1 / 4 passed. Complete the fitting target in question 1 first.'],
    [/^([35]–[46]) 年級 · 第 (\d+) 週(?: · (.+))?$/,(_,grade,week,theme)=>`Grades ${grade} · Week ${week}${theme?' · '+translate(theme):''}`],
    [/^已點亮 (\d+) \/ (\d+) 站$/,'$1 of $2 stops unlocked'],
    [/^第 (\d+) 站：(.+)，(.+)$/,(_,i,name,status)=>`Stop ${i}: ${translate(name)}, ${translate(status)}`]
  ];
  const attributes=['aria-label','title','placeholder','alt'];
  function localizeLink(link) {
    if(!link.getAttribute('href')?.startsWith('./'))return;
    const url=new URL(link.href,location.href);
    if(!url.pathname.endsWith('.html')||url.searchParams.get('lang')==='en')return;
    url.searchParams.set('lang','en');
    link.href=url.href;
  }
  function localize(root) {
    if(root.nodeType===Node.TEXT_NODE){
      if(!root.parentElement?.closest('script,style,textarea,[data-user-content],.platform-language')){
        const value=translate(root.nodeValue);
        if(value!==root.nodeValue)root.nodeValue=value;
      }
      return;
    }
    if(root.nodeType!==Node.ELEMENT_NODE)return;
    if(root.closest('script,style,textarea[data-user-content],[data-user-content]'))return;
    for(const attr of attributes){
      const current=root.getAttribute(attr);
      if(current){
        const value=translate(current);
        if(value!==current)root.setAttribute(attr,value);
      }
    }
    if(root.matches('a[href]'))localizeLink(root);
    for(const child of root.childNodes)localize(child);
  }
  document.title=translate(document.title);
  localize(document.body);
  new MutationObserver(changes=>{
    for(const change of changes){
      if(change.type==='childList'){
        for(const node of change.addedNodes)localize(node);
      }else localize(change.target);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['href',...attributes]});
})();
