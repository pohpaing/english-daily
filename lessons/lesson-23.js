// เนื้อหาบทที่ 23 สังคมผู้สูงอายุ เรื่องและตัวเลขทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[23] = {
  title: 'to do / doing',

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
        { word: 'retire', meaning: 'เกษียณ' },
        { word: 'pension', meaning: 'เงินบำนาญ' },
        { word: 'population', meaning: 'ประชากร' },
        { word: 'grandmother', meaning: 'ยาย ย่า' },
        { word: 'nurse', meaning: 'พยาบาล' },
        { word: 'volunteer', meaning: 'อาสาสมัคร' },
        { word: 'wheelchair', meaning: 'รถเข็นคนนั่ง' },
        { word: 'lonely', meaning: 'เหงา' },
        { word: 'hobby', meaning: 'งานอดิเรก' },
        { word: 'take care of', meaning: 'ดูแล' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'กริยาที่ตามด้วย to',
          text: 'ภาษาไทยพูด "อยากไป" ได้เลย แต่อังกฤษต้องมี to คั่นระหว่างกริยา 2 ตัว',
          points: [
            'I *want to help*. (ฉันอยากช่วย)',
            'กริยาตัวแรกเปลี่ยนตามประธานและเวลา แต่หลัง to เป็นรูปเดิมเสมอ เช่น She *wants to help*. / She *wanted to help*.'
          ],
          form: [
            'ประธาน + want, need, plan, decide, hope + to + V1'
          ]
        },
        {
          heading: 'เคล็ดลับ: to ชี้ไปข้างหน้า',
          text: 'กริยากลุ่มนี้มักพูดถึงเรื่องที่ *ยังไม่ได้ทำ* อยากทำ วางแผนไว้ หรือหวังไว้',
          points: []
        }
      ],
      vocab: [
        { word: 'want', meaning: 'อยาก' },
        { word: 'need', meaning: 'จำเป็นต้อง' },
        { word: 'plan', meaning: 'วางแผน' },
        { word: 'decide', meaning: 'ตัดสินใจ' },
        { word: 'hope', meaning: 'หวัง' }
      ],
      questions: [
        {
          id: '23-01',
          rule: 'verb-to',
          text: 'My grandmother wants ___ her friends.',
          thai: 'ยายอยากเจอเพื่อน ๆ',
          choices: ['to see', 'seeing'],
          correct: 'to see',
          why: 'เพราะหลัง want ใช้ to ตามด้วยกริยาช่อง 1 ยายยังไม่ได้เจอ แค่อยากเจอ ส่วนกริยาเติม ing ใช้หลัง enjoy เช่น She enjoys seeing her friends.',
          retry: {
            id: '23-01r',
            rule: 'verb-to',
            text: 'We plan ___ a small house.',
            thai: 'พวกเราวางแผนจะซื้อบ้านหลังเล็ก',
            choices: ['buying', 'to buy'],
            correct: 'to buy',
            why: 'เพราะหลัง plan ใช้ to ตามด้วยกริยาช่อง 1 เป็นเรื่องที่ยังไม่ได้ทำ ส่วนกริยาเติม ing ใช้หลัง finish เช่น We finished buying food.'
          }
        },
        {
          id: '23-02',
          rule: 'verb-to',
          text: 'He decided ___ next year.',
          thai: 'เขาตัดสินใจว่าจะเกษียณปีหน้า',
          choices: ['retiring', 'to retire'],
          correct: 'to retire',
          why: 'เพราะหลัง decide ใช้ to ตามด้วยกริยาช่อง 1 เป็นเรื่องข้างหน้าที่ยังไม่ได้ทำ ส่วนกริยาเติม ing ใช้หลัง stop เช่น He stopped working.',
          retry: {
            id: '23-02r',
            rule: 'verb-to',
            text: 'They hope ___ here for a month.',
            thai: 'พวกเขาหวังว่าจะได้พักที่นี่หนึ่งเดือน',
            choices: ['to stay', 'staying'],
            correct: 'to stay',
            why: 'เพราะหลัง hope ใช้ to ตามด้วยกริยาช่อง 1 เป็นเรื่องที่ยังไม่เกิด ส่วนกริยาเติม ing ใช้หลัง enjoy เช่น They enjoy staying here.'
          }
        },
        {
          id: '23-03',
          rule: 'to-base',
          text: 'She needs to ___ medicine every day.',
          thai: 'เธอต้องกินยาทุกวัน',
          choices: ['take', 'takes'],
          correct: 'take',
          why: 'เพราะหลัง to ใช้รูปเดิม ตัวที่เติม s ตาม She คือ needs ไปแล้ว ถ้าไม่มี need จึงเติม s ที่ take เช่น She takes medicine every day.',
          retry: {
            id: '23-03r',
            rule: 'to-base',
            text: 'He wanted to ___ home yesterday.',
            thai: 'เมื่อวานเขาอยากกลับบ้าน',
            choices: ['went', 'go'],
            correct: 'go',
            why: 'เพราะหลัง to ใช้รูปเดิม คำที่บอกอดีตคือ wanted ไปแล้ว ถ้าไม่มี want จึงใช้ went เช่น He went home yesterday.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'กริยาที่ตามด้วย ing',
          text: 'กริยาบางคำไม่ใช้ to แต่ให้คำข้างหลังเติม ing',
          points: [
            'I *enjoy helping* people. (ฉันชอบช่วยคน)',
            'He *stopped playing* football. (เขาเลิกเล่นฟุตบอล)'
          ],
          form: [
            'ประธาน + enjoy, finish, stop, avoid + Ving'
          ]
        },
        {
          heading: 'เคล็ดลับ: ing คือเรื่องที่ทำอยู่หรือทำแล้ว',
          text: 'จะสนุก ทำเสร็จ หรือเลิกได้ ต้อง *เคยทำก่อน* ส่วน avoid (เลี่ยง) ไม่เข้าเคล็ดนี้ ต้องจำ',
          points: [
            'like, love, start ใช้ได้ทั้งสองแบบ เว็บนี้จึงไม่ให้เลือก เช่น I like *to read*. หรือ I like *reading*.',
            'ระวัง stop to แปลว่า "หยุดเพื่อไปทำ" เช่น He *stopped to call* me. (เขาหยุดเพื่อโทรหาฉัน)'
          ]
        }
      ],
      vocab: [
        { word: 'enjoy', meaning: 'ชอบ สนุกกับ' },
        { word: 'finish', meaning: 'ทำเสร็จ' },
        { word: 'stop', meaning: 'หยุด เลิก' },
        { word: 'avoid', meaning: 'หลีกเลี่ยง' }
      ],
      questions: [
        {
          id: '23-04',
          rule: 'verb-ing',
          text: 'My father enjoys ___ coffee trees.',
          thai: 'พ่อชอบปลูกต้นกาแฟ',
          choices: ['to grow', 'growing'],
          correct: 'growing',
          why: 'เพราะหลัง enjoy ใช้กริยาเติม ing พ่อปลูกอยู่แล้วจึงสนุกกับมัน ส่วน to ใช้หลัง want เช่น My father wants to grow coffee trees.',
          retry: {
            id: '23-04r',
            rule: 'verb-ing',
            text: 'They enjoy ___ TV at night.',
            thai: 'พวกเขาชอบดูทีวีตอนกลางคืน',
            choices: ['watching', 'to watch'],
            correct: 'watching',
            why: 'เพราะหลัง enjoy ใช้กริยาเติม ing ส่วน to ใช้หลัง want เช่น They want to watch TV.'
          }
        },
        {
          id: '23-05',
          rule: 'verb-ing',
          text: 'I finished ___ the email.',
          thai: 'ฉันเขียนอีเมลเสร็จแล้ว',
          choices: ['writing', 'to write'],
          correct: 'writing',
          why: 'เพราะหลัง finish ใช้กริยาเติม ing ต้องเขียนไปแล้วจึงเสร็จได้ ส่วน to ใช้กับเรื่องที่ยังไม่ได้ทำ เช่น I need to write an email.',
          retry: {
            id: '23-05r',
            rule: 'verb-ing',
            text: 'เขาไม่ขับรถอีกแล้ว: He stopped ___ last year.',
            thai: 'เขาเลิกขับรถเมื่อปีที่แล้ว',
            choices: ['to drive', 'driving'],
            correct: 'driving',
            why: 'เพราะ stop แปลว่า "เลิก" ใช้กริยาเติม ing ถ้าใช้ to แปลว่าหยุดเพื่อไปทำอย่างอื่น เช่น He stopped to buy water.'
          }
        },
        {
          id: '23-06',
          rule: 'verb-ing',
          text: 'You must avoid ___ your password.',
          thai: 'คุณต้องเลี่ยงการส่งรหัสผ่านให้คนอื่น',
          choices: ['to send', 'sending'],
          correct: 'sending',
          why: 'เพราะหลัง avoid ใช้กริยาเติม ing คำนี้ต้องจำ ส่วน to ใช้หลัง need เช่น You need to change your password.',
          retry: {
            id: '23-06r',
            rule: 'verb-ing',
            text: 'She avoids ___ plastic bags.',
            thai: 'เธอเลี่ยงการใช้ถุงพลาสติก',
            choices: ['using', 'to use'],
            correct: 'using',
            why: 'เพราะหลัง avoid ใช้กริยาเติม ing คำนี้ต้องจำ ส่วน to ใช้หลัง plan เช่น She plans to use an old bag.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'หลัง for, at, about, without',
          text: 'คำสั้น ๆ พวกนี้ปกติตามด้วยคำนาม ถ้าจะตามด้วยกริยา ให้เติม ing',
          points: [
            'Thank you *for calling*. (ขอบคุณที่โทรมา)',
            'She is good *at playing* football. (เธอเล่นฟุตบอลเก่ง)',
            'ing ทำให้กริยากลายเป็นคำนาม แปลว่า "การ..." เช่น *helping* การช่วย'
          ],
          form: [
            'for, at, about, without + Ving'
          ]
        }
      ],
      vocab: [
        { word: 'about', meaning: 'เกี่ยวกับ' },
        { word: 'without', meaning: 'โดยไม่' },
        { word: 'good at', meaning: 'เก่งเรื่อง' }
      ],
      questions: [
        {
          id: '23-07',
          rule: 'prep-ing',
          text: 'Thank you for ___ care of my mother.',
          thai: 'ขอบคุณที่ดูแลแม่ของฉัน',
          choices: ['take', 'taking'],
          correct: 'taking',
          why: 'เพราะหลัง for ใช้กริยาเติม ing ส่วนรูปเดิมใช้หลัง to เช่น I want to take care of my mother.',
          retry: {
            id: '23-07r',
            rule: 'prep-ing',
            text: 'He is good at ___ stories.',
            thai: 'เขาเขียนเรื่องเก่ง',
            choices: ['writing', 'write'],
            correct: 'writing',
            why: 'เพราะหลัง at ใช้กริยาเติม ing ส่วนรูปเดิมใช้หลัง can เช่น He can write stories.'
          }
        },
        {
          id: '23-08',
          rule: 'prep-ing',
          text: 'She left without ___ the door.',
          thai: 'เธอออกไปโดยไม่ได้ล็อกประตู',
          choices: ['locking', 'lock'],
          correct: 'locking',
          why: "เพราะหลัง without ใช้กริยาเติม ing ส่วนรูปเดิมใช้หลัง didn't เช่น She didn't lock the door.",
          retry: {
            id: '23-08r',
            rule: 'prep-ing',
            text: 'We talked about ___ to the beach.',
            thai: 'พวกเราคุยกันเรื่องไปชายหาด',
            choices: ['go', 'going'],
            correct: 'going',
            why: 'เพราะหลัง about ใช้กริยาเติม ing ส่วนรูปเดิมใช้หลัง to เช่น We want to go to the beach.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'บอกว่า "เพื่อ" ด้วย to',
          text: 'อยากบอกว่าทำไปเพื่ออะไร ใช้ to ตามด้วยกริยาช่อง 1',
          points: [
            'I went to the shop *to buy* rice. (ฉันไปร้านเพื่อซื้อข้าว)',
            'for ก็แปลว่า "เพื่อ" แต่ตามด้วยสิ่งของหรือคน เช่น I bought this *for* my mother.',
            'จึงไม่พูดว่า for buy'
          ],
          form: [
            'ประธาน + กริยาหลัก + ... + to + V1'
          ]
        }
      ],
      questions: [
        {
          id: '23-09',
          rule: 'to-purpose',
          text: 'She went to the hospital ___ a doctor.',
          thai: 'เธอไปโรงพยาบาลเพื่อหาหมอ',
          choices: ['for see', 'to see'],
          correct: 'to see',
          why: 'เพราะบอกว่า "เพื่อ" ทำอะไร ใช้ to ตามด้วยกริยาช่อง 1 ส่วน for ตามด้วยสิ่งของหรือคน เช่น She went there for medicine.',
          retry: {
            id: '23-09r',
            rule: 'to-purpose',
            text: 'I use this app ___ English.',
            thai: 'ฉันใช้แอปนี้เพื่อเรียนภาษาอังกฤษ',
            choices: ['to learn', 'for learn'],
            correct: 'to learn',
            why: 'เพราะบอกว่า "เพื่อ" ทำอะไร ใช้ to ตามด้วยกริยาช่อง 1 ส่วน for ตามด้วยสิ่งของหรือคน เช่น I use this app for work.'
          }
        },
        {
          id: '23-10',
          rule: 'to-purpose',
          text: 'He called me ___ for help.',
          thai: 'เขาโทรหาฉันเพื่อขอความช่วยเหลือ',
          choices: ['to ask', 'asked'],
          correct: 'to ask',
          why: 'เพราะ called เป็นกริยาหลักแล้ว ส่วนที่บอกว่า "เพื่อ" จึงใช้ to ask ถ้าใช้ asked ต้องมี and คั่น เช่น He called me and asked for help.',
          retry: {
            id: '23-10r',
            rule: 'to-purpose',
            text: 'The volunteers came ___ us.',
            thai: 'อาสาสมัครมาเพื่อช่วยพวกเรา',
            choices: ['helped', 'to help'],
            correct: 'to help',
            why: 'เพราะ came เป็นกริยาหลักแล้ว ส่วนที่บอกว่า "เพื่อ" จึงใช้ to help ถ้าใช้ helped ต้องมี and คั่น เช่น They came and helped us.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 5',
      teach: [
        {
          heading: 'ขึ้นต้นประโยคด้วย ing',
          text: 'กริยาเติม ing เป็นประธานได้ แปลว่า "การ..."',
          points: [
            '*Swimming* is fun. (การว่ายน้ำสนุก)',
            '*Reading books is* my hobby. (การอ่านหนังสือคืองานอดิเรกของฉัน)'
          ],
          form: [
            'Ving + ... + is + คำบอกลักษณะหรือสิ่งของ'
          ]
        },
        {
          heading: 'เคล็ดลับ: "การ..." นับเป็นเรื่องเดียว',
          text: 'จึงใช้ is เสมอเมื่อมีการกระทำเดียว ไม่ต้องดูคำที่อยู่ติดกับ is',
          points: [
            'Reading *books* is ... คำว่า books มีหลายเล่ม แต่ประธานคือ "การอ่าน"'
          ]
        }
      ],
      questions: [
        {
          id: '23-11',
          rule: 'ing-subject',
          text: '___ every day is good for you.',
          thai: 'การเดินทุกวันดีต่อคุณ',
          choices: ['Walk', 'Walking'],
          correct: 'Walking',
          why: 'เพราะเป็นประธานของ is แปลว่า "การเดิน" จึงเติม ing ถ้าเป็นคำสั่งใช้รูปเดิมและไม่มี is เช่น Walk every day.',
          retry: {
            id: '23-11r',
            rule: 'ing-subject',
            text: '___ at night is not safe.',
            thai: 'การขับรถตอนกลางคืนไม่ปลอดภัย',
            choices: ['Driving', 'Drive'],
            correct: 'Driving',
            why: 'เพราะเป็นประธานของ is แปลว่า "การขับรถ" จึงเติม ing ถ้าเป็นคำสั่งใช้รูปเดิมและไม่มี is เช่น Drive slowly at night.'
          }
        },
        {
          id: '23-12',
          rule: 'ing-subject',
          text: 'Taking care of animals ___ not easy.',
          thai: 'การดูแลสัตว์ไม่ง่าย',
          choices: ['is', 'are'],
          correct: 'is',
          why: 'เพราะประธานคือ Taking care แปลว่า "การดูแล" นับเป็นเรื่องเดียว ไม่ใช่ animals ถ้าสัตว์เป็นประธานจึงใช้ are เช่น Animals are not easy to take care of.',
          retry: {
            id: '23-12r',
            rule: 'ing-subject',
            text: 'Growing trees ___ my hobby.',
            thai: 'การปลูกต้นไม้คืองานอดิเรกของฉัน',
            choices: ['are', 'is'],
            correct: 'is',
            why: 'เพราะประธานคือ Growing แปลว่า "การปลูก" นับเป็นเรื่องเดียว ไม่ใช่ trees ถ้าต้นไม้เป็นประธานจึงใช้ are เช่น The trees are big.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องของยาย Da',
          text: 'เรื่องนี้แต่งขึ้น อ่านแล้วแยกว่าใครอยากทำอะไร (over แปลว่า มากกว่า, son แปลว่า ลูกชาย)',
          points: []
        }
      ],
      vocab: [
        { word: 'with', meaning: 'กับ ที่มี หรือด้วย ดูคำข้างหลัง เช่น a city with a river (เมืองที่มีแม่น้ำ)' }
      ],
      passage: `Da lives in a city with a population of 90,000. Many people there are over 60.
Da was a nurse. She retired in 2024, and she was lonely at home. Now she is a volunteer at the hospital. She enjoys talking to sick people.
Her son wants to buy a robot to help her at home. "I don't need a robot," she says. "I need to see my friends!"`,
      passageThai: `Da อยู่ในเมืองที่มีประชากร 90,000 คน หลายคนที่นั่นอายุมากกว่า 60 ปี
Da เคยเป็นพยาบาล เธอเกษียณในปี 2024 และเธอเหงาตอนอยู่บ้าน ตอนนี้เธอเป็นอาสาสมัครที่โรงพยาบาล เธอชอบคุยกับคนป่วย
ลูกชายอยากซื้อหุ่นยนต์มาช่วยเธอที่บ้าน เธอพูดว่า "แม่ไม่ต้องการหุ่นยนต์ แม่ต้องการเจอเพื่อน ๆ"`,
      questions: [
        {
          id: '23-13',
          rule: 'read-detail',
          text: 'ตอนนี้ Da ไปโรงพยาบาลเพราะอะไร',
          choices: ['เธอป่วย', 'เธอเป็นอาสาสมัคร'],
          correct: 'เธอเป็นอาสาสมัคร',
          why: 'เพราะในเรื่องบอกว่า Now she is a volunteer at the hospital. ถ้าป่วยจะเป็น She is sick.',
          retry: {
            id: '23-13r',
            rule: 'read-detail',
            text: 'ก่อนเกษียณ Da ทำงานอะไร',
            choices: ['พยาบาล', 'หมอ'],
            correct: 'พยาบาล',
            why: 'เพราะในเรื่องบอกว่า Da was a nurse. ใช้ was เพราะเป็นงานเก่า ถ้ายังทำอยู่จะเป็น Da is a nurse.'
          }
        },
        {
          id: '23-14',
          rule: 'read-detail',
          text: 'ใครอยากซื้อหุ่นยนต์',
          choices: ['ลูกชาย', 'Da'],
          correct: 'ลูกชาย',
          why: "เพราะในเรื่องบอกว่า Her son wants to buy a robot ส่วน Da พูดว่า I don't need a robot",
          retry: {
            id: '23-14r',
            rule: 'read-detail',
            text: 'Da บอกว่าตัวเองต้องการอะไร',
            choices: ['มีหุ่นยนต์', 'เจอเพื่อน'],
            correct: 'เจอเพื่อน',
            why: "เพราะเธอพูดว่า I need to see my friends! ส่วนหุ่นยนต์เธอพูดว่า I don't need"
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ได้ยิน want to, plan to มักยังไม่ได้ทำ ได้ยิน finish, stop ตามด้วย ing คือทำมาแล้ว',
          points: []
        }
      ],
      questions: [
        {
          id: '23-15',
          rule: 'listen-plan',
          text: 'เธอเกษียณแล้วหรือยัง',
          say: 'She plans to retire next year.',
          thai: 'เธอวางแผนจะเกษียณปีหน้า',
          choices: ['เกษียณแล้ว', 'ยังไม่เกษียณ'],
          correct: 'ยังไม่เกษียณ',
          why: 'เพราะประโยคคือ She plans to retire next year. plans to คือวางแผนไว้ ยังไม่ได้ทำ ถ้าเกษียณแล้วจะเป็น She retired last year.',
          retry: {
            id: '23-15r',
            rule: 'listen-plan',
            text: 'เขาซื้อรถเข็นแล้วหรือยัง',
            say: 'He wants to buy a wheelchair for his mother.',
            thai: 'เขาอยากซื้อรถเข็นให้แม่',
            choices: ['ยังไม่ได้ซื้อ', 'ซื้อแล้ว'],
            correct: 'ยังไม่ได้ซื้อ',
            why: 'เพราะประโยคคือ He wants to buy a wheelchair for his mother. wants to คืออยาก ยังไม่ได้ทำ ถ้าซื้อแล้วจะเป็น He bought a wheelchair.'
          }
        },
        {
          id: '23-16',
          rule: 'listen-plan',
          text: 'บ้านทำความสะอาดเสร็จหรือยัง',
          say: 'We finished cleaning the house.',
          thai: 'พวกเราทำความสะอาดบ้านเสร็จแล้ว',
          choices: ['เสร็จแล้ว', 'ยังไม่เสร็จ'],
          correct: 'เสร็จแล้ว',
          why: 'เพราะประโยคคือ We finished cleaning the house. finished ตามด้วย ing คือทำเสร็จแล้ว ถ้ายังไม่เสร็จจะเป็น We need to clean the house.',
          retry: {
            id: '23-16r',
            rule: 'listen-plan',
            text: 'ตอนนี้เขายังทำงานอยู่ไหม',
            say: 'He stopped working last month.',
            thai: 'เขาเลิกทำงานเมื่อเดือนที่แล้ว',
            choices: ['ยังทำอยู่', 'เลิกแล้ว'],
            correct: 'เลิกแล้ว',
            why: 'เพราะประโยคคือ He stopped working last month. stopped ตามด้วย ing คือเลิกทำ ถ้ายังทำอยู่จะเป็น He works every day.'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 22, 21 และ 20',
          points: []
        }
      ],
      questions: [
        {
          id: '23-t01',
          rule: 'verb-to',
          text: 'Many people hope ___ a good pension.',
          thai: 'หลายคนหวังว่าจะมีเงินบำนาญที่ดี',
          choices: ['to have', 'having', 'have'],
          correct: 'to have',
          why: 'เพราะหลัง hope ใช้ to ตามด้วยกริยาช่อง 1 เป็นเรื่องที่ยังไม่เกิด ส่วนกริยาเติม ing ใช้หลัง enjoy เช่น They enjoy having free time.'
        },
        {
          id: '23-t02',
          rule: 'verb-ing',
          text: 'My grandmother enjoys ___ food for us.',
          thai: 'ยายชอบทำอาหารให้พวกเรา',
          choices: ['make', 'to make', 'making'],
          correct: 'making',
          why: 'เพราะหลัง enjoy ใช้กริยาเติม ing ส่วน to ใช้หลัง want เช่น My grandmother wants to make food.'
        },
        {
          id: '23-t03',
          rule: 'to-base',
          text: 'My brother wants to ___ a nurse.',
          thai: 'พี่ชายอยากเป็นพยาบาล',
          choices: ['is', 'be', 'was'],
          correct: 'be',
          why: 'เพราะหลัง to ใช้รูปเดิม และรูปเดิมของ am, is, are คือ be ถ้าไม่มี to จึงใช้ is เช่น My brother is a nurse.'
        },
        {
          id: '23-t04',
          rule: 'prep-ing',
          text: 'He sent the file without ___ it.',
          thai: 'เขาส่งไฟล์โดยไม่ได้ตรวจดู',
          choices: ['check', 'checking', 'checked'],
          correct: 'checking',
          why: "เพราะหลัง without ใช้กริยาเติม ing ส่วนรูปเดิมใช้หลัง didn't เช่น He didn't check the file."
        },
        {
          id: '23-t05',
          rule: 'to-purpose',
          text: 'She saves money ___ a wheelchair.',
          thai: 'เธอเก็บเงินเพื่อซื้อรถเข็น',
          choices: ['for buy', 'buys', 'to buy'],
          correct: 'to buy',
          why: 'เพราะบอกว่า "เพื่อ" ทำอะไร ใช้ to ตามด้วยกริยาช่อง 1 ส่วน for ตามด้วยสิ่งของหรือคน เช่น She saves money for her mother.'
        },
        {
          id: '23-t06',
          rule: 'ing-subject',
          text: 'ประโยคไหนถูก',
          thai: 'การช่วยผู้สูงอายุคืองานของฉัน',
          choices: ['Helping older people is my job.', 'Help older people is my job.', 'Helping older people are my job.'],
          correct: 'Helping older people is my job.',
          why: 'เพราะประธานคือ "การช่วย" จึงใช้ Helping และนับเป็นเรื่องเดียวจึงใช้ is ถ้า older people เป็นประธานจึงใช้ are เช่น Older people are busy.'
        },
        {
          id: '23-t07',
          rule: 'verb-ing',
          text: 'He is lonely, but he avoids ___ to people.',
          thai: 'เขาเหงา แต่เขาเลี่ยงการคุยกับคนอื่น',
          choices: ['to talk', 'talking', 'talks'],
          correct: 'talking',
          why: 'เพราะหลัง avoid ใช้กริยาเติม ing ส่วน to ใช้หลัง want เช่น He wants to talk to people.'
        },
        {
          id: '23-t08',
          rule: 'if2-base',
          text: 'If I had a robot, I would ___ it every day.',
          thai: 'ถ้าฉันมีหุ่นยนต์ ฉันจะใช้มันทุกวัน',
          choices: ['use', 'used', 'uses'],
          correct: 'use',
          why: 'เพราะหลัง would ใช้กริยาช่อง 1 เสมอ ส่วนกริยาช่อง 2 ใช้หลัง if เช่น If I used a robot, I would have more time.'
        },
        {
          id: '23-t09',
          rule: 'rel-verb',
          text: 'I know a nurse who ___ at night.',
          thai: 'ฉันรู้จักพยาบาลที่ทำงานตอนกลางคืน',
          choices: ['work', 'working', 'works'],
          correct: 'works',
          why: 'เพราะคนทำงานคือ a nurse คนเดียว กริยาหลัง who จึงเติม s ถ้าหลายคนไม่เติม เช่น I know nurses who work at night.'
        },
        {
          id: '23-t10',
          rule: 'pass-past',
          text: 'This wheelchair ___ made in 2020.',
          thai: 'รถเข็นคันนี้ถูกผลิตในปี 2020',
          choices: ['is', 'was', 'were'],
          correct: 'was',
          why: 'เพราะปี 2020 ผ่านไปแล้ว และรถเข็นคันเดียวจึงใช้ was ถ้าเป็นเรื่องปัจจุบันใช้ is เช่น This wheelchair is made in Thailand.'
        }
      ]
    }
  ]
};
