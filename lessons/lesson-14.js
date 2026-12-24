// เนื้อหาบทที่ 14 เหตุการณ์ทั้งหมดแต่งขึ้น ไม่ใช่ข่าวจริง
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[14] = {
  title: "didn't / Did",

  parts: [
    {
      name: 'คำศัพท์',
      teach: [
        {
          heading: 'คำศัพท์ 10 คำ',
          text: 'กดที่คำเพื่อฟังเสียง',
          points: []
        }
      ],
      vocab: [
        { word: 'flood', meaning: 'น้ำท่วม' },
        { word: 'earthquake', meaning: 'แผ่นดินไหว' },
        { word: 'rain', meaning: 'ฝน ฝนตก (เล่าว่าฝนตก ต้องมี It เสมอ เช่น It rained.)' },
        { word: 'river', meaning: 'แม่น้ำ' },
        { word: 'house', meaning: 'บ้าน (ตัวบ้าน)' },
        { word: 'warning', meaning: 'คำเตือน' },
        { word: 'help', meaning: 'ช่วย' },
        { word: 'stay', meaning: 'พัก อยู่ต่อ' },
        { word: 'move', meaning: 'ย้าย' },
        { word: 'happen', meaning: 'เกิดขึ้น' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'บอกว่า "ไม่ได้ทำ"',
          text: "ใส่ didn't ไว้หน้ากริยาหลัก ใช้เหมือนกันทุกประธาน (didn't ย่อมาจาก did not)",
          points: [
            'กฎเดิมจากบทที่ 6: มีกริยาช่วยแล้ว กริยาหลักใช้รูปเดิม ไม่เปลี่ยนตามเวลาด้วย',
            "We *went* to the river. เป็น We *didn't go* to the river.",
            "He *helped* my mother. เป็น He *didn't help* my mother."
          ],
          form: [
            "ไม่ได้ทำ: ประธาน + didn't + V1"
          ]
        }
      ],
      questions: [
        {
          id: '14-01',
          rule: 'did-base',
          text: "They didn't ___ the warning.",
          thai: 'พวกเขาไม่เห็นคำเตือน',
          choices: ['saw', 'see'],
          correct: 'see',
          why: "เพราะ didn't บอกอดีตไปแล้ว กริยาหลักจึงกลับเป็นรูปเดิม ถ้าไม่มี didn't ใช้ saw เช่น They saw the warning.",
          retry: {
            id: '14-01r',
            rule: 'did-base',
            text: "She didn't ___ the house.",
            thai: 'เธอไม่ได้ออกจากบ้าน',
            choices: ['left', 'leave'],
            correct: 'leave',
            why: "เพราะ didn't บอกอดีตไปแล้ว กริยาหลักจึงกลับเป็นรูปเดิม ถ้าไม่มี didn't ใช้ left เช่น She left the house."
          }
        },
        {
          id: '14-02',
          rule: 'didnt',
          text: 'My father ___ move the car yesterday.',
          thai: 'เมื่อวานพ่อของฉันไม่ได้ย้ายรถ',
          choices: ["didn't", "doesn't"],
          correct: "didn't",
          why: "เพราะ yesterday คือผ่านไปแล้ว จึงใช้ didn't ถ้าไม่ทำเป็นประจำใช้ doesn't เช่น My father doesn't move the car every day.",
          retry: {
            id: '14-02r',
            rule: 'didnt',
            text: 'We ___ work last week.',
            thai: 'สัปดาห์ที่แล้วพวกเราไม่ได้ทำงาน',
            choices: ["don't", "didn't"],
            correct: "didn't",
            why: "เพราะ last week คือผ่านไปแล้ว จึงใช้ didn't ถ้าไม่ทำเป็นประจำใช้ don't เช่น We don't work on Sunday."
          }
        },
        {
          id: '14-03',
          rule: 'did-base',
          text: 'ประโยคไหนถูก',
          thai: 'เมื่อวานฝนไม่ตก',
          choices: ["It didn't rain yesterday.", "It didn't rained yesterday."],
          correct: "It didn't rain yesterday.",
          why: "เพราะหลัง didn't กริยาหลักเป็นรูปเดิม ไม่เติม ed ถ้าฝนตกจริงจะเป็น It rained yesterday.",
          retry: {
            id: '14-03r',
            rule: 'did-base',
            text: 'ประโยคไหนถูก',
            thai: 'พวกเขาไม่ได้ย้ายกล่อง',
            choices: ["They didn't moved the boxes.", "They didn't move the boxes."],
            correct: "They didn't move the boxes.",
            why: "เพราะหลัง didn't กริยาหลักเป็นรูปเดิม ไม่เติม d ถ้าย้ายแล้วจะเป็น They moved the boxes."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: "didn't หรือ wasn't",
          text: 'หลักเดียวกับบทที่ 5 คือดูว่าประโยคมีกริยาหลักไหม',
          points: [
            "มีกริยาหลัก ใช้ didn't เช่น She *didn't call*.",
            "ไม่มีกริยาหลัก แค่บอกว่าเป็นอย่างไรหรืออยู่ที่ไหน ใช้ wasn't หรือ weren't เช่น She *wasn't* busy."
          ],
          form: [
            "มีกริยาหลัก: ประธาน + didn't + V1",
            "ไม่มีกริยาหลัก: ประธาน + wasn't, weren't + คำบอกลักษณะหรือสถานที่"
          ]
        }
      ],
      questions: [
        {
          id: '14-04',
          rule: 'didnt-or-wasnt',
          text: 'The river ___ high yesterday.',
          thai: 'เมื่อวานแม่น้ำไม่สูง',
          choices: ["didn't", "wasn't"],
          correct: "wasn't",
          why: "เพราะประโยคนี้ไม่มีกริยาหลัก high แค่บอกว่าเป็นอย่างไร จึงใช้ wasn't ถ้ามีกริยาหลักใช้ didn't เช่น The river didn't move the house.",
          retry: {
            id: '14-04r',
            rule: 'didnt-or-wasnt',
            text: 'The houses ___ safe last night.',
            thai: 'เมื่อคืนบ้านไม่ปลอดภัย',
            choices: ["weren't", "didn't"],
            correct: "weren't",
            why: "เพราะประโยคนี้ไม่มีกริยาหลัก safe แค่บอกว่าเป็นอย่างไร จึงใช้ weren't ถ้ามีกริยาหลักใช้ didn't เช่น They didn't stay in the houses."
          }
        },
        {
          id: '14-05',
          rule: 'didnt-or-wasnt',
          text: 'She ___ stay at the hotel last night.',
          thai: 'เมื่อคืนเธอไม่ได้พักที่โรงแรม',
          choices: ["wasn't", "didn't"],
          correct: "didn't",
          why: "เพราะ stay เป็นกริยาหลัก จึงใช้ didn't ถ้าไม่มีกริยาหลักใช้ wasn't เช่น She wasn't at the hotel last night.",
          retry: {
            id: '14-05r',
            rule: 'didnt-or-wasnt',
            text: 'The train ___ arrive yesterday.',
            thai: 'เมื่อวานรถไฟไม่ได้มาถึง',
            choices: ["didn't", "wasn't"],
            correct: "didn't",
            why: "เพราะ arrive เป็นกริยาหลัก จึงใช้ didn't ถ้าไม่มีกริยาหลักใช้ wasn't เช่น The train wasn't late yesterday."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'ถามด้วย Did',
          text: 'ใส่ Did ไว้หน้าประโยค ใช้กับทุกประธาน กริยาหลักเป็นรูปเดิม',
          points: [
            'They *moved*. เป็น *Did* they *move*?',
            "ตอบสั้น ๆ ว่า Yes, they *did*. หรือ No, they *didn't*."
          ],
          form: [
            'ถาม: Did + ประธาน + V1?'
          ]
        }
      ],
      questions: [
        {
          id: '14-06',
          rule: 'did-ask',
          text: '___ it rain last night?',
          thai: 'เมื่อคืนฝนตกไหม',
          choices: ['Did', 'Does'],
          correct: 'Did',
          why: 'เพราะ last night คือผ่านไปแล้ว จึงถามด้วย Did ถ้าถามเรื่องที่เกิดเป็นประจำใช้ Does เช่น Does it rain every day?',
          retry: {
            id: '14-06r',
            rule: 'did-ask',
            text: '___ they leave the house yesterday?',
            thai: 'เมื่อวานพวกเขาออกจากบ้านไหม',
            choices: ['Do', 'Did'],
            correct: 'Did',
            why: 'เพราะ yesterday คือผ่านไปแล้ว จึงถามด้วย Did ถ้าถามเรื่องที่ทำเป็นประจำใช้ Do เช่น Do they leave the house every day?'
          }
        },
        {
          id: '14-07',
          rule: 'did-base',
          text: 'Did you ___ the flood on TV?',
          thai: 'คุณเห็นน้ำท่วมในทีวีไหม',
          choices: ['saw', 'see'],
          correct: 'see',
          why: 'เพราะมี Did แล้ว กริยาหลักเป็นรูปเดิม ถ้าไม่มี Did ใช้ saw เช่น I saw the flood on TV.',
          retry: {
            id: '14-07r',
            rule: 'did-base',
            text: 'Did she ___ to the station yesterday?',
            thai: 'เมื่อวานเธอไปสถานีไหม',
            choices: ['go', 'went'],
            correct: 'go',
            why: 'เพราะมี Did แล้ว กริยาหลักเป็นรูปเดิม ถ้าไม่มี Did ใช้ went เช่น She went to the station yesterday.'
          }
        },
        {
          id: '14-08',
          rule: 'answer-short',
          text: 'Did they help? No, they ___.',
          thai: 'พวกเขาช่วยไหม ไม่ได้ช่วย',
          choices: ["didn't", "weren't"],
          correct: "didn't",
          why: "เพราะถามด้วย Did จึงตอบด้วย didn't ถ้าถามด้วย Were จึงตอบ weren't เช่น Were they late? No, they weren't.",
          retry: {
            id: '14-08r',
            rule: 'answer-short',
            text: 'Was the road closed? Yes, it ___.',
            thai: 'ถนนปิดไหม ปิด',
            choices: ['did', 'was'],
            correct: 'was',
            why: 'เพราะถามด้วย Was จึงตอบด้วย was ถ้าถามด้วย Did จึงตอบ did เช่น Did it rain? Yes, it did.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ถามรายละเอียดของเรื่องที่ผ่านไปแล้ว',
          text: 'ใส่ What, Where, When หรือ Why ไว้หน้า did',
          points: [
            '*What did* you *see*? (คุณเห็นอะไร)',
            '*Why did* they *move*? (ทำไมพวกเขาจึงย้าย)'
          ],
          form: [
            'ถามรายละเอียด: Wh + did + ประธาน + V1?'
          ]
        },
        {
          heading: 'ทำไม What happened? ไม่มี did',
          text: 'ดูว่าในประโยคมีประธานอื่นอยู่แล้วไหม',
          points: [
            'What did *you* see? (คุณเห็นอะไร) มีประธานคือ you จึงต้องใส่ did ไว้หน้าประธาน',
            '*What* happened? (เกิดอะไรขึ้น) ไม่มีประธานอื่น เพราะ What เป็นประธานเอง จึงไม่ใส่ did และกริยาใช้รูปอดีตตามปกติ',
            'Who ก็เหมือนกัน เช่น *Who* helped? (ใครช่วย) แต่ Who did *you* help? (คุณช่วยใคร)'
          ]
        }
      ],
      questions: [
        {
          id: '14-09',
          rule: 'ask-word',
          text: 'ถามสถานที่: ___ did they go?',
          thai: 'พวกเขาไปที่ไหน',
          choices: ['Where', 'When'],
          correct: 'Where',
          why: 'เพราะถามสถานที่ใช้ where ถ้าถามเวลาใช้ when เช่น When did they go?',
          retry: {
            id: '14-09r',
            rule: 'ask-word',
            text: 'ถามเวลา: ___ did you arrive?',
            thai: 'คุณมาถึงเมื่อไร',
            choices: ['Why', 'When'],
            correct: 'When',
            why: 'เพราะถามเวลาใช้ when ถ้าถามเหตุผลใช้ why เช่น Why did you arrive late?'
          }
        },
        {
          id: '14-10',
          rule: 'ask-order',
          text: 'ประโยคไหนถูก',
          thai: 'คุณพักที่ไหน (ผ่านไปแล้ว)',
          choices: ['Where you stayed?', 'Where did you stay?'],
          correct: 'Where did you stay?',
          why: 'เพราะหลัง where ต้องมี did ก่อน you แล้วกริยาหลักเป็นรูปเดิม ต่างจากประโยคบอกเล่า เช่น You stayed at the hotel.',
          retry: {
            id: '14-10r',
            rule: 'ask-order',
            text: 'ประโยคไหนถูก',
            thai: 'น้ำท่วมเกิดขึ้นเมื่อไร',
            choices: ['When did the flood happen?', 'When did the flood happened?'],
            correct: 'When did the flood happen?',
            why: 'เพราะมี did แล้ว กริยาหลักเป็นรูปเดิม ไม่เติม ed ต่างจากประโยคบอกเล่า เช่น The flood happened last night.'
          }
        },
        {
          id: '14-11',
          rule: 'ask-subject',
          text: 'ประโยคไหนแปลว่า "ใครโทรมา"',
          thai: 'ใครโทรมา',
          choices: ['Who did called?', 'Who called?'],
          correct: 'Who called?',
          why: 'เพราะ Who เป็นประธานเอง ไม่มีประธานอื่น จึงไม่ใส่ did และใช้ called ตามปกติ ถ้ามีประธานอื่นต้องใส่ did เช่น Who did you call? (คุณโทรหาใคร)',
          retry: {
            id: '14-11r',
            rule: 'ask-subject',
            text: 'ประโยคไหนแปลว่า "ใครมาเมื่อวาน"',
            thai: 'ใครมาเมื่อวาน',
            choices: ['Who came yesterday?', 'Who did came yesterday?'],
            correct: 'Who came yesterday?',
            why: 'เพราะ Who เป็นประธานเอง ไม่มีประธานอื่น จึงไม่ใส่ did และใช้ came ตามปกติ ถ้ามีประธานอื่นต้องใส่ did เช่น Who did you see yesterday? (เมื่อวานคุณเห็นใคร)'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านบทสัมภาษณ์',
          text: 'นักข่าว (Reporter) คุยกับนก (Nok) เรื่องนี้แต่งขึ้น อ่านแล้วตอบคำถาม ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      vocab: [
        { word: 'very', meaning: 'มาก เช่น very hot (ร้อนมาก)' }
      ],
      passage: `Reporter: When did the flood happen?
Nok: Last night. It rained, and the river was very high.
Reporter: Did you see the warning?
Nok: Yes, I did. I saw it on my phone.
Reporter: Did you stay in the house?
Nok: No, I didn't. My mother and I went to the school. We didn't take the car. The road was closed.`,
      passageThai: `นักข่าว: น้ำท่วมเกิดขึ้นเมื่อไร
นก: เมื่อคืน ฝนตก และแม่น้ำสูงมาก
นักข่าว: คุณเห็นคำเตือนไหม
นก: เห็น ฉันเห็นในโทรศัพท์
นักข่าว: คุณอยู่ในบ้านต่อไหม
นก: ไม่ได้อยู่ แม่กับฉันไปที่โรงเรียน พวกเราไม่ได้เอารถไป ถนนปิด`,
      questions: [
        {
          id: '14-12',
          rule: 'read-detail',
          text: 'นกเห็นคำเตือนที่ไหน',
          choices: ['ในโทรศัพท์', 'ที่โรงเรียน'],
          correct: 'ในโทรศัพท์',
          why: 'เพราะนกบอกว่า I saw it on my phone. ส่วนโรงเรียนคือที่ที่นกกับแม่ไปอยู่',
          retry: {
            id: '14-12r',
            rule: 'read-detail',
            text: 'นกกับแม่เอารถไปไหม',
            choices: ['เอาไป', 'ไม่ได้เอาไป'],
            correct: 'ไม่ได้เอาไป',
            why: "เพราะนกบอกว่า We didn't take the car. เพราะถนนปิด: The road was closed."
          }
        },
        {
          id: '14-13',
          rule: 'read-detail',
          text: 'เมื่อคืนนกกับแม่ไปอยู่ที่ไหน',
          choices: ['ในบ้าน', 'ที่โรงเรียน'],
          correct: 'ที่โรงเรียน',
          why: "เพราะนกบอกว่า My mother and I went to the school. ส่วนที่บ้าน นกตอบว่าไม่ได้อยู่: No, I didn't.",
          retry: {
            id: '14-13r',
            rule: 'read-detail',
            text: 'เมื่อคืนแม่น้ำเป็นอย่างไร',
            choices: ['สูงมาก', 'ไม่สูง'],
            correct: 'สูงมาก',
            why: "เพราะนกบอกว่า the river was very high คำว่า very แปลว่ามาก ถ้าไม่สูงจะเป็น the river wasn't high"
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: "กดฟังกี่ครั้งก็ได้ ตั้งใจฟังว่ามี didn't ไหม",
          points: []
        }
      ],
      questions: [
        {
          id: '14-14',
          rule: 'listen-didnt',
          text: 'รถเมล์มาถึงไหม',
          say: "The bus didn't arrive last night.",
          thai: 'เมื่อคืนรถเมล์ไม่ได้มาถึง',
          choices: ['มาถึง', 'ไม่ได้มาถึง'],
          correct: 'ไม่ได้มาถึง',
          why: "เพราะประโยคคือ The bus didn't arrive last night. คำว่า didn't แปลว่าไม่ได้ทำ ถ้ามาถึงจะเป็น The bus arrived last night.",
          retry: {
            id: '14-14r',
            rule: 'listen-didnt',
            text: 'พวกเขาย้ายบ้านไหม',
            say: 'They moved house last week.',
            thai: 'สัปดาห์ที่แล้วพวกเขาย้ายบ้าน',
            choices: ['ย้าย', 'ไม่ได้ย้าย'],
            correct: 'ย้าย',
            why: "เพราะประโยคคือ They moved house last week. ไม่มี didn't ถ้าไม่ได้ย้ายจะเป็น They didn't move house last week."
          }
        },
        {
          id: '14-15',
          rule: 'listen-answer',
          text: 'ฟังคำถาม แล้วเลือกคำตอบที่เข้ากัน',
          say: 'Did you see the flood?',
          thai: 'คุณเห็นน้ำท่วมไหม เห็น',
          choices: ['Yes, I did.', 'Yes, I was.'],
          correct: 'Yes, I did.',
          why: 'เพราะคำถามคือ Did you see the flood? ถามด้วย Did จึงตอบ I did ส่วน I was ใช้ตอบคำถามที่ขึ้นต้นด้วย Were you เช่น Were you at home?',
          retry: {
            id: '14-15r',
            rule: 'listen-answer',
            text: 'ฟังคำถาม แล้วเลือกคำตอบที่เข้ากัน',
            say: 'Were you at home last night?',
            thai: 'เมื่อคืนคุณอยู่บ้านไหม ไม่ได้อยู่',
            choices: ["No, I didn't.", "No, I wasn't."],
            correct: "No, I wasn't.",
            why: "เพราะคำถามคือ Were you at home last night? ถามด้วย Were you จึงตอบ I wasn't ส่วน I didn't ใช้ตอบคำถามที่ขึ้นต้นด้วย Did you"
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 13, 12 และ 11',
          points: []
        }
      ],
      questions: [
        {
          id: '14-t01',
          rule: 'didnt',
          text: 'We ___ go to school yesterday.',
          thai: 'เมื่อวานพวกเราไม่ได้ไปโรงเรียน',
          choices: ["don't", "didn't", "weren't"],
          correct: "didn't",
          why: "เพราะ yesterday คือผ่านไปแล้ว และ go เป็นกริยาหลัก จึงใช้ didn't ถ้าไม่ไปเป็นประจำใช้ don't เช่น We don't go to school on Sunday."
        },
        {
          id: '14-t02',
          rule: 'did-base',
          text: "He didn't ___ the tickets.",
          thai: 'เขาไม่ได้ซื้อตั๋ว',
          choices: ['buy', 'buys', 'bought'],
          correct: 'buy',
          why: "เพราะ didn't บอกอดีตไปแล้ว กริยาหลักจึงเป็นรูปเดิม ถ้าไม่มี didn't ใช้ bought เช่น He bought the tickets."
        },
        {
          id: '14-t03',
          rule: 'didnt-or-wasnt',
          text: 'The water ___ clean last week.',
          thai: 'สัปดาห์ที่แล้วน้ำไม่สะอาด',
          choices: ["didn't", "wasn't", "weren't"],
          correct: "wasn't",
          why: "เพราะประโยคนี้ไม่มีกริยาหลัก และ water นับไม่ได้ จึงใช้ wasn't ถ้ามีกริยาหลักใช้ didn't เช่น They didn't use the water."
        },
        {
          id: '14-t04',
          rule: 'did-ask',
          text: '___ the earthquake happen last night?',
          thai: 'แผ่นดินไหวเกิดขึ้นเมื่อคืนใช่ไหม',
          choices: ['Did', 'Was', 'Does'],
          correct: 'Did',
          why: 'เพราะ last night คือผ่านไปแล้ว และ happen เป็นกริยาหลัก จึงถามด้วย Did ถ้าไม่มีกริยาหลักถามด้วย Was เช่น Was the earthquake strong?'
        },
        {
          id: '14-t05',
          rule: 'did-base',
          text: 'Did your sister ___ an email?',
          thai: 'พี่สาวหรือน้องสาวของคุณได้ส่งอีเมลไหม',
          choices: ['send', 'sends', 'sent'],
          correct: 'send',
          why: 'เพราะมี Did แล้ว กริยาหลักเป็นรูปเดิม ถ้าไม่มี Did ใช้ sent เช่น My sister sent an email.'
        },
        {
          id: '14-t06',
          rule: 'ask-order',
          text: 'ประโยคไหนถูก',
          thai: 'คุณกินอะไร (ผ่านไปแล้ว)',
          choices: ['What did you eat?', 'What did you ate?', 'What you ate?'],
          correct: 'What did you eat?',
          why: 'เพราะหลัง what ต้องมี did ก่อน you แล้วกริยาหลักเป็นรูปเดิม ต่างจากประโยคบอกเล่า เช่น You ate rice.'
        },
        {
          id: '14-t07',
          rule: 'answer-short',
          text: 'Did it rain yesterday? No, it ___.',
          thai: 'เมื่อวานฝนตกไหม ไม่ตก',
          choices: ["didn't", "doesn't", "wasn't"],
          correct: "didn't",
          why: "เพราะถามด้วย Did จึงตอบด้วย didn't ถ้าถามด้วย Was จึงตอบ wasn't เช่น Was it hot? No, it wasn't."
        },
        {
          id: '14-t08',
          rule: 'past-irregular',
          text: 'I ___ a message last night.',
          thai: 'เมื่อคืนฉันเขียนข้อความ',
          choices: ['write', 'writed', 'wrote'],
          correct: 'wrote',
          why: 'เพราะ last night คือทำไปแล้ว และ write เปลี่ยนเป็น wrote ถ้าเขียนเป็นประจำใช้ write เช่น I write emails every day.'
        },
        {
          id: '14-t09',
          rule: 'ed-spell',
          text: "หยุด (stop): The rain ___ at 5 o'clock yesterday.",
          thai: 'เมื่อวานฝนหยุดตอน 5 โมง',
          choices: ['stops', 'stoped', 'stopped'],
          correct: 'stopped',
          why: 'เพราะ yesterday คือผ่านไปแล้ว และ stop ต้องเพิ่ม p อีกตัวก่อนเติม ed ต่างจาก start ที่เป็น started'
        },
        {
          id: '14-t10',
          rule: 'there-was',
          text: 'There ___ a flood in the city last week.',
          thai: 'สัปดาห์ที่แล้วมีน้ำท่วมในเมือง',
          choices: ['is', 'was', 'were'],
          correct: 'was',
          why: 'เพราะ a flood คือครั้งเดียว และ last week คือผ่านไปแล้ว จึงใช้ There was ถ้ามีหลายครั้งใช้ There were เช่น There were 2 floods last week.'
        }
      ]
    }
  ]
};
