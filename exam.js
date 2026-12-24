// หน้าข้อสอบจำลอง เช่น exam.html?id=34
// ต่างจากบทเรียน: เปลี่ยนคำตอบได้จนกว่าจะส่ง เฉลยตอนจบ และออกแล้วกลับมาทำต่อได้

// ข้อความในจอผลคะแนน แก้ได้ตามใจ
const goodMessage = 'ถึงเป้าแล้ว เก่งมาก';
const tryMessage = 'ยังไม่ถึงเป้า ดูข้อที่ผิดข้างล่าง แล้วค่อยลองใหม่';

const examId = Number(new URLSearchParams(location.search).get('id'));
const examInfo = lessonList.find(item => item.id === examId && item.exam);

let parts = []; // พาร์ทของข้อสอบ
let questions = []; // โจทย์ทุกข้อเรียงต่อกัน
let state = null; // สิ่งที่ทำค้างไว้ เก็บในเครื่องทุกครั้งที่ตอบ
let isWorking = false; // กำลังทำข้อสอบอยู่ไหม ใช้กับการจับเวลา

// ---------- เปิดข้อสอบ ----------

function newState() {
  return {
    current: 0, // ข้อที่กำลังทำ เริ่มนับจาก 0
    answers: {}, // รหัสข้อ -> คำตอบที่เลือก
    seconds: 0, // เวลาที่ใช้
    isDone: false // ส่งแล้วหรือยัง
  };
}

function startPage() {
  const exam = lessonData[examId];
  parts = exam.parts;
  for (const part of parts) {
    for (const question of part.questions) {
      questions.push({ ...question, part: part.name });
    }
  }
  document.title = exam.title;
  find('title').textContent = exam.title;

  state = loadExam(examId) || newState();
  if (state.current >= questions.length) {
    state.current = 0;
  }
  if (state.isDone) {
    showResult();
  } else {
    showStart();
  }
}

function save() {
  return saveExam(examId, state);
}

function countAnswered() {
  return questions.filter(question => state.answers[question.id]).length;
}

// 754 วินาที -> '12:34'
function timeText() {
  const minutes = Math.floor(state.seconds / 60);
  return minutes + ':' + String(state.seconds % 60).padStart(2, '0');
}

// เตรียมจอว่าง แล้วค่อยเติมเนื้อหาในแต่ละจอ
function openScreen() {
  stopSpeaking();
  isWorking = false;
  find('quiz').hidden = true;
  find('menu').hidden = true;
  find('buttons').hidden = true;
  find('title').hidden = false;
  find('screen').hidden = false;
  find('screen').replaceChildren();
  window.scrollTo(0, 0);
  return find('screen');
}

function setButton(id, label, action) {
  find('buttons').hidden = false;
  find(id).textContent = label;
  find(id).onclick = action;
}

function showProgress() {
  document.querySelector('#progress div').style.width = countAnswered() / questions.length * 100 + '%';
}

// ---------- จอเริ่ม ----------

function showStart() {
  const box = openScreen();
  showProgress();
  addText(box, 'p', 'มี ' + questions.length + ' ข้อ แบ่งเป็น ' + parts.length + ' พาร์ท');
  const list = addText(box, 'ul', '');
  for (const part of parts) {
    addText(list, 'li', part.name + ' ' + part.questions.length + ' ข้อ');
  }
  const block = addText(box, 'div', '');
  block.className = 'block';
  addText(block, 'strong', 'ก่อนเริ่ม');
  addText(block, 'div', 'เปลี่ยนคำตอบได้จนกว่าจะส่ง');
  addText(block, 'div', 'เฉลยและคำอธิบายแสดงหลังส่ง');
  addText(block, 'div', 'มีเวลาบอก แต่ไม่บังคับหมดเวลา');
  addText(block, 'div', 'ออกแล้วกลับมาทำต่อได้ในเครื่องเดิม');

  if (!save()) {
    addText(box, 'p', '*เครื่องนี้เก็บคำตอบไม่ได้* ถ้าออกกลางคันต้องเริ่มใหม่');
  }

  const hasStarted = state.seconds > 0 || countAnswered() > 0;
  const go = addText(box, 'button', hasStarted ? 'ทำต่อจากข้อ ' + (state.current + 1) : 'เริ่มทำข้อสอบ');
  go.className = 'main';
  go.onclick = showQuestion;
  if (hasStarted) {
    addText(box, 'p', 'ตอบแล้ว ' + countAnswered() + ' จาก ' + questions.length + ' ข้อ ใช้เวลาไป ' + timeText() + ' นาที').className = 'after';
    showRestart(box);
  }
}

