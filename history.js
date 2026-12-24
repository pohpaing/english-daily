// ประวัติการเรียน เก็บในเบราว์เซอร์ของเครื่องนี้ (localStorage)
// answers: ทุกครั้งที่กดยืนยันคำตอบ, tests: คะแนนเมื่อทำแบบทดสอบจบ

const historyKey = 'english-daily-history';
const userKey = 'english-daily-user';
const daysToPass = 2; // ต้องตอบถูกกี่วัน (คนละวัน) จึงถือว่าเข้าใจแล้ว
const reviewSize = 5; // ทบทวนครั้งละไม่เกินกี่ข้อ
const passPercent = 70; // แบบทดสอบต้องได้กี่เปอร์เซ็นต์ขึ้นไปจึงถือว่าผ่าน
const examPassPercent = 60; // ข้อสอบจำลองใช้เป้าเดียวกับ TEGS

// รหัสของคนที่ล็อกอินในเครื่องนี้ ว่างคือไม่ได้ล็อกอิน
function historyUser() {
  try {
    return localStorage.getItem(userKey) || '';
  } catch (error) {
    return '';
  }
}

function setHistoryUser(user) {
  try {
    if (user) {
      localStorage.setItem(userKey, user);
    } else {
      localStorage.removeItem(userKey);
    }
  } catch (error) {
    // เครื่องนี้เก็บข้อมูลไม่ได้
  }
}

// แต่ละบัญชีมีประวัติแยกกัน คนที่ไม่ล็อกอินใช้ชื่อเดิม
function keyOf(user) {
  return user ? historyKey + '-' + user : historyKey;
}

function loadHistory(user = historyUser()) {
  try {
    const saved = JSON.parse(localStorage.getItem(keyOf(user)));
    if (saved && Array.isArray(saved.answers) && Array.isArray(saved.tests)) {
      return saved;
    }
  } catch (error) {
    // อ่านไม่ได้ เช่น เบราว์เซอร์ปิดการเก็บข้อมูล ให้เริ่มจากว่าง
  }
  return { version: 1, answers: [], tests: [] };
}

// คืนค่า true ถ้าเก็บสำเร็จ
function saveHistory(data, user = historyUser()) {
  try {
    localStorage.setItem(keyOf(user), JSON.stringify(data));
    return true;
  } catch (error) {
    return false;
  }
}

function deleteHistory(user = historyUser()) {
  try {
    localStorage.removeItem(keyOf(user));
    for (const key of examKeys(user)) {
      localStorage.removeItem(key);
    }
    localStorage.removeItem(placeKey(user));
    return true;
  } catch (error) {
    return false;
  }
}

// ย้ายประวัติที่ทำก่อนล็อกอินเข้าบัญชี
function moveGuestHistory(user) {
  const guest = loadHistory('');
  const mine = loadHistory(user);
  const byTime = (a, b) => a.time.localeCompare(b.time);
  mine.answers = mine.answers.concat(guest.answers).sort(byTime);
  mine.tests = mine.tests.concat(guest.tests).sort(byTime);
  if (saveHistory(mine, user)) {
    moveGuestExams(user);
    moveGuestPlaces(user);
    deleteHistory('');
  }
}

// ---------- ข้อสอบที่ทำค้างไว้ อยู่ในเครื่องนี้เท่านั้น ----------

function examKey(lessonNumber, user = historyUser()) {
  return keyOf(user) + '-exam-' + lessonNumber;
}

function examKeys(user) {
  return Object.keys(localStorage).filter(key => key.startsWith(examKey('', user)));
}

function loadExam(lessonNumber) {
  try {
    return JSON.parse(localStorage.getItem(examKey(lessonNumber)));
  } catch (error) {
    return null;
  }
}

function saveExam(lessonNumber, state) {
  try {
    localStorage.setItem(examKey(lessonNumber), JSON.stringify(state));
    return true;
  } catch (error) {
    return false;
  }
}

// ล็อกอินระหว่างทำข้อสอบ: ย้ายที่ทำค้างไว้ไปด้วย ถ้าบัญชีมีของตัวเองแล้วใช้ของบัญชี
function moveGuestExams(user) {
  try {
    for (const key of examKeys('')) {
      const target = key.replace(keyOf(''), keyOf(user));
      if (!localStorage.getItem(target)) {
        localStorage.setItem(target, localStorage.getItem(key));
      }
    }
  } catch (error) {
    // ย้ายไม่ได้ ไม่เป็นไร การล็อกอินต้องไปต่อได้
  }
}

// ---------- บทเรียนที่ทำค้างไว้ อยู่ในเครื่องนี้เท่านั้น ----------
// เก็บเป็น { เลขบท: { part, question, score, retrying } } question -1 คือจอเรียน

function placeKey(user = historyUser()) {
  return keyOf(user) + '-place';
}

function loadPlaces(user = historyUser()) {
  try {
    return JSON.parse(localStorage.getItem(placeKey(user))) || {};
  } catch (error) {
    return {};
  }
}

