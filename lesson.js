// การทำงานของหน้าบทเรียน ใช้ร่วมกันทุกบท
// เนื้อหาของแต่ละบทอยู่ในโฟลเดอร์ lessons

const passPercent = 70; // ได้กี่เปอร์เซ็นต์ขึ้นไปจึงถือว่าผ่านแบบทดสอบ

let partIndex = 0; // ตอนที่กำลังเรียน เริ่มนับจาก 0
let current = 0; // ข้อที่กำลังทำ เริ่มนับจาก 0
let score = 0;
let retrying = false; // ตอนนี้กำลังทำข้อสำรองอยู่ไหม
let picked = -1; // ตัวเลือกที่แตะไว้ ยังไม่ยืนยัน (-1 คือยังไม่เลือก)
let nextAction = ''; // กดปุ่มล่างแล้วไปไหน ดูใน goNext

// อ่านเลขบทจากลิงก์ เช่น lesson.html?id=1
const lessonId = Number(new URLSearchParams(location.search).get('id'));
const lessonInfo = lessonList.find(item => item.id === lessonId);

function find(id) {
  return document.getElementById(id);
}

// คำที่อยู่ระหว่าง * จะเป็นสีเน้น เช่น 'She *runs*.'
function addText(parent, tag, text) {
  const element = document.createElement(tag);
  text.split('*').forEach((piece, index) => {
    if (index % 2 === 1) {
      const mark = document.createElement('span');
      mark.className = 'mark';
      mark.textContent = piece;
      element.append(mark);
    } else {
      element.append(piece);
    }
  });
  parent.append(element);
  return element;
}

// ---------- เปิดบทเรียน ----------

function loadLesson() {
  if (!lessonInfo) {
    find('title').textContent = 'ไม่พบบทเรียนนี้';
    return;
  }
  const script = document.createElement('script');
  script.src = lessonInfo.file;
  script.onload = startLesson;
  script.onerror = () => {
    find('title').textContent = 'เปิดบทเรียนไม่ได้ ลองโหลดหน้าใหม่';
  };
  document.body.append(script);
}

function startLesson() {
  const title = 'บทที่ ' + lessonId + ': ' + lesson.title;
  document.title = title;
  find('title').textContent = title;
  find('home').textContent = '← บทที่ ' + lessonId;
  openPart(0);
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

function showTeach(box) {
  const part = lesson.parts[partIndex];
  box.replaceChildren();

  for (const section of part.teach) {
    if (section.heading) {
      addText(box, 'h2', section.heading);
    }
    addText(box, 'p', section.text);
    if (section.points.length > 0) {
      const list = addText(box, 'ul', '');
      for (const point of section.points) {
        addText(list, 'li', point);
      }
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

  find('title').hidden = true;
  find('learn').hidden = true;
  find('quiz').hidden = false;
  find('result').hidden = true;
  find('translation').textContent = '';
  find('summary').textContent = '';
  find('sentence').textContent = '';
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

// ปุ่มดูกฎหรือดูเรื่องอีกครั้ง แบบทดสอบไม่มีปุ่มนี้
function showReview() {
  const part = lesson.parts[partIndex];
  const hasRule = part.teach.some(section => section.points.length > 0);
  find('review').hidden = part.isTest || !(hasRule || part.passage);
  if (part.passage) {
    find('reviewBox').textContent = part.passage;
  } else {
    showTeach(find('reviewBox'));
  }
  openReview(Boolean(part.passage)); // เรื่องอ่านเปิดไว้ให้เลย
}

function openReview(isOpen) {
  let name = 'กฎ';
  if (lesson.parts[partIndex].passage) {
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

  // นับคะแนนเฉพาะข้อหลัก
  if (isCorrect && !retrying) {
    score = score + 1;
  }

  // ตอบข้อหลักผิดไปข้อสำรอง นอกนั้นไปข้อถัดไปหรือจบตอน
  if (isWrong && !retrying && q.retry) {
    showNext('retry', 'ลองอีกข้อ');
  } else {
    showProgress(2 + current);
    if (current < part.questions.length - 1) {
      showNext('question', 'ข้อต่อไป');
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
  const isPassed = !part.isTest || score / total * 100 >= passPercent;

  let message = 'จบตอนนี้แล้ว ได้ ';
  if (isLastPart) {
    message = 'จบบทที่ ' + lessonId + ' แล้ว ได้ ';
  }
  message = message + score + ' จาก ' + total + ' ข้อ';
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
  } else if (isLastPart) {
    showNext('home', 'กลับหน้าแรก');
  } else {
    showNext('part', 'ไปตอนต่อไป');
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

// ---------- เสียงอ่าน ใช้เสียงที่มีในเครื่องของคนเรียน ----------

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
  }
}

function speak(text) {
  if (!('speechSynthesis' in window)) {
    return;
  }
  stopSpeaking();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = 'en-US';
  speech.rate = 0.8; // 1 คือความเร็วปกติ
  const voice = speechSynthesis.getVoices().find(item => item.lang.startsWith('en'));
  if (voice) {
    speech.voice = voice;
  }
  speechSynthesis.speak(speech);
}

function playQuestion() {
  speak(getQuestion().say);
}

function showSentence() {
  find('sentence').textContent = getQuestion().say;
}

loadLesson();
