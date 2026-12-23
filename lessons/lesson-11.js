// เนื้อหาบทที่ 11 เหตุการณ์ทั้งหมดแต่งขึ้น ไม่ใช่ข่าวจริง
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[11] = {
  title: 'was / were',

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
        { word: 'yesterday', meaning: 'เมื่อวาน' },
        { word: 'last night', meaning: 'เมื่อคืน' },
        { word: 'last week', meaning: 'สัปดาห์ที่แล้ว' },
        { word: 'storm', meaning: 'พายุ' },
        { word: 'reporter', meaning: 'นักข่าว' },
        { word: 'school', meaning: 'โรงเรียน' },
        { word: 'concert', meaning: 'คอนเสิร์ต' },
        { word: 'closed', meaning: 'ปิดอยู่' },
        { word: 'full', meaning: 'เต็ม' },
        { word: 'cold', meaning: 'หนาว เย็น' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'am, is, are ของเมื่อวาน',
          text: 'ภาษาไทยเติม "เมื่อวาน" ก็พอ แต่ภาษาอังกฤษต้องเปลี่ยนคำด้วย',
          points: [
            'am และ is เปลี่ยนเป็น *was* ใช้กับ I, he, she, it และคนเดียว สิ่งเดียว เช่น She *was* busy yesterday.',
            'are เปลี่ยนเป็น *were* ใช้กับ you, we, they และหลายคน หลายสิ่ง เช่น We *were* busy yesterday.'
          ],
          form: [
            'ประธาน + was, were + คำบอกลักษณะหรือสถานที่'
          ]
        }
      ],
      questions: [
        {
          id: '11-01',
          rule: 'was-were',
          text: 'I ___ at home yesterday.',
          thai: 'เมื่อวานฉันอยู่ที่บ้าน',
          choices: ['was', 'were'],
          correct: 'was',
          why: 'เพราะ I ใช้ am และ am เปลี่ยนเป็น was ส่วน we ใช้ were เช่น We were at home yesterday.',
          retry: {
            id: '11-01r',
            rule: 'was-were',
            text: 'The weather ___ cold last night.',
            thai: 'เมื่อคืนอากาศหนาว',
            choices: ['were', 'was'],
            correct: 'was',
            why: 'เพราะ The weather คือสิ่งเดียว is จึงเปลี่ยนเป็น was ถ้าเป็นหลายสิ่งใช้ were เช่น The nights were cold.'
          }
        },
        {
          id: '11-02',
          rule: 'was-were',
          text: 'They ___ at the concert last night.',
          thai: 'เมื่อคืนพวกเขาอยู่ที่คอนเสิร์ต',
          choices: ['was', 'were'],
          correct: 'were',
          why: 'เพราะ They ใช้ are และ are เปลี่ยนเป็น were ถ้าเป็นคนเดียวใช้ was เช่น He was at the concert last night.',
          retry: {
            id: '11-02r',
            rule: 'was-were',
            text: 'My mother and I ___ at the market yesterday.',
            thai: 'เมื่อวานแม่กับฉันอยู่ที่ตลาด',
            choices: ['was', 'were'],
            correct: 'were',
            why: 'เพราะ My mother and I คือสองคน เท่ากับ we จึงใช้ were ถ้ามีแม่คนเดียวใช้ was เช่น My mother was at the market yesterday.'
          }
        },
        {
          id: '11-03',
          rule: 'was-were',
          text: 'You ___ late yesterday.',
          thai: 'เมื่อวานคุณมาสาย',
          choices: ['were', 'was'],
          correct: 'were',
          why: 'เพราะ You ใช้ were แม้พูดกับคนเดียว เหมือนที่ใช้ are ส่วน I ใช้ was เช่น I was late yesterday.',
          retry: {
            id: '11-03r',
            rule: 'was-were',
            text: 'Your brother ___ late last week.',
            thai: 'สัปดาห์ที่แล้วพี่ชายหรือน้องชายของคุณมาสาย',
            choices: ['were', 'was'],
            correct: 'was',
            why: 'เพราะ Your brother คือคนเดียว จึงใช้ was อย่าดูแค่คำว่า your ถ้าพูดถึงตัวคุณใช้ were เช่น You were late last week.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'ตอนนี้ หรือ ผ่านไปแล้ว',
          text: 'ดูคำบอกเวลา แล้วเลือกให้ตรง',
          points: [
            'now, today (ตอนนี้ วันนี้) มักใช้ am, is, are เช่น The road *is* closed now.',
            'yesterday, last night, last week ใช้ was, were เช่น The road *was* closed last week.'
          ]
        }
      ],
      questions: [
        {
          id: '11-04',
          rule: 'now-or-past',
          text: 'The shop ___ closed yesterday.',
          thai: 'เมื่อวานร้านปิด',
          choices: ['is', 'was'],
          correct: 'was',
          why: 'เพราะ yesterday คือผ่านไปแล้ว จึงใช้ was ถ้าปิดอยู่ตอนนี้ใช้ is เช่น The shop is closed now.',
          retry: {
            id: '11-04r',
            rule: 'now-or-past',
            text: 'The trains ___ full last night.',
            thai: 'เมื่อคืนรถไฟเต็ม',
            choices: ['are', 'were'],
            correct: 'were',
            why: 'เพราะ last night คือผ่านไปแล้ว จึงใช้ were ถ้าเต็มอยู่ตอนนี้ใช้ are เช่น The trains are full now.'
          }
        },
        {
          id: '11-05',
          rule: 'now-or-past',
          text: 'The school ___ closed now.',
          thai: 'ตอนนี้โรงเรียนปิดอยู่',
          choices: ['is', 'was'],
          correct: 'is',
          why: 'เพราะ now คือตอนนี้ จึงใช้ is ถ้าผ่านไปแล้วใช้ was เช่น The school was closed yesterday.',
          retry: {
            id: '11-05r',
            rule: 'now-or-past',
            text: 'We ___ at the hotel now.',
            thai: 'ตอนนี้พวกเราอยู่ที่โรงแรม',
            choices: ['were', 'are'],
            correct: 'are',
            why: 'เพราะ now คือตอนนี้ จึงใช้ are ถ้าผ่านไปแล้วใช้ were เช่น We were at the hotel last week.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'บอกว่า "ไม่" ในอดีต',
          text: "ใส่ not หลัง was หรือ were นิยมพูดสั้น ๆ ว่า wasn't และ weren't",
          points: [
            "was not ย่อเป็น *wasn't* เช่น It *wasn't* hot yesterday. (เมื่อวานไม่ร้อน)",
            "were not ย่อเป็น *weren't* เช่น We *weren't* late. (พวกเราไม่ได้มาสาย)"
          ],
          form: [
            "ประธาน + wasn't, weren't + คำบอกลักษณะหรือสถานที่"
          ]
        }
      ],
      questions: [
        {
          id: '11-06',
          rule: 'was-not',
          text: 'The bus ___ full yesterday.',
          thai: 'เมื่อวานรถเมล์ไม่เต็ม',
          choices: ["weren't", "wasn't"],
          correct: "wasn't",
          why: "เพราะ The bus คือคันเดียว จึงใช้ wasn't ถ้ามีหลายคันใช้ weren't เช่น The buses weren't full yesterday.",
          retry: {
            id: '11-06r',
            rule: 'was-not',
            text: 'The seats ___ clean last night.',
            thai: 'เมื่อคืนที่นั่งไม่สะอาด',
            choices: ["weren't", "wasn't"],
            correct: "weren't",
            why: "เพราะ seats คือหลายที่ จึงใช้ weren't ถ้ามีที่เดียวใช้ wasn't เช่น The seat wasn't clean last night."
          }
        },
        {
          id: '11-07',
          rule: 'was-not',
          text: 'I ___ at home last night.',
          thai: 'เมื่อคืนฉันไม่ได้อยู่ที่บ้าน',
          choices: ['am not', "wasn't"],
          correct: "wasn't",
          why: "เพราะ last night คือผ่านไปแล้ว จึงใช้ wasn't ถ้าตอนนี้ไม่ได้อยู่ใช้ am not เช่น I am not at home now.",
          retry: {
            id: '11-07r',
            rule: 'was-not',
            text: 'They ___ busy yesterday.',
            thai: 'เมื่อวานพวกเขาไม่ยุ่ง',
            choices: ["weren't", "aren't"],
            correct: "weren't",
            why: "เพราะ yesterday คือผ่านไปแล้ว จึงใช้ weren't ถ้าตอนนี้ไม่ยุ่งใช้ aren't เช่น They aren't busy now."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ถาม และบอกว่า "เคยมี"',
          text: 'ใช้วิธีเดียวกับ is และ are แค่เปลี่ยนเป็น was และ were',
          points: [
            'ถาม ย้ายมาไว้ข้างหน้า เช่น *Was* he busy? *Were* we late?',
            "ตอบด้วยคำเดิม เช่น Yes, he *was*. หรือ No, we *weren't*.",
            'มีสิ่งเดียวหรือนับไม่ได้: There *was* a park here. หลายสิ่ง: There *were* trees here.'
          ],
          form: [
            'ถาม: Was, Were + ประธาน ...?',
            'เคยมี: There + was, were + สิ่งของ'
          ]
        }
      ],
      questions: [
        {
          id: '11-08',
          rule: 'was-ask',
          text: '___ you at school yesterday?',
          thai: 'เมื่อวานคุณอยู่ที่โรงเรียนไหม',
          choices: ['Was', 'Were'],
          correct: 'Were',
          why: 'เพราะ you ใช้ were จึงถามด้วย Were ถ้าถามถึงคนเดียว เช่น she ใช้ Was: Was she at school yesterday?',
          retry: {
            id: '11-08r',
            rule: 'was-ask',
            text: '___ the concert good?',
            thai: 'คอนเสิร์ตดีไหม (จบไปแล้ว)',
            choices: ['Was', 'Were'],
            correct: 'Was',
            why: 'เพราะ the concert คืองานเดียว จึงถามด้วย Was ถ้าถามถึงหลายงานใช้ Were เช่น Were the concerts good?'
          }
        },
        {
          id: '11-09',
          rule: 'answer-short',
          text: 'Was she late yesterday? No, she ___.',
          thai: 'เมื่อวานเธอมาสายไหม ไม่สาย',
          choices: ["isn't", "wasn't"],
          correct: "wasn't",
          why: "เพราะถามด้วย Was จึงตอบด้วย wasn't ถ้าถามด้วย Is จึงตอบ isn't เช่น Is she late now? No, she isn't.",
          retry: {
            id: '11-09r',
            rule: 'answer-short',
            text: 'Were they at the park last night? Yes, they ___.',
            thai: 'เมื่อคืนพวกเขาอยู่ที่สวนไหม อยู่',
            choices: ['were', 'are'],
            correct: 'were',
            why: 'เพราะถามด้วย Were จึงตอบด้วย were ถ้าถามด้วย Are จึงตอบ are เช่น Are they at the park now? Yes, they are.'
          }
        },
        {
          id: '11-10',
          rule: 'there-was',
          text: 'There ___ a storm last night.',
          thai: 'เมื่อคืนมีพายุ',
          choices: ['was', 'were'],
          correct: 'was',
          why: 'เพราะ a storm คือลูกเดียว จึงใช้ There was ถ้ามีหลายลูกใช้ There were เช่น There were 2 storms last week.',
          retry: {
            id: '11-10r',
            rule: 'there-was',
            text: 'There ___ many people at the concert yesterday.',
            thai: 'เมื่อวานมีคนมากมายที่คอนเสิร์ต',
            choices: ['was', 'were'],
            correct: 'were',
            why: 'เพราะ people คือหลายคน จึงใช้ There were ถ้ามีคนเดียวใช้ There was เช่น There was a man at the shop yesterday.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านข่าวสั้น',
          text: 'แนน (Nan) เป็นนักข่าว ข่าวนี้แต่งขึ้น อ่านแล้วตอบคำถาม ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      passage: `There was a storm in the city yesterday. The roads were closed, and the trains were late. The school was closed, but the market was open. There weren't many people at the market.
Today the weather is good. The roads are open, and the trains are not late.`,
      passageThai: `เมื่อวานมีพายุในเมือง ถนนปิด และรถไฟมาช้า โรงเรียนปิด แต่ตลาดเปิด มีคนไม่มากที่ตลาด
วันนี้อากาศดี ถนนเปิด และรถไฟไม่ช้า`,
      questions: [
        {
          id: '11-11',
          rule: 'read-detail',
          text: 'เมื่อวานที่ไหนเปิด',
          choices: ['โรงเรียน', 'ตลาด'],
          correct: 'ตลาด',
          why: 'เพราะในข่าวบอกว่า the market was open ส่วนโรงเรียนปิด: The school was closed',
          retry: {
            id: '11-11r',
            rule: 'read-detail',
            text: 'เมื่อวานที่ตลาดคนเยอะไหม',
            choices: ['เยอะ', 'ไม่เยอะ'],
            correct: 'ไม่เยอะ',
            why: "เพราะในข่าวบอกว่า There weren't many people at the market. ถ้าคนเยอะจะเป็น There were many people."
          }
        },
        {
          id: '11-12',
          rule: 'read-detail',
          text: 'วันนี้รถไฟเป็นอย่างไร',
          choices: ['มาช้า', 'ไม่ช้า'],
          correct: 'ไม่ช้า',
          why: 'เพราะในข่าวบอกว่า Today ... the trains are not late ส่วนที่มาช้าคือเมื่อวาน: the trains were late',
          retry: {
            id: '11-12r',
            rule: 'read-detail',
            text: 'เมื่อวานถนนเป็นอย่างไร',
            choices: ['เปิด', 'ปิด'],
            correct: 'ปิด',
            why: 'เพราะในข่าวบอกว่า The roads were closed ส่วนที่เปิดคือวันนี้: The roads are open'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังว่าเป็น is, are หรือ was, were',
          points: []
        }
      ],
      questions: [
        {
          id: '11-13',
          rule: 'listen-past',
          text: 'ร้านเปิดเมื่อไร',
          say: 'The shop was open yesterday.',
          thai: 'เมื่อวานร้านเปิด',
          choices: ['วันนี้', 'เมื่อวาน'],
          correct: 'เมื่อวาน',
          why: 'เพราะประโยคคือ The shop was open yesterday. ได้ยิน was และ yesterday ถ้าเป็นวันนี้จะเป็น The shop is open today.',
          retry: {
            id: '11-13r',
            rule: 'listen-past',
            text: 'รถไฟมาช้าเมื่อไร',
            say: 'The trains are late today.',
            thai: 'วันนี้รถไฟมาช้า',
            choices: ['วันนี้', 'เมื่อวาน'],
            correct: 'วันนี้',
            why: 'เพราะประโยคคือ The trains are late today. ได้ยิน are และ today ถ้าเป็นเมื่อวานจะเป็น The trains were late yesterday.'
          }
        },
        {
          id: '11-14',
          rule: 'listen-wasnt',
          text: 'เขาอยู่ที่คอนเสิร์ตไหม',
          say: "He wasn't at the concert.",
          thai: 'เขาไม่ได้อยู่ที่คอนเสิร์ต',
          choices: ['อยู่', 'ไม่ได้อยู่'],
          correct: 'ไม่ได้อยู่',
          why: "เพราะประโยคคือ He wasn't at the concert. คำว่า wasn't แปลว่าไม่ ถ้าอยู่จะเป็น He was at the concert.",
          retry: {
            id: '11-14r',
            rule: 'listen-wasnt',
            text: 'เมื่อคืนพวกเขาอยู่บ้านไหม',
            say: 'They were at home last night.',
            thai: 'เมื่อคืนพวกเขาอยู่ที่บ้าน',
            choices: ['อยู่', 'ไม่ได้อยู่'],
            correct: 'อยู่',
            why: "เพราะประโยคคือ They were at home last night. ไม่มีคำว่า not ถ้าไม่ได้อยู่จะเป็น They weren't at home last night."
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 10, 9 และ 8',
          points: []
        }
      ],
      questions: [
        {
          id: '11-t01',
          rule: 'was-were',
          text: 'My father ___ at the bank yesterday.',
          thai: 'เมื่อวานพ่อของฉันอยู่ที่ธนาคาร',
          choices: ['is', 'was', 'were'],
          correct: 'was',
          why: 'เพราะ My father คือคนเดียว และ yesterday คือผ่านไปแล้ว จึงใช้ was ถ้าเป็นหลายคนใช้ were เช่น They were at the bank yesterday.'
        },
        {
          id: '11-t02',
          rule: 'was-were',
          text: 'We ___ at the airport last night.',
          thai: 'เมื่อคืนพวกเราอยู่ที่สนามบิน',
          choices: ['are', 'was', 'were'],
          correct: 'were',
          why: 'เพราะ We คือหลายคน และ last night คือผ่านไปแล้ว จึงใช้ were ส่วน I ใช้ was เช่น I was at the airport last night.'
        },
        {
          id: '11-t03',
          rule: 'now-or-past',
          text: 'The hotel ___ full now.',
          thai: 'ตอนนี้โรงแรมเต็ม',
          choices: ['is', 'was', 'were'],
          correct: 'is',
          why: 'เพราะ now คือตอนนี้ จึงใช้ is ถ้าผ่านไปแล้วใช้ was เช่น The hotel was full last week.'
        },
        {
          id: '11-t04',
          rule: 'now-or-past',
          text: 'The roads ___ closed last week.',
          thai: 'สัปดาห์ที่แล้วถนนปิด',
          choices: ['are', 'was', 'were'],
          correct: 'were',
          why: 'เพราะ roads คือหลายสาย และ last week คือผ่านไปแล้ว จึงใช้ were ถ้าปิดอยู่ตอนนี้ใช้ are เช่น The roads are closed now.'
        },
        {
          id: '11-t05',
          rule: 'was-not',
          text: 'The weather ___ good yesterday.',
          thai: 'เมื่อวานอากาศไม่ดี',
          choices: ["isn't", "wasn't", "weren't"],
          correct: "wasn't",
          why: "เพราะ The weather คือสิ่งเดียว และ yesterday คือผ่านไปแล้ว จึงใช้ wasn't ถ้าเป็นวันนี้ใช้ isn't เช่น The weather isn't good today."
        },
        {
          id: '11-t06',
          rule: 'was-ask',
          text: '___ they late yesterday?',
          thai: 'เมื่อวานพวกเขามาสายไหม',
          choices: ['Are', 'Was', 'Were'],
          correct: 'Were',
          why: 'เพราะ they คือหลายคน และ yesterday คือผ่านไปแล้ว จึงถามด้วย Were ถ้าถามถึงคนเดียวใช้ Was เช่น Was he late yesterday?'
        },
        {
          id: '11-t07',
          rule: 'there-was',
          text: 'There ___ many cars on the road last night.',
          thai: 'เมื่อคืนมีรถมากมายบนถนน',
          choices: ['is', 'was', 'were'],
          correct: 'were',
          why: 'เพราะ cars คือหลายคัน และ last night คือผ่านไปแล้ว จึงใช้ There were ถ้ามีคันเดียวใช้ There was เช่น There was a car on the road last night.'
        },
        {
          id: '11-t08',
          rule: 'now-or-every',
          text: 'She ___ an email now.',
          thai: 'ตอนนี้เธอกำลังเขียนอีเมล',
          choices: ['is writing', 'writes', 'writing'],
          correct: 'is writing',
          why: 'เพราะ now คือกำลังทำ ต้องมีครบทั้ง is และ ing ถ้าทำทุกวันจะเป็น She writes emails every day.'
        },
        {
          id: '11-t09',
          rule: 'there-uncount',
          text: 'There ___ water on the seat.',
          thai: 'มีน้ำบนที่นั่ง',
          choices: ['am', 'is', 'are'],
          correct: 'is',
          why: 'เพราะ water เป็นคำที่นับไม่ได้ จึงใช้ is ต่างจากของที่นับได้หลายอย่าง เช่น There are tickets on the seat.'
        },
        {
          id: '11-t10',
          rule: 'time-prep',
          text: 'The concert is ___ Friday.',
          thai: 'คอนเสิร์ตจัดวันศุกร์',
          choices: ['in', 'on', 'at'],
          correct: 'on',
          why: "เพราะวันใช้ on ถ้าบอกเวลาบนนาฬิกาใช้ at เช่น The concert is at 7 o'clock."
        }
      ]
    }
  ]
};
