// หน้าเข้าสู่ระบบ: กรอกอีเมล -> กรอกรหัส -> เข้าสู่ระบบแล้ว

const waitSeconds = 60; // ต้องรอกี่วินาทีจึงขอรหัสใหม่ได้ (Supabase กำหนดไว้ 60)

// อีเมลเตือน: ยังส่งไม่ได้ จึงแสดงเฉพาะตอนเปิด login.html?try=1 ส่งได้แล้วเปลี่ยน false เป็น true
const reminderReady = false;
const reminderOnText = '✓ เปิดอยู่ เราจะส่งอีเมลตอน 1 ทุ่ม เฉพาะวันที่ยังไม่ได้เรียน';
const reminderOffText = 'ปิดอยู่ ถ้าเปิด เราจะส่งอีเมลตอน 1 ทุ่ม เฉพาะวันที่ยังไม่ได้เรียน';

let email = '';
let timer = null;
let canResendAt = 0; // เวลาที่ขอรหัสใหม่ได้

function showBox(name) {
  for (const id of ['emailBox', 'codeBox', 'memberBox']) {
    find(id).hidden = id !== name;
  }
}

function showMessage(text) {
  find('message').textContent = text;
}

// ปิดทุกปุ่มระหว่างรอ จะได้ไม่กดซ้ำ
function setBusy(isBusy) {
  for (const button of document.querySelectorAll('main button')) {
    button.disabled = isBusy || (button.id === 'resend' && Date.now() < canResendAt);
  }
}

// แปลงข้อผิดพลาดของ Supabase เป็นภาษาไทย
function explain(error) {
  if (error.code === 'over_email_send_rate_limit' || error.code === 'over_request_rate_limit') {
    return '✗ ขอรหัสถี่เกินไป รอสักครู่แล้วลองใหม่';
  }
  if (error.code === 'otp_expired') {
    return '✗ รหัสไม่ถูกหรือหมดอายุ ลองดูรหัสในอีเมลฉบับล่าสุด';
  }
  if (error.code === 'email_address_invalid' || error.code === 'validation_failed') {
    return '✗ อีเมลนี้ใช้ไม่ได้ ลองตรวจตัวสะกด';
  }
  // รหัสในวงเล็บช่วยให้คนดูแลเว็บหาสาเหตุได้
  const detail = ' (' + (error.status || 0) + ' ' + (error.code || error.name || 'unknown') + ')';
  if (error.status >= 500) {
    return '✗ ระบบส่งอีเมลขัดข้อง ลองใหม่ภายหลัง' + detail;
  }
  if (!error.status && !error.code) {
    return '✗ ต่ออินเทอร์เน็ตไม่ได้ ตรวจแล้วลองใหม่' + detail;
  }
  return '✗ ทำไม่สำเร็จ ลองใหม่อีกครั้ง' + detail;
}

// ทำงานกับ Supabase หนึ่งอย่าง คืนค่าเมื่อสำเร็จ หรือ null เมื่อไม่สำเร็จ
async function ask(work) {
  setBusy(true);
  showMessage('กำลังทำ รอสักครู่');
  try {
    const result = await work();
    if (result.error) {
      showMessage(explain(result.error));
      return null;
    }
    showMessage('');
    return result.data || {};
  } catch (error) {
    showMessage(explain(error));
    return null;
  } finally {
    setBusy(false);
  }
}

// นับถอยหลังบนปุ่มส่งรหัสใหม่
function startWaiting() {
  canResendAt = Date.now() + waitSeconds * 1000;
  const button = find('resend');
  const tick = () => {
    const left = Math.ceil((canResendAt - Date.now()) / 1000);
    button.disabled = left > 0;
    button.textContent = left > 0 ? 'ส่งรหัสใหม่ได้ใน ' + left + ' วินาที' : 'ส่งรหัสใหม่';
    if (left <= 0) {
      clearInterval(timer);
    }
  };
  clearInterval(timer);
  timer = setInterval(tick, 1000);
  tick();
}

async function sendCode() {
  const sent = await ask(() => online.auth.signInWithOtp({ email: email }));
  if (!sent) {
    return;
  }
  find('sentTo').textContent = 'ส่งรหัสไปที่ ' + email + ' แล้ว ถ้าไม่เจอ ลองดูในอีเมลขยะ';
  find('code').value = '';
  showBox('codeBox');
  find('code').focus();
  startWaiting();
}

function showMember(user) {
  clearInterval(timer);
  find('member').textContent = '✓ เข้าสู่ระบบแล้วด้วย ' + user.email;
  find('guestBox').hidden = true;
  find('deleteBox').hidden = true;
  showBox('memberBox');

  // เพิ่งเข้าเครื่องนี้ ถ้ามีประวัติเก่าในเครื่อง ให้ถามก่อนว่าเป็นของใคร
  const isNew = historyUser() !== user.id;
  setHistoryUser(user.id);
  const count = loadHistory('').answers.length;
  if (isNew && count > 0) {
    find('guest').textContent = 'เครื่องนี้มีประวัติ ' + count + ' ข้อ ที่ทำก่อนเข้าสู่ระบบ เป็นของคุณไหม';
    find('guestBox').hidden = false;
  }
  updateHistory();
  loadReminder();
}

