// เนื้อหาบทที่ 5 เรื่องและประโยคทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[5] = {
  title: "don't / doesn't",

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
        { word: 'call', meaning: 'โทรหา' },
        { word: 'click', meaning: 'กด คลิก' },
        { word: 'send', meaning: 'ส่ง' },
        { word: 'know', meaning: 'รู้ รู้จัก' },
        { word: 'trust', meaning: 'ไว้ใจ เชื่อใจ' },
        { word: 'ask for', meaning: 'ขอ' },
        { word: 'money', meaning: 'เงิน' },
        { word: 'code', meaning: 'รหัสที่ส่งมาให้ เช่น OTP' },
        { word: 'stranger', meaning: 'คนแปลกหน้า' },
        { word: 'scam', meaning: 'การหลอกลวงเอาเงินหรือข้อมูล' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'บอกว่า "ไม่ทำ"',
          text: "ใส่ don't หรือ doesn't ไว้หน้ากริยา",
          points: [
            "I, you, we, they และหลายคน ใช้ *don't* เช่น I *don't* send money.",
            "he, she, it และคนเดียว สิ่งเดียว ใช้ *doesn't* เช่น She *doesn't* send money.",
            "don't ย่อมาจาก do not ส่วน doesn't ย่อมาจาก does not",
            'do ตรงนี้ไม่ได้แปลว่า "ทำ" เหมือนในบทที่ 1 แค่มาช่วยบอกว่าไม่ คำที่บอกว่าทำอะไรคือกริยาข้างหลัง'
          ],
          form: [
            "I, you, we, they + don't + V1",
            "he, she, it + doesn't + V1"
          ]
        }
      ],
      questions: [
        {
          id: '5-01',
          rule: 'dont-doesnt',
          text: 'I ___ trust this link.',
          thai: 'ฉันไม่ไว้ใจลิงก์นี้',
          choices: ["don't", "doesn't"],
          correct: "don't",
          why: "เพราะ I ใช้ don't เหมือน you, we, they ถ้าเป็นคนเดียว เช่น she ใช้ doesn't: She doesn't trust this link.",
          retry: {
            id: '5-01r',
            rule: 'dont-doesnt',
            text: 'They ___ know the code.',
            thai: 'พวกเขาไม่รู้รหัส',
            choices: ["doesn't", "don't"],
            correct: "don't",
            why: "เพราะ They คือหลายคน จึงใช้ don't ถ้าเป็นคนเดียวใช้ doesn't เช่น He doesn't know the code."
          }
        },
        {
          id: '5-02',
          rule: 'dont-doesnt',
          text: 'My father ___ click links.',
          thai: 'พ่อของฉันไม่กดลิงก์',
          choices: ["don't", "doesn't"],
          correct: "doesn't",
          why: "เพราะ My father คือคนเดียว จึงใช้ doesn't ส่วน I ใช้ don't เช่น I don't click links.",
          retry: {
            id: '5-02r',
            rule: 'dont-doesnt',
            text: 'The bank ___ send links.',
            thai: 'ธนาคารไม่ส่งลิงก์',
            choices: ["don't", "doesn't"],
            correct: "doesn't",
            why: "เพราะ The bank คือสิ่งเดียว จึงใช้ doesn't ถ้าหลายธนาคารใช้ don't เช่น The banks don't send links."
          }
        },
        {
          id: '5-03',
          rule: 'dont-doesnt',
          text: 'My sister and I ___ send money.',
          thai: 'พี่สาวหรือน้องสาวกับฉันไม่ส่งเงิน',
          choices: ["don't", "doesn't"],
          correct: "don't",
          why: "เพราะ My sister and I คือสองคน เท่ากับ we จึงใช้ don't ถ้ามีคนเดียวใช้ doesn't เช่น My sister doesn't send money.",
          retry: {
            id: '5-03r',
            rule: 'dont-doesnt',
            text: 'My mother and I ___ trust strangers.',
            thai: 'แม่กับฉันไม่ไว้ใจคนแปลกหน้า',
            choices: ["don't", "doesn't"],
            correct: "don't",
            why: "เพราะ My mother and I คือสองคน เท่ากับ we จึงใช้ don't ถ้ามีคนเดียวใช้ doesn't เช่น My mother doesn't trust strangers."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: "หลัง doesn't กริยาไม่เติม s",
          text: "s ย้ายไปอยู่ใน doesn't แล้ว กริยาจึงกลับเป็นรูปเดิม",
          points: [
            'She know*s* the code.',
            "She do*es*n't *know* the code."
          ]
        }
      ],
      questions: [
        {
          id: '5-04',
          rule: 'dont-base',
          text: "She doesn't ___ this man.",
          thai: 'เธอไม่รู้จักผู้ชายคนนี้',
          choices: ['know', 'knows'],
          correct: 'know',
          why: "เพราะหลัง doesn't กริยาเป็นรูปเดิม ถ้าไม่มี doesn't จึงเติม s เช่น She knows this man.",
          retry: {
            id: '5-04r',
            rule: 'dont-base',
            text: "He doesn't ___ the message.",
            thai: 'เขาไม่ไว้ใจข้อความนี้',
            choices: ['trust', 'trusts'],
            correct: 'trust',
            why: "เพราะหลัง doesn't กริยาเป็นรูปเดิม ถ้าไม่มี doesn't จึงเติม s เช่น He trusts the message."
          }
        },
        {
          id: '5-05',
          rule: 'dont-base',
          text: 'He ___ the message.',
          thai: 'เขาไม่อ่านข้อความ',
          choices: ["doesn't reads", "doesn't read"],
          correct: "doesn't read",
          why: "เพราะ s อยู่ใน doesn't แล้ว read จึงไม่เติม s ถ้าไม่มี doesn't จึงเติม เช่น He reads the message.",
          retry: {
            id: '5-05r',
            rule: 'dont-base',
            text: 'My sister ___ money.',
            thai: 'พี่สาวหรือน้องสาวของฉันไม่ส่งเงิน',
            choices: ["doesn't send", "doesn't sends"],
            correct: "doesn't send",
            why: "เพราะ s อยู่ใน doesn't แล้ว send จึงไม่เติม s ถ้าไม่มี doesn't จึงเติม เช่น My sister sends money."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: "doesn't หรือ is not",
          text: 'กริยาหลัก คือคำที่บอกการกระทำหรือความคิด เช่น call, send, know ให้ดูก่อนว่าประโยคมีกริยาหลักไหม',
          points: [
            "มีกริยาหลัก ใช้ don't หรือ doesn't เช่น He *doesn't* call.",
            'ไม่มีกริยาหลัก แค่บอกว่าเป็นอย่างไรหรืออยู่ที่ไหน ใช้ am, is, are แล้วตามด้วย not เช่น He *is not* busy.'
          ],
          form: [
            "มีกริยาหลัก: ประธาน + don't, doesn't + V1",
            'ไม่มีกริยาหลัก: ประธาน + am, is, are + not + คำบอกลักษณะหรือสถานที่'
          ]
        }
      ],
      questions: [
        {
          id: '5-06',
          rule: 'dont-or-be',
          text: 'The link ___ safe.',
          thai: 'ลิงก์นี้ไม่ปลอดภัย',
          choices: ["doesn't", 'is not'],
          correct: 'is not',
          why: "เพราะประโยคนี้ไม่มีกริยาหลัก safe แค่บอกว่าเป็นอย่างไร จึงใช้ is not ถ้ามีกริยาหลักจึงใช้ doesn't เช่น The link doesn't work. (ลิงก์ใช้ไม่ได้)",
          retry: {
            id: '5-06r',
            rule: 'dont-or-be',
            text: 'He ___ busy.',
            thai: 'เขาไม่ยุ่ง',
            choices: ['is not', "doesn't"],
            correct: 'is not',
            why: "เพราะประโยคนี้ไม่มีกริยาหลัก busy แค่บอกว่าเป็นอย่างไร จึงใช้ is not ถ้ามีกริยาหลักจึงใช้ doesn't เช่น He doesn't call."
          }
        },
        {
          id: '5-07',
          rule: 'dont-or-be',
          text: 'My mother ___ call strangers.',
          thai: 'แม่ของฉันไม่โทรหาคนแปลกหน้า',
          choices: ['is not', "doesn't"],
          correct: "doesn't",
          why: "เพราะ call เป็นกริยาหลัก จึงใช้ doesn't ถ้าไม่มีกริยาหลักใช้ is not เช่น My mother is not at home.",
          retry: {
            id: '5-07r',
            rule: 'dont-or-be',
            text: 'She ___ know the password.',
            thai: 'เธอไม่รู้รหัสผ่าน',
            choices: ["doesn't", 'is not'],
            correct: "doesn't",
            why: "เพราะ know เป็นกริยาหลัก จึงใช้ doesn't ถ้าไม่มีกริยาหลักใช้ is not เช่น She is not busy."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'บอกว่า "อย่า"',
          text: "ขึ้นต้นประโยคด้วย Don't แล้วตามด้วยกริยารูปเดิม เช่น Don't click the link. (อย่ากดลิงก์)",
          points: [
            'ประโยคแบบนี้ละประธานไว้ ประธานคือ *You* เพราะเรากำลังพูดกับคนฟัง',
            "You ใช้ don't จึงเป็น *Don't* เสมอ ไม่ใช้ Doesn't แม้พูดกับคนเดียว",
            'ถ้าบอกให้ทำ ก็ละ You เหมือนกัน และขึ้นต้นด้วยกริยาได้เลย เช่น *Call* the bank. (โทรหาธนาคารสิ)'
          ],
          form: [
            "Don't + V1"
          ]
        }
      ],
      questions: [
        {
          id: '5-08',
          rule: 'dont-command',
          text: 'เตือนเพื่อนว่าอย่าโทรไปเบอร์นี้: ___ call this number.',
          choices: ["Don't", "Doesn't"],
          correct: "Don't",
          why: "เพราะประโยคนี้ละประธาน You ไว้ และ You ใช้ don't จึงขึ้นต้นด้วย Don't ส่วน doesn't ใช้เล่าถึงคนอื่น เช่น He doesn't call this number. (เขาไม่โทรไปเบอร์นี้)",
          retry: {
            id: '5-08r',
            rule: 'dont-command',
            text: 'เตือนแม่ว่าอย่าไว้ใจข้อความนี้: ___ trust this message.',
            choices: ["Doesn't", "Don't"],
            correct: "Don't",
            why: "เพราะประโยคนี้ละประธาน You ไว้ และ You ใช้ don't แม้พูดกับแม่คนเดียว ส่วน doesn't ใช้เล่าถึงคนอื่น เช่น She doesn't trust this message."
          }
        },
        {
          id: '5-09',
          rule: 'dont-command',
          text: "เตือนน้องว่าอย่าส่งรหัส: Don't ___ the code.",
          choices: ['send', 'sends'],
          correct: 'send',
          why: "เพราะประธานที่ละไว้คือ You และหลัง Don't กริยาเป็นรูปเดิม ต่างจากตอนเล่าว่าเธอส่ง: She sends the code.",
          retry: {
            id: '5-09r',
            rule: 'dont-command',
            text: "เตือนเพื่อนว่าอย่ากดลิงก์: Don't ___ the link.",
            choices: ['clicks', 'click'],
            correct: 'click',
            why: "เพราะประธานที่ละไว้คือ You และหลัง Don't กริยาเป็นรูปเดิม ต่างจากตอนเล่าว่าเขากด: He clicks the link."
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
      passage: `A stranger calls my father. The man says, "I work at your bank. Send the code now." My father doesn't know the man. He doesn't send the code. He calls his bank. The bank doesn't ask for codes. The call is a scam.`,
      passageThai: `คนแปลกหน้าโทรหาพ่อของฉัน ผู้ชายคนนั้นพูดว่า "ผมทำงานที่ธนาคารของคุณ ส่งรหัสมาเดี๋ยวนี้" พ่อไม่รู้จักผู้ชายคนนั้น พ่อไม่ส่งรหัส พ่อโทรหาธนาคารของตัวเอง ธนาคารไม่ขอรหัส สายนั้นเป็นการหลอกลวง`,
      questions: [
        {
          id: '5-10',
          rule: 'read-detail',
          text: 'พ่อทำอะไร',
          choices: ['ส่งรหัส', 'โทรหาธนาคาร'],
          correct: 'โทรหาธนาคาร',
          why: "เพราะในเรื่องบอกว่า He calls his bank. ส่วนรหัส พ่อไม่ส่ง: He doesn't send the code.",
          retry: {
            id: '5-10r',
            rule: 'read-detail',
            text: 'จริง ๆ แล้วใครโทรหาพ่อ',
            choices: ['คนแปลกหน้า', 'ธนาคาร'],
            correct: 'คนแปลกหน้า',
            why: 'เพราะในเรื่องบอกว่า A stranger calls my father. ผู้ชายคนนั้นแค่อ้างว่าทำงานที่ธนาคาร'
          }
        },
        {
          id: '5-11',
          rule: 'read-detail',
          text: 'ธนาคารจริงขอรหัสไหม',
          choices: ['ขอ', 'ไม่ขอ'],
          correct: 'ไม่ขอ',
          why: "เพราะในเรื่องบอกว่า The bank doesn't ask for codes. คนที่ขอรหัสคือคนแปลกหน้า",
          retry: {
            id: '5-11r',
            rule: 'read-detail',
            text: 'พ่อรู้จักผู้ชายที่โทรมาไหม',
            choices: ['รู้จัก', 'ไม่รู้จัก'],
            correct: 'ไม่รู้จัก',
            why: "เพราะในเรื่องบอกว่า My father doesn't know the man. ถ้ารู้จักจะเป็น My father knows the man."
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: "กดฟังกี่ครั้งก็ได้ ตั้งใจฟังว่ามี don't หรือ doesn't ไหม",
          points: []
        }
      ],
      questions: [
        {
          id: '5-12',
          rule: 'listen-dont',
          text: 'เธอส่งเงินไหม',
          say: "She doesn't send money.",
          thai: 'เธอไม่ส่งเงิน',
          choices: ['ส่ง', 'ไม่ส่ง'],
          correct: 'ไม่ส่ง',
          why: "เพราะประโยคคือ She doesn't send money. คำว่า doesn't แปลว่าไม่ ถ้าส่งจะเป็น She sends money.",
          retry: {
            id: '5-12r',
            rule: 'listen-dont',
            text: 'พวกเขาไว้ใจคนแปลกหน้าไหม',
            say: 'They trust the stranger.',
            thai: 'พวกเขาไว้ใจคนแปลกหน้า',
            choices: ['ไว้ใจ', 'ไม่ไว้ใจ'],
            correct: 'ไว้ใจ',
            why: "เพราะประโยคคือ They trust the stranger. ไม่มี don't ถ้าไม่ไว้ใจจะเป็น They don't trust the stranger."
          }
        },
        {
          id: '5-13',
          rule: 'listen-dont',
          text: 'คนพูดบอกให้ทำอะไร',
          say: "Don't click this link.",
          thai: 'อย่ากดลิงก์นี้',
          choices: ['ให้กดลิงก์', 'อย่ากดลิงก์'],
          correct: 'อย่ากดลิงก์',
          why: "เพราะประโยคคือ Don't click this link. ขึ้นต้นด้วย Don't แปลว่าอย่า ถ้าให้กดจะเป็น Click this link.",
          retry: {
            id: '5-13r',
            rule: 'listen-dont',
            text: 'คนพูดบอกให้ทำอะไร',
            say: 'Call the bank now.',
            thai: 'โทรหาธนาคารเดี๋ยวนี้',
            choices: ['ให้โทรหาธนาคาร', 'อย่าโทรหาธนาคาร'],
            correct: 'ให้โทรหาธนาคาร',
            why: "เพราะประโยคคือ Call the bank now. ไม่มี Don't ถ้าห้ามจะเป็น Don't call the bank now."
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 4, 3 และ 1',
          points: []
        }
      ],
      questions: [
        {
          id: '5-t01',
          rule: 'dont-doesnt',
          text: 'We ___ trust strangers.',
          thai: 'พวกเราไม่ไว้ใจคนแปลกหน้า',
          choices: ["don't", "doesn't", 'are not'],
          correct: "don't",
          why: "เพราะ We ใช้ don't และ trust เป็นกริยาหลัก จึงไม่ใช้ are not ต่างจาก We are not busy. ที่ไม่มีกริยาหลัก"
        },
        {
          id: '5-t02',
          rule: 'dont-doesnt',
          text: 'My brother ___ know the code.',
          thai: 'พี่ชายหรือน้องชายของฉันไม่รู้รหัส',
          choices: ["don't", "doesn't", 'is not'],
          correct: "doesn't",
          why: "เพราะ My brother คือคนเดียว และ know เป็นกริยาหลัก จึงใช้ doesn't ส่วน I ใช้ don't เช่น I don't know the code."
        },
        {
          id: '5-t03',
          rule: 'dont-base',
          text: "The bank doesn't ___ for passwords.",
          thai: 'ธนาคารไม่ขอรหัสผ่าน',
          choices: ['ask', 'asks', 'asking'],
          correct: 'ask',
          why: "เพราะหลัง doesn't กริยาเป็นรูปเดิม ถ้าไม่มี doesn't จึงเติม s เช่น The man asks for passwords."
        },
        {
          id: '5-t04',
          rule: 'dont-or-be',
          text: 'This message ___ safe.',
          thai: 'ข้อความนี้ไม่ปลอดภัย',
          choices: ["don't", "doesn't", 'is not'],
          correct: 'is not',
          why: "เพราะประโยคนี้ไม่มีกริยาหลัก safe แค่บอกว่าเป็นอย่างไร จึงใช้ is not ถ้ามีกริยาหลักจึงใช้ doesn't เช่น She doesn't send messages."
        },
        {
          id: '5-t05',
          rule: 'dont-doesnt',
          text: 'My mother and father ___ send money to strangers.',
          thai: 'แม่กับพ่อของฉันไม่ส่งเงินให้คนแปลกหน้า',
          choices: ["don't", "doesn't", 'are not'],
          correct: "don't",
          why: "เพราะแม่กับพ่อคือสองคน เท่ากับ they จึงใช้ don't อย่าดูแค่คำว่า father ถ้ามีพ่อคนเดียวใช้ doesn't เช่น My father doesn't send money."
        },
        {
          id: '5-t06',
          rule: 'dont-command',
          text: 'เตือนเพื่อนว่าอย่าส่งรหัส: ___ send the code.',
          choices: ["Don't", "Doesn't", 'Not'],
          correct: "Don't",
          why: "เพราะประโยคนี้ละประธาน You ไว้ และ You ใช้ don't ส่วน doesn't ใช้กับคนอื่น เช่น He doesn't send the code. และจะใช้ Not วางหน้ากริยาคำเดียวไม่ได้"
        },
        {
          id: '5-t07',
          rule: 'dont-base',
          text: 'ประโยคไหนถูก',
          thai: 'เธอไม่กดลิงก์',
          choices: ["She doesn't click links.", "She doesn't clicks links.", 'She not clicks links.'],
          correct: "She doesn't click links.",
          why: "เพราะ She ใช้ doesn't แล้วตามด้วยกริยารูปเดิม ถ้าไม่มี doesn't จึงเติม s เช่น She clicks links."
        },
        {
          id: '5-t08',
          rule: 'a-an',
          text: 'This is ___ old message.',
          thai: 'นี่คือข้อความเก่าหนึ่งข้อความ',
          choices: ['a', 'an'],
          correct: 'an',
          why: 'เพราะคำที่ติดกันคือ old ขึ้นต้นด้วยเสียงสระ จึงใช้ an ถ้าไม่มี old จะใช้ a เช่น This is a message.'
        },
        {
          id: '5-t09',
          rule: 'owner-word',
          text: 'รหัสผ่านของเขา (ผู้ชาย) ปลอดภัย: ___ password is safe.',
          choices: ['He', 'His', 'Her'],
          correct: 'His',
          why: 'เพราะ "ของเขา" (ผู้ชาย) ใช้ his ส่วน he ใช้เป็นประธาน เช่น He is safe. และ her คือของเธอ'
        },
        {
          id: '5-t10',
          rule: 's-add',
          text: 'The bank ___ my mother.',
          thai: 'ธนาคารโทรหาแม่ของฉัน',
          choices: ['call', 'calls', 'calles'],
          correct: 'calls',
          why: 'เพราะ The bank คือสิ่งเดียว กริยาจึงเติม s ส่วน es ใช้เมื่อกริยาลงท้ายด้วย s, sh, ch, x, o เช่น go เป็น goes'
        }
      ]
    }
  ]
};
