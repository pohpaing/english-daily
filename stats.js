// หน้าสถิติ: ภาพรวม, ที่พลาด, ประวัติ

let data = loadHistory();

// ข้อความในกล่องสรุปวันนี้ แก้ได้ตามใจ
const idleMessage = 'วันนี้ยังไม่ได้เริ่ม ทำแค่ 1 ข้อก็นับแล้ว';
const goodMessage = '✓ วันนี้ไม่มีเรื่องที่พลาด เก่งมาก';
const fixedMessage = 'พลาดแล้วแก้ได้';

const listSize = 3; // แสดงชื่อเรื่องไม่เกินกี่เรื่อง

const places = {}; // รหัสข้อ -> โจทย์และชื่อตอน

function addBlock(parent, title) {
  const block = addText(parent, 'div', '');
  block.className = 'block';
  addText(block, 'strong', title);
  return block;
}

function countCorrect(answers) {
  return answers.filter(item => item.correct).length;
}

function openTab(name) {
  for (const button of find('tabs').children) {
    const isOpen = button.dataset.tab === name;
    button.className = isOpen ? 'now' : '';
    button.setAttribute('aria-pressed', String(isOpen));
    find(button.dataset.tab).hidden = !isOpen;
  }
}

// จดไว้ว่าโจทย์แต่ละข้ออยู่ตอนไหน
function readLessons() {
  for (const question of dailyList) {
    places[question.id] = { question: question, part: 'Daily Quiz' };
  }
  for (const lesson of Object.values(lessonData)) {
    for (const part of lesson.parts) {
      for (const question of part.questions) {
        places[question.id] = { question: question, part: part.name };
        if (question.retry) {
          places[question.retry.id] = { question: question.retry, part: part.name };
        }
      }
    }
  }
}

function showAll() {
  for (const id of ['overview', 'mistakes', 'days']) {
    find(id).replaceChildren();
  }
  showOverview();
  showMistakes();
  showDays();
}

// ---------- ภาพรวม ----------

function showOverview() {
  const box = find('overview');

  if (!canSaveHistory()) {
    addText(box, 'p', '*เครื่องนี้เก็บประวัติไม่ได้* ลองปิดโหมดไม่ระบุตัวตน หรือเปิดด้วยเบราว์เซอร์อื่น');
  }
  if (data.answers.length === 0) {
    addText(box, 'p', 'ยังไม่มีประวัติ ลองทำบทเรียนสักบท แล้วกลับมาดูที่นี่');
    return;
  }

  const today = dayOf(new Date());
  const answers = data.answers.filter(item => dayOf(item.time) === today);
  const step = nextStep(answers);
  showSummary(box, answers, step);
  showWeek(box);

  // ถ้าปุ่มในกล่องสรุปพาไปทบทวนอยู่แล้ว ตรงนี้บอกแค่จำนวน
  const review = rulesToReview(data.answers);
  if (review.length > 0) {
    const block = addBlock(box, 'ควรทบทวนทั้งหมด ' + review.length + ' เรื่อง');
    addText(block, 'span', 'เริ่มจาก: ' + rules[review[0].rule].name);
    if (!step || !step.isReview) {
      const link = addText(box, 'a', 'ทบทวนไม่เกิน ' + reviewSize + ' ข้อ');
      link.className = 'main second';
      link.href = 'lesson.html?review=1';
    }
  } else {
    addBlock(box, 'ไม่มีเรื่องค้างทบทวน');
  }

  showTests(box);
}

// สิ่งที่ควรทำต่อ มีข้อเดียวเสมอ จะได้ไม่ต้องเลือก
function nextStep(todayAnswers) {
  const today = dayOf(new Date());
  const waiting = rulesToReview(data.answers).filter(item => !item.correctDays.includes(today));
  const daily = { text: 'ทำ Daily Quiz 1 ข้อ', href: 'index.html' };
  const lesson = findNextLesson(passedLessons(data.tests));

  if (todayAnswers.length === 0) {
    return daily; // เริ่มจากของง่ายที่สุด
  }
  if (waiting.length > 0) {
    return { text: 'ทบทวนเรื่องที่พลาด', href: 'lesson.html?review=1', isReview: true };
  }
  if (!todayAnswers.some(isDaily)) {
    return daily;
  }
  return lesson ? { text: 'เรียนต่อ: บทที่ ' + lesson.id, href: linkOf(lesson) } : null;
}