// ---------- อีเมลเตือน ----------
// ในตาราง reminders มีแถวของเรา = เปิด ไม่มี = ปิด

let reminderOn = false;

function showReminder(isOn) {
  reminderOn = isOn;
  find('reminderText').textContent = isOn ? reminderOnText : reminderOffText;
  find('reminderButton').textContent = isOn ? 'ปิดการเตือน' : 'เปิดการเตือน';
  find('reminderBox').hidden = false;
}

async function loadReminder() {
  find('reminderBox').hidden = true;
  if (!reminderReady && !new URLSearchParams(location.search).has('try')) {
    return;
  }
  const user = historyUser();
  const result = await online.from('reminders').select('user_id').eq('user_id', user);
  if (result.error) {
    console.warn('อ่านการเตือนไม่ได้', result.error); // ไม่รู้ว่าเปิดหรือปิด จึงไม่แสดง
    return;
  }
  if (historyUser() === user) {
    showReminder(result.data.length > 0);
  }
}

find('reminderButton').onclick = async () => {
  const user = historyUser();
  const table = online.from('reminders');
  const turnOn = !reminderOn;
  const done = await ask(() => turnOn
    ? table.upsert({ user_id: user }, { onConflict: 'user_id', ignoreDuplicates: true })
    : table.delete().eq('user_id', user));
  if (done) {
    showReminder(turnOn);
    showMessage(turnOn ? '✓ เปิดการเตือนแล้ว' : '✓ ปิดการเตือนแล้ว');
  }
};

// ---------- ประวัติ ----------

// ส่งและรับประวัติ แล้วบอกผล
async function updateHistory() {
  showMessage('กำลังอัปเดตประวัติ');
  const status = await syncHistory();
  if (find('memberBox').hidden) {
    return; // ออกจากระบบไปแล้วระหว่างรอ
  }
  showMessage(status === 'ok'
    ? '✓ ประวัติเก็บไว้ในบัญชีแล้ว'
    : '✗ ยังอัปเดตประวัติไม่ได้ ประวัติยังอยู่ในเครื่องนี้ ต่ออินเทอร์เน็ตแล้วเปิดหน้านี้ใหม่');
}

// กลับไปเป็นคนที่ไม่ล็อกอิน
function showLoggedOut(text) {
  setHistoryUser('');
  showBox('emailBox');
  showMessage(text);
}

find('emailBox').onsubmit = event => {
  event.preventDefault();
  email = find('email').value.trim();
  sendCode();
};

find('codeBox').onsubmit = async event => {
  event.preventDefault();
  const code = find('code').value.replace(/\s/g, '');
  const done = await ask(() => online.auth.verifyOtp({ email: email, token: code, type: 'email' }));
  if (done) {
    showMember(done.user);
  }
};

find('resend').onclick = sendCode;

find('changeEmail').onclick = () => {
  clearInterval(timer);
  showMessage('');
  showBox('emailBox');
};

find('takeGuest').onclick = () => {
  moveGuestHistory(historyUser());
  find('guestBox').hidden = true;
  updateHistory();
};

find('leaveGuest').onclick = () => {
  find('guestBox').hidden = true;
};

find('logout').onclick = async () => {
  setBusy(true);
  const isSaved = await sendHistory() === 'ok';
  // local: ออกเฉพาะเครื่องนี้ เครื่องอื่นยังอยู่ในระบบ
  const done = await ask(() => online.auth.signOut({ scope: 'local' }));
  if (!done) {
    return;
  }
  if (isSaved) {
    deleteHistory(); // เก็บออนไลน์ครบแล้ว ไม่ทิ้งประวัติไว้ในเครื่องที่อาจใช้ร่วมกัน
    showLoggedOut('ออกจากระบบแล้ว ประวัติยังอยู่ในบัญชี');
  } else {
    showLoggedOut('ออกจากระบบแล้ว ประวัติบางส่วนจะส่งเมื่อคุณเข้าสู่ระบบเครื่องนี้อีกครั้ง');
  }
};

find('deleteAccount').onclick = () => {
  find('deleteBox').hidden = false;
  find('keepAccount').focus();
};

find('keepAccount').onclick = () => {
  find('deleteBox').hidden = true;
};

find('confirmDelete').onclick = async () => {
  const done = await ask(() => inTurn(() => online.rpc('delete_my_account')));
  if (!done) {
    return;
  }
  deleteHistory();
  await online.auth.signOut({ scope: 'local' });
  showLoggedOut('✓ ลบบัญชีและประวัติแล้ว');
};

async function start() {
  try {
    await connect();
  } catch (error) {
    showMessage('✗ เปิดระบบล็อกอินไม่ได้ ตรวจอินเทอร์เน็ตแล้วเปิดหน้านี้ใหม่');
    return;
  }
  const result = await online.auth.getSession();
  if (result.data.session) {
    showMember(result.data.session.user);
  } else {
    showBox('emailBox');
  }
}

start();
