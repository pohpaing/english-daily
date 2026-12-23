// หน้าเคล็ดลับ: นำกฎใน lessons/rules.js มาแสดงแยกตามบท
// เพิ่มบทหรือกฎใหม่แล้ว หน้านี้แสดงให้เอง

function showTips() {
  const box = find('tips');
  let stage = '';
  for (const lesson of lessonList) {
    const lessonRules = Object.values(rules).filter(rule => rule.lesson === lesson.id);
    if (lessonRules.length === 0) {
      continue; // บทนี้ยังไม่มีกฎ ข้ามไปบทถัดไป
    }
    if (lesson.stage !== stage) {
      stage = lesson.stage;
      addText(box, 'h2', stage);
    }

    // details คือกล่องที่กดเปิดและปิดได้ ส่วน summary คือหัวข้อที่ใช้กด
    const group = addText(box, 'details', '');
    group.className = 'block tips';
    addText(group, 'summary', lesson.id + '. ' + lesson.title);
    for (const rule of lessonRules) {
      showRule(group, rule);
    }
    const link = addText(group, 'a', 'ไปบทที่ ' + lesson.id);
    link.href = 'lesson.html?id=' + lesson.id;
  }
}

function showRule(box, rule) {
  const item = addText(box, 'div', '');
  addText(item, 'strong', rule.name);
  addText(item, 'p', rule.detail);
  if (rule.wrong && rule.right) {
    addText(item, 'p', '✗ ' + rule.wrong);
    addText(item, 'p', '*✓ ' + rule.right + '*');
  }
}

showTips();
