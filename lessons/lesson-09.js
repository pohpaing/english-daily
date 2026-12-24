// เนื้อหาบทที่ 9 เมืองและเหตุการณ์ทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[9] = {
  title: 'there is / there are',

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
        { word: 'city', meaning: 'เมือง' },
        { word: 'road', meaning: 'ถนน' },
        { word: 'car', meaning: 'รถยนต์' },
        { word: 'park', meaning: 'สวนสาธารณะ' },
        { word: 'tree', meaning: 'ต้นไม้' },
        { word: 'people', meaning: 'คนหลายคน' },
        { word: 'dust', meaning: 'ฝุ่น' },
        { word: 'mask', meaning: 'หน้ากาก' },
        { word: 'clean', meaning: 'สะอาด' },
        { word: 'many', meaning: 'มาก หลาย' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'บอกว่า "มี"',
          text: 'ภาษาไทยขึ้นต้นว่า "มี" ภาษาอังกฤษขึ้นต้นด้วย There แล้วตามด้วย is หรือ are',
          points: [
            'สิ่งเดียว ใช้ *There is* เช่น *There is* a park in the city. (มีสวนในเมือง)',
            'หลายสิ่ง ใช้ *There are* เช่น *There are* 2 parks in the city.',
            'อย่าขึ้นต้นด้วย Have เพราะ Have ไม่ได้ใช้บอกว่ามีอะไรอยู่ที่ไหน (have ใช้บอกว่าใครมีอะไร จะเรียนในตอนที่ 5)'
          ],
          form: [
            'There is + สิ่งเดียว',
            'There are + หลายสิ่ง'
          ]
        }
      ],
      questions: [
        {
          id: '9-01',
          rule: 'there-is-are',
          text: '___ a tree in the park.',
          thai: 'มีต้นไม้หนึ่งต้นในสวน',
          choices: ['There is', 'There are'],
          correct: 'There is',
          why: 'เพราะ a tree คือต้นเดียว จึงใช้ There is ถ้ามีหลายต้นใช้ There are เช่น There are trees in the park.',
          retry: {
            id: '9-01r',
            rule: 'there-is-are',
            text: '___ a hotel in this city.',
            thai: 'มีโรงแรมหนึ่งแห่งในเมืองนี้',
            choices: ['There are', 'There is'],
            correct: 'There is',
            why: 'เพราะ a hotel คือแห่งเดียว จึงใช้ There is ถ้ามีหลายแห่งใช้ There are เช่น There are 5 hotels in this city.'
          }
        },
        {
          id: '9-02',
          rule: 'there-is-are',
          text: 'There ___ many cars on the road.',
          thai: 'มีรถยนต์มากมายบนถนน',
          choices: ['is', 'are'],
          correct: 'are',
          why: 'เพราะ cars คือหลายคัน จึงใช้ are ถ้ามีคันเดียวใช้ is เช่น There is a car on the road.',
          retry: {
            id: '9-02r',
            rule: 'there-is-are',
            text: 'There ___ 3 masks in my bag.',
            thai: 'มีหน้ากาก 3 ชิ้นในกระเป๋าของฉัน',
            choices: ['are', 'is'],
            correct: 'are',
            why: 'เพราะ 3 masks คือหลายชิ้น จึงใช้ are ถ้ามีชิ้นเดียวใช้ is เช่น There is a mask in my bag.'
          }
        },
        {
          id: '9-03',
          rule: 'there-start',
          text: 'ประโยคไหนแปลว่า "มีต้นไม้ในสวน"',
          thai: 'มีต้นไม้ในสวน',
          choices: ['Have trees in the park.', 'There are trees in the park.'],
          correct: 'There are trees in the park.',
          why: 'เพราะบอกว่ามีอะไรอยู่ที่ไหน ต้องขึ้นต้นด้วย There จะแปล "มี" เป็น Have ตรงตัวไม่ได้ ถ้ามีต้นเดียวจะเป็น There is a tree in the park.',
          retry: {
            id: '9-03r',
            rule: 'there-start',
            text: 'ประโยคไหนแปลว่า "มีรถบนถนน"',
            thai: 'มีรถบนถนน',
            choices: ['There is a car on the road.', 'Have a car on the road.'],
            correct: 'There is a car on the road.',
            why: 'เพราะบอกว่ามีอะไรอยู่ที่ไหน ต้องขึ้นต้นด้วย There จะแปล "มี" เป็น Have ตรงตัวไม่ได้ ถ้ามีหลายคันจะเป็น There are cars on the road.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'นับได้ หรือ นับไม่ได้',
          text: 'วิธีเช็ก: ลองใส่ตัวเลขไว้หน้าคำภาษาอังกฤษ อย่าใช้ภาษาไทยตัดสิน เช่น ไทยพูด "ข่าว 2 ข่าว" ได้ แต่อังกฤษไม่พูด 2 news',
          points: [
            '2 cars พูดได้ จึงนับได้ มีทั้งแบบหนึ่ง (singular) คือ *a car* และแบบหลายอย่าง (plural) คือ *cars*',
            '2 rices พูดไม่ได้ จึงนับไม่ได้ ใช้ *rice* เฉย ๆ ไม่เติม s และไม่ใช้ a',
            'กลุ่มที่มักนับไม่ได้: ของเหลว เช่น water, milk ของชิ้นเล็กมาก เช่น rice, dust และคำเรียกรวม เช่น money, news',
            'นับ baht ได้ เช่น 20 baht แต่ไม่พูด 20 money'
          ]
        },
        {
          heading: 'เลือก is หรือ are',
          text: 'เช็กก่อนว่านับได้ไหม แล้วค่อยเลือก',
          points: [
            'นับไม่ได้ ใช้ is เสมอ เช่น There *is* money in the bag. (มีเงินในกระเป๋า)',
            'people คือคนหลายคน แม้ไม่มี s จึงใช้ are เช่น There *are* people in the hotel.'
          ]
        }
      ],
      questions: [
        {
          id: '9-04',
          rule: 'count-or-not',
          text: 'คำไหนนับไม่ได้',
          choices: ['tree', 'air'],
          correct: 'air',
          why: 'เพราะพูด 2 airs ไม่ได้ air (อากาศ) จึงนับไม่ได้ ส่วน tree นับได้ เช่น 2 trees',
          retry: {
            id: '9-04r',
            rule: 'count-or-not',
            text: 'คำไหนนับได้',
            choices: ['money', 'seat'],
            correct: 'seat',
            why: 'เพราะพูด 2 seats ได้ seat (ที่นั่ง) จึงนับได้ ส่วน money นับไม่ได้ ต้องนับที่หน่วย เช่น 20 baht'
          }
        },
        {
          id: '9-05',
          rule: 'there-uncount',
          text: 'There ___ dust in the air.',
          thai: 'มีฝุ่นในอากาศ',
          choices: ['is', 'are'],
          correct: 'is',
          why: 'เพราะ dust (ฝุ่น) เป็นคำที่นับไม่ได้ จึงใช้ is ส่วนของที่นับได้หลายอย่างใช้ are เช่น There are cars on the road.',
          retry: {
            id: '9-05r',
            rule: 'there-uncount',
            text: 'There ___ water in the box.',
            thai: 'มีน้ำในกล่อง',
            choices: ['are', 'is'],
            correct: 'is',
            why: 'เพราะ water (น้ำ) เป็นคำที่นับไม่ได้ จึงใช้ is ส่วนของที่นับได้หลายอย่างใช้ are เช่น There are eggs in the box.'
          }
        },
        {
          id: '9-06',
          rule: 'there-people',
          text: 'There ___ many people in the city.',
          thai: 'มีคนมากมายในเมือง',
          choices: ['is', 'are'],
          correct: 'are',
          why: 'เพราะ people คือคนหลายคน แม้ไม่มี s จึงใช้ are ถ้ามีคนเดียวจะเป็น There is a man in the park.',
          retry: {
            id: '9-06r',
            rule: 'there-people',
            text: 'There ___ people on the bus.',
            thai: 'มีคนอยู่บนรถเมล์',
            choices: ['are', 'is'],
            correct: 'are',
            why: 'เพราะ people คือคนหลายคน แม้ไม่มี s จึงใช้ are ต่างจาก There is dust on the bus. ที่นับไม่ได้'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'บอกว่า "ไม่มี"',
          text: "ใส่ not หลัง is หรือ are นิยมพูดสั้น ๆ ว่า isn't และ aren't",
          points: [
            "สิ่งเดียว: There *isn't a* park here. (ที่นี่ไม่มีสวน)",
            "หลายสิ่ง: There *aren't any* cars here. (ที่นี่ไม่มีรถเลย)",
            "นับไม่ได้: There *isn't any* water here. (ที่นี่ไม่มีน้ำ) ใช้ isn't เพราะนับไม่ได้ใช้ is เสมอ",
            'any ใช้กับหลายสิ่งหรือสิ่งที่นับไม่ได้ในประโยคที่บอกว่าไม่มี ส่วน a ใช้กับสิ่งเดียว'
          ],
          form: [
            "There isn't + a, an + สิ่งเดียว",
            "There aren't + any + หลายสิ่ง",
            "There isn't + any + สิ่งที่นับไม่ได้"
          ]
        }
      ],
      questions: [
        {
          id: '9-07',
          rule: 'there-not',
          text: 'There ___ a bank here.',
          thai: 'ที่นี่ไม่มีธนาคาร',
          choices: ["aren't", "isn't"],
          correct: "isn't",
          why: "เพราะ a bank คือแห่งเดียว จึงใช้ isn't ถ้าพูดถึงหลายแห่งใช้ aren't เช่น There aren't any banks here.",
          retry: {
            id: '9-07r',
            rule: 'there-not',
            text: 'There ___ any seats on the train.',
            thai: 'ไม่มีที่นั่งบนรถไฟเลย',
            choices: ["isn't", "aren't"],
            correct: "aren't",
            why: "เพราะ seats คือหลายที่นั่ง จึงใช้ aren't ถ้าพูดถึงที่เดียวใช้ isn't เช่น There isn't a seat on the train."
          }
        },
        {
          id: '9-15',
          rule: 'there-not',
          text: 'There ___ any water in the box.',
          thai: 'ในกล่องไม่มีน้ำเลย',
          choices: ["isn't", "aren't"],
          correct: "isn't",
          why: "เพราะ water เป็นคำที่นับไม่ได้ จึงใช้ isn't แม้มี any ส่วนของที่นับได้หลายอย่างใช้ aren't เช่น There aren't any eggs in the box.",
          retry: {
            id: '9-15r',
            rule: 'there-not',
            text: 'There ___ any dust on my phone.',
            thai: 'ไม่มีฝุ่นบนโทรศัพท์ของฉันเลย',
            choices: ["aren't", "isn't"],
            correct: "isn't",
            why: "เพราะ dust เป็นคำที่นับไม่ได้ จึงใช้ isn't แม้มี any ส่วนของที่นับได้หลายอย่างใช้ aren't เช่น There aren't any photos on my phone."
          }
        },
        {
          id: '9-08',
          rule: 'there-not',
          text: "There aren't ___ trees on this road.",
          thai: 'ถนนนี้ไม่มีต้นไม้เลย',
          choices: ['a', 'any'],
          correct: 'any',
          why: "เพราะ trees คือหลายต้น จึงใช้ any ส่วน a ใช้กับต้นเดียว เช่น There isn't a tree on this road.",
          retry: {
            id: '9-08r',
            rule: 'there-not',
            text: "There aren't ___ people in the shop.",
            thai: 'ไม่มีคนในร้านเลย',
            choices: ['any', 'a'],
            correct: 'any',
            why: "เพราะ people คือหลายคน จึงใช้ any ส่วน a ใช้กับคนเดียวหรือสิ่งเดียว เช่น There isn't a car here."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ถามว่า "มีไหม"',
          text: 'ย้าย is หรือ are มาไว้หน้า there เหมือนที่เรียนในบทที่ 6',
          points: [
            'There *is* a park here. เป็น *Is* there a park here?',
            'There *are* trees here. เป็น *Are* there trees here?',
            "ตอบ Yes, there *is*. หรือ No, there *aren't*. ถามด้วยคำไหน ตอบด้วยคำนั้น"
          ],
          form: [
            'Is there + a, an + สิ่งเดียว?',
            'Are there + หลายสิ่ง?'
          ]
        }
      ],
      questions: [
        {
          id: '9-09',
          rule: 'there-ask',
          text: '___ there a station in this city?',
          thai: 'เมืองนี้มีสถานีไหม',
          choices: ['Is', 'Are'],
          correct: 'Is',
          why: 'เพราะ a station คือแห่งเดียว จึงใช้ Is ถ้าถามถึงหลายแห่งใช้ Are เช่น Are there hotels in this city?',
          retry: {
            id: '9-09r',
            rule: 'there-ask',
            text: '___ there many people on the train?',
            thai: 'มีคนมากไหมบนรถไฟ',
            choices: ['Is', 'Are'],
            correct: 'Are',
            why: 'เพราะ people คือหลายคน จึงใช้ Are ถ้าถามถึงสิ่งเดียวใช้ Is เช่น Is there a seat on the train?'
          }
        },
        {
          id: '9-10',
          rule: 'answer-short',
          text: 'Is there a park here? No, there ___.',
          thai: 'ที่นี่มีสวนไหม ไม่มี',
          choices: ["isn't", "doesn't"],
          correct: "isn't",
          why: "เพราะถามด้วย Is จึงตอบด้วย isn't ถ้าถามด้วย Does จึงตอบ doesn't เช่น Does he work here? No, he doesn't.",
          retry: {
            id: '9-10r',
            rule: 'answer-short',
            text: 'Are there masks in the shop? Yes, there ___.',
            thai: 'ในร้านมีหน้ากากไหม มี',
            choices: ['do', 'are'],
            correct: 'are',
            why: 'เพราะถามด้วย Are จึงตอบด้วย are ถ้าถามด้วย Do จึงตอบ do เช่น Do they use masks? Yes, they do.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 5',
      teach: [
        {
          heading: 'บอกว่า "ใครมีอะไร"',
          text: 'ถ้าบอกว่าใครเป็นเจ้าของ ให้ขึ้นต้นด้วยคนนั้น แล้วตามด้วย have หรือ has',
          points: [
            'I *have* a car. (ฉันมีรถ)',
            'She *has* a car. (เธอมีรถ) have เป็นคำพิเศษ เปลี่ยนเป็น has ไม่ใช้ haves',
            "ไม่มี: He *doesn't have* a car. หลัง doesn't กลับเป็น have เหมือนบทที่ 5",
            'เทียบกัน: *There is* a car here. (ที่นี่มีรถ) บอกว่ามีอะไรอยู่ที่ไหน ไม่ได้บอกว่าเป็นของใคร'
          ],
          form: [
            'I, you, we, they + have + สิ่งของ',
            'he, she, it + has + สิ่งของ'
          ]
        }
      ],
      questions: [
        {
          id: '9-16',
          rule: 'have-has',
          text: 'My sister ___ a car.',
          thai: 'พี่สาวหรือน้องสาวของฉันมีรถ',
          choices: ['have', 'has'],
          correct: 'has',
          why: 'เพราะ My sister คือคนเดียว จึงใช้ has ส่วน I, you, we, they ใช้ have เช่น I have a car.',
          retry: {
            id: '9-16r',
            rule: 'have-has',
            text: 'They ___ 2 masks.',
            thai: 'พวกเขามีหน้ากาก 2 ชิ้น',
            choices: ['have', 'has'],
            correct: 'have',
            why: 'เพราะ They คือหลายคน จึงใช้ have ส่วนคนเดียวใช้ has เช่น He has 2 masks.'
          }
        },
        {
          id: '9-17',
          rule: 'have-has',
          text: "He doesn't ___ a ticket.",
          thai: 'เขาไม่มีตั๋ว',
          choices: ['has', 'have'],
          correct: 'have',
          why: "เพราะหลัง doesn't กริยาเป็นรูปเดิม จึงใช้ have ถ้าไม่มี doesn't จึงใช้ has เช่น He has a ticket.",
          retry: {
            id: '9-17r',
            rule: 'have-has',
            text: 'Does she ___ a mask?',
            thai: 'เธอมีหน้ากากไหม',
            choices: ['have', 'has'],
            correct: 'have',
            why: 'เพราะมี Does แล้ว กริยาเป็นรูปเดิม จึงใช้ have ถ้าไม่มี Does จึงใช้ has เช่น She has a mask.'
          }
        },
        {
          id: '9-18',
          rule: 'have-there',
          text: 'ประโยคไหนแปลว่า "ฉันมีรถ"',
          thai: 'ฉันมีรถ',
          choices: ['There is a car.', 'I have a car.'],
          correct: 'I have a car.',
          why: 'เพราะบอกว่าใครเป็นเจ้าของ จึงขึ้นต้นด้วย I แล้วตามด้วย have ส่วน There is a car. บอกแค่ว่ามีรถอยู่ ไม่รู้ว่าของใคร',
          retry: {
            id: '9-18r',
            rule: 'have-there',
            text: 'ประโยคไหนแปลว่า "ในเมืองมีสวน"',
            thai: 'ในเมืองมีสวน',
            choices: ['There is a park in the city.', 'I have a park in the city.'],
            correct: 'There is a park in the city.',
            why: 'เพราะบอกว่ามีอะไรอยู่ที่ไหน จึงใช้ There is ส่วน I have a park in the city. แปลว่าฉันเป็นเจ้าของสวน'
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
      passage: `The air in my city is not clean today. There are many cars on the roads, and there is dust in the air. There is an old park in the city. There are many trees in the park, but there aren't any people there today. My sister is at home. There are 3 masks in her bag.`,
      passageThai: `วันนี้อากาศในเมืองของฉันไม่สะอาด มีรถมากมายบนถนน และมีฝุ่นในอากาศ มีสวนเก่าแห่งหนึ่งในเมือง ในสวนมีต้นไม้มากมาย แต่วันนี้ไม่มีคนอยู่ที่นั่นเลย พี่สาวหรือน้องสาวของฉันอยู่ที่บ้าน มีหน้ากาก 3 ชิ้นในกระเป๋าของเธอ`,
      questions: [
        {
          id: '9-11',
          rule: 'read-detail',
          text: 'วันนี้ในสวนมีคนไหม',
          choices: ['มีคน', 'ไม่มีคน'],
          correct: 'ไม่มีคน',
          why: "เพราะในเรื่องบอกว่า there aren't any people there today สิ่งที่มีมากในสวนคือต้นไม้: There are many trees in the park",
          retry: {
            id: '9-11r',
            rule: 'read-detail',
            text: 'วันนี้อากาศในเมืองเป็นอย่างไร',
            choices: ['สะอาด', 'ไม่สะอาด'],
            correct: 'ไม่สะอาด',
            why: 'เพราะในเรื่องบอกว่า The air in my city is not clean today. และยังมีฝุ่นในอากาศด้วย'
          }
        },
        {
          id: '9-12',
          rule: 'read-detail',
          text: 'หน้ากากอยู่ที่ไหน',
          choices: ['ในกระเป๋า', 'ในสวน'],
          correct: 'ในกระเป๋า',
          why: 'เพราะในเรื่องบอกว่า There are 3 masks in her bag. ส่วนในสวนมีต้นไม้',
          retry: {
            id: '9-12r',
            rule: 'read-detail',
            text: 'สวนในเมืองเป็นอย่างไร',
            choices: ['ใหม่', 'เก่า'],
            correct: 'เก่า',
            why: 'เพราะในเรื่องบอกว่า There is an old park in the city. ถ้าใหม่จะเป็น a new park'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังว่ามีอะไร และมีหรือไม่มี',
          points: []
        }
      ],
      questions: [
        {
          id: '9-13',
          rule: 'listen-there',
          text: 'บนถนนมีอะไรมาก',
          say: 'There are many cars on the road.',
          thai: 'มีรถมากมายบนถนน',
          choices: ['รถ', 'คน'],
          correct: 'รถ',
          why: 'เพราะประโยคคือ There are many cars on the road. ได้ยิน cars คือรถหลายคัน ถ้าเป็นคนจะเป็น many people',
          retry: {
            id: '9-13r',
            rule: 'listen-there',
            text: 'ในสวนมีอะไร',
            say: 'There are children in the park.',
            thai: 'มีเด็ก ๆ ในสวน',
            choices: ['ต้นไม้', 'เด็ก'],
            correct: 'เด็ก',
            why: 'เพราะประโยคคือ There are children in the park. ได้ยิน children คือเด็กหลายคน ถ้าเป็นต้นไม้จะเป็น There are trees in the park.'
          }
        },
        {
          id: '9-14',
          rule: 'listen-there',
          text: 'ที่นี่มีโรงแรมไหม',
          say: "There isn't a hotel here.",
          thai: 'ที่นี่ไม่มีโรงแรม',
          choices: ['มี', 'ไม่มี'],
          correct: 'ไม่มี',
          why: "เพราะประโยคคือ There isn't a hotel here. คำว่า isn't แปลว่าไม่ ถ้ามีจะเป็น There is a hotel here.",
          retry: {
            id: '9-14r',
            rule: 'listen-there',
            text: 'ที่นี่มีธนาคารไหม',
            say: 'There is a bank here.',
            thai: 'ที่นี่มีธนาคาร',
            choices: ['มี', 'ไม่มี'],
            correct: 'มี',
            why: "เพราะประโยคคือ There is a bank here. ไม่มีคำว่า not ถ้าไม่มีธนาคารจะเป็น There isn't a bank here."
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 8, 7 และ 6',
          points: []
        }
      ],
      questions: [
        {
          id: '9-t01',
          rule: 'there-start',
          text: '___ a new park in the city.',
          thai: 'มีสวนใหม่แห่งหนึ่งในเมือง',
          choices: ['There is', 'There are', 'Have'],
          correct: 'There is',
          why: 'เพราะ a new park คือแห่งเดียว จึงใช้ There is และจะแปล "มี" เป็น Have ตรงตัวไม่ได้ ถ้ามีหลายแห่งใช้ There are เช่น There are parks in the city.'
        },
        {
          id: '9-t02',
          rule: 'there-is-are',
          text: 'There ___ 2 cars at the hotel.',
          thai: 'มีรถยนต์ 2 คันที่โรงแรม',
          choices: ['am', 'is', 'are'],
          correct: 'are',
          why: 'เพราะ 2 cars คือหลายคัน จึงใช้ are ถ้ามีคันเดียวใช้ is เช่น There is a car at the hotel.'
        },
        {
          id: '9-t03',
          rule: 'there-uncount',
          text: 'There ___ dust on my car.',
          thai: 'มีฝุ่นบนรถของฉัน',
          choices: ['am', 'is', 'are'],
          correct: 'is',
          why: 'เพราะ dust เป็นคำที่นับไม่ได้ จึงใช้ is ต่างจากของที่นับได้หลายอย่าง เช่น There are eggs on the box.'
        },
        {
          id: '9-t04',
          rule: 'there-people',
          text: 'There ___ people at the station.',
          thai: 'มีคนอยู่ที่สถานี',
          choices: ['am', 'is', 'are'],
          correct: 'are',
          why: 'เพราะ people คือคนหลายคน แม้ไม่มี s จึงใช้ are ถ้ามีคนเดียวจะเป็น There is a man at the station.'
        },
        {
          id: '9-t05',
          rule: 'there-not',
          text: "There aren't ___ masks in the box.",
          thai: 'ไม่มีหน้ากากในกล่องเลย',
          choices: ['a', 'an', 'any'],
          correct: 'any',
          why: "เพราะ masks คือหลายชิ้น จึงใช้ any ส่วน a ใช้กับชิ้นเดียว เช่น There isn't a mask in the box."
        },
        {
          id: '9-t06',
          rule: 'there-ask',
          text: '___ there trees on this road?',
          thai: 'ถนนนี้มีต้นไม้ไหม',
          choices: ['Is', 'Are', 'Do'],
          correct: 'Are',
          why: 'เพราะ trees คือหลายต้น จึงใช้ Are ถ้าถามถึงต้นเดียวใช้ Is เช่น Is there a tree on this road?'
        },
        {
          id: '9-t07',
          rule: 'answer-short',
          text: 'Is there dust in the air? Yes, there ___.',
          thai: 'มีฝุ่นในอากาศไหม มี',
          choices: ['is', 'are', 'does'],
          correct: 'is',
          why: 'เพราะถามด้วย Is จึงตอบด้วย is ถ้าถามด้วย Are จึงตอบ are เช่น Are there cars here? Yes, there are.'
        },
        {
          id: '9-t08',
          rule: 'time-prep',
          text: 'The park is busy ___ Sunday.',
          thai: 'สวนคนเยอะในวันอาทิตย์',
          choices: ['in', 'on', 'at'],
          correct: 'on',
          why: 'เพราะวันใช้ on ถ้าบอกเดือนใช้ in เช่น The park is busy in December.'
        },
        {
          id: '9-t09',
          rule: 'can-base',
          text: 'He must ___ a mask.',
          thai: 'เขาต้องใช้หน้ากาก',
          choices: ['use', 'uses', 'using'],
          correct: 'use',
          why: 'เพราะหลัง must กริยาเป็นรูปเดิม ถ้าไม่มี must จึงเติม s เช่น He uses a mask.'
        },
        {
          id: '9-t10',
          rule: 'ask-word',
          text: 'ถามสถานที่: ___ is the park?',
          thai: 'สวนอยู่ที่ไหน',
          choices: ['Where', 'When', 'Why'],
          correct: 'Where',
          why: 'เพราะถามสถานที่ใช้ where ถ้าถามเวลาใช้ when เช่น When is your trip?'
        }
      ]
    }
  ]
};
