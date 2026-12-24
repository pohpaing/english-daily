// เนื้อหาบทที่ 8 การเดินทางและเวลาทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[8] = {
  title: 'in / on / at',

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
        { word: 'train', meaning: 'รถไฟ' },
        { word: 'station', meaning: 'สถานี' },
        { word: 'airport', meaning: 'สนามบิน' },
        { word: 'hotel', meaning: 'โรงแรม' },
        { word: 'ticket', meaning: 'ตั๋ว' },
        { word: 'seat', meaning: 'ที่นั่ง' },
        { word: 'trip', meaning: 'การเดินทาง ทริป' },
        { word: 'leave', meaning: 'ออกเดินทาง ออกจาก' },
        { word: 'arrive', meaning: 'มาถึง' },
        { word: 'late', meaning: 'สาย ช้ากว่าเวลา' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'อยู่ในหรืออยู่บน',
          text: 'in กับ on บอกว่าของหรือคนอยู่ตรงไหน',
          pictures: [
            { file: 'pictures/in.svg', word: 'in', meaning: 'อยู่ข้างใน', alt: 'ไข่อยู่ข้างในกล่อง' },
            { file: 'pictures/on.svg', word: 'on', meaning: 'อยู่บนผิว', alt: 'ไข่วางอยู่บนกล่อง' }
          ],
          points: [
            '*in* คืออยู่ข้างใน เช่น *in* the shop (ในร้าน)',
            '*in* ใช้กับเมืองและประเทศด้วย เช่น *in* Phuket, *in* Japan',
            '*on* คืออยู่บนผิวของสิ่งนั้น เช่น *on* the screen (บนหน้าจอ)'
          ]
        }
      ],
      questions: [
        {
          id: '8-01',
          rule: 'place-in-on',
          text: 'ตั๋วอยู่ข้างในกระเป๋า: The ticket is ___ my bag.',
          thai: 'ตั๋วอยู่ในกระเป๋าของฉัน',
          choices: ['in', 'on'],
          correct: 'in',
          why: 'เพราะอยู่ข้างในใช้ in ถ้าวางอยู่บนกระเป๋าใช้ on เช่น The ticket is on my bag.',
          retry: {
            id: '8-01r',
            rule: 'place-in-on',
            text: 'ไข่อยู่ข้างในกล่อง: The eggs are ___ the box.',
            thai: 'ไข่อยู่ในกล่อง',
            choices: ['on', 'in'],
            correct: 'in',
            why: 'เพราะอยู่ข้างในใช้ in ถ้าวางอยู่บนกล่องใช้ on เช่น The eggs are on the box.'
          }
        },
        {
          id: '8-02',
          rule: 'place-in-on',
          text: 'โทรศัพท์วางอยู่บนที่นั่ง: My phone is ___ the seat.',
          thai: 'โทรศัพท์ของฉันอยู่บนที่นั่ง',
          choices: ['in', 'on'],
          correct: 'on',
          why: 'เพราะวางอยู่บนผิวใช้ on ถ้าอยู่ข้างในใช้ in เช่น My phone is in my bag.',
          retry: {
            id: '8-02r',
            rule: 'place-in-on',
            text: 'กระเป๋าวางอยู่บนกล่อง: The bag is ___ the box.',
            thai: 'กระเป๋าอยู่บนกล่อง',
            choices: ['on', 'in'],
            correct: 'on',
            why: 'เพราะวางอยู่บนผิวใช้ on ถ้าอยู่ข้างในใช้ in เช่น The bag is in the box.'
          }
        },
        {
          id: '8-03',
          rule: 'place-in-on',
          text: 'My sister works ___ Chiang Mai.',
          thai: 'พี่สาวหรือน้องสาวของฉันทำงานในเชียงใหม่',
          choices: ['in', 'on'],
          correct: 'in',
          why: 'เพราะ Chiang Mai เป็นเมือง ใช้ in ส่วน on ใช้กับของที่อยู่บนผิว เช่น My phone is on the box.',
          retry: {
            id: '8-03r',
            rule: 'place-in-on',
            text: 'The hotel is ___ Thailand.',
            thai: 'โรงแรมอยู่ในประเทศไทย',
            choices: ['on', 'in'],
            correct: 'in',
            why: 'เพราะ Thailand เป็นประเทศ ใช้ in ส่วน on ใช้กับของที่อยู่บนผิว เช่น The ticket is on the seat.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'at และการนั่งรถ',
          text: 'at ใช้บอกจุดหรือสถานที่ที่เราอยู่ เช่น ไปรอ ไปทำธุระ',
          points: [
            'เช่น *at* the station (ที่สถานี), *at* the market (ที่ตลาด), *at* home (ที่บ้าน)',
            'รถใหญ่ที่เดินขึ้นไปได้ ใช้ on เช่น *on* the bus, *on* the train',
            'รถเล็กที่ต้องก้มเข้าไปนั่ง ใช้ in เช่น *in* the car (ในรถยนต์)'
          ]
        }
      ],
      questions: [
        {
          id: '8-04',
          rule: 'place-at',
          text: 'She is ___ the airport.',
          thai: 'เธออยู่ที่สนามบิน',
          choices: ['at', 'on'],
          correct: 'at',
          why: 'เพราะบอกสถานที่ที่อยู่ ใช้ at ส่วน on ใช้เมื่ออยู่บนรถใหญ่ เช่น She is on the bus.',
          retry: {
            id: '8-04r',
            rule: 'place-at',
            text: 'My father is ___ home.',
            thai: 'พ่อของฉันอยู่ที่บ้าน',
            choices: ['in', 'at'],
            correct: 'at',
            why: 'เพราะ "ที่บ้าน" ใช้ at home เสมอ ส่วนชื่อเมืองใช้ in เช่น My father is in Bangkok.'
          }
        },
        {
          id: '8-05',
          rule: 'place-ride',
          text: 'I am ___ the bus.',
          thai: 'ฉันอยู่บนรถเมล์',
          choices: ['at', 'on'],
          correct: 'on',
          why: 'เพราะรถเมล์เป็นรถใหญ่ที่เดินขึ้นไปได้ ใช้ on ส่วนสถานที่ใช้ at เช่น I am at the station.',
          retry: {
            id: '8-05r',
            rule: 'place-ride',
            text: 'เขานั่งอยู่ข้างในรถยนต์: He is ___ the car.',
            thai: 'เขาอยู่ในรถยนต์',
            choices: ['on', 'in'],
            correct: 'in',
            why: 'เพราะรถยนต์เป็นรถเล็กที่ต้องก้มเข้าไปนั่ง ใช้ in ส่วนรถใหญ่ใช้ on เช่น He is on the train.'
          }
        }
      ]
    },

    {
      name: 'ชื่อเดือน',
      teach: [
        { heading: 'ชื่อเดือน 12 เดือน', text: 'กดที่คำเพื่อฟังเสียง ไม่ต้องจำให้หมดทีเดียว ตัวแรกเขียนตัวใหญ่เสมอ', points: [] }
      ],
      vocab: [
        { word: 'January', meaning: 'เดือนมกราคม' },
        { word: 'February', meaning: 'เดือนกุมภาพันธ์' },
        { word: 'March', meaning: 'เดือนมีนาคม' },
        { word: 'April', meaning: 'เดือนเมษายน' },
        { word: 'May', meaning: 'เดือนพฤษภาคม' },
        { word: 'June', meaning: 'เดือนมิถุนายน' },
        { word: 'July', meaning: 'เดือนกรกฎาคม' },
        { word: 'August', meaning: 'เดือนสิงหาคม' },
        { word: 'September', meaning: 'เดือนกันยายน' },
        { word: 'October', meaning: 'เดือนตุลาคม' },
        { word: 'November', meaning: 'เดือนพฤศจิกายน' },
        { word: 'December', meaning: 'เดือนธันวาคม' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'บอกเวลา',
          text: 'จำจากเล็กไปใหญ่ เวลาบนนาฬิกาใช้ at วันใช้ on เดือนและปีใช้ in',
          points: [
            "*at* 10 o'clock (10 นาฬิกา) และ *at* night (ตอนกลางคืน)",
            '*on* Wednesday (วันพุธ)',
            '*in* March (เดือนมีนาคม), *in* 2026 และ *in* the morning (ตอนเช้า), *in* the evening (ตอนเย็น)'
          ]
        }
      ],
      vocab: [
        { word: 'Monday', meaning: 'วันจันทร์' },
        { word: 'Tuesday', meaning: 'วันอังคาร' },
        { word: 'Wednesday', meaning: 'วันพุธ' },
        { word: 'Thursday', meaning: 'วันพฤหัสบดี' },
        { word: 'Friday', meaning: 'วันศุกร์' },
        { word: 'Saturday', meaning: 'วันเสาร์' },
        { word: 'Sunday', meaning: 'วันอาทิตย์' }
      ],
      questions: [
        {
          id: '8-06',
          rule: 'time-prep',
          text: "The train leaves ___ 8 o'clock.",
          thai: 'รถไฟออก 8 นาฬิกา',
          choices: ['at', 'on'],
          correct: 'at',
          why: 'เพราะเวลาบนนาฬิกาใช้ at ถ้าบอกวันใช้ on เช่น The train leaves on Monday.',
          retry: {
            id: '8-06r',
            rule: 'time-prep',
            text: "The bus arrives ___ 6 o'clock.",
            thai: 'รถเมล์มาถึง 6 นาฬิกา',
            choices: ['in', 'at'],
            correct: 'at',
            why: 'เพราะเวลาบนนาฬิกาใช้ at ถ้าบอกเดือนใช้ in เช่น The bus arrives in July.'
          }
        },
        {
          id: '8-07',
          rule: 'time-prep',
          text: 'We leave ___ Monday.',
          thai: 'พวกเราออกเดินทางวันจันทร์',
          choices: ['in', 'on'],
          correct: 'on',
          why: 'เพราะวันใช้ on ถ้าบอกเดือนหรือปีใช้ in เช่น We leave in July.',
          retry: {
            id: '8-07r',
            rule: 'time-prep',
            text: 'I arrive ___ Sunday.',
            thai: 'ฉันมาถึงวันอาทิตย์',
            choices: ['on', 'at'],
            correct: 'on',
            why: "เพราะวันใช้ on ถ้าบอกเวลาบนนาฬิกาใช้ at เช่น I arrive at 9 o'clock."
          }
        },
        {
          id: '8-08',
          rule: 'time-prep',
          text: 'Our trip is ___ July.',
          thai: 'ทริปของเราอยู่ในเดือนกรกฎาคม',
          choices: ['in', 'at'],
          correct: 'in',
          why: 'เพราะ July เป็นเดือน ใช้ in ถ้าบอกวันใช้ on เช่น Our trip is on Friday.',
          retry: {
            id: '8-08r',
            rule: 'time-prep',
            text: 'My trip is ___ 2027.',
            thai: 'ทริปของฉันอยู่ในปี 2027',
            choices: ['on', 'in'],
            correct: 'in',
            why: 'เพราะ 2027 เป็นปี ใช้ in ถ้าบอกวันใช้ on เช่น My trip is on Saturday.'
          }
        },
        {
          id: '8-09',
          rule: 'time-prep',
          text: 'I read the news ___ the morning.',
          thai: 'ฉันอ่านข่าวตอนเช้า',
          choices: ['in', 'at'],
          correct: 'in',
          why: 'เพราะตอนเช้าใช้ in the morning แต่ตอนกลางคืนใช้ at เช่น I read the news at night.',
          retry: {
            id: '8-09r',
            rule: 'time-prep',
            text: 'They work ___ night.',
            thai: 'พวกเขาทำงานตอนกลางคืน',
            choices: ['in', 'at'],
            correct: 'at',
            why: 'เพราะตอนกลางคืนใช้ at night แต่ตอนเช้าใช้ in เช่น They work in the morning.'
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
      passage: `My mother and I are at the station in Chiang Mai. It is Friday. Our train leaves at 6 o'clock in the evening and arrives in Bangkok on Saturday. Our tickets are on my phone, and the water is in my bag. My brother works in Bangkok, but he can't call now. He is on the bus.`,
      passageThai: `แม่กับฉันอยู่ที่สถานีในเชียงใหม่ วันนี้วันศุกร์ รถไฟของเราออก 6 โมงเย็น และถึงกรุงเทพวันเสาร์ ตั๋วของเราอยู่ในโทรศัพท์ของฉัน ส่วนน้ำอยู่ในกระเป๋า พี่ชายหรือน้องชายของฉันทำงานในกรุงเทพ แต่ตอนนี้เขาโทรไม่ได้ เขาอยู่บนรถเมล์`,
      questions: [
        {
          id: '8-10',
          rule: 'read-detail',
          text: 'ตั๋วอยู่ที่ไหน',
          choices: ['ในโทรศัพท์', 'ในกระเป๋า'],
          correct: 'ในโทรศัพท์',
          why: 'เพราะในเรื่องบอกว่า Our tickets are on my phone ส่วนของที่อยู่ในกระเป๋าคือน้ำ: the water is in my bag',
          retry: {
            id: '8-10r',
            rule: 'read-detail',
            text: 'ตอนนี้พี่ชายหรือน้องชายอยู่ที่ไหน',
            choices: ['ที่สถานี', 'บนรถเมล์'],
            correct: 'บนรถเมล์',
            why: 'เพราะในเรื่องบอกว่า He is on the bus. ส่วนคนที่อยู่ที่สถานีคือแม่กับฉัน'
          }
        },
        {
          id: '8-11',
          rule: 'read-detail',
          text: 'รถไฟถึงกรุงเทพวันไหน',
          choices: ['วันศุกร์', 'วันเสาร์'],
          correct: 'วันเสาร์',
          why: 'เพราะในเรื่องบอกว่า arrives in Bangkok on Saturday ส่วนวันศุกร์คือวันที่รถไฟออก',
          retry: {
            id: '8-11r',
            rule: 'read-detail',
            text: 'รถไฟออกตอนไหน',
            choices: ['ตอนเช้า', 'ตอนเย็น'],
            correct: 'ตอนเย็น',
            why: "เพราะในเรื่องบอกว่า at 6 o'clock in the evening ถ้าเป็นตอนเช้าจะเป็น in the morning"
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังคำที่อยู่หลัง in, on, at',
          points: []
        }
      ],
      questions: [
        {
          id: '8-12',
          rule: 'listen-time',
          text: 'รถเมล์ออกกี่นาฬิกา',
          say: "The bus leaves at 7 o'clock.",
          thai: 'รถเมล์ออก 7 นาฬิกา',
          choices: ['7 นาฬิกา', '11 นาฬิกา'],
          correct: '7 นาฬิกา',
          why: "เพราะประโยคคือ The bus leaves at 7 o'clock. ได้ยิน seven คือ 7 ส่วน 11 คือ eleven เสียงท้ายคล้ายกัน ให้ฟังเสียงต้นคำ",
          retry: {
            id: '8-12r',
            rule: 'listen-time',
            text: 'พวกเขามาถึงวันไหน',
            say: 'They arrive on Tuesday.',
            thai: 'พวกเขามาถึงวันอังคาร',
            choices: ['วันอังคาร', 'วันพฤหัสบดี'],
            correct: 'วันอังคาร',
            why: 'เพราะประโยคคือ They arrive on Tuesday. ส่วนวันพฤหัสบดีคือ Thursday ให้ฟังเสียงต้นคำ'
          }
        },
        {
          id: '8-13',
          rule: 'listen-place',
          text: 'ตั๋วอยู่ตรงไหน',
          say: 'Your ticket is on the seat.',
          thai: 'ตั๋วของคุณอยู่บนที่นั่ง',
          choices: ['บนที่นั่ง', 'ในกระเป๋า'],
          correct: 'บนที่นั่ง',
          why: 'เพราะประโยคคือ Your ticket is on the seat. ถ้าอยู่ในกระเป๋าจะเป็น Your ticket is in the bag.',
          retry: {
            id: '8-13r',
            rule: 'listen-place',
            text: 'เธออยู่ที่ไหน',
            say: 'She is at the airport.',
            thai: 'เธออยู่ที่สนามบิน',
            choices: ['ที่โรงแรม', 'ที่สนามบิน'],
            correct: 'ที่สนามบิน',
            why: 'เพราะประโยคคือ She is at the airport. ถ้าอยู่ที่โรงแรมจะเป็น She is at the hotel.'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 7, 6 และ 5',
          points: []
        }
      ],
      questions: [
        {
          id: '8-t01',
          rule: 'place-in-on',
          text: 'My brother works ___ Bangkok.',
          thai: 'พี่ชายหรือน้องชายของฉันทำงานในกรุงเทพ',
          choices: ['in', 'on', 'at'],
          correct: 'in',
          why: 'เพราะ Bangkok เป็นเมือง ใช้ in ส่วนจุดหรือสถานที่ใช้ at เช่น My brother is at the station.'
        },
        {
          id: '8-t02',
          rule: 'place-in-on',
          text: 'ตั๋ววางอยู่บนกล่อง: The ticket is ___ the box.',
          thai: 'ตั๋วอยู่บนกล่อง',
          choices: ['in', 'on', 'at'],
          correct: 'on',
          why: 'เพราะวางอยู่บนผิวใช้ on ถ้าอยู่ข้างในใช้ in เช่น The ticket is in the box.'
        },
        {
          id: '8-t03',
          rule: 'place-at',
          text: 'We are ___ home today.',
          thai: 'วันนี้พวกเราอยู่ที่บ้าน',
          choices: ['in', 'on', 'at'],
          correct: 'at',
          why: 'เพราะ "ที่บ้าน" ใช้ at home เสมอ ส่วนชื่อเมืองใช้ in เช่น We are in Chiang Mai today.'
        },
        {
          id: '8-t04',
          rule: 'place-ride',
          text: "She can't call now. She is ___ the train.",
          thai: 'ตอนนี้เธอโทรไม่ได้ เธออยู่บนรถไฟ',
          choices: ['on', 'at', 'to'],
          correct: 'on',
          why: 'เพราะรถไฟเป็นรถใหญ่ที่เดินขึ้นไปได้ ใช้ on ส่วนรถยนต์ใช้ in เช่น She is in the car.'
        },
        {
          id: '8-t05',
          rule: 'time-prep',
          text: "The bus arrives ___ 9 o'clock.",
          thai: 'รถเมล์มาถึง 9 นาฬิกา',
          choices: ['in', 'on', 'at'],
          correct: 'at',
          why: 'เพราะเวลาบนนาฬิกาใช้ at ถ้าบอกวันใช้ on เช่น The bus arrives on Friday.'
        },
        {
          id: '8-t06',
          rule: 'time-prep',
          text: 'My sister leaves ___ Saturday.',
          thai: 'พี่สาวหรือน้องสาวของฉันออกเดินทางวันเสาร์',
          choices: ['in', 'on', 'at'],
          correct: 'on',
          why: 'เพราะวันใช้ on ถ้าบอกเดือนใช้ in เช่น My sister leaves in July.'
        },
        {
          id: '8-t07',
          rule: 'time-prep',
          text: 'The hotel is busy ___ December.',
          thai: 'โรงแรมคนเยอะในเดือนธันวาคม',
          choices: ['in', 'on', 'at'],
          correct: 'in',
          why: 'เพราะ December เป็นเดือน ใช้ in ถ้าบอกวันใช้ on เช่น The hotel is busy on Sunday.'
        },
        {
          id: '8-t08',
          rule: 'can-base',
          text: 'My mother can ___ the tickets.',
          thai: 'แม่ของฉันซื้อตั๋วได้',
          choices: ['buy', 'buys', 'buying'],
          correct: 'buy',
          why: 'เพราะหลัง can กริยาเป็นรูปเดิม ถ้าไม่มี can จึงเติม s เช่น My mother buys the tickets.'
        },
        {
          id: '8-t09',
          rule: 'ask-be',
          text: '___ the train late?',
          thai: 'รถไฟมาช้าไหม',
          choices: ['Is', 'Are', 'Does'],
          correct: 'Is',
          why: "เพราะประโยคนี้ไม่มีกริยาหลัก late แค่บอกว่าเป็นอย่างไร จึงใช้ Is ถ้ามีกริยาหลักใช้ Does เช่น Does the train leave at 8 o'clock?"
        },
        {
          id: '8-t10',
          rule: 'dont-doesnt',
          text: 'The bus ___ arrive on Sunday.',
          thai: 'รถเมล์ไม่มาถึงวันอาทิตย์',
          choices: ["don't", "doesn't", 'is not'],
          correct: "doesn't",
          why: "เพราะ The bus คือสิ่งเดียว และ arrive เป็นกริยาหลัก จึงใช้ doesn't ถ้ามีหลายคันใช้ don't เช่น The buses don't arrive on Sunday."
        }
      ]
    }
  ]
};
