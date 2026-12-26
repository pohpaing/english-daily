// การทำงานของหน้าบทเรียน ใช้ร่วมกันทุกบท
// เนื้อหาของแต่ละบทอยู่ในโฟลเดอร์ lessons

// ข้อความตอนเปิดบทที่ทำค้างไว้ แก้ได้ตามใจ
const resumeMessage = 'เรียนต่อจากที่ค้างไว้ ถ้าอยากเริ่มใหม่ กดชื่อตอนที่มุมขวาบน';

let partIndex = 0; // ตอนที่กำลังเรียน เริ่มนับจาก 0
let current = 0; // ข้อที่กำลังทำ เริ่มนับจาก 0
let score = 0;
let retrying = false; // ตอนนี้กำลังทำข้อสำรองอยู่ไหม
let picked = -1; // ตัวเลือกที่แตะไว้ ยังไม่ยืนยัน (-1 คือยังไม่เลือก)
let nextAction = ''; // กดปุ่มล่างแล้วไปไหน ดูใน goNext

// อ่านเลขบทจากลิงก์ เช่น lesson.html?id=1
const lessonId = Number(new URLSearchParams(location.search).get('id'));
const lessonInfo = lessonList.find(item => item.id === lessonId);

// lesson.html?review=1 คือทบทวนเรื่องที่พลาด
const isReview = new URLSearchParams(location.search).has('review');
let lesson = null; // เนื้อหาที่กำลังเรียน

// ---------- เปิดบทเรียน ----------

function loadLesson() {
  if (!isReview && !lessonInfo) {
    find('title').textContent = 'ไม่พบบทเรียนนี้';
    return;
  }
  if (!isReview && lessonInfo.exam) {
    location.replace(linkOf(lessonInfo));
    return;
  }
  // ทบทวนใช้โจทย์จากทุกบท ยกเว้นข้อสอบ จะได้ไม่เห็นเฉลยก่อนสอบ
  let files = lessonList.filter(item => !item.exam).map(item => item.file);
  if (!isReview) {
    files = [lessonInfo.file];
  }
  loadFiles(files, startLesson, () => {
    find('title').textContent = 'เปิดบทเรียนไม่ได้ ลองโหลดหน้าใหม่';
  });
}

function startLesson() {
  let title = '';
  if (isReview) {
    lesson = makeReview();
    title = 'ทบทวนเรื่องที่พลาด';
    find('home').textContent = '← การเรียนของฉัน';
    find('home').href = 'stats.html';
    find('home').removeAttribute('aria-label');
  } else {
    lesson = lessonData[lessonId];
    title = 'บทที่ ' + lessonId + ': ' + lesson.title;
    find('home').textContent = '← บทที่ ' + lessonId;
  }
  document.title = title;
  find('title').textContent = title;
  if (lesson.parts[0].questions.length === 0 && isReview) {
    find('title').textContent = 'ยังไม่มีเรื่องที่ต้องทบทวน';
    return;
  }
  // ลิงก์ที่มี part เช่น lesson.html?id=13&part=1 เปิดตอนนั้นเลย ไม่มีหรือผิดให้เริ่มตอนแรก
  const link = new URLSearchParams(location.search);
  if (link.has('part')) {
    const part = Number(link.get('part'));
    openPart(lesson.parts[part] ? part : 0);
    forgetLinkPart();
  } else {
    openPlace();
  }
}

// ---------- จำที่ค้างไว้ ----------

// จำว่าถัดไปต้องเปิดตอนไหน ข้อไหน (-1 คือจอเรียน) โหมดทบทวนไม่ต้องจำ
function rememberPlace(part, question, isRetry) {
  if (!isReview) {
    savePlace(lessonId, { part: part, question: question, score: question < 0 ? 0 : score, retrying: isRetry });
  }
}

// เปิดต่อจากที่ค้างไว้ ถ้าไม่มีหรือใช้ไม่ได้แล้วให้เริ่มตอนแรก
function openPlace() {
  const place = isReview ? null : loadPlaces()[lessonId];
  const part = place && lesson.parts[place.part];
  if (!part) {
    openPart(0);
    return;
  }
  openPart(place.part);
  const question = part.questions[place.question];
  if (question) {
    current = place.question;
    score = place.score;
    retrying = Boolean(place.retrying && question.retry);
    showQuestion();
  }
  if (question || place.part > 0) {
    find('resumed').textContent = resumeMessage;
    find('resumed').hidden = false;
  }
}

