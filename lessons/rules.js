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

  // บทที่ 5
  'dont-doesnt': {
    lesson: 5,
    name: "เลือก don't หรือ doesn't ตามประธาน",
    detail: "I, you, we, they และหลายคนใช้ don't เช่น I don't know. ส่วน he, she, it และคนเดียวใช้ doesn't เช่น She doesn't know."
  },
  'dont-base': {
    lesson: 5,
    name: "หลัง doesn't กริยาไม่เติม s",
    detail: "s อยู่ใน doesn't แล้ว กริยาจึงกลับเป็นรูปเดิม เช่น She knows the code. เป็น She doesn't know the code."
  },
  'dont-or-be': {
    lesson: 5,
    name: "มีกริยาหลักใช้ doesn't ไม่มีใช้ is not",
    detail: "กริยาหลักคือคำที่บอกการกระทำหรือความคิด เช่น He doesn't call. ถ้าไม่มีกริยาหลัก ใช้ is not เช่น He is not busy."
  },
  'dont-command': {
    lesson: 5,
    name: "บอกว่าอย่าทำ ขึ้นต้นด้วย Don't",
    detail: "ประโยคนี้ละประธาน You ไว้ จึงใช้ Don't เสมอ แล้วตามด้วยกริยารูปเดิม เช่น Don't click the link. (อย่ากดลิงก์)"
  },
  'listen-dont': {
    lesson: 5,
    name: "ฟังว่ามี don't หรือ doesn't ไหม",
    detail: "ถ้าได้ยินคือไม่ทำ เช่น She doesn't send money. ถ้าขึ้นต้นด้วย Don't คืออย่าทำ เช่น Don't click this link."
  },

  // บทที่ 6
  'ask-do': {
    lesson: 6,
    name: 'ถามด้วย Do หรือ Does ดูที่ประธาน',
    detail: 'I, you, we, they และหลายคนใช้ Do เช่น Do you know? ส่วน he, she, it และคนเดียวใช้ Does เช่น Does she know?'
  },
  'ask-base': {
    lesson: 6,
    name: 'มี Does แล้ว กริยาหลักไม่เติม s',
    detail: 'Does เป็นกริยาช่วย กริยาหลักข้างหลังจึงใช้รูปเดิม เช่น She reads the news. เป็น Does she read the news?'
  },
  'ask-be': {
    lesson: 6,
    name: 'ไม่มีกริยาหลัก ให้ย้าย is, are มาข้างหน้า',
    detail: 'ไม่ต้องใช้ Do หรือ Does เช่น The story is true. เป็น Is the story true? ถ้ามีหลายอย่างใช้ Are เช่น Are the posts fake?'
  },
  'ask-word': {
    lesson: 6,
    name: 'คำถาม what, who, where, when, why',
    detail: 'what อะไร, who ใคร, where ที่ไหน, when เมื่อไร, why ทำไม เช่น Where do you work? คุณทำงานที่ไหน'
  },
  'ask-order': {
    lesson: 6,
    name: 'หลังคำถามต้องมี do หรือ does',
    detail: 'ใช้เมื่อมีกริยาหลัก เรียงเป็น คำถาม + do/does + ประธาน + กริยารูปเดิม เช่น What does she read?'
  },
  'answer-short': {
    lesson: 6,
    name: 'ถามด้วยคำไหน ตอบด้วยคำนั้น',
    detail: "เช่น Does he know? ตอบ Yes, he does. ส่วน Is it true? ตอบ No, it isn't. และ Can you see? ตอบ Yes, I can."
  },
  'listen-question': {
    lesson: 6,
    name: 'ฟังว่าถามเรื่องอะไร',
    detail: 'ฟังคำแรกของคำถาม เช่น where ถามสถานที่, when ถามเวลา, why ถามเหตุผล'
  },
  'listen-answer': {
    lesson: 6,
    name: 'ฟังคำถามแล้วเลือกคำตอบที่เข้ากัน',
    detail: "ฟังคำแรก แล้วตอบด้วยคำนั้น เช่น Do you know? ตอบ No, I don't. ส่วน Is it fake? ตอบ Yes, it is."
  },

  // บทที่ 7
  'can-base': {
    lesson: 7,
    name: 'can, must ไม่เติม s และกริยาหลังเป็นรูปเดิม',
    detail: 'ใช้เหมือนกันทุกประธาน เช่น She can use this app. และ He must lock his phone.'
  },
  'can-cant': {
    lesson: 7,
    name: "can ทำได้ can't ทำไม่ได้",
    detail: "เช่น I can remember my password. คือจำได้ ส่วน I can't remember my password. คือจำไม่ได้"
  },
  'must': {
    lesson: 7,
    name: 'must ต้องทำ must not ห้ามทำ',
    detail: 'You must lock your phone. คือต้องล็อก You must not share your password. คือห้ามแชร์ ส่วน can คือทำได้แต่ไม่บังคับ'
  },
  'can-ask': {
    lesson: 7,
    name: 'ถามว่าทำได้ไหม ขึ้นต้นด้วย Can',
    detail: 'ย้าย can มาไว้หน้าประโยค ไม่ต้องใช้ Do หรือ Does เช่น You can see my photos. เป็น Can you see my photos?'
  },
  'listen-can': {
    lesson: 7,
    name: "ฟังว่า can หรือ can't",
    detail: "can มักพูดสั้นและเบา ส่วน can't มักพูดชัดและหนักกว่า เช่น He can lock his phone. กับ He can't lock his phone."
  },
  'listen-must': {
    lesson: 7,
    name: 'ฟังว่า must หรือ must not',
    detail: 'ถ้ามี not คือห้ามทำ เช่น You must not share this photo. ถ้าไม่มี not คือต้องทำ'
  },

  // ใช้ทุกบท เริ่มสอนในบทที่ 2
  'read-detail': {
    lesson: 2,
    name: 'อ่านหารายละเอียดในเรื่อง',
    detail: 'หาประโยคที่พูดถึงสิ่งที่ถาม แล้วอ่านให้จบทั้งประโยค ระวังคำว่า not'
  }
};
