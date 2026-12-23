// เนื้อหาบทที่ 21 คนและสิ่งประดิษฐ์ทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[21] = {
  title: 'who / which / that',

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
        { word: 'technology', meaning: 'เทคโนโลยี' },
        { word: 'device', meaning: 'อุปกรณ์' },
        { word: 'drone', meaning: 'โดรน' },
        { word: 'smartwatch', meaning: 'นาฬิกาอัจฉริยะ' },
        { word: 'camera', meaning: 'กล้อง' },
        { word: 'engineer', meaning: 'วิศวกร' },
        { word: 'user', meaning: 'ผู้ใช้' },
        { word: 'invent', meaning: 'ประดิษฐ์ คิดค้น' },
        { word: 'control', meaning: 'ควบคุม' },
        { word: 'voice', meaning: 'เสียงพูด' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'who ใช้กับคน which ใช้กับสิ่งของ',
          text: 'สองคำนี้แปลว่า "ที่" หรือ "ซึ่ง" ใช้ขยายคนหรือสิ่งของที่อยู่ข้างหน้า',
          points: [
            'คน: I know a woman *who* speaks Japanese. (ฉันรู้จักผู้หญิงที่พูดภาษาญี่ปุ่น)',
            'สิ่งของหรือสัตว์: This is a bus *which* goes to the airport. (นี่คือรถเมล์ที่ไปสนามบิน)',
            'who ในบทที่ 6 ใช้ถามว่า "ใคร" แต่ในบทนี้อยู่กลางประโยค แปลว่า "ที่"'
          ],
          form: [
            'คน + who + กริยา',
            'สิ่งของ + which + กริยา'
          ]
        }
      ],
      questions: [
        {
          id: '21-01',
          rule: 'rel-who',
          text: 'I know an engineer ___ makes drones.',
          thai: 'ฉันรู้จักวิศวกรที่ทำโดรน',
          choices: ['which', 'who'],
          correct: 'who',
          why: 'เพราะ an engineer คือคน จึงใช้ who ส่วนสิ่งของใช้ which เช่น This is a factory which makes drones.',
          retry: {
            id: '21-01r',
            rule: 'rel-who',
            text: 'She is the doctor ___ helped my father.',
            thai: 'เธอคือหมอที่ช่วยพ่อของฉัน',
            choices: ['who', 'which'],
            correct: 'who',
            why: 'เพราะ the doctor คือคน จึงใช้ who ส่วนสิ่งของใช้ which เช่น This is the medicine which helped my father.'
          }
        },
        {
          id: '21-02',
          rule: 'rel-which',
          text: 'This is a camera ___ works at night.',
          thai: 'นี่คือกล้องที่ใช้งานได้ตอนกลางคืน',
          choices: ['which', 'who'],
          correct: 'which',
          why: 'เพราะ a camera คือสิ่งของ จึงใช้ which ส่วนคนใช้ who เช่น He is a doctor who works at night.',
          retry: {
            id: '21-02r',
            rule: 'rel-which',
            text: 'We bought a robot ___ cleans the house.',
            thai: 'พวกเราซื้อหุ่นยนต์ที่ทำความสะอาดบ้าน',
            choices: ['who', 'which'],
            correct: 'which',
            why: 'เพราะ a robot คือสิ่งของ จึงใช้ which ส่วนคนใช้ who เช่น I know a man who cleans the house.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: '"ที่" ใช้ that หรือ what',
          text: 'that แปลว่า "ที่" ใช้ขยายคำนาม (คำเรียกคน สัตว์ สิ่งของ) ที่อยู่ข้างหน้า แทน who หรือ which ได้ในประโยคของบทนี้ ส่วน what แปลว่า "สิ่งที่" มีคำว่า "สิ่ง" อยู่ในตัวแล้ว จึงไม่มีคำนามข้างหน้า',
          points: [
            'มีคำนาม: the *bag that* I want (กระเป๋า *ที่* ฉันอยากได้)',
            'ไม่มีคำนาม: Tell me *what* you saw. (บอกฉันหน่อยว่า *สิ่งที่* คุณเห็นคืออะไร)'
          ],
          form: [
            'มีคำนาม: คำนาม + that ...',
            'ไม่มีคำนาม: what ...'
          ]
        },
        {
          heading: 'เคล็ดลับ: มองคำที่อยู่ข้างหน้าช่องว่าง',
          text: 'ถามตัวเองว่า "ข้างหน้ามีคน สัตว์ หรือสิ่งของให้ขยายไหม"',
          points: [
            'มี ใช้ *that* เช่น the photo *that* ..., the man *that* ...',
            'ไม่มี ใช้ *what* จำว่า what = the thing that (สิ่งที่)',
            'จึงไม่ใช้ the bag what เพราะ "กระเป๋าสิ่งที่" พูดซ้ำกัน'
          ]
        }
      ],
      questions: [
        {
          id: '21-03',
          rule: 'rel-that',
          text: 'This is the app ___ I use every day.',
          thai: 'นี่คือแอปที่ฉันใช้ทุกวัน',
          choices: ['what', 'that'],
          correct: 'that',
          why: 'เพราะข้างหน้ามีคำนาม the app ให้ขยาย จึงใช้ that ถ้าไม่มีคำนามข้างหน้าใช้ what เช่น This is what I use every day. (นี่คือสิ่งที่ฉันใช้ทุกวัน)',
          retry: {
            id: '21-03r',
            rule: 'rel-that',
            text: 'He is the user ___ sent the message.',
            thai: 'เขาคือผู้ใช้ที่ส่งข้อความ',
            choices: ['that', 'what'],
            correct: 'that',
            why: 'เพราะข้างหน้ามีคำนาม the user ให้ขยาย จึงใช้ that หรือ who ก็ได้ ส่วน what แปลว่า สิ่งที่ จึงใช้ต่อจากคำนามไม่ได้'
          }
        },
        {
          id: '21-04',
          rule: 'rel-what',
          text: 'This is ___ I want.',
          thai: 'นี่คือสิ่งที่ฉันอยากได้',
          choices: ['that', 'what'],
          correct: 'what',
          why: 'เพราะข้างหน้ามีแค่ is ไม่มีคำนามให้ขยาย จึงใช้ what แปลว่า สิ่งที่ ถ้ามีคำนามใช้ that เช่น This is the camera that I want.',
          retry: {
            id: '21-04r',
            rule: 'rel-what',
            text: 'Coffee is ___ I drink every morning.',
            thai: 'กาแฟคือสิ่งที่ฉันดื่มทุกเช้า',
            choices: ['what', 'that'],
            correct: 'what',
            why: 'เพราะข้างหน้าช่องว่างคือ is ไม่ใช่คำนาม จึงใช้ what แปลว่า สิ่งที่ ถ้ามีคำนามใช้ that เช่น This is the coffee that I drink every morning.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'ไม่พูดซ้ำหลัง who, which, that',
          text: 'who, which, that ทำ 2 หน้าที่ คือเชื่อมประโยค และ *แทนคำนามข้างหน้า* เหมือน it, he, she จึงไม่ใส่คำแทนซ้ำอีก',
          points: [
            'แยก: This is the car. I want *it*.',
            'รวม: This is the car *that* I want. (it กลายเป็น that แล้วย้ายมาข้างหน้า จึงหายไปจากท้ายประโยค)',
            'แยก: He is a man. *He* helped me.',
            'รวม: He is a man *who* helped me. (He กลายเป็น who)'
          ]
        },
        {
          heading: 'เคล็ดลับ: นับว่าของชิ้นเดียวพูดถึงกี่ครั้ง',
          text: 'ในส่วนที่ขยาย คนหรือสิ่งของเดียวกันมีคำแทนได้แค่คำเดียว',
          points: [
            'that I want *it* ผิด เพราะ that กับ it คือรถคันเดียวกัน',
            'who *he* helped me ผิด เพราะ who กับ he คือคนเดียวกัน'
          ]
        }
      ],
      questions: [
        {
          id: '21-05',
          rule: 'rel-no-repeat',
          text: 'This is the drone that ___.',
          thai: 'นี่คือโดรนที่ฉันซื้อ',
          choices: ['I bought it', 'I bought'],
          correct: 'I bought',
          why: 'เพราะ that แทนโดรนแล้ว ถ้าใส่ it อีกจะพูดถึงโดรนซ้ำ 2 ครั้ง ใส่ it ได้เมื่อแยกเป็นอีกประโยค เช่น This is my drone. I bought it.',
          retry: {
            id: '21-05r',
            rule: 'rel-no-repeat',
            text: 'She is the engineer who ___.',
            thai: 'เธอคือวิศวกรที่โทรหาฉัน',
            choices: ['called me', 'she called me'],
            correct: 'called me',
            why: 'เพราะ who แทนวิศวกรและเป็นประธานของ called แล้ว ถ้าใส่ she อีกจะมีประธานซ้ำ ใส่ she ได้เมื่อแยกเป็นอีกประโยค เช่น She is an engineer. She called me.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'กริยาหลัง who, that เติม s ไหม',
          text: 'กริยาต้องตรงกับประธานของมันเสมอ จึงต้องหาก่อนว่าใครเป็นคนทำ ดูคำที่อยู่ติดหลัง who, which, that',
          points: [
            'ติดด้วย *กริยา*: who, that เป็นประธานเอง ให้ดูคำนามข้างหน้า เช่น *a man* who *lives* here, *people* who *live* here',
            'ติดด้วย *คน*: คนนั้นเป็นประธาน ไม่ต้องดูคำข้างหน้า เช่น the photos that *he takes* (รูปหลายรูป แต่คนถ่ายคือ he จึงเติม s)'
          ],
          form: [
            'คำนาม + who, that + กริยา (ดูคำนามข้างหน้า)',
            'คำนาม + that + ประธาน + กริยา (ดูประธานตัวนี้)'
          ]
        },
        {
          heading: 'เคล็ดลับ: ถามว่า "ใครทำ"',
          text: 'เจอคนทำแล้ว ใช้กฎเติม s จากบทที่ 1 ได้เลย',
          points: [
            'a man who ___ here ใครอยู่ a man คนเดียว เติม s',
            'people who ___ here ใครอยู่ people หลายคน ไม่เติม s'
          ]
        }
      ],
      questions: [
        {
          id: '21-06',
          rule: 'rel-verb',
          text: 'I know a man who ___ smartwatches.',
          thai: 'ฉันรู้จักผู้ชายที่ขายนาฬิกาอัจฉริยะ',
          choices: ['sell', 'sells'],
          correct: 'sells',
          why: 'เพราะหลัง who เป็นกริยาทันที ให้ดูคำข้างหน้า ใครขาย a man คือคนเดียว จึงเติม s ถ้าหลายคนไม่เติม เช่น I know people who sell smartwatches.',
          retry: {
            id: '21-06r',
            rule: 'rel-verb',
            text: 'This is a device that ___ my computer.',
            thai: 'นี่คืออุปกรณ์ที่ควบคุมคอมพิวเตอร์ของฉัน',
            choices: ['controls', 'control'],
            correct: 'controls',
            why: 'เพราะหลัง that เป็นกริยาทันที ให้ดูคำข้างหน้า อะไรควบคุม a device คือสิ่งเดียว จึงเติม s ถ้าหลายสิ่งไม่เติม เช่น These are devices that control my computer.'
          }
        },
        {
          id: '21-07',
          rule: 'rel-verb',
          text: 'These are robots that ___ English.',
          thai: 'เหล่านี้คือหุ่นยนต์ที่พูดภาษาอังกฤษ',
          choices: ['speak', 'speaks'],
          correct: 'speak',
          why: 'เพราะหลัง that เป็นกริยาทันที ให้ดูคำข้างหน้า อะไรพูด robots คือหลายสิ่ง จึงไม่เติม s ถ้าสิ่งเดียวเติม s เช่น This is a robot that speaks English.',
          retry: {
            id: '21-07r',
            rule: 'rel-verb',
            text: 'There are many users who ___ this app.',
            thai: 'มีผู้ใช้หลายคนที่ชอบแอปนี้',
            choices: ['likes', 'like'],
            correct: 'like',
            why: 'เพราะหลัง who เป็นกริยาทันที ให้ดูคำข้างหน้า ใครชอบ many users คือหลายคน จึงไม่เติม s ถ้าคนเดียวเติม s เช่น I know a user who likes this app.'
          }
        },
        {
          id: '21-08',
          rule: 'rel-verb-owner',
          text: 'These are the apps that she ___ every day.',
          thai: 'เหล่านี้คือแอปที่เธอใช้ทุกวัน',
          choices: ['use', 'uses'],
          correct: 'uses',
          why: 'เพราะหลัง that มีคนทำคือ she แล้ว ใครใช้ she คือคนเดียว จึงเติม s ไม่ต้องดู the apps ถ้าคนทำคือ they ไม่เติม เช่น These are the apps that they use every day.',
          retry: {
            id: '21-08r',
            rule: 'rel-verb-owner',
            text: 'This is the camera that they ___ at work.',
            thai: 'นี่คือกล้องที่พวกเขาใช้ในที่ทำงาน',
            choices: ['uses', 'use'],
            correct: 'use',
            why: 'เพราะหลัง that มีคนทำคือ they แล้ว ใครใช้ they คือหลายคน จึงไม่เติม s ไม่ต้องดู the camera ถ้าคนทำคือ he เติม s เช่น This is the camera that he uses at work.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 5',
      teach: [
        {
          heading: 'หากริยาหลักของประโยคยาว',
          text: 'ประโยคยาวอ่านง่ายขึ้น ถ้าแยกส่วนที่ขยายออกก่อน ข้อสอบชอบถามเรื่องนี้',
          points: [
            'เคล็ดลับ: *ใส่วงเล็บ* ส่วนที่ขึ้นต้นด้วย who, which, that แล้วอ่านที่เหลือ',
            'The man *(who lives here)* is a doctor. เหลือ The man is a doctor.',
            'เลือก is หรือ are ตามคำหน้าวงเล็บ ไม่ใช่คำที่อยู่ติดกัน'
          ]
        }
      ],
      questions: [
        {
          id: '21-09',
          rule: 'rel-main',
          text: 'The people who use this app ___ happy.',
          thai: 'คนที่ใช้แอปนี้มีความสุข',
          choices: ['is', 'are'],
          correct: 'are',
          why: 'เพราะแยก who use this app ออกแล้วเหลือ The people ... happy คือหลายคน จึงใช้ are ไม่ได้ดูที่ this app ถ้าคนเดียวใช้ is เช่น The man who uses this app is happy.',
          retry: {
            id: '21-09r',
            rule: 'rel-main',
            text: 'The camera that takes these photos ___ old.',
            thai: 'กล้องที่ถ่ายรูปเหล่านี้เก่า',
            choices: ['is', 'are'],
            correct: 'is',
            why: 'เพราะแยก that takes these photos ออกแล้วเหลือ The camera ... old คือสิ่งเดียว จึงใช้ is ไม่ได้ดูที่ these photos ถ้าหลายสิ่งใช้ are เช่น The cameras that take these photos are old.'
          }
        },
        {
          id: '21-10',
          rule: 'rel-no-repeat',
          text: 'The smartwatch that I bought ___ cheap.',
          thai: 'นาฬิกาอัจฉริยะที่ฉันซื้อราคาถูก',
          choices: ['was', 'it was'],
          correct: 'was',
          why: 'เพราะใส่วงเล็บ (that I bought) แล้วเหลือ The smartwatch ... cheap ประธานคือ The smartwatch จึงไม่ใส่ it ซ้ำ ถ้าแยกเป็นอีกประโยคจึงใส่ it เช่น I bought a smartwatch. It was cheap.',
          retry: {
            id: '21-10r',
            rule: 'rel-no-repeat',
            text: 'The engineer who made this device ___ in Japan.',
            thai: 'วิศวกรที่ทำอุปกรณ์นี้อยู่ที่ญี่ปุ่น',
            choices: ['he lives', 'lives'],
            correct: 'lives',
            why: 'เพราะใส่วงเล็บ (who made this device) แล้วเหลือ The engineer ... in Japan ประธานคือ The engineer จึงไม่ใส่ he ซ้ำ ถ้าแยกเป็นอีกประโยคจึงใส่ he เช่น He made this device. He lives in Japan.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องโดรนของ Ann',
          text: 'เรื่องนี้แต่งขึ้น ลองใส่วงเล็บส่วนที่ขึ้นต้นด้วย who, which, that ไปด้วย',
          points: []
        }
      ],
      passage: `Ann is an engineer who lives in Chiang Mai. Last year she invented a drone that helps people in a flood.
The drone takes medicine to people who can't leave their houses. There is a camera on the drone, so Ann can see the people who are there.
The first drone was slow, but the drone that she made this year is faster.`,
      passageThai: `Ann เป็นวิศวกรที่อยู่เชียงใหม่ ปีที่แล้วเธอประดิษฐ์โดรนที่ช่วยคนตอนน้ำท่วม
โดรนเอายาไปให้คนที่ออกจากบ้านไม่ได้ บนโดรนมีกล้อง Ann จึงมองเห็นคนที่อยู่ที่นั่น
โดรนลำแรกช้า แต่โดรนที่เธอทำปีนี้เร็วกว่า`,
      questions: [
        {
          id: '21-11',
          rule: 'read-detail',
          text: 'โดรนเอายาไปให้ใคร',
          choices: ['คนที่ทำงานในโรงพยาบาล', 'คนที่ออกจากบ้านไม่ได้'],
          correct: 'คนที่ออกจากบ้านไม่ได้',
          why: "เพราะในเรื่องบอกว่า people who can't leave their houses ในเรื่องไม่ได้พูดถึงโรงพยาบาล",
          retry: {
            id: '21-11r',
            rule: 'read-detail',
            text: 'Ann ทำงานอะไร',
            choices: ['วิศวกร', 'หมอ'],
            correct: 'วิศวกร',
            why: 'เพราะในเรื่องบอกว่า Ann is an engineer ส่วนยาเป็นของที่โดรนเอาไปให้ ไม่ได้แปลว่าเธอเป็นหมอ'
          }
        },
        {
          id: '21-12',
          rule: 'read-detail',
          text: 'โดรนลำไหนเร็วกว่า',
          choices: ['ลำที่ทำปีนี้', 'ลำแรก'],
          correct: 'ลำที่ทำปีนี้',
          why: 'เพราะในเรื่องบอกว่า the drone that she made this year is faster ส่วน The first drone was slow',
          retry: {
            id: '21-12r',
            rule: 'read-detail',
            text: 'ทำไม Ann มองเห็นคนที่อยู่ที่นั่น',
            choices: ['เพราะเธอไปเอง', 'เพราะบนโดรนมีกล้อง'],
            correct: 'เพราะบนโดรนมีกล้อง',
            why: 'เพราะในเรื่องบอกว่า There is a camera on the drone แล้วใช้ so บอกผล ในเรื่องไม่ได้บอกว่าเธอไปเอง'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ฟังส่วนหลัง who, that ว่าหมายถึงคนไหนหรืออันไหน',
          points: []
        }
      ],
      questions: [
        {
          id: '21-13',
          rule: 'listen-rel',
          text: 'ใครเป็นหมอ',
          say: 'The man who called me is a doctor.',
          thai: 'ผู้ชายที่โทรหาฉันเป็นหมอ',
          choices: ['คนที่ฉันโทรหา', 'คนที่โทรหาฉัน'],
          correct: 'คนที่โทรหาฉัน',
          why: 'เพราะประโยคคือ The man who called me is a doctor. หลัง who เป็น called me คือเขาโทรมา ถ้าฉันเป็นคนโทรจะเป็น The man that I called is a doctor.',
          retry: {
            id: '21-13r',
            rule: 'listen-rel',
            text: 'แอปไหนฟรี',
            say: 'The app that my brother uses is free.',
            thai: 'แอปที่พี่ชายของฉันใช้ฟรี',
            choices: ['แอปที่พี่ชายใช้', 'แอปที่ฉันใช้'],
            correct: 'แอปที่พี่ชายใช้',
            why: 'เพราะประโยคคือ The app that my brother uses is free. หลัง that เป็น my brother uses ถ้าฉันใช้จะเป็น The app that I use is free.'
          }
        },
        {
          id: '21-14',
          rule: 'listen-rel',
          text: 'โทรศัพท์เครื่องไหนใหม่',
          say: 'The phone that is in the bag is new.',
          thai: 'โทรศัพท์ที่อยู่ในกระเป๋าใหม่',
          choices: ['เครื่องที่อยู่ในกระเป๋า', 'เครื่องที่อยู่บนกล่อง'],
          correct: 'เครื่องที่อยู่ในกระเป๋า',
          why: 'เพราะประโยคคือ The phone that is in the bag is new. หลัง that เป็น is in the bag ถ้าอยู่บนกล่องจะเป็น on the box',
          retry: {
            id: '21-14r',
            rule: 'listen-rel',
            text: 'ฉันชอบกล้องตัวไหน',
            say: 'I like the camera that you bought.',
            thai: 'ฉันชอบกล้องที่คุณซื้อ',
            choices: ['ตัวที่ฉันซื้อ', 'ตัวที่คุณซื้อ'],
            correct: 'ตัวที่คุณซื้อ',
            why: 'เพราะประโยคคือ I like the camera that you bought. หลัง that เป็น you bought ถ้าฉันซื้อจะเป็น that I bought'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 20, 19 และ 18',
          points: []
        }
      ],
      questions: [
        {
          id: '21-t01',
          rule: 'rel-who',
          text: 'She is the reporter ___ wrote this story.',
          thai: 'เธอคือนักข่าวที่เขียนเรื่องนี้',
          choices: ['who', 'which', 'what'],
          correct: 'who',
          why: 'เพราะ the reporter คือคน จึงใช้ who ส่วนสิ่งของใช้ which เช่น This is the website which has this story.'
        },
        {
          id: '21-t02',
          rule: 'rel-which',
          text: 'I want a smartwatch ___ is not expensive.',
          thai: 'ฉันอยากได้นาฬิกาอัจฉริยะที่ไม่แพง',
          choices: ['who', 'what', 'which'],
          correct: 'which',
          why: 'เพราะ a smartwatch คือสิ่งของ จึงใช้ which ส่วนคนใช้ who เช่น I want a doctor who is careful.'
        },
        {
          id: '21-t03',
          rule: 'rel-that',
          text: 'These are the photos ___ I took yesterday.',
          thai: 'เหล่านี้คือรูปที่ฉันถ่ายเมื่อวาน',
          choices: ['what', 'that', 'who'],
          correct: 'that',
          why: 'เพราะข้างหน้ามีคำนาม the photos ให้ขยาย จึงใช้ that ส่วน who ใช้กับคน และ what ใช้เมื่อไม่มีคำนามข้างหน้า เช่น This is what I saw yesterday.'
        },
        {
          id: '21-t04',
          rule: 'rel-verb',
          text: 'He is an engineer who ___ online.',
          thai: 'เขาเป็นวิศวกรที่ทำงานออนไลน์',
          choices: ['work', 'working', 'works'],
          correct: 'works',
          why: 'เพราะหลัง who เป็นกริยาทันที ให้ดูคำข้างหน้า ใครทำงาน an engineer คือคนเดียว จึงเติม s ถ้าหลายคนไม่เติม เช่น They are engineers who work online.'
        },
        {
          id: '21-t05',
          rule: 'rel-main',
          text: 'The devices that I use every day ___ old.',
          thai: 'อุปกรณ์ที่ฉันใช้ทุกวันเก่า',
          choices: ['are', 'is', 'be'],
          correct: 'are',
          why: 'เพราะแยก that I use every day ออกแล้วเหลือ The devices ... old คือหลายสิ่ง จึงใช้ are ถ้าสิ่งเดียวใช้ is เช่น The device that I use every day is old.'
        },
        {
          id: '21-t06',
          rule: 'rel-no-repeat',
          text: 'ประโยคไหนถูก',
          thai: 'หุ่นยนต์ที่ฉันเห็นใหญ่มาก',
          choices: ['The robot that I saw it was big.', 'The robot that I saw was big.', 'The robot that I saw it big.'],
          correct: 'The robot that I saw was big.',
          why: 'เพราะ that หมายถึงหุ่นยนต์แล้ว จึงไม่ใส่ it ซ้ำ และต้องมี was เป็นของประโยคหลัก ถ้าแยกเป็น 2 ประโยคจึงใส่ it เช่น I saw a robot. It was big.'
        },
        {
          id: '21-t07',
          rule: 'rel-no-repeat',
          text: 'The man who ___ this camera is my friend.',
          thai: 'ผู้ชายที่ประดิษฐ์กล้องนี้คือเพื่อนของฉัน',
          choices: ['he invented', 'invented', 'is invented'],
          correct: 'invented',
          why: 'เพราะ who หมายถึง The man แล้ว จึงไม่ใส่ he ซ้ำ และเขาเป็นผู้ประดิษฐ์เองจึงไม่ใช้ is ถ้าเอากล้องเป็นประธานใช้ was เช่น This camera was invented last year.'
        },
        {
          id: '21-t08',
          rule: 'pass-special',
          text: 'This drone was ___ by a small company.',
          thai: 'โดรนนี้ทำโดยบริษัทเล็ก ๆ',
          choices: ['make', 'makes', 'made'],
          correct: 'made',
          why: 'เพราะโดรนถูกทำ หลัง was จึงใช้ช่อง 3 คือ made ถ้าบริษัทเป็นประธานใช้ makes เช่น A small company makes this drone.'
        },
        {
          id: '21-t09',
          rule: 'since-for',
          text: 'I have used this camera ___ 2024.',
          thai: 'ฉันใช้กล้องตัวนี้ตั้งแต่ปี 2024',
          choices: ['since', 'for', 'at'],
          correct: 'since',
          why: 'เพราะ 2024 คือปีที่เริ่ม จึงใช้ since ถ้านับว่ากี่ปีใช้ for เช่น I have used this camera for 2 years.'
        },
        {
          id: '21-t10',
          rule: 'if-present',
          text: 'If the drone ___ slow, we will change the battery.',
          thai: 'ถ้าโดรนช้า พวกเราจะเปลี่ยนแบตเตอรี่',
          choices: ['will be', 'is', 'are'],
          correct: 'is',
          why: 'เพราะหลัง if ไม่ใส่ will และ the drone คือสิ่งเดียว จึงใช้ is ถ้าไม่มี if ใช้ will ได้ เช่น The drone will be slow.'
        }
      ]
    }
  ]
};
