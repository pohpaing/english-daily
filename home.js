// หน้าแรก: แสดงบทเรียนแยกตามช่วง บทที่ผ่านแล้ว และปุ่มเรียนต่อ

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
    button.href = 'lesson.html?id=' + next.id;
  }
  showStages(passed, next);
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
      link.href = 'lesson.html?id=' + lesson.id;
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
