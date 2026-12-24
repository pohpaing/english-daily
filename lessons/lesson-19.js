// เนื้อหาบทที่ 19 เรื่องและตัวเลขทั้งหมดแต่งขึ้น ไม่ใช่ข่าวจริง
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[19] = {
  title: 'have / has done',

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
        { word: 'climate', meaning: 'ภูมิอากาศ อากาศโดยรวมหลาย ๆ ปี' },
        { word: 'world', meaning: 'โลก' },
        { word: 'summer', meaning: 'ฤดูร้อน' },
        { word: 'ice', meaning: 'น้ำแข็ง' },
        { word: 'sea', meaning: 'ทะเล' },
        { word: 'forest', meaning: 'ป่า' },
        { word: 'animal', meaning: 'สัตว์' },
        { word: 'plastic', meaning: 'พลาสติก' },
        { word: 'plant', meaning: 'ปลูก (เอาต้นไม้ลงดิน)' },
        { word: 'reduce', meaning: 'ลด ทำให้น้อยลง' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'have / has แปลว่า "ทำแล้ว"',
          text: 'ใช้เมื่อทำแล้วและผลยังอยู่ถึงตอนนี้ โดยไม่บอกว่าทำเมื่อไร',
          points: [
            'I, you, we, they และหลายสิ่งใช้ *have*: We *have finished*. (พวกเราทำเสร็จแล้ว)',
            'he, she, it และสิ่งเดียวใช้ *has*: The rain *has stopped*. (ฝนหยุดแล้ว)',
            'กริยาข้างหลังใช้รูปพิเศษ เรียกว่า กริยาช่อง 3 คำทั่วไปเติม ed เหมือนอดีต'
          ],
          form: [
            'ทำแล้ว: ประธาน + have, has + V3'
          ]
        }
      ],
      questions: [
        {
          id: '19-01',
          rule: 'perf-have',
          text: 'The climate ___ changed.',
          thai: 'ภูมิอากาศเปลี่ยนไปแล้ว',
          choices: ['have', 'has'],
          correct: 'has',
          why: 'เพราะ The climate คือสิ่งเดียว ใช้แทนด้วย it ได้ จึงใช้ has ส่วนหลายสิ่งใช้ have เช่น The prices have changed.',
          retry: {
            id: '19-01r',
            rule: 'perf-have',
            text: 'They ___ planted 100 trees.',
            thai: 'พวกเขาปลูกต้นไม้ 100 ต้นแล้ว',
            choices: ['have', 'has'],
            correct: 'have',
            why: 'เพราะ They คือหลายคน จึงใช้ have ส่วนคนเดียวใช้ has เช่น He has planted a tree.'
          }
        },
        {
          id: '19-02',
          rule: 'perf-form',
          text: 'The city has ___ a new park.',
          thai: 'เมืองนี้เปิดสวนสาธารณะแห่งใหม่แล้ว',
          choices: ['open', 'opened'],
          correct: 'opened',
          why: 'เพราะหลัง has ต้องใช้กริยาช่อง 3 คำทั่วไปเติม ed ต่างจากหลัง will ที่ใช้รูปเดิม เช่น The city will open a new park.',
          retry: {
            id: '19-02r',
            rule: 'perf-form',
            text: 'We have ___ the beach.',
            thai: 'พวกเราทำความสะอาดชายหาดแล้ว',
            choices: ['cleaned', 'clean'],
            correct: 'cleaned',
            why: 'เพราะหลัง have ต้องใช้กริยาช่อง 3 คำทั่วไปเติม ed ต่างจากหลัง will ที่ใช้รูปเดิม เช่น We will clean the beach.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'กริยาช่อง 3 แบบพิเศษ',
          text: 'กริยาพิเศษจากบทที่ 13 มีช่อง 3 ของตัวเอง ต้องจำเป็นชุด กดที่คำเพื่อฟังทั้งชุด',
          points: [
            'ช่อง 1 คือรูปเดิม ช่อง 2 ใช้กับอดีต ช่อง 3 ใช้หลัง have, has',
            'เช่น They *have eaten*. (พวกเขากินแล้ว)'
          ],
          verbs: true // แสดงลิงก์ไปหน้ากริยา 3 ช่อง
        }
      ],
      vocab: [
        { word: 'go, went, gone', meaning: 'ไป' },
        { word: 'see, saw, seen', meaning: 'เห็น' },
        { word: 'eat, ate, eaten', meaning: 'กิน' },
        { word: 'take, took, taken', meaning: 'เอา ถ่าย (รูป)' },
        { word: 'write, wrote, written', meaning: 'เขียน' },
        { word: 'buy, bought, bought', meaning: 'ซื้อ' }
      ],
      questions: [
        {
          id: '19-03',
          rule: 'perf-special',
          text: 'The animals have ___ from this forest.',
          thai: 'สัตว์หายไปจากป่านี้แล้ว',
          choices: ['went', 'gone'],
          correct: 'gone',
          why: 'เพราะหลัง have ใช้ช่อง 3 คือ gone ส่วน went เป็นช่อง 2 ใช้กับอดีต เช่น The animals went to the river yesterday.',
          retry: {
            id: '19-03r',
            rule: 'perf-special',
            text: 'We have ___ this warning.',
            thai: 'พวกเราเห็นคำเตือนนี้แล้ว',
            choices: ['seen', 'saw'],
            correct: 'seen',
            why: 'เพราะหลัง have ใช้ช่อง 3 คือ seen ส่วน saw เป็นช่อง 2 ใช้กับอดีต เช่น We saw this warning yesterday.'
          }
        },
        {
          id: '19-04',
          rule: 'perf-special',
          text: 'She has ___ a story about the sea.',
          thai: 'เธอเขียนเรื่องเกี่ยวกับทะเลแล้ว',
          choices: ['written', 'wrote'],
          correct: 'written',
          why: 'เพราะหลัง has ใช้ช่อง 3 คือ written ส่วน wrote เป็นช่อง 2 ใช้กับอดีต เช่น She wrote a story last night.',
          retry: {
            id: '19-04r',
            rule: 'perf-special',
            text: 'He has ___ many photos of the forest.',
            thai: 'เขาถ่ายรูปป่าไว้หลายรูปแล้ว',
            choices: ['took', 'taken'],
            correct: 'taken',
            why: 'เพราะหลัง has ใช้ช่อง 3 คือ taken ส่วน took เป็นช่อง 2 ใช้กับอดีต เช่น He took many photos last week.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'บอกเวลาอย่างไร',
          text: 'ถ้าบอกเวลาที่จบไปแล้ว เช่น yesterday, last year ใช้อดีตธรรมดา ไม่ใช้ have',
          points: [
            'จบแล้ว: I *worked* here last year. (ปีที่แล้วฉันทำงานที่นี่)',
            'ยังทำอยู่ นับระยะเวลาใช้ *for*: I *have worked* here *for* 2 months. (ฉันทำงานที่นี่มา 2 เดือนแล้ว)',
            'ยังทำอยู่ บอกจุดเริ่มใช้ *since*: I *have worked* here *since* Monday. (ฉันทำงานที่นี่ตั้งแต่วันจันทร์)'
          ],
          form: [
            'จบแล้ว: ประธาน + V2 + เวลาที่จบไปแล้ว',
            'ยังทำอยู่: ประธาน + have, has + V3 + for + ระยะเวลา',
            'ยังทำอยู่: ประธาน + have, has + V3 + since + จุดเริ่ม'
          ]
        },
        {
          heading: 'been คือช่อง 3 ของ am, is, are',
          text: 'ไม่มีกริยาหลัก แค่บอกว่าเป็นอย่างไรหรืออยู่ที่ไหนมาจนถึงตอนนี้ ให้ใส่ been หลัง have, has',
          points: [
            'ตอนนี้: I *am* busy. (ฉันยุ่ง)',
            'ตั้งแต่ตอนนั้นจนถึงตอนนี้: I *have been* busy *since* Monday. (ฉันยุ่งมาตั้งแต่วันจันทร์)',
            'She *has been* here *for* 2 days. (เธออยู่ที่นี่มา 2 วันแล้ว)'
          ]
        }
      ],
      vocab: [
        { word: 'for', meaning: 'เป็นเวลา' },
        { word: 'since', meaning: 'ตั้งแต่' },
        { word: 'been', meaning: 'เป็น อยู่ (ช่อง 3 ของ am, is, are)' }
      ],
      questions: [
        {
          id: '19-05',
          rule: 'perf-or-past',
          text: 'We ___ 20 trees last week.',
          thai: 'สัปดาห์ที่แล้วพวกเราปลูกต้นไม้ 20 ต้น',
          choices: ['have planted', 'planted'],
          correct: 'planted',
          why: 'เพราะ last week เป็นเวลาที่จบไปแล้ว จึงใช้อดีตธรรมดา ถ้าไม่บอกเวลาใช้ have ได้ เช่น We have planted 20 trees.',
          retry: {
            id: '19-05r',
            rule: 'perf-or-past',
            text: 'I ___ this animal yesterday.',
            thai: 'เมื่อวานฉันเห็นสัตว์ตัวนี้',
            choices: ['saw', 'have seen'],
            correct: 'saw',
            why: 'เพราะ yesterday เป็นเวลาที่จบไปแล้ว จึงใช้อดีตธรรมดา ถ้าไม่บอกเวลาใช้ have ได้ เช่น I have seen this animal.'
          }
        },
        {
          id: '19-06',
          rule: 'since-for',
          text: 'My mother has lived here ___ 2020.',
          thai: 'แม่ของฉันอยู่ที่นี่ตั้งแต่ปี 2020',
          choices: ['for', 'since'],
          correct: 'since',
          why: 'เพราะ 2020 คือปีที่เริ่ม จึงใช้ since ถ้านับว่ากี่ปีใช้ for เช่น My mother has lived here for 6 years.',
          retry: {
            id: '19-06r',
            rule: 'since-for',
            text: 'He has worked in this team ___ 10 years.',
            thai: 'เขาทำงานในทีมนี้มา 10 ปีแล้ว',
            choices: ['for', 'since'],
            correct: 'for',
            why: 'เพราะ 10 years คือนับว่านานเท่าไร จึงใช้ for ถ้าบอกปีที่เริ่มใช้ since เช่น He has worked in this team since 2016.'
          }
        },
        {
          id: '19-13',
          rule: 'perf-been',
          text: 'She has ___ sick since Monday.',
          thai: 'เธอป่วยมาตั้งแต่วันจันทร์',
          choices: ['was', 'been'],
          correct: 'been',
          why: 'เพราะประโยคนี้ไม่มีกริยาหลัก หลัง has จึงใช้ช่อง 3 คือ been ส่วน was เป็นช่อง 2 ใช้กับเรื่องที่จบไปแล้ว เช่น She was sick last week.',
          retry: {
            id: '19-13r',
            rule: 'perf-been',
            text: 'We have ___ at this hotel for 3 days.',
            thai: 'พวกเราอยู่ที่โรงแรมนี้มา 3 วันแล้ว',
            choices: ['been', 'were'],
            correct: 'been',
            why: 'เพราะประโยคนี้ไม่มีกริยาหลัก หลัง have จึงใช้ช่อง 3 คือ been ส่วน were เป็นช่อง 2 ใช้กับเรื่องที่จบไปแล้ว เช่น We were at this hotel last week.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ยังไม่ได้ทำ และเคยไหม',
          text: 'have กับ has ในบทนี้เป็นกริยาช่วย จึงใส่ not และย้ายมาถามได้เอง ไม่ต้องใช้ did',
          points: [
            "ยังไม่ได้ทำ: I *haven't finished*. He *hasn't finished*. (ย่อมาจาก have not, has not)",
            'เคยไหม: *Have* you *ever* used this app? (คุณเคยใช้แอปนี้ไหม)',
            "ตอบ Yes, I *have*. หรือ No, I *haven't*."
          ],
          form: [
            "ยังไม่ได้ทำ: ประธาน + haven't, hasn't + V3",
            'เคยไหม: Have, Has + ประธาน + ever + V3?'
          ]
        }
      ],
      vocab: [
        { word: 'ever', meaning: 'เคย ใช้ในคำถาม' }
      ],
      questions: [
        {
          id: '19-07',
          rule: 'perf-not',
          text: 'They ___ cleaned the river.',
          thai: 'พวกเขายังไม่ได้ทำความสะอาดแม่น้ำ',
          choices: ["didn't", "haven't"],
          correct: "haven't",
          why: "เพราะ cleaned เป็นช่อง 3 จึงคู่กับ haven't ถ้าใช้ didn't กริยาต้องเป็นรูปเดิม เช่น They didn't clean the river yesterday.",
          retry: {
            id: '19-07r',
            rule: 'perf-not',
            text: 'She ___ bought the tickets.',
            thai: 'เธอยังไม่ได้ซื้อตั๋ว',
            choices: ["hasn't", "didn't"],
            correct: "hasn't",
            why: "เพราะ bought เป็นช่อง 3 จึงคู่กับ hasn't ถ้าใช้ didn't กริยาต้องเป็นรูปเดิม เช่น She didn't buy the tickets yesterday."
          }
        },
        {
          id: '19-08',
          rule: 'perf-ask',
          text: '___ you ever seen the sea?',
          thai: 'คุณเคยเห็นทะเลไหม',
          choices: ['Did', 'Have'],
          correct: 'Have',
          why: 'เพราะ seen เป็นช่อง 3 จึงถามด้วย Have ถ้าใช้ Did กริยาต้องเป็นรูปเดิม เช่น Did you see the sea yesterday?',
          retry: {
            id: '19-08r',
            rule: 'perf-ask',
            text: '___ the ice gone?',
            thai: 'น้ำแข็งหมดไปแล้วหรือยัง',
            choices: ['Has', 'Did'],
            correct: 'Has',
            why: 'เพราะ gone เป็นช่อง 3 และ the ice คือสิ่งเดียว จึงถามด้วย Has ถ้าใช้ Did กริยาต้องเป็นรูปเดิม เช่น Did the ice go?'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องเมืองริมทะเล',
          text: 'เมืองนี้แต่งขึ้น อ่านแล้วแยกว่าอะไรจบไปแล้ว อะไรยังเป็นอยู่ (happy แปลว่า มีความสุข)',
          points: []
        }
      ],
      vocab: [
        { word: 'by the sea', meaning: 'ริมทะเล (by บอกว่าอยู่ติดกับอะไร)' },
        { word: 'too', meaning: 'ด้วย เหมือนกัน (อยู่ท้ายประโยค)' }
      ],
      passage: `My father has lived in this city by the sea for 50 years. He has seen many storms. The summers are hotter now, and the beach is smaller.
Last year people here planted 500 trees by the sea. They have reduced plastic too, so the beach is cleaner than last year.
They haven't finished the work, but my father is happy.`,
      passageThai: `พ่อของฉันอยู่ในเมืองริมทะเลแห่งนี้มา 50 ปีแล้ว พ่อเห็นพายุมาหลายครั้ง ตอนนี้ฤดูร้อนร้อนขึ้น และชายหาดเล็กลง
ปีที่แล้วคนที่นี่ปลูกต้นไม้ริมทะเล 500 ต้น พวกเขาลดพลาสติกแล้วด้วย ชายหาดจึงสะอาดกว่าปีที่แล้ว
งานยังไม่เสร็จ แต่พ่อของฉันมีความสุข`,
      questions: [
        {
          id: '19-09',
          rule: 'read-detail',
          text: 'ตอนนี้พ่อยังอยู่ในเมืองนี้ไหม',
          choices: ['ยังอยู่', 'ย้ายไปแล้ว'],
          correct: 'ยังอยู่',
          why: 'เพราะในเรื่องบอกว่า My father has lived in this city for 50 years. ใช้ has กับ for คืออยู่มาจนถึงตอนนี้ ถ้าย้ายไปแล้วจะเป็น My father lived in this city.',
          retry: {
            id: '19-09r',
            rule: 'read-detail',
            text: 'ตอนนี้ฤดูร้อนเป็นอย่างไร',
            choices: ['ร้อนกว่าเดิม', 'เย็นกว่าเดิม'],
            correct: 'ร้อนกว่าเดิม',
            why: 'เพราะในเรื่องบอกว่า The summers are hotter now ส่วนสิ่งที่เล็กลงคือชายหาด'
          }
        },
        {
          id: '19-10',
          rule: 'read-detail',
          text: 'งานของคนในเมืองเสร็จหรือยัง',
          choices: ['เสร็จแล้ว', 'ยังไม่เสร็จ'],
          correct: 'ยังไม่เสร็จ',
          why: "เพราะในเรื่องบอกว่า They haven't finished the work ถ้าเสร็จแล้วจะเป็น They have finished the work.",
          retry: {
            id: '19-10r',
            rule: 'read-detail',
            text: 'ปีที่แล้วคนในเมืองทำอะไร',
            choices: ['ย้ายบ้าน', 'ปลูกต้นไม้'],
            correct: 'ปลูกต้นไม้',
            why: 'เพราะในเรื่องบอกว่า Last year people here planted 500 trees ในเรื่องไม่ได้พูดถึงการย้ายบ้าน'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: "กดฟังกี่ครั้งก็ได้ ฟังว่ามี n't หลัง have, has ไหม และฟังตัวเลขหลัง for, since",
          points: []
        }
      ],
      questions: [
        {
          id: '19-11',
          rule: 'listen-perf',
          text: 'รถไฟมาถึงหรือยัง',
          say: "The train hasn't arrived.",
          thai: 'รถไฟยังมาไม่ถึง',
          choices: ['ถึงแล้ว', 'ยังไม่ถึง'],
          correct: 'ยังไม่ถึง',
          why: "เพราะประโยคคือ The train hasn't arrived. ได้ยิน hasn't คือยังไม่ได้ทำ ถ้าถึงแล้วจะเป็น The train has arrived.",
          retry: {
            id: '19-11r',
            rule: 'listen-perf',
            text: 'หมอออกไปหรือยัง',
            say: 'The doctor has left.',
            thai: 'หมอออกไปแล้ว',
            choices: ['ออกไปแล้ว', 'ยังไม่ออก'],
            correct: 'ออกไปแล้ว',
            why: "เพราะประโยคคือ The doctor has left. ได้ยิน has คือทำแล้ว ถ้ายังไม่ออกจะเป็น The doctor hasn't left."
          }
        },
        {
          id: '19-12',
          rule: 'listen-long',
          text: 'ฉันทำงานที่นี่มานานเท่าไร',
          say: 'I have worked here for five years.',
          thai: 'ฉันทำงานที่นี่มา 5 ปีแล้ว',
          choices: ['5 เดือน', '5 ปี'],
          correct: '5 ปี',
          why: 'เพราะประโยคคือ I have worked here for five years. หลัง for คือ five years ถ้า 5 เดือนจะเป็น for five months',
          retry: {
            id: '19-12r',
            rule: 'listen-long',
            text: 'พวกเขาอยู่ที่นี่ตั้งแต่เมื่อไร',
            say: 'They have lived here since May.',
            thai: 'พวกเขาอยู่ที่นี่ตั้งแต่เดือนพฤษภาคม',
            choices: ['เดือนพฤษภาคม', 'เดือนมีนาคม'],
            correct: 'เดือนพฤษภาคม',
            why: 'เพราะประโยคคือ They have lived here since May. หลัง since คือ May เดือนพฤษภาคม ถ้าเดือนมีนาคมจะเป็น since March'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 18, 17 และ 16',
          points: []
        }
      ],
      questions: [
        {
          id: '19-t01',
          rule: 'perf-have',
          text: 'My mother ___ planted a tree at home.',
          thai: 'แม่ของฉันปลูกต้นไม้ที่บ้านแล้ว',
          choices: ['have', 'has', 'is'],
          correct: 'has',
          why: 'เพราะ My mother คือคนเดียว จึงใช้ has ส่วนหลายคนใช้ have เช่น My mother and father have planted a tree.'
        },
        {
          id: '19-t02',
          rule: 'perf-form',
          text: 'The shop has ___ plastic bags.',
          thai: 'ร้านนี้ลดถุงพลาสติกแล้ว',
          choices: ['reduced', 'reduce', 'reducing'],
          correct: 'reduced',
          why: 'เพราะหลัง has ต้องใช้กริยาช่อง 3 คือ reduced ต่างจากหลัง must ที่ใช้รูปเดิม เช่น The shop must reduce plastic bags.'
        },
        {
          id: '19-t03',
          rule: 'perf-special',
          text: 'The robot has ___ an email.',
          thai: 'หุ่นยนต์เขียนอีเมลแล้ว',
          choices: ['written', 'wrote', 'write'],
          correct: 'written',
          why: 'เพราะหลัง has ใช้ช่อง 3 คือ written ส่วน wrote เป็นช่อง 2 ใช้กับอดีต เช่น The robot wrote an email yesterday.'
        },
        {
          id: '19-t04',
          rule: 'perf-or-past',
          text: 'She ___ to the island last year.',
          thai: 'ปีที่แล้วเธอไปที่เกาะ',
          choices: ['went', 'has gone', 'gone'],
          correct: 'went',
          why: 'เพราะ last year เป็นเวลาที่จบไปแล้ว จึงใช้อดีตธรรมดาคือ went ถ้าไม่บอกเวลาใช้ has ได้ เช่น She has gone to the island.'
        },
        {
          id: '19-t05',
          rule: 'since-for',
          text: 'We have used this car ___ 3 years.',
          thai: 'พวกเราใช้รถคันนี้มา 3 ปีแล้ว',
          choices: ['since', 'for', 'at'],
          correct: 'for',
          why: 'เพราะ 3 years คือนับว่านานเท่าไร จึงใช้ for ถ้าบอกปีที่เริ่มใช้ since เช่น We have used this car since 2023.'
        },
        {
          id: '19-t06',
          rule: 'perf-not',
          text: 'I ___ seen that animal.',
          thai: 'ฉันยังไม่เคยเห็นสัตว์ตัวนั้น',
          choices: ["don't", "didn't", "haven't"],
          correct: "haven't",
          why: "เพราะ seen เป็นช่อง 3 จึงคู่กับ haven't ถ้าใช้ didn't กริยาต้องเป็นรูปเดิม เช่น I didn't see that animal yesterday."
        },
        {
          id: '19-t07',
          rule: 'perf-ask',
          text: 'ประโยคไหนถูก',
          thai: 'คุณเคยกินอาหารนี้ไหม',
          choices: ['Did you ever eaten this food?', 'Have you ever eaten this food?', 'Have you ever ate this food?'],
          correct: 'Have you ever eaten this food?',
          why: 'เพราะถามว่าเคยไหม ใช้ Have กับช่อง 3 คือ eaten ส่วน Did ใช้กับรูปเดิม เช่น Did you eat this food yesterday?'
        },
        {
          id: '19-t08',
          rule: 'conj-because',
          text: 'We must reduce plastic ___ sea animals eat it.',
          thai: 'พวกเราต้องลดพลาสติก เพราะสัตว์ทะเลกินมันเข้าไป',
          choices: ['so', 'because', 'or'],
          correct: 'because',
          why: 'เพราะสัตว์ทะเลกินพลาสติกเป็นเหตุ ข้างหน้าเหตุใช้ because ถ้าเอาผลไว้ข้างหลังใช้ so เช่น Sea animals eat plastic, so we must reduce it.'
        },
        {
          id: '19-t09',
          rule: 'freq-place',
          text: 'I ___ a bag to the market.',
          thai: 'ฉันเอาถุงไปตลาดเสมอ',
          choices: ['always take', 'take always', 'am always take'],
          correct: 'always take',
          why: 'เพราะ take เป็นกริยาหลัก always จึงอยู่ข้างหน้า และไม่ต้องมี am ถ้าไม่มีกริยาหลักจึงใช้ am เช่น I am always careful.'
        },
        {
          id: '19-t10',
          rule: 'est-most',
          text: 'The ___ animal in the world lives in the sea.',
          thai: 'สัตว์ที่ใหญ่ที่สุดในโลกอยู่ในทะเล',
          choices: ['bigger', 'most big', 'biggest'],
          correct: 'biggest',
          why: 'เพราะเทียบกับสัตว์ทั้งโลกและมี the จึงใช้ biggest ถ้าเทียบแค่ 2 ตัวใช้ bigger than เช่น This animal is bigger than that animal.'
        }
      ]
    }
  ]
};
