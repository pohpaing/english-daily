// เนื้อหาบทที่ 27 ข่าววิทยาศาสตร์ เรื่องและตัวเลขทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[27] = {
  title: 'เดาศัพท์จากประโยครอบข้าง',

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
        { word: 'scientist', meaning: 'นักวิทยาศาสตร์' },
        { word: 'discover', meaning: 'ค้นพบ' },
        { word: 'experiment', meaning: 'การทดลอง' },
        { word: 'space', meaning: 'อวกาศ' },
        { word: 'planet', meaning: 'ดาวเคราะห์' },
        { word: 'telescope', meaning: 'กล้องโทรทรรศน์' },
        { word: 'disease', meaning: 'โรค' },
        { word: 'vaccine', meaning: 'วัคซีน' },
        { word: 'test', meaning: 'การทดสอบ' },
        { word: 'team', meaning: 'ทีม' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'คำใบ้แบบตรงข้าม',
          text: 'เจอ but, although, not แปลว่าสองส่วนตรงข้ามกัน รู้ส่วนหนึ่งก็เดาอีกส่วนได้',
          points: [
            'The first test was difficult, *but* the second was *simple*. ยากแต่... simple จึงแปลว่า ง่าย',
            'He is *not* careful. He is *reckless*. ไม่รอบคอบ reckless จึงแปลว่า สะเพร่า'
          ]
        },
        {
          heading: 'เคล็ดลับ: ไม่รู้คำ อย่าเพิ่งหยุด',
          text: 'คำที่ไม่รู้มักมีคำใบ้อยู่ใกล้ ๆ ทำตาม 3 ขั้นนี้',
          points: [
            'อ่านให้จบทั้งประโยคก่อน',
            'หาคำใบ้ เช่น but, because, such as',
            'แทนคำที่เดาลงไป แล้วดูว่าเรื่องเข้ากันไหม'
          ]
        }
      ],
      questions: [
        {
          id: '27-01',
          rule: 'ctx-contrast',
          text: 'The old telescope was tiny, but the new one is very big. คำว่า tiny แปลว่าอะไร',
          thai: 'กล้องโทรทรรศน์ตัวเก่าเล็กมาก แต่ตัวใหม่ใหญ่มาก',
          choices: ['เล็กมาก', 'แพงมาก'],
          correct: 'เล็กมาก',
          why: 'เพราะ but บอกว่าสองส่วนตรงข้ามกัน อีกส่วนคือ very big แปลว่าใหญ่มาก tiny จึงแปลว่าเล็กมาก ในประโยคไม่ได้พูดถึงราคา',
          retry: {
            id: '27-01r',
            rule: 'ctx-contrast',
            text: 'The first experiment was a failure, but the second was a success. คำว่า failure แปลว่าอะไร',
            thai: 'การทดลองครั้งแรกล้มเหลว แต่ครั้งที่สองสำเร็จ',
            choices: ['ความลับ', 'ความล้มเหลว'],
            correct: 'ความล้มเหลว',
            why: 'เพราะ but บอกว่าสองส่วนตรงข้ามกัน อีกส่วนคือ success แปลว่าความสำเร็จ failure จึงแปลว่าความล้มเหลว ในประโยคไม่ได้พูดถึงความลับ'
          }
        },
        {
          id: '27-02',
          rule: 'ctx-contrast',
          text: 'Although the disease is rare, many people know about it. คำว่า rare แปลว่าอะไร',
          thai: 'ถึงแม้โรคนี้จะพบได้น้อย แต่หลายคนรู้จัก',
          choices: ['พบได้บ่อย', 'พบได้น้อย'],
          correct: 'พบได้น้อย',
          why: 'เพราะ although บอกว่าผลไม่เป็นอย่างที่คิด คนรู้จักเยอะทั้งที่โรคนี้พบได้น้อย ถ้าพบได้บ่อย คนรู้จักเยอะก็เป็นเรื่องปกติ จึงไม่ต้องใช้ although',
          retry: {
            id: '27-02r',
            rule: 'ctx-contrast',
            text: 'The planet is not hot. It is freezing. คำว่า freezing แปลว่าอะไร',
            thai: 'ดาวเคราะห์ดวงนี้ไม่ร้อน มันหนาวจัด',
            choices: ['หนาวจัด', 'สวยมาก'],
            correct: 'หนาวจัด',
            why: 'เพราะ not hot แปลว่าไม่ร้อน ประโยคต่อมาจึงบอกสิ่งที่ตรงข้ามกับร้อน คือหนาวจัด ในประโยคไม่ได้พูดถึงความสวย'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'คำใบ้แบบอธิบายหรือยกตัวอย่าง',
          text: 'บางครั้งผู้เขียนบอกความหมายไว้ให้แล้ว แค่ต้องมองให้เห็น',
          points: [
            'อธิบาย: which means (หมายความว่า), or (หรือก็คือ), is called (เรียกว่า)',
            'ยกตัวอย่าง: such as (เช่น), for example (ตัวอย่างเช่น)',
            'She likes *citrus*, *such as* oranges and lemons. ตัวอย่างคือส้มกับมะนาว citrus จึงแปลว่า ผลไม้ตระกูลส้ม'
          ]
        }
      ],
      vocab: [
        { word: 'which means', meaning: 'ซึ่งหมายความว่า' },
        { word: 'such as', meaning: 'เช่น' },
        { word: 'some', meaning: 'บาง บ้าง (ใช้ตอนบอกว่ามี ส่วน any ในบทที่ 9 ใช้ตอนบอกว่าไม่มี)' }
      ],
      questions: [
        {
          id: '27-03',
          rule: 'ctx-explain',
          text: 'Some animals are nocturnal, which means they sleep in the day and eat at night. คำว่า nocturnal แปลว่าอะไร',
          thai: 'สัตว์บางชนิดหากินกลางคืน คือนอนตอนกลางวันและกินตอนกลางคืน',
          choices: ['หากินกลางคืน', 'อยู่ในน้ำ'],
          correct: 'หากินกลางคืน',
          why: 'เพราะ which means บอกความหมายไว้แล้ว คือ sleep in the day and eat at night ในประโยคไม่ได้พูดถึงน้ำ',
          retry: {
            id: '27-03r',
            rule: 'ctx-explain',
            text: 'The team needs equipment, such as computers and cameras. คำว่า equipment แปลว่าอะไร',
            thai: 'ทีมต้องการอุปกรณ์ เช่น คอมพิวเตอร์และกล้อง',
            choices: ['เงินทุน', 'อุปกรณ์'],
            correct: 'อุปกรณ์',
            why: 'เพราะ such as ยกตัวอย่างไว้ คือ computers and cameras ทั้งสองอย่างเป็นอุปกรณ์ ไม่ใช่เงิน'
          }
        },
        {
          id: '27-04',
          rule: 'ctx-explain',
          text: 'The vaccine can prevent the disease, or stop it before it starts. คำว่า prevent แปลว่าอะไร',
          thai: 'วัคซีนป้องกันโรคได้ คือหยุดมันก่อนที่จะเริ่ม',
          choices: ['รักษา', 'ป้องกัน'],
          correct: 'ป้องกัน',
          why: 'เพราะ or ตรงนี้อธิบายซ้ำว่า stop it before it starts คือหยุดก่อนเริ่มป่วย จึงเป็นการป้องกัน ส่วนการรักษาเกิดหลังป่วยแล้ว',
          retry: {
            id: '27-04r',
            rule: 'ctx-explain',
            text: 'Dogs, cats and people are called mammals. คำว่า mammals แปลว่าอะไร',
            thai: 'หมา แมว และคน เรียกว่าสัตว์เลี้ยงลูกด้วยนม',
            choices: ['สัตว์เลี้ยงลูกด้วยนม', 'แมลง'],
            correct: 'สัตว์เลี้ยงลูกด้วยนม',
            why: 'เพราะ are called แปลว่าเรียกว่า ตัวอย่างคือหมา แมว และคน ทั้งหมดเลี้ยงลูกด้วยนม ไม่ใช่แมลง'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'คำใบ้แบบเหตุและผล',
          text: 'เจอ because หรือ so ให้ถามว่า "อะไรทำให้เกิดอะไร"',
          points: [
            "I was *starving* *because* I didn't eat all day. ไม่ได้กินทั้งวัน starving จึงแปลว่า หิวมาก",
            "The box was *heavy*, *so* he couldn't carry it. ยกไม่ไหว heavy จึงแปลว่า หนัก"
          ]
        }
      ],
      questions: [
        {
          id: '27-05',
          rule: 'ctx-cause',
          text: 'She was exhausted because she worked for 20 hours. คำว่า exhausted แปลว่าอะไร',
          thai: 'เธอเหนื่อยมากเพราะทำงาน 20 ชั่วโมง',
          choices: ['ดีใจมาก', 'เหนื่อยมาก'],
          correct: 'เหนื่อยมาก',
          why: 'เพราะหลัง because คือสาเหตุ ทำงาน 20 ชั่วโมงทำให้เหนื่อยมาก ถ้าดีใจต้องมีสาเหตุดี ๆ เช่น because she got the job',
          retry: {
            id: '27-05r',
            rule: 'ctx-cause',
            text: 'The ice melted because the day was very hot. คำว่า melted แปลว่าอะไร',
            thai: 'น้ำแข็งละลายเพราะวันนั้นร้อนมาก',
            choices: ['ละลาย', 'แข็งตัว'],
            correct: 'ละลาย',
            why: 'เพราะหลัง because คือสาเหตุ อากาศร้อนทำให้น้ำแข็งละลาย ถ้าแข็งตัวต้องมีสาเหตุคืออากาศหนาว'
          }
        },
        {
          id: '27-06',
          rule: 'ctx-cause',
          text: 'The test is accurate, so doctors can trust the result. คำว่า accurate แปลว่าอะไร',
          thai: 'การทดสอบนี้แม่นยำ หมอจึงเชื่อผลได้',
          choices: ['แม่นยำ', 'ล่าช้า'],
          correct: 'แม่นยำ',
          why: 'เพราะหลัง so คือผล หมอเชื่อผลได้ แปลว่าการทดสอบต้องแม่นยำ ความล่าช้าไม่ได้ทำให้เชื่อผลมากขึ้น',
          retry: {
            id: '27-06r',
            rule: 'ctx-cause',
            text: 'The river is toxic, so people cannot drink the water. คำว่า toxic แปลว่าอะไร',
            thai: 'แม่น้ำเป็นพิษ คนจึงดื่มน้ำไม่ได้',
            choices: ['สวยงาม', 'เป็นพิษ'],
            correct: 'เป็นพิษ',
            why: 'เพราะหลัง so คือผล คนดื่มน้ำไม่ได้ แปลว่าแม่น้ำเป็นพิษ ความสวยไม่ได้ทำให้ดื่มไม่ได้'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ดูว่าเป็นเรื่องดีหรือไม่ดี',
          text: 'เดาคำแปลตรง ๆ ไม่ออก อย่างน้อยให้รู้ว่าคำนั้นไปทางดี (+) หรือไม่ดี (-) ก็ตัดตัวเลือกได้แล้ว',
          points: [
            'The food was *awful*. No one ate it. ไม่มีใครกิน awful จึงเป็นทางไม่ดี (-)',
            'The trip was *wonderful*. We want to go again. อยากไปอีก wonderful จึงเป็นทางดี (+)'
          ]
        }
      ],
      vocab: [
        { word: 'pleased', meaning: 'พอใจ ยินดี (+)' },
        { word: 'worried', meaning: 'กังวล (-)' }
      ],
      questions: [
        {
          id: '27-07',
          rule: 'ctx-tone',
          text: 'The news was terrible. Everyone was sad. คำว่า terrible แปลว่าอะไร',
          thai: 'ข่าวแย่มาก ทุกคนเศร้า',
          choices: ['ดีมาก', 'แย่มาก'],
          correct: 'แย่มาก',
          why: 'เพราะทุกคน sad แปลว่าเศร้า ข่าวจึงเป็นทางไม่ดี ถ้าข่าวดี ทุกคนจะ happy',
          retry: {
            id: '27-07r',
            rule: 'ctx-tone',
            text: 'The new medicine is excellent. Many sick people feel better now. คำว่า excellent แปลว่าอะไร',
            thai: 'ยาใหม่ดีเยี่ยม คนป่วยหลายคนรู้สึกดีขึ้นแล้ว',
            choices: ['ดีเยี่ยม', 'อันตราย'],
            correct: 'ดีเยี่ยม',
            why: 'เพราะคนป่วย feel better แปลว่ารู้สึกดีขึ้น ยาจึงเป็นทางดี ถ้าอันตราย คนจะรู้สึกแย่ลง'
          }
        },
        {
          id: '27-08',
          rule: 'ctx-tone',
          text: 'The scientists were ___ because the experiment was a success.',
          thai: 'นักวิทยาศาสตร์พอใจเพราะการทดลองสำเร็จ',
          choices: ['pleased', 'worried'],
          correct: 'pleased',
          why: 'เพราะ success แปลว่าความสำเร็จ เป็นทางดี จึงใช้ pleased ถ้าเป็นเรื่องไม่ดีใช้ worried เช่น They were worried because the test was late.',
          retry: {
            id: '27-08r',
            rule: 'ctx-tone',
            text: 'The doctors were ___ because more people were sick.',
            thai: 'หมอกังวลเพราะมีคนป่วยมากขึ้น',
            choices: ['pleased', 'worried'],
            correct: 'worried',
            why: 'เพราะคนป่วยมากขึ้นเป็นทางไม่ดี จึงใช้ worried ถ้าเป็นเรื่องดีใช้ pleased เช่น They were pleased because everyone was healthy.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 5',
      teach: [
        {
          heading: 'คำที่ชอบอยู่ด้วยกัน',
          text: 'ภาษาไทยใช้คำว่า "ทำ" ได้หลายเรื่อง แต่ภาษาอังกฤษต้องเลือก make, do หรือ take ให้ถูกคู่',
          points: [],
          form: [
            'make + a decision, a mistake, a plan',
            'do + research, an experiment, work',
            'take + a photo, a test, medicine'
          ]
        },
        {
          heading: 'เคล็ดลับ: จำเป็นก้อน ไม่จำเป็นคำ',
          text: 'ท่องว่า *make a mistake* ทั้งก้อน อย่าท่องแค่ mistake แปลว่า ความผิดพลาด',
          points: []
        }
      ],
      questions: [
        {
          id: '27-09',
          rule: 'word-pair',
          text: 'Scientists ___ research in space.',
          thai: 'นักวิทยาศาสตร์ทำวิจัยในอวกาศ',
          choices: ['make', 'do'],
          correct: 'do',
          why: 'เพราะ research คู่กับ do ส่วน make คู่กับ a decision, a mistake เช่น Scientists make mistakes too.',
          retry: {
            id: '27-09r',
            rule: 'word-pair',
            text: 'The team wants to ___ an experiment.',
            thai: 'ทีมอยากทำการทดลอง',
            choices: ['do', 'make'],
            correct: 'do',
            why: 'เพราะ experiment คู่กับ do ส่วน make คู่กับ a plan เช่น The team wants to make a plan.'
          }
        },
        {
          id: '27-10',
          rule: 'word-pair',
          text: 'We must ___ a decision today.',
          thai: 'พวกเราต้องตัดสินใจวันนี้',
          choices: ['make', 'do'],
          correct: 'make',
          why: 'เพราะ decision คู่กับ make ส่วน do คู่กับ research, work เช่น We must do the work today.',
          retry: {
            id: '27-10r',
            rule: 'word-pair',
            text: 'He ___ a big mistake last week.',
            thai: 'สัปดาห์ที่แล้วเขาทำผิดพลาดครั้งใหญ่',
            choices: ['did', 'made'],
            correct: 'made',
            why: 'เพราะ mistake คู่กับ make ช่อง 2 คือ made ส่วน did คู่กับ work เช่น He did the work last week.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านข่าวดาวเคราะห์ดวงใหม่',
          text: 'ข่าวนี้แต่งขึ้น มีคำที่ยังไม่เคยเรียน ให้ลองเดาจากคำใบ้ (Earth แปลว่า โลก, star แปลว่า ดาวฤกษ์, near แปลว่า ใกล้)',
          points: []
        }
      ],
      vocab: [
        { word: 'times', meaning: 'เท่า เช่น 2 times bigger (ใหญ่กว่า 2 เท่า)' }
      ],
      passage: `Scientists at a university have discovered a new planet with a big telescope. The planet is enormous. It is 10 times bigger than Earth.
It is very near its star, so it is scorching there. No one can live on it.
Other scientists were doubtful last year, but now they believe the team. "We checked the result for 2 years," the leader said.`,
      passageThai: `นักวิทยาศาสตร์ที่มหาวิทยาลัยแห่งหนึ่งค้นพบดาวเคราะห์ดวงใหม่ด้วยกล้องโทรทรรศน์ตัวใหญ่ ดาวดวงนี้ใหญ่มาก มันใหญ่กว่าโลก 10 เท่า
มันอยู่ใกล้ดาวฤกษ์ของมันมาก ที่นั่นจึงร้อนจัด ไม่มีใครอยู่บนนั้นได้
ปีที่แล้วนักวิทยาศาสตร์คนอื่นยังไม่แน่ใจ แต่ตอนนี้พวกเขาเชื่อทีมนี้แล้ว หัวหน้าทีมพูดว่า "เราตรวจผลอยู่ 2 ปี"`,
      questions: [
        {
          id: '27-11',
          rule: 'ctx-explain',
          text: 'ในเรื่อง คำว่า enormous แปลว่าอะไร',
          choices: ['ใหญ่มาก', 'เก่ามาก'],
          correct: 'ใหญ่มาก',
          why: 'เพราะประโยคต่อมาอธิบายว่า It is 10 times bigger than Earth. คือใหญ่กว่าโลก 10 เท่า ในเรื่องไม่ได้พูดถึงอายุของดาว',
          retry: {
            id: '27-11r',
            rule: 'ctx-cause',
            text: 'ในเรื่อง คำว่า scorching แปลว่าอะไร',
            choices: ['หนาวจัด', 'ร้อนจัด'],
            correct: 'ร้อนจัด',
            why: 'เพราะก่อนหน้านั้นบอกว่า very near its star, so คืออยู่ใกล้ดาวฤกษ์มาก ผลคือร้อนจัด ถ้าอยู่ไกลจึงหนาว'
          }
        },
        {
          id: '27-12',
          rule: 'ctx-contrast',
          text: 'ในเรื่อง คำว่า doubtful แปลว่าอะไร',
          choices: ['มั่นใจ', 'ไม่แน่ใจ'],
          correct: 'ไม่แน่ใจ',
          why: 'เพราะต่อมาบอกว่า but now they believe the team คำว่า but บอกว่าตรงข้าม ตอนนี้เชื่อแล้ว ก่อนหน้านี้จึงยังไม่แน่ใจ',
          retry: {
            id: '27-12r',
            rule: 'read-detail',
            text: 'ทีมตรวจผลอยู่นานเท่าไร',
            choices: ['2 ปี', '10 ปี'],
            correct: '2 ปี',
            why: 'เพราะในเรื่องบอกว่า We checked the result for 2 years ส่วนเลข 10 คือขนาดของดาวที่ใหญ่กว่าโลก 10 เท่า'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วเดา',
          text: 'กดฟังกี่ครั้งก็ได้ ได้ยินคำที่ไม่รู้จัก อย่าหยุดคิด ให้ฟังส่วนที่เหลือเพื่อหาคำใบ้',
          points: []
        }
      ],
      questions: [
        {
          id: '27-13',
          rule: 'listen-ctx',
          text: 'คำว่า delicious น่าจะแปลว่าอะไร',
          say: 'The food was delicious, so we ate all of it.',
          thai: 'อาหารอร่อย พวกเราจึงกินหมด',
          choices: ['อร่อย', 'แพง'],
          correct: 'อร่อย',
          why: 'เพราะประโยคคือ The food was delicious, so we ate all of it. หลัง so คือผล กินหมดแปลว่าอร่อย',
          retry: {
            id: '27-13r',
            rule: 'listen-ctx',
            text: 'คำว่า narrow น่าจะแปลว่าอะไร',
            say: 'The road is narrow, so big cars cannot use it.',
            thai: 'ถนนแคบ รถคันใหญ่จึงใช้ไม่ได้',
            choices: ['กว้าง', 'แคบ'],
            correct: 'แคบ',
            why: 'เพราะประโยคคือ The road is narrow, so big cars cannot use it. หลัง so คือผล รถใหญ่ใช้ไม่ได้แปลว่าถนนแคบ'
          }
        },
        {
          id: '27-14',
          rule: 'listen-ctx',
          text: 'คำว่า thrilling น่าจะแปลว่าอะไร',
          say: 'The story was not boring. It was thrilling.',
          thai: 'เรื่องนี้ไม่น่าเบื่อ มันน่าตื่นเต้น',
          choices: ['น่าเบื่อ', 'น่าตื่นเต้น'],
          correct: 'น่าตื่นเต้น',
          why: 'เพราะประโยคคือ The story was not boring. It was thrilling. ได้ยิน not boring คือไม่น่าเบื่อ thrilling จึงตรงข้าม คือน่าตื่นเต้น',
          retry: {
            id: '27-14r',
            rule: 'listen-ctx',
            text: 'คำว่า poor น่าจะแปลว่าอะไร',
            say: 'He is not rich. He is poor.',
            thai: 'เขาไม่รวย เขาจน',
            choices: ['จน', 'แก่'],
            correct: 'จน',
            why: 'เพราะประโยคคือ He is not rich. He is poor. ได้ยิน not rich คือไม่รวย poor จึงแปลว่าจน ในประโยคไม่ได้พูดถึงอายุ'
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
          text: 'มี 10 ข้อ ข้อละ 4 ตัวเลือก 3 ข้อสุดท้ายทบทวนบทที่ 26, 25 และ 24',
          points: []
        }
      ],
      questions: [
        {
          id: '27-t01',
          rule: 'ctx-contrast',
          text: 'The first robot was slow, but the new one is rapid. คำว่า rapid ใกล้เคียงกับคำไหน',
          thai: 'หุ่นยนต์ตัวแรกช้า แต่ตัวใหม่เร็ว',
          choices: ['old', 'fast', 'quiet', 'cheap'],
          correct: 'fast',
          why: 'เพราะ but บอกว่าสองส่วนตรงข้ามกัน อีกส่วนคือ slow แปลว่าช้า rapid จึงใกล้กับ fast แปลว่าเร็ว'
        },
        {
          id: '27-t02',
          rule: 'ctx-explain',
          text: 'The island is uninhabited, which means no one lives there. คำว่า uninhabited แปลว่าอะไร',
          thai: 'เกาะนี้ไม่มีคนอยู่',
          choices: ['ไม่มีคนอยู่', 'ไม่มีน้ำ', 'อยู่ไกลมาก', 'มีคนเยอะ'],
          correct: 'ไม่มีคนอยู่',
          why: 'เพราะ which means บอกความหมายไว้แล้ว คือ no one lives there แปลว่าไม่มีใครอยู่ที่นั่น'
        },
        {
          id: '27-t03',
          rule: 'ctx-explain',
          text: 'The doctor asked about her symptoms, such as a headache. คำว่า symptoms แปลว่าอะไร',
          thai: 'หมอถามเรื่องอาการป่วยของเธอ เช่น ปวดหัว',
          choices: ['ยา', 'โรงพยาบาล', 'อาการป่วย', 'ค่ารักษา'],
          correct: 'อาการป่วย',
          why: 'เพราะ such as ยกตัวอย่างไว้ คือ headache แปลว่าปวดหัว ซึ่งเป็นอาการป่วย ไม่ใช่ยาหรือสถานที่'
        },
        {
          id: '27-t04',
          rule: 'ctx-cause',
          text: 'She is fluent in English because she lived in London for 10 years. คำว่า fluent แปลว่าอะไร',
          thai: 'เธอพูดภาษาอังกฤษคล่องเพราะอยู่ลอนดอน 10 ปี',
          choices: ['พูดไม่ได้', 'เพิ่งเริ่มเรียน', 'ไม่สนใจ', 'พูดคล่อง'],
          correct: 'พูดคล่อง',
          why: 'เพราะหลัง because คือสาเหตุ อยู่ลอนดอน 10 ปีทำให้พูดคล่อง ตัวเลือกอื่นไม่ใช่ผลของการอยู่นาน'
        },
        {
          id: '27-t05',
          rule: 'ctx-tone',
          text: 'The result was disappointing, and the team was sad. คำว่า disappointing ใกล้เคียงกับคำไหน',
          thai: 'ผลออกมาน่าผิดหวัง และทีมก็เศร้า',
          choices: ['very good', 'not good', 'very easy', 'very new'],
          correct: 'not good',
          why: 'เพราะทีม sad แปลว่าเศร้า ผลจึงเป็นทางไม่ดี ตัวเลือกที่เป็นทางไม่ดีมีข้อเดียวคือ not good'
        },
        {
          id: '27-t06',
          rule: 'word-pair',
          text: 'The students will ___ an experiment tomorrow.',
          thai: 'พรุ่งนี้นักเรียนจะทำการทดลอง',
          choices: ['make', 'take', 'do', 'give'],
          correct: 'do',
          why: 'เพราะ experiment คู่กับ do ส่วน make คู่กับ a decision และ take คู่กับ a test เช่น The students will take a test tomorrow.'
        },
        {
          id: '27-t07',
          rule: 'ctx-contrast',
          text: 'Many people agree with the plan, but some people oppose it. คำว่า oppose แปลว่าอะไร',
          thai: 'หลายคนเห็นด้วยกับแผน แต่บางคนคัดค้าน',
          choices: ['คัดค้าน', 'ช่วยเหลือ', 'อธิบาย', 'จำได้'],
          correct: 'คัดค้าน',
          why: 'เพราะ but บอกว่าสองส่วนตรงข้ามกัน อีกส่วนคือ agree แปลว่าเห็นด้วย oppose จึงแปลว่าคัดค้าน'
        },
        {
          id: '27-t08',
          rule: 'form-ending',
          text: 'This vaccine is a big ___ for doctors.',
          thai: 'วัคซีนนี้เป็นการพัฒนาครั้งใหญ่สำหรับหมอ',
          choices: ['develop', 'develops', 'developed', 'development'],
          correct: 'development',
          why: 'เพราะหลัง a big ต้องมีคำนาม และ ment เป็นท้ายคำของคำนาม ส่วน develop เป็นกริยา เช่น They develop vaccines.'
        },
        {
          id: '27-t09',
          rule: 'time-clue',
          text: 'Scientists ___ this disease since 2015.',
          thai: 'นักวิทยาศาสตร์ศึกษาโรคนี้มาตั้งแต่ปี 2015',
          choices: ['study', 'have studied', 'are studying', 'will study'],
          correct: 'have studied',
          why: 'เพราะ since 2015 คือเริ่มปีนั้นและยังทำอยู่ จึงใช้ have กับกริยาช่อง 3 ถ้าจบไปแล้วใช้กริยาช่อง 2 เช่น They studied it in 2015.'
        },
        {
          id: '27-t10',
          rule: 'rep-modal',
          text: `หมอ: "I will call you." เล่าต่อ: The doctor said that he ___ call me, but he didn't.`,
          thai: 'หมอบอกว่าจะโทรหาฉัน แต่เขาไม่ได้โทร',
          choices: ['would', 'will', 'can', 'is'],
          correct: 'would',
          why: 'เพราะเล่าคำพูดที่ผ่านไปแล้ว will จึงถอยเป็น would ถ้าใช้ says ไม่ต้องถอย เช่น The doctor says that he will call me.'
        }
      ]
    }
  ]
};
