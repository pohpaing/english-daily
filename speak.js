// เสียงอ่าน ใช้เสียงที่มีในเครื่องของคนเรียน ใช้ในหน้าบทเรียน หน้ากริยา 3 ช่อง และแบบฝึก

const normalRate = 0.8; // 1 คือความเร็วปกติของเจ้าของภาษา
const slowRate = 0.6; // ปุ่ม "ฟังช้าลง" ลองเปลี่ยนได้ ยิ่งน้อยยิ่งช้า

// ชื่อเสียงที่มากับ Windows, iPhone, Mac และ Chrome ใช้เดาว่าเป็นเสียงผู้ชายหรือผู้หญิง
const manNames = /\bmale|david|mark|guy|ryan|daniel|alex|fred|aaron|arthur|george|james/i;
const womanNames = /female|zira|jenny|aria|samantha|karen|moira|tessa|victoria|susan|hazel|google us/i;

// ขอรายชื่อเสียงไว้ก่อน เพราะบางเครื่องโหลดช้า
if ('speechSynthesis' in window) {
  speechSynthesis.getVoices();
}

function stopSpeaking() {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
  }
}

// เลือกเสียงให้ผู้ชายและผู้หญิง ถ้าเครื่องไม่มีครบ ใช้เสียงที่มีแล้วปรับให้ต่ำหรือสูงแทน
function findSpeakers() {
  const all = speechSynthesis.getVoices().filter(item => item.lang.startsWith('en'));
  const english = [
    ...all.filter(item => item.lang.endsWith('US')), // สำเนียงอเมริกันมาก่อน
    ...all.filter(item => !item.lang.endsWith('US'))
  ];
  const man = english.find(item => manNames.test(item.name));
  const woman = english.find(item => womanNames.test(item.name));
  const spare = woman || man || english[0];
  return {
    Man: { voice: man || spare, pitch: man ? 1 : 0.6 }, // pitch คือเสียงสูงต่ำ 1 คือปกติ
    Woman: { voice: woman || spare, pitch: woman ? 1 : 1.4 }
  };
}

// อ่านข้อความ ถ้าเป็นบทสนทนาให้เขียนบรรทัดละคน ขึ้นต้นด้วย "Man: " หรือ "Woman: "
function speak(text, rate = normalRate) {
  if (!('speechSynthesis' in window)) {
    return;
  }
  stopSpeaking();
  const speakers = findSpeakers();
  for (const line of text.split('\n')) {
    const [, name, words] = line.match(/^(Man|Woman): (.*)$/) || [];
    const speech = new SpeechSynthesisUtterance(words || line);
    speech.lang = 'en-US';
    speech.rate = rate;
    let voice = speechSynthesis.getVoices().find(item => item.lang.startsWith('en'));
    if (name) {
      voice = speakers[name].voice;
      speech.pitch = speakers[name].pitch;
    }
    if (voice) {
      speech.voice = voice;
    }
    speechSynthesis.speak(speech); // ประโยคถัดไปรอคิวต่อเอง
  }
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
