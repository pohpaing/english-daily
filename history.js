// ประวัติการเรียน เก็บในเบราว์เซอร์ของเครื่องนี้ (localStorage)
// answers: ทุกครั้งที่กดยืนยันคำตอบ, tests: คะแนนเมื่อทำแบบทดสอบจบ

const historyKey = 'english-daily-history';
const daysToPass = 2; // ต้องตอบถูกกี่วัน (คนละวัน) จึงถือว่าเข้าใจแล้ว
const reviewSize = 5; // ทบทวนครั้งละไม่เกินกี่ข้อ

function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(historyKey));
    if (saved && Array.isArray(saved.answers) && Array.isArray(saved.tests)) {
      return saved;
    }
  } catch (error) {
    // อ่านไม่ได้ เช่น เบราว์เซอร์ปิดการเก็บข้อมูล ให้เริ่มจากว่าง
  }
  return { version: 1, answers: [], tests: [] };
}

// คืนค่า true ถ้าเก็บสำเร็จ
function saveHistory(data) {
  try {
    localStorage.setItem(historyKey, JSON.stringify(data));
    return true;
  } catch (error) {
    return false;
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

function deleteHistory() {
  try {
    localStorage.removeItem(historyKey);
    return true;
  } catch (error) {
    return false;
  }
}

// วันที่ตามเวลาของเครื่อง เช่น '2026-12-23'
function dayOf(time) {
  const date = new Date(time);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return date.getFullYear() + '-' + month + '-' + day;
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