// ถามก่อนเริ่มใหม่ เพราะคำตอบเดิมจะหาย
function showRestart(box) {
  const area = addText(box, 'div', '');
  addText(area, 'button', 'เริ่มใหม่ตั้งแต่ข้อ 1').onclick = () => {
    area.replaceChildren();
    addText(area, 'p', '*ลบคำตอบที่ทำค้างไว้ใช่ไหม*');
    addText(area, 'button', 'ไม่ลบ').onclick = showStart;
    addText(area, 'button', 'ลบแล้วเริ่มใหม่').onclick = restart;
  };
}

function restart() {
  state = newState();
  save();
  showQuestion();
}

// ---------- จอทำข้อสอบ ----------

function showQuestion() {
  openScreen().hidden = true;
  isWorking = true;
  find('title').hidden = true;
  find('quiz').hidden = false;
  find('menu').hidden = false;

  const question = questions[state.current];
  find('count').textContent = question.part + ' ข้อ ' + (state.current + 1) + ' จาก ' + questions.length;
  find('time').textContent = timeText();
  find('question').textContent = question.text;

  // เครื่องที่อ่านออกเสียงไม่ได้ ให้แสดงบทพูดแทน
  const canSpeak = 'speechSynthesis' in window;
  const text = question.passage || (canSpeak ? '' : question.say) || '';
  find('listen').hidden = !question.say || !canSpeak;
  find('passage').hidden = !text;
  find('passage').textContent = text;

  const choices = find('choices');
  choices.replaceChildren();
  for (const choice of question.choices) {
    addText(choices, 'button', choice).onclick = () => pick(choice);
  }
  showPicked();
  save();
}

function pick(choice) {
  state.answers[questions[state.current].id] = choice;
  save();
  showPicked();
}

function showPicked() {
  const question = questions[state.current];
  const picked = state.answers[question.id];
  [...find('choices').children].forEach((button, index) => {
    const isPicked = question.choices[index] === picked;
    button.className = isPicked ? 'now' : '';
    button.setAttribute('aria-pressed', String(isPicked));
  });
  showProgress();

  const isFirst = state.current === 0;
  const isLast = state.current === questions.length - 1;
  let label = picked ? 'ข้อต่อไป' : 'ข้ามไปก่อน';
  if (isLast) {
    label = 'ตรวจก่อนส่ง';
  }
  setButton('next', label, isLast ? showOverview : () => openQuestion(state.current + 1));
  setButton('back', 'ก่อนหน้า', () => openQuestion(state.current - 1));
  find('back').disabled = isFirst;
  find('next').disabled = false;
}

function openQuestion(index) {
  state.current = index;
  showQuestion();
}

// นับเวลาเฉพาะตอนที่ทำข้อสอบและเปิดหน้านี้อยู่
setInterval(() => {
  if (isWorking && !document.hidden) {
    state.seconds = state.seconds + 1;
    find('time').textContent = timeText();
    if (state.seconds % 5 === 0) {
      save();
    }
  }
}, 1000);

// ออกหรือสลับไปแอปอื่น: เก็บเวลาล่าสุดไว้
window.addEventListener('pagehide', saveTime);
document.addEventListener('visibilitychange', saveTime);

function saveTime() {
  if (isWorking) {
    save();
  }
}

// ---------- จอตรวจก่อนส่ง ----------