// ไม่ใส่ place = ลบที่ค้างไว้ของบทนั้น
function savePlace(lessonNumber, place) {
  const places = loadPlaces();
  places[lessonNumber] = place;
  try {
    localStorage.setItem(placeKey(), JSON.stringify(places));
  } catch (error) {
    // เครื่องนี้เก็บข้อมูลไม่ได้ เรียนต่อได้ตามปกติ
  }
}

// ล็อกอินระหว่างเรียน: ถ้าบัญชีมีที่ค้างไว้ของบทเดียวกันแล้วใช้ของบัญชี
function moveGuestPlaces(user) {
  try {
    localStorage.setItem(placeKey(user), JSON.stringify({ ...loadPlaces(''), ...loadPlaces(user) }));
  } catch (error) {
    // ย้ายไม่ได้ ไม่เป็นไร การล็อกอินต้องไปต่อได้
  }
}

function canSaveHistory() {
  return saveHistory(loadHistory());
}

// kind: main ข้อหลัก, retry ข้อสำรอง, test แบบทดสอบ, review ทบทวน
function saveAnswer(question, answer, kind) {
  const data = loadHistory();
  data.answers.push({
    id: question.id,
    rule: question.rule,
    answer: answer,
    correct: answer === question.correct,
    kind: kind,
    time: new Date().toISOString()
  });
  return saveHistory(data);
}

function saveTest(lessonNumber, score, total) {
  const data = loadHistory();
  data.tests.push({
    lesson: lessonNumber,
    score: score,
    total: total,
    time: new Date().toISOString()
  });
  return saveHistory(data);
}

function isPassScore(score, total, percent = passPercent) {
  return score / total * 100 >= percent;
}

// เลขบทที่เคยผ่านแบบทดสอบอย่างน้อย 1 ครั้ง
function passedLessons(tests) {
  const exams = lessonList.filter(item => item.exam).map(item => item.id);
  const percentOf = test => exams.includes(test.lesson) ? examPassPercent : passPercent;
  return new Set(tests.filter(test => isPassScore(test.score, test.total, percentOf(test))).map(test => test.lesson));
}

// บทที่ควรเรียนต่อ: บทถัดจากบทไกลที่สุดที่ผ่าน ถ้าไม่มีแล้วให้กลับไปบทแรกที่ยังไม่ผ่าน
function findNextLesson(passed) {
  const last = Math.max(0, ...passed);
  return lessonList.find(item => item.id > last) || lessonList.find(item => !passed.has(item.id));
}

// วันที่ตามเวลาของเครื่อง เช่น '2026-12-23'
function dayOf(time) {
  const date = new Date(time);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return date.getFullYear() + '-' + month + '-' + day;
}

// เรียนต่อเนื่องกี่วัน นับถอยหลังจากวันนี้ ถ้าวันนี้ยังไม่ได้เรียนให้นับจากเมื่อวาน
function countStreak(answers) {
  const studied = new Set(answers.map(item => dayOf(item.time)));
  const day = new Date();
  if (!studied.has(dayOf(day))) {
    day.setDate(day.getDate() - 1);
  }
  let count = 0;
  while (studied.has(dayOf(day))) {
    count = count + 1;
    day.setDate(day.getDate() - 1);
  }
  return count;
}

// คำตอบของ Daily Quiz มีรหัสขึ้นต้นด้วย d- เช่น d-001 หรือ d-7-14 (ข้อ 7-14 จากบทเรียน)
const dailyStart = 'd-';

function isDaily(item) {
  return item.id.startsWith(dailyStart);
}

// เลขบทจากรหัสข้อ เช่น '2-05r' คือบทที่ 2
function lessonOf(id) {
  return Number(id.split('-')[0]);
}

// สรุปผลของแต่ละกฎ
// status: review ควรทบทวน, passed เข้าใจแล้ว, new เรียนแล้วยังไม่เคยพลาด
function summarizeRules(answers) {
  const result = {};
  for (const item of answers) {
    if (!result[item.rule]) {
      result[item.rule] = { rule: item.rule, wrong: 0, lastWrong: null, correctDays: [] };
    }
    const summary = result[item.rule];
    if (item.correct) {
      const day = dayOf(item.time);
      if (!summary.correctDays.includes(day)) {
        summary.correctDays.push(day);
      }
    } else {
      // พลาดเมื่อไร เริ่มนับวันที่ตอบถูกใหม่
      summary.wrong = summary.wrong + 1;
      summary.lastWrong = item;
      summary.correctDays = [];
    }
  }

  for (const summary of Object.values(result)) {
    if (summary.correctDays.length >= daysToPass) {
      summary.status = 'passed';
    } else if (summary.wrong > 0) {
      summary.status = 'review';
    } else {
      summary.status = 'new';
    }
  }
  return Object.values(result);
}

// กฎที่ควรทบทวน: เรื่องที่วันนี้ยังไม่ได้ตอบถูกมาก่อน แล้วเรียงตามจำนวนครั้งที่พลาด
function rulesToReview(answers) {
  const today = dayOf(new Date());
  const doneToday = item => Number(item.correctDays.includes(today));
  return summarizeRules(answers)
    .filter(item => item.status === 'review' && rules[item.rule])
    .sort((a, b) => doneToday(a) - doneToday(b) || b.wrong - a.wrong);
}
