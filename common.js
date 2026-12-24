// คำสั่งที่ทุกหน้าใช้ร่วมกัน

function find(id) {
  return document.getElementById(id);
}

// เพิ่มข้อความลงในกล่อง คำที่อยู่ระหว่าง * จะเป็นสีเน้น เช่น 'She *runs*.'
function addText(parent, tag, text) {
  const element = document.createElement(tag);
  text.split('*').forEach((piece, index) => {
    if (index % 2 === 1) {
      const mark = document.createElement('span');
      mark.className = 'mark';
      mark.textContent = piece;
      element.append(mark);
    } else {
      element.append(piece);
    }
  });
  parent.append(element);
  return element;
}

// ข้อสอบจำลองใช้คนละหน้ากับบทเรียน
function linkOf(lesson) {
  return (lesson.exam ? 'exam.html?id=' : 'lesson.html?id=') + lesson.id;
}

// เปิดไฟล์บทเรียนทีละไฟล์ ครบแล้วเรียก done ถ้าเปิดไม่ได้เรียก failed
function loadFiles(files, done, failed) {
  if (files.length === 0) {
    done();
    return;
  }
  const script = document.createElement('script');
  script.src = files[0];
  script.onload = () => loadFiles(files.slice(1), done, failed);
  script.onerror = failed;
  document.body.append(script);
}
