// หน้ากริยา 3 ช่อง: รายชื่อคำอยู่ใน lessons/verbs.js

const verbUses = [
  { name: 'ช่อง 1 (V1) รูปเดิม', points: ['เรื่องที่ทำประจำ: I *go* to work every day.', 'หลัง do, did, can, will, would: Did you *go*?'] },
  { name: 'ช่อง 2 (V2) อดีต', points: ['เรื่องที่ผ่านไปแล้ว: I *went* to work yesterday.', 'หลัง if เรื่องสมมติ: If I *had* a car, I would go.'] },
  { name: 'ช่อง 3 (V3)', points: ['หลัง have, has: She has *gone* home.', 'หลัง is, are, was, were แบบถูกกระทำ: The car was *sold*.'] }
];

function showUses() {
  for (const use of verbUses) {
    const block = addText(find('uses'), 'div', '');
    block.className = 'block';
    addText(block, 'strong', use.name);
    for (const point of use.points) {
      addText(block, 'div', point);
    }
  }
}

function showGroups() {
  verbGroups.forEach((group, index) => {
    const box = addText(find('groups'), 'details', '');
    box.className = 'block verbs';
    const summary = addText(box, 'summary', '');
    addText(summary, 'strong', (index + 1) + '. ' + group.name);
    addText(summary, 'span', 'เช่น ' + group.verbs[0].forms.join(', '));
    addText(box, 'p', group.note);
    for (const verb of group.verbs) {
      showVerb(box, verb);
    }
  });
}

// 1 คำเป็น 1 ปุ่ม: 3 ช่องเรียงกัน ความหมายอยู่ข้างล่าง
function showVerb(box, verb) {
  const button = addText(box, 'button', '');
  for (const form of verb.forms) {
    addText(button, 'strong', form).lang = 'en';
  }
  addText(button, 'span', verb.meaning);
  button.onclick = () => speak(verb.say || verb.forms.join(', '));
}

// มาจากบทเรียน เช่น verbs.html?id=13&part=1 ให้กลับไปตอนเดิม
function showBack() {
  const params = new URLSearchParams(location.search);
  const lesson = lessonList.find(item => item.id === Number(params.get('id')));
  if (lesson) {
    find('back').textContent = '← บทที่ ' + lesson.id;
    find('back').href = 'lesson.html?id=' + lesson.id + '&part=' + Number(params.get('part'));
  }
}

showBack();
showUses();
showGroups();
