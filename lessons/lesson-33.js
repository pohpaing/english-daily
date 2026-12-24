// เนื้อหาบทที่ 33 ประกาศ ข้อความเสียง และเรื่องเล่า บทพูดและคนทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[33] = {
  title: 'ฟังเรื่องเล่าสั้น ๆ',

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        {
          heading: 'คำศัพท์ 10 คำ',
          text: 'คำที่มักได้ยินในประกาศและเรื่องเล่า กดที่คำเพื่อฟังเสียง',
          points: []
        }
      ],
      vocab: [
        { word: 'announcement', meaning: 'ประกาศด้วยเสียง' },
        { word: 'first', meaning: 'อย่างแรก' },
        { word: 'then', meaning: 'จากนั้น' },
        { word: 'after that', meaning: 'หลังจากนั้น' },
        { word: 'before', meaning: 'ก่อน' },
        { word: 'finally', meaning: 'สุดท้าย' },
        { word: 'suddenly', meaning: 'ทันใดนั้น' },
        { word: 'actually', meaning: 'ที่จริงแล้ว' },
        { word: 'platform', meaning: 'ชานชาลา' },
        { word: 'wallet', meaning: 'กระเป๋าเงิน' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'ฟัง 2 ประโยคแรกให้รู้ว่าเป็นเรื่องอะไร',
          text: 'มีคนพูดคนเดียว ประโยคแรก ๆ มักบอกว่ากำลังฟังอะไรอยู่',
          points: [
            '*Attention, please.* คือประกาศ',
            '*Hi, this is Ben.* คือข้อความเสียงทางโทรศัพท์',
            '*Here is the weather.* คือพยากรณ์อากาศ',
            '*Last week, I...* คือเรื่องเล่า'
          ]
        },
        {
          heading: 'เคล็ดลับ: ฟังไม่ทันคำเดียว ให้ปล่อยไป',
          text: 'ถ้าหยุดคิดที่คำเดียว จะพลาดประโยคถัดไปทั้งประโยค ฟังให้จบก่อน แล้วค่อยฟังรอบสอง',
          points: []
        }
      ],
      vocab: [
        { word: 'Attention, please.', meaning: 'โปรดทราบ' }
      ],
      questions: [
        {
          id: '33-01',
          rule: 'talk-start',
          text: 'What is the talk about?',
          say: 'Good evening. Here is the weather for tomorrow. It will be hot in the morning, and it will rain in the afternoon. Please take an umbrella when you go out.',
          thai: 'ถามว่า: พูดเรื่องอะไร เสียง: สวัสดีตอนเย็นครับ นี่คืออากาศของวันพรุ่งนี้ ตอนเช้าจะร้อน และตอนบ่ายฝนจะตก โปรดนำร่มไปด้วยเวลาออกจากบ้าน',
          choices: ['A trip to the sea', "Tomorrow's weather"],
          correct: "Tomorrow's weather",
          why: 'เพราะประโยคที่สองบอกว่า Here is the weather for tomorrow และได้ยิน hot กับ rain ส่วนทะเลไม่มีใครพูดถึง',
          retry: {
            id: '33-01r',
            rule: 'talk-start',
            text: 'Where is the speaker?',
            say: 'Attention, please. The library will close in fifteen minutes. If you want to borrow a book, please bring it to the front desk now. Thank you.',
            thai: 'ถามว่า: คนพูดอยู่ที่ไหน เสียง: โปรดทราบ ห้องสมุดจะปิดใน 15 นาที ถ้าอยากยืมหนังสือ โปรดนำมาที่เคาน์เตอร์ตอนนี้ ขอบคุณครับ',
            choices: ['In a library', 'At a train station'],
            correct: 'In a library',
            why: 'เพราะหลัง Attention, please บอกว่า The library will close และพูดเรื่องยืมหนังสือ'
          }
        },
        {
          id: '33-02',
          rule: 'talk-start',
          text: 'Why is Ben calling?',
          say: "Hi, Ann. This is Ben from the hotel. You left your camera in your room this morning. It is at the front desk now. Please call me before six o'clock. Thank you.",
          thai: 'ถามว่า: Ben โทรมาทำไม เสียง: สวัสดีครับคุณ Ann นี่ Ben จากโรงแรมนะครับ เมื่อเช้าคุณลืมกล้องไว้ในห้อง ตอนนี้กล้องอยู่ที่เคาน์เตอร์ โปรดโทรหาผมก่อน 6 โมงเย็น ขอบคุณครับ',
          choices: ['Ann left something at the hotel.', 'Ann wants a hotel room.'],
          correct: 'Ann left something at the hotel.',
          why: 'เพราะประโยคที่สามบอกว่า You left your camera in your room ส่วน room พูดถึงแค่ว่าลืมกล้องไว้ที่ไหน',
          retry: {
            id: '33-02r',
            rule: 'talk-start',
            text: 'Why is the speaker calling?',
            say: "Hi, Dad. It's me. I'm at the station, but my train is late. I will be home at eight, not at seven. Please don't wait for me. You can eat first.",
            thai: 'ถามว่า: คนพูดโทรมาทำไม เสียง: สวัสดีค่ะพ่อ หนูเองนะ หนูอยู่ที่สถานี แต่รถไฟมาช้า หนูจะถึงบ้าน 2 ทุ่ม ไม่ใช่ 1 ทุ่ม พ่อไม่ต้องรอนะ กินก่อนได้เลย',
            choices: ['To buy a train ticket', 'To say that she will be late'],
            correct: 'To say that she will be late',
            why: 'เพราะเธอบอกว่ารถไฟมาช้า และจะถึงบ้าน 2 ทุ่ม ไม่ใช่ 1 ทุ่ม ส่วนเรื่องซื้อตั๋วไม่ได้พูดถึง'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'อะไรเกิดก่อน อะไรเกิดหลัง',
          text: 'คนเล่ามักเรียงเรื่องด้วย First, Then, After that, Finally แต่ before กับ after อาจพูดสลับลำดับ ให้ดูตรงนี้',
          points: [],
          form: [
            'Before A, B = B เกิดก่อน',
            'After A, B = A เกิดก่อน'
          ]
        },
        {
          heading: 'เคล็ดลับ: นับนิ้วตามเรื่อง',
          text: 'ได้ยินเหตุการณ์หนึ่งให้ยกนิ้วหนึ่ง พอเจอ before ให้ถามตัวเองว่าอันไหนเกิดก่อนจริง ๆ',
          points: []
        }
      ],
      vocab: [
        { word: 'together', meaning: 'ด้วยกัน' }
      ],
      questions: [
        {
          id: '33-03',
          rule: 'story-order',
          text: 'What did Nok do first?',
          say: 'Yesterday Nok did not have to work. First, she went to the market and bought fruit. Then she visited her grandmother. After that, they watched a film together. Nok came home at nine.',
          thai: 'ถามว่า: Nok ทำอะไรก่อน เสียง: เมื่อวาน Nok ไม่ต้องทำงาน อย่างแรก เธอไปตลาดและซื้อผลไม้ จากนั้นเธอไปหายาย หลังจากนั้นทั้งสองคนดูหนังด้วยกัน Nok กลับบ้าน 3 ทุ่ม',
          choices: ['She went to the market.', 'She visited her grandmother.'],
          correct: 'She went to the market.',
          why: 'เพราะได้ยิน First อยู่หน้า she went to the market ส่วนไปหายายอยู่หลัง Then จึงเกิดทีหลัง',
          retry: {
            id: '33-03r',
            rule: 'story-order',
            text: 'What did Tim do last?',
            say: 'Tim made dinner for his family. First, he cooked the eggs. Then he cooked the vegetables. They ate together and talked for an hour. Finally, Tim washed the plates.',
            thai: 'ถามว่า: Tim ทำอะไรเป็นอย่างสุดท้าย เสียง: Tim ทำอาหารเย็นให้ครอบครัว อย่างแรก เขาทำไข่ จากนั้นเขาทำผัก พวกเขากินด้วยกันและคุยกัน 1 ชั่วโมง สุดท้าย Tim ล้างจาน',
            choices: ['He cooked the eggs.', 'He washed the plates.'],
            correct: 'He washed the plates.',
            why: 'เพราะได้ยิน Finally อยู่หน้า Tim washed the plates ส่วนทำไข่อยู่หลัง First จึงเป็นอย่างแรก'
          }
        },
        {
          id: '33-04',
          rule: 'story-order',
          text: 'What did Lek do first?',
          say: 'Before Lek went to work, he took his son to school. After work, he went to the bank. Then he bought some medicine for his mother.',
          thai: 'ถามว่า: Lek ทำอะไรก่อน เสียง: ก่อนไปทำงาน Lek พาลูกชายไปโรงเรียน หลังเลิกงาน เขาไปธนาคาร จากนั้นเขาซื้อยาให้แม่',
          choices: ['He went to work.', 'He took his son to school.'],
          correct: 'He took his son to school.',
          why: 'เพราะ Before Lek went to work อยู่ข้างหน้า แต่การไปทำงานเกิดทีหลัง สิ่งที่เกิดก่อนคือพาลูกไปโรงเรียน',
          retry: {
            id: '33-04r',
            rule: 'story-order',
            text: 'What did Ploy do first?',
            say: 'Before Ploy left home, she called the restaurant. The owner said that it was full. So she went to the market. After that, she cooked dinner for her friends.',
            thai: 'ถามว่า: Ploy ทำอะไรก่อน เสียง: ก่อน Ploy ออกจากบ้าน เธอโทรหาร้านอาหาร เจ้าของบอกว่าร้านเต็ม เธอจึงไปตลาด หลังจากนั้นเธอทำอาหารเย็นให้เพื่อน',
            choices: ['She called the restaurant.', 'She left home.'],
            correct: 'She called the restaurant.',
            why: 'เพราะ Before Ploy left home แปลว่าการออกจากบ้านเกิดทีหลัง สิ่งที่เกิดก่อนคือโทรหาร้าน'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'ระวังข้อมูลที่เปลี่ยน',
          text: 'คนพูดมักบอกเวลาหรือสถานที่เดิมก่อน แล้วค่อยบอกของใหม่ คำถามมักถามหา *ของใหม่*',
          points: [
            '*usually* two, *but* this week three: คำตอบคือ three',
            'platform four, *not* platform two: คำตอบคือ four',
            'ten people. *Actually*, eight: คำตอบคือ eight'
          ]
        },
        {
          heading: 'เคล็ดลับ: อย่าเลือกตัวเลขแรกที่ได้ยิน',
          text: 'ได้ยิน but, not, actually, sorry เมื่อไร ให้ตั้งใจฟังตัวถัดไป',
          points: []
        }
      ],
      questions: [
        {
          id: '33-05',
          rule: 'talk-change',
          text: 'What time does the class start this week?',
          say: "Hello, everyone. This is about our English class on Monday. The class usually starts at two o'clock, but this week it will start at three o'clock. The room is the same.",
          thai: 'ถามว่า: สัปดาห์นี้เรียนกี่โมง เสียง: สวัสดีทุกคน นี่คือเรื่องชั้นเรียนภาษาอังกฤษวันจันทร์ ปกติเริ่มบ่าย 2 โมง แต่สัปดาห์นี้จะเริ่มบ่าย 3 โมง ห้องเรียนเหมือนเดิม',
          choices: ["At two o'clock", "At three o'clock"],
          correct: "At three o'clock",
          why: "เพราะได้ยิน but this week it will start at three ส่วน two o'clock อยู่หลัง usually คือเวลาปกติ",
          retry: {
            id: '33-05r',
            rule: 'talk-change',
            text: 'Where will the train leave from?',
            say: "Attention, please. The train to the airport is late. It will leave at ten o'clock. It will leave from platform four, not platform two. Please check your ticket.",
            thai: 'ถามว่า: รถไฟจะออกจากไหน เสียง: โปรดทราบ รถไฟไปสนามบินมาช้า จะออก 10 โมง ออกจากชานชาลาที่ 4 ไม่ใช่ชานชาลาที่ 2 โปรดดูตั๋วของท่าน',
            choices: ['Platform four', 'Platform two'],
            correct: 'Platform four',
            why: 'เพราะได้ยิน platform four, not platform two คำที่อยู่หลัง not คือที่ที่ไม่ใช่'
          }
        },
        {
          id: '33-06',
          rule: 'talk-change',
          text: 'How many people will come?',
          say: "Hi, this is Mai. I told you that ten people would come to the party. Actually, two of them are sick, so only eight people will come. Please don't buy too much food.",
          thai: 'ถามว่า: จะมีคนมากี่คน เสียง: สวัสดีค่ะ นี่ Mai นะ ฉันบอกคุณว่าจะมี 10 คนมางานเลี้ยง ที่จริงแล้วมี 2 คนป่วย จึงมาแค่ 8 คน อย่าซื้ออาหารมากเกินไปนะ',
          choices: ['Eight', 'Ten'],
          correct: 'Eight',
          why: 'เพราะได้ยิน Actually แล้วบอกว่า only eight people will come ส่วน ten คือจำนวนเดิม',
          retry: {
            id: '33-06r',
            rule: 'talk-change',
            text: 'Where will they meet?',
            say: "Hi, Sam. The coffee shop is closed today, so we cannot meet there. I will wait for you in front of the museum at one o'clock. It is next to the park.",
            thai: 'ถามว่า: พวกเขาจะพบกันที่ไหน เสียง: สวัสดี Sam วันนี้ร้านกาแฟปิด พวกเราจึงพบกันที่นั่นไม่ได้ ผมจะรอคุณหน้าพิพิธภัณฑ์ตอนบ่ายโมง อยู่ข้างสวนนะ',
            choices: ['At the coffee shop', 'At the museum'],
            correct: 'At the museum',
            why: 'เพราะได้ยิน we cannot meet there คือร้านกาแฟไปไม่ได้แล้ว และ I will wait in front of the museum'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ทำไมถึงเป็นแบบนั้น',
          text: 'คำถาม Why ให้ฟังหา because, so และ that is why',
          points: [
            'หลัง *because* คือเหตุผล',
            'หน้า *so* คือเหตุผล: The buses stopped, *so* Dan walked.'
          ]
        },
        {
          heading: 'เคล็ดลับ: บางครั้งไม่มีคำบอก',
          text: 'ถ้าไม่ได้ยิน because หรือ so ให้ดูประโยคก่อนหน้า สิ่งที่เกิดก่อนมักเป็นเหตุผล',
          points: []
        }
      ],
      vocab: [
        { word: 'glass', meaning: 'แก้ว กระจก' },
        { word: 'lost', meaning: 'ทำหาย เป็นช่อง 2 ของ lose' }
      ],
      questions: [
        {
          id: '33-07',
          rule: 'talk-why',
          text: 'Why did Dan walk to work?',
          say: 'Dan usually takes the bus to work. But yesterday there was a flood near his house, and the buses stopped. So Dan walked for an hour. When he arrived, the office was closed!',
          thai: 'ถามว่า: ทำไม Dan เดินไปทำงาน เสียง: ปกติ Dan นั่งรถเมล์ไปทำงาน แต่เมื่อวานน้ำท่วมใกล้บ้านเขา และรถเมล์หยุดวิ่ง Dan จึงเดิน 1 ชั่วโมง พอไปถึง ที่ทำงานปิด!',
          choices: ['He wanted to exercise.', 'The buses stopped.'],
          correct: 'The buses stopped.',
          why: 'เพราะหน้า So Dan walked บอกว่าน้ำท่วมและรถเมล์หยุด ส่วนเรื่องออกกำลังกายไม่มีใครพูดถึง',
          retry: {
            id: '33-07r',
            rule: 'talk-why',
            text: 'Why is the pool closed?',
            say: 'This is a message for all members. The pool is closed today. The storm last night was very strong, and now there is glass from the windows in the water. We hope to open again on Friday.',
            thai: 'ถามว่า: ทำไมสระว่ายน้ำปิด เสียง: ข้อความนี้ถึงสมาชิกทุกคน วันนี้สระว่ายน้ำปิด เมื่อคืนพายุแรงมาก และตอนนี้มีกระจกจากหน้าต่างอยู่ในน้ำ พวกเราหวังว่าจะเปิดอีกครั้งวันศุกร์',
            choices: ['There is glass in the water.', 'It is too crowded.'],
            correct: 'There is glass in the water.',
            why: 'เพราะประโยคหลังจากบอกว่าปิด อธิบายว่ามีพายุและมีกระจกในน้ำ แม้ไม่มีคำว่า because'
          }
        },
        {
          id: '33-08',
          rule: 'talk-why',
          text: 'Why was Mrs Kim happy in the evening?',
          say: 'Mrs Kim lost her wallet on the bus. She was very worried, because all her cards were in it. In the evening, a student came to her house with the wallet. Mrs Kim was very happy. The student did not want any money.',
          thai: 'ถามว่า: ทำไมตอนเย็นคุณ Kim มีความสุข เสียง: คุณ Kim ทำกระเป๋าเงินหายบนรถเมล์ เธอกังวลมาก เพราะบัตรทั้งหมดอยู่ในนั้น ตอนเย็นมีนักเรียนคนหนึ่งนำกระเป๋าเงินมาให้ที่บ้าน คุณ Kim มีความสุขมาก นักเรียนไม่เอาเงินเลย',
          choices: ['She got her wallet back.', 'She bought a new wallet.'],
          correct: 'She got her wallet back.',
          why: 'เพราะก่อนบอกว่ามีความสุข มีนักเรียนนำกระเป๋าเงินมาคืน ส่วนการซื้อใบใหม่ไม่มีในเรื่อง',
          retry: {
            id: '33-08r',
            rule: 'talk-why',
            text: 'Why did Ton give his phone to his mother?',
            say: 'Ton played games on his phone every night, so he was always tired in class. Now he gives his phone to his mother at nine every night. He sleeps well, and his test results are better.',
            thai: 'ถามว่า: ทำไม Ton ให้โทรศัพท์แม่ เสียง: Ton เล่นเกมในโทรศัพท์ทุกคืน เขาจึงเหนื่อยในห้องเรียนเสมอ ตอนนี้เขาให้โทรศัพท์แม่ทุกคืนตอน 3 ทุ่ม เขานอนหลับดี และผลสอบก็ดีขึ้น',
            choices: ['His phone was broken.', 'He was always tired in class.'],
            correct: 'He was always tired in class.',
            why: 'เพราะประโยคก่อนหน้าบอกว่าเล่นเกมทุกคืนจนเหนื่อย จึงแก้ด้วยการให้โทรศัพท์แม่ ส่วนโทรศัพท์ไม่ได้เสีย'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'เรื่องยาวขึ้น: วันสัมภาษณ์งานของ Pete',
          text: 'เรื่องนี้ยาวไม่ถึง 1 นาที ใช้เรื่องเดิมทั้ง 3 ข้อ ฟังรอบแรกให้รู้ว่าเกิดอะไรขึ้น รอบสองค่อยหาคำตอบ',
          points: []
        }
      ],
      vocab: [
        { word: 'manager', meaning: 'ผู้จัดการ' },
        { word: 'ran', meaning: 'วิ่ง เป็นช่อง 2 ของ run' }
      ],
      questions: [
        {
          id: '33-09',
          rule: 'story-order',
          text: 'What did Pete do before the interview?',
          say: 'Last Friday, Pete had a job interview. First, he took the bus. Suddenly, the woman next to him said that she was very sick. Pete stopped the bus and called the hospital. He waited with her, and a doctor came. After that, Pete ran to the interview, but he was forty minutes late. He told the manager about the woman. The manager was quiet. Then he looked at his phone and smiled. "That woman is my mother," he said. "She called me ten minutes ago. When can you start?"',
          thai: 'ถามว่า: ก่อนสัมภาษณ์ Pete ทำอะไร',
          choices: ['He called the manager.', 'He helped a sick woman.'],
          correct: 'He helped a sick woman.',
          why: 'เพราะเขาโทรหาโรงพยาบาลและรอกับผู้หญิง แล้ว After that จึงวิ่งไปสัมภาษณ์ ส่วนคนที่เขาโทรหาคือโรงพยาบาล ไม่ใช่ผู้จัดการ',
          retry: {
            id: '33-09r',
            rule: 'story-order',
            text: 'What did Pete do first?',
            say: 'Last Friday, Pete had a job interview. First, he took the bus. Suddenly, the woman next to him said that she was very sick. Pete stopped the bus and called the hospital. He waited with her, and a doctor came. After that, Pete ran to the interview, but he was forty minutes late. He told the manager about the woman. The manager was quiet. Then he looked at his phone and smiled. "That woman is my mother," he said. "She called me ten minutes ago. When can you start?"',
            thai: 'ถามว่า: Pete ทำอะไรก่อน',
            choices: ['He took the bus.', 'He ran to the interview.'],
            correct: 'He took the bus.',
            why: 'เพราะได้ยิน First, he took the bus ส่วนวิ่งไปสัมภาษณ์อยู่หลัง After that'
          }
        },
        {
          id: '33-10',
          rule: 'talk-why',
          text: 'Why was Pete late?',
          say: 'Last Friday, Pete had a job interview. First, he took the bus. Suddenly, the woman next to him said that she was very sick. Pete stopped the bus and called the hospital. He waited with her, and a doctor came. After that, Pete ran to the interview, but he was forty minutes late. He told the manager about the woman. The manager was quiet. Then he looked at his phone and smiled. "That woman is my mother," he said. "She called me ten minutes ago. When can you start?"',
          thai: 'ถามว่า: ทำไม Pete ไปสาย',
          choices: ['He waited with the woman.', 'He took the wrong bus.'],
          correct: 'He waited with the woman.',
          why: 'เพราะเขาหยุดช่วยและรอจนหมอมา จึงไปสาย 40 นาที ไม่มีใครบอกว่านั่งรถผิดคัน',
          retry: {
            id: '33-10r',
            rule: 'talk-why',
            text: 'Why did the manager smile?',
            say: 'Last Friday, Pete had a job interview. First, he took the bus. Suddenly, the woman next to him said that she was very sick. Pete stopped the bus and called the hospital. He waited with her, and a doctor came. After that, Pete ran to the interview, but he was forty minutes late. He told the manager about the woman. The manager was quiet. Then he looked at his phone and smiled. "That woman is my mother," he said. "She called me ten minutes ago. When can you start?"',
            thai: 'ถามว่า: ทำไมผู้จัดการยิ้ม',
            choices: ['Pete was late.', 'His mother told him about Pete.'],
            correct: 'His mother told him about Pete.',
            why: 'เพราะเขาพูดว่าผู้หญิงคนนั้นคือแม่ของเขา และแม่โทรมาเล่าแล้ว'
          }
        },
        {
          id: '33-11',
          rule: 'infer-clue',
          text: 'What will probably happen next?',
          say: 'Last Friday, Pete had a job interview. First, he took the bus. Suddenly, the woman next to him said that she was very sick. Pete stopped the bus and called the hospital. He waited with her, and a doctor came. After that, Pete ran to the interview, but he was forty minutes late. He told the manager about the woman. The manager was quiet. Then he looked at his phone and smiled. "That woman is my mother," he said. "She called me ten minutes ago. When can you start?"',
          thai: 'ถามว่า: น่าจะเกิดอะไรขึ้นต่อ เสียง: วันศุกร์ที่แล้ว Pete มีสัมภาษณ์งาน อย่างแรก เขานั่งรถเมล์ ทันใดนั้น ผู้หญิงข้าง ๆ บอกว่าเธอป่วยมาก Pete ให้รถหยุดและโทรหาโรงพยาบาล เขารอกับเธอ แล้วหมอก็มา หลังจากนั้น Pete วิ่งไปสัมภาษณ์ แต่สาย 40 นาที เขาเล่าเรื่องผู้หญิงคนนั้นให้ผู้จัดการฟัง ผู้จัดการเงียบ แล้วมองโทรศัพท์และยิ้ม เขาพูดว่า "ผู้หญิงคนนั้นคือแม่ของผม แม่โทรหาผมเมื่อ 10 นาทีก่อน คุณเริ่มงานได้เมื่อไร"',
          choices: ['Pete will look for another job.', 'Pete will get the job.'],
          correct: 'Pete will get the job.',
          why: 'เพราะผู้จัดการยิ้มและถามว่า When can you start? คือเริ่มงานได้เมื่อไร',
          retry: {
            id: '33-11r',
            rule: 'infer-clue',
            text: 'Who was the sick woman?',
            say: 'Last Friday, Pete had a job interview. First, he took the bus. Suddenly, the woman next to him said that she was very sick. Pete stopped the bus and called the hospital. He waited with her, and a doctor came. After that, Pete ran to the interview, but he was forty minutes late. He told the manager about the woman. The manager was quiet. Then he looked at his phone and smiled. "That woman is my mother," he said. "She called me ten minutes ago. When can you start?"',
            thai: 'ถามว่า: ผู้หญิงที่ป่วยเป็นใคร เสียง: วันศุกร์ที่แล้ว Pete มีสัมภาษณ์งาน อย่างแรก เขานั่งรถเมล์ ทันใดนั้น ผู้หญิงข้าง ๆ บอกว่าเธอป่วยมาก Pete ให้รถหยุดและโทรหาโรงพยาบาล เขารอกับเธอ แล้วหมอก็มา หลังจากนั้น Pete วิ่งไปสัมภาษณ์ แต่สาย 40 นาที เขาเล่าเรื่องผู้หญิงคนนั้นให้ผู้จัดการฟัง ผู้จัดการเงียบ แล้วมองโทรศัพท์และยิ้ม เขาพูดว่า "ผู้หญิงคนนั้นคือแม่ของผม แม่โทรหาผมเมื่อ 10 นาทีก่อน คุณเริ่มงานได้เมื่อไร"',
            choices: ["The manager's mother", "Pete's mother"],
            correct: "The manager's mother",
            why: 'เพราะผู้จัดการพูดว่า That woman is my mother ส่วน Pete ไม่รู้จักเธอมาก่อน'
          }
        }
      ]
    },

    {
      name: 'ทดสอบ',
      isTest: true, // แบบทดสอบไม่มีข้อสำรอง
      teach: [
        {
          heading: 'แบบทดสอบท้ายบท',
          text: 'มี 10 ข้อ 7 ข้อแรกฟังคนพูดคนเดียว 3 เรื่อง 3 ข้อสุดท้ายทบทวนบทที่ 32, 31 และ 30 (guitar แปลว่า กีตาร์, doctor\'s office แปลว่า คลินิก)',
          points: []
        }
      ],
      questions: [
        {
          id: '33-t01',
          rule: 'talk-start',
          text: 'Where is the speaker?',
          say: "Attention, please. This is an announcement about the nine o'clock train to the north. The train will be one hour late, because there was a storm last night. It will leave from platform six, not platform three. We are sorry. You can get free water and coffee at the front desk.",
          thai: 'ถามว่า: คนพูดอยู่ที่ไหน',
          choices: ['On a plane', 'At a train station', 'In a restaurant', 'At a school'],
          correct: 'At a train station',
          why: 'เพราะหลัง Attention, please พูดถึง train และ platform ส่วนกาแฟเป็นแค่ของที่แจกฟรี'
        },
        {
          id: '33-t02',
          rule: 'talk-why',
          text: 'Why is the train late?',
          say: "Attention, please. This is an announcement about the nine o'clock train to the north. The train will be one hour late, because there was a storm last night. It will leave from platform six, not platform three. We are sorry. You can get free water and coffee at the front desk.",
          thai: 'ถามว่า: ทำไมรถไฟมาช้า',
          choices: ['There was a storm.', 'There are too many people.', 'The driver is sick.', 'The platform is closed.'],
          correct: 'There was a storm.',
          why: 'เพราะได้ยิน because there was a storm last night ส่วนข้ออื่นไม่มีใครพูดถึง'
        },
        {
          id: '33-t03',
          rule: 'talk-change',
          text: 'Where will the train leave from?',
          say: "Attention, please. This is an announcement about the nine o'clock train to the north. The train will be one hour late, because there was a storm last night. It will leave from platform six, not platform three. We are sorry. You can get free water and coffee at the front desk.",
          thai: 'ถามว่า: รถไฟจะออกจากไหน เสียง: โปรดทราบ นี่คือประกาศเรื่องรถไฟ 9 โมงไปทางเหนือ รถไฟจะช้า 1 ชั่วโมง เพราะเมื่อคืนมีพายุ จะออกจากชานชาลาที่ 6 ไม่ใช่ชานชาลาที่ 3 พวกเราขอโทษ ท่านรับน้ำและกาแฟฟรีได้ที่เคาน์เตอร์',
          choices: ['Platform one', 'Platform three', 'Platform nine', 'Platform six'],
          correct: 'Platform six',
          why: 'เพราะได้ยิน platform six, not platform three ส่วน nine คือเวลาของรถไฟ และ one คือจำนวนชั่วโมงที่ช้า'
        },
        {
          id: '33-t04',
          rule: 'talk-start',
          text: 'Why is the office calling?',
          say: "Hi, Jane. This is Doctor Lee's office. You have an appointment on Tuesday at four o'clock. I'm sorry, but the doctor will not be here that day. Could you come on Wednesday at the same time? Please call us before five o'clock today. Thank you.",
          thai: 'ถามว่า: คลินิกโทรมาทำไม',
          choices: ['To find a new doctor', 'To give Jane her medicine', 'To change an appointment', 'To sell something'],
          correct: 'To change an appointment',
          why: 'เพราะบอกว่าหมอไม่อยู่วันอังคาร และถามว่ามาวันพุธได้ไหม คือขอเปลี่ยนนัด'
        },
        {
          id: '33-t05',
          rule: 'talk-change',
          text: 'When does the office want Jane to come?',
          say: "Hi, Jane. This is Doctor Lee's office. You have an appointment on Tuesday at four o'clock. I'm sorry, but the doctor will not be here that day. Could you come on Wednesday at the same time? Please call us before five o'clock today. Thank you.",
          thai: 'ถามว่า: คลินิกอยากให้ Jane มาเมื่อไร เสียง: สวัสดีค่ะคุณ Jane จากคลินิกของหมอ Lee นะคะ คุณมีนัดวันอังคาร 4 โมงเย็น ขอโทษค่ะ วันนั้นหมอไม่อยู่ มาวันพุธเวลาเดิมได้ไหมคะ โปรดโทรหาเราก่อน 5 โมงเย็นวันนี้ ขอบคุณค่ะ',
          choices: ['On Tuesday at four', 'On Wednesday at four', 'On Tuesday at five', 'On Wednesday at five'],
          correct: 'On Wednesday at four',
          why: 'เพราะเปลี่ยนเป็น Wednesday at the same time คือเวลาเดิม 4 โมง ส่วน five คือเวลาที่ให้โทรกลับก่อน'
        },
        {
          id: '33-t06',
          rule: 'story-order',
          text: 'What did the grandfather do after he stopped working?',
          say: "My grandfather worked on a farm, but he always loved music. When he was seventy, he stopped working. After that, he bought an old guitar and learned from videos on the internet. It was hard, and he made a lot of mistakes. Last month, he played at my sister's birthday party. Everyone was very surprised.",
          thai: 'ถามว่า: หลังเลิกทำงาน คุณตาทำอะไร',
          choices: ['He learned to play the guitar.', 'He worked on a farm.', 'He sold his house.', 'He taught music at a school.'],
          correct: 'He learned to play the guitar.',
          why: 'เพราะหลัง After that บอกว่าซื้อกีตาร์เก่าและเรียนจากวิดีโอ ส่วนทำฟาร์มคือก่อนอายุ 70'
        },
        {
          id: '33-t07',
          rule: 'talk-why',
          text: 'Why was everyone surprised?',
          say: "My grandfather worked on a farm, but he always loved music. When he was seventy, he stopped working. After that, he bought an old guitar and learned from videos on the internet. It was hard, and he made a lot of mistakes. Last month, he played at my sister's birthday party. Everyone was very surprised.",
          thai: 'ถามว่า: ทำไมทุกคนประหลาดใจ เสียง: ตาของฉันทำงานในฟาร์ม แต่เขารักดนตรีเสมอ ตอนอายุ 70 เขาเลิกทำงาน หลังจากนั้นเขาซื้อกีตาร์เก่าและเรียนจากวิดีโอในอินเทอร์เน็ต มันยาก และเขาทำผิดหลายครั้ง เดือนที่แล้วเขาเล่นในงานวันเกิดของพี่สาวฉัน ทุกคนประหลาดใจมาก',
          choices: ['He came late.', 'He forgot the birthday.', 'He bought a car.', 'He could play music.'],
          correct: 'He could play music.',
          why: 'เพราะก่อนบอกว่าทุกคนประหลาดใจ เล่าว่าคุณตาเล่นดนตรีในงานวันเกิด ส่วนข้ออื่นไม่มีในเรื่อง'
        },
        {
          id: '33-t08',
          rule: 'dlg-next',
          text: 'What will the man do next?',
          say: `Man: It's raining. Let's take a taxi.
Woman: The station is very near. Let's wait for ten minutes.
Man: OK. I'll get some coffee.`,
          thai: `ถามว่า: ผู้ชายจะทำอะไรต่อ
ชาย: ฝนตกแล้ว นั่งแท็กซี่กันเถอะ
หญิง: สถานีอยู่ใกล้มาก รอสัก 10 นาทีกันเถอะ
ชาย: ตกลง เดี๋ยวผมไปซื้อกาแฟ`,
          choices: ['Take a taxi', 'Go to the station', 'Get some coffee', 'Buy an umbrella'],
          correct: 'Get some coffee',
          why: "เพราะประโยคสุดท้ายเขาพูดว่า I'll get some coffee ส่วนแท็กซี่เป็นความคิดแรกที่ถูกเปลี่ยน"
        },
        {
          id: '33-t09',
          rule: 'infer-purpose',
          text: 'Why did the writer write this?',
          passage: 'Dear Ms Dee, My son did not like reading before. This year you helped him every day, and now he reads two books a week. We will always remember that.',
          thai: 'ผู้เขียนเขียนเพื่ออะไร: ขอบคุณครู',
          choices: ['To sell a book', 'To invite a student', 'To warn a parent', 'To thank a teacher'],
          correct: 'To thank a teacher',
          why: 'เพราะบอกสิ่งดี ๆ ที่ครูทำให้ คือลูกชายชอบอ่านหนังสือแล้ว ไม่มีราคา คำเตือน หรือวันเวลาที่เชิญ'
        },
        {
          id: '33-t10',
          rule: 'ref-word',
          text: 'What does "one" mean in "the white one"?',
          passage: 'The shop has two electric fans. The blue fan is cheap, but the white one is quieter and uses less electricity.',
          thai: 'one ใน "ตัวสีขาว" หมายถึงอะไร: พัดลม',
          choices: ['a room', 'a fan', 'a shop', 'a bill'],
          correct: 'a fan',
          why: 'เพราะ one แทนของชนิดเดียวกับที่เพิ่งพูด คือ fans ใส่กลับเข้าไปได้ว่า the white fan'
        }
      ]
    }
  ]
};