// เปิดตอนตามลิงก์แล้ว ตัด part ออกจากลิงก์ โหลดหน้าใหม่จะได้ใช้ที่ค้างไว้แทน
function forgetLinkPart() {
  try {
    window.history.replaceState(null, '', 'lesson.html?id=' + lessonId);
  } catch (error) {
    // เบราว์เซอร์ไม่ให้เปลี่ยนลิงก์ ไม่เป็นไร
  }
}

// ---------- ทบทวน: หยิบโจทย์จากกฎที่เคยพลาด ----------

function makeReview() {
  const answers = loadHistory().answers;
  const lastTime = {}; // รหัสข้อ -> เวลาที่ทำล่าสุด
  for (const item of answers) {
    lastTime[item.id] = item.time;
  }

  // รวมโจทย์ทุกบทแยกตามกฎ
  const byRule = {};
  for (const data of Object.values(lessonData)) {
    for (const part of data.parts) {
      for (const main of part.questions) {
        for (const question of [main, main.retry]) {
          if (question) {
            byRule[question.rule] = byRule[question.rule] || [];
            byRule[question.rule].push({ ...question, passage: part.passage || question.passage, retry: null });
          }
        }
      }
    }
  }

  // ข้อที่ไม่ได้ทำนานสุดมาก่อน
  for (const list of Object.values(byRule)) {
    list.sort((a, b) => (lastTime[a.id] || '').localeCompare(lastTime[b.id] || ''));
  }

  // วนหยิบเรื่องละข้อจนครบ เหลือไว้เป็นข้อสำรองอย่างน้อยเรื่องละ 1 ข้อ
  const due = rulesToReview(answers).filter(item => byRule[item.rule]).slice(0, reviewSize);
  const questions = [];
  let isAdding = true;
  while (isAdding && questions.length < reviewSize) {
    isAdding = false;
    for (const item of due) {
      const list = byRule[item.rule];
      if (questions.length < reviewSize && list.length > 1) {
        questions.push(list.shift());
        isAdding = true;
      }
    }
  }
  for (const question of questions) {
    question.retry = byRule[question.rule][0];
  }

  return {
    parts: [{
      name: 'ทบทวน',
      teach: due.map(item => ({
        heading: rules[item.rule].name,
        text: rules[item.rule].detail,
        points: []
      })),
      questions: questions
    }]
  };
}

// ---------- จอเรียน ----------

function openPart(index) {
  const part = lesson.parts[index];
  partIndex = index;
  current = 0;
  score = 0;
  retrying = false;
  stopSpeaking();

  showMenu();
  find('title').hidden = index > 0; // ชื่อบทแสดงเฉพาะตอนแรก
  find('learn').hidden = false;
  find('quiz').hidden = true;
  showTeach(find('learn'));

  if (part.questions.length === 0) {
    showNext('part', 'ไปตอนต่อไป');
  } else if (part.isTest) {
    showNext('start', 'เริ่มทำแบบทดสอบ ' + part.questions.length + ' ข้อ');
  } else {
    showNext('start', 'เริ่มทำโจทย์ ' + part.questions.length + ' ข้อ');
  }
  showProgress(0);
  find('resumed').hidden = true;
  rememberPlace(partIndex, -1, false);
  window.scrollTo(0, 0);
}

function showMenu() {
  const menu = find('menu');
  const box = find('parts');
  menu.hidden = lesson.parts.length === 1;
  menu.textContent = lesson.parts[partIndex].name + ' ▾';
  menu.setAttribute('aria-expanded', 'false');
  box.hidden = true;
  box.replaceChildren();
  lesson.parts.forEach((part, index) => {
    const button = addText(box, 'button', part.name);
    button.onclick = () => openPart(index);
    if (index === partIndex) {
      button.className = 'now';
      button.setAttribute('aria-current', 'step');
    }
  });
}

