// เสียงอ่าน ใช้เสียงที่มีในเครื่องของคนเรียน ใช้ในหน้าบทเรียน หน้ากริยา 3 ช่อง และแบบฝึก

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
  }
}

function speak(text) {
  if (!('speechSynthesis' in window)) {
    return;
  }
  stopSpeaking();
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = 'en-US';
  speech.rate = 0.8; // 1 คือความเร็วปกติ
  const voice = speechSynthesis.getVoices().find(item => item.lang.startsWith('en'));
  if (voice) {
    speech.voice = voice;
  }
  speechSynthesis.speak(speech);
}

// อ่านกริยาครบ 3 ช่อง
function speakVerb(verb) {
  speak(verb.say || verb.forms.join(', '));
}

// ปุ่มกริยา 1 คำ: 3 ช่องเรียงกัน ความหมายอยู่ข้างล่าง กดแล้วอ่านออกเสียง
function showVerb(box, verb) {
  const button = addText(box, 'button', '');
  for (const form of verb.forms) {
    addText(button, 'strong', form).lang = 'en';
  }
  addText(button, 'span', verb.meaning);
  button.onclick = () => speakVerb(verb);
}
