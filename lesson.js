// การทำงานของหน้าบทเรียน ใช้ร่วมกันทุกบท
// เนื้อหาของแต่ละบทอยู่ในโฟลเดอร์ lessons

const passPercent = 70; // ได้กี่เปอร์เซ็นต์ขึ้นไปจึงถือว่าผ่านแบบทดสอบ

let partIndex = 0; // ตอนที่กำลังเรียน เริ่มนับจาก 0
let current = 0; // ข้อที่กำลังทำ เริ่มนับจาก 0
let score = 0;
let retrying = false; // ตอนนี้กำลังทำข้อสำรองอยู่ไหม
let nextAction = ''; // กดปุ่มแล้วไปไหน: 'retry', 'question' หรือ 'part'

// อ่านเลขบทจากลิงก์ เช่น lesson.html?id=1
const lessonId = Number(new URLSearchParams(location.search).get('id'));
const lessonInfo = lessonList.find(item => item.id === lessonId);

function find(id) {
  return document.getElementById(id);
}

function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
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
  openPart(0);
}

// ---------- ตอนต่าง ๆ ในบท ----------

function openPart(index) {
  partIndex = index;
  current = 0;
  score = 0;
  retrying = false;
  showPartButtons();
  showTeach();
  if (lesson.parts[partIndex].questions.length > 0) {
    showQuestion();
  } else {
    clearQuestion();
    showNext('part', 'ไปตอนต่อไป');
  }
  window.scrollTo(0, 0);
}

function showPartButtons() {
  const box = find('parts');
  box.replaceChildren();
  if (lesson.parts.length === 1) {
    return;
  }
  lesson.parts.forEach((part, index) => {
    const button = addText(box, 'button', part.name);
    button.onclick = () => openPart(index);
    if (index === partIndex) {
      button.className = 'now';
      button.setAttribute('aria-current', 'step');
    }
  });
}

function showTeach() {
  const part = lesson.parts[partIndex];
  const box = find('teach');
  box.replaceChildren();

  for (const section of part.teach) {
    if (section.heading) {
      addText(box, 'h2', section.heading);
    }
    addText(box, 'p', section.text);
    const list = addText(box, 'ul', '');
    for (const point of section.points) {
      addText(list, 'li', point);
    }
  }

  for (const item of part.vocab || []) {
    const row = addText(box, 'p', '');
    const button = addText(row, 'button', item.word);
    button.onclick = () => speak(item.word);
    row.append(item.meaning);
  }

  if (part.passage) {
    const passage = addText(box, 'p', part.passage);
    passage.className = 'passage';
    passage.lang = 'en';
  }
}

// ---------- โจทย์ ----------

function getQuestion() {
  const question = lesson.parts[partIndex].questions[current];
  if (retrying) {
    return question.retry;
  }
  return question;
}

function clearQuestion() {
  stopSpeaking();
  find('question').textContent = '';
  find('listen').hidden = true;
  find('sentence').textContent = '';
  find('choices').replaceChildren();
  find('result').textContent = '';
  find('translation').textContent = '';
  find('summary').textContent = '';
  find('next').hidden = true;
}

function showQuestion() {
  const q = getQuestion();
  const total = lesson.parts[partIndex].questions.length;
  clearQuestion();

  let label = 'ข้อ ' + (current + 1) + ' จาก ' + total + ': ';
  if (retrying) {
    label = 'ลองอีกข้อ: ';
  }
  if (q.text.includes('___')) {
    label = label + 'เติมคำให้ถูก ';
  }
  find('question').textContent = label + q.text;
  find('listen').hidden = !q.say;

  q.choices.forEach((choice, number) => {
    const button = addText(find('choices'), 'button', choice);
    button.onclick = () => check(number);
  });
}

function check(number) {
  const part = lesson.parts[partIndex];
  const q = getQuestion();
  const isCorrect = q.choices[number] === q.correct;
  const isWrong = !isCorrect;

  // ตอบได้ครั้งเดียว
  for (const button of find('choices').children) {
    button.disabled = true;
  }

  if (isCorrect) {
    find('result').textContent = 'ถูกต้อง! ' + q.why;
  } else {
    find('result').textContent = 'ยังไม่ใช่ คำตอบที่ถูกคือ ' + q.correct + ' ' + q.why;
  }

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
  } else if (current < part.questions.length - 1) {
    showNext('question', 'ข้อต่อไป');
  } else {
    finishPart();
  }
}

function finishPart() {
  const part = lesson.parts[partIndex];
  const total = part.questions.length;
  const isLastPart = partIndex === lesson.parts.length - 1;

  let message = 'จบตอนนี้แล้ว ได้ ';
  if (isLastPart) {
    message = 'จบบทที่ ' + lessonId + ' แล้ว ได้ ';
  }
  message = message + score + ' จาก ' + total + ' ข้อ';

  if (part.isTest) {
    if (score / total * 100 >= passPercent) {
      message = message + ' ผ่านแล้ว เก่งมาก';
    } else {
      message = message + ' ลองทบทวนตอนที่ยังไม่แน่ใจ แล้วทำใหม่ได้เลย';
    }
  }
  find('summary').textContent = message;

  // อ่านจบครบทุกข้อแล้วจึงแสดงคำแปลทั้งเรื่อง
  if (part.passageThai) {
    find('translation').textContent = 'แปลทั้งเรื่อง: ' + part.passageThai;
  }

  if (!isLastPart) {
    showNext('part', 'ไปตอนต่อไป');
  }
}

function showNext(action, label) {
  nextAction = action;
  find('next').textContent = label;
  find('next').hidden = false;
}

function goNext() {
  if (nextAction === 'part') {
    openPart(partIndex + 1);
  } else if (nextAction === 'retry') {
    retrying = true;
    showQuestion();
  } else {
    retrying = false;
    current = current + 1;
    showQuestion();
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
