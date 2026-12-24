// ชื่อกฎทั้งหมด หน้าสถิติใช้รวมข้อที่พลาดตามกฎ
// name คือชื่อสั้น ส่วน detail คือคำอธิบายพร้อมตัวอย่าง
// wrong กับ right คือตัวอย่างที่มักพลาดกับแบบที่ถูก แสดงในหน้าเคล็ดลับ ไม่ต้องมีทุกกฎ
// แก้ name และ detail ได้ แต่ห้ามเปลี่ยนรหัสด้านหน้า เพราะประวัติเก่าอ้างถึงรหัสนี้
const rules = {
  // บทที่ 1
  's-none': {
    lesson: 1,
    name: 'I, you, we, they กริยาไม่เติม s',
    detail: 'ใช้กริยารูปเดิม เช่น I drink water. ต่างจาก She drinks water.',
    wrong: 'I drinks water.',
    right: 'I drink water.'
  },
  's-add': {
    lesson: 1,
    name: 'คนเดียว สิ่งเดียว กริยาเติม s',
    detail: 'he, she, it หรือคนเดียว เช่น My father กริยาต้องเติม s เช่น My father reads books.',
    wrong: 'She drink water.',
    right: 'She drinks water.'
  },
  'es-add': {
    lesson: 1,
    name: 'กริยาลงท้ายด้วย s, sh, ch, x, o เติม es',
    detail: 'ใช้กับ he, she, it หรือคนเดียว สิ่งเดียว เช่น watch เป็น watches, go เป็น goes, fix เป็น fixes ส่วน study เปลี่ยน y เป็น ies คือ studies',
    wrong: 'She watchs TV.',
    right: 'She watches TV.'
  },

  // บทที่ 2
  'be-am': {
    lesson: 2,
    name: 'I ใช้ am',
    detail: 'I ใช้ am คำเดียวเท่านั้น เช่น I am at home. แม้มี not ก็ยังใช้ am เช่น I am not busy.',
    wrong: 'I busy.',
    right: 'I am busy.'
  },
  'be-is': {
    lesson: 2,
    name: 'คนเดียว สิ่งเดียว ใช้ is',
    detail: 'รวมถึง he, she, it เช่น The weather is hot. หรือ She is busy.'
  },
  'be-are': {
    lesson: 2,
    name: 'you, we, they และหลายสิ่ง ใช้ are',
    detail: 'เช่น The prices are high. ส่วน you ใช้ are แม้พูดกับคนเดียว และ My sister and I เท่ากับ we จึงใช้ are',
    wrong: 'My sister and I am at home.',
    right: 'My sister and I are at home.'
  },
  'be-news': {
    lesson: 2,
    name: 'news ใช้ is เสมอ',
    detail: 'news มี s ท้ายคำ แต่ภาษาอังกฤษใช้เหมือนสิ่งเดียว เช่น The news is good.',
    wrong: 'The news are good.',
    right: 'The news is good.'
  },
  'be-not': {
    lesson: 2,
    name: 'not อยู่หลัง am, is, are',
    detail: 'เช่น The air is not good. พูดว่า not is ไม่ได้',
    wrong: 'The air not good.',
    right: 'The air is not good.'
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
    detail: 'ภาษาไทยพูด "โทรศัพท์ + ของฉัน" แต่ภาษาอังกฤษสลับเป็น "ของฉัน + โทรศัพท์" คือ my phone',
    wrong: 'phone my',
    right: 'my phone'
  },
  'owner-be': {
    lesson: 3,
    name: 'จะใช้ is หรือ are ให้นับสิ่งของ ไม่ใช่นับเจ้าของ',
    detail: 'Their app is new. เจ้าของหลายคน แต่มีแอปเดียว จึงใช้ is ส่วน My photos are new. เจ้าของคนเดียว แต่มีหลายรูป จึงใช้ are',
    wrong: 'My photos is new.',
    right: 'My photos are new.'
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
    detail: 'ถ้าเสียงแรกเป็นเสียงสระ คือฟังเหมือนขึ้นต้นด้วย อ ให้ใช้ an เช่น an egg (เอ้ก), an old bag (โอลด์) ส่วนใหญ่เป็นคำที่ขึ้นต้นด้วย a, e, i, o, u ถ้าเป็นเสียงอื่นใช้ a เช่น a bag (แบ็ก)',
    wrong: 'a egg',
    right: 'an egg'
  },
  'plural-s': {
    lesson: 4,
    name: 'ของหลายอย่างเติม s หรือ es',
    detail: 'ส่วนใหญ่เติม s เช่น egg เป็น eggs ถ้าลงท้ายด้วย s, sh, ch, x เติม es เช่น box เป็น boxes',
    wrong: 'I buy 3 egg.',
    right: 'I buy 3 eggs.'
  },
  'plural-special': {
    lesson: 4,
    name: 'คำพิเศษ เช่น children, oxen',
    detail: 'บางคำไม่เติม s แต่เปลี่ยนรูป ต้องจำ เช่น child เป็น children (เด็ก), ox เป็น oxen (วัว)',
    wrong: '2 childs',
    right: '2 children'
  },
  'the': {
    lesson: 4,
    name: 'the คืออันที่รู้กันอยู่แล้ว',
    detail: 'พูดถึงครั้งแรกใช้ a เช่น I buy a bag. พูดถึงใบเดิมอีกครั้งใช้ the เช่น The bag is cheap.'
  },
  'these-those': {
    lesson: 4,
    name: 'these ใกล้ตัว those ไกลตัว',
    detail: 'ใช้เมื่อมีหลายสิ่ง เช่น These eggs คือไข่พวกนี้ (ใกล้) ส่วน Those eggs คือไข่พวกนั้น (ไกล)',
    wrong: 'This eggs are cheap.',
    right: 'These eggs are cheap.'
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
    detail: "I, you, we, they และหลายคนใช้ don't เช่น I don't know. ส่วน he, she, it และคนเดียวใช้ doesn't เช่น She doesn't know.",
    wrong: "She don't know the code.",
    right: "She doesn't know the code."
  },
  'dont-base': {
    lesson: 5,
    name: "หลัง doesn't กริยาไม่เติม s",
    detail: "s อยู่ใน doesn't แล้ว กริยาจึงกลับเป็นรูปเดิม เช่น She knows the code. เป็น She doesn't know the code.",
    wrong: "She doesn't knows the code.",
    right: "She doesn't know the code."
  },
  'dont-or-be': {
    lesson: 5,
    name: "มีกริยาหลักใช้ doesn't ไม่มีใช้ is not",
    detail: "กริยาหลักคือคำที่บอกการกระทำหรือความคิด เช่น He doesn't call. ถ้าไม่มีกริยาหลัก ใช้ is not เช่น He is not busy.",
    wrong: "He doesn't busy.",
    right: 'He is not busy.'
  },
  'dont-command': {
    lesson: 5,
    name: "บอกว่าอย่าทำ ขึ้นต้นด้วย Don't",
    detail: "ประโยคนี้ละประธาน You ไว้ จึงใช้ Don't เสมอ แล้วตามด้วยกริยารูปเดิม เช่น Don't click the link. (อย่ากดลิงก์)",
    wrong: 'Not click the link.',
    right: "Don't click the link."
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
    detail: 'I, you, we, they และหลายคนใช้ Do เช่น Do you know? ส่วน he, she, it และคนเดียวใช้ Does เช่น Does she know?',
    wrong: 'Do she know the source?',
    right: 'Does she know the source?'
  },
  'ask-base': {
    lesson: 6,
    name: 'มี Does แล้ว กริยาหลักไม่เติม s',
    detail: 'Does เป็นกริยาช่วย กริยาหลักข้างหลังจึงใช้รูปเดิม เช่น She reads the news. เป็น Does she read the news?',
    wrong: 'Does she reads the news?',
    right: 'Does she read the news?'
  },
  'ask-be': {
    lesson: 6,
    name: 'ไม่มีกริยาหลัก ให้ย้าย is, are มาข้างหน้า',
    detail: 'ไม่ต้องใช้ Do หรือ Does เช่น The story is true. เป็น Is the story true? ถ้ามีหลายอย่างใช้ Are เช่น Are the posts fake?',
    wrong: 'Does the story true?',
    right: 'Is the story true?'
  },
  'ask-word': {
    lesson: 6,
    name: 'คำถาม what, who, where, when, why',
    detail: 'what อะไร, who ใคร, where ที่ไหน, when เมื่อไร, why ทำไม เช่น Where do you work? คุณทำงานที่ไหน'
  },
  'ask-order': {
    lesson: 6,
    name: 'หลังคำถามต้องมี do หรือ does',
    detail: 'ใช้เมื่อมีกริยาหลัก เรียงเป็น คำถาม + do/does + ประธาน + กริยารูปเดิม เช่น What does she read?',
    wrong: 'Where you work?',
    right: 'Where do you work?'
  },
  'answer-short': {
    lesson: 6,
    name: 'ถามด้วยคำไหน ตอบด้วยคำนั้น',
    detail: "เช่น Does he know? ตอบ Yes, he does. ส่วน Is it true? ตอบ No, it isn't. และ Can you see? ตอบ Yes, I can.",
    wrong: 'Is it true? Yes, it does.',
    right: 'Is it true? Yes, it is.'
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
    detail: 'ใช้เหมือนกันทุกประธาน เช่น She can use this app. และ He must lock his phone.',
    wrong: 'She can uses this app.',
    right: 'She can use this app.'
  },
  'can-cant': {
    lesson: 7,
    name: "can ทำได้ can't ทำไม่ได้",
    detail: "เช่น I can remember my password. คือจำได้ ส่วน I can't remember my password. คือจำไม่ได้"
  },
  'must': {
    lesson: 7,
    name: 'must ต้องทำ must not ห้ามทำ',
    detail: 'You must lock your phone. คือต้องล็อก You must not share your password. คือห้ามแชร์ ส่วน can คือทำได้แต่ไม่บังคับ',
        wrong: 'You must not to share your password.',
    right: 'You must not share your password.'
  },
  'can-ask': {
    lesson: 7,
    name: 'ถามว่าทำได้ไหม ขึ้นต้นด้วย Can',
    detail: 'ย้าย can มาไว้หน้าประโยค ไม่ต้องใช้ Do หรือ Does เช่น You can see my photos. เป็น Can you see my photos?',
    wrong: 'Do you can see my photos?',
    right: 'Can you see my photos?'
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
  'object-word': {
    lesson: 7,
    name: 'หลังกริยาใช้ me, him, her, us, them',
    detail: 'หน้ากริยาคือคนทำ ใช้ I, he, she, we, they หลังกริยาหรือหลัง to คือคนที่ถูกทำด้วย เช่น He can call me. กับ I can call him.',
    wrong: 'My mother can call I.',
    right: 'My mother can call me.'
  },

  // บทที่ 8
  'place-in-on': {
    lesson: 8,
    name: 'in อยู่ข้างใน on อยู่บนผิว',
    detail: 'เช่น in the bag (ในกระเป๋า), on the box (บนกล่อง) เมืองและประเทศใช้ in เช่น in Bangkok',
    wrong: 'I work at Thailand.',
    right: 'I work in Thailand.'
  },
  'place-at': {
    lesson: 8,
    name: 'at บอกจุดหรือสถานที่',
    detail: 'เช่น at the station (ที่สถานี), at the airport (ที่สนามบิน) ส่วน "ที่บ้าน" ใช้ at home เสมอ',
    wrong: 'I am in home.',
    right: 'I am at home.'
  },
  'place-ride': {
    lesson: 8,
    name: 'on the bus แต่ in the car',
    detail: 'รถใหญ่ที่เดินขึ้นไปได้ใช้ on เช่น on the train ส่วนรถเล็กที่ต้องก้มเข้าไปนั่งใช้ in เช่น in the car'
  },
  'time-prep': {
    lesson: 8,
    name: 'เวลาใช้ at วันใช้ on เดือนและปีใช้ in',
    detail: "เช่น at 8 o'clock, on Monday, in July, in 2027 ส่วนตอนเช้าใช้ in the morning แต่ตอนกลางคืนใช้ at night",
    wrong: 'We leave in Monday.',
    right: 'We leave on Monday.'
  },
  'listen-time': {
    lesson: 8,
    name: 'ฟังวันและเวลา',
    detail: 'ฟังเสียงต้นคำ เช่น seven (7) กับ eleven (11), Tuesday (วันอังคาร) กับ Thursday (วันพฤหัสบดี)'
  },
  'listen-place': {
    lesson: 8,
    name: 'ฟังว่าอยู่ที่ไหน',
    detail: 'ฟังคำที่อยู่หลัง in, on, at เช่น at the airport คือที่สนามบิน, on the seat คือบนที่นั่ง'
  },

  // บทที่ 9
  'there-is-are': {
    lesson: 9,
    name: 'สิ่งเดียวใช้ There is หลายสิ่งใช้ There are',
    detail: 'เช่น There is a park. มีสวนแห่งเดียว ส่วน There are 2 parks. มีสวน 2 แห่ง'
  },
  'there-start': {
    lesson: 9,
    name: 'บอกว่า "มี" ขึ้นต้นด้วย There ไม่ใช่ Have',
    detail: 'เช่น มีต้นไม้ในสวน พูดว่า There are trees in the park. จะแปล "มี" เป็น Have ตรงตัวไม่ได้',
    wrong: 'Have trees in the park.',
    right: 'There are trees in the park.'
  },
  'count-or-not': {
    lesson: 9,
    name: 'เช็กว่านับได้ไหม ลองใส่ตัวเลขข้างหน้า',
    detail: '2 cars พูดได้ จึงนับได้ ส่วน 2 rices พูดไม่ได้ จึงนับไม่ได้ กลุ่มที่มักนับไม่ได้ เช่น water, rice, dust, money, news',
    wrong: 'I see 20 money.',
    right: 'I see 20 baht.'
  },
  'there-uncount': {
    lesson: 9,
    name: 'คำที่นับไม่ได้ใช้ There is',
    detail: 'เช่น There is dust in the air. ไม่เติม s และไม่ใช้ a',
    wrong: 'There are dusts in the air.',
    right: 'There is dust in the air.'
  },
  'there-people': {
    lesson: 9,
    name: 'people คือหลายคน ใช้ are',
    detail: 'แม้ไม่มี s ท้ายคำ เช่น There are people in the park. ถ้ามีคนเดียวใช้ There is a man.',
    wrong: 'There is many people here.',
    right: 'There are many people here.'
  },
  'there-not': {
    lesson: 9,
    name: "บอกว่าไม่มี ใช้ isn't a หรือ aren't any",
    detail: "สิ่งเดียว เช่น There isn't a bank here. หลายสิ่ง เช่น There aren't any trees here."
  },
  'there-ask': {
    lesson: 9,
    name: 'ถามว่ามีไหม ขึ้นต้นด้วย Is there หรือ Are there',
    detail: 'เช่น Is there a park here? ถามถึงสิ่งเดียว ส่วน Are there trees here? ถามถึงหลายสิ่ง',
    wrong: 'Have a park here?',
    right: 'Is there a park here?'
  },
  'listen-there': {
    lesson: 9,
    name: 'ฟังว่ามีอะไร และมีหรือไม่มี',
    detail: "ถ้าได้ยิน isn't หรือ aren't คือไม่มี เช่น There isn't a hotel here. แล้วฟังต่อว่าพูดถึงอะไร"
  },
  'have-has': {
    lesson: 9,
    name: 'he, she, it ใช้ has นอกนั้นใช้ have',
    detail: "เช่น I have a car. กับ She has a car. แต่หลัง do, does, don't, doesn't ใช้ have เสมอ เช่น She doesn't have a car.",
    wrong: 'She have a car.',
    right: 'She has a car.'
  },
  'have-there': {
    lesson: 9,
    name: 'ใครมีอะไรใช้ have อะไรอยู่ที่ไหนใช้ There is',
    detail: 'I have a car. คือฉันเป็นเจ้าของรถ ส่วน There is a car here. คือมีรถอยู่ที่นี่ ไม่ได้บอกว่าเป็นของใคร'
  },

  // บทที่ 10
  'ing-be': {
    lesson: 10,
    name: 'กำลังทำ ต้องมี am, is, are',
    detail: 'เช่น He is waiting. จะพูดว่า He waiting ไม่ได้ เลือก am, is, are ตามประธาน',
    wrong: 'I working now.',
    right: 'I am working now.'
  },
  'ing-form': {
    lesson: 10,
    name: 'กำลังทำ กริยาต้องเติม ing',
    detail: 'หลัง am, is, are ให้เติม ing ที่กริยา เช่น She is talking to her team.',
    wrong: 'She is talk now.',
    right: 'She is talking now.'
  },
  'ing-spell': {
    lesson: 10,
    name: 'เติม ing แล้วบางคำเปลี่ยนตัวสะกด',
    detail: 'ลงท้ายด้วย e ให้ตัด e เช่น write เป็น writing คำสั้นบางคำเพิ่มตัวท้าย เช่น run เป็น running, sit เป็น sitting',
    wrong: 'He is writeing.',
    right: 'He is writing.'
  },
  'now-or-every': {
    lesson: 10,
    name: 'now ใช้ ing ส่วน every day ไม่ใช้',
    detail: 'He is working now. คือกำลังทำตอนนี้ ส่วน He works every day. คือทำทุกวัน'
  },
  'ing-not': {
    lesson: 10,
    name: "กริยาเติม ing ใช้ isn't ไม่ใช้ doesn't",
    detail: "เช่น He isn't calling now. ส่วนกริยารูปเดิมใช้ doesn't เช่น He doesn't call.",
    wrong: "He doesn't working now.",
    right: "He isn't working now."
  },
  'ing-ask': {
    lesson: 10,
    name: 'กริยาเติม ing ถามด้วย Is หรือ Are',
    detail: 'เช่น Is she talking now? ส่วนกริยารูปเดิมถามด้วย Does เช่น Does she talk to her team?',
    wrong: 'Does she talking now?',
    right: 'Is she talking now?'
  },
  'listen-action': {
    lesson: 10,
    name: 'ฟังว่ากำลังทำอะไร',
    detail: 'ฟังกริยาที่เติม ing เช่น writing คือกำลังเขียน, reading คือกำลังอ่าน'
  },
  'listen-now': {
    lesson: 10,
    name: 'ฟังว่าทำตอนนี้หรือทำทุกวัน',
    detail: 'ถ้าได้ยิน is กับ ing คือกำลังทำ เช่น He is reading. ถ้าได้ยิน every day คือทำเป็นประจำ'
  },

  // บทที่ 11
  'was-were': {
    lesson: 11,
    name: 'อดีตของ am, is คือ was ส่วน are คือ were',
    detail: 'I, he, she, it และคนเดียวใช้ was เช่น She was busy yesterday. ส่วน you, we, they และหลายคนใช้ were เช่น We were busy yesterday.',
    wrong: 'They was at home yesterday.',
    right: 'They were at home yesterday.'
  },
  'now-or-past': {
    lesson: 11,
    name: 'now ใช้ is, are ส่วน yesterday ใช้ was, were',
    detail: 'ดูคำบอกเวลา เช่น The shop is closed now. คือตอนนี้ ส่วน The shop was closed yesterday. คือผ่านไปแล้ว',
    wrong: 'The shop is closed yesterday.',
    right: 'The shop was closed yesterday.'
  },
  'was-not': {
    lesson: 11,
    name: "บอกว่าไม่ในอดีต ใช้ wasn't หรือ weren't",
    detail: "เช่น It wasn't hot yesterday. ใช้กับสิ่งเดียว ส่วน We weren't late. ใช้กับหลายคน",
    wrong: 'I am not at home last night.',
    right: "I wasn't at home last night."
  },
  'was-ask': {
    lesson: 11,
    name: 'ถามถึงอดีต ขึ้นต้นด้วย Was หรือ Were',
    detail: 'ย้าย was หรือ were มาไว้หน้าประโยค เช่น Was he busy? และ Were they late?',
    wrong: 'Are you at school yesterday?',
    right: 'Were you at school yesterday?'
  },
  'there-was': {
    lesson: 11,
    name: 'เคยมี ใช้ There was หรือ There were',
    detail: 'สิ่งเดียวหรือนับไม่ได้ เช่น There was a storm. หลายสิ่ง เช่น There were many people.',
    wrong: 'Have a storm last night.',
    right: 'There was a storm last night.'
  },
  'listen-past': {
    lesson: 11,
    name: 'ฟังว่าผ่านไปแล้วหรือไม่',
    detail: 'ฟังกริยาและคำบอกเวลา เช่น was, played, yesterday คือผ่านไปแล้ว ส่วน every day คือทำทุกวัน'
  },
  'listen-wasnt': {
    lesson: 11,
    name: "ฟังว่า was หรือ wasn't",
    detail: "ถ้าได้ยิน wasn't หรือ weren't คือไม่ เช่น He wasn't at the concert. เขาไม่ได้อยู่ที่คอนเสิร์ต"
  },

  // บทที่ 12
  'past-ed': {
    lesson: 12,
    name: 'ทำไปแล้ว กริยาทั่วไปเติม ed',
    detail: 'มักมีคำว่า yesterday, last night, last week เช่น We played football yesterday.',
    wrong: 'We play football yesterday.',
    right: 'We played football yesterday.'
  },
  'past-same': {
    lesson: 12,
    name: 'รูปอดีตใช้เหมือนกันทุกประธาน ไม่เติม s',
    detail: 'เช่น I kicked, She kicked, They kicked หรือ I went, He went',
    wrong: 'He kickeds the ball yesterday.',
    right: 'He kicked the ball yesterday.'
  },
  'ed-spell': {
    lesson: 12,
    name: 'เติม ed แล้วบางคำเปลี่ยนตัวสะกด',
    detail: 'ลงท้ายด้วย e เติมแค่ d เช่น shared ตัว y บางคำเปลี่ยนเป็น ied เช่น study เป็น studied คำพยางค์เดียวที่ลงท้ายด้วยสระ 1 ตัวและพยัญชนะ 1 ตัว เพิ่มตัวท้ายอีกตัว เช่น stop เป็น stopped ยกเว้นคำที่ลงท้ายด้วย w, x, y เช่น fix เป็น fixed',
    wrong: 'I studyed English last night.',
    right: 'I studied English last night.'
  },
  'which-time': {
    lesson: 12,
    name: 'ทำทุกวัน กำลังทำ หรือทำไปแล้ว',
    detail: 'He jumps every day. ทำเป็นประจำ, He is jumping now. กำลังทำ, He jumped yesterday. ทำไปแล้ว',
    wrong: 'I am watched TV last night.',
    right: 'I watched TV last night.'
  },
  'ed-sound': {
    lesson: 12,
    name: 'ed อ่านเพิ่มอีกพยางค์ เมื่อกริยาลงท้ายด้วยเสียง t หรือ d',
    detail: 'เช่น started, waited, visited อ่านเพิ่มอีกพยางค์ ส่วน played, watched, jumped ไม่เพิ่มพยางค์'
  },

  // บทที่ 13
  'past-irregular': {
    lesson: 13,
    name: 'กริยาพิเศษ ไม่เติม ed ต้องจำเป็นคู่',
    detail: 'go went, come came, see saw, eat ate, buy bought, take took, leave left, send sent, write wrote',
    wrong: 'We goed to the beach yesterday.',
    right: 'We went to the beach yesterday.'
  },
  'past-read': {
    lesson: 13,
    name: 'read ในอดีตเขียนเหมือนเดิม แต่อ่านว่า เร้ด',
    detail: 'I read the news every day. อ่านว่า "รีด" ส่วน I read the news yesterday. อ่านว่า "เร้ด"',
    wrong: 'I readed the news yesterday.',
    right: 'I read the news yesterday.'
  },
  'first-then': {
    lesson: 13,
    name: 'First ก่อน Then ทีหลัง',
    detail: 'ใช้เล่าเรื่องตามลำดับ เช่น First, we ate. Then we went to the beach. After that, we came home.'
  },

  // บทที่ 14
  'did-base': {
    lesson: 14,
    name: "หลัง did, didn't กริยาหลักเป็นรูปเดิม",
    detail: "did บอกอดีตไปแล้ว กริยาหลักจึงไม่เปลี่ยนตามเวลา เช่น We went. เป็น We didn't go. และ Did you go?",
    wrong: "She didn't went.",
    right: "She didn't go."
  },
  'didnt': {
    lesson: 14,
    name: "ไม่ได้ทำในอดีต ใช้ didn't ทุกประธาน",
    detail: "เช่น He didn't call yesterday. ถ้าไม่ทำเป็นประจำใช้ don't หรือ doesn't เช่น He doesn't call on Sunday.",
    wrong: "He doesn't call yesterday.",
    right: "He didn't call yesterday."
  },
  'didnt-or-wasnt': {
    lesson: 14,
    name: "มีกริยาหลักใช้ didn't ไม่มีใช้ wasn't",
    detail: "เช่น She didn't call. มีกริยาหลักคือ call ส่วน She wasn't busy. ไม่มีกริยาหลัก",
    wrong: "She didn't busy yesterday.",
    right: "She wasn't busy yesterday."
  },
  'did-ask': {
    lesson: 14,
    name: 'ถามเรื่องที่ผ่านไปแล้ว ขึ้นต้นด้วย Did',
    detail: "ใช้กับทุกประธาน เช่น Did they move? ตอบ Yes, they did. หรือ No, they didn't.",
    wrong: 'You moved yesterday?',
    right: 'Did you move yesterday?'
  },
  'ask-subject': {
    lesson: 14,
    name: 'What, Who เป็นประธานเอง ไม่ใส่ did',
    detail: 'What happened? เกิดอะไรขึ้น ไม่มีประธานอื่น ส่วน What did you see? มีประธานคือ you จึงต้องใส่ did',
    wrong: 'What did happened?',
    right: 'What happened?'
  },
  'listen-didnt': {
    lesson: 14,
    name: "ฟังว่ามี didn't ไหม",
    detail: "ถ้าได้ยิน didn't คือไม่ได้ทำ เช่น The bus didn't arrive. รถเมล์ไม่ได้มาถึง"
  },

  // บทที่ 15
  'will-base': {
    lesson: 15,
    name: 'หลัง will กริยาหลักเป็นรูปเดิม',
    detail: 'ใช้เหมือนกันทุกประธาน เช่น He will call tomorrow. ไม่เติม s และไม่มี to',
    wrong: 'He will calls tomorrow.',
    right: 'He will call tomorrow.'
  },
  'will-be': {
    lesson: 15,
    name: 'ไม่มีกริยาหลัก ใช้ will be',
    detail: 'เช่น It is hot today. พรุ่งนี้เป็น It will be hot tomorrow.',
    wrong: 'It will hot tomorrow.',
    right: 'It will be hot tomorrow.'
  },
  'will-wont': {
    lesson: 15,
    name: "will จะทำ won't จะไม่ทำ",
    detail: "won't ย่อมาจาก will not เช่น The shop won't open tomorrow. พรุ่งนี้ร้านจะไม่เปิด"
  },
  'going-be': {
    lesson: 15,
    name: 'หน้า going to ต้องมี am, is, are',
    detail: 'เช่น I am going to learn English. ถ้าใช้ will ไม่ต้องมี going to',
    wrong: 'I going to learn English.',
    right: 'I am going to learn English.'
  },
  'going-base': {
    lesson: 15,
    name: 'หลัง going to กริยาเป็นรูปเดิม',
    detail: 'เช่น She is going to start a new job.',
    wrong: 'She is going to starting a new job.',
    right: 'She is going to start a new job.'
  },
  'three-times': {
    lesson: 15,
    name: 'เมื่อวาน ตอนนี้ หรือพรุ่งนี้',
    detail: 'They waited yesterday. ผ่านไปแล้ว, They are waiting now. กำลังทำ, They will wait tomorrow. ยังไม่เกิด',
    wrong: 'I went to the doctor tomorrow.',
    right: 'I will go to the doctor tomorrow.'
  },
  'will-ask': {
    lesson: 15,
    name: 'ถามเรื่องอนาคต ขึ้นต้นด้วย Will หรือ Are, Is',
    detail: 'Will you learn AI? หรือ Are you going to learn AI? ถ้ามี going to ให้ใช้ Are หรือ Is',
    wrong: 'Will you going to come?',
    right: 'Are you going to come?'
  },
  'listen-when': {
    lesson: 15,
    name: 'ฟังว่าผ่านไปแล้วหรือยังไม่เกิด',
    detail: 'ฟังคำบอกเวลา เช่น yesterday คือผ่านไปแล้ว ส่วน will กับ tomorrow คือยังไม่เกิด'
  },
  'listen-wont': {
    lesson: 15,
    name: "ฟังว่า will หรือ won't",
    detail: "won't แปลว่าจะไม่ เช่น He won't use this app. เขาจะไม่ใช้แอปนี้"
  },

  // บทที่ 16
  'er-than': {
    lesson: 16,
    name: 'เทียบ 2 สิ่ง ใช้ er แล้วตามด้วย than',
    detail: 'เช่น My phone is older than your phone. ใช้ er แล้วไม่ใส่ more และ than ไม่ใช่ then',
    wrong: 'It is more cheaper then that shop.',
    right: 'It is cheaper than that shop.'
  },
  'er-spell': {
    lesson: 16,
    name: 'เติม er แล้วบางคำเปลี่ยนตัวสะกด',
    detail: 'คำพยางค์เดียวที่ลงท้ายด้วยสระ 1 ตัวและพยัญชนะ 1 ตัว เพิ่มตัวท้ายอีกตัว เช่น big เป็น bigger ลงท้ายด้วย y เปลี่ยนเป็น ier เช่น easy เป็น easier',
    wrong: 'This car is biger than that car.',
    right: 'This car is bigger than that car.'
  },
  'more-long': {
    lesson: 16,
    name: 'คำยาวใช้ more ไม่เติม er',
    detail: 'คำพยางค์เดียว หรือคำ 2 พยางค์ที่ลงท้ายด้วย y ใช้ er คำที่ยาวกว่านั้นส่วนใหญ่ใช้ more เช่น more expensive than, more difficult than',
    wrong: 'This hotel is expensiver than that hotel.',
    right: 'This hotel is more expensive than that hotel.'
  },
  'er-special': {
    lesson: 16,
    name: 'good เป็น better ส่วน bad เป็น worse',
    detail: 'ถ้าดีที่สุดใช้ the best แย่ที่สุดใช้ the worst',
    wrong: 'My new phone is gooder.',
    right: 'My new phone is better.'
  },
  'est-most': {
    lesson: 16,
    name: 'ที่สุด ใช้ the กับ est หรือ most',
    detail: 'คำสั้น เช่น the cheapest คำยาว เช่น the most expensive ใช้เมื่อเทียบตั้งแต่ 3 สิ่ง',
    wrong: 'This is most cheap shop.',
    right: 'This is the cheapest shop.'
  },
  'much-many': {
    lesson: 16,
    name: 'นับได้ใช้ many นับไม่ได้ใช้ much',
    detail: 'How many cars are there? นับได้ ส่วน How much rice is there? นับไม่ได้ ถามราคาใช้ How much เสมอ',
    wrong: 'How many money is there?',
    right: 'How much money is there?'
  },
  'listen-compare': {
    lesson: 16,
    name: 'ฟังว่าอะไรมากกว่า',
    detail: 'สิ่งที่พูดก่อนคือสิ่งที่แพงกว่า ถูกกว่า หรือใหญ่กว่า เช่น The train is more expensive than the bus. รถไฟแพงกว่า'
  },
  'listen-number': {
    lesson: 16,
    name: 'ฟังตัวเลข teen กับ ty',
    detail: 'fifteen (15) ลงเสียงหนักท้ายคำ ส่วน fifty (50) ลงเสียงหนักต้นคำ'
  },

  // บทที่ 17
  'adj-first': {
    lesson: 17,
    name: 'คำบอกลักษณะอยู่หน้าสิ่งของ',
    detail: 'ภาษาไทยไว้ข้างหลัง อังกฤษไว้ข้างหน้า เช่น โรงพยาบาลใหม่ คือ a new hospital',
    wrong: 'I have a car old.',
    right: 'I have an old car.'
  },
  'adj-no-s': {
    lesson: 17,
    name: 'คำบอกลักษณะไม่เติม s',
    detail: 'แม้มีหลายสิ่งก็ไม่เติม s คำที่เติมคือสิ่งของ เช่น 2 old cars',
    wrong: 'They are healthys children.',
    right: 'They are healthy children.'
  },
  'adv-ly': {
    lesson: 17,
    name: 'บอกว่าทำอย่างไร เติม ly',
    detail: 'ดูว่าบอกวิธีทำของกริยาหลักไหม เช่น She drives carefully. เธอขับอย่างระมัดระวัง',
    wrong: 'She drives careful.',
    right: 'She drives carefully.'
  },
  'adj-after-be': {
    lesson: 17,
    name: 'บอกว่าเป็นอย่างไร หลัง am, is, are ไม่ใช้ ly',
    detail: 'เช่น The message is clear. ข้อความชัดเจน ไม่มีกริยาหลัก จึงไม่เติม ly',
    wrong: 'The message is clearly.',
    right: 'The message is clear.'
  },
  'adv-spell': {
    lesson: 17,
    name: 'ลงท้ายด้วย y เปลี่ยนเป็น ily',
    detail: 'เช่น easy เป็น easily, busy เป็น busily, healthy เป็น healthily',
    wrong: 'He finished easyly.',
    right: 'He finished easily.'
  },
  'adv-special': {
    lesson: 17,
    name: 'good เป็น well ส่วน fast, hard ใช้รูปเดิม',
    detail: 'เช่น She cooks well. He runs fast. They work hard. ไม่มีคำว่า fastly',
    wrong: 'She cooks good.',
    right: 'She cooks well.'
  },
  'freq-place': {
    lesson: 17,
    name: 'always, usually, sometimes, never อยู่หน้ากริยาหลัก',
    detail: 'เช่น I always walk. แต่อยู่หลัง am, is, are เช่น She is always busy.',
    wrong: 'I walk always to work.',
    right: 'I always walk to work.'
  },
  'freq-never': {
    lesson: 17,
    name: 'never แปลว่าไม่เคยแล้ว ไม่ใส่ not อีก',
    detail: "เลือกอย่างเดียว เช่น I never take medicine. หรือ I don't take medicine.",
    wrong: "I don't never take medicine.",
    right: 'I never take medicine.'
  },
  'listen-freq': {
    lesson: 17,
    name: 'ฟังว่าทำบ่อยแค่ไหน',
    detail: 'ฟังคำก่อนกริยา always เสมอ, usually ปกติ, sometimes บางครั้ง, never ไม่เคย'
  },
  'listen-how': {
    lesson: 17,
    name: 'ฟังว่าทำอย่างไร',
    detail: 'ฟังคำท้ายประโยค เช่น carefully ระมัดระวัง, clearly ชัดเจน, fast เร็ว'
  },

  // บทที่ 18
  'conj-and-but': {
    lesson: 18,
    name: 'and ไปทางเดียวกัน but ขัดกัน',
    detail: 'เช่น The car is small and quiet. ส่วน The car is small, but it is fast.'
  },
  'conj-or': {
    lesson: 18,
    name: 'or ใช้ให้เลือก',
    detail: 'แปลว่า หรือ เช่น Do you go by train or by bus?'
  },
  'conj-because': {
    lesson: 18,
    name: 'because ตามด้วยเหตุ',
    detail: 'เช่น I stayed home because it rained. ฝนตกเป็นเหตุ',
    wrong: 'It rained because I stayed home.',
    right: 'I stayed home because it rained.'
  },
  'conj-so': {
    lesson: 18,
    name: 'so ตามด้วยผล',
    detail: 'เช่น It rained, so I stayed home. การอยู่บ้านเป็นผล',
    wrong: 'I stayed home, so it rained.',
    right: 'It rained, so I stayed home.'
  },
  'conj-although': {
    lesson: 18,
    name: 'although ใช้เมื่อผลไม่เป็นอย่างที่คิด',
    detail: 'แปลว่า ถึงแม้ เช่น Although he was sick, he went to work.'
  },
  'conj-one': {
    lesson: 18,
    name: 'ใช้คำเชื่อมคำเดียว ไม่ใช้เป็นคู่',
    detail: 'มี although แล้วไม่ใส่ but มี because แล้วไม่ใส่ so ต่างจากภาษาไทยที่พูด ถึงแม้...แต่',
    wrong: 'Although it is old, but it is fast.',
    right: 'Although it is old, it is fast.'
  },
  'if-when': {
    lesson: 18,
    name: 'if ยังไม่แน่ when เกิดแน่หรือเกิดแล้ว',
    detail: 'ถามตัวเองว่า ไม่เกิดได้ไหม ไม่เกิดก็ได้ใช้ if ส่วนเกิดแน่หรือเกิดแล้วใช้ when ถ้าเป็นแบบนั้นทุกครั้งใช้ได้ทั้งคู่',
    wrong: 'If I was a child, I walked to school.',
    right: 'When I was a child, I walked to school.'
  },
  'if-present': {
    lesson: 18,
    name: 'หลัง if และ when ไม่ใส่ will',
    detail: 'will อยู่ในส่วนที่บอกผล เช่น When she comes, we will go. ยกเว้น when ที่เป็นคำถาม เช่น When will she come?',
    wrong: 'If it will rain, we will stay home.',
    right: 'If it rains, we will stay home.'
  },
  'listen-reason': {
    lesson: 18,
    name: 'ฟังเหตุผลหลัง because',
    detail: 'เช่น I stayed home because I was sick. เหตุผลคือป่วย'
  },
  'listen-but': {
    lesson: 18,
    name: 'ฟังให้จบหลัง but',
    detail: "หลัง but มักเป็นสิ่งที่คนพูดอยากบอกจริง ๆ เช่น The car is good, but I won't buy it. คือไม่ซื้อ"
  },

  // บทที่ 19
  'perf-have': {
    lesson: 19,
    name: 'ทำแล้ว ใช้ have หรือ has ตามประธาน',
    detail: 'I, you, we, they และหลายสิ่งใช้ have ส่วน he, she, it และสิ่งเดียวใช้ has',
    wrong: 'She have finished.',
    right: 'She has finished.'
  },
  'perf-form': {
    lesson: 19,
    name: 'หลัง have, has ใช้กริยาช่อง 3',
    detail: 'คำทั่วไปเติม ed เหมือนอดีต เช่น The rain has stopped.',
    wrong: 'We have clean the beach.',
    right: 'We have cleaned the beach.'
  },
  'perf-special': {
    lesson: 19,
    name: 'กริยาช่อง 3 แบบพิเศษ ต้องจำเป็นชุด',
    detail: 'เช่น go, went, gone และ see, saw, seen ช่อง 2 ใช้กับอดีต ช่อง 3 ใช้หลัง have, has',
    wrong: 'I have saw this photo.',
    right: 'I have seen this photo.'
  },
  'perf-or-past': {
    lesson: 19,
    name: 'บอกเวลาที่จบไปแล้ว ไม่ใช้ have',
    detail: 'มี yesterday, last week, last year ใช้อดีตธรรมดา เช่น I saw it yesterday.',
    wrong: 'I have seen him yesterday.',
    right: 'I saw him yesterday.'
  },
  'since-for': {
    lesson: 19,
    name: 'for นับว่านานเท่าไร since บอกจุดเริ่ม',
    detail: 'เช่น for 2 months เป็นเวลา 2 เดือน, since Monday ตั้งแต่วันจันทร์',
    wrong: 'I have worked here since 2 months.',
    right: 'I have worked here for 2 months.'
  },
  'perf-been': {
    lesson: 19,
    name: 'been คือช่อง 3 ของ am, is, are',
    detail: 'ไม่มีกริยาหลัก และเป็นมาจนถึงตอนนี้ ใช้ have been หรือ has been เช่น I have been busy since Monday.',
    wrong: 'She has was sick since Monday.',
    right: 'She has been sick since Monday.'
  },
  'perf-not': {
    lesson: 19,
    name: "ยังไม่ได้ทำ ใช้ haven't, hasn't กับช่อง 3",
    detail: "เช่น He hasn't finished. ส่วน didn't ใช้กับรูปเดิม เช่น He didn't finish.",
    wrong: "I didn't seen it.",
    right: "I haven't seen it."
  },
  'perf-ask': {
    lesson: 19,
    name: 'ถามว่าเคยไหม ใช้ Have you ever กับช่อง 3',
    detail: 'เช่น Have you ever eaten this food? ส่วน Did ใช้กับรูปเดิม เช่น Did you eat?',
    wrong: 'Did you ever seen the sea?',
    right: 'Have you ever seen the sea?'
  },
  'listen-perf': {
    lesson: 19,
    name: "ฟังว่ามี n't หลัง have, has ไหม",
    detail: "has arrived คือมาถึงแล้ว hasn't arrived คือยังมาไม่ถึง"
  },
  'listen-long': {
    lesson: 19,
    name: 'ฟังว่านานเท่าไร หรือตั้งแต่เมื่อไร',
    detail: 'หลัง for คือความนาน เช่น for five years หลัง since คือจุดเริ่ม เช่น since May'
  },

  // บทที่ 20
  'pass-be': {
    lesson: 20,
    name: 'ถูกทำ ใช้ is, are แล้วตามด้วยกริยาช่อง 3',
    detail: 'ภาษาไทยมักไม่พูดคำว่าถูก แต่อังกฤษต้องมี is หรือ are ตามประธาน เช่น This bag is made in Japan.',
    wrong: 'This bag made in Japan.',
    right: 'This bag is made in Japan.'
  },
  'pass-form': {
    lesson: 20,
    name: 'ถูกทำ หลัง is, are ใช้กริยาช่อง 3',
    detail: 'เช่น Rice is exported. ข้าวถูกส่งออก ต่างจาก They export rice.',
    wrong: 'Rice is export.',
    right: 'Rice is exported.'
  },
  'pass-special': {
    lesson: 20,
    name: 'ถูกทำ กับกริยาช่อง 3 แบบพิเศษ',
    detail: 'เช่น made, sold, grown, sent, written, taken ใช้ช่อง 3 ไม่ใช้ช่อง 2',
    wrong: 'Coffee is grew here.',
    right: 'Coffee is grown here.'
  },
  'pass-past': {
    lesson: 20,
    name: 'ถูกทำไปแล้ว ใช้ was, were',
    detail: 'เปลี่ยนแค่ is, are เป็น was, were ส่วนกริยาช่อง 3 เหมือนเดิม',
    wrong: 'The car is made here in 2020.',
    right: 'The car was made here in 2020.'
  },
  'pass-by': {
    lesson: 20,
    name: 'บอกว่าใครทำ ใช้ by',
    detail: 'by แปลว่า โดย เช่น This robot was made by my father.'
  },
  'act-or-pass': {
    lesson: 20,
    name: 'ถามว่า ประธานทำเองได้ไหม',
    detail: 'ทำเองใช้กริยาธรรมดา เช่น I sent the email. ทำเองไม่ได้ใช้ is, was กับกริยาช่อง 3 เช่น The email was sent.',
    wrong: 'The email sent last night.',
    right: 'The email was sent last night.'
  },
  'pass-never': {
    lesson: 20,
    name: 'happen, arrive, come, go ไม่มีรูปถูกทำ',
    detail: 'เกิดขึ้นเองหรือไปเอง จึงไม่ใส่ is, was ข้างหน้า',
    wrong: 'The bus was arrived.',
    right: 'The bus arrived.'
  },
  'listen-by': {
    lesson: 20,
    name: 'ฟังว่าใครเป็นคนทำ',
    detail: 'คนที่อยู่หลัง by คือผู้ทำ เช่น The doctor was helped by a robot. หุ่นยนต์เป็นคนช่วย'
  },

  // บทที่ 21
  'rel-who': {
    lesson: 21,
    name: 'ขยายคน ใช้ who',
    detail: 'who กลางประโยคแปลว่า ที่ เช่น I know a woman who speaks Japanese.',
    wrong: 'I know a woman which speaks Japanese.',
    right: 'I know a woman who speaks Japanese.'
  },
  'rel-which': {
    lesson: 21,
    name: 'ขยายสิ่งของหรือสัตว์ ใช้ which',
    detail: 'เช่น This is a bus which goes to the airport.',
    wrong: 'This is a bus who goes to the airport.',
    right: 'This is a bus which goes to the airport.'
  },
  'rel-that': {
    lesson: 21,
    name: 'มีคำนามข้างหน้า ใช้ that',
    detail: 'that แปลว่า ที่ ใช้ขยายคำนามได้ทั้งคนและสิ่งของ เช่น the bag that I want',
    wrong: 'This is the bag what I want.',
    right: 'This is the bag that I want.'
  },
  'rel-what': {
    lesson: 21,
    name: 'ไม่มีคำนามข้างหน้า ใช้ what',
    detail: 'what แปลว่า สิ่งที่ มีคำว่าสิ่งอยู่ในตัวแล้ว เช่น Tell me what you saw.',
    wrong: 'This is that I want.',
    right: 'This is what I want.'
  },
  'rel-no-repeat': {
    lesson: 21,
    name: 'มี who, which, that แล้ว ไม่พูดซ้ำด้วย it, he, she',
    detail: 'who, which, that แทนคำนามข้างหน้าอยู่แล้ว เช่น This is the car that I want.',
    wrong: 'This is the car that I want it.',
    right: 'This is the car that I want.'
  },
  'rel-verb': {
    lesson: 21,
    name: 'หลัง who, that เป็นกริยาทันที ให้ดูคำข้างหน้า',
    detail: 'ถามว่าใครทำ เช่น a man who lives here คนเดียวเติม s ส่วน people who live here ไม่เติม',
    wrong: 'I know a man who live here.',
    right: 'I know a man who lives here.'
  },
  'rel-verb-owner': {
    lesson: 21,
    name: 'หลัง that มีคนทำแล้ว ให้ดูคนนั้น',
    detail: 'เช่น the photos that he takes คนถ่ายคือ he จึงเติม s ไม่ต้องดูว่ามีกี่รูป',
    wrong: 'These are the photos that he take.',
    right: 'These are the photos that he takes.'
  },
  'rel-main': {
    lesson: 21,
    name: 'ประโยคยาว ใส่วงเล็บส่วนขยายก่อน',
    detail: 'The people (who use this app) are happy. ตัดวงเล็บออกแล้วเลือก is หรือ are ตามคำที่เหลือ',
    wrong: 'The people who use this app is happy.',
    right: 'The people who use this app are happy.'
  },
  'listen-rel': {
    lesson: 21,
    name: 'ฟังว่าคนไหนหรืออันไหน',
    detail: 'ฟังส่วนหลัง who, that เช่น who called me คือคนที่โทรหาฉัน ส่วน that I called คือคนที่ฉันโทรหา'
  },

  // บทที่ 22
  'if2-past': {
    lesson: 22,
    name: 'เรื่องสมมติ หลัง if ใช้กริยาช่อง 2',
    detail: 'ไม่จริง ให้ถอยหนึ่งก้าว have เป็น had แต่ยังหมายถึงตอนนี้ เช่น If I had a car, I would go.',
    wrong: 'If I have a car, I would go.',
    right: 'If I had a car, I would go.'
  },
  'if2-would': {
    lesson: 22,
    name: 'เรื่องสมมติ ส่วนที่บอกผลใช้ would',
    detail: "will ถอยเป็น would และ won't ถอยเป็น wouldn't",
    wrong: 'If I had a car, I will go.',
    right: 'If I had a car, I would go.'
  },
  'if2-base': {
    lesson: 22,
    name: 'หลัง would ใช้กริยาช่อง 1',
    detail: 'ไม่ต้องถอยอีกและไม่เติม s เหมือนหลัง will',
    wrong: 'He would helps us.',
    right: 'He would help us.'
  },
  'if2-were': {
    lesson: 22,
    name: 'เรื่องสมมติ ใช้ were กับทุกประธาน',
    detail: 'If I were you แปลว่า ถ้าฉันเป็นคุณ เห็น I were แล้วรู้ทันทีว่าไม่จริง',
    wrong: 'If I am you, I would wait.',
    right: 'If I were you, I would wait.'
  },
  'if-real': {
    lesson: 22,
    name: 'ถอยทั้งคู่ หรือไม่ถอยทั้งคู่',
    detail: 'เป็นไปได้จริง If it rains, I will stay home. แค่สมมติ If it rained now, I would stay home.',
    wrong: 'If it rained now, I will stay home.',
    right: 'If it rained now, I would stay home.'
  },
  'borrow-lend': {
    lesson: 22,
    name: 'borrow ยืมมา lend ให้ยืม',
    detail: 'เช่น I borrow money from the bank. ส่วน The bank lends me money.',
    wrong: 'Can you borrow me your phone?',
    right: 'Can you lend me your phone?'
  },
  'enough-place': {
    lesson: 22,
    name: 'enough อยู่หน้าสิ่งของ แต่อยู่หลังคำบอกลักษณะ',
    detail: 'เช่น enough time เวลาพอ ส่วน big enough ใหญ่พอ',
    wrong: 'I have time enough. It is enough big.',
    right: 'I have enough time. It is big enough.'
  },
  'should-might': {
    lesson: 22,
    name: 'should ควร, might อาจจะ',
    detail: 'แนะนำใช้ should ยังไม่แน่ใช้ might ส่วนแน่ใจแล้วใช้ will'
  },
  'should-base': {
    lesson: 22,
    name: 'หลัง should, might ใช้กริยาช่อง 1',
    detail: 'ไม่เติม s แม้ประธานเป็น he, she, it เหมือนหลัง can และ will',
    wrong: 'She should sleeps more.',
    right: 'She should sleep more.'
  },
  'should-not': {
    lesson: 22,
    name: "ไม่ควร ใช้ shouldn't",
    detail: "เช่น You shouldn't click this link. ส่วน might ใช้ might not",
    wrong: "You don't should work today.",
    right: "You shouldn't work today."
  },
  'listen-would': {
    lesson: 22,
    name: 'ฟัง would แล้วรู้ว่าแค่สมมติ',
    detail: 'ความจริงมักตรงข้าม เช่น If I were rich, I would buy it. จริง ๆ ไม่รวย'
  },
  'listen-lend': {
    lesson: 22,
    name: 'ฟังว่าใครยืมใคร',
    detail: 'lent me คือให้ฉันยืม ส่วน I borrowed from คือฉันยืมมาจาก'
  },

  // บทที่ 23
  'verb-to': {
    lesson: 23,
    name: 'หลัง want, need, plan, decide, hope ใช้ to',
    detail: 'to ชี้ไปข้างหน้า กริยากลุ่มนี้มักพูดถึงเรื่องที่ยังไม่ได้ทำ เช่น I want to help.',
    wrong: 'I want helping.',
    right: 'I want to help.'
  },
  'to-base': {
    lesson: 23,
    name: 'หลัง to ใช้กริยาช่อง 1 เสมอ',
    detail: 'กริยาตัวแรกเปลี่ยนตามประธานและเวลาไปแล้ว หลัง to จึงไม่เติม s หรือ ed',
    wrong: 'She wants to helps.',
    right: 'She wants to help.'
  },
  'verb-ing': {
    lesson: 23,
    name: 'หลัง enjoy, finish, stop, avoid ใช้กริยาเติม ing',
    detail: 'ing คือเรื่องที่ทำอยู่หรือทำแล้ว ส่วน avoid ต้องจำ เช่น I enjoy helping people.',
    wrong: 'I enjoy to help people.',
    right: 'I enjoy helping people.'
  },
  'prep-ing': {
    lesson: 23,
    name: 'หลัง for, at, about, without ใช้กริยาเติม ing',
    detail: 'ing ทำให้กริยากลายเป็นคำนาม แปลว่า การ... เช่น Thank you for calling.',
    wrong: 'Thank you for call.',
    right: 'Thank you for calling.'
  },
  'to-purpose': {
    lesson: 23,
    name: 'บอกว่า "เพื่อ" ทำอะไร ใช้ to กับกริยาช่อง 1',
    detail: 'ส่วน for ตามด้วยสิ่งของหรือคน เช่น I bought this for my mother.',
    wrong: 'I went to the shop for buy rice.',
    right: 'I went to the shop to buy rice.'
  },
  'ing-subject': {
    lesson: 23,
    name: 'ขึ้นต้นด้วยกริยาเติม ing ใช้ is',
    detail: 'แปลว่า การ... นับเป็นเรื่องเดียว ไม่ต้องดูคำที่อยู่ติดกับ is เช่น Reading books is my hobby.',
    wrong: 'Reading books are my hobby.',
    right: 'Reading books is my hobby.'
  },
  'listen-plan': {
    lesson: 23,
    name: 'ฟังว่าทำแล้ว หรือยังไม่ได้ทำ',
    detail: 'want to, plan to มักยังไม่ได้ทำ ส่วน finish, stop ตามด้วย ing คือทำมาแล้ว'
  },

  // บทที่ 24
  'say-tell': {
    lesson: 24,
    name: 'told ต้องมีคนฟังตามหลังทันที',
    detail: 'เช่น told me, told us ถ้าไม่มีคนฟังใช้ said',
    wrong: 'She said me that it was hot.',
    right: 'She told me that it was hot.'
  },
  'rep-back': {
    lesson: 24,
    name: 'เล่าคำพูด ให้ถอยหนึ่งก้าว',
    detail: 'am, is เป็น was และ are เป็น were ส่วนกริยาหลักเป็นช่อง 2 เช่น "I have a car." เล่าว่า Ben said that he had a car.',
    wrong: 'Ben said that he have a car.',
    right: 'Ben said that he had a car.'
  },
  'rep-modal': {
    lesson: 24,
    name: 'เล่าคำพูด will เป็น would, can เป็น could',
    detail: 'เช่น "I will wait." เล่าว่า Ben said that he would wait.',
    wrong: 'Ben said that he will wait.',
    right: 'Ben said that he would wait.'
  },
  'rep-person': {
    lesson: 24,
    name: 'เล่าคำพูด ต้องเปลี่ยน I เป็น he, she',
    detail: 'ถามว่า I คนนั้นคือใคร และ my เปลี่ยนเป็น his, her เช่น "I love my city." เล่าว่า Ben said that he loved his city.'
  },
  'rep-if': {
    lesson: 24,
    name: 'เล่าคำถามที่ตอบว่าใช่หรือไม่ ใช้ if',
    detail: 'if ตรงนี้แปลว่า ไหม เช่น "Is it hot?" เล่าว่า She asked if it was hot.',
    wrong: 'She asked that it was hot.',
    right: 'She asked if it was hot.'
  },
  'rep-ask-order': {
    lesson: 24,
    name: 'เล่าคำถาม ประธานอยู่หน้ากริยา',
    detail: 'เล่าต่อแล้วไม่ใช่คำถาม จึงไม่มี do, does, did',
    wrong: 'She asked where did I live.',
    right: 'She asked where I lived.'
  },
  'rep-told-to': {
    lesson: 24,
    name: 'เล่าคำสั่ง ใช้ told ตามด้วยคนฟัง แล้ว to',
    detail: 'หลัง to ใช้กริยาช่อง 1 เช่น "Wait here." เล่าว่า He told me to wait there.',
    wrong: 'He told me wait there.',
    right: 'He told me to wait there.'
  },
  'rep-not-to': {
    lesson: 24,
    name: "เล่าคำว่า Don't ใช้ not to",
    detail: `Don't กลายเป็น not to ทั้งก้อน เช่น "Don't wait." เล่าว่า He told me not to wait.`,
    wrong: "He told me don't wait.",
    right: 'He told me not to wait.'
  },
  'past-ing': {
    lesson: 24,
    name: 'ตอนนั้นกำลังทำ ใช้ was, were กับ ing',
    detail: 'เปลี่ยน am, is เป็น was และ are เป็น were เช่น I was cooking when he called.',
    wrong: 'I was cook when he called.',
    right: 'I was cooking when he called.'
  },
  'past-ing-when': {
    lesson: 24,
    name: 'เรื่องที่แทรกเข้ามา ใช้กริยาช่อง 2',
    detail: 'เรื่องยาวที่ทำค้างอยู่ใช้ was, were กับ ing ส่วนเรื่องสั้นที่แทรกใช้กริยาช่อง 2',
    wrong: 'I was reading when she comes home.',
    right: 'I was reading when she came home.'
  },
  'had-v3': {
    lesson: 24,
    name: 'หลัง had ใช้กริยาช่อง 3',
    detail: 'ใช้เหมือนกันทุกประธาน เช่น She had gone home when I called.',
    wrong: 'She had went home.',
    right: 'She had gone home.'
  },
  'had-first': {
    lesson: 24,
    name: 'อดีต 2 เรื่อง เรื่องที่เกิดก่อนใช้ had',
    detail: 'เช่น When I arrived, the train had left. คือรถไฟออกไปก่อนฉันมาถึง',
    wrong: 'The shop has closed when I arrived yesterday.',
    right: 'The shop had closed when I arrived yesterday.'
  },
  'rep-had': {
    lesson: 24,
    name: 'เล่าคำพูด have, has เป็น had',
    detail: 'เช่น "I have finished." เล่าว่า Ben said that he had finished.'
  },
  'listen-who-said': {
    lesson: 24,
    name: 'ฟังว่าใครพูด ใครฟัง',
    detail: 'คนที่อยู่หน้า told คือคนพูด คนที่อยู่หลัง told คือคนฟัง'
  },
  'listen-told': {
    lesson: 24,
    name: 'ฟังว่าให้ทำ หรืออย่าทำ',
    detail: 'told me to คือให้ทำ ส่วน told me not to คืออย่าทำ'
  },

  // บทที่ 25
  'subj-real': {
    lesson: 25,
    name: 'หาประธานตัวจริง ใส่วงเล็บแล้วข้ามไป',
    detail: 'เจอ of, in, with, near หลังประธาน ให้ข้ามไปจนถึงกริยา เช่น The bags (in this shop) are cheap.',
    wrong: 'The door of the rooms are old.',
    right: 'The door of the rooms is old.'
  },
  'subj-and': {
    lesson: 25,
    name: 'มี and เชื่อม 2 คน 2 สิ่ง นับเป็นหลาย',
    detail: 'จึงใช้ are และกริยาไม่เติม s',
    wrong: 'Ann and Ben is late.',
    right: 'Ann and Ben are late.'
  },
  'subj-each': {
    lesson: 25,
    name: 'each, every, everyone นับเป็นหนึ่ง',
    detail: 'แปลเหมือนมีหลายคน แต่มองทีละคน จึงใช้ is, has หรือเติม s',
    wrong: 'Everyone are here.',
    right: 'Everyone is here.'
  },
  'subj-one-of': {
    lesson: 25,
    name: 'one of ให้ดูที่ one',
    detail: 'one of แปลว่า หนึ่งใน ตามด้วยหลายสิ่ง แต่กริยาเป็นแบบสิ่งเดียว',
    wrong: 'One of the cars are old.',
    right: 'One of the cars is old.'
  },
  'subj-several': {
    lesson: 25,
    name: 'both, several, many นับเป็นหลาย',
    detail: 'จึงใช้ are และกริยาไม่เติม s',
    wrong: 'Both cars is old.',
    right: 'Both cars are old.'
  },
  'time-clue': {
    lesson: 25,
    name: 'คำบอกเวลาชี้รูปกริยา',
    detail: 'in 2020 เกิดในปีนั้นและจบแล้ว ใช้กริยาช่อง 2 ส่วน since 2020 เริ่มปีนั้นและยังไม่จบ ใช้ have, has กับกริยาช่อง 3',
    wrong: 'He worked here since 2020.',
    right: 'He has worked here since 2020.'
  },
  'one-verb': {
    lesson: 25,
    name: '1 ประธาน ต่อ 1 กริยา',
    detail: 'กริยาตัวที่สองต้องมี who, which, that นำหน้า และถ้ายังไม่มีกริยาเลย ต้องใส่ is, are',
    wrong: 'The man lives here is a doctor.',
    right: 'The man who lives here is a doctor.'
  },
  'listen-subject': {
    lesson: 25,
    name: 'ฟังให้ออกว่าประธานคืออะไร',
    detail: 'คำที่อยู่หลัง of, in, with เป็นแค่ส่วนขยาย'
  },
  'listen-still': {
    lesson: 25,
    name: 'ฟังว่ายังทำอยู่ หรือจบแล้ว',
    detail: 'have, has กับ since คือยังไม่จบ ส่วนกริยาช่อง 2 กับ in ปีที่ผ่านมา คือจบแล้ว'
  },

  // บทที่ 26
  'form-noun': {
    lesson: 26,
    name: 'หลัง a, the, my ที่ไม่มีคำนามตามมา ใช้คำนาม',
    detail: 'ดูคำหน้าและคำหลังช่องว่างก่อนแปล เช่น This is a success.',
    wrong: 'This is a successful.',
    right: 'This is a success.'
  },
  'form-adj': {
    lesson: 26,
    name: 'หน้าคำนาม ใช้คำบอกลักษณะ',
    detail: 'เช่น a successful team ทีมที่ประสบความสำเร็จ',
    wrong: 'a successfully team',
    right: 'a successful team'
  },
  'form-adv': {
    lesson: 26,
    name: 'บอกว่าทำอย่างไร ใช้คำเติม ly',
    detail: 'เช่น She worked successfully. ส่วนหน้าคำนามไม่เติม ly',
    wrong: 'She worked successful.',
    right: 'She worked successfully.'
  },
  'form-ending': {
    lesson: 26,
    name: 'ท้ายคำบอกหน้าที่',
    detail: 'tion, sion, ment, ness เป็นคำนาม ส่วน ful, ive, able เป็นคำบอกลักษณะ และ ly มักบอกวิธีทำ'
  },
  'ed-ing-adj': {
    lesson: 26,
    name: 'ing แปลว่า น่า... ส่วน ed แปลว่า รู้สึก...',
    detail: 'เช่น I am bored. ฉันรู้สึกเบื่อ ส่วน The film is boring. หนังน่าเบื่อ',
    wrong: 'The film is bored.',
    right: 'The film is boring.'
  },
  'parallel': {
    lesson: 26,
    name: 'มี and แล้วต้องเป็นรูปเดียวกัน',
    detail: 'ดูตัวที่อยู่หน้า and แล้วทำตาม เช่น ตัวแรกเติม ing ตัวที่เหลือก็เติม ing',
    wrong: 'I like swimming and run.',
    right: 'I like swimming and running.'
  },
  'pair-words': {
    lesson: 26,
    name: 'คำเชื่อมที่มาเป็นคู่',
    detail: 'both คู่กับ and, either คู่กับ or, not only คู่กับ but also',
    wrong: 'This phone is both cheap or good.',
    right: 'This phone is both cheap and good.'
  },
  'listen-ed-ing': {
    lesson: 26,
    name: 'ฟังท้ายคำว่า ed หรือ ing',
    detail: 'bored รู้สึกเบื่อ ส่วน boring น่าเบื่อ'
  },
  'listen-pair': {
    lesson: 26,
    name: 'ฟังคำที่มาเป็นคู่',
    detail: 'either กับ or เลือกอย่างเดียว ส่วน not only กับ but also คือทั้งสองอย่าง'
  },

  // บทที่ 27
  'ctx-contrast': {
    lesson: 27,
    name: 'เจอ but, although, not ให้เดาว่าตรงข้าม',
    detail: 'รู้ความหมายส่วนหนึ่งก็เดาอีกส่วนได้ เช่น The first test was difficult, but the second was simple. simple จึงแปลว่า ง่าย'
  },
  'ctx-explain': {
    lesson: 27,
    name: 'หาคำอธิบายหรือตัวอย่างใกล้ ๆ',
    detail: 'which means, or, is called บอกความหมาย ส่วน such as, for example ยกตัวอย่างให้'
  },
  'ctx-cause': {
    lesson: 27,
    name: 'เดาคำจากเหตุและผล',
    detail: "เจอ because หรือ so ให้ถามว่าอะไรทำให้เกิดอะไร เช่น I was starving because I didn't eat all day. starving จึงแปลว่า หิวมาก"
  },
  'ctx-tone': {
    lesson: 27,
    name: 'ดูว่าเป็นเรื่องดีหรือไม่ดี',
    detail: 'เดาคำแปลไม่ออก แค่รู้ว่าไปทางดีหรือไม่ดี ก็ตัดตัวเลือกได้ เช่น No one ate it. อาหารจึงเป็นทางไม่ดี'
  },
  'word-pair': {
    lesson: 27,
    name: 'จำเป็นก้อน make, do, take',
    detail: 'make a decision, a mistake ส่วน do research, an experiment และ take a photo, a test',
    wrong: 'We must do a decision.',
    right: 'We must make a decision.'
  },
  'listen-ctx': {
    lesson: 27,
    name: 'ได้ยินคำที่ไม่รู้จัก ให้ฟังต่อ',
    detail: 'อย่าหยุดคิดที่คำเดียว ส่วนที่เหลือของประโยคมักมีคำใบ้'
  },

  // บทที่ 28
  'fam-noun': {
    lesson: 28,
    name: 'เลือกให้ถูกว่ากริยาหรือคำนาม',
    detail: 'หลังประธานหรือ must ใช้กริยา เช่น protect ส่วนหลัง the และหน้า of ใช้คำนาม เช่น protection',
    wrong: 'The protect of the sea is our job.',
    right: 'The protection of the sea is our job.'
  },
  'fam-adj': {
    lesson: 28,
    name: 'เติม al, ous ได้คำบอกลักษณะ',
    detail: 'เช่น nature เป็น natural และ danger เป็น dangerous',
    wrong: 'This road is danger.',
    right: 'This road is dangerous.'
  },
  'fam-less': {
    lesson: 28,
    name: 'ful แปลว่ามี less แปลว่าไม่มี',
    detail: 'เช่น careful ระวัง ส่วน careless ไม่ระวัง'
  },
  'prefix-not': {
    lesson: 28,
    name: 'un, in, im, dis แปลว่า ไม่',
    detail: 'เจอคำยาว ให้ปิดคำนำหน้าก่อน เช่น unsafe ไม่ปลอดภัย, impossible เป็นไปไม่ได้, disagree ไม่เห็นด้วย'
  },
  'prefix-other': {
    lesson: 28,
    name: 're อีกครั้ง, over มากเกินไป, mis ผิด',
    detail: 'เช่น reuse ใช้ซ้ำ, overuse ใช้มากเกินไป, misread อ่านผิด'
  },
  'fam-person': {
    lesson: 28,
    name: 'ท้ายคำ er, or, ist มักเป็นคน',
    detail: 'เช่น farmer ชาวนา, visitor ผู้มาเยือน, scientist นักวิทยาศาสตร์',
    wrong: 'My father is a farm.',
    right: 'My father is a farmer.'
  },
  'listen-prefix': {
    lesson: 28,
    name: 'ตั้งใจฟังต้นคำและท้ายคำ',
    detail: 'un, im, dis และ less สั้น ๆ แต่เปลี่ยนความหมายทั้งประโยค'
  },

  // บทที่ 29
  'main-topic': {
    lesson: 29,
    name: 'หัวข้อคือคำที่พูดซ้ำบ่อย',
    detail: 'ถามว่า What is this about? ให้หาคำที่ซ้ำเกือบทุกประโยค คำที่พูดครั้งเดียวไม่ใช่หัวข้อ'
  },
  'main-sentence': {
    lesson: 29,
    name: 'ใจความมักอยู่ประโยคแรกหรือสุดท้าย',
    detail: 'ถ้าประโยคสุดท้ายขึ้นต้นด้วย So, That is why หรือ In short มักเป็นข้อสรุป'
  },
  'main-or-detail': {
    lesson: 29,
    name: 'จริงตามเรื่อง แต่อาจเป็นแค่รายละเอียด',
    detail: 'ตัวเลข ชื่อคน และเรื่องหลัง For example มักเป็นรายละเอียด ใจความหลักต้องครอบคลุมทั้งเรื่อง'
  },
  'main-title': {
    lesson: 29,
    name: 'ชื่อเรื่องต้องพอดีกับเรื่อง',
    detail: 'ตัดข้อที่กว้างไป แคบไป หรือเรื่องไม่ได้พูดถึง แม้จะมีคำที่คุ้นตา'
  },
  'listen-topic': {
    lesson: 29,
    name: 'ฟังว่าคำไหนพูดซ้ำบ่อย',
    detail: 'ไม่ต้องจำทุกคำ คำที่ได้ยินซ้ำมักบอกว่าเรื่องนี้เกี่ยวกับอะไร'
  },

  // บทที่ 30
  'detail-key': {
    lesson: 30,
    name: 'หาคำสำคัญในคำถามก่อน',
    detail: 'เลือกคำสำคัญ 1-2 คำ แล้วกวาดตาหาในเรื่อง ถ้ามีตัวเลขหลายตัว ให้ดูคำข้าง ๆ'
  },
  'detail-synonym': {
    lesson: 30,
    name: 'คำตอบมักใช้คำอื่นที่แปลเหมือนกัน',
    detail: 'เช่น not expensive เหมือนกับ cheap ตัวเลือกที่ลอกคำจากเรื่องมาตรง ๆ อาจเป็นตัวหลอก'
  },
  'ref-word': {
    lesson: 30,
    name: 'it, them, one, this แทนสิ่งที่เพิ่งพูด',
    detail: 'ลองใส่คำเดิมกลับเข้าไปแล้วอ่านทั้งประโยค ข้อที่ได้ความหมายดีคือคำตอบ'
  },
  'detail-not': {
    lesson: 30,
    name: 'เจอ NOT ให้หาข้อที่ผิด',
    detail: 'ข้อไหนเรื่องบอกไว้ ให้ตัดทิ้ง ข้อที่เหลือคือคำตอบ'
  },
  'listen-detail': {
    lesson: 30,
    name: 'อ่านคำถามก่อนกดฟัง',
    detail: 'จะได้รู้ว่าต้องรอฟังเวลา คน หรือสิ่งของ'
  },

  // บทที่ 31
  'infer-clue': {
    lesson: 31,
    name: 'หาคำใบ้ 2 อย่างแล้วสรุป',
    detail: 'เช่น ถนนเปียกและทุกคนมีร่ม ฝนจึงน่าจะตก แม้เรื่องไม่ได้บอกตรง ๆ'
  },
  'infer-feeling': {
    lesson: 31,
    name: 'ดูการกระทำแล้วรู้ความรู้สึก',
    detail: 'เช่น นอนไม่หลับและเช็กของซ้ำ มักแปลว่า nervous กังวล'
  },
  'infer-limit': {
    lesson: 31,
    name: 'สรุปได้ แต่อย่าเดาเกินเรื่อง',
    detail: 'ต้องชี้ได้ว่าประโยคไหนบอก ระวังตัวเลือกที่มี all, never, always, no one หรือ the best'
  },
  'infer-purpose': {
    lesson: 31,
    name: 'ดูว่าผู้เขียนอยากให้เราทำอะไร',
    detail: 'to warn เตือน, to sell ขายของ, to thank ขอบคุณ, to invite เชิญ มักรู้ได้จากประโยคแรกกับประโยคสุดท้าย'
  },
  'listen-infer': {
    lesson: 31,
    name: 'ฟังแล้วจับคำใบ้ 2 อย่าง',
    detail: 'คนพูดไม่บอกคำตอบตรง ๆ เช่น ได้ยิน passport กับ plane น่าจะอยู่ที่สนามบิน'
  },

  // บทที่ 32
  'dlg-who': {
    lesson: 32,
    name: 'จับคำใบ้ว่าใครคุยกันที่ไหน',
    detail: 'ฟังประโยคแรกของพนักงานให้ดี เช่น Are you ready to order? คือร้านอาหาร'
  },
  'dlg-want': {
    lesson: 32,
    name: "หลัง I'd like และ I need คือสิ่งที่ต้องการ",
    detail: "I'd like ตามด้วยสิ่งของ ส่วน I'd like to ตามด้วยกริยาช่อง 1 ระวังสิ่งที่อีกคนเสนอแต่เขาไม่เอา"
  },
  'dlg-next': {
    lesson: 32,
    name: 'จะทำอะไรต่อ ให้ฟัง 2 ประโยคสุดท้าย',
    detail: "คำตอบมักอยู่หลัง I'll หรือ Let's ความคิดแรกมักถูกเปลี่ยน ให้รอฟัง Good idea หรือ OK"
  },
  'dlg-answer': {
    lesson: 32,
    name: 'ปฏิเสธแบบสุภาพ ไม่มีคำว่า no',
    detail: "I'd love to, but... และ I'm afraid I can't แปลว่าไม่ได้ ส่วน Sure และ That sounds good คือตอบรับ"
  },

  // บทที่ 33
  'talk-start': {
    lesson: 33,
    name: 'ฟัง 2 ประโยคแรกให้รู้ว่าเรื่องอะไร',
    detail: 'Attention, please คือประกาศ ส่วน Hi, this is Ben คือข้อความเสียงทางโทรศัพท์'
  },
  'story-order': {
    lesson: 33,
    name: 'ได้ยิน before ให้คิดลำดับใหม่',
    detail: 'Before A, B แปลว่า B เกิดก่อน เช่น Before he went to work, he ate. เขากินก่อนไปทำงาน'
  },
  'talk-change': {
    lesson: 33,
    name: 'อย่าเลือกตัวเลขแรกที่ได้ยิน',
    detail: 'หลัง but, actually มักเป็นข้อมูลใหม่ ส่วนคำหลัง not คือข้อมูลที่ไม่ใช่'
  },
  'talk-why': {
    lesson: 33,
    name: 'หาเหตุผลจาก because และ so',
    detail: 'หลัง because คือเหตุผล ส่วน so เหตุผลอยู่ข้างหน้า ถ้าไม่มีทั้งคู่ ให้ดูประโยคก่อนหน้า'
  },

  // ใช้ทุกบท เริ่มสอนในบทที่ 2
  'read-detail': {
    lesson: 2,
    name: 'อ่านหารายละเอียดในเรื่อง',
    detail: 'หาประโยคที่พูดถึงสิ่งที่ถาม แล้วอ่านให้จบทั้งประโยค ระวังคำว่า not'
  }
};
