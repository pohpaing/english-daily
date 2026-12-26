// ปุ่ม "แจ้งข้อนี้" ใต้เฉลย ส่งแค่รหัสข้อกับเหตุผล ไม่ส่งว่าใครแจ้ง

// ชื่อด้านซ้ายต้องตรงกับ database/reports.sql ข้อความด้านขวาแก้ได้
const reportReasons = {
  question: 'อ่านโจทย์ไม่เข้าใจ',
  answer: 'อ่านเฉลยไม่เข้าใจ',
  wrong: 'คิดว่าเฉลยผิด',
  sound: 'เสียงมีปัญหา'
};

const reported = new Set(); // ข้อที่แจ้งแล้วในรอบนี้ กันแจ้งซ้ำ

async function sendReport(id, reason) {
  await connect();
  const result = await online.rpc('report_question', { question: id, why: reason });
  if (result.error) {
    throw result.error;
  }
}

function showReport(box, question) {
  box.replaceChildren();
  if (reported.has(question.id)) {
    addText(box, 'p', '✓ แจ้งข้อนี้แล้ว ขอบคุณ');
    return;
  }

  const open = addText(box, 'button', 'แจ้งข้อนี้');
  open.className = 'link';
  open.setAttribute('aria-expanded', 'false');

  const message = addText(box, 'p', ''); // อยู่เหนือตัวเลือก จะได้ไม่ถูกปุ่มล่างจอบัง
  message.setAttribute('role', 'status');

  const list = addText(box, 'div', '');
  list.className = 'block';
  list.hidden = true;
  addText(list, 'strong', 'ข้อนี้เป็นอย่างไร');

  open.onclick = () => {
    list.hidden = !list.hidden;
    open.textContent = list.hidden ? 'แจ้งข้อนี้' : 'ไม่แจ้งแล้ว';
    open.setAttribute('aria-expanded', String(!list.hidden));
    message.textContent = '';
    if (!list.hidden) {
      list.scrollIntoView({ block: 'nearest' });
    }
  };

  const buttons = Object.keys(reportReasons)
    .filter(reason => reason !== 'sound' || question.say) // ข้อที่ไม่มีเสียงไม่ต้องถามเรื่องเสียง
    .map(reason => {
      const button = addText(list, 'button', reportReasons[reason]);
      button.onclick = async () => {
        buttons.forEach(other => { other.disabled = true; });
        message.textContent = 'กำลังส่ง';
        try {
          await sendReport(question.id, reason);
          reported.add(question.id);
          open.remove();
          list.remove();
          message.textContent = '✓ ขอบคุณ เราจะไปดูข้อนี้';
        } catch (error) {
          console.warn('แจ้งข้อนี้ไม่ได้', error);
          buttons.forEach(other => { other.disabled = false; });
          message.textContent = '✗ ยังส่งไม่ได้ ตรวจอินเทอร์เน็ตแล้วกดอีกครั้ง';
        }
      };
      return button;
    });
}
