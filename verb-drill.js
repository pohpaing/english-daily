// แบบฝึกกริยา 3 ช่อง: คำอยู่ใน lessons/verbs.js ประโยคอยู่ใน lessons/verb-drill.js

const roundSize = 10; // 1 รอบมีกี่คำ

// slot คือตำแหน่งใน forms นับจาก 0: ช่อง 2 คือ 1, ช่อง 3 คือ 2
const kinds = {
  past: { slot: 1, rule: 'ช่อง 2 ใช้กับเรื่องที่ผ่านไปแล้ว', other: 'done' },
  done: { slot: 2, rule: 'ช่อง 3 ใช้หลัง have, has', other: 'past' }
};

let queue = []; // ข้อที่ต้องทำ ข้อที่ผิดจะมาต่อท้าย
let current = 0;
let score = 0;
let picked = '';
let nextAction = '';

// สลับลำดับในรายการ
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i = i - 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// สุ่มคำไม่ซ้ำกัน แต่ละคำถามช่อง 2 หรือช่อง 3 อย่างใดอย่างหนึ่ง
function startRound() {
  const all = [];
  for (const group of verbGroups) {
    let verbs = shuffle(group.verbs.filter(verb => verbDrill[verb.forms[0]]));
    if (group === verbGroups[0]) {
      verbs = verbs.slice(0, 2); // กลุ่มเติม ed ง่ายแล้ว เอารอบละไม่เกิน 2 คำ
    }
    for (const verb of verbs) {
      all.push({ verb: verb, isRegular: group === verbGroups[0], isAgain: false });
    }
  }
  queue = shuffle(all).slice(0, roundSize);
  queue.forEach((item, index) => {
    item.kind = index % 2 === 0 ? 'past' : 'done';
  });
  current = 0;
  score = 0;
  find('end').hidden = true;
  find('quiz').hidden = false;
  showQuestion();
}

// รูปที่คนมักเติม ed เอง เช่น buyed
function addEd(word) {
  return word + (word.endsWith('e') ? 'd' : 'ed');
}

function getAnswer(item) {
  return item.verb.forms[kinds[item.kind].slot];
}

function getSentence(item, kind) {
  return verbDrill[item.verb.forms[0]][kind][0];
}

function makeChoices(item) {
  const choices = new Set(item.verb.forms); // Set ตัดคำที่ซ้ำกันออก
  if (choices.size < 3) {
    choices.add(addEd(item.verb.forms[0]));
  }
  return shuffle([...choices]);
}

function showQuestion() {
  const item = queue[current];
  stopSpeaking();
  find('count').textContent = item.isAgain ? 'ลองอีกครั้ง คำที่พลาด' : 'ข้อ ' + (current + 1) + ' จาก ' + roundSize;
  find('verb').textContent = 'ใช้คำว่า ' + item.verb.forms[0] + ' (' + item.verb.meaning + ')';
  find('question').textContent = getSentence(item, item.kind);
  find('result').hidden = true;
  find('translation').textContent = '';
  find('sound').hidden = true;
  find('next').hidden = true;

  const box = find('choices');
  box.hidden = false;
  box.replaceChildren();
  for (const choice of makeChoices(item)) {
    const button = addText(box, 'button', choice);
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => pick(button, choice);
  }
  showProgress();
  window.scrollTo(0, 0);
}

// แตะแล้วยังไม่ตรวจ เปลี่ยนใจได้จนกว่าจะกดยืนยัน
function pick(picking, choice) {
  picked = choice;
  for (const button of find('choices').children) {
    button.className = button === picking ? 'now' : '';
    button.setAttribute('aria-pressed', String(button === picking));
  }
  showNext('check', 'ยืนยันคำตอบ');
}

