// เนื้อหาบทที่ 15 เรื่องทั้งหมดแต่งขึ้น ไม่ใช่การทำนายจริง
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[15] = {
  title: 'อนาคต will / be going to',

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
        { word: 'AI', meaning: 'ปัญญาประดิษฐ์ คอมพิวเตอร์ที่ช่วยคิดและตอบ' },
        { word: 'robot', meaning: 'หุ่นยนต์' },
        { word: 'tool', meaning: 'เครื่องมือ' },
        { word: 'job', meaning: 'งาน อาชีพ' },
        { word: 'doctor', meaning: 'หมอ' },
        { word: 'learn', meaning: 'เรียนรู้' },
        { word: 'mistake', meaning: 'ข้อผิดพลาด' },
        { word: 'tomorrow', meaning: 'พรุ่งนี้' },
        { word: 'next week', meaning: 'สัปดาห์หน้า' },
        { word: 'next year', meaning: 'ปีหน้า' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'will แปลว่า "จะ"',
          text: 'will เป็นกริยาช่วยเหมือน can ใช้เหมือนกันทุกประธาน กริยาหลักใช้รูปเดิม',
          points: [
            'He *will call* tomorrow. (พรุ่งนี้เขาจะโทรมา)',
            'ไม่มีกริยาหลัก ให้ใส่ be เช่น I *will be* late. (ฉันจะไปสาย)',
            `"จะไม่" ใช้ *won't* ย่อมาจาก will not เช่น We *won't go*.`
          ],
          form: [
            'จะ: ประธาน + will + V1',
            'จะเป็น จะอยู่: ประธาน + will be + คำบอกลักษณะ สถานที่ หรือเวลา',
            "จะไม่: ประธาน + won't + V1"
          ]
        }
      ],
      questions: [
        {
          id: '15-01',
          rule: 'will-base',
          text: 'AI will ___ doctors.',
          thai: 'AI จะช่วยหมอ',
          choices: ['helps', 'help'],
          correct: 'help',
          why: 'เพราะหลัง will กริยาหลักเป็นรูปเดิม ถ้าไม่มี will จึงเติม s เช่น AI helps doctors every day.',
          retry: {
            id: '15-01r',
            rule: 'will-base',
            text: 'He will ___ this tool tomorrow.',
            thai: 'พรุ่งนี้เขาจะใช้เครื่องมือนี้',
            choices: ['use', 'uses'],
            correct: 'use',
            why: 'เพราะหลัง will กริยาหลักเป็นรูปเดิม ถ้าไม่มี will จึงเติม s เช่น He uses this tool every day.'
          }
        },
        {
          id: '15-02',
          rule: 'will-be',
          text: 'The weather will ___ hot tomorrow.',
          thai: 'พรุ่งนี้อากาศจะร้อน',
          choices: ['is', 'be'],
          correct: 'be',
          why: 'เพราะ hot ไม่ใช่กริยาหลัก หลัง will จึงใส่ be ถ้าพูดถึงวันนี้ใช้ is เช่น The weather is hot today.',
          retry: {
            id: '15-02r',
            rule: 'will-be',
            text: "The meeting will ___ at 10 o'clock tomorrow.",
            thai: 'พรุ่งนี้การประชุมจะมีตอน 10 นาฬิกา',
            choices: ['be', 'is'],
            correct: 'be',
            why: "เพราะประโยคนี้ไม่มีกริยาหลัก หลัง will จึงใส่ be ถ้าพูดถึงวันนี้ใช้ is เช่น The meeting is at 10 o'clock today."
          }
        },
        {
          id: '15-03',
          rule: 'will-wont',
          text: 'หุ่นยนต์เสีย พรุ่งนี้ทำงานไม่ได้: The robot ___ work tomorrow.',
          thai: 'พรุ่งนี้หุ่นยนต์จะไม่ทำงาน',
          choices: ['will', "won't"],
          correct: "won't",
          why: "เพราะจะไม่ทำงาน จึงใช้ won't ถ้าซ่อมเสร็จและจะทำงานใช้ will เช่น The robot will work tomorrow.",
          retry: {
            id: '15-03r',
            rule: 'will-wont',
            text: 'พรุ่งนี้ร้านหยุด: The shop ___ open tomorrow.',
            thai: 'พรุ่งนี้ร้านจะไม่เปิด',
            choices: ["won't", 'will'],
            correct: "won't",
            why: "เพราะจะไม่เปิด จึงใช้ won't ถ้าจะเปิดใช้ will เช่น The shop will open tomorrow."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'be going to',
          text: 'แปลว่า "จะ" เหมือนกัน มักใช้กับสิ่งที่วางแผนไว้แล้ว มีครบ 3 ส่วน คือ am, is, are แล้ว going to แล้วกริยารูปเดิม',
          points: [
            'He *is going to buy* a car. (เขาวางแผนจะซื้อรถ)',
            'We *are going to stay* at home. (พวกเราตั้งใจจะอยู่บ้าน)',
            'will กับ be going to มักใช้แทนกันได้ เว็บนี้จึงไม่ให้เลือกระหว่างสองคำนี้'
          ],
          form: [
            'วางแผนไว้: ประธาน + am, is, are + going to + V1'
          ]
        }
      ],
      questions: [
        {
          id: '15-04',
          rule: 'going-be',
          text: 'I ___ going to learn English.',
          thai: 'ฉันจะเรียนภาษาอังกฤษ',
          choices: ['will', 'am'],
          correct: 'am',
          why: 'เพราะหน้า going to ต้องเป็น am, is, are และ I ใช้ am ถ้าใช้ will ไม่ต้องมี going to เช่น I will learn English.',
          retry: {
            id: '15-04r',
            rule: 'going-be',
            text: 'They ___ going to buy a robot.',
            thai: 'พวกเขาจะซื้อหุ่นยนต์',
            choices: ['are', 'will'],
            correct: 'are',
            why: 'เพราะหน้า going to ต้องเป็น am, is, are และ They ใช้ are ถ้าใช้ will ไม่ต้องมี going to เช่น They will buy a robot.'
          }
        },
        {
          id: '15-05',
          rule: 'going-base',
          text: 'She is going to ___ a new job.',
          thai: 'เธอจะเริ่มงานใหม่',
          choices: ['starting', 'start'],
          correct: 'start',
          why: 'เพราะหลัง to กริยาเป็นรูปเดิม ส่วน starting ใช้เมื่อกำลังเริ่มตอนนี้ เช่น She is starting a new job now.',
          retry: {
            id: '15-05r',
            rule: 'going-base',
            text: 'My father is going to ___ the doctor.',
            thai: 'พ่อของฉันจะโทรหาหมอ',
            choices: ['call', 'calls'],
            correct: 'call',
            why: 'เพราะหลัง to กริยาเป็นรูปเดิม ถ้าทำเป็นประจำจึงเติม s เช่น My father calls the doctor every week.'
          }
        },
        {
          id: '15-06',
          rule: 'going-be',
          text: 'ประโยคไหนถูก',
          thai: 'พรุ่งนี้เขาจะมา',
          choices: ['He is going to come tomorrow.', 'He going to come tomorrow.'],
          correct: 'He is going to come tomorrow.',
          why: 'เพราะต้องมี is หน้า going to จะตัดออกไม่ได้ ถ้าใช้ will จะเป็น He will come tomorrow.',
          retry: {
            id: '15-06r',
            rule: 'going-be',
            text: 'ประโยคไหนถูก',
            thai: 'พวกเราจะย้ายบ้าน',
            choices: ['We going to move.', 'We are going to move.'],
            correct: 'We are going to move.',
            why: 'เพราะต้องมี are หน้า going to จะตัดออกไม่ได้ ถ้าใช้ will จะเป็น We will move.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'เมื่อวาน ตอนนี้ หรือพรุ่งนี้',
          text: 'ดูคำบอกเวลาแล้วเลือกให้ตรง',
          points: [
            'ผ่านไปแล้ว (yesterday, last week): They *waited* yesterday.',
            'กำลังทำ (now): They *are waiting* now.',
            'ยังไม่เกิด (tomorrow, next week, next year): They *will wait* tomorrow.'
          ]
        }
      ],
      questions: [
        {
          id: '15-07',
          rule: 'three-times',
          text: 'We ___ the new app next week.',
          thai: 'สัปดาห์หน้าพวกเราจะใช้แอปใหม่',
          choices: ['used', 'will use'],
          correct: 'will use',
          why: 'เพราะ next week คือยังไม่เกิด จึงใช้ will ถ้าใช้ไปแล้วจะเป็น We used the new app last week.',
          retry: {
            id: '15-07r',
            rule: 'three-times',
            text: 'My team ___ a mistake yesterday.',
            thai: 'เมื่อวานทีมของฉันเห็นข้อผิดพลาด',
            choices: ['saw', 'will see'],
            correct: 'saw',
            why: 'เพราะ yesterday คือผ่านไปแล้ว จึงใช้ saw ถ้ายังไม่เกิดใช้ will เช่น My team will see the mistake tomorrow.'
          }
        },
        {
          id: '15-08',
          rule: 'three-times',
          text: 'He ___ the file tomorrow.',
          thai: 'พรุ่งนี้เขาจะเปิดไฟล์',
          choices: ['opened', 'is going to open'],
          correct: 'is going to open',
          why: 'เพราะ tomorrow คือยังไม่เกิด จึงใช้ is going to ถ้าเปิดไปแล้วจะเป็น He opened the file yesterday.',
          retry: {
            id: '15-08r',
            rule: 'three-times',
            text: 'She ___ to the doctor last week.',
            thai: 'สัปดาห์ที่แล้วเธอไปหาหมอ',
            choices: ['will go', 'went'],
            correct: 'went',
            why: 'เพราะ last week คือผ่านไปแล้ว จึงใช้ went ถ้ายังไม่ไปใช้ will เช่น She will go to the doctor next week.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ถามเรื่องอนาคต',
          text: 'ย้ายกริยาช่วย (will, is, are) มาไว้หน้าประโยค แล้วตอบด้วยคำนั้น',
          points: [
            "He *will* call. เป็น *Will* he call? ตอบ Yes, he *will*. หรือ No, he *won't*.",
            "She *is* going to move. เป็น *Is* she going to move? ตอบ Yes, she *is*. หรือ No, she *isn't*."
          ],
          form: [
            'Will + ประธาน + V1?',
            'Is, Are + ประธาน + going to + V1?'
          ]
        }
      ],
      questions: [
        {
          id: '15-09',
          rule: 'will-ask',
          text: '___ AI take my job next year?',
          thai: 'ปีหน้า AI จะแย่งงานฉันไหม',
          choices: ['Will', 'Did'],
          correct: 'Will',
          why: 'เพราะ next year คือยังไม่เกิด จึงถามด้วย Will ถ้าถามเรื่องที่ผ่านไปแล้วใช้ Did เช่น Did AI take his job last year?',
          retry: {
            id: '15-09r',
            rule: 'will-ask',
            text: '___ you going to learn AI?',
            thai: 'คุณจะเรียนเรื่อง AI ไหม',
            choices: ['Will', 'Are'],
            correct: 'Are',
            why: 'เพราะมี going to จึงถามด้วย Are ถ้าถามด้วย Will ไม่ต้องมี going to เช่น Will you learn AI?'
          }
        },
        {
          id: '15-10',
          rule: 'answer-short',
          text: 'Will she come tomorrow? No, she ___.',
          thai: 'พรุ่งนี้เธอจะมาไหม ไม่มา',
          choices: ["won't", "isn't"],
          correct: "won't",
          why: "เพราะถามด้วย Will จึงตอบด้วย won't ถ้าถามด้วย Is จึงตอบ isn't เช่น Is she going to come? No, she isn't.",
          retry: {
            id: '15-10r',
            rule: 'answer-short',
            text: 'Are they going to use robots? Yes, they ___.',
            thai: 'พวกเขาจะใช้หุ่นยนต์ไหม ใช้',
            choices: ['will', 'are'],
            correct: 'are',
            why: 'เพราะถามด้วย Are จึงตอบด้วย are ถ้าถามด้วย Will จึงตอบ will เช่น Will they use robots? Yes, they will.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องสั้น',
          text: 'อ่านแล้วตอบคำถามด้านล่าง ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      vocab: [
        { word: 'always', meaning: 'เสมอ' },
        { word: 'right', meaning: 'ถูกต้อง' },
        { word: 'its', meaning: 'ของมัน' },
        { word: 'there will be', meaning: 'จะมี (There is, There are ในอนาคต)' }
      ],
      passage: `My sister is a doctor. She uses an AI tool at work every day. The tool helps her team, but it is not always right. The doctors must check its answers.
Next year there will be 2 robots at her work. They will carry boxes. My sister says, "AI will help doctors, but it won't take my job."
I am going to learn AI next week.`,
      passageThai: `พี่สาวหรือน้องสาวของฉันเป็นหมอ เธอใช้เครื่องมือ AI ที่ทำงานทุกวัน เครื่องมือช่วยทีมของเธอ แต่ไม่ได้ถูกเสมอไป หมอต้องตรวจคำตอบของมัน
ปีหน้าที่ทำงานของเธอจะมีหุ่นยนต์ 2 ตัว พวกมันจะขนกล่อง เธอพูดว่า "AI จะช่วยหมอ แต่จะไม่แย่งงานของฉัน"
สัปดาห์หน้าฉันจะเรียนเรื่อง AI`,
      questions: [
        {
          id: '15-11',
          rule: 'read-detail',
          text: 'หุ่นยนต์จะทำอะไร',
          choices: ['ขนกล่อง', 'ตรวจคำตอบ'],
          correct: 'ขนกล่อง',
          why: 'เพราะในเรื่องบอกว่า They will carry boxes. ส่วนคนที่ตรวจคำตอบของ AI คือหมอ: The doctors must check its answers.',
          retry: {
            id: '15-11r',
            rule: 'read-detail',
            text: 'คำตอบของเครื่องมือ AI เป็นอย่างไร',
            choices: ['ถูกเสมอ', 'ไม่ได้ถูกเสมอไป'],
            correct: 'ไม่ได้ถูกเสมอไป',
            why: 'เพราะในเรื่องบอกว่า it is not always right คำว่า always แปลว่าเสมอ หมอจึงต้องตรวจอีกครั้ง'
          }
        },
        {
          id: '15-12',
          rule: 'read-detail',
          text: 'หมอในเรื่องคิดว่า AI จะแย่งงานของเธอไหม',
          choices: ['แย่ง', 'ไม่แย่ง'],
          correct: 'ไม่แย่ง',
          why: "เพราะเธอพูดว่า it won't take my job คำว่า won't แปลว่าจะไม่ ส่วนที่จะทำคือช่วยหมอ: AI will help doctors",
          retry: {
            id: '15-12r',
            rule: 'read-detail',
            text: 'ฉันจะเรียนเรื่อง AI เมื่อไร',
            choices: ['สัปดาห์หน้า', 'ปีหน้า'],
            correct: 'สัปดาห์หน้า',
            why: 'เพราะในเรื่องบอกว่า I am going to learn AI next week. ส่วนปีหน้าคือเรื่องหุ่นยนต์'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังว่าเกิดเมื่อไร และจะทำหรือไม่ทำ',
          points: []
        }
      ],
      questions: [
        {
          id: '15-13',
          rule: 'listen-when',
          text: 'เรื่องนี้เกิดเมื่อไร',
          say: 'We will leave tomorrow.',
          thai: 'พรุ่งนี้พวกเราจะออกเดินทาง',
          choices: ['ผ่านไปแล้ว', 'ยังไม่เกิด'],
          correct: 'ยังไม่เกิด',
          why: 'เพราะประโยคคือ We will leave tomorrow. ได้ยิน will และ tomorrow ถ้าผ่านไปแล้วจะเป็น We left yesterday.',
          retry: {
            id: '15-13r',
            rule: 'listen-when',
            text: 'เรื่องนี้เกิดเมื่อไร',
            say: 'He called the doctor yesterday.',
            thai: 'เมื่อวานเขาโทรหาหมอ',
            choices: ['ผ่านไปแล้ว', 'ยังไม่เกิด'],
            correct: 'ผ่านไปแล้ว',
            why: 'เพราะประโยคคือ He called the doctor yesterday. ได้ยิน yesterday ถ้ายังไม่เกิดจะเป็น He will call the doctor tomorrow.'
          }
        },
        {
          id: '15-14',
          rule: 'listen-wont',
          text: 'เขาจะใช้แอปนี้ไหม',
          say: "He won't use this app.",
          thai: 'เขาจะไม่ใช้แอปนี้',
          choices: ['จะใช้', 'จะไม่ใช้'],
          correct: 'จะไม่ใช้',
          why: "เพราะประโยคคือ He won't use this app. คำว่า won't แปลว่าจะไม่ ถ้าจะใช้จะเป็น He will use this app.",
          retry: {
            id: '15-14r',
            rule: 'listen-wont',
            text: 'สัปดาห์หน้าร้านจะเปิดไหม',
            say: 'The shop will open next week.',
            thai: 'สัปดาห์หน้าร้านจะเปิด',
            choices: ['จะเปิด', 'จะไม่เปิด'],
            correct: 'จะเปิด',
            why: "เพราะประโยคคือ The shop will open next week. ได้ยิน will ถ้าไม่เปิดจะเป็น The shop won't open next week."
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 14, 13 และ 12',
          points: []
        }
      ],
      questions: [
        {
          id: '15-t01',
          rule: 'will-base',
          text: 'My brother will ___ here next year.',
          thai: 'ปีหน้าพี่ชายหรือน้องชายของฉันจะทำงานที่นี่',
          choices: ['work', 'works', 'worked'],
          correct: 'work',
          why: 'เพราะหลัง will กริยาหลักเป็นรูปเดิม ถ้าไม่มี will จึงเติม s เช่น My brother works here now.'
        },
        {
          id: '15-t02',
          rule: 'will-be',
          text: 'It will ___ cold tomorrow.',
          thai: 'พรุ่งนี้อากาศจะหนาว',
          choices: ['is', 'be', 'was'],
          correct: 'be',
          why: 'เพราะประโยคนี้ไม่มีกริยาหลัก หลัง will จึงใส่ be ถ้าเป็นเมื่อวานใช้ was เช่น It was cold yesterday.'
        },
        {
          id: '15-t03',
          rule: 'going-be',
          text: 'She ___ going to call the bank.',
          thai: 'เธอจะโทรหาธนาคาร',
          choices: ['will', 'is', 'are'],
          correct: 'is',
          why: 'เพราะหน้า going to ต้องเป็น am, is, are และ She ใช้ is ถ้าใช้ will ไม่ต้องมี going to เช่น She will call the bank.'
        },
        {
          id: '15-t04',
          rule: 'going-base',
          text: 'We are going to ___ tomorrow.',
          thai: 'พรุ่งนี้พวกเราจะออกเดินทาง',
          choices: ['leave', 'leaving', 'left'],
          correct: 'leave',
          why: 'เพราะหลัง to กริยาเป็นรูปเดิม ถ้าออกไปแล้วใช้ left เช่น We left yesterday.'
        },
        {
          id: '15-t05',
          rule: 'three-times',
          text: 'I ___ a robot at the shop yesterday.',
          thai: 'เมื่อวานฉันเห็นหุ่นยนต์ที่ร้าน',
          choices: ['see', 'saw', 'will see'],
          correct: 'saw',
          why: 'เพราะ yesterday คือผ่านไปแล้ว จึงใช้ saw ถ้ายังไม่เกิดใช้ will เช่น I will see a robot tomorrow.'
        },
        {
          id: '15-t06',
          rule: 'will-ask',
          text: '___ they going to move next week?',
          thai: 'สัปดาห์หน้าพวกเขาจะย้ายไหม',
          choices: ['Will', 'Are', 'Do'],
          correct: 'Are',
          why: 'เพราะมี going to จึงถามด้วย Are ถ้าถามด้วย Will ไม่ต้องมี going to เช่น Will they move next week?'
        },
        {
          id: '15-t07',
          rule: 'answer-short',
          text: 'Will it rain tomorrow? No, it ___.',
          thai: 'พรุ่งนี้ฝนจะตกไหม ไม่ตก',
          choices: ["won't", "doesn't", "didn't"],
          correct: "won't",
          why: "เพราะถามด้วย Will จึงตอบด้วย won't ถ้าถามด้วย Did จึงตอบ didn't เช่น Did it rain yesterday? No, it didn't."
        },
        {
          id: '15-t08',
          rule: 'did-base',
          text: 'Did the robot ___ the box?',
          thai: 'หุ่นยนต์ย้ายกล่องไหม',
          choices: ['move', 'moves', 'moved'],
          correct: 'move',
          why: 'เพราะมี Did แล้ว กริยาหลักเป็นรูปเดิม ถ้าไม่มี Did ใช้ moved เช่น The robot moved the box.'
        },
        {
          id: '15-t09',
          rule: 'past-irregular',
          text: 'She ___ to the meeting last week.',
          thai: 'สัปดาห์ที่แล้วเธอมาประชุม',
          choices: ['come', 'comed', 'came'],
          correct: 'came',
          why: 'เพราะ last week คือทำไปแล้ว และ come เปลี่ยนเป็น came ถ้ามาเป็นประจำใช้ comes เช่น She comes to the meeting every week.'
        },
        {
          id: '15-t10',
          rule: 'past-ed',
          text: 'The doctor ___ my mother yesterday.',
          thai: 'เมื่อวานหมอช่วยแม่ของฉัน',
          choices: ['help', 'helps', 'helped'],
          correct: 'helped',
          why: 'เพราะ yesterday คือทำไปแล้ว จึงเติม ed ถ้าช่วยเป็นประจำจึงเติม s เช่น The doctor helps people every day.'
        }
      ]
    }
  ]
};
