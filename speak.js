// เสียงอ่าน ใช้เสียงที่มีในเครื่องของคนเรียน ใช้ในหน้าบทเรียนและหน้ากริยา 3 ช่อง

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
