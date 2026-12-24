// สั่งให้ของที่ใช้กล่องเดิมแต่เปลี่ยนข้อความ เด้งใหม่อีกครั้ง เช่น โจทย์ข้อถัดไป
// จังหวะการเด้งของทั้งเว็บอยู่ใน style.css (movePop และ --move-time)

function replay(parts) {
  for (const part of parts) {
    part.style.animation = 'none';
  }
  document.body.offsetWidth; // ให้เบราว์เซอร์รับรู้ก่อน แล้วค่อยเริ่มใหม่
  for (const part of parts) {
    part.style.animation = '';
  }
}

// ข้อความใน id นี้เปลี่ยนเมื่อไร ให้ parts เด้ง
function replayWhenChanged(id, parts) {
  const watched = find(id);
  if (!watched) {
    return;
  }
  let last = watched.textContent;
  new MutationObserver(() => {
    if (watched.textContent !== last) {
      last = watched.textContent;
      replay(parts.filter(Boolean));
    }
  }).observe(watched, { childList: true, characterData: true, subtree: true });
}

// เลขข้อเปลี่ยนแปลว่าขึ้นข้อใหม่ ของทั้งจอโจทย์จึงเด้งพร้อมกัน
replayWhenChanged('count', [document.querySelector('#quiz .count'), find('verb'), find('question'), find('passage'), find('listen')]);
replayWhenChanged('question', [find('question')]);
replayWhenChanged('next', [find('next')]);
replayWhenChanged('back', [find('back')]);

// หน้าแรกเด้งเฉพาะตอนเปิดหน้า ไม่เด้งซ้ำเมื่อตอบ Daily Quiz
setTimeout(() => document.body.classList.remove('starting'), 1500);