// แยกเรื่องที่พลาดวันนี้ ดูจากคำตอบล่าสุดของเรื่องนั้น
function missedToday(todayAnswers) {
  const last = {};
  const missed = new Set();
  for (const item of todayAnswers) {
    last[item.rule] = item.correct;
    if (!item.correct && rules[item.rule]) {
      missed.add(item.rule);
    }
  }
  return {
    still: [...missed].filter(rule => !last[rule]),
    fixed: [...missed].filter(rule => last[rule])
  };
}

function addRules(box, title, mark, list) {
  if (list.length === 0) {
    return;
  }
  addText(box, 'strong', title + ' ' + list.length + ' เรื่อง');
  const names = addText(box, 'ul', '');
  for (const rule of list.slice(0, listSize)) {
    addText(names, 'li', mark + ' ' + rules[rule].name);
  }
  if (list.length > listSize) {
    addText(names, 'li', 'และอีก ' + (list.length - listSize) + ' เรื่อง');
  }
}

function showSummary(box, answers, step) {
  const today = dayOf(new Date());
  const block = addText(box, 'section', '');
  block.className = 'block summary';
  addText(block, 'h2', 'สรุปวันนี้');

  const streak = countStreak(data.answers);
  if (answers.length === 0) {
    addText(block, 'div', idleMessage);
    if (streak >= 2) {
      addText(block, 'div', 'เรียนต่อเนื่องมา *' + streak + ' วัน* เรียนวันนี้เพื่อนับต่อ');
    }
  } else {
    addText(block, 'div', 'ทำ ' + answers.length + ' ข้อ ถูก ' + countCorrect(answers) + ' ข้อ').className = 'big';
    if (streak >= 2) {
      addText(block, 'div', 'เรียนต่อเนื่อง *' + streak + ' วัน*');
    }
    for (const test of data.tests.filter(item => dayOf(item.time) === today)) {
      addText(block, 'div', 'แบบทดสอบบทที่ ' + test.lesson + ': ได้ ' + test.score + ' จาก ' + test.total);
    }
    const missed = missedToday(answers);
    addRules(block, 'ยังพลาดอยู่', '✗', missed.still);
    addRules(block, fixedMessage, '✓', missed.fixed);
    if (countCorrect(answers) === answers.length) {
      addText(block, 'div', goodMessage);
    }
  }

  if (step) {
    const link = addText(block, 'a', step.text);
    link.className = 'main';
    link.href = step.href;
  }
}

function showWeek(box) {
  const studied = new Set(data.answers.map(item => dayOf(item.time)));
  const names = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
  const week = [];
  for (let back = 6; back >= 0; back = back - 1) {
    const date = new Date();
    date.setDate(date.getDate() - back);
    week.push({ name: names[date.getDay()], isStudied: studied.has(dayOf(date)) });
  }

  const count = week.filter(day => day.isStudied).length;
  const block = addBlock(box, '7 วันนี้ เรียนแล้ว ' + count + ' วัน');
  const row = addText(block, 'div', '');
  row.className = 'days';
  row.setAttribute('aria-hidden', 'true'); // หัวข้อบอกจำนวนวันแล้ว
  for (const day of week) {
    const item = addText(row, 'span', '');
    addText(item, 'i', '').className = day.isStudied ? 'on' : '';
    item.append(day.name);
  }
}

// คะแนนแบบทดสอบครั้งที่ดีที่สุดของแต่ละบท
function showTests(box) {
  const best = {};
  for (const test of data.tests) {
    const old = best[test.lesson];
    if (!old || test.score / test.total > old.score / old.total) {
      best[test.lesson] = test;
    }
  }
  if (Object.keys(best).length === 0) {
    return;
  }
  const block = addBlock(box, 'แบบทดสอบ ครั้งที่ดีที่สุด');
  for (const test of Object.values(best)) {
    addText(block, 'div', 'บทที่ ' + test.lesson + ': ' + test.score + ' จาก ' + test.total);
  }
}

