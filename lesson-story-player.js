'use strict';

function mountLessonStory({dialog, scenes, lines, guest, chapterNames, openOnLoad, onEnter, onClose}) {
  const intro = document.getElementById(dialog);
  const get = id => intro.querySelector('#' + id);
  const movie = get('intro-movie');
  const scene = get('intro-scene');
  const talk = get('intro-line');
  const toggle = get('toggle-intro');
  const skip = get('skip-intro');
  const replay = get('replay-intro');
  const enter = get('enter-prediction');
  const progress = get('intro-progress');
  const chapters = [...progress.querySelectorAll('button')];
  const inEnglish = new URLSearchParams(location.search).get('lang') === 'en';
  const say = (zh, en) => inEnglish ? en : zh;
  const duration = scenes.at(-1);
  let activeLine = -1;
  let shownSecond = -1;
  let finished = false;
  let frame;
  let fallback = false;

  function showTime(time) {
    const act = time < scenes[1] ? 1 : time < scenes[2] ? 2 : 3;
    const index = lines.findLastIndex(line => time >= line[0]);
    if (activeLine !== index) {
      activeLine = index;
      scene.dataset.act = String(act);
      const [, speaker, text, translation] = lines[index];
      talk.classList.toggle('is-customer', speaker === guest);
      get('intro-speaker').textContent = say(...speaker);
      get('intro-caption').textContent = say(text, translation);
      talk.classList.remove('is-new');
      void talk.offsetWidth;
      talk.classList.add('is-new');
    }
    chapters.forEach((button, i) => {
      const fraction = (time - scenes[i]) / (scenes[i + 1] - scenes[i]);
      const played = Math.min(1, Math.max(0, fraction));
      button.style.setProperty('--played', (played * 100).toFixed(1) + '%');
    });
    const elapsed = Math.floor(time);
    if (elapsed !== shownSecond) {
      shownSecond = elapsed;
      get('intro-time').textContent = '0:' + String(elapsed).padStart(2, '0') + ' / 0:' + Math.floor(duration);
    }
  }

  function tick() {
    if (!intro.open || finished || movie.paused) return;
    showTime(movie.currentTime);
    frame = requestAnimationFrame(tick);
  }

  function setPaused(paused) {
    toggle.classList.toggle('is-paused', paused);
    const name = paused ? say('繼續播放', 'Play') : say('暫停', 'Pause');
    toggle.setAttribute('aria-label', name);
    toggle.title = name;
  }

  function finishStory() {
    if (!intro.open || finished) return;
    finished = true;
    movie.pause();
    cancelAnimationFrame(frame);
    scene.classList.add('is-still');
    showTime(duration);
    enter.hidden = false;
    toggle.hidden = skip.hidden = get('intro-time').hidden = true;
    enter.focus({preventScroll: true});
  }

  function play() {
    movie.play().catch(error => {
      if (error.name === 'AbortError' || finished || !intro.open) return;
      if (movie.error || error.name === 'NotSupportedError') {
        fallback = true;
        finishStory();
      } else {
        setPaused(true);
      }
    });
  }

  function startAt(time) {
    finished = false;
    skip.hidden = get('intro-time').hidden = false;
    toggle.hidden = fallback;
    enter.hidden = true;
    scene.classList.toggle('is-still', fallback || movie.readyState < 2);
    showTime(time);
    if (fallback) {
      if (time >= scenes[2]) finishStory();
      return;
    }
    movie.currentTime = time;
    play();
  }

  function togglePlayback() {
    if (finished || fallback) return;
    if (movie.paused) play();
    else movie.pause();
  }

  movie.addEventListener('playing', () => {
    if (finished || !intro.open) return;
    scene.classList.remove('is-still');
    setPaused(false);
    cancelAnimationFrame(frame);
    tick();
  });
  movie.addEventListener('pause', () => {
    cancelAnimationFrame(frame);
    setPaused(true);
    if (!finished) showTime(movie.currentTime);
  });
  movie.addEventListener('ended', finishStory);
  movie.addEventListener('error', () => {
    fallback = true;
    finishStory();
  });
  scene.addEventListener('click', togglePlayback);
  toggle.addEventListener('click', togglePlayback);
  skip.addEventListener('click', finishStory);
  replay.addEventListener('click', () => startAt(0));
  progress.setAttribute('aria-label', say('選擇故事章節', 'Choose a scene'));
  chapters.forEach((button, i) => {
    button.title = say(...chapterNames[i]);
    button.setAttribute('aria-label', button.title);
    button.addEventListener('click', () => startAt(scenes[i]));
  });
  enter.addEventListener('click', () => {
    intro.close();
    onEnter?.();
  });
  intro.addEventListener('close', () => {
    movie.pause();
    cancelAnimationFrame(frame);
    onClose?.();
  });
  function playIntro() {
    if (!intro.open) intro.showModal();
    setPaused(false);
    startAt(0);
  }
  document.getElementById('open-intro').addEventListener('click', playIntro);
  if (openOnLoad) playIntro();
}
