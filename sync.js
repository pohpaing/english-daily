// ส่งและรับประวัติกับ Supabase เฉพาะคนที่ล็อกอิน
// ในเครื่อง: รายการที่ส่งขึ้นไปแล้วจะมี sent: true

const pageSize = 1000; // Supabase ให้อ่านครั้งละไม่เกิน 1000 แถว

// ทำทีละงานตามลำดับ จะได้ไม่ส่งและลบพร้อมกัน
let queue = Promise.resolve();
function inTurn(work) {
  queue = queue.then(work, work);
  return queue;
}

// คืนค่า 'ok' พร้อมใช้, 'login' ต้องล็อกอินใหม่, 'offline' ต่อไม่ได้
async function checkOnline() {
  await connect();
  const result = await online.auth.getSession();
  const session = result.data.session;
  if (session && session.user.id === historyUser()) {
    return 'ok';
  }
  return result.error && !(result.error.status >= 400 && result.error.status < 500) ? 'offline' : 'login';
}

// เรียกงานกับ Supabase ถ้าผิดพลาดให้หยุดทันที
async function must(request) {
  const result = await request;
  if (result.error) {
    throw result.error;
  }
  return result.data;
}

function answerKey(item) {
  return item.id + ' ' + item.time;
}

function testKey(item) {
  return item.lesson + ' ' + item.time;
}

// ส่งรายการที่ยังไม่เคยส่ง ส่งซ้ำได้ ฐานข้อมูลจะข้ามแถวที่มีแล้ว
async function push() {
  const user = historyUser();
  const local = loadHistory(user);
  const answers = local.answers.filter(item => !item.sent).slice(0, pageSize);
  const tests = local.tests.filter(item => !item.sent).slice(0, pageSize);

  if (answers.length > 0) {
    const rows = answers.map(item => ({
      question_id: item.id,
      rule: item.rule,
      answer: item.answer,
      correct: item.correct,
      kind: item.kind,
      answered_at: item.time
    }));
    await must(online.from('answers').upsert(rows, { onConflict: 'user_id,question_id,answered_at', ignoreDuplicates: true }));
  }
  if (tests.length > 0) {
    const rows = tests.map(item => ({
      lesson: item.lesson,
      score: item.score,
      total: item.total,
      finished_at: item.time
    }));
    await must(online.from('tests').upsert(rows, { onConflict: 'user_id,lesson,finished_at', ignoreDuplicates: true }));
  }
  if (answers.length === 0 && tests.length === 0) {
    return;
  }

  // อ่านใหม่ก่อนจด เพราะระหว่างส่งอาจมีคำตอบเพิ่ม
  const sentAnswers = new Set(answers.map(answerKey));
  const sentTests = new Set(tests.map(testKey));
  const latest = loadHistory(user);
  for (const item of latest.answers) {
    item.sent = item.sent || sentAnswers.has(answerKey(item));
  }
  for (const item of latest.tests) {
    item.sent = item.sent || sentTests.has(testKey(item));
  }
  if (saveHistory(latest, user)) {
    await push(); // เผื่อยังเหลือ
  }
}

// อ่านทุกแถวของตาราง กฎ RLS คืนมาเฉพาะแถวของคนที่ล็อกอิน
async function readAll(table, timeColumn, nextColumn) {
  const rows = [];
  while (true) {
    const page = await must(online.from(table).select('*')
      .order(timeColumn).order(nextColumn).range(rows.length, rows.length + pageSize - 1));
    rows.push(...page);
    if (page.length < pageSize) {
      return rows;
    }
  }
}

// ออนไลน์เป็นตัวจริง: แทนประวัติในเครื่องด้วยของออนไลน์ แล้วเติมรายการที่ยังไม่ได้ส่ง
async function pull() {
  const user = historyUser();
  const rows = await readAll('answers', 'answered_at', 'question_id');
  const testRows = await readAll('tests', 'finished_at', 'lesson');
  const answers = rows.map(row => ({
    id: row.question_id,
    rule: row.rule,
    answer: row.answer,
    correct: row.correct,
    kind: row.kind,
    time: new Date(row.answered_at).toISOString(),
    sent: true
  }));
  const tests = testRows.map(row => ({
    lesson: row.lesson,
    score: row.score,
    total: row.total,
    time: new Date(row.finished_at).toISOString(),
    sent: true
  }));

  const local = loadHistory(user);
  const byTime = (a, b) => a.time.localeCompare(b.time);
  saveHistory({
    version: 1,
    answers: answers.concat(local.answers.filter(item => !item.sent)).sort(byTime),
    tests: tests.concat(local.tests.filter(item => !item.sent)).sort(byTime)
  }, user);
}

// ทำงานเมื่อออนไลน์พร้อม คืนค่า 'ok', 'login' หรือ 'offline'
function whenOnline(work) {
  return inTurn(async () => {
    if (!historyUser()) {
      return 'login';
    }
    try {
      const status = await checkOnline();
      if (status === 'ok') {
        await work();
      }
      return status;
    } catch (error) {
      console.warn('ต่อกับประวัติออนไลน์ไม่สำเร็จ', error);
      return 'offline';
    }
  });
}

// ส่งอย่างเดียว ใช้หลังตอบแต่ละข้อ
function sendHistory() {
  return whenOnline(push);
}

// ส่งแล้วรับ ใช้ตอนล็อกอินและเปิดหน้าสถิติ
function syncHistory() {
  return whenOnline(async () => {
    await push();
    await pull();
  });
}

// ลบของออนไลน์ก่อน สำเร็จแล้วจึงลบในเครื่อง
function deleteAllHistory() {
  return whenOnline(async () => {
    const result = await must(online.auth.getUser());
    await must(online.from('answers').delete().eq('user_id', result.user.id));
    await must(online.from('tests').delete().eq('user_id', result.user.id));
    deleteHistory();
  });
}
