// หน้าแรก: สรุปของวันนี้ ปุ่มเรียนต่อ การ์ดบทเรียนแยกตามช่วง และทางลัดท้ายหน้า
// Daily Quiz อยู่ใน daily.js เมฆอยู่ใน sky.js ข้อความจางอยู่ใน fade.js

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
    const word = data.answers.every(isDaily) ? 'เริ่มเรียน' : 'เรียนต่อ';
    button.textContent = word + ': บทที่ ' + next.id;
    button.href = linkOf(next);
  }
  showDaily();
  showToday(data.answers);
  showStages(passed, next);
  showEnd(next);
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

// ---------- การ์ดบทเรียน ----------

// การ์ดช่วงบทเรียนแบบลอย กดแล้วการ์ดของแต่ละบทคลี่ออกมาซ้อนกันเป็นชั้น

let openStage = ''; // ช่วงที่คลี่อยู่ ว่างคือปิดหมด

const foldTime = 600; // ใช้เวลาเก็บการ์ดกี่มิลลิวินาที

// เปิดทีละช่วง หน้าจะได้ไม่ยาว ส่วน isQuick คือปิดช่วงเก่าทันที ใช้เมื่อต้องเลื่อนหน้าไปด้วย
function openOnly(stage, isQuick = false) {
  openStage = stage;
  document.querySelectorAll('.pile').forEach(pile => {
    pile.dispatchEvent(new CustomEvent('stage-change', { detail: isQuick }));
  });
}

// การ์ดเด้งกลับเข้าไปหลังกล่อง และกล่องล่าง ๆ เลื่อนขึ้นมาพร้อมกัน
function foldCards(group, sheets) {
  const height = sheets.offsetHeight;
  group.style.setProperty('--fold-time', foldTime + 'ms');
  group.classList.add('folding');
  for (const card of sheets.children) {
    card.style.setProperty('--back', 10 - card.offsetTop + 'px');
  }
  sheets.style.height = height + 'px';
  sheets.offsetWidth; // ให้เบราว์เซอร์รับรู้ความสูงเดิมก่อน แล้วค่อยหด
  sheets.style.height = 0;
}

// การ์ดของ 1 บท
function makeCard(box, lesson, passed, next) {
  const card = addText(box, 'a', '');
  card.className = lesson === next ? 'sheet isNext' : 'sheet';
  card.href = linkOf(lesson);
  const top = addText(card, 'span', '');
  top.className = 'sheetTop';
  addText(top, 'span', 'บทที่ ' + lesson.id);
  addText(top, 'span', passed.has(lesson.id) ? '*✓ ผ่านแล้ว*' : lesson.time);
  addText(card, 'strong', lesson.title.replace(/ ๆ/g, '\u00a0ๆ'));
  const isNext = lesson === next;
  const action = addText(card, 'span', isNext ? 'เรียนบทนี้ต่อ' : passed.has(lesson.id) ? 'ทบทวนบทนี้' : 'เปิดบทนี้');
  action.className = isNext ? 'sheetGo next' : 'sheetGo';
  return card;
}

function showStages(passed, next) {
  const box = find('lessons');
  box.replaceChildren();
  [...new Set(lessonList.map(item => item.stage))].forEach((stage, index) => {
    const lessons = lessonList.filter(item => item.stage === stage);
    const count = lessons.filter(item => passed.has(item.id)).length;

    const group = addText(box, 'section', '');
    group.className = 'pile';
    const lid = addText(group, 'button', '');
    lid.className = 'lid';
    lid.setAttribute('aria-expanded', 'false');
    const number = addText(lid, 'span', String(index + 1));
    number.className = 'lidNumber';
    const words = addText(lid, 'span', '');
    words.className = 'lidWords';
    addText(words, 'strong', stage.replace(/^ช่วงที่ \d+: /, ''));
    const info = addText(words, 'span', '');
    info.className = 'lidInfo';
    const first = lessons[0].id;
    const last = lessons[lessons.length - 1].id;
    addText(info, 'span', 'บท ' + (first === last ? first : first + '-' + last));
    const result = 'ผ่าน ' + count + '/' + lessons.length;
    addText(info, 'span', count === lessons.length ? '*✓ ' + result + '*' : result);
    const bar = addText(words, 'span', '');
    bar.className = 'bar';
    addText(bar, 'i', '').style.width = (count / lessons.length * 100) + '%';

    const sheets = addText(group, 'div', '');
    sheets.className = 'sheets';
    let folding = 0;
    const show = (isOpen, isQuick) => {
      if (isOpen === group.classList.contains('open')) {
        return;
      }
      clearTimeout(folding);
      group.classList.remove('folding');
      sheets.style.height = '';
      group.classList.toggle('open', isOpen);
      lid.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        sheets.replaceChildren();
        lessons.forEach((lesson, order) => {
          makeCard(sheets, lesson, passed, next).style.setProperty('--order', order);
        });
      } else if (isQuick || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        sheets.replaceChildren();
      } else {
        foldCards(group, sheets);
        folding = setTimeout(() => {
          group.classList.remove('folding');
          sheets.style.height = '';
          sheets.replaceChildren();
        }, foldTime);
      }
    };
    show(openStage === stage);
    group.addEventListener('stage-change', event => show(openStage === stage, event.detail));
    lid.onclick = () => openOnly(openStage === stage ? '' : stage);
  });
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

// ---------- ท้ายหน้า ----------

// ปุ่มใหญ่ท้ายหน้าไปบทเดียวกับปุ่มด้านบน
function showEnd(next) {
  find('endGo').hidden = !next;
  find('endGo').textContent = find('continue').textContent;
  find('endGo').href = find('continue').href;
  find('endNote').textContent = next ? next.title + ' ' + next.time : '✓ ผ่านครบทุกบทแล้ว';
  find('accountLink').textContent = historyUser() ? 'บัญชีของฉัน' : 'เข้าสู่ระบบ';
}

function scrollStyle() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
}

// กดชื่อช่วง: เลื่อนขึ้นไปแล้วคลี่การ์ดของช่วงนั้น
[...new Set(lessonList.map(item => item.stage))].forEach((stage, index) => {
  const button = addText(find('mapStages'), 'button', stage.replace(/^ช่วงที่ \d+: /, ''));
  button.onclick = () => {
    const lid = document.querySelectorAll('.lid')[index];
    openOnly(stage, true);
    lid.parentNode.scrollIntoView({ behavior: scrollStyle() });
    lid.focus({ preventScroll: true });
  };
});

find('toTop').onclick = () => window.scrollTo({ top: 0, behavior: scrollStyle() });

// ---------- เริ่มทำงาน ----------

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
    showDaily();
    showToday(loadHistory().answers);
  }
});
