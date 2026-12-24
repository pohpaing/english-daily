// หน้าแรก: แสดงบทเรียนแยกตามช่วง บทที่ผ่านแล้ว และปุ่มเรียนต่อ

// ข้อความในกรอบ "วันนี้" ตอนที่ยังไม่ได้เริ่ม แก้ได้ตามใจ
const notYetMessage = 'ยังไม่ได้เริ่ม ทำสักนิดก็ยังดี';

// บทที่ควรเรียนต่อ: บทถัดจากบทไกลที่สุดที่ผ่าน ถ้าไม่มีแล้วให้กลับไปบทแรกที่ยังไม่ผ่าน
function findNextLesson(passed) {
  const last = Math.max(0, ...passed);
  return lessonList.find(item => item.id > last) || lessonList.find(item => !passed.has(item.id));
}

function showHome() {
  const data = loadHistory();
  const passed = passedLessons(data.tests);
  const next = findNextLesson(passed);

  const button = find('continue');
  button.hidden = !next;
  find('allDone').hidden = Boolean(next);
  if (next) {
    const word = data.answers.length === 0 ? 'เริ่มเรียน' : 'เรียนต่อ';
    button.textContent = word + ': บทที่ ' + next.id;
    button.href = linkOf(next);
  }
  showToday(data.answers);
  showStages(passed, next);
}

// สรุปของวันนี้ คนที่ยังไม่เคยเรียนไม่ต้องแสดง
function showToday(answers) {
  const box = find('today');
  box.hidden = answers.length === 0;
  box.replaceChildren();

  const today = dayOf(new Date());
  const done = answers.filter(item => dayOf(item.time) === today);
  const right = done.filter(item => item.correct).length;
  addText(box, 'strong', 'วันนี้');
  addText(box, 'div', done.length > 0 ? 'ทำ ' + done.length + ' ข้อ ถูก ' + right + ' ข้อ' : notYetMessage);

  const streak = countStreak(answers);
  if (streak >= 2) {
    addText(box, 'div', 'เรียนต่อเนื่อง *' + streak + ' วัน*' + (done.length > 0 ? '' : ' เรียนวันนี้เพื่อนับต่อ'));
  }

  // เรื่องที่วันนี้ตอบถูกแล้ว พรุ่งนี้ค่อยทบทวนต่อ
  const review = rulesToReview(answers);
  const waiting = review.filter(item => !item.correctDays.includes(today));
  if (waiting.length > 0) {
    addText(box, 'a', 'ทบทวน ' + waiting.length + ' เรื่องที่เคยพลาด').href = 'lesson.html?review=1';
  } else if (review.length > 0) {
    addText(box, 'div', '✓ วันนี้ทบทวนครบแล้ว');
  }
}

function showStages(passed, next) {
  const box = find('lessons');
  // จำช่วงที่เปิดอยู่ไว้ เผื่อหน้านี้แสดงใหม่หลังรับประวัติออนไลน์
  const opened = [...box.querySelectorAll('details[open]')].map(item => item.dataset.stage);
  box.replaceChildren();

  for (const stage of new Set(lessonList.map(item => item.stage))) {
    const lessons = lessonList.filter(item => item.stage === stage);
    const count = lessons.filter(item => passed.has(item.id)).length;

    const group = addText(box, 'details', '');
    group.className = 'block stage';
    group.dataset.stage = stage;
    group.open = opened.includes(stage) || lessons.includes(next);

    const summary = addText(group, 'summary', '');
    addText(summary, 'strong', stage);
    const result = 'ผ่าน ' + count + '/' + lessons.length + ' บท';
    addText(summary, 'span', count === lessons.length ? '*✓ ' + result + '*' : result);

    for (const lesson of lessons) {
      const link = addText(group, 'a', '');
      link.href = linkOf(lesson);
      addText(link, 'strong', lesson.id + '. ' + lesson.title);
      addText(link, 'span', passed.has(lesson.id) ? '*✓ ผ่านแล้ว*' : lesson.time);
    }
  }
}

// คนที่ล็อกอิน: รับประวัติจากเครื่องอื่น แล้วแสดงใหม่ถ้ามีอะไรเปลี่ยน
async function updateHome() {
  if (!historyUser()) {
    return;
  }
  const before = JSON.stringify(loadHistory());
  await syncHistory();
  if (JSON.stringify(loadHistory()) !== before) {
    showHome();
  }
}

showHome();
updateHome();

// กดย้อนกลับมาหน้านี้ เบราว์เซอร์อาจแสดงหน้าเดิมที่จำไว้ จึงต้องนับใหม่
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    showHome();
  }
});

// เปิดหน้านี้ค้างไว้ข้ามวัน: กลับมาดูแล้วต้องเป็นของวันใหม่
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    showToday(loadHistory().answers);
  }
});