function toggleMenu() {
  const box = find('parts');
  box.hidden = !box.hidden;
  find('menu').setAttribute('aria-expanded', String(!box.hidden));
  window.scrollTo(0, 0);
}

// คำอธิบายตัวย่อท้ายกรอบโครงสร้าง แสดงเฉพาะตัวที่ใช้ในกรอบนั้น
function verbNote(text) {
  const names = {
    Wh: 'คำถาม เช่น What, Where, When, Why',
    V1: 'กริยาช่อง 1 (รูปเดิม)',
    V2: 'กริยาช่อง 2 (อดีต)',
    V3: 'กริยาช่อง 3',
    Ving: 'กริยาเติม ing'
  };
  return Object.keys(names)
    .filter(key => text.split(/[^A-Za-z0-9]+/).includes(key)) // เทียบทั้งคำ จะได้ไม่นับ What เป็น Wh
    .map(key => key + ' = ' + names[key])
    .join('\n');
}

// รูปประกอบคำสอน วางคู่กันให้เทียบความต่าง ถ้ามี 3 รูปจะรวมในกรอบเดียว
function showPictures(box, pictures) {
  const pair = addText(box, 'div', '');
  pair.className = pictures.length === 3 ? 'pictures three' : 'pictures';
  for (const picture of pictures) {
    const figure = addText(pair, 'figure', '');
    const image = addText(figure, 'img', '');
    image.width = 200; // จองที่ไว้ก่อนรูปมา ข้อความจะได้ไม่กระโดด
    image.height = 160;
    image.alt = picture.alt;
    image.src = picture.file;
    const caption = addText(figure, 'figcaption', '');
    addText(caption, 'strong', picture.word).className = 'mark';
    addText(caption, 'div', picture.meaning);
  }
}

function showTeach(box) {
  const part = lesson.parts[partIndex];
  box.replaceChildren();

  for (const section of part.teach) {
    if (section.heading) {
      addText(box, 'h2', section.heading);
    }
    addText(box, 'p', section.text);
    if (section.pictures) {
      showPictures(box, section.pictures);
    }
    if (section.form) {
      const form = addText(box, 'div', '');
      form.className = 'block form';
      addText(form, 'strong', 'โครงสร้าง');
      for (const line of section.form) {
        addText(form, 'div', line);
      }
      const note = verbNote(section.form.join(' '));
      if (note) {
        addText(form, 'small', note);
      }
    }
    if (section.points.length > 0) {
      const list = addText(box, 'ul', '');
      for (const point of section.points) {
        addText(list, 'li', point);
      }
    }
    // แสดงเฉพาะจอเรียน ถ้าอยู่ในกล่อง "ดูกฎ" กดแล้วคะแนนที่ทำค้างจะหาย
    if (section.verbs && box.id === 'learn') {
      const link = addText(box, 'a', 'ดูสรุปกริยา 3 ช่อง');
      link.className = 'more';
      link.href = 'verbs.html?id=' + lessonId + '&part=' + partIndex;
    }
  }

  for (const item of part.vocab || []) {
    const row = addText(box, 'div', '');
    row.className = 'word';
    const button = addText(row, 'button', item.word);
    button.onclick = () => speak(item.word);
    addText(row, 'span', item.meaning);
  }

  if (part.passage) {
    const passage = addText(box, 'p', part.passage);
    passage.className = 'block';
    passage.lang = 'en';
  }
}

// แถบความคืบหน้า นับจอเรียน 1 ส่วน และโจทย์ข้อละ 1 ส่วน
function showProgress(doneInPart) {
  let done = doneInPart;
  let total = 0;
  lesson.parts.forEach((part, index) => {
    const size = 1 + part.questions.length;
    total = total + size;
    if (index < partIndex) {
      done = done + size;
    }
  });
  find('progress').firstElementChild.style.width = (done / total * 100) + '%';
}

// ---------- จอโจทย์ ----------

function getQuestion() {
  const question = lesson.parts[partIndex].questions[current];
  if (retrying) {
    return question.retry;
  }
  return question;
}