// บอกว่าคำที่เลือกผิดเพราะอะไร
function explainWrong(item) {
  const forms = item.verb.forms;
  if (picked === forms[0]) {
    return picked + ' คือช่อง 1 (รูปเดิม)';
  }
  if (forms.includes(picked)) {
    return picked + ' คือช่อง ' + (forms.indexOf(picked) + 1);
  }
  if (item.isRegular) {
    return picked + ' สะกดผิด ก่อนเติม ed ต้องเปลี่ยนท้ายคำ';
  }
  return 'ไม่ใช้ ' + picked + ' เพราะ ' + forms[0] + ' เป็นกริยาพิเศษ ไม่เติม ed';
}

function check() {
  const item = queue[current];
  const kind = kinds[item.kind];
  const answer = getAnswer(item);
  const isCorrect = picked === answer;

  // พักปุ่มล่างครู่หนึ่ง กันกดเบิ้ลแล้วข้ามคำอธิบาย
  find('next').disabled = true;
  setTimeout(() => {
    find('next').disabled = false;
  }, 600);

  find('choices').hidden = true;
  const result = find('result');
  result.hidden = false;
  result.replaceChildren();
  if (isCorrect) {
    addText(result, 'strong', '*✓ ถูกต้อง: ' + answer + '*');
  } else {
    addText(result, 'div', '✗ ยังไม่ใช่ คุณตอบ: ' + picked);
    addText(result, 'strong', '*คำตอบที่ถูกคือ: ' + answer + '*');
    addText(result, 'div', explainWrong(item));
  }
  addText(result, 'div', kind.rule);
  addText(result, 'div', 'จำเป็นชุด: *' + item.verb.forms.join(', ') + '*');
  const otherAnswer = item.verb.forms[kinds[kind.other].slot];
  addText(result, 'div', 'เทียบช่อง ' + (kinds[kind.other].slot + 1) + ': ' + getSentence(item, kind.other).replace('___', '*' + otherAnswer + '*'));
  find('question').textContent = getSentence(item, item.kind).replace('___', answer);
  find('translation').textContent = 'แปล: ' + verbDrill[item.verb.forms[0]][item.kind][1];
  find('sound').hidden = false;

  if (isCorrect && !item.isAgain) {
    score = score + 1;
  }
  if (!isCorrect && !item.isAgain) {
    queue.push({ ...item, isAgain: true }); // กลับมาให้ลองอีกครั้งท้ายรอบ
  }
  current = current + 1;
  showProgress();
  showNext('question', current < queue.length ? 'ข้อต่อไป' : 'ดูผลรอบนี้');
  window.scrollTo(0, 0);
}

function showEnd() {
  const missed = queue.filter(item => item.isAgain);
  stopSpeaking();
  find('quiz').hidden = true;
  find('end').hidden = false;
  find('summary').textContent = 'จบรอบนี้แล้ว ได้ ' + score + ' จาก ' + roundSize + ' คำ';
  find('advice').textContent = missed.length > 0 ? 'คำที่ควรจำเพิ่ม กดเพื่อฟังเสียง' : 'ถูกทุกคำ เก่งมาก';

  const box = find('missed');
  box.hidden = missed.length === 0;
  box.replaceChildren();
  for (const item of missed) {
    showVerb(box, item.verb);
  }
  showNext('start', 'ฝึกอีกรอบ');
  window.scrollTo(0, 0);
}

function showProgress() {
  find('progress').firstElementChild.style.width = (current / queue.length * 100) + '%';
}

function playVerb() {
  speakVerb(queue[current - 1].verb);
}

function showNext(action, label) {
  nextAction = action;
  find('next').textContent = label;
  find('next').hidden = false;
}

function goNext() {
  if (nextAction === 'check') {
    check();
  } else if (nextAction === 'start') {
    startRound();
  } else if (current < queue.length) {
    showQuestion();
  } else {
    showEnd();
  }
}

// มาจากบทเรียน ให้จำไว้ว่ามาจากตอนไหน จะได้กลับถูก
find('back').href = 'verbs.html' + location.search;
startRound();
