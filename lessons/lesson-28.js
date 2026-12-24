// เนื้อหาบทที่ 28 สิ่งแวดล้อม เรื่องและชื่อหมู่บ้านทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[28] = {
  title: 'ครอบครัวคำ',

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
        { word: 'environment', meaning: 'สิ่งแวดล้อม' },
        { word: 'nature', meaning: 'ธรรมชาติ' },
        { word: 'waste', meaning: 'ขยะ ของเสีย' },
        { word: 'recycle', meaning: 'นำไปผลิตใช้ใหม่' },
        { word: 'protect', meaning: 'ปกป้อง' },
        { word: 'pollute', meaning: 'ทำให้เป็นมลพิษ' },
        { word: 'solve', meaning: 'แก้ปัญหา' },
        { word: 'destroy', meaning: 'ทำลาย' },
        { word: 'danger', meaning: 'อันตราย' },
        { word: 'farm', meaning: 'ไร่ นา ฟาร์ม' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'เปลี่ยนกริยาเป็นคำนาม',
          text: 'รู้คำเดียว เติมท้ายคำก็ได้คำใหม่ คำนามแปลว่า "การ..." หรือ "ความ..."',
          points: [
            'We must *protect* the sea. (เราต้องปกป้องทะเล) เป็นกริยา',
            'The *protection* of the sea is our job. (การปกป้องทะเลเป็นงานของเรา) เป็นคำนาม',
            'บางคำเปลี่ยนตัวสะกดเล็กน้อย เช่น pollute เป็น pollution'
          ]
        },
        {
          heading: 'เคล็ดลับ: หลัง the และหน้า of ใช้คำนาม',
          text: 'เห็น The ___ of ... ให้มองหาคำที่ลงท้ายด้วย tion หรือ ment ก่อนเลย',
          points: []
        }
      ],
      vocab: [
        { word: 'protect, protection', meaning: 'ปกป้อง, การปกป้อง' },
        { word: 'pollute, pollution', meaning: 'ทำให้เป็นมลพิษ, มลพิษ' },
        { word: 'solve, solution', meaning: 'แก้ปัญหา, ทางแก้' },
        { word: 'develop, development', meaning: 'พัฒนา, การพัฒนา' }
      ],
      questions: [
        {
          id: '28-01',
          rule: 'fam-noun',
          text: 'The ___ of the forest is important.',
          thai: 'การปกป้องป่าเป็นเรื่องสำคัญ',
          choices: ['protect', 'protection'],
          correct: 'protection',
          why: 'เพราะอยู่หลัง The และหน้า of จึงใช้คำนาม ซึ่งลงท้ายด้วย tion ส่วน protect เป็นกริยา เช่น We protect the forest.',
          retry: {
            id: '28-01r',
            rule: 'fam-noun',
            text: 'The ___ of electric cars takes many years.',
            thai: 'การพัฒนารถไฟฟ้าใช้เวลาหลายปี',
            choices: ['development', 'develop'],
            correct: 'development',
            why: 'เพราะอยู่หลัง The และหน้า of จึงใช้คำนาม ซึ่งลงท้ายด้วย ment ส่วน develop เป็นกริยา เช่น They develop electric cars.'
          }
        },
        {
          id: '28-02',
          rule: 'fam-noun',
          text: 'We need a good ___ to this problem.',
          thai: 'พวกเราต้องการทางแก้ที่ดีสำหรับปัญหานี้',
          choices: ['solution', 'solve'],
          correct: 'solution',
          why: 'เพราะหลัง a good ต้องมีคำนาม จึงใช้ solution ส่วน solve เป็นกริยา เช่น We must solve this problem.',
          retry: {
            id: '28-02r',
            rule: 'fam-noun',
            text: 'The factories ___ the river.',
            thai: 'โรงงานทำให้แม่น้ำเป็นมลพิษ',
            choices: ['pollution', 'pollute'],
            correct: 'pollute',
            why: 'เพราะหลังประธาน The factories ต้องมีกริยา จึงใช้ pollute ส่วน pollution เป็นคำนาม เช่น The pollution is very bad.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'เปลี่ยนเป็นคำบอกลักษณะ',
          text: 'เติมท้ายคำนาม ก็ได้คำที่บอกว่าเป็นอย่างไร',
          points: [
            'al: nature เป็น natur*al* (ตามธรรมชาติ)',
            'ous: danger เป็น danger*ous* (อันตราย)',
            'ful แปลว่า "มี" และ less แปลว่า "ไม่มี" เช่น care*ful* (มีความระวัง) กับ care*less* (ไม่ระวัง)'
          ]
        },
        {
          heading: 'เคล็ดลับ: ful กับ less เป็นคู่ตรงข้าม',
          text: 'less แปลว่า "น้อยกว่า" พออยู่ท้ายคำจึงแปลว่า "ไม่มี" เช่น home*less* ไม่มีบ้าน',
          points: []
        }
      ],
      vocab: [
        { word: 'natural', meaning: 'ตามธรรมชาติ' },
        { word: 'dangerous', meaning: 'อันตราย' },
        { word: 'useless', meaning: 'ใช้ประโยชน์ไม่ได้' },
        { word: 'careless', meaning: 'ไม่ระวัง สะเพร่า' }
      ],
      questions: [
        {
          id: '28-03',
          rule: 'fam-adj',
          text: 'Plastic is ___ for sea animals.',
          thai: 'พลาสติกเป็นอันตรายต่อสัตว์ทะเล',
          choices: ['danger', 'dangerous'],
          correct: 'dangerous',
          why: 'เพราะบอกว่าพลาสติกเป็นอย่างไร จึงใช้คำบอกลักษณะ ซึ่งลงท้ายด้วย ous ส่วน danger เป็นคำนาม เช่น The animals are in danger.',
          retry: {
            id: '28-03r',
            rule: 'fam-adj',
            text: 'This is a ___ forest.',
            thai: 'นี่คือป่าตามธรรมชาติ',
            choices: ['natural', 'nature'],
            correct: 'natural',
            why: 'เพราะข้างหลังมีคำนาม forest จึงใช้คำบอกลักษณะ ซึ่งลงท้ายด้วย al ส่วน nature เป็นคำนาม เช่น I love nature.'
          }
        },
        {
          id: '28-04',
          rule: 'fam-less',
          text: 'My old phone does not work. It is ___.',
          thai: 'โทรศัพท์เก่าของฉันใช้ไม่ได้แล้ว มันไม่มีประโยชน์',
          choices: ['useless', 'useful'],
          correct: 'useless',
          why: 'เพราะ does not work แปลว่าใช้ไม่ได้ จึงใช้ less แปลว่าไม่มีประโยชน์ ส่วน useful ตรงข้ามกัน เช่น This app is useful.',
          retry: {
            id: '28-04r',
            rule: 'fam-less',
            text: 'He never checks his work. He is ___.',
            thai: 'เขาไม่เคยตรวจงาน เขาสะเพร่า',
            choices: ['careful', 'careless'],
            correct: 'careless',
            why: 'เพราะ never checks แปลว่าไม่เคยตรวจ จึงใช้ less แปลว่าไม่ระวัง ส่วน careful ตรงข้ามกัน เช่น She always checks. She is careful.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'คำนำหน้าที่แปลว่า "ไม่"',
          text: 'เติมข้างหน้าคำเดิม ความหมายกลับเป็นตรงข้าม',
          points: [
            'un: safe เป็น *un*safe (ไม่ปลอดภัย)',
            'im: possible (เป็นไปได้) เป็น *im*possible (เป็นไปไม่ได้)',
            'in: correct (ถูกต้อง) เป็น *in*correct (ไม่ถูกต้อง)',
            'dis: agree เป็น *dis*agree (ไม่เห็นด้วย)',
            'วิธีเลือก: im มักอยู่หน้าคำที่ขึ้นต้นด้วย m หรือ p เช่น *im*possible ส่วนตัวอื่นไม่มีกฎตายตัว ให้จำทั้งคำ'
          ],
          form: [
            'un, in, im, dis + คำเดิม = ไม่...'
          ]
        },
        {
          heading: 'เคล็ดลับ: ปิดคำนำหน้าก่อน',
          text: 'เจอคำยาว ให้เอานิ้วปิด un, im, dis แล้วดูว่ารู้จักคำที่เหลือไหม',
          points: [
            'แต่บางคำไม่ได้มีคำนำหน้า เช่น important แปลว่า สำคัญ'
          ]
        }
      ],
      vocab: [
        { word: 'unsafe', meaning: 'ไม่ปลอดภัย' },
        { word: 'impossible', meaning: 'เป็นไปไม่ได้' },
        { word: 'disagree', meaning: 'ไม่เห็นด้วย' },
        { word: 'dislike', meaning: 'ไม่ชอบ' }
      ],
      questions: [
        {
          id: '28-05',
          rule: 'prefix-not',
          text: "Don't drink this water. It is ___.",
          thai: 'อย่าดื่มน้ำนี้ มันไม่ปลอดภัย',
          choices: ['safe', 'unsafe'],
          correct: 'unsafe',
          why: 'เพราะห้ามดื่ม แปลว่าไม่ปลอดภัย จึงเติม un ถ้าดื่มได้ใช้ safe เช่น This water is safe.',
          retry: {
            id: '28-05r',
            rule: 'prefix-not',
            text: 'No one can do it. It is ___.',
            thai: 'ไม่มีใครทำได้ มันเป็นไปไม่ได้',
            choices: ['impossible', 'possible'],
            correct: 'impossible',
            why: 'เพราะไม่มีใครทำได้ แปลว่าเป็นไปไม่ได้ จึงเติม im ถ้าทำได้ใช้ possible เช่น We can do it. It is possible.'
          }
        },
        {
          id: '28-06',
          rule: 'prefix-not',
          text: "He doesn't want the new factory. He ___ with the plan.",
          thai: 'เขาไม่อยากได้โรงงานใหม่ เขาไม่เห็นด้วยกับแผน',
          choices: ['disagrees', 'agrees'],
          correct: 'disagrees',
          why: 'เพราะเขาไม่อยากได้ แปลว่าไม่เห็นด้วย จึงเติม dis ถ้าเห็นด้วยใช้ agrees เช่น He wants it. He agrees with the plan.',
          retry: {
            id: '28-06r',
            rule: 'prefix-not',
            text: 'She ___ the city because the air is bad.',
            thai: 'เธอไม่ชอบเมืองนี้เพราะอากาศไม่ดี',
            choices: ['likes', 'dislikes'],
            correct: 'dislikes',
            why: 'เพราะเหตุผลคืออากาศไม่ดี จึงไม่ชอบ ใช้ dis ถ้าชอบใช้ likes เช่น She likes the city because the air is clean.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'คำนำหน้าแบบอื่นที่ใช้บ่อย',
          text: 'สามตัวนี้ไม่ได้แปลว่า "ไม่" แต่เพิ่มความหมายให้คำเดิม',
          points: [
            '*re*use (ใช้ซ้ำ) / *over*use (ใช้มากเกินไป) / *mis*use (ใช้ผิดวิธี)'
          ],
          form: [
            're + กริยา = ทำอีกครั้ง',
            'over + กริยา = ทำมากเกินไป',
            'mis + กริยา = ทำผิด'
          ]
        }
      ],
      vocab: [
        { word: 'reuse', meaning: 'ใช้ซ้ำ' },
        { word: 'rebuild', meaning: 'สร้างใหม่อีกครั้ง' },
        { word: 'overuse', meaning: 'ใช้มากเกินไป' },
        { word: 'misread', meaning: 'อ่านผิด' }
      ],
      questions: [
        {
          id: '28-07',
          rule: 'prefix-other',
          text: 'This bag is still good. We can ___ it.',
          thai: 'ถุงใบนี้ยังดีอยู่ พวกเราใช้ซ้ำได้',
          choices: ['misuse', 'reuse'],
          correct: 'reuse',
          why: "เพราะถุงยังดี จึงใช้อีกครั้งได้ คำว่าอีกครั้งใช้ re ส่วน mis แปลว่าผิด เช่น Don't misuse the medicine.",
          retry: {
            id: '28-07r',
            rule: 'prefix-other',
            text: 'The storm destroyed the school. They will ___ it next year.',
            thai: 'พายุทำลายโรงเรียน ปีหน้าพวกเขาจะสร้างใหม่',
            choices: ['rebuild', 'reuse'],
            correct: 'rebuild',
            why: 'เพราะโรงเรียนถูกทำลายแล้ว จึงต้องสร้างอีกครั้ง คือ rebuild ส่วน reuse แปลว่าใช้ซ้ำ เช่น They will reuse the old doors.'
          }
        },
        {
          id: '28-08',
          rule: 'prefix-other',
          text: 'ฉันไปผิดวันเพราะอ่านผิด: I ___ the email.',
          thai: 'ฉันอ่านอีเมลผิด',
          choices: ['misread', 'reread'],
          correct: 'misread',
          why: 'เพราะอ่านผิด จึงใช้ mis ส่วน re แปลว่าอีกครั้ง เช่น I reread the email to check the day.',
          retry: {
            id: '28-08r',
            rule: 'prefix-other',
            text: 'พวกเราใช้น้ำมากเกินไป: We ___ water.',
            thai: 'พวกเราใช้น้ำมากเกินไป',
            choices: ['reuse', 'overuse'],
            correct: 'overuse',
            why: 'เพราะใช้มากเกินไป จึงใช้ over ส่วน re แปลว่าอีกครั้ง เช่น We reuse water in the farm.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 5',
      teach: [
        {
          heading: 'คำที่กลายเป็นคน',
          text: 'เติม er, or, ist ท้ายคำ มักแปลว่า "คนที่ทำสิ่งนั้น"',
          points: [
            'er: farm เป็น farm*er* (ชาวนา ชาวไร่)',
            'or: visit (มาเยือน) เป็น visit*or* (ผู้มาเยือน)',
            'ist: science (วิทยาศาสตร์) เป็น scient*ist* (นักวิทยาศาสตร์)'
          ]
        },
        {
          heading: 'ระวัง: er มี 2 หน้าที่',
          text: 'bigger ในบทที่ 16 แปลว่า "ใหญ่กว่า" ส่วน farmer คือคน ให้ดูว่าคำเดิมเป็นคำบอกลักษณะหรือไม่',
          points: []
        }
      ],
      vocab: [
        { word: 'farmer', meaning: 'ชาวนา ชาวไร่' },
        { word: 'visitor', meaning: 'ผู้มาเยือน' },
        { word: 'inventor', meaning: 'นักประดิษฐ์' }
      ],
      questions: [
        {
          id: '28-09',
          rule: 'fam-person',
          text: 'My father is a ___. He grows rice.',
          thai: 'พ่อฉันเป็นชาวนา เขาปลูกข้าว',
          choices: ['farm', 'farmer'],
          correct: 'farmer',
          why: 'เพราะพ่อเป็นคน จึงเติม er แปลว่าคนที่ทำนา ส่วน farm คือสถานที่ เช่น My father has a farm.',
          retry: {
            id: '28-09r',
            rule: 'fam-person',
            text: 'The ___ took many photos of the park.',
            thai: 'ผู้มาเยือนถ่ายรูปสวนไปหลายรูป',
            choices: ['visitors', 'visits'],
            correct: 'visitors',
            why: 'เพราะคนที่ถ่ายรูปได้ต้องเป็นคน จึงใช้ visitors ส่วน visits แปลว่าการมาเยือน เช่น He made 2 visits last year.'
          }
        },
        {
          id: '28-10',
          rule: 'fam-person',
          text: 'The ___ of this robot is a student.',
          thai: 'นักประดิษฐ์หุ่นยนต์ตัวนี้เป็นนักศึกษา',
          choices: ['inventor', 'invention'],
          correct: 'inventor',
          why: 'เพราะบอกว่าเป็น a student คือเป็นคน จึงใช้ or ส่วน invention คือสิ่งที่ประดิษฐ์ขึ้น เช่น This robot is a new invention.',
          retry: {
            id: '28-10r',
            rule: 'fam-person',
            text: 'A ___ told us about the ice.',
            thai: 'นักวิทยาศาสตร์คนหนึ่งเล่าเรื่องน้ำแข็งให้พวกเราฟัง',
            choices: ['science', 'scientist'],
            correct: 'scientist',
            why: 'เพราะคนที่เล่าได้ต้องเป็นคน จึงใช้ ist ส่วน science คือวิชา เช่น I like science.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องแม่น้ำของหมู่บ้าน',
          text: 'เรื่องนี้แต่งขึ้น ลองแยกคำนำหน้าและท้ายคำไปด้วย (village แปลว่า หมู่บ้าน, fish แปลว่า ปลา)',
          points: []
        }
      ],
      vocab: [
        { word: 'find, found, found', meaning: 'พบ หาเจอ' },
        { word: 'bring', meaning: 'นำมา' }
      ],
      passage: `A small village had a big problem. There was plastic waste in the river, and the water was unsafe.
Last year the farmers found a solution. They cleaned the river and recycled the plastic. Now visitors must bring a bag and reuse it.
The protection of the river was not easy, and some people disagreed with the plan. But now the water is clean, and the fish have returned.`,
      passageThai: `หมู่บ้านเล็ก ๆ แห่งหนึ่งมีปัญหาใหญ่ มีขยะพลาสติกในแม่น้ำ และน้ำก็ไม่ปลอดภัย
ปีที่แล้วชาวนาพบทางแก้ พวกเขาทำความสะอาดแม่น้ำและนำพลาสติกไปรีไซเคิล ตอนนี้ผู้มาเยือนต้องนำถุงมาและใช้ซ้ำ
การปกป้องแม่น้ำไม่ง่าย และบางคนไม่เห็นด้วยกับแผน แต่ตอนนี้น้ำสะอาด และปลาก็กลับมาแล้ว`,
      questions: [
        {
          id: '28-11',
          rule: 'read-detail',
          text: 'ใครเป็นคนพบทางแก้',
          choices: ['ผู้มาเยือน', 'ชาวนา'],
          correct: 'ชาวนา',
          why: 'เพราะในเรื่องบอกว่า the farmers found a solution คำว่า farmers คือชาวนา ส่วน visitors คือคนที่ต้องนำถุงมา',
          retry: {
            id: '28-11r',
            rule: 'read-detail',
            text: 'ตอนแรกทุกคนเห็นด้วยกับแผนไหม',
            choices: ['บางคนไม่เห็นด้วย', 'เห็นด้วยทุกคน'],
            correct: 'บางคนไม่เห็นด้วย',
            why: 'เพราะในเรื่องบอกว่า some people disagreed with the plan คำว่า dis แปลว่าไม่'
          }
        },
        {
          id: '28-12',
          rule: 'prefix-other',
          text: 'ในเรื่อง คำว่า returned แปลว่าอะไร',
          choices: ['กลับมา', 'หายไป'],
          correct: 'กลับมา',
          why: 'เพราะ re แปลว่าอีกครั้ง และก่อนหน้านั้นบอกว่า now the water is clean น้ำสะอาดแล้วปลาจึงกลับมา',
          retry: {
            id: '28-12r',
            rule: 'prefix-not',
            text: 'ในเรื่อง คำว่า unsafe แปลว่าอะไร',
            choices: ['ปลอดภัยมาก', 'ไม่ปลอดภัย'],
            correct: 'ไม่ปลอดภัย',
            why: 'เพราะ un แปลว่าไม่ และก่อนหน้านั้นบอกว่ามีขยะในแม่น้ำ น้ำจึงไม่ปลอดภัย'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ตั้งใจฟังต้นคำ เพราะ un, im, dis สั้น ๆ เปลี่ยนความหมายทั้งประโยค',
          points: []
        }
      ],
      questions: [
        {
          id: '28-13',
          rule: 'listen-prefix',
          text: 'น้ำที่นี่ปลอดภัยไหม',
          say: 'The water here is unsafe.',
          thai: 'น้ำที่นี่ไม่ปลอดภัย',
          choices: ['ปลอดภัย', 'ไม่ปลอดภัย'],
          correct: 'ไม่ปลอดภัย',
          why: 'เพราะประโยคคือ The water here is unsafe. ได้ยิน un หน้า safe คือไม่ปลอดภัย ถ้าปลอดภัยจะเป็น The water here is safe.',
          retry: {
            id: '28-13r',
            rule: 'listen-prefix',
            text: 'พี่ชายเห็นด้วยไหม',
            say: 'My brother disagrees with me.',
            thai: 'พี่ชายไม่เห็นด้วยกับฉัน',
            choices: ['ไม่เห็นด้วย', 'เห็นด้วย'],
            correct: 'ไม่เห็นด้วย',
            why: 'เพราะประโยคคือ My brother disagrees with me. ได้ยิน dis หน้า agrees คือไม่เห็นด้วย ถ้าเห็นด้วยจะเป็น My brother agrees with me.'
          }
        },
        {
          id: '28-14',
          rule: 'listen-prefix',
          text: 'วันนี้ทำเสร็จได้ไหม',
          say: 'It is impossible to finish today.',
          thai: 'วันนี้ทำให้เสร็จเป็นไปไม่ได้',
          choices: ['ทำไม่ได้', 'ทำได้'],
          correct: 'ทำไม่ได้',
          why: 'เพราะประโยคคือ It is impossible to finish today. ได้ยิน im หน้า possible คือเป็นไปไม่ได้ ถ้าทำได้จะเป็น It is possible to finish today.',
          retry: {
            id: '28-14r',
            rule: 'listen-prefix',
            text: 'เขาทำงานแบบไหน',
            say: 'He is a careless doctor.',
            thai: 'เขาเป็นหมอที่สะเพร่า',
            choices: ['รอบคอบ', 'สะเพร่า'],
            correct: 'สะเพร่า',
            why: 'เพราะประโยคคือ He is a careless doctor. ได้ยิน less ท้ายคำคือไม่ระวัง ถ้ารอบคอบจะเป็น He is a careful doctor.'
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
          text: 'มี 10 ข้อ ข้อละ 4 ตัวเลือก 3 ข้อสุดท้ายทบทวนบทที่ 27, 26 และ 25',
          points: []
        }
      ],
      questions: [
        {
          id: '28-t01',
          rule: 'fam-noun',
          text: 'Air ___ is a big problem in many cities.',
          thai: 'มลพิษทางอากาศเป็นปัญหาใหญ่ในหลายเมือง',
          choices: ['pollute', 'polluted', 'pollution', 'pollutes'],
          correct: 'pollution',
          why: 'เพราะเป็นประธานของ is จึงใช้คำนาม ซึ่งลงท้ายด้วย tion ส่วน pollute เป็นกริยา เช่น Cars pollute the air.'
        },
        {
          id: '28-t02',
          rule: 'fam-adj',
          text: 'The storm was very ___.',
          thai: 'พายุอันตรายมาก',
          choices: ['danger', 'dangerous', 'dangerously', 'dangers'],
          correct: 'dangerous',
          why: 'เพราะหลัง was very ใช้คำบอกลักษณะ ซึ่งลงท้ายด้วย ous ส่วน danger เป็นคำนาม เช่น We were in danger.'
        },
        {
          id: '28-t03',
          rule: 'fam-less',
          text: 'All the roads have changed, so this old map is ___.',
          thai: 'ถนนเปลี่ยนไปหมดแล้ว แผนที่เก่านี้จึงใช้ประโยชน์ไม่ได้',
          choices: ['useful', 'use', 'uses', 'useless'],
          correct: 'useless',
          why: 'เพราะถนนเปลี่ยนไปแล้ว แผนที่จึงไม่มีประโยชน์ ใช้ less ส่วน useful ตรงข้ามกัน เช่น The new map is useful.'
        },
        {
          id: '28-t04',
          rule: 'prefix-not',
          text: 'He talks to no one at work. He is ___.',
          thai: 'เขาไม่คุยกับใครที่ทำงาน เขาไม่เป็นมิตร',
          choices: ['unfriendly', 'friendly', 'friends', 'a friend'],
          correct: 'unfriendly',
          why: 'เพราะไม่คุยกับใคร แปลว่าไม่เป็นมิตร จึงเติม un ส่วน friendly ตรงข้ามกัน เช่น She talks to everyone. She is friendly.'
        },
        {
          id: '28-t05',
          rule: 'prefix-other',
          text: "I didn't understand the story, so I will ___ it.",
          thai: 'ฉันไม่เข้าใจเรื่องนี้ จึงจะอ่านอีกครั้ง',
          choices: ['misread', 'reader', 'reread', 'reading'],
          correct: 'reread',
          why: 'เพราะยังไม่เข้าใจ จึงต้องอ่านอีกครั้ง ใช้ re ส่วน mis แปลว่าผิด และ reader คือคนอ่าน'
        },
        {
          id: '28-t06',
          rule: 'fam-person',
          text: 'The ___ of this app is only 15 years old.',
          thai: 'ผู้สร้างแอปนี้อายุแค่ 15 ปี',
          choices: ['creation', 'creator', 'create', 'creative'],
          correct: 'creator',
          why: 'เพราะอายุ 15 ปีคือพูดถึงคน จึงใช้ or ส่วน creation คือสิ่งที่สร้าง และ creative คือมีความคิดสร้างสรรค์'
        },
        {
          id: '28-t07',
          rule: 'fam-noun',
          text: 'ประโยคไหนถูก',
          thai: 'พวกเราต้องปกป้องธรรมชาติ',
          choices: ['We must protection nature.', 'We must protect natural.', 'We must protection natural.', 'We must protect nature.'],
          correct: 'We must protect nature.',
          why: 'เพราะหลัง must ใช้กริยา protect และสิ่งที่ถูกปกป้องเป็นคำนาม nature ถ้าใช้ natural ต้องมีคำนามตามหลัง เช่น We must protect natural forests.'
        },
        {
          id: '28-t08',
          rule: 'ctx-contrast',
          text: 'This bag is not strong, but that one is durable. คำว่า durable แปลว่าอะไร',
          thai: 'ถุงใบนี้ไม่แข็งแรง แต่ใบนั้นทนทาน',
          choices: ['บางมาก', 'สกปรก', 'ทนทาน', 'ราคาถูก'],
          correct: 'ทนทาน',
          why: 'เพราะ but บอกว่าสองส่วนตรงข้ามกัน อีกส่วนคือ not strong แปลว่าไม่แข็งแรง durable จึงแปลว่าทนทาน'
        },
        {
          id: '28-t09',
          rule: 'parallel',
          text: 'You can help by walking, recycling and ___ trees.',
          thai: 'คุณช่วยได้ด้วยการเดิน รีไซเคิล และปลูกต้นไม้',
          choices: ['planting', 'plant', 'plants', 'planted'],
          correct: 'planting',
          why: 'เพราะตัวหน้าเป็น walking, recycling จึงเติม ing ให้เหมือนกัน ถ้าตัวหน้าเป็น to walk ใช้ plant เช่น I want to walk and plant trees.'
        },
        {
          id: '28-t10',
          rule: 'subj-real',
          text: 'The waste in these rivers ___ from the city.',
          thai: 'ขยะในแม่น้ำพวกนี้มาจากในเมือง',
          choices: ['come', 'comes', 'are coming', 'have come'],
          correct: 'comes',
          why: 'เพราะประธานตัวจริงคือ The waste นับไม่ได้ จึงเติม s ส่วน in these rivers ใส่วงเล็บแล้วข้ามไป ถ้าแม่น้ำเป็นประธานไม่เติม เช่น These rivers come from the mountain.'
        }
      ]
    }
  ]
};