function showQuestion() {
  const part = lesson.parts[partIndex];
  const q = getQuestion();
  picked = -1;
  stopSpeaking();
  rememberPlace(partIndex, current, retrying);
  find('resumed').hidden = true;

  find('title').hidden = true;
  find('learn').hidden = true;
  find('quiz').hidden = false;
  find('result').hidden = true;
  find('translation').textContent = '';
  find('summary').textContent = '';
  find('sentence').textContent = '';
  find('report').replaceChildren();
  find('next').hidden = true;

  let label = 'ข้อ ' + (current + 1) + ' จาก ' + part.questions.length;
  if (retrying) {
    label = 'ลองอีกข้อ';
  }
  if (q.text.includes('___')) {
    label = label + ' เติมคำ';
  }
  find('count').textContent = label;
  find('question').textContent = q.text;
  find('listen').hidden = !q.say;
  showReview();

  const choices = find('choices');
  choices.hidden = false;
  choices.replaceChildren();
  q.choices.forEach((choice, number) => {
    const button = addText(choices, 'button', choice);
    button.onclick = () => pick(number);
    button.setAttribute('aria-pressed', 'false');
  });

  showProgress(1 + current);
  window.scrollTo(0, 0);
}

// เรื่องอ่านของข้อนี้ ตอนทบทวนจะติดมากับโจทย์
function getPassage() {
  return lesson.parts[partIndex].passage || getQuestion().passage;
}

// ปุ่มดูกฎหรือดูเรื่องอีกครั้ง แบบทดสอบไม่มีปุ่มนี้
function showReview() {
  const part = lesson.parts[partIndex];
  const hasRule = part.teach.some(section => section.points.length > 0);
  const passage = getPassage();
  const box = find('reviewBox');
  find('review').hidden = part.isTest || !(hasRule || passage || isReview);
  if (passage) {
    box.textContent = passage;
  } else if (isReview) {
    const rule = rules[getQuestion().rule];
    box.replaceChildren();
    addText(box, 'strong', rule.name);
    addText(box, 'span', rule.detail);
  } else {
    showTeach(box);
  }
  openReview(Boolean(passage)); // เรื่องอ่านเปิดไว้ให้เลย
}

function openReview(isOpen) {
  let name = 'กฎ';
  if (getPassage()) {
    name = 'เรื่อง';
  }
  find('reviewBox').hidden = !isOpen;
  find('review').textContent = (isOpen ? 'ซ่อน' : 'ดู') + name + (isOpen ? '' : 'อีกครั้ง');
  find('review').setAttribute('aria-expanded', String(isOpen));
}

function toggleReview() {
  openReview(find('reviewBox').hidden);
}

// แตะตัวเลือก: แค่เลือกไว้ เปลี่ยนใจได้จนกว่าจะกดยืนยัน
function pick(number) {
  picked = number;
  [...find('choices').children].forEach((button, index) => {
    const isPicked = index === picked;
    button.className = isPicked ? 'now' : '';
    button.setAttribute('aria-pressed', String(isPicked));
  });
  showNext('check', 'ยืนยันคำตอบ');
}

// ตรวจคำตอบหลังกดยืนยันแล้วเท่านั้น
function check(number) {
  const part = lesson.parts[partIndex];
  const q = getQuestion();
  const isCorrect = q.choices[number] === q.correct;
  const isWrong = !isCorrect;

  // เก็บลงประวัติ
  let kind = 'main';
  if (part.isTest) {
    kind = 'test';
  } else if (isReview) {
    kind = 'review';
  } else if (retrying) {
    kind = 'retry';
  }
  saveAnswer(q, q.choices[number], kind);
  if (historyUser()) {
    sendHistory();
  }

  // พักปุ่มล่างครู่หนึ่ง กันกดเบิ้ลแล้วข้ามคำอธิบาย
  find('next').disabled = true;
  setTimeout(() => {
    find('next').disabled = false;
  }, 600);

  // ตอบได้ครั้งเดียว ซ่อนตัวเลือกแล้วแสดงคำอธิบายแทน
  find('choices').hidden = true;
  openReview(false);

  const result = find('result');
  result.hidden = false;
  result.replaceChildren();
  if (isCorrect) {
    addText(result, 'strong', '*✓ ถูกต้อง: ' + q.correct + '*');
  } else {
    addText(result, 'span', '✗ ยังไม่ใช่ คุณตอบ: ' + q.choices[number]);
    addText(result, 'strong', '*คำตอบที่ถูกคือ: ' + q.correct + '*');
  }
  addText(result, 'span', q.why);

  // คำแปลแสดงหลังตอบเท่านั้น จะได้ไม่เฉลยไปก่อน
  if (q.thai) {
    find('translation').textContent = 'แปล: ' + q.thai;
  }
  showReport(find('report'), q);

  // นับคะแนนเฉพาะข้อหลัก
  if (isCorrect && !retrying) {
    score = score + 1;
  }

  // ตอบข้อหลักผิดไปข้อสำรอง นอกนั้นไปข้อถัดไปหรือจบตอน
  if (isWrong && !retrying && q.retry) {
    showNext('retry', 'ลองอีกข้อ');
    rememberPlace(partIndex, current, true);
  } else {
    showProgress(2 + current);
    if (current < part.questions.length - 1) {
      showNext('question', 'ข้อต่อไป');
      rememberPlace(partIndex, current + 1, false);
    } else {
      finishPart();
    }
  }
  window.scrollTo(0, 0);
}

