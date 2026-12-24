// Daily Quiz วันละ 1 ข้อในหน้าแรก
// โจทย์มาจาก lessons/daily.js ก่อน ถ้าตอบครบแล้วใช้โจทย์จากบทที่ผ่านแล้วแทน

let dailyShown = '';     // วันและข้อที่แสดงอยู่ จะได้ไม่ล้างคำตอบที่กำลังเลือก
let dailyPicked = -1;    // ตัวเลือกที่แตะไว้ ยังไม่ยืนยัน
let dailyRound = 0;      // กันผลจากการเปิดไฟล์รอบเก่ามาทับรอบใหม่

// เลขที่ได้จากวันที่ วันเดียวกันได้เลขเดิมเสมอ
function numberOfDay(day) {
  return [...day].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7);
}

// เลือกข้อของวันนี้: ข้อที่ยังไม่เคยตอบก่อน ถ้าไม่มีให้ใช้ข้อที่ตอบไว้นานที่สุด
function chooseDaily(list, answers, day, inOrder) {
  const lastTime = {};
  answers.filter(isDaily).forEach(item => {
    lastTime[item.id] = item.time;
  });
  const fresh = list.filter(question => !lastTime[question.id]);
  if (fresh.length > 0) {
    return fresh[inOrder ? 0 : numberOfDay(day) % fresh.length];
  }
  return [...list].sort((a, b) => lastTime[a.id].localeCompare(lastTime[b.id]))[0];
}

// โจทย์จากบทเรียนที่ใช้ในกล่องนี้ได้: เติมคำในช่องว่าง ไม่มีเสียงและไม่มีเรื่องให้อ่าน
function lessonQuestions(lessons) {
  return lessons.flatMap(id => lessonData[id].parts)
    .filter(part => !part.isTest && !part.passage)
    .flatMap(part => part.questions)
    .filter(question => question.text.includes('___') && !question.say && !question.passage)
    .map(question => ({ ...question, id: dailyStart + question.id }));
}

function showDaily() {
  dailyRound = dailyRound + 1;
  const round = dailyRound;
  const data = loadHistory();
  const day = dayOf(new Date());
  const done = data.answers.find(item => isDaily(item) && dayOf(item.time) === day);

  const passed = passedLessons(data.tests);
  const isNew = passed.size === 0;
  const lessons = isNew ? [1] : lessonList.filter(item => passed.has(item.id) && !item.exam).map(item => item.id);
  const bank = dailyList.filter(question => lessons.includes(question.lesson));
  const used = new Set(data.answers.map(item => item.id));

  // ยังมีข้อใหม่ในคลัง หรือตอบข้อในคลังไปแล้ววันนี้ ไม่ต้องเปิดไฟล์บทเรียน
  const fromBank = done ? dailyList.find(question => question.id === done.id) : null;
  if (fromBank || (!done && bank.some(question => !used.has(question.id)))) {
    paintDaily(fromBank || chooseDaily(bank, data.answers, day, isNew), done, day);
    return;
  }

  const files = lessonList.filter(item => lessons.includes(item.id) && !lessonData[item.id]).map(item => item.file);
  loadFiles(files, () => {
    if (round !== dailyRound) {
      return;
    }
    const list = lessonQuestions(lessons);
    const question = done ? list.find(item => item.id === done.id) : chooseDaily([...bank, ...list], data.answers, day, false);
    paintDaily(question, done, day);
  }, () => paintDaily(null));
}

function paintDaily(question, done, day) {
  const box = find('daily');
  box.hidden = !question;
  const shown = question ? [day, question.id, Boolean(done)].join() : '';
  if (shown === dailyShown) {
    return;
  }
  dailyShown = shown;
  dailyPicked = -1;
  box.replaceChildren();
  if (!question) {
    return;
  }

  const head = addText(box, 'div', '');
  head.className = 'dailyHead';
  addText(head, 'h2', 'Daily Quiz').lang = 'en';
  addText(head, 'span', done ? 'ข้อใหม่มาพรุ่งนี้' : 'วันละ 1 ข้อ');

  // 'คำไทย: ประโยคอังกฤษ' แยกเป็น 2 บรรทัด
  const pieces = question.text.match(/^([^:]*[ก-๙][^:]*): (.+)$/s);
  if (pieces) {
    addText(box, 'div', pieces[1]);
  }
  const answer = done ? '*' + done.answer + '*' : '___';
  const sentence = addText(box, 'p', (pieces ? pieces[2] : question.text).replace('___', () => answer));
  sentence.className = 'sentence';

  if (done) {
    showDailyResult(box, question, done);
    return;
  }

  const pair = addText(box, 'div', '');
  pair.className = 'pair';
  const confirm = addText(box, 'button', 'ยืนยันคำตอบ');
  confirm.className = 'dailyGo';
  confirm.disabled = true;
  const buttons = question.choices.map((choice, index) => {
    const button = addText(pair, 'button', choice);
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => {
      dailyPicked = index;
      buttons.forEach((other, number) => other.setAttribute('aria-pressed', String(number === index)));
      confirm.disabled = false;
    };
    return button;
  });

  confirm.onclick = () => {
    // เปิดค้างไว้ข้ามวัน หรือตอบจากแท็บอื่นแล้ว ให้แสดงข้อที่ถูกต้องของวันนี้แทน
    const today = dayOf(new Date());
    const already = loadHistory().answers.some(item => isDaily(item) && dayOf(item.time) === today);
    if (day === today && !already) {
      // ฐานข้อมูลรู้จัก 4 ชนิด Daily Quiz นับเป็นการทบทวน
      const answer = question.choices[dailyPicked];
      if (!saveAnswer(question, answer, 'review')) {
        paintDaily(question, { answer: answer, correct: answer === question.correct }, day); // เครื่องนี้เก็บไม่ได้ แสดงผลอย่างเดียว
        return;
      }
      if (historyUser()) {
        syncHistory();
      }
    }
    showHome();
    find('dailyResult')?.focus();
  };
}

function showDailyResult(box, question, done) {
  const result = addText(box, 'div', '');
  result.id = 'dailyResult';
  result.tabIndex = -1;
  addText(result, 'strong', done.correct ? '*✓ ถูกต้อง*' : '✗ ยังไม่ใช่ คำตอบที่ถูกคือ *' + question.correct + '*');
  if (rules[question.rule]) {
    addText(result, 'div', 'กฎ: ' + rules[question.rule].name);
  }
  addText(result, 'div', question.why);
  if (question.thai) {
    addText(result, 'div', 'แปลว่า: ' + question.thai); // โจทย์จากบทเรียนที่ยังไม่บอกคำแปล
  }
}
