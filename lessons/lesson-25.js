// เนื้อหาบทที่ 25 การเรียนและงานวิจัย เรื่องและตัวเลขทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[25] = {
  title: 'จุดหลอก 1: ประธาน กริยา และเวลา',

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
        { word: 'university', meaning: 'มหาวิทยาลัย' },
        { word: 'student', meaning: 'นักเรียน นักศึกษา' },
        { word: 'professor', meaning: 'อาจารย์มหาวิทยาลัย' },
        { word: 'research', meaning: 'งานวิจัย' },
        { word: 'survey', meaning: 'แบบสำรวจ' },
        { word: 'result', meaning: 'ผลลัพธ์' },
        { word: 'project', meaning: 'โครงการ' },
        { word: 'problem', meaning: 'ปัญหา' },
        { word: 'increase', meaning: 'เพิ่มขึ้น' },
        { word: 'several', meaning: 'หลาย' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'หาประธานตัวจริง',
          text: 'ข้อสอบชอบใส่คำคั่นระหว่างประธานกับกริยา เพื่อให้เรามองผิดตัว',
          points: [
            '*The bags* (in this shop) *are* cheap. (กระเป๋าในร้านนี้ราคาถูก)',
            '*The door* (of the rooms) *is* old. ดู The door ไม่ใช่ rooms',
            'มี and เชื่อม 2 คน 2 สิ่ง นับเป็นหลาย เช่น Ann *and* Ben *are* late.'
          ],
          form: [
            'ประธานตัวจริง + (of, in, with ...) + กริยา'
          ]
        },
        {
          heading: 'เคล็ดลับ: ใส่วงเล็บแล้วข้ามไป',
          text: 'เจอ of, in, with, near หลังประธาน ให้ใส่วงเล็บตั้งแต่คำนั้นไปจนถึงกริยา เหมือนที่ทำในบทที่ 21',
          points: []
        }
      ],
      questions: [
        {
          id: '25-01',
          rule: 'subj-real',
          text: 'The results of the survey ___ good.',
          thai: 'ผลของแบบสำรวจดี',
          choices: ['is', 'are'],
          correct: 'are',
          why: 'เพราะประธานตัวจริงคือ The results มีหลายอย่าง ส่วน of the survey ใส่วงเล็บแล้วข้ามไป ถ้ามีผลเดียวใช้ is เช่น The result of the survey is good.',
          retry: {
            id: '25-01r',
            rule: 'subj-real',
            text: 'The price of these phones ___ high.',
            thai: 'ราคาของโทรศัพท์พวกนี้สูง',
            choices: ['is', 'are'],
            correct: 'is',
            why: 'เพราะประธานตัวจริงคือ The price มีอย่างเดียว ส่วน of these phones ใส่วงเล็บแล้วข้ามไป ถ้าโทรศัพท์เป็นประธานใช้ are เช่น These phones are expensive.'
          }
        },
        {
          id: '25-02',
          rule: 'subj-real',
          text: 'The student with two bags ___ here.',
          thai: 'นักศึกษาที่มีกระเป๋า 2 ใบเรียนที่นี่',
          choices: ['study', 'studies'],
          correct: 'studies',
          why: 'เพราะประธานตัวจริงคือ The student คนเดียว กริยาจึงเติม s ส่วน with two bags ใส่วงเล็บแล้วข้ามไป ถ้าหลายคนไม่เติม เช่น The students study here.',
          retry: {
            id: '25-02r',
            rule: 'subj-real',
            text: 'The houses near the river ___ new.',
            thai: 'บ้านใกล้แม่น้ำเป็นบ้านใหม่',
            choices: ['are', 'is'],
            correct: 'are',
            why: 'เพราะประธานตัวจริงคือ The houses หลายหลัง ส่วน near the river ใส่วงเล็บแล้วข้ามไป ถ้าหลังเดียวใช้ is เช่น The house near the river is new.'
          }
        },
        {
          id: '25-03',
          rule: 'subj-and',
          text: 'The professor and the student ___ in the meeting.',
          thai: 'อาจารย์กับนักศึกษาอยู่ในที่ประชุม',
          choices: ['are', 'is'],
          correct: 'are',
          why: 'เพราะมี and เชื่อม 2 คน นับเป็นหลายคน จึงใช้ are ถ้าอยู่คนเดียวใช้ is เช่น The student is in the meeting.',
          retry: {
            id: '25-03r',
            rule: 'subj-and',
            text: 'My mother and my father ___ coffee every morning.',
            thai: 'แม่กับพ่อดื่มกาแฟทุกเช้า',
            choices: ['drinks', 'drink'],
            correct: 'drink',
            why: 'เพราะมี and เชื่อม 2 คน นับเป็นหลายคน กริยาจึงไม่เติม s ถ้าคนเดียวเติม เช่น My father drinks coffee every morning.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'คำที่ดูเหมือนหลาย แต่นับเป็นหนึ่ง',
          text: 'each, every, everyone, one of แปลแล้วเหมือนมีหลายคน แต่ภาษาอังกฤษมองทีละคน จึงใช้กริยาแบบคนเดียว',
          points: [
            '*Everyone is* here. (ทุกคนอยู่ที่นี่)',
            '*One* of the cars *is* old. (รถคันหนึ่งเก่า) ดูที่ One ไม่ใช่ cars',
            '*Both* cars *are* old. (รถทั้งสองคันเก่า)'
          ],
          form: [
            'นับเป็นหนึ่ง: Each, Every + สิ่งเดียว + is',
            'นับเป็นหนึ่ง: One of + หลายสิ่ง + is',
            'นับเป็นหลาย: Both, Several, Many + หลายสิ่ง + are'
          ]
        },
        {
          heading: 'เคล็ดลับ: every กับ one ลงท้ายด้วยกริยาแบบ he',
          text: 'เจอ each, every, one ให้คิดว่าเป็น he, she, it แล้วใช้ is, has หรือเติม s ได้เลย',
          points: []
        }
      ],
      vocab: [
        { word: 'each', meaning: 'แต่ละ' },
        { word: 'every', meaning: 'ทุก' },
        { word: 'everyone', meaning: 'ทุกคน' },
        { word: 'one of', meaning: 'หนึ่งใน' },
        { word: 'both', meaning: 'ทั้งสอง' }
      ],
      questions: [
        {
          id: '25-04',
          rule: 'subj-each',
          text: 'Each student ___ a computer.',
          thai: 'นักศึกษาแต่ละคนมีคอมพิวเตอร์',
          choices: ['has', 'have'],
          correct: 'has',
          why: 'เพราะ each มองทีละคน จึงใช้ has เหมือน he, she ถ้าพูดรวมหลายคนใช้ have เช่น The students have computers.',
          retry: {
            id: '25-04r',
            rule: 'subj-each',
            text: 'Every house on this road ___ a solar panel.',
            thai: 'บ้านทุกหลังบนถนนนี้มีแผงโซลาร์',
            choices: ['have', 'has'],
            correct: 'has',
            why: 'เพราะ every มองทีละหลัง จึงใช้ has เหมือน it ถ้าพูดรวมหลายหลังใช้ have เช่น The houses have solar panels.'
          }
        },
        {
          id: '25-05',
          rule: 'subj-one-of',
          text: 'One of the projects ___ late.',
          thai: 'โครงการหนึ่งล่าช้า',
          choices: ['are', 'is'],
          correct: 'is',
          why: 'เพราะประธานคือ One โครงการเดียว ไม่ใช่ projects ที่อยู่ติดกัน ถ้าล่าช้าสองโครงการใช้ are เช่น Two of the projects are late.',
          retry: {
            id: '25-05r',
            rule: 'subj-one-of',
            text: 'One of my friends ___ in Japan.',
            thai: 'เพื่อนคนหนึ่งของฉันอยู่ที่ญี่ปุ่น',
            choices: ['lives', 'live'],
            correct: 'lives',
            why: 'เพราะประธานคือ One คนเดียว ไม่ใช่ friends ที่อยู่ติดกัน จึงเติม s ถ้าหลายคนไม่เติม เช่น My friends live in Japan.'
          }
        },
        {
          id: '25-06',
          rule: 'subj-several',
          text: 'Several problems ___ every year.',
          thai: 'ปัญหาหลายอย่างเกิดขึ้นทุกปี',
          choices: ['happens', 'happen'],
          correct: 'happen',
          why: 'เพราะ several แปลว่าหลาย กริยาจึงไม่เติม s ถ้าใช้ every ต้องเติม เช่น Every problem happens for a reason.',
          retry: {
            id: '25-06r',
            rule: 'subj-several',
            text: 'Both hotels ___ near the station.',
            thai: 'โรงแรมทั้งสองแห่งอยู่ใกล้สถานี',
            choices: ['are', 'is'],
            correct: 'are',
            why: 'เพราะ both คือสองแห่ง นับเป็นหลาย จึงใช้ are ถ้าใช้ each ต้องใช้ is เช่น Each hotel is near the station.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'คำบอกเวลาชี้รูปกริยา',
          text: 'ก่อนดูตัวเลือก ให้หาคำบอกเวลาในประโยค คำนั้นมักบอกคำตอบ',
          points: [
            'every day, usually ใช้กริยาช่อง 1: He *works* every day.',
            'now ใช้ is, are กับ ing: He *is working* now.',
            'yesterday, last year, in 2020 ใช้กริยาช่อง 2: He *worked* here in 2020.',
            'since, for ที่ยังทำอยู่ ใช้ have, has กับกริยาช่อง 3: He *has worked* here since 2020.',
            'tomorrow, next year ใช้ will: He *will work* tomorrow.'
          ]
        },
        {
          heading: 'เคล็ดลับ: ระวัง in 2020 กับ since 2020',
          text: 'in 2020 คือเกิดในปีนั้นและจบแล้ว ส่วน since 2020 คือเริ่มปีนั้นและยังไม่จบ',
          points: []
        }
      ],
      questions: [
        {
          id: '25-07',
          rule: 'time-clue',
          text: 'The professor ___ this university since 2020.',
          thai: 'อาจารย์ช่วยมหาวิทยาลัยนี้มาตั้งแต่ปี 2020',
          choices: ['helped', 'has helped'],
          correct: 'has helped',
          why: 'เพราะ since 2020 คือเริ่มปีนั้นและยังทำอยู่ จึงใช้ has กับกริยาช่อง 3 ถ้าจบไปแล้วใช้ in เช่น He helped this university in 2020.',
          retry: {
            id: '25-07r',
            rule: 'time-clue',
            text: 'I ___ this project last month.',
            thai: 'ฉันทำโครงการนี้เสร็จเมื่อเดือนที่แล้ว',
            choices: ['finished', 'have finished'],
            correct: 'finished',
            why: 'เพราะ last month เป็นเวลาที่จบไปแล้ว จึงใช้กริยาช่อง 2 ถ้าไม่บอกเวลาใช้ have ได้ เช่น I have finished this project.'
          }
        },
        {
          id: '25-08',
          rule: 'time-clue',
          text: 'The students ___ a survey now.',
          thai: 'ตอนนี้นักศึกษากำลังทำแบบสำรวจ',
          choices: ['do', 'are doing'],
          correct: 'are doing',
          why: 'เพราะ now คือกำลังทำอยู่ จึงใช้ are กับกริยาเติม ing ถ้าทำเป็นประจำใช้กริยาช่อง 1 เช่น The students do a survey every year.',
          retry: {
            id: '25-08r',
            rule: 'time-clue',
            text: 'The price of food ___ next year.',
            thai: 'ปีหน้าราคาอาหารจะเพิ่มขึ้น',
            choices: ['will increase', 'increased'],
            correct: 'will increase',
            why: 'เพราะ next year ยังไม่มาถึง จึงใช้ will ถ้าผ่านไปแล้วใช้กริยาช่อง 2 เช่น The price of food increased last year.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: '1 ประธาน ต่อ 1 กริยา',
          text: 'ภาษาไทยวางกริยาหลายตัวต่อกันได้ แต่ประโยคอังกฤษมีกริยาของประธานได้ตัวเดียว ตัวที่สองต้องมีคำเชื่อม',
          points: [
            'ผิด: The man lives here is a doctor. มี lives กับ is ชนกัน',
            'ถูก: The man *who lives here* is a doctor.',
            'มีกริยาเกินผิด *ไม่มีกริยาเลยก็ผิด* เช่น She very busy. ต้องเป็น She *is* very busy.'
          ],
          form: [
            'ประธาน + (who, which, that + กริยา) + กริยาของประโยค'
          ]
        },
        {
          heading: 'เคล็ดลับ: ถาม 3 ข้อก่อนตอบ',
          text: 'ใช้ได้กับโจทย์ไวยากรณ์ส่วนใหญ่',
          points: [
            'ประธานตัวจริงคือใคร มีหนึ่งหรือหลาย',
            'มีคำบอกเวลาไหม',
            'ประโยคนี้มีกริยาแล้วหรือยัง'
          ]
        }
      ],
      questions: [
        {
          id: '25-09',
          rule: 'one-verb',
          text: 'The man ___ here is my professor.',
          thai: 'ผู้ชายที่ทำงานที่นี่คืออาจารย์ของฉัน',
          choices: ['works', 'who works'],
          correct: 'who works',
          why: 'เพราะประโยคมีกริยา is อยู่แล้ว กริยา works จึงต้องมี who นำหน้า ถ้าไม่มี is จึงใช้ works เลย เช่น The man works here.',
          retry: {
            id: '25-09r',
            rule: 'one-verb',
            text: 'There is a problem ___ every day.',
            thai: 'มีปัญหาหนึ่งที่เกิดขึ้นทุกวัน',
            choices: ['which happens', 'happens'],
            correct: 'which happens',
            why: 'เพราะประโยคมีกริยา is อยู่แล้ว กริยา happens จึงต้องมี which นำหน้า ถ้าไม่มี There is จึงใช้ happens เลย เช่น A problem happens every day.'
          }
        },
        {
          id: '25-10',
          rule: 'one-verb',
          text: 'This research project ___ difficult.',
          thai: 'โครงการวิจัยนี้ยากมาก',
          choices: ['is very', 'very'],
          correct: 'is very',
          why: 'เพราะประโยคยังไม่มีกริยา difficult เป็นคำบอกลักษณะ จึงต้องมี is ถ้ามีกริยาแล้วไม่ต้องใส่ is เช่น This project looks difficult.',
          retry: {
            id: '25-10r',
            rule: 'one-verb',
            text: 'The new students ___ busy.',
            thai: 'นักศึกษาใหม่ยุ่งเสมอ',
            choices: ['always', 'are always'],
            correct: 'are always',
            why: 'เพราะประโยคยังไม่มีกริยา busy เป็นคำบอกลักษณะ จึงต้องมี are ถ้ามีกริยาหลักแล้วไม่ต้องใส่ are เช่น The new students always work.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องผลสำรวจการนอน',
          text: 'เรื่องนี้แต่งขึ้น อ่านแล้วสังเกตคำบอกเวลา (most แปลว่า ส่วนใหญ่, bed แปลว่า เตียง)',
          points: []
        }
      ],
      vocab: [
        { word: 'leave', meaning: 'วางทิ้งไว้ (อีกความหมายคือ ออกจาก)' },
        { word: 'kitchen', meaning: 'ครัว' }
      ],
      passage: `Last year a university did a survey about sleep. It asked 500 students.
The results of the survey were not good. Most students slept for only 5 hours a night. One of the problems was the phone, because many students used it in bed.
The university has had a new project since January. Each student in the project leaves the phone in the kitchen at night. Several students say that they sleep better now.`,
      passageThai: `ปีที่แล้วมหาวิทยาลัยแห่งหนึ่งทำแบบสำรวจเรื่องการนอน โดยถามนักศึกษา 500 คน
ผลของแบบสำรวจไม่ดี นักศึกษาส่วนใหญ่นอนแค่คืนละ 5 ชั่วโมง ปัญหาหนึ่งคือโทรศัพท์ เพราะนักศึกษาหลายคนใช้มันบนเตียง
มหาวิทยาลัยมีโครงการใหม่ตั้งแต่เดือนมกราคม นักศึกษาแต่ละคนในโครงการวางโทรศัพท์ไว้ในครัวตอนกลางคืน นักศึกษาหลายคนบอกว่าตอนนี้นอนหลับดีขึ้น`,
      questions: [
        {
          id: '25-11',
          rule: 'read-detail',
          text: 'โครงการใหม่ยังทำอยู่ไหม',
          choices: ['ยังทำอยู่', 'จบแล้ว'],
          correct: 'ยังทำอยู่',
          why: 'เพราะในเรื่องบอกว่า has had a new project since January คำว่า since กับ has had คือเริ่มเดือนมกราคมและยังไม่จบ',
          retry: {
            id: '25-11r',
            rule: 'read-detail',
            text: 'แบบสำรวจทำเมื่อไร',
            choices: ['เดือนมกราคม', 'ปีที่แล้ว'],
            correct: 'ปีที่แล้ว',
            why: 'เพราะในเรื่องบอกว่า Last year a university did a survey ส่วนเดือนมกราคมคือโครงการใหม่'
          }
        },
        {
          id: '25-12',
          rule: 'read-detail',
          text: 'นักศึกษาในโครงการทำอะไรกับโทรศัพท์',
          choices: ['ใช้บนเตียง', 'วางไว้ในครัว'],
          correct: 'วางไว้ในครัว',
          why: 'เพราะในเรื่องบอกว่า Each student in the project leaves the phone in the kitchen ส่วนใช้บนเตียงคือปัญหาเดิม',
          retry: {
            id: '25-12r',
            rule: 'read-detail',
            text: 'นักศึกษาส่วนใหญ่นอนคืนละกี่ชั่วโมงในแบบสำรวจ',
            choices: ['5 ชั่วโมง', '8 ชั่วโมง'],
            correct: '5 ชั่วโมง',
            why: 'เพราะในเรื่องบอกว่า Most students slept for only 5 hours a night.'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ฟังให้ออกว่าประธานตัวจริงคืออะไร และเรื่องนั้นจบแล้วหรือยัง',
          points: []
        }
      ],
      questions: [
        {
          id: '25-13',
          rule: 'listen-subject',
          text: 'อะไรแพง',
          say: 'The bags in the new shop are expensive.',
          thai: 'กระเป๋าในร้านใหม่แพง',
          choices: ['กระเป๋า', 'ร้าน'],
          correct: 'กระเป๋า',
          why: 'เพราะประโยคคือ The bags in the new shop are expensive. ประธานตัวจริงคือ The bags ส่วน in the new shop บอกแค่ว่าอยู่ที่ไหน',
          retry: {
            id: '25-13r',
            rule: 'listen-subject',
            text: 'ใครป่วย',
            say: 'The mother of the student is sick.',
            thai: 'แม่ของนักศึกษาป่วย',
            choices: ['นักศึกษา', 'แม่ของนักศึกษา'],
            correct: 'แม่ของนักศึกษา',
            why: 'เพราะประโยคคือ The mother of the student is sick. ประธานตัวจริงคือ The mother ถ้านักศึกษาป่วยจะเป็น The student is sick.'
          }
        },
        {
          id: '25-14',
          rule: 'listen-still',
          text: 'ตอนนี้พวกเขายังทำโครงการนี้อยู่ไหม',
          say: 'They have worked on this project since May.',
          thai: 'พวกเขาทำโครงการนี้มาตั้งแต่เดือนพฤษภาคม',
          choices: ['จบแล้ว', 'ยังทำอยู่'],
          correct: 'ยังทำอยู่',
          why: 'เพราะประโยคคือ They have worked on this project since May. ได้ยิน have กับ since คือยังไม่จบ ถ้าจบแล้วจะเป็น They finished it in May.',
          retry: {
            id: '25-14r',
            rule: 'listen-still',
            text: 'ตอนนี้เธอยังอยู่ที่ญี่ปุ่นไหม',
            say: 'She lived in Japan in 2019.',
            thai: 'เธออยู่ที่ญี่ปุ่นในปี 2019',
            choices: ['ไม่อยู่แล้ว', 'ยังอยู่'],
            correct: 'ไม่อยู่แล้ว',
            why: 'เพราะประโยคคือ She lived in Japan in 2019. ได้ยิน lived กับ in 2019 คือจบไปแล้ว ถ้ายังอยู่จะเป็น She has lived in Japan since 2019.'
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
          text: 'มี 10 ข้อ ข้อละ 4 ตัวเลือก 3 ข้อสุดท้ายทบทวนบทที่ 24, 23 และ 22',
          points: []
        }
      ],
      questions: [
        {
          id: '25-t01',
          rule: 'subj-real',
          text: 'The seats in the new train ___ clean.',
          thai: 'ที่นั่งในรถไฟขบวนใหม่สะอาด',
          choices: ['is', 'are', 'be', 'has'],
          correct: 'are',
          why: 'เพราะประธานตัวจริงคือ The seats หลายที่ ส่วน in the new train ใส่วงเล็บแล้วข้ามไป ถ้ารถไฟเป็นประธานใช้ is เช่น The new train is clean.'
        },
        {
          id: '25-t02',
          rule: 'subj-one-of',
          text: 'One of the professors ___ English every day.',
          thai: 'อาจารย์คนหนึ่งพูดภาษาอังกฤษทุกวัน',
          choices: ['speaks', 'speak', 'are speaking', 'have spoken'],
          correct: 'speaks',
          why: 'เพราะประธานคือ One คนเดียว จึงเติม s ไม่ใช่ professors ที่อยู่ติดกัน ถ้าหลายคนไม่เติม เช่น The professors speak English every day.'
        },
        {
          id: '25-t03',
          rule: 'subj-each',
          text: 'Everyone in my team ___ hard.',
          thai: 'ทุกคนในทีมฉันทำงานหนัก',
          choices: ['work', 'are working', 'working', 'works'],
          correct: 'works',
          why: 'เพราะ everyone มองทีละคน จึงเติม s เหมือน he, she ถ้าพูดรวมหลายคนไม่เติม เช่น The people in my team work hard.'
        },
        {
          id: '25-t04',
          rule: 'time-clue',
          text: 'She ___ at this university since 2022.',
          thai: 'เธอทำงานที่มหาวิทยาลัยนี้มาตั้งแต่ปี 2022',
          choices: ['works', 'is working', 'has worked', 'will work'],
          correct: 'has worked',
          why: 'เพราะ since 2022 คือเริ่มปีนั้นและยังทำอยู่ จึงใช้ has กับกริยาช่อง 3 ถ้าทำเป็นประจำใช้กริยาช่อง 1 เช่น She works here every day.'
        },
        {
          id: '25-t05',
          rule: 'time-clue',
          text: 'The population of the city ___ last year.',
          thai: 'ปีที่แล้วประชากรของเมืองเพิ่มขึ้น',
          choices: ['increases', 'increased', 'has increased', 'will increase'],
          correct: 'increased',
          why: 'เพราะ last year เป็นเวลาที่จบไปแล้ว จึงใช้กริยาช่อง 2 ถ้าใช้ since จึงเป็น has increased เช่น It has increased since last year.'
        },
        {
          id: '25-t06',
          rule: 'one-verb',
          text: 'The woman ___ this research is a doctor.',
          thai: 'ผู้หญิงที่ทำงานวิจัยนี้เป็นหมอ',
          choices: ['did', 'does', 'she did', 'who did'],
          correct: 'who did',
          why: 'เพราะประโยคมีกริยา is อยู่แล้ว กริยา did จึงต้องมี who นำหน้า ถ้าไม่มี is จึงใช้ did เลย เช่น The woman did this research.'
        },
        {
          id: '25-t07',
          rule: 'one-verb',
          text: 'ประโยคไหนถูก',
          thai: 'นักศึกษาหลายคนยุ่งมาก',
          choices: ['Several students very busy.', 'Several students is very busy.', 'Several students are very busy.', 'Several student are very busy.'],
          correct: 'Several students are very busy.',
          why: 'เพราะต้องมีกริยา และ several คือหลายคน จึงใช้ students are ถ้าคนเดียวใช้ is เช่น The student is very busy.'
        },
        {
          id: '25-t08',
          rule: 'rep-ask-order',
          text: 'The professor asked me where ___.',
          thai: 'อาจารย์ถามฉันว่าฉันอยู่ที่ไหน',
          choices: ['I lived', 'did I live', 'do I live', 'lived I'],
          correct: 'I lived',
          why: 'เพราะเล่าต่อแล้วไม่ใช่คำถาม ประธาน I จึงอยู่หน้ากริยา และไม่มี did ถ้าถามตรง ๆ จึงสลับ เช่น Where do you live?'
        },
        {
          id: '25-t09',
          rule: 'verb-to',
          text: 'The students plan ___ a survey next month.',
          thai: 'นักศึกษาวางแผนจะทำแบบสำรวจเดือนหน้า',
          choices: ['do', 'to do', 'doing', 'did'],
          correct: 'to do',
          why: 'เพราะหลัง plan ใช้ to ตามด้วยกริยาช่อง 1 เป็นเรื่องที่ยังไม่ได้ทำ ส่วนกริยาเติม ing ใช้หลัง finish เช่น They finished doing the survey.'
        },
        {
          id: '25-t10',
          rule: 'if2-would',
          text: 'If I had more time, I ___ English every day.',
          thai: 'ถ้าฉันมีเวลามากกว่านี้ ฉันจะเรียนภาษาอังกฤษทุกวัน',
          choices: ['will study', 'studied', 'study', 'would study'],
          correct: 'would study',
          why: 'เพราะหลัง if เป็น had คือถอยแล้ว อีกส่วนจึงถอยตามเป็น would ถ้าเป็นไปได้จริงไม่ต้องถอย เช่น If I have time, I will study tonight.'
        }
      ]
    }
  ]
};