function showOverview() {
  const box = openScreen();
  const missing = questions.length - countAnswered();
  addText(box, 'h2', 'ตรวจก่อนส่ง');
  addText(box, 'p', missing > 0 ? '*ยังไม่ตอบ ' + missing + ' ข้อ* กดเลขข้อเพื่อกลับไปทำ' : 'ตอบครบทุกข้อแล้ว กดเลขข้อเพื่อกลับไปดูได้');

  let number = 0;
  for (const part of parts) {
    addText(box, 'strong', part.name);
    const grid = addText(box, 'div', '');
    grid.className = 'numbers';
    for (const question of part.questions) {
      const index = number;
      const isAnswered = Boolean(state.answers[question.id]);
      const button = addText(grid, 'button', (isAnswered ? '✓ ' : '') + (index + 1));
      button.setAttribute('aria-label', 'ข้อ ' + (index + 1) + (isAnswered ? ' ตอบแล้ว' : ' ยังไม่ตอบ'));
      button.className = isAnswered ? 'answered' : '';
      button.onclick = () => openQuestion(index);
      number = number + 1;
    }
  }

  // พักปุ่มล่างครู่หนึ่ง กันนิ้วเบิ้ลแล้วส่งคำตอบโดยไม่ตั้งใจ
  find('back').disabled = true;
  find('next').disabled = true;
  setTimeout(() => {
    if (!isWorking) {
      find('back').disabled = false;
      find('next').disabled = false;
    }
  }, 600);

  if (missing > 0) {
    const first = questions.findIndex(question => !state.answers[question.id]);
    setButton('back', 'ส่งเลย', finish);
    setButton('next', 'ทำข้อที่ยังไม่ตอบ', () => openQuestion(first));
  } else {
    setButton('back', 'ทำต่อ', showQuestion);
    setButton('next', 'ส่งคำตอบ', finish);
  }
}

// ---------- ส่งและดูผล ----------

function isRight(question) {
  return state.answers[question.id] === question.correct;
}

function finish() {
  if (state.isDone) {
    return; // กันกดซ้ำแล้วคะแนนถูกบันทึก 2 ครั้ง
  }
  state.isDone = true;
  save();
  for (const question of questions) {
    saveAnswer(question, state.answers[question.id] || 'ไม่ได้ตอบ', 'test');
  }
  saveTest(examId, questions.filter(isRight).length, questions.length);
  if (historyUser()) {
    sendHistory();
  }
  showResult();
}

function showResult() {
  const box = openScreen();
  const right = questions.filter(isRight).length;
  const percent = Math.floor(right * 100 / questions.length);
  document.querySelector('#progress div').style.width = '100%';

  const total = addText(box, 'div', '');
  total.className = 'block';
  addText(total, 'strong', 'คะแนนรวม');
  addText(total, 'div', percent + ' จาก 100').className = 'big';
  addText(total, 'div', 'ถูก ' + right + ' จาก ' + questions.length + ' ข้อ เป้าคือ ' + examPassPercent + ' คะแนน');
  addText(total, 'div', 'ใช้เวลา ' + timeText() + ' นาที');
  addText(total, 'div', percent >= examPassPercent ? '*✓ ' + goodMessage + '*' : tryMessage);

  const each = addText(box, 'div', '');
  each.className = 'block';
  addText(each, 'strong', 'แยกตามพาร์ท');
  for (const part of parts) {
    addText(each, 'div', part.name + ': ' + part.questions.filter(isRight).length + ' จาก ' + part.questions.length);
  }

  const wrong = questions.filter(question => !isRight(question));
  addText(box, 'h2', wrong.length > 0 ? 'ข้อที่ผิด ' + wrong.length + ' ข้อ' : 'ถูกทุกข้อ');
  if (wrong.length > 0) {
    addText(box, 'p', 'กดที่ข้อเพื่อดูคำอธิบาย');
  }
  for (const question of wrong) {
    showWrong(box, question);
  }

  if (wrong.length > 0) {
    const link = addText(box, 'a', 'ทบทวนเรื่องที่พลาด');
    link.className = 'main';
    link.href = 'lesson.html?review=1';
  }
  addText(box, 'button', 'ทำข้อสอบชุดนี้อีกครั้ง').onclick = restart;
}

function showWrong(box, question) {
  const item = addText(box, 'details', '');
  item.className = 'block wrong';
  addText(item, 'summary', 'ข้อ ' + (questions.indexOf(question) + 1) + ': ' + question.text);
  if (question.say || question.passage) {
    const text = addText(item, 'p', question.say || question.passage);
    text.lang = 'en';
  }
  addText(item, 'p', '✗ คุณตอบ: ' + (state.answers[question.id] || 'ไม่ได้ตอบ'));
  addText(item, 'p', '*✓ คำตอบที่ถูกคือ: ' + question.correct + '*');
  addText(item, 'p', question.why);
  if (question.thai) {
    addText(item, 'p', 'แปล: ' + question.thai);
  }
}

if (examInfo) {
  loadFiles([examInfo.file], startPage, () => {
    find('title').textContent = 'เปิดข้อสอบไม่ได้ ลองโหลดหน้าใหม่';
  });
} else {
  find('title').textContent = 'ไม่พบข้อสอบนี้';
}
