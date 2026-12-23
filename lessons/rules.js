// ชื่อกฎทั้งหมด หน้าสถิติใช้รวมข้อที่พลาดตามกฎ
// name คือชื่อสั้น ส่วน detail คือคำอธิบายพร้อมตัวอย่าง
// แก้ name และ detail ได้ แต่ห้ามเปลี่ยนรหัสด้านหน้า เพราะประวัติเก่าอ้างถึงรหัสนี้
const rules = {
  // บทที่ 1
  's-none': {
    lesson: 1,
    name: 'I, you, we, they กริยาไม่เติม s',
    detail: 'ใช้กริยารูปเดิม เช่น I drink water. ต่างจาก She drinks water.'
  },
  's-add': {
    lesson: 1,
    name: 'คนเดียว สิ่งเดียว กริยาเติม s',
    detail: 'he, she, it หรือคนเดียว เช่น My father กริยาต้องเติม s เช่น My father reads books.'
  },
  'es-add': {
    lesson: 1,
    name: 'กริยาลงท้ายด้วย s, sh, ch, x, o เติม es',
    detail: 'ใช้กับ he, she, it หรือคนเดียว สิ่งเดียว เช่น watch เป็น watches, go เป็น goes, fix เป็น fixes'
  },

  // บทที่ 2
  'be-am': {
    lesson: 2,
    name: 'I ใช้ am',
    detail: 'I ใช้ am คำเดียวเท่านั้น เช่น I am at home. แม้มี not ก็ยังใช้ am เช่น I am not busy.'
  },
  'be-is': {
    lesson: 2,
    name: 'คนเดียว สิ่งเดียว ใช้ is',
    detail: 'รวมถึง he, she, it เช่น The weather is hot. หรือ She is busy.'
  },
  'be-are': {
    lesson: 2,
    name: 'you, we, they และหลายสิ่ง ใช้ are',
    detail: 'เช่น The prices are high. ส่วน you ใช้ are แม้พูดกับคนเดียว และ My sister and I เท่ากับ we จึงใช้ are'
  },
  'be-news': {
    lesson: 2,
    name: 'news ใช้ is เสมอ',
    detail: 'news มี s ท้ายคำ แต่ภาษาอังกฤษใช้เหมือนสิ่งเดียว เช่น The news is good.'
  },
  'be-not': {
    lesson: 2,
    name: 'not อยู่หลัง am, is, are',
    detail: 'เช่น The air is not good. พูดว่า not is ไม่ได้'
  },
  'listen-not': {
    lesson: 2,
    name: 'ฟังว่ามี not ไหม',
    detail: 'not ทำให้ความหมายตรงข้าม เช่น The message is safe. คือปลอดภัย แต่ The message is not safe. คือไม่ปลอดภัย'
  },

  // บทที่ 3
  'owner-word': {
    lesson: 3,
    name: 'คำบอกว่าเป็นของใคร เช่น my, your',
    detail: 'my ของฉัน, your ของคุณ, his ของเขา (ผู้ชาย), her ของเธอ (ผู้หญิง), our ของเรา, their ของพวกเขา'
  },
  'owner-first': {
    lesson: 3,
    name: 'พูดเจ้าของก่อน แล้วตามด้วยสิ่งของ',
    detail: 'ภาษาไทยพูด "โทรศัพท์ + ของฉัน" แต่ภาษาอังกฤษสลับเป็น "ของฉัน + โทรศัพท์" คือ my phone'
  },
  'owner-be': {
    lesson: 3,
    name: 'จะใช้ is หรือ are ให้นับสิ่งของ ไม่ใช่นับเจ้าของ',
    detail: 'Their app is new. เจ้าของหลายคน แต่มีแอปเดียว จึงใช้ is ส่วน My photos are new. เจ้าของคนเดียว แต่มีหลายรูป จึงใช้ are'
  },
  'this-that': {
    lesson: 3,
    name: 'this ใกล้ตัว that ไกลตัว',
    detail: 'ใช้กับสิ่งเดียว เช่น ของในมือเรา This is my phone. ของที่อยู่ไกล That is your phone.'
  },
  'listen-owner': {
    lesson: 3,
    name: 'ฟังว่าเป็นของใคร',
    detail: 'ฟังคำที่อยู่หน้าสิ่งของ เช่น his ของผู้ชาย, her ของผู้หญิง, our ของเรา, their ของพวกเขา'
  },

  // บทที่ 4
  'a-an': {
    lesson: 4,
    name: 'a กับ an ดูเสียงแรกของคำที่ตามมา',
    detail: 'ถ้าเสียงแรกเป็นเสียงสระ คือฟังเหมือนขึ้นต้นด้วย อ ให้ใช้ an เช่น an egg (เอ้ก), an old bag (โอลด์) ส่วนใหญ่เป็นคำที่ขึ้นต้นด้วย a, e, i, o, u ถ้าเป็นเสียงอื่นใช้ a เช่น a bag (แบ็ก)'
  },
  'plural-s': {
    lesson: 4,
    name: 'ของหลายอย่างเติม s หรือ es',
    detail: 'ส่วนใหญ่เติม s เช่น egg เป็น eggs ถ้าลงท้ายด้วย s, sh, ch, x เติม es เช่น box เป็น boxes'
  },
  'plural-special': {
    lesson: 4,
    name: 'คำพิเศษ เช่น children, oxen',
    detail: 'บางคำไม่เติม s แต่เปลี่ยนรูป ต้องจำ เช่น child เป็น children (เด็ก), ox เป็น oxen (วัว)'
  },
  'the': {
    lesson: 4,
    name: 'the คืออันที่รู้กันอยู่แล้ว',
    detail: 'พูดถึงครั้งแรกใช้ a เช่น I buy a bag. พูดถึงใบเดิมอีกครั้งใช้ the เช่น The bag is cheap.'
  },
  'these-those': {
    lesson: 4,
    name: 'these ใกล้ตัว those ไกลตัว',
    detail: 'ใช้เมื่อมีหลายสิ่ง เช่น These eggs คือไข่พวกนี้ (ใกล้) ส่วน Those eggs คือไข่พวกนั้น (ไกล)'
  },
  'listen-count': {
    lesson: 4,
    name: 'ฟังว่ามีหนึ่งหรือหลาย',
    detail: 'ถ้าได้ยิน a หรือ an คือหนึ่ง เช่น an egg ถ้าได้ยินเสียง s ท้ายคำคือหลาย เช่น eggs'
  },
  'listen-near': {
    lesson: 4,
    name: 'ฟังว่าอยู่ใกล้หรือไกล',
    detail: 'this กับ these คืออยู่ใกล้ ส่วน that กับ those คืออยู่ไกล'
  },

  // ใช้ทุกบท เริ่มสอนในบทที่ 2
  'read-detail': {
    lesson: 2,
    name: 'อ่านหารายละเอียดในเรื่อง',
    detail: 'หาประโยคที่พูดถึงสิ่งที่ถาม แล้วอ่านให้จบทั้งประโยค ระวังคำว่า not'
  }
};