// ---------- ที่พลาด ----------

function showMistakes() {
  const box = find('mistakes');
  const review = rulesToReview(data.answers);
  const all = summarizeRules(data.answers).filter(item => rules[item.rule]);
  const passed = all.filter(item => item.status === 'passed');
  const fresh = all.filter(item => item.status === 'new');

  addText(box, 'h2', 'ควรทบทวน');
  if (review.length === 0) {
    addText(box, 'p', 'ยังไม่มีเรื่องที่ต้องทบทวน');
  }
  for (const item of review) {
    const rule = rules[item.rule];
    const block = addBlock(box, rule.name);
    addText(block, 'div', rule.detail);
    addText(block, 'div', 'พลาด ' + item.wrong + ' ครั้ง ตอบถูกอีก ' + (daysToPass - item.correctDays.length) + ' วัน จะย้ายไปเข้าใจแล้ว');
    showLastWrong(block, item.lastWrong);
  }

  if (passed.length > 0) {
    addText(box, 'h2', 'เข้าใจแล้ว');
    const list = addText(box, 'ul', '');
    for (const item of passed) {
      addText(list, 'li', '✓ ' + rules[item.rule].name);
    }
  }
  if (fresh.length > 0) {
    addText(box, 'h2', 'เพิ่งเรียน ยังไม่เคยพลาด');
    const list = addText(box, 'ul', '');
    for (const item of fresh) {
      addText(list, 'li', rules[item.rule].name);
    }
  }
}

function showLastWrong(block, wrong) {
  // Daily Quiz ที่หยิบจากบทเรียน เช่น d-7-14 คือข้อ 7-14
  const place = places[wrong.id] || places[wrong.id.replace(dailyStart, '')];
  if (!place) {
    return; // โจทย์ข้อนี้ถูกลบไปแล้ว
  }
  const question = place.question;
  if (question.text.includes('___')) {
    addText(block, 'div', 'ล่าสุดตอบ: ' + question.text.replace('___', '*' + wrong.answer + '*'));
    addText(block, 'div', 'ที่ถูกคือ: ' + question.text.replace('___', '*' + question.correct + '*'));
  } else {
    addText(block, 'div', 'โจทย์: ' + question.text);
    if (question.say && question.say.length <= 120) {
      addText(block, 'div', 'เสียง: ' + question.say); // บทพูดยาวไม่ต้องแสดง
    }
    addText(block, 'div', 'ล่าสุดตอบ: *' + wrong.answer + '* ที่ถูกคือ: *' + question.correct + '*');
  }
}

// ---------- ประวัติรายวัน ----------

