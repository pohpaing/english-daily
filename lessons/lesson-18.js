// เนื้อหาบทที่ 18 เรื่องทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[18] = {
  title: 'คำเชื่อม and, because, if',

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
        { word: 'electric', meaning: 'ที่ใช้ไฟฟ้า เช่น electric car รถไฟฟ้า' },
        { word: 'electricity', meaning: 'ไฟฟ้า' },
        { word: 'energy', meaning: 'พลังงาน' },
        { word: 'petrol', meaning: 'น้ำมันรถ (อเมริกาเรียก gas)' },
        { word: 'sun', meaning: 'ดวงอาทิตย์ แสงแดด' },
        { word: 'solar panel', meaning: 'แผงโซลาร์' },
        { word: 'roof', meaning: 'หลังคา' },
        { word: 'charge', meaning: 'ชาร์จไฟ' },
        { word: 'far', meaning: 'ไกล' },
        { word: 'quiet', meaning: 'เงียบ' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'and, but, or',
          text: 'คำเชื่อมต่อคำหรือประโยคเข้าด้วยกัน ดูว่าสองส่วนเกี่ยวกันอย่างไร',
          points: [
            'and ไปทางเดียวกัน: The sun is free *and* clean. (แสงแดดฟรีและสะอาด)',
            'but ขัดกัน: The hotel is new, *but* it is cheap. (โรงแรมใหม่ แต่ราคาถูก)',
            'or ให้เลือก: Is it hot *or* cold? (มันร้อนหรือเย็น)'
          ]
        }
      ],
      vocab: [
        { word: 'and', meaning: 'และ' },
        { word: 'but', meaning: 'แต่' },
        { word: 'or', meaning: 'หรือ' },
        { word: 'by train', meaning: 'โดยรถไฟ (by บอกว่าเดินทางด้วยอะไร)' }
      ],
      questions: [
        {
          id: '18-01',
          rule: 'conj-and-but',
          text: 'The car is small, ___ it is fast.',
          thai: 'รถคันนี้เล็ก แต่วิ่งเร็ว',
          choices: ['or', 'but'],
          correct: 'but',
          why: 'เพราะเล็กกับเร็วเป็นเรื่องที่ขัดกัน จึงใช้ but ส่วน or ใช้ให้เลือก เช่น Is the car small or big?',
          retry: {
            id: '18-01r',
            rule: 'conj-and-but',
            text: 'I charge my phone ___ my computer at night.',
            thai: 'ฉันชาร์จโทรศัพท์และคอมพิวเตอร์ตอนกลางคืน',
            choices: ['and', 'but'],
            correct: 'and',
            why: 'เพราะชาร์จทั้งสองอย่าง จึงใช้ and ส่วน but ใช้เมื่อขัดกัน เช่น My phone is old, but it is fast.'
          }
        },
        {
          id: '18-02',
          rule: 'conj-or',
          text: 'Do you go by train ___ by bus?',
          thai: 'คุณไปด้วยรถไฟหรือรถเมล์',
          choices: ['or', 'but'],
          correct: 'or',
          why: 'เพราะถามให้เลือก จึงใช้ or ส่วน but ใช้เมื่อขัดกัน เช่น The train is fast, but it is full.',
          retry: {
            id: '18-02r',
            rule: 'conj-or',
            text: 'Is it Monday ___ Tuesday today?',
            thai: 'วันนี้วันจันทร์หรือวันอังคาร',
            choices: ['but', 'or'],
            correct: 'or',
            why: 'เพราะถามให้เลือก จึงใช้ or ส่วน but ใช้เมื่อขัดกัน เช่น It is Monday, but the shop is closed.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'because และ so',
          text: 'ดูว่าข้างหลังคำเชื่อมเป็นเหตุหรือผล',
          points: [
            'because ตามด้วยเหตุ: I drink water *because* it is hot. (ฉันดื่มน้ำเพราะอากาศร้อน)',
            'so ตามด้วยผล: It is hot, *so* I drink water. (อากาศร้อน ฉันจึงดื่มน้ำ)'
          ],
          form: [
            'ผล + because + เหตุ',
            'เหตุ, so + ผล'
          ]
        }
      ],
      vocab: [
        { word: 'because', meaning: 'เพราะ' },
        { word: 'so', meaning: 'จึง ดังนั้น' }
      ],
      questions: [
        {
          id: '18-03',
          rule: 'conj-because',
          text: 'I bought an electric car ___ petrol is expensive.',
          thai: 'ฉันซื้อรถไฟฟ้าเพราะน้ำมันแพง',
          choices: ['because', 'so'],
          correct: 'because',
          why: 'เพราะน้ำมันแพงเป็นเหตุที่ซื้อ ข้างหน้าเหตุใช้ because ถ้าเอาผลไว้ข้างหลังใช้ so เช่น Petrol is expensive, so I bought an electric car.',
          retry: {
            id: '18-03r',
            rule: 'conj-because',
            text: 'He is tired ___ he worked last night.',
            thai: 'เขาเหนื่อยเพราะเมื่อคืนเขาทำงาน',
            choices: ['so', 'because'],
            correct: 'because',
            why: 'เพราะการทำงานเมื่อคืนเป็นเหตุที่เหนื่อย ข้างหน้าเหตุใช้ because ถ้าเอาผลไว้ข้างหลังใช้ so เช่น He worked last night, so he is tired.'
          }
        },
        {
          id: '18-04',
          rule: 'conj-so',
          text: 'The battery is low, ___ I must charge it.',
          thai: 'แบตเตอรี่เหลือน้อย ฉันจึงต้องชาร์จ',
          choices: ['because', 'so'],
          correct: 'so',
          why: 'เพราะการต้องชาร์จเป็นผล ข้างหน้าผลใช้ so ถ้าเอาเหตุไว้ข้างหลังใช้ because เช่น I must charge it because the battery is low.',
          retry: {
            id: '18-04r',
            rule: 'conj-so',
            text: 'The bus was late, ___ I walked home.',
            thai: 'รถเมล์มาช้า ฉันจึงเดินกลับบ้าน',
            choices: ['so', 'because'],
            correct: 'so',
            why: 'เพราะการเดินกลับบ้านเป็นผล ข้างหน้าผลใช้ so ถ้าเอาเหตุไว้ข้างหลังใช้ because เช่น I walked home because the bus was late.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'although และใช้คำเชื่อมคำเดียว',
          text: 'although แปลว่า "ถึงแม้" ใช้เมื่อผลไม่เป็นอย่างที่คิด',
          points: [
            '*Although* it was cold, we played football. (ถึงแม้อากาศจะหนาว พวกเราก็เล่นฟุตบอล)',
            'ภาษาไทยพูด "ถึงแม้...แต่..." และ "เพราะ...จึง..." เป็นคู่',
            'กฎจำง่าย: ภาษาอังกฤษใช้คำเดียวพอ มี although แล้วไม่ใส่ but มี because แล้วไม่ใส่ so'
          ],
          form: [
            'Although + เรื่องที่ขัดกัน, ผลที่เกิดขึ้น'
          ]
        }
      ],
      vocab: [
        { word: 'although', meaning: 'ถึงแม้' }
      ],
      questions: [
        {
          id: '18-05',
          rule: 'conj-although',
          text: '___ he was sick, he went to work.',
          thai: 'ถึงแม้เขาจะป่วย เขาก็ไปทำงาน',
          choices: ['Because', 'Although'],
          correct: 'Although',
          why: 'เพราะคนป่วยมักไม่ไปทำงาน แต่เขาไป ผลไม่เป็นอย่างที่คิดจึงใช้ Although ถ้าเป็นเหตุและผลกันใช้ Because เช่น Because he was sick, he stayed home.',
          retry: {
            id: '18-05r',
            rule: 'conj-although',
            text: '___ the hotel was bad, we slept well.',
            thai: 'ถึงแม้โรงแรมจะแย่ พวกเราก็หลับสบาย',
            choices: ['Although', 'Because'],
            correct: 'Although',
            why: 'เพราะโรงแรมแย่มักนอนไม่หลับ แต่เราหลับดี ผลไม่เป็นอย่างที่คิดจึงใช้ Although ถ้าเป็นเหตุและผลกันใช้ Because เช่น Because the hotel was quiet, we slept well.'
          }
        },
        {
          id: '18-06',
          rule: 'conj-one',
          text: 'Although the car is old, ___.',
          thai: 'ถึงแม้รถจะเก่า แต่มันก็เร็ว',
          choices: ['but it is fast', 'it is fast'],
          correct: 'it is fast',
          why: 'เพราะมี Although แล้วจึงไม่ใส่ but อีก ถ้าจะใช้ but ไม่ต้องมี Although เช่น The car is old, but it is fast.',
          retry: {
            id: '18-06r',
            rule: 'conj-one',
            text: 'Because it rained, ___.',
            thai: 'เพราะฝนตก พวกเราจึงอยู่บ้าน',
            choices: ['we stayed home', 'so we stayed home'],
            correct: 'we stayed home',
            why: 'เพราะมี Because แล้วจึงไม่ใส่ so อีก ถ้าจะใช้ so ไม่ต้องมี Because เช่น It rained, so we stayed home.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'เลือก if หรือ when',
          text: 'if แปลว่า "ถ้า" ใช้กับเรื่องที่อาจเกิดหรือไม่เกิดก็ได้ ส่วน when แปลว่า "เมื่อ ตอนที่" ใช้กับเรื่องที่เกิดแน่ หรือเกิดไปแล้ว',
          points: [
            '*If* she calls, I will help. (เธออาจไม่โทรมาก็ได้)',
            '*When* she calls, I will help. (รู้ว่าเธอโทรมาแน่ แค่รอเวลา)',
            '*When* I was a child, I walked to school. (เกิดขึ้นแล้ว)',
            'ในบทนี้จะเจอ stay *home* แปลว่า อยู่บ้าน เหมือน stay *at home* ใช้ได้ทั้งคู่'
          ]
        },
        {
          heading: 'เคล็ดลับ: ถามตัวเองว่า "ไม่เกิดได้ไหม"',
          text: 'ไม่เกิดก็ได้ใช้ if ส่วนเกิดแน่หรือเกิดแล้วใช้ when',
          points: [
            'ระวังคำว่า "ถ้า" ในภาษาไทย เราพูดว่า "ถ้าถึงบ้านแล้วโทรมานะ" ทั้งที่ถึงบ้านแน่ อังกฤษจึงใช้ *When* you arrive home, call me.',
            'เรื่องที่เป็นแบบนั้นทุกครั้ง ใช้ได้ทั้งคู่ เช่น *If* หรือ *When* it is hot, I drink water.'
          ]
        }
      ],
      vocab: [
        { word: 'if', meaning: 'ถ้า' },
        { word: 'when', meaning: 'เมื่อ ตอนที่' }
      ],
      questions: [
        {
          id: '18-07',
          rule: 'if-when',
          text: 'พรุ่งนี้ฝนอาจตกหรือไม่ตกก็ได้: ___ it rains, we will stay home.',
          thai: 'ถ้าฝนตก พวกเราจะอยู่บ้าน',
          choices: ['When', 'If'],
          correct: 'If',
          why: 'เพราะฝนอาจไม่ตกก็ได้ ยังไม่แน่จึงใช้ If ส่วน When ใช้เมื่อเกิดแน่หรือเกิดแล้ว เช่น When it rained yesterday, we stayed home.',
          retry: {
            id: '18-07r',
            rule: 'if-when',
            text: 'ร้านนี้อาจปิดก็ได้: ___ the shop is closed, I will go to the market.',
            thai: 'ถ้าร้านปิด ฉันจะไปตลาด',
            choices: ['If', 'When'],
            correct: 'If',
            why: 'เพราะร้านอาจไม่ปิดก็ได้ ยังไม่แน่จึงใช้ If ส่วน When ใช้เมื่อเกิดแน่หรือเกิดแล้ว เช่น When the shop closed last night, I went home.'
          }
        },
        {
          id: '18-08',
          rule: 'if-when',
          text: '___ I arrived home last night, I charged my car.',
          thai: 'เมื่อคืนตอนที่ฉันถึงบ้าน ฉันชาร์จรถ',
          choices: ['If', 'When'],
          correct: 'When',
          why: 'เพราะเมื่อคืนฉันถึงบ้านแล้วจริง ๆ จึงใช้ When ส่วน If ใช้กับเรื่องที่อาจไม่เกิด เช่น If I arrive late, I will call you.',
          retry: {
            id: '18-08r',
            rule: 'if-when',
            text: 'แม่กำลังเดินทางมา ถึงแน่: ___ my mother arrives, we will eat.',
            thai: 'เมื่อแม่มาถึง พวกเราจะกินข้าว',
            choices: ['When', 'If'],
            correct: 'When',
            why: 'เพราะแม่ถึงแน่ แค่รอเวลา จึงใช้ When ส่วน If ใช้กับเรื่องที่อาจไม่เกิด เช่น If my mother calls, I will tell you.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 5',
      teach: [
        {
          heading: 'หลัง if และ when ไม่ใส่ will',
          text: 'ประโยคแบบนี้มี 2 ส่วน คือส่วนที่มี if หรือ when กับส่วนที่บอกผล ถ้าพูดถึงอนาคต ให้ใส่ will ในส่วนที่บอกผลเท่านั้น',
          points: [
            'If he *comes*, we *will go*. (ถ้าเขามา พวกเราจะไป)',
            'When he *comes*, we *will go*. (เมื่อเขามา พวกเราจะไป)',
            'กริยาหลัง if, when ใช้แบบปัจจุบัน จึงยังต้องเติม s ตามประธาน'
          ],
          form: [
            'If, When + ประธาน + V1, ประธาน + will + V1'
          ]
        },
        {
          heading: 'สลับที่ได้ และจุดที่ต้องระวัง',
          text: 'เอาส่วนไหนขึ้นก่อนก็ได้ ความหมายเหมือนเดิม',
          points: [
            'if, when ขึ้นก่อน ใส่จุลภาคคั่น: *If* he comes, we will go.',
            'if, when อยู่กลาง ไม่ต้องใส่: We will go *if* he comes.',
            'when ที่เป็นคำถาม "เมื่อไร" เป็นอีกคำหนึ่ง ใส่ will ได้ เช่น *When will* he come?'
          ]
        }
      ],
      questions: [
        {
          id: '18-09',
          rule: 'if-present',
          text: 'If it ___ hot tomorrow, I will stay home.',
          thai: 'ถ้าพรุ่งนี้อากาศร้อน ฉันจะอยู่บ้าน',
          choices: ['will be', 'is'],
          correct: 'is',
          why: 'เพราะหลัง if ไม่ใส่ will แม้พูดถึงพรุ่งนี้ will อยู่ในส่วนที่บอกผลแล้วคือ I will stay home ถ้าไม่มี if ใช้ will ได้ เช่น It will be hot tomorrow.',
          retry: {
            id: '18-09r',
            rule: 'if-present',
            text: 'If the battery ___ low, I will charge it.',
            thai: 'ถ้าแบตเตอรี่เหลือน้อย ฉันจะชาร์จ',
            choices: ['is', 'will be'],
            correct: 'is',
            why: 'เพราะหลัง if ไม่ใส่ will ส่วน will อยู่ในส่วนที่บอกผลแล้วคือ I will charge it ถ้าไม่มี if ใช้ will ได้ เช่น The battery will be low tonight.'
          }
        },
        {
          id: '18-10',
          rule: 'if-present',
          text: 'When the train ___, I will call you.',
          thai: 'เมื่อรถไฟมาถึง ฉันจะโทรหาคุณ',
          choices: ['arrives', 'will arrive'],
          correct: 'arrives',
          why: 'เพราะหลัง when ที่แปลว่า "เมื่อ" ไม่ใส่ will เหมือน if และ the train คือสิ่งเดียวจึงเติม s ถ้าไม่มี when ใช้ will ได้ เช่น The train will arrive at six.',
          retry: {
            id: '18-10r',
            rule: 'if-present',
            text: 'I will cook when he ___ home.',
            thai: 'ฉันจะทำอาหารเมื่อเขากลับถึงบ้าน',
            choices: ['will come', 'comes'],
            correct: 'comes',
            why: 'เพราะหลัง when ที่แปลว่า "เมื่อ" ไม่ใส่ will เหมือน if แม้ when อยู่กลางประโยค ถ้าไม่มี when ใช้ will ได้ เช่น He will come home tonight.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องรถไฟฟ้าของพ่อ',
          text: 'อ่านแล้วสังเกตคำเชื่อม จะรู้ว่าอะไรเป็นเหตุ อะไรเป็นผล (sunny แปลว่า มีแดด)',
          points: []
        }
      ],
      passage: `My father bought an electric car last year because petrol is expensive. The car was not cheap, but it is quiet and fast.
There are solar panels on our roof, so he charges the car at home when it is sunny. If he goes far, he must charge the car at a station.
Although he must wait 30 minutes there, he likes his car.`,
      passageThai: `ปีที่แล้วพ่อของฉันซื้อรถไฟฟ้าเพราะน้ำมันแพง รถราคาไม่ถูก แต่เงียบและเร็ว
บนหลังคาบ้านเรามีแผงโซลาร์ พ่อจึงชาร์จรถที่บ้านตอนที่มีแดด ถ้าพ่อไปไกล ต้องชาร์จรถที่สถานี
ถึงแม้จะต้องรอที่นั่น 30 นาที พ่อก็ชอบรถของเขา`,
      questions: [
        {
          id: '18-11',
          rule: 'read-detail',
          text: 'ทำไมพ่อซื้อรถไฟฟ้า',
          choices: ['เพราะน้ำมันแพง', 'เพราะรถราคาถูก'],
          correct: 'เพราะน้ำมันแพง',
          why: 'เพราะในเรื่องบอกว่า because petrol is expensive ส่วนราคารถ เรื่องบอกว่า The car was not cheap',
          retry: {
            id: '18-11r',
            rule: 'read-detail',
            text: 'รถของพ่อเป็นอย่างไร',
            choices: ['ถูกและเร็ว', 'ไม่ถูก แต่เงียบ'],
            correct: 'ไม่ถูก แต่เงียบ',
            why: 'เพราะในเรื่องบอกว่า The car was not cheap, but it is quiet and fast. ต้องอ่านทั้งก่อนและหลัง but'
          }
        },
        {
          id: '18-12',
          rule: 'read-detail',
          text: 'ถ้าพ่อไปไกล พ่อชาร์จรถที่ไหน',
          choices: ['ที่บ้าน', 'ที่สถานี'],
          correct: 'ที่สถานี',
          why: 'เพราะในเรื่องบอกว่า If he goes far, he must charge the car at a station. ส่วนที่บ้านใช้ตอนที่มีแดด',
          retry: {
            id: '18-12r',
            rule: 'read-detail',
            text: 'พ่อต้องรอที่สถานีนานเท่าไร',
            choices: ['30 นาที', '13 นาที'],
            correct: '30 นาที',
            why: 'เพราะในเรื่องบอกว่า he must wait 30 minutes there และถึงแม้ต้องรอ พ่อก็ชอบรถของเขา'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ หลัง because คือเหตุผล ส่วนหลัง but มักเป็นสิ่งที่คนพูดอยากบอกจริง ๆ',
          points: []
        }
      ],
      questions: [
        {
          id: '18-13',
          rule: 'listen-reason',
          text: 'ทำไมฉันอยู่บ้าน',
          say: 'I stayed home because I was sick.',
          thai: 'ฉันอยู่บ้านเพราะฉันป่วย',
          choices: ['เพราะป่วย', 'เพราะฝนตก'],
          correct: 'เพราะป่วย',
          why: 'เพราะประโยคคือ I stayed home because I was sick. หลัง because คือ I was sick ถ้าฝนตกจะเป็น because it rained',
          retry: {
            id: '18-13r',
            rule: 'listen-reason',
            text: 'ทำไมเธอเดิน',
            say: 'She walked because the bus was full.',
            thai: 'เธอเดินเพราะรถเมล์เต็ม',
            choices: ['เพราะรถเมล์มาช้า', 'เพราะรถเมล์เต็ม'],
            correct: 'เพราะรถเมล์เต็ม',
            why: 'เพราะประโยคคือ She walked because the bus was full. หลัง because คือ the bus was full ถ้ามาช้าจะเป็น because the bus was late'
          }
        },
        {
          id: '18-14',
          rule: 'listen-but',
          text: 'ฉันจะซื้อรถคันนี้ไหม',
          say: "The car is good, but I won't buy it.",
          thai: 'รถคันนี้ดี แต่ฉันจะไม่ซื้อ',
          choices: ['ซื้อ', 'ไม่ซื้อ'],
          correct: 'ไม่ซื้อ',
          why: "เพราะประโยคคือ The car is good, but I won't buy it. หลัง but บอกว่า I won't buy it ถ้าจะซื้อมักเป็น The car is good, so I will buy it.",
          retry: {
            id: '18-14r',
            rule: 'listen-but',
            text: 'พวกเราจะพักที่โรงแรมนี้ไหม',
            say: 'The hotel is far, but we will stay there.',
            thai: 'โรงแรมอยู่ไกล แต่พวกเราจะพักที่นั่น',
            choices: ['พัก', 'ไม่พัก'],
            correct: 'พัก',
            why: "เพราะประโยคคือ The hotel is far, but we will stay there. หลัง but บอกว่า we will stay there ถ้าไม่พักมักเป็น The hotel is far, so we won't stay there."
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 17, 16 และ 15',
          points: []
        }
      ],
      questions: [
        {
          id: '18-t01',
          rule: 'conj-and-but',
          text: 'The train is fast, ___ it is expensive.',
          thai: 'รถไฟเร็ว แต่แพง',
          choices: ['but', 'or', 'if'],
          correct: 'but',
          why: 'เพราะเร็วเป็นข้อดี แต่แพงเป็นข้อเสีย ขัดกันจึงใช้ but ถ้าไปทางเดียวกันใช้ and เช่น The train is fast and clean.'
        },
        {
          id: '18-t02',
          rule: 'if-when',
          text: 'รถเมล์ออกจากสถานีแล้ว ถึงแน่: ___ the bus arrives, I will help you.',
          thai: 'เมื่อรถเมล์มาถึง ฉันจะช่วยคุณ',
          choices: ['When', 'If', 'Or'],
          correct: 'When',
          why: 'เพราะรถเมล์ถึงแน่ แค่รอเวลา จึงใช้ When ส่วน If ใช้กับเรื่องที่อาจไม่เกิด เช่น If the bus is full, I will walk.'
        },
        {
          id: '18-t03',
          rule: 'conj-because',
          text: 'The room is hot ___ the sun is strong today.',
          thai: 'ห้องร้อนเพราะวันนี้แดดแรง',
          choices: ['so', 'or', 'because'],
          correct: 'because',
          why: 'เพราะแดดแรงเป็นเหตุที่ห้องร้อน ข้างหน้าเหตุใช้ because ถ้าเอาผลไว้ข้างหลังใช้ so เช่น The sun is strong today, so the room is hot.'
        },
        {
          id: '18-t04',
          rule: 'conj-so',
          text: 'Electricity is expensive, ___ we must save energy.',
          thai: 'ค่าไฟแพง พวกเราจึงต้องประหยัดพลังงาน',
          choices: ['so', 'although', 'because'],
          correct: 'so',
          why: 'เพราะการต้องประหยัดเป็นผล ข้างหน้าผลใช้ so ถ้าเอาเหตุไว้ข้างหลังใช้ because เช่น We must save energy because electricity is expensive.'
        },
        {
          id: '18-t05',
          rule: 'conj-one',
          text: 'ประโยคไหนถูก',
          thai: 'ถึงแม้ฝนจะตก พวกเขาก็เล่นฟุตบอล',
          choices: ['Although it rained, but they played football.', 'Although it rained, they played football.', 'Although but it rained, they played football.'],
          correct: 'Although it rained, they played football.',
          why: 'เพราะภาษาอังกฤษใช้คำเชื่อมคำเดียว มี Although แล้วจึงไม่ใส่ but ถ้าจะใช้ but ไม่ต้องมี Although เช่น It rained, but they played football.'
        },
        {
          id: '18-t06',
          rule: 'conj-although',
          text: '___ the phone is new, the battery is bad.',
          thai: 'ถึงแม้โทรศัพท์จะใหม่ แต่แบตเตอรี่ไม่ดี',
          choices: ['So', 'Or', 'Although'],
          correct: 'Although',
          why: 'เพราะโทรศัพท์ใหม่ควรมีแบตเตอรี่ดี แต่ผลไม่เป็นอย่างที่คิด จึงใช้ Although ส่วน so ใช้กับผลที่เป็นไปตามเหตุ เช่น The phone is new, so the battery is good.'
        },
        {
          id: '18-t07',
          rule: 'if-present',
          text: 'If she ___ tomorrow, I will cook.',
          thai: 'ถ้าพรุ่งนี้เธอมา ฉันจะทำอาหาร',
          choices: ['will come', 'comes', 'came'],
          correct: 'comes',
          why: 'เพราะหลัง if ไม่ใส่ will แม้พูดถึงพรุ่งนี้ และ she เติม s ถ้าไม่มี if ใช้ will ได้ เช่น She will come tomorrow.'
        },
        {
          id: '18-t08',
          rule: 'adv-ly',
          text: 'He charged the battery ___.',
          thai: 'เขาชาร์จแบตเตอรี่อย่างปลอดภัย',
          choices: ['safe', 'safer', 'safely'],
          correct: 'safely',
          why: 'เพราะ charged เป็นกริยาหลัก และเราบอกว่าชาร์จอย่างไร จึงใช้ ly ถ้าอยู่หลัง is ใช้ safe เช่น The battery is safe.'
        },
        {
          id: '18-t09',
          rule: 'er-special',
          text: 'The new battery is ___ than the old battery.',
          thai: 'แบตเตอรี่ใหม่ดีกว่าแบตเตอรี่เก่า',
          choices: ['better', 'gooder', 'best'],
          correct: 'better',
          why: 'เพราะเทียบ 2 ก้อน และ good เปลี่ยนเป็น better ถ้าดีที่สุดใช้ the best เช่น This is the best battery.'
        },
        {
          id: '18-t10',
          rule: 'will-be',
          text: 'Petrol will ___ expensive next month.',
          thai: 'เดือนหน้าน้ำมันจะแพง',
          choices: ['is', 'be', 'was'],
          correct: 'be',
          why: 'เพราะประโยคนี้ไม่มีกริยาหลัก หลัง will จึงใส่ be ถ้าเป็นตอนนี้ใช้ is เช่น Petrol is expensive now.'
        }
      ]
    }
  ]
};
