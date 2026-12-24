// เนื้อหาบทที่ 26 งานและการพัฒนาตัวเอง เรื่องทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[26] = {
  title: 'จุดหลอก 2: รูปคำและประโยคคู่ขนาน',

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
        { word: 'skill', meaning: 'ทักษะ' },
        { word: 'career', meaning: 'อาชีพ เส้นทางการทำงาน' },
        { word: 'training', meaning: 'การอบรม' },
        { word: 'opportunity', meaning: 'โอกาส' },
        { word: 'success', meaning: 'ความสำเร็จ' },
        { word: 'decision', meaning: 'การตัดสินใจ' },
        { word: 'improve', meaning: 'ทำให้ดีขึ้น' },
        { word: 'confident', meaning: 'มั่นใจ' },
        { word: 'creative', meaning: 'มีความคิดสร้างสรรค์' },
        { word: 'useful', meaning: 'มีประโยชน์' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: 'ตำแหน่งบอกรูปคำ',
          text: 'คำเดียวกันมีหลายรูป เช่น success, successful, successfully ข้อสอบให้เลือกรูปที่ตรงกับตำแหน่ง',
          points: [
            'คำนาม: This is *a success*. (นี่คือความสำเร็จ)',
            'คำบอกลักษณะ: a *successful* team (ทีมที่ประสบความสำเร็จ)',
            'คำบอกวิธีทำ: She worked *successfully*. (เธอทำงานได้สำเร็จ)'
          ],
          form: [
            'คำนาม: a, the, my, her + คำนาม',
            'คำบอกลักษณะ: คำบอกลักษณะ + คำนาม',
            'คำบอกวิธีทำ: กริยาหลัก + ... + คำเติม ly'
          ]
        },
        {
          heading: 'เคล็ดลับ: ดูคำหน้าและคำหลังช่องว่าง',
          text: 'ยังไม่ต้องแปล ดูตำแหน่งก่อน',
          points: [
            'หน้าช่องว่างเป็น a, the, my และข้างหลัง *ไม่มีคำนาม* ใช้คำนาม',
            'หลังช่องว่าง *มีคำนาม* ใช้คำบอกลักษณะ'
          ]
        }
      ],
      vocab: [
        { word: 'success', meaning: 'ความสำเร็จ' },
        { word: 'successful', meaning: 'ที่ประสบความสำเร็จ' },
        { word: 'successfully', meaning: 'อย่างสำเร็จ' }
      ],
      questions: [
        {
          id: '26-01',
          rule: 'form-noun',
          text: 'She talked about her ___.',
          thai: 'เธอพูดเรื่องความสำเร็จของเธอ',
          choices: ['successful', 'success'],
          correct: 'success',
          why: 'เพราะหน้าช่องว่างเป็น her และข้างหลังไม่มีคำนาม จึงใช้คำนาม success ถ้ามีคำนามตามหลังใช้ successful เช่น her successful project',
          retry: {
            id: '26-01r',
            rule: 'form-noun',
            text: 'The ___ was difficult.',
            thai: 'การตัดสินใจนั้นยาก',
            choices: ['decision', 'decide'],
            correct: 'decision',
            why: 'เพราะหน้าช่องว่างเป็น The และข้างหลังไม่มีคำนาม จึงใช้คำนาม decision ส่วน decide เป็นกริยา เช่น We must decide today.'
          }
        },
        {
          id: '26-02',
          rule: 'form-adj',
          text: 'She has a ___ career.',
          thai: 'เธอมีเส้นทางการทำงานที่ประสบความสำเร็จ',
          choices: ['successful', 'successfully'],
          correct: 'successful',
          why: 'เพราะข้างหลังมีคำนาม career จึงใช้คำบอกลักษณะ ส่วน successfully บอกว่าทำอย่างไร เช่น She works successfully.',
          retry: {
            id: '26-02r',
            rule: 'form-adj',
            text: 'He is a ___ doctor.',
            thai: 'เขาเป็นหมอที่รอบคอบ',
            choices: ['carefully', 'careful'],
            correct: 'careful',
            why: 'เพราะข้างหลังมีคำนาม doctor จึงใช้คำบอกลักษณะ ส่วน carefully บอกว่าทำอย่างไร เช่น He works carefully.'
          }
        },
        {
          id: '26-03',
          rule: 'form-adv',
          text: 'They finished the project ___.',
          thai: 'พวกเขาทำโครงการได้สำเร็จ',
          choices: ['successful', 'successfully'],
          correct: 'successfully',
          why: 'เพราะบอกว่าทำเสร็จ "อย่างไร" จึงใช้คำเติม ly ถ้าอยู่หน้าคำนามใช้ successful เช่น a successful project',
          retry: {
            id: '26-03r',
            rule: 'form-adv',
            text: 'You must read the email ___.',
            thai: 'คุณต้องอ่านอีเมลอย่างละเอียด',
            choices: ['carefully', 'careful'],
            correct: 'carefully',
            why: 'เพราะบอกว่าอ่าน "อย่างไร" จึงใช้คำเติม ly ถ้าอยู่หน้าคำนามใช้ careful เช่น a careful student'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'ท้ายคำบอกหน้าที่',
          text: 'ไม่รู้คำแปลก็ยังเดาได้ว่าเป็นคำชนิดไหน โดยดูที่ท้ายคำ',
          points: [
            'คำนามมักลงท้ายด้วย tion, sion, ment, ness เช่น informa*tion*, state*ment*, sad*ness*',
            'คำบอกลักษณะมักลงท้ายด้วย ful, ive, able เช่น beauti*ful*, act*ive*, comfort*able*',
            'คำบอกวิธีทำมักลงท้ายด้วย ly เช่น slow*ly*'
          ]
        },
        {
          heading: 'ข้อยกเว้นที่ข้อสอบชอบใช้',
          text: 'friendly (เป็นมิตร) ลงท้ายด้วย ly แต่เป็นคำบอกลักษณะ เช่น a *friendly* doctor',
          points: []
        }
      ],
      vocab: [
        { word: 'improvement', meaning: 'การทำให้ดีขึ้น' },
        { word: 'happiness', meaning: 'ความสุข' },
        { word: 'helpful', meaning: 'ที่ช่วยได้ มีประโยชน์' }
      ],
      questions: [
        {
          id: '26-04',
          rule: 'form-ending',
          text: 'This is a big ___ for our team.',
          thai: 'นี่คือการพัฒนาครั้งใหญ่ของทีมเรา',
          choices: ['improve', 'improvement'],
          correct: 'improvement',
          why: 'เพราะต้องการคำนาม และ ment เป็นท้ายคำของคำนาม ส่วน improve เป็นกริยา เช่น We must improve our work.',
          retry: {
            id: '26-04r',
            rule: 'form-ending',
            text: 'Money cannot buy ___.',
            thai: 'เงินซื้อความสุขไม่ได้',
            choices: ['happiness', 'happy'],
            correct: 'happiness',
            why: 'เพราะสิ่งที่ถูกซื้อต้องเป็นคำนาม และ ness เป็นท้ายคำของคำนาม ส่วน happy เป็นคำบอกลักษณะ เช่น I am happy.'
          }
        },
        {
          id: '26-05',
          rule: 'form-ending',
          text: 'She is a ___ engineer.',
          thai: 'เธอเป็นวิศวกรที่มีความคิดสร้างสรรค์',
          choices: ['creative', 'creation'],
          correct: 'creative',
          why: 'เพราะข้างหลังมีคำนาม engineer จึงใช้คำบอกลักษณะ ซึ่งลงท้ายด้วย ive ส่วน tion เป็นท้ายคำของคำนาม เช่น This robot is her creation.',
          retry: {
            id: '26-05r',
            rule: 'form-ending',
            text: 'This app is very ___.',
            thai: 'แอปนี้มีประโยชน์มาก',
            choices: ['help', 'helpful'],
            correct: 'helpful',
            why: 'เพราะหลัง is very ใช้คำบอกลักษณะ ซึ่งลงท้ายด้วย ful ส่วน help เป็นกริยาหรือคำนาม เช่น I need help.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'bored หรือ boring',
          text: 'สองคำนี้มาจากคำเดียวกัน แต่คนละมุมมอง',
          points: [
            'I am *bored*. (ฉันรู้สึกเบื่อ)',
            'The film is *boring*. (หนังน่าเบื่อ)'
          ],
          form: [
            'รู้สึก: คน + is + คำเติม ed',
            'ทำให้รู้สึก: คนหรือสิ่งของ + is + คำเติม ing'
          ]
        },
        {
          heading: 'เคล็ดลับ: ing แปลว่า "น่า..."',
          text: 'interesting น่าสนใจ, boring น่าเบื่อ, exciting น่าตื่นเต้น ส่วน ed แปลว่า "รู้สึก..."',
          points: [
            'ระวัง I am *boring*. แปลว่า ฉันเป็นคนน่าเบื่อ',
            'จำคำที่ตามหลังเป็นคู่: *interested in* (สนใจเรื่อง) และ *bored with* (เบื่อเรื่อง)'
          ]
        }
      ],
      vocab: [
        { word: 'interested', meaning: 'สนใจ' },
        { word: 'interesting', meaning: 'น่าสนใจ' },
        { word: 'bored', meaning: 'รู้สึกเบื่อ' },
        { word: 'boring', meaning: 'น่าเบื่อ' }
      ],
      questions: [
        {
          id: '26-06',
          rule: 'ed-ing-adj',
          text: 'I am ___ in this job.',
          thai: 'ฉันสนใจงานนี้',
          choices: ['interesting', 'interested'],
          correct: 'interested',
          why: 'เพราะฉันเป็นคนรู้สึกสนใจ จึงใช้คำเติม ed ส่วนงานที่น่าสนใจใช้คำเติม ing เช่น This job is interesting.',
          retry: {
            id: '26-06r',
            rule: 'ed-ing-adj',
            text: 'เธออยากกลับบ้าน เพราะรู้สึกเบื่อ: She was ___.',
            thai: 'เธอรู้สึกเบื่อ',
            choices: ['bored', 'boring'],
            correct: 'bored',
            why: 'เพราะเธอเป็นคนรู้สึกเบื่อ จึงใช้คำเติม ed ส่วน She was boring แปลว่าเธอเป็นคนน่าเบื่อ'
          }
        },
        {
          id: '26-07',
          rule: 'ed-ing-adj',
          text: 'The interview was ___.',
          thai: 'การสัมภาษณ์น่าสนใจ',
          choices: ['interesting', 'interested'],
          correct: 'interesting',
          why: 'เพราะการสัมภาษณ์รู้สึกเองไม่ได้ แต่ทำให้คนสนใจ จึงใช้คำเติม ing ส่วนคนที่รู้สึกใช้คำเติม ed เช่น I was interested.',
          retry: {
            id: '26-07r',
            rule: 'ed-ing-adj',
            text: 'This story is ___.',
            thai: 'เรื่องนี้น่าเบื่อ',
            choices: ['bored', 'boring'],
            correct: 'boring',
            why: 'เพราะเรื่องรู้สึกเองไม่ได้ แต่ทำให้คนเบื่อ จึงใช้คำเติม ing ส่วนคนที่รู้สึกใช้คำเติม ed เช่น I am bored.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'มี and แล้วต้องหน้าตาเหมือนกัน',
          text: 'คำที่เชื่อมด้วย and, or, but ต้องเป็นรูปเดียวกัน ข้อสอบเรียกว่าประโยคคู่ขนาน (parallel)',
          points: [
            'I like *swimming* and *running*. ไม่ใช่ swimming and run',
            'The room is *big*, *clean* and *quiet*.'
          ],
          form: [
            'Ving + and + Ving',
            'to + V1 + and + V1',
            'คำบอกลักษณะ + and + คำบอกลักษณะ'
          ]
        },
        {
          heading: 'เคล็ดลับ: ดูตัวที่อยู่หน้า and แล้วทำตาม',
          text: 'มีหลายตัวก็ดูตัวแรก เช่น ตัวแรกเติม ing ตัวที่เหลือก็เติม ing',
          points: []
        }
      ],
      vocab: [
        { word: 'office', meaning: 'ออฟฟิศ ที่ทำงาน' }
      ],
      questions: [
        {
          id: '26-08',
          rule: 'parallel',
          text: 'She enjoys reading and ___.',
          thai: 'เธอชอบอ่านและเขียน',
          choices: ['write', 'writing'],
          correct: 'writing',
          why: 'เพราะหน้า and เป็น reading จึงเติม ing ให้เหมือนกัน ถ้าตัวแรกเป็น to read ใช้ write เช่น She wants to read and write.',
          retry: {
            id: '26-08r',
            rule: 'parallel',
            text: 'I want to learn and ___ my English.',
            thai: 'ฉันอยากเรียนและทำให้ภาษาอังกฤษดีขึ้น',
            choices: ['improve', 'improving'],
            correct: 'improve',
            why: 'เพราะหน้า and เป็น to learn จึงใช้กริยาช่อง 1 เหมือนกัน ถ้าตัวแรกเติม ing ใช้ improving เช่น I enjoy learning and improving.'
          }
        },
        {
          id: '26-09',
          rule: 'parallel',
          text: 'He works quickly and ___.',
          thai: 'เขาทำงานเร็วและรอบคอบ',
          choices: ['carefully', 'careful'],
          correct: 'carefully',
          why: 'เพราะหน้า and เป็น quickly จึงเติม ly ให้เหมือนกัน ถ้าตัวแรกเป็นคำบอกลักษณะใช้ careful เช่น He is quick and careful.',
          retry: {
            id: '26-09r',
            rule: 'parallel',
            text: 'The new office is quiet, clean and ___.',
            thai: 'ออฟฟิศใหม่เงียบ สะอาด และปลอดภัย',
            choices: ['safely', 'safe'],
            correct: 'safe',
            why: 'เพราะตัวหน้าเป็นคำบอกลักษณะ quiet, clean จึงใช้ safe ให้เหมือนกัน ถ้าบอกว่าทำอย่างไรใช้ safely เช่น He drives slowly and safely.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 5',
      teach: [
        {
          heading: 'คำเชื่อมที่มาเป็นคู่',
          text: 'เห็นตัวแรกแล้วรู้ตัวที่สองทันที ต้องจำเป็นคู่',
          points: [
            'This phone is *both* cheap *and* good. (โทรศัพท์เครื่องนี้ทั้งถูกและดี)',
            'A กับ B ต้องเป็นรูปเดียวกันด้วย เช่น not only *cheap* but also *good*'
          ],
          form: [
            'both A and B (ทั้ง A และ B)',
            'either A or B (A หรือ B อย่างใดอย่างหนึ่ง)',
            'not only A but also B (ไม่ใช่แค่ A แต่ยัง B ด้วย)'
          ]
        }
      ],
      vocab: [
        { word: 'both', meaning: 'ทั้งสอง' },
        { word: 'either', meaning: 'อย่างใดอย่างหนึ่ง' },
        { word: 'not only', meaning: 'ไม่ใช่แค่' }
      ],
      questions: [
        {
          id: '26-10',
          rule: 'pair-words',
          text: 'You can ___ call or send an email.',
          thai: 'คุณจะโทรหรือส่งอีเมลก็ได้',
          choices: ['either', 'both'],
          correct: 'either',
          why: 'เพราะข้างหลังมี or จึงคู่กับ either ส่วน both คู่กับ and เช่น You can both call and send an email.',
          retry: {
            id: '26-10r',
            rule: 'pair-words',
            text: 'She speaks ___ Thai and English.',
            thai: 'เธอพูดได้ทั้งภาษาไทยและภาษาอังกฤษ',
            choices: ['either', 'both'],
            correct: 'both',
            why: 'เพราะข้างหลังมี and จึงคู่กับ both ส่วน either คู่กับ or เช่น You can speak either Thai or English.'
          }
        },
        {
          id: '26-11',
          rule: 'pair-words',
          text: 'He is not only creative ___ confident.',
          thai: 'เขาไม่ใช่แค่มีความคิดสร้างสรรค์ แต่ยังมั่นใจด้วย',
          choices: ['and also', 'but also'],
          correct: 'but also',
          why: 'เพราะ not only คู่กับ but also เสมอ ส่วน and คู่กับ both เช่น He is both creative and confident.',
          retry: {
            id: '26-11r',
            rule: 'pair-words',
            text: 'The training is not only free ___ useful.',
            thai: 'การอบรมนี้ไม่ใช่แค่ฟรี แต่ยังมีประโยชน์ด้วย',
            choices: ['but also', 'or'],
            correct: 'but also',
            why: 'เพราะ not only คู่กับ but also เสมอ ส่วน or คู่กับ either เช่น The training is either free or cheap.'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านเรื่องงานใหม่ของ Fon',
          text: 'เรื่องนี้แต่งขึ้น อ่านแล้วสังเกตคำที่มาเป็นคู่ (practise แปลว่า ฝึก)',
          points: []
        }
      ],
      passage: `Fon is a creative engineer, but she was bored with her old job. She wanted a new opportunity.
Last year she started training at night. She practised listening, speaking and writing in English.
In May she had an interview. It was difficult but interesting, and she was confident.
Now Fon has not only a new job but also a better salary. "It was a good decision," she says.`,
      passageThai: `Fon เป็นวิศวกรที่มีความคิดสร้างสรรค์ แต่เธอเบื่องานเก่า เธออยากได้โอกาสใหม่
ปีที่แล้วเธอเริ่มไปอบรมตอนกลางคืน เธอฝึกฟัง พูด และเขียนภาษาอังกฤษ
ในเดือนพฤษภาคมเธอไปสัมภาษณ์งาน มันยากแต่น่าสนใจ และเธอก็มั่นใจ
ตอนนี้ Fon ไม่ใช่แค่ได้งานใหม่ แต่ยังได้เงินเดือนดีขึ้นด้วย เธอพูดว่า "มันเป็นการตัดสินใจที่ดี"`,
      questions: [
        {
          id: '26-12',
          rule: 'read-detail',
          text: 'Fon รู้สึกอย่างไรกับงานเก่า',
          choices: ['เบื่อ', 'สนใจ'],
          correct: 'เบื่อ',
          why: 'เพราะในเรื่องบอกว่า she was bored with her old job คำว่า bored เติม ed คือรู้สึกเบื่อ',
          retry: {
            id: '26-12r',
            rule: 'read-detail',
            text: 'การสัมภาษณ์เป็นอย่างไร',
            choices: ['ง่ายแต่น่าเบื่อ', 'ยากแต่น่าสนใจ'],
            correct: 'ยากแต่น่าสนใจ',
            why: 'เพราะในเรื่องบอกว่า It was difficult but interesting คำว่า interesting เติม ing คือน่าสนใจ'
          }
        },
        {
          id: '26-13',
          rule: 'read-detail',
          text: 'ตอนนี้ Fon ได้อะไร',
          choices: ['งานใหม่อย่างเดียว', 'งานใหม่และเงินเดือนดีขึ้น'],
          correct: 'งานใหม่และเงินเดือนดีขึ้น',
          why: 'เพราะในเรื่องบอกว่า not only a new job but also a better salary คือได้ทั้งสองอย่าง',
          retry: {
            id: '26-13r',
            rule: 'read-detail',
            text: 'Fon ฝึกภาษาอังกฤษกี่ทักษะ',
            choices: ['3 ทักษะ', '1 ทักษะ'],
            correct: '3 ทักษะ',
            why: 'เพราะในเรื่องบอกว่า listening, speaking and writing คือ ฟัง พูด และเขียน'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: 'กดฟังกี่ครั้งก็ได้ ฟังท้ายคำว่าเป็น ed หรือ ing และฟังคำที่มาเป็นคู่',
          points: []
        }
      ],
      questions: [
        {
          id: '26-14',
          rule: 'listen-ed-ing',
          text: 'นักศึกษาเป็นอย่างไร',
          say: 'The students were bored.',
          thai: 'นักศึกษารู้สึกเบื่อ',
          choices: ['รู้สึกเบื่อ', 'เป็นคนน่าเบื่อ'],
          correct: 'รู้สึกเบื่อ',
          why: 'เพราะประโยคคือ The students were bored. ได้ยิน bored คือรู้สึกเบื่อ ถ้าเป็นคนน่าเบื่อจะเป็น The students were boring.',
          retry: {
            id: '26-14r',
            rule: 'listen-ed-ing',
            text: 'อาจารย์เป็นอย่างไร',
            say: 'The professor is interesting.',
            thai: 'อาจารย์เป็นคนน่าสนใจ',
            choices: ['กำลังสนใจ', 'เป็นคนน่าสนใจ'],
            correct: 'เป็นคนน่าสนใจ',
            why: 'เพราะประโยคคือ The professor is interesting. ได้ยิน interesting คือน่าสนใจ ถ้ากำลังสนใจจะเป็น The professor is interested.'
          }
        },
        {
          id: '26-15',
          rule: 'listen-pair',
          text: 'เขาพูดได้กี่ภาษา',
          say: 'He speaks not only Thai but also Japanese.',
          thai: 'เขาไม่ได้พูดได้แค่ภาษาไทย แต่ยังพูดภาษาญี่ปุ่นได้ด้วย',
          choices: ['1 ภาษา', '2 ภาษา'],
          correct: '2 ภาษา',
          why: 'เพราะประโยคคือ He speaks not only Thai but also Japanese. not only กับ but also คือได้ทั้งสองอย่าง ถ้าได้ภาษาเดียวจะเป็น He speaks only Thai.',
          retry: {
            id: '26-15r',
            rule: 'listen-pair',
            text: 'ต้องทำกี่อย่าง',
            say: 'You must either call or send an email.',
            thai: 'คุณต้องโทรหรือส่งอีเมล อย่างใดอย่างหนึ่ง',
            choices: ['อย่างเดียวก็พอ', 'ทั้งสองอย่าง'],
            correct: 'อย่างเดียวก็พอ',
            why: 'เพราะประโยคคือ You must either call or send an email. either กับ or คือเลือกอย่างใดอย่างหนึ่ง ถ้าทั้งสองอย่างจะเป็น both call and send'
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
          text: 'มี 10 ข้อ ข้อละ 4 ตัวเลือก 3 ข้อสุดท้ายทบทวนบทที่ 25, 24 และ 23',
          points: []
        }
      ],
      questions: [
        {
          id: '26-t01',
          rule: 'form-noun',
          text: 'It was a difficult ___.',
          thai: 'มันเป็นการตัดสินใจที่ยาก',
          choices: ['decide', 'decision', 'decided', 'decides'],
          correct: 'decision',
          why: 'เพราะหลัง a difficult ต้องมีคำนาม และ sion เป็นท้ายคำของคำนาม ส่วน decide เป็นกริยา เช่น It was difficult to decide.'
        },
        {
          id: '26-t02',
          rule: 'form-adj',
          text: 'He wants a ___ career.',
          thai: 'เขาอยากมีเส้นทางการทำงานที่ประสบความสำเร็จ',
          choices: ['success', 'successfully', 'successful', 'successes'],
          correct: 'successful',
          why: 'เพราะข้างหลังมีคำนาม career จึงใช้คำบอกลักษณะ ซึ่งลงท้ายด้วย ful ส่วน success เป็นคำนาม เช่น He wants success.'
        },
        {
          id: '26-t03',
          rule: 'form-adv',
          text: 'She talked to the customers ___.',
          thai: 'เธอคุยกับลูกค้าอย่างมั่นใจ',
          choices: ['confident', 'confidence', 'more confident', 'confidently'],
          correct: 'confidently',
          why: 'เพราะบอกว่าคุย "อย่างไร" จึงใช้คำเติม ly ถ้าอยู่หลัง is, was ใช้ confident เช่น She was confident.'
        },
        {
          id: '26-t04',
          rule: 'ed-ing-adj',
          text: 'Many students are ___ in this research.',
          thai: 'นักศึกษาหลายคนสนใจงานวิจัยนี้',
          choices: ['interested', 'interesting', 'interest', 'interests'],
          correct: 'interested',
          why: 'เพราะนักศึกษาเป็นคนรู้สึกสนใจ จึงใช้คำเติม ed ส่วนงานวิจัยใช้คำเติม ing เช่น This research is interesting.'
        },
        {
          id: '26-t05',
          rule: 'parallel',
          text: 'The training helps people to think, plan and ___.',
          thai: 'การอบรมช่วยให้คนคิด วางแผน และเขียนเป็น',
          choices: ['writing', 'writes', 'write', 'written'],
          correct: 'write',
          why: 'เพราะตัวหน้าเป็น to think, plan จึงใช้กริยาช่อง 1 เหมือนกัน ถ้าตัวหน้าเติม ing ใช้ writing เช่น I enjoy thinking, planning and writing.'
        },
        {
          id: '26-t06',
          rule: 'pair-words',
          text: 'We can ___ stay here or go home.',
          thai: 'พวกเราจะอยู่ที่นี่หรือกลับบ้านก็ได้',
          choices: ['both', 'not only', 'and', 'either'],
          correct: 'either',
          why: 'เพราะข้างหลังมี or จึงคู่กับ either ส่วน both คู่กับ and เช่น We can both eat and talk here.'
        },
        {
          id: '26-t07',
          rule: 'parallel',
          text: 'ประโยคไหนถูก',
          thai: 'เธอไม่ใช่แค่อ่าน แต่ยังเขียนด้วย',
          choices: ['She not only reads but also writes.', 'She not only reads but also writing.', 'She not only reads and also writes.', 'She not only reads but also write.'],
          correct: 'She not only reads but also writes.',
          why: 'เพราะ not only คู่กับ but also และหลังทั้งสองคำต้องเป็นรูปเดียวกัน คือ reads กับ writes ถ้าตัวหน้าเป็น reading ใช้ writing เช่น She enjoys not only reading but also writing.'
        },
        {
          id: '26-t08',
          rule: 'subj-one-of',
          text: 'One of these skills ___ difficult.',
          thai: 'ทักษะหนึ่งในนี้ยาก',
          choices: ['are', 'is', 'be', 'have'],
          correct: 'is',
          why: 'เพราะประธานคือ One อย่างเดียว ไม่ใช่ skills ที่อยู่ติดกัน ถ้าหลายอย่างใช้ are เช่น These skills are difficult.'
        },
        {
          id: '26-t09',
          rule: 'rep-not-to',
          text: `อาจารย์: "Don't be late." เล่าต่อ: The professor told us ___ late.`,
          thai: 'อาจารย์บอกพวกเราว่าอย่ามาสาย',
          choices: ["don't be", 'not be', 'not to be', "didn't be"],
          correct: 'not to be',
          why: "เพราะเล่าคำว่า Don't ใช้ not to ตามด้วยกริยาช่อง 1 ถ้าสั่งตรง ๆ จึงใช้ don't เช่น Don't be late."
        },
        {
          id: '26-t10',
          rule: 'prep-ing',
          text: 'She is good at ___ to customers.',
          thai: 'เธอคุยกับลูกค้าเก่ง',
          choices: ['talk', 'to talk', 'talks', 'talking'],
          correct: 'talking',
          why: 'เพราะหลัง at ใช้กริยาเติม ing ส่วนรูปเดิมใช้หลัง can เช่น She can talk to customers.'
        }
      ]
    }
  ]
};