function showDays() {
  const box = find('days');
  const days = {};
  const known = new Set(); // กฎที่เคยเจอแล้ว ใช้หาเรื่องใหม่ของแต่ละวัน

  const getDay = time => {
    const key = dayOf(time);
    if (!days[key]) {
      days[key] = { time: time, answers: [], tests: [], parts: [], learned: [] };
    }
    return days[key];
  };

  for (const item of data.answers) {
    const day = getDay(item.time);
    day.answers.push(item);
    let name = 'ทบทวน';
    if (isDaily(item)) {
      name = 'Daily Quiz';
    } else if (item.kind !== 'review' && places[item.id]) {
      name = 'บทที่ ' + lessonOf(item.id) + ' ' + places[item.id].part;
    }
    if (!day.parts.includes(name)) {
      day.parts.push(name);
    }
    if (!known.has(item.rule) && rules[item.rule]) {
      known.add(item.rule);
      day.learned.push(rules[item.rule].name);
    }
  }
  for (const test of data.tests) {
    getDay(test.time).tests.push(test);
  }

  for (const key of Object.keys(days).sort().reverse()) {
    const day = days[key];
    const title = new Date(day.time).toLocaleDateString('th-TH', { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' });
    const block = addBlock(box, title);
    addText(block, 'div', 'ทำ ' + day.answers.length + ' ข้อ ถูก ' + countCorrect(day.answers) + ' ข้อ');
    addText(block, 'div', day.parts.join(', '));
    for (const test of day.tests) {
      addText(block, 'div', 'แบบทดสอบบทที่ ' + test.lesson + ': ' + test.score + ' จาก ' + test.total);
    }
    if (day.learned.length > 0) {
      const more = addText(block, 'details', '');
      addText(more, 'summary', 'เรื่องใหม่ที่ได้เรียน ' + day.learned.length + ' เรื่อง');
      const list = addText(more, 'ul', '');
      for (const name of day.learned) {
        addText(list, 'li', name);
      }
    }
  }

  if (!historyUser()) {
    addText(box, 'p', 'ประวัตินี้อยู่ในเครื่องนี้เท่านั้น ถ้าล้างข้อมูลเบราว์เซอร์ ประวัติจะหาย');
  }
  if (data.answers.length > 0 || data.tests.length > 0) {
    showDelete(box);
  }
}

// ถามก่อนลบเสมอ
function showDelete(box) {
  const area = addText(box, 'div', '');
  area.className = 'ask';
  const start = addText(area, 'button', 'ลบประวัติทั้งหมด');
  start.onclick = () => {
    area.replaceChildren();
    addText(area, 'p', '*ลบประวัติทั้งหมดใช่ไหม* ลบแล้วเอากลับมาไม่ได้');
    const keep = addText(area, 'button', 'ไม่ลบ');
    keep.className = 'main';
    keep.onclick = () => {
      area.remove();
      showDelete(box);
    };
    const remove = addText(area, 'button', 'ลบเลย');
    remove.className = 'delete';
    remove.onclick = async () => {
      // ล็อกอินอยู่: ต้องลบของออนไลน์ให้ได้ก่อน ไม่อย่างนั้นประวัติจะกลับมา
      if (historyUser()) {
        remove.disabled = true;
        remove.textContent = 'กำลังลบ';
        const status = await deleteAllHistory();
        if (status !== 'ok') {
          remove.disabled = false;
          remove.textContent = 'ลบเลย';
          showAccount(status);
          window.scrollTo(0, 0);
          return;
        }
      } else {
        deleteHistory();
      }
      data = loadHistory();
      showAll();
      openTab('overview');
      window.scrollTo(0, 0);
    };
  };
}

// ---------- บัญชี ----------

const accountTexts = {
  guest: ['ประวัติอยู่ในเครื่องนี้เท่านั้น ', 'เข้าสู่ระบบเพื่อใช้หลายเครื่อง'],
  wait: ['กำลังอัปเดตประวัติ ', 'บัญชีของฉัน'],
  ok: ['✓ ประวัติเก็บไว้ในบัญชีแล้ว ', 'บัญชีของฉัน'],
  offline: ['✗ ต่ออินเทอร์เน็ตไม่ได้ เรียนต่อได้ แล้วจะส่งให้ภายหลัง ', 'บัญชีของฉัน'],
  login: ['✗ ต้องเข้าสู่ระบบใหม่ ประวัติจึงจะตามไปเครื่องอื่น ', 'เข้าสู่ระบบ']
};

function showAccount(status) {
  const box = find('account');
  box.textContent = accountTexts[status][0];
  const link = addText(box, 'a', accountTexts[status][1]);
  link.href = 'login.html';
  link.className = 'mark';
}

// แสดงของในเครื่องก่อน แล้วค่อยเติมของออนไลน์
async function updateHistory() {
  if (!historyUser()) {
    showAccount('guest');
    return;
  }
  showAccount('wait');
  const before = JSON.stringify(data);
  const status = await syncHistory();
  showAccount(status);
  data = loadHistory();
  if (JSON.stringify(data) !== before) {
    showAll();
  }
}

function start() {
  readLessons();
  showAll();
  openTab('overview');
  updateHistory();
}

// ถ้าเปิดบทเรียนไม่ได้ ก็ยังแสดงสถิติเท่าที่มี
loadFiles(lessonList.map(item => item.file), start, start);

// กดย้อนกลับมาหน้านี้ เบราว์เซอร์อาจแสดงหน้าเดิมที่จำไว้ จึงต้องนับใหม่
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    data = loadHistory();
    showAll();
  }
});