function finishPart() {
  const part = lesson.parts[partIndex];
  const total = part.questions.length;
  const isLastPart = partIndex === lesson.parts.length - 1;
  const isPassed = !part.isTest || isPassScore(score, total);

  let message = 'จบตอนนี้แล้ว ได้ ';
  if (isReview) {
    message = 'ทบทวนเสร็จแล้ว ได้ ';
  } else if (isLastPart) {
    message = 'จบบทที่ ' + lessonId + ' แล้ว ได้ ';
  }
  message = message + score + ' จาก ' + total + ' ข้อ';
  if (part.isTest) {
    saveTest(lessonId, score, total);
    if (historyUser()) {
      sendHistory();
    }
  }
  if (part.isTest && isPassed) {
    message = message + ' ผ่านแล้ว เก่งมาก';
  }
  if (!isPassed) {
    message = message + ' ลองทบทวนตอนที่ยังไม่แน่ใจ แล้วทำใหม่ได้เลย';
  }
  find('summary').textContent = message;

  // อ่านจบครบทุกข้อแล้วจึงแสดงคำแปลทั้งเรื่อง
  if (part.passageThai) {
    find('translation').textContent = 'แปลทั้งเรื่อง: ' + part.passageThai;
  }

  if (!isPassed) {
    showNext('again', 'ทำแบบทดสอบอีกครั้ง');
    rememberPlace(partIndex, -1, false);
  } else if (isReview) {
    showNext('stats', 'ดูการเรียนของฉัน');
  } else if (isLastPart) {
    showNext('home', 'กลับหน้าแรก');
    savePlace(lessonId); // จบบทแล้ว เปิดครั้งหน้าเริ่มจากตอนแรก
  } else {
    showNext('part', 'ไปตอนต่อไป');
    rememberPlace(partIndex + 1, -1, false);
  }
}

// ---------- ปุ่มล่าง ----------

function showNext(action, label) {
  nextAction = action;
  find('next').textContent = label;
  find('next').hidden = false;
}

function goNext() {
  if (nextAction === 'check') {
    check(picked);
  } else if (nextAction === 'home') {
    location.href = 'index.html';
  } else if (nextAction === 'stats') {
    location.href = 'stats.html';
  } else if (nextAction === 'part') {
    openPart(partIndex + 1);
  } else if (nextAction === 'again') {
    openPart(partIndex);
  } else if (nextAction === 'retry') {
    retrying = true;
    showQuestion();
  } else if (nextAction === 'question') {
    retrying = false;
    current = current + 1;
    showQuestion();
  } else {
    showQuestion(); // start: เริ่มทำโจทย์ข้อแรก
  }
}

// ---------- โจทย์ฟัง (คำสั่งอ่านเสียงอยู่ใน speak.js) ----------

function playQuestion(rate) {
  speak(getQuestion().say, rate); // ไม่บอกความเร็ว = ความเร็วปกติของเว็บ
}

function showSentence() {
  find('sentence').textContent = getQuestion().say;
}

loadLesson();
