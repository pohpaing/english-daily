// เนื้อหาบทที่ 10 บทสนทนาและประโยคทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[10] = {
  title: 'กำลังทำ (is eating)',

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
        { word: 'meeting', meaning: 'การประชุม' },
        { word: 'email', meaning: 'อีเมล' },
        { word: 'file', meaning: 'ไฟล์' },
        { word: 'computer', meaning: 'คอมพิวเตอร์' },
        { word: 'team', meaning: 'ทีม' },
        { word: 'write', meaning: 'เขียน' },
        { word: 'talk', meaning: 'พูดคุย' },
        { word: 'wait', meaning: 'รอ' },
        { word: 'open', meaning: 'เปิด' },
        { word: 'now', meaning: 'ตอนนี้' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'บอกว่า "กำลังทำ"',
          text: 'ใช้ am, is, are แล้วตามด้วยกริยาเติม ing ต้องมีครบทั้ง 2 ส่วน',
          points: [
            'I *am* read*ing* now. (ตอนนี้ฉันกำลังอ่าน)',
            'She *is* call*ing* the bank. (เธอกำลังโทรหาธนาคาร)',
            'They *are* buy*ing* tickets. (พวกเขากำลังซื้อตั๋ว)',
            "คนมักพูดย่อ เช่น I am เป็น *I'm*, she is เป็น *she's*, they are เป็น *they're* ความหมายเหมือนเดิม"
          ],
          form: [
            'ประธาน + am, is, are + Ving'
          ]
        }
      ],
      questions: [
        {
          id: '10-01',
          rule: 'ing-be',
          text: 'I ___ working now.',
          thai: 'ตอนนี้ฉันกำลังทำงาน',
          choices: ['am', 'is'],
          correct: 'am',
          why: 'เพราะ I ใช้ am เหมือนที่เรียนในบทที่ 2 ส่วนคนเดียวอย่าง he ใช้ is เช่น He is working now.',
          retry: {
            id: '10-01r',
            rule: 'ing-be',
            text: 'They ___ talking now.',
            thai: 'ตอนนี้พวกเขากำลังคุยกัน',
            choices: ['is', 'are'],
            correct: 'are',
            why: 'เพราะ They คือหลายคน จึงใช้ are ถ้าเป็นคนเดียวใช้ is เช่น She is talking now.'
          }
        },
        {
          id: '10-02',
          rule: 'ing-form',
          text: 'She is ___ to her team.',
          thai: 'เธอกำลังคุยกับทีมของเธอ',
          choices: ['talk', 'talking'],
          correct: 'talking',
          why: 'เพราะกำลังทำ ต้องเติม ing หลัง is ถ้าเล่าว่าทำเป็นประจำจะเป็น She talks to her team every day.',
          retry: {
            id: '10-02r',
            rule: 'ing-form',
            text: 'We are ___ the file.',
            thai: 'พวกเรากำลังเปิดไฟล์',
            choices: ['opening', 'open'],
            correct: 'opening',
            why: 'เพราะกำลังทำ ต้องเติม ing หลัง are ถ้าเล่าว่าทำเป็นประจำจะเป็น We open the file every day.'
          }
        },
        {
          id: '10-03',
          rule: 'ing-be',
          text: 'ประโยคไหนถูก',
          thai: 'เขากำลังรอ',
          choices: ['He waiting.', 'He is waiting.'],
          correct: 'He is waiting.',
          why: 'เพราะต้องมีครบทั้ง is และ ing จะตัด is ออกไม่ได้ ถ้าเป็นหลายคนใช้ are เช่น They are waiting.',
          retry: {
            id: '10-03r',
            rule: 'ing-be',
            text: 'ประโยคไหนถูก',
            thai: 'ฉันกำลังอ่าน',
            choices: ['I am reading.', 'I reading.'],
            correct: 'I am reading.',
            why: 'เพราะต้องมีครบทั้ง am และ ing จะตัด am ออกไม่ได้ ถ้าเป็นคนเดียวใช้ is เช่น She is reading.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'เติม ing อย่างไร',
          text: 'ส่วนใหญ่เติม ing ได้เลย แต่บางคำต้องเปลี่ยนก่อน',
          points: [
            'เติมได้เลย: work เป็น work*ing*',
            'ลงท้ายด้วย e ตัด e ออกก่อน: share เป็น shar*ing*, change เป็น chang*ing*',
            'คำสั้นบางคำเพิ่มตัวท้ายอีกตัว: run เป็น run*n*ing, sit (นั่ง) เป็น sit*t*ing'
          ]
        }
      ],
      questions: [
        {
          id: '10-04',
          rule: 'ing-spell',
          text: 'He is ___ an email.',
          thai: 'เขากำลังเขียนอีเมล',
          choices: ['writeing', 'writing'],
          correct: 'writing',
          why: 'เพราะ write ลงท้ายด้วย e ต้องตัด e ออกก่อนเติม ing ต่างจาก read ที่เติมได้เลย เช่น He is reading an email.',
          retry: {
            id: '10-04r',
            rule: 'ing-spell',
            text: 'She is ___ the computer.',
            thai: 'เธอกำลังใช้คอมพิวเตอร์',
            choices: ['using', 'useing'],
            correct: 'using',
            why: 'เพราะ use ลงท้ายด้วย e ต้องตัด e ออกก่อนเติม ing ต่างจาก fix ที่เติมได้เลย เช่น She is fixing the computer.'
          }
        },
        {
          id: '10-05',
          rule: 'ing-spell',
          text: 'My brother is ___ in the park.',
          thai: 'พี่ชายหรือน้องชายของฉันกำลังวิ่งในสวน',
          choices: ['running', 'runing'],
          correct: 'running',
          why: 'เพราะ run เป็นคำสั้น ต้องเพิ่ม n อีกตัวก่อนเติม ing ต่างจาก wait ที่เติมได้เลย เช่น My brother is waiting in the park.',
          retry: {
            id: '10-05r',
            rule: 'ing-spell',
            text: 'นั่ง (sit): She is ___ on the bus.',
            thai: 'เธอกำลังนั่งอยู่บนรถเมล์',
            choices: ['siting', 'sitting'],
            correct: 'sitting',
            why: 'เพราะ sit เป็นคำสั้น ต้องเพิ่ม t อีกตัวก่อนเติม ing ต่างจาก talk ที่เติมได้เลย เช่น She is talking on the bus.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'ตอนนี้ หรือ ทุกวัน',
          text: 'ดูคำบอกเวลาในประโยค',
          pictures: [
            { file: 'pictures/now.svg', word: 'is calling', meaning: 'ตอนนี้\n(กำลังโทร)', alt: 'คนกำลังคุยโทรศัพท์' },
            { file: 'pictures/every-day.svg', word: 'calls', meaning: 'ทุกวัน\n(โทรประจำ)', alt: 'คนคุยโทรศัพท์ ข้าง ๆ มีปฏิทินที่ติ๊กถูกทุกวัน' }
          ],
          points: [
            'กำลังทำตอนนี้ (now) ใช้ am, is, are กับ ing เช่น He *is calling* the shop now.',
            'ทำเป็นประจำ เช่น ทุกวัน (every day) ใช้แบบบทที่ 1 เช่น He *calls* the shop every day.'
          ],
          form: [
            'ตอนนี้: ประธาน + am, is, are + Ving',
            'ทุกวัน: ประธาน + V1 (he, she, it เติม s)'
          ]
        }
      ],
      questions: [
        {
          id: '10-06',
          rule: 'now-or-every',
          text: 'She ___ now.',
          thai: 'ตอนนี้เธอกำลังทำงาน',
          choices: ['works', 'is working'],
          correct: 'is working',
          why: 'เพราะมีคำว่า now คือกำลังทำตอนนี้ ถ้าทำทุกวันจะเป็น She works every day.',
          retry: {
            id: '10-06r',
            rule: 'now-or-every',
            text: 'They ___ now.',
            thai: 'ตอนนี้พวกเขากำลังรอ',
            choices: ['are waiting', 'wait'],
            correct: 'are waiting',
            why: 'เพราะมีคำว่า now คือกำลังทำตอนนี้ ถ้าทำทุกวันจะเป็น They wait every day.'
          }
        },
        {
          id: '10-07',
          rule: 'now-or-every',
          text: 'I ___ the news every day.',
          thai: 'ฉันอ่านข่าวทุกวัน',
          choices: ['read', 'am reading'],
          correct: 'read',
          why: 'เพราะ every day คือทำเป็นประจำ จึงไม่ใช้ ing ถ้ากำลังอ่านตอนนี้จะเป็น I am reading the news now.',
          retry: {
            id: '10-07r',
            rule: 'now-or-every',
            text: 'He ___ emails every day.',
            thai: 'เขาเขียนอีเมลทุกวัน',
            choices: ['is writing', 'writes'],
            correct: 'writes',
            why: 'เพราะ every day คือทำเป็นประจำ จึงใช้กริยาเติม s ถ้ากำลังเขียนตอนนี้จะเป็น He is writing emails now.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: '"ไม่ได้กำลังทำ" และการถาม',
          text: 'เมื่อกริยาเติม ing ตัวช่วยคือ am, is, are จึงไม่ใช้ do หรือ does',
          points: [
            "ไม่ได้กำลังทำ ใส่ not เช่น She *isn't* read*ing*. (เธอไม่ได้กำลังอ่าน)",
            'ถาม ย้าย is หรือ are มาข้างหน้า เช่น *Is* he read*ing*?',
            "กริยารูปเดิม ใช้ do, does ส่วนกริยาเติม ing ใช้ am, is, are: He *doesn't* call. กับ He *isn't* call*ing* now."
          ],
          form: [
            'ไม่ได้กำลังทำ: ประธาน + am, is, are + not + Ving',
            'ถาม: Is, Are + ประธาน + Ving?'
          ]
        }
      ],
      questions: [
        {
          id: '10-08',
          rule: 'ing-not',
          text: 'He ___ working now.',
          thai: 'ตอนนี้เขาไม่ได้กำลังทำงาน',
          choices: ["doesn't", "isn't"],
          correct: "isn't",
          why: "เพราะ working เติม ing จึงใช้ isn't ถ้าเป็นกริยารูปเดิมใช้ doesn't เช่น He doesn't work here.",
          retry: {
            id: '10-08r',
            rule: 'ing-not',
            text: 'They ___ waiting now.',
            thai: 'ตอนนี้พวกเขาไม่ได้กำลังรอ',
            choices: ["aren't", "don't"],
            correct: "aren't",
            why: "เพราะ waiting เติม ing จึงใช้ aren't ถ้าเป็นกริยารูปเดิมใช้ don't เช่น They don't wait here."
          }
        },
        {
          id: '10-09',
          rule: 'ing-ask',
          text: '___ she talking now?',
          thai: 'ตอนนี้เธอกำลังพูดไหม',
          choices: ['Is', 'Does'],
          correct: 'Is',
          why: 'เพราะ talking เติม ing จึงถามด้วย Is ถ้าเป็นกริยารูปเดิมถามด้วย Does เช่น Does she talk to her team?',
          retry: {
            id: '10-09r',
            rule: 'ing-ask',
            text: '___ they using this file?',
            thai: 'พวกเขากำลังใช้ไฟล์นี้ไหม',
            choices: ['Do', 'Are'],
            correct: 'Are',
            why: 'เพราะ using เติม ing จึงถามด้วย Are ถ้าเป็นกริยารูปเดิมถามด้วย Do เช่น Do they use this file?'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านข้อความแชต',
          text: 'มิ้นท์ (Mint) คุยกับโจ (Joe) เพื่อนร่วมทีม อ่านแล้วตอบคำถาม ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      passage: `Mint: Joe, are you in the meeting?
Joe: No, I'm not. I am waiting. The link doesn't work.
Mint: The new link is in your email.
Joe: Is Ann talking now?
Mint: Yes, she is. She is talking about the new app.
Joe: I am opening my email now.`,
      passageThai: `มิ้นท์: โจ คุณอยู่ในประชุมไหม
โจ: ไม่ได้อยู่ ฉันกำลังรอ ลิงก์ใช้ไม่ได้
มิ้นท์: ลิงก์ใหม่อยู่ในอีเมลของคุณ
โจ: ตอนนี้แอนกำลังพูดไหม
มิ้นท์: ใช่ เธอกำลังพูดเรื่องแอปใหม่
โจ: ฉันกำลังเปิดอีเมลเดี๋ยวนี้`,
      questions: [
        {
          id: '10-10',
          rule: 'read-detail',
          text: 'ทำไมโจยังไม่ได้อยู่ในประชุม',
          choices: ['ลิงก์ใช้ไม่ได้', 'โจไม่มีอีเมล'],
          correct: 'ลิงก์ใช้ไม่ได้',
          why: "เพราะโจบอกว่า The link doesn't work. ส่วนอีเมล โจมีและกำลังเปิดอยู่: I am opening my email now.",
          retry: {
            id: '10-10r',
            rule: 'read-detail',
            text: 'ลิงก์ใหม่อยู่ที่ไหน',
            choices: ['ในอีเมล', 'ในแอปใหม่'],
            correct: 'ในอีเมล',
            why: 'เพราะมิ้นท์บอกว่า The new link is in your email. ส่วนแอปใหม่คือเรื่องที่แอนกำลังพูด'
          }
        },
        {
          id: '10-11',
          rule: 'read-detail',
          text: 'ตอนนี้ใครกำลังพูดในประชุม',
          choices: ['แอน', 'มิ้นท์'],
          correct: 'แอน',
          why: 'เพราะโจถามว่า Is Ann talking now? แล้วมิ้นท์ตอบว่า Yes, she is. ส่วนมิ้นท์กำลังคุยแชตกับโจ',
          retry: {
            id: '10-11r',
            rule: 'read-detail',
            text: 'แอนกำลังพูดเรื่องอะไร',
            choices: ['ลิงก์ใหม่', 'แอปใหม่'],
            correct: 'แอปใหม่',
            why: 'เพราะมิ้นท์บอกว่า She is talking about the new app. ส่วนลิงก์ใหม่คือสิ่งที่มิ้นท์บอกโจ'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังว่าทำอะไร และทำตอนนี้หรือทำทุกวัน',
          points: []
        }
      ],
      questions: [
        {
          id: '10-12',
          rule: 'listen-action',
          text: 'เขากำลังทำอะไร',
          say: 'He is writing an email.',
          thai: 'เขากำลังเขียนอีเมล',
          choices: ['เขียนอีเมล', 'อ่านอีเมล'],
          correct: 'เขียนอีเมล',
          why: 'เพราะประโยคคือ He is writing an email. ได้ยิน writing คือเขียน ถ้าอ่านจะเป็น He is reading an email.',
          retry: {
            id: '10-12r',
            rule: 'listen-action',
            text: 'พวกเขากำลังทำอะไร',
            say: 'They are waiting for the train.',
            thai: 'พวกเขากำลังรอรถไฟ',
            choices: ['รอรถไฟ', 'ซื้อตั๋วรถไฟ'],
            correct: 'รอรถไฟ',
            why: 'เพราะประโยคคือ They are waiting for the train. ได้ยิน waiting คือรอ ถ้าซื้อตั๋วจะเป็น They are buying train tickets.'
          }
        },
        {
          id: '10-13',
          rule: 'listen-now',
          text: 'เธอทำแบบไหน',
          say: 'She works at home every day.',
          thai: 'เธอทำงานที่บ้านทุกวัน',
          choices: ['กำลังทำตอนนี้', 'ทำทุกวัน'],
          correct: 'ทำทุกวัน',
          why: 'เพราะประโยคคือ She works at home every day. ได้ยิน works และ every day ถ้ากำลังทำตอนนี้จะเป็น She is working at home now.',
          retry: {
            id: '10-13r',
            rule: 'listen-now',
            text: 'เขาทำแบบไหน',
            say: 'He is reading the news now.',
            thai: 'ตอนนี้เขากำลังอ่านข่าว',
            choices: ['กำลังทำตอนนี้', 'ทำทุกวัน'],
            correct: 'กำลังทำตอนนี้',
            why: 'เพราะประโยคคือ He is reading the news now. ได้ยิน is reading และ now ถ้าทำทุกวันจะเป็น He reads the news every day.'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 9, 8 และ 7',
          points: []
        }
      ],
      questions: [
        {
          id: '10-t01',
          rule: 'ing-be',
          text: 'We ___ waiting for the bus.',
          thai: 'พวกเรากำลังรอรถเมล์',
          choices: ['am', 'is', 'are'],
          correct: 'are',
          why: 'เพราะ We คือหลายคน จึงใช้ are ถ้าเป็นคนเดียวใช้ is เช่น He is waiting for the bus.'
        },
        {
          id: '10-t02',
          rule: 'ing-form',
          text: 'My father is ___ the news.',
          thai: 'พ่อของฉันกำลังอ่านข่าว',
          choices: ['read', 'reads', 'reading'],
          correct: 'reading',
          why: 'เพราะกำลังทำ ต้องเติม ing หลัง is ถ้าทำเป็นประจำจะเป็น My father reads the news every day.'
        },
        {
          id: '10-t03',
          rule: 'ing-spell',
          text: 'I am ___ an email.',
          thai: 'ฉันกำลังเขียนอีเมล',
          choices: ['writing', 'writeing', 'writting'],
          correct: 'writing',
          why: 'เพราะ write ลงท้ายด้วย e ให้ตัด e ออกแล้วเติม ing โดยไม่เพิ่มตัว t ต่างจาก sit ที่เพิ่ม t เป็น sitting'
        },
        {
          id: '10-t04',
          rule: 'now-or-every',
          text: 'She ___ to her team now.',
          thai: 'ตอนนี้เธอกำลังคุยกับทีม',
          choices: ['talks', 'is talking', 'talking'],
          correct: 'is talking',
          why: 'เพราะ now คือกำลังทำ ต้องมีครบทั้ง is และ ing ถ้าทำทุกวันจะเป็น She talks to her team every day.'
        },
        {
          id: '10-t05',
          rule: 'now-or-every',
          text: 'He ___ this computer every day.',
          thai: 'เขาใช้คอมพิวเตอร์เครื่องนี้ทุกวัน',
          choices: ['is using', 'uses', 'using'],
          correct: 'uses',
          why: 'เพราะ every day คือทำเป็นประจำ จึงใช้กริยาเติม s ถ้ากำลังใช้ตอนนี้จะเป็น He is using this computer now.'
        },
        {
          id: '10-t06',
          rule: 'ing-not',
          text: 'They ___ working today.',
          thai: 'วันนี้พวกเขาไม่ได้ทำงานอยู่',
          choices: ["don't", "isn't", "aren't"],
          correct: "aren't",
          why: "เพราะ working เติม ing และ They คือหลายคน จึงใช้ aren't ถ้าเป็นกริยารูปเดิมใช้ don't เช่น They don't work here."
        },
        {
          id: '10-t07',
          rule: 'ing-ask',
          text: '___ your brother using the computer?',
          thai: 'พี่ชายหรือน้องชายของคุณกำลังใช้คอมพิวเตอร์ไหม',
          choices: ['Is', 'Are', 'Does'],
          correct: 'Is',
          why: 'เพราะ using เติม ing และ your brother คือคนเดียว จึงถามด้วย Is ถ้าเป็นกริยารูปเดิมถามด้วย Does เช่น Does your brother use the computer?'
        },
        {
          id: '10-t08',
          rule: 'there-is-are',
          text: 'There ___ 3 files in the email.',
          thai: 'มีไฟล์ 3 ไฟล์ในอีเมล',
          choices: ['am', 'is', 'are'],
          correct: 'are',
          why: 'เพราะ 3 files คือหลายไฟล์ จึงใช้ are ถ้ามีไฟล์เดียวใช้ is เช่น There is a file in the email.'
        },
        {
          id: '10-t09',
          rule: 'time-prep',
          text: "The meeting is ___ 10 o'clock.",
          thai: 'การประชุมเริ่ม 10 นาฬิกา',
          choices: ['in', 'on', 'at'],
          correct: 'at',
          why: 'เพราะเวลาบนนาฬิกาใช้ at ถ้าบอกวันใช้ on เช่น The meeting is on Friday.'
        },
        {
          id: '10-t10',
          rule: 'must',
          text: 'กฎของทีม ห้ามทำ: You ___ share this file.',
          thai: 'คุณห้ามแชร์ไฟล์นี้',
          choices: ['can', 'must', 'must not'],
          correct: 'must not',
          why: 'เพราะห้ามทำใช้ must not ถ้าจำเป็นต้องทำใช้ must เช่น You must open this file.'
        }
      ]
    }
  ]
};
