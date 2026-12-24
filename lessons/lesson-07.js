// เนื้อหาบทที่ 7 ประโยคและประกาศทั้งหมดแต่งขึ้น
// ข้อความในเครื่องหมาย ` ` ขึ้นบรรทัดใหม่ได้ และใส่ทั้ง ' และ " ได้
lessonData[7] = {
  title: 'can / must',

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
        { word: 'data', meaning: 'ข้อมูล' },
        { word: 'private', meaning: 'ส่วนตัว' },
        { word: 'public', meaning: 'สาธารณะ ใครก็เห็นได้' },
        { word: 'strong', meaning: 'แข็งแรง ถ้าใช้กับรหัสผ่านคือ เดายาก' },
        { word: 'lock', meaning: 'ล็อก' },
        { word: 'change', meaning: 'เปลี่ยน' },
        { word: 'delete', meaning: 'ลบ' },
        { word: 'use', meaning: 'ใช้' },
        { word: 'remember', meaning: 'จำได้' },
        { word: 'keep', meaning: 'เก็บ รักษาไว้' }
      ],
      questions: []
    },

    {
      name: 'ตอนที่ 1',
      teach: [
        {
          heading: "can ทำได้ / can't ทำไม่ได้",
          text: 'ทุกประธานใช้ can เหมือนกัน ไม่มี cans',
          points: [
            'หลัง can กริยาเป็นรูปเดิม ไม่เติม s เช่น She *can use* this app.',
            "ทำไม่ได้ ใช้ can't เช่น He *can't* use this app. (can't ย่อมาจาก cannot)",
            'เป็นกฎเดียวกับ do และ does ในบทที่ 6 คือมีกริยาช่วยแล้ว กริยาหลักใช้รูปเดิม ส่วน must ในตอนที่ 2 ก็เหมือนกัน'
          ],
          form: [
            "ประธาน + can, can't + V1"
          ]
        }
      ],
      questions: [
        {
          id: '7-01',
          rule: 'can-base',
          text: 'My mother ___ use this app.',
          thai: 'แม่ของฉันใช้แอปนี้ได้',
          choices: ['can', 'cans'],
          correct: 'can',
          why: 'เพราะ can ไม่เติม s แม้ประธานเป็นคนเดียว ถ้าไม่มี can กริยาหลักจึงเติม s เช่น My mother uses this app.',
          retry: {
            id: '7-01r',
            rule: 'can-base',
            text: 'He ___ lock the phone.',
            thai: 'เขาล็อกโทรศัพท์ได้',
            choices: ['cans', 'can'],
            correct: 'can',
            why: 'เพราะ can ไม่เติม s แม้ประธานเป็นคนเดียว ถ้าไม่มี can กริยาหลักจึงเติม s เช่น He locks the phone.'
          }
        },
        {
          id: '7-02',
          rule: 'can-base',
          text: 'She ___ the photo.',
          thai: 'เธอลบรูปได้',
          choices: ['can delete', 'can deletes'],
          correct: 'can delete',
          why: 'เพราะหลัง can กริยาเป็นรูปเดิม ถ้าไม่มี can จึงเติม s เช่น She deletes the photo.',
          retry: {
            id: '7-02r',
            rule: 'can-base',
            text: 'My brother ___ the code.',
            thai: 'พี่ชายหรือน้องชายของฉันเปลี่ยนรหัสได้',
            choices: ['can changes', 'can change'],
            correct: 'can change',
            why: 'เพราะหลัง can กริยาเป็นรูปเดิม ถ้าไม่มี can จึงเติม s เช่น My brother changes the code.'
          }
        },
        {
          id: '7-03',
          rule: 'can-cant',
          text: 'ฉันลืมรหัสผ่าน: I ___ remember my password.',
          thai: 'ฉันจำรหัสผ่านของฉันไม่ได้',
          choices: ['can', "can't"],
          correct: "can't",
          why: "เพราะลืมแล้วคือจำไม่ได้ จึงใช้ can't ถ้าจำได้ใช้ can เช่น I can remember my password.",
          retry: {
            id: '7-03r',
            rule: 'can-cant',
            text: 'แอปเสีย: We ___ use the app.',
            thai: 'พวกเราใช้แอปนี้ไม่ได้',
            choices: ["can't", 'can'],
            correct: "can't",
            why: "เพราะแอปเสียคือใช้ไม่ได้ จึงใช้ can't ถ้าใช้ได้ใช้ can เช่น We can use the app."
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 2',
      teach: [
        {
          heading: 'must ต้อง / must not ห้าม',
          text: 'ใช้เหมือน can คือทุกประธานใช้ must และกริยาเป็นรูปเดิม',
          points: [
            'จำเป็นต้องทำ ใช้ must เช่น You *must* lock your phone.',
            'ห้ามทำ ใช้ must not เช่น You *must not* share your password.',
            'ระวัง: must not แปลว่า "ห้าม" ไม่ได้แปลว่า "ไม่ต้อง"'
          ],
          form: [
            'ประธาน + must, must not + V1'
          ]
        }
      ],
      questions: [
        {
          id: '7-04',
          rule: 'must',
          text: 'ธนาคารบอกว่าจำเป็น ไม่ทำไม่ได้: You ___ change your password.',
          thai: 'คุณต้องเปลี่ยนรหัสผ่าน',
          choices: ['can', 'must'],
          correct: 'must',
          why: 'เพราะจำเป็นต้องทำใช้ must ถ้าทำได้แต่ไม่บังคับใช้ can เช่น You can change your password. (เปลี่ยนได้)',
          retry: {
            id: '7-04r',
            rule: 'must',
            text: 'ทำก็ได้ ไม่ทำก็ได้: You ___ delete your old photos.',
            thai: 'คุณลบรูปเก่าได้',
            choices: ['can', 'must'],
            correct: 'can',
            why: 'เพราะไม่บังคับ จึงใช้ can ถ้าจำเป็นต้องทำใช้ must เช่น You must delete your old photos. (ต้องลบ)'
          }
        },
        {
          id: '7-05',
          rule: 'can-base',
          text: 'My father must ___ his phone.',
          thai: 'พ่อของฉันต้องล็อกโทรศัพท์',
          choices: ['lock', 'locks'],
          correct: 'lock',
          why: 'เพราะหลัง must กริยาเป็นรูปเดิม เหมือนหลัง can ถ้าไม่มี must จึงเติม s เช่น My father locks his phone.',
          retry: {
            id: '7-05r',
            rule: 'can-base',
            text: 'She must ___ a strong password.',
            thai: 'เธอต้องใช้รหัสผ่านที่เดายาก',
            choices: ['uses', 'use'],
            correct: 'use',
            why: 'เพราะหลัง must กริยาเป็นรูปเดิม เหมือนหลัง can ถ้าไม่มี must จึงเติม s เช่น She uses a strong password.'
          }
        },
        {
          id: '7-06',
          rule: 'must',
          text: 'ธนาคารห้ามทำ: You ___ send your code to strangers.',
          thai: 'คุณห้ามส่งรหัสให้คนแปลกหน้า',
          choices: ['must', 'must not'],
          correct: 'must not',
          why: 'เพราะห้ามทำใช้ must not ถ้าจำเป็นต้องทำใช้ must เช่น You must call your bank.',
          retry: {
            id: '7-06r',
            rule: 'must',
            text: 'ห้ามทำ: They ___ use my account.',
            thai: 'พวกเขาห้ามใช้บัญชีของฉัน',
            choices: ['must not', 'must'],
            correct: 'must not',
            why: 'เพราะห้ามทำใช้ must not ถ้าจำเป็นต้องทำใช้ must เช่น They must use my account. (พวกเขาต้องใช้บัญชีของฉัน)'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 3',
      teach: [
        {
          heading: 'ถามด้วย Can',
          text: 'ย้าย can มาไว้หน้าประโยค ไม่ต้องใช้ Do หรือ Does',
          points: [
            'You *can* see my photos. เป็น *Can* you see my photos?',
            "ตอบ Yes, I *can*. หรือ No, I *can't*."
          ],
          form: [
            'Can + ประธาน + V1?'
          ]
        }
      ],
      questions: [
        {
          id: '7-07',
          rule: 'can-ask',
          text: '___ she use this phone?',
          thai: 'เธอใช้โทรศัพท์เครื่องนี้ได้ไหม',
          choices: ['Can', 'Is'],
          correct: 'Can',
          why: 'เพราะ use เป็นกริยาหลัก จึงใช้ Is ไม่ได้ ถามว่าทำได้ไหมใช้ Can ส่วน Is ใช้เมื่อไม่มีกริยาหลัก เช่น Is she busy?',
          retry: {
            id: '7-07r',
            rule: 'can-ask',
            text: '___ you remember the code?',
            thai: 'คุณจำรหัสได้ไหม',
            choices: ['Are', 'Can'],
            correct: 'Can',
            why: 'เพราะ remember เป็นกริยาหลัก จึงใช้ Are ไม่ได้ ถามว่าทำได้ไหมใช้ Can ส่วน Are ใช้เมื่อไม่มีกริยาหลัก เช่น Are you busy?'
          }
        },
        {
          id: '7-08',
          rule: 'can-base',
          text: 'Can he ___ the password?',
          thai: 'เขาเปลี่ยนรหัสผ่านได้ไหม',
          choices: ['changes', 'change'],
          correct: 'change',
          why: 'เพราะมี Can แล้ว กริยาหลักเป็นรูปเดิม ถ้าไม่มี Can จึงเติม s เช่น He changes the password.',
          retry: {
            id: '7-08r',
            rule: 'can-base',
            text: 'Can your mother ___ the photo?',
            thai: 'แม่ของคุณลบรูปได้ไหม',
            choices: ['delete', 'deletes'],
            correct: 'delete',
            why: 'เพราะมี Can แล้ว กริยาหลักเป็นรูปเดิม ถ้าไม่มี Can จึงเติม s เช่น Your mother deletes the photo.'
          }
        },
        {
          id: '7-09',
          rule: 'answer-short',
          text: 'Can strangers see your photos? No, they ___.',
          thai: 'คนแปลกหน้าเห็นรูปของคุณได้ไหม ไม่ได้',
          choices: ["can't", "don't"],
          correct: "can't",
          why: "เพราะถามด้วย Can จึงตอบด้วย can't ถ้าถามด้วย Do จึงตอบ don't เช่น Do they see your photos? No, they don't.",
          retry: {
            id: '7-09r',
            rule: 'answer-short',
            text: 'Can he lock the phone? Yes, he ___.',
            thai: 'เขาล็อกโทรศัพท์ได้ไหม ได้',
            choices: ['does', 'can'],
            correct: 'can',
            why: 'เพราะถามด้วย Can จึงตอบด้วย can ถ้าถามด้วย Does จึงตอบ does เช่น Does he lock the phone? Yes, he does.'
          }
        }
      ]
    },

    {
      name: 'ตอนที่ 4',
      teach: [
        {
          heading: 'ใครทำ และทำกับใคร',
          text: 'คำเรียกคนมี 2 แบบ อยู่หน้ากริยาเป็นคนทำ อยู่หลังกริยาเป็นคนที่ถูกทำด้วย ภาษาไทยใช้คำเดิม แต่ภาษาอังกฤษเปลี่ยนคำ',
          points: [
            'I เป็น *me*, he เป็น *him*, she เป็น *her*, we เป็น *us*, they เป็น *them*',
            'you กับ it ใช้คำเดิมทั้ง 2 ที่',
            '*He* can call *me*. (เขาโทรหาฉันได้) กับ *I* can call *him*. (ฉันโทรหาเขาได้)',
            'หลังคำว่า to ก็ใช้แบบหลังกริยา เช่น Send the code to *me*. (ส่งรหัสมาให้ฉัน)'
          ],
          form: [
            'คนทำ: I, he, she, we, they + กริยา',
            'คนที่ถูกทำด้วย: กริยา + me, him, her, us, them'
          ]
        }
      ],
      questions: [
        {
          id: '7-14',
          rule: 'object-word',
          text: 'แม่โทรหาฉันได้: My mother can call ___.',
          choices: ['I', 'me'],
          correct: 'me',
          why: 'เพราะอยู่หลังกริยา call คือคนที่ถูกโทรหา จึงใช้ me ส่วน I ใช้เป็นคนทำ เช่น I can call my mother.',
          retry: {
            id: '7-14r',
            rule: 'object-word',
            text: "เราโทรหาพวกเขาไม่ได้: We can't call ___.",
            choices: ['them', 'they'],
            correct: 'them',
            why: "เพราะอยู่หลังกริยา call คือคนที่ถูกโทรหา จึงใช้ them ส่วน they ใช้เป็นคนทำ เช่น They can't call us."
          }
        },
        {
          id: '7-15',
          rule: 'object-word',
          text: "อย่าส่งรหัสให้เขา (ผู้ชาย): Don't send the code to ___.",
          choices: ['him', 'he'],
          correct: 'him',
          why: 'เพราะอยู่หลัง to คือคนที่ได้รับ จึงใช้ him ส่วน he ใช้เป็นคนทำ เช่น He sends the code.',
          retry: {
            id: '7-15r',
            rule: 'object-word',
            text: 'คุณส่งรูปให้เธอ (ผู้หญิง) ได้: You can send the photo to ___.',
            choices: ['she', 'her'],
            correct: 'her',
            why: 'เพราะอยู่หลัง to คือคนที่ได้รับ จึงใช้ her ส่วน she ใช้เป็นคนทำ เช่น She can send the photo.'
          }
        },
        {
          id: '7-16',
          rule: 'object-word',
          text: "___ can't see us.",
          thai: 'พวกเขาเห็นเราไม่ได้',
          choices: ['Them', 'They'],
          correct: 'They',
          why: "เพราะอยู่หน้ากริยา คือคนทำ จึงใช้ They ส่วน them อยู่หลังกริยา เช่น We can't see them. (เราเห็นพวกเขาไม่ได้)",
          retry: {
            id: '7-16r',
            rule: 'object-word',
            text: '___ must change the password.',
            thai: 'เขาต้องเปลี่ยนรหัสผ่าน',
            choices: ['He', 'Him'],
            correct: 'He',
            why: 'เพราะอยู่หน้ากริยา คือคนทำ จึงใช้ He ส่วน him อยู่หลังกริยา เช่น You must call him. (คุณต้องโทรหาเขา)'
          }
        }
      ]
    },

    {
      name: 'อ่าน',
      teach: [
        {
          heading: 'อ่านประกาศ',
          text: 'ประกาศแนะนำผู้ใช้แอป อ่านแล้วตอบคำถาม ไม่ต้องแปลทุกคำ',
          points: []
        }
      ],
      passage: `Keep your data safe
You must lock your phone. You must use a strong password. Don't use your name. You can change your password in the app.
Your bank can call you, but it must not ask for your password.
Is your account public? Then strangers can see your photos. You can delete your old photos.`,
      passageThai: `รักษาข้อมูลของคุณให้ปลอดภัย
คุณต้องล็อกโทรศัพท์ ต้องใช้รหัสผ่านที่เดายาก อย่าใช้ชื่อของคุณ คุณเปลี่ยนรหัสผ่านได้ในแอป
ธนาคารของคุณโทรหาคุณได้ แต่ห้ามขอรหัสผ่าน
บัญชีของคุณเป็นสาธารณะไหม ถ้าใช่ คนแปลกหน้าก็เห็นรูปของคุณได้ คุณลบรูปเก่าได้`,
      questions: [
        {
          id: '7-10',
          rule: 'read-detail',
          text: 'ประกาศบอกว่าอย่าใช้อะไรเป็นรหัสผ่าน',
          choices: ['ชื่อของเรา', 'รหัสที่เดายาก'],
          correct: 'ชื่อของเรา',
          why: "เพราะประกาศบอกว่า Don't use your name. ส่วนรหัสที่เดายากคือสิ่งที่ต้องใช้: You must use a strong password.",
          retry: {
            id: '7-10r',
            rule: 'read-detail',
            text: 'เปลี่ยนรหัสผ่านได้ที่ไหน',
            choices: ['ในแอป', 'ที่ธนาคาร'],
            correct: 'ในแอป',
            why: 'เพราะประกาศบอกว่า You can change your password in the app. ส่วนธนาคาร พูดถึงแค่เรื่องโทรหาเรา'
          }
        },
        {
          id: '7-11',
          rule: 'read-detail',
          text: 'ธนาคารทำอะไรได้',
          choices: ['โทรหาเรา', 'ขอรหัสผ่านของเรา'],
          correct: 'โทรหาเรา',
          why: 'เพราะประกาศบอกว่า Your bank can call you ส่วนรหัสผ่าน ธนาคารห้ามขอ: it must not ask for your password',
          retry: {
            id: '7-11r',
            rule: 'read-detail',
            text: 'ถ้าบัญชีเป็นสาธารณะ คนแปลกหน้าทำอะไรได้',
            choices: ['เห็นรูปของเรา', 'ลบรูปของเรา'],
            correct: 'เห็นรูปของเรา',
            why: 'เพราะประกาศบอกว่า strangers can see your photos ส่วนคนที่ลบรูปได้คือเราเอง: You can delete your old photos.'
          }
        }
      ]
    },

    {
      name: 'ฟัง',
      teach: [
        {
          heading: 'ฟังแล้วตอบ',
          text: "กดฟังกี่ครั้งก็ได้ can มักพูดสั้นและเบา ส่วน can't มักพูดชัดและหนักกว่า",
          points: []
        }
      ],
      questions: [
        {
          id: '7-12',
          rule: 'listen-can',
          text: 'เธอจำรหัสผ่านได้ไหม',
          say: "She can't remember her password.",
          thai: 'เธอจำรหัสผ่านของเธอไม่ได้',
          choices: ['จำได้', 'จำไม่ได้'],
          correct: 'จำไม่ได้',
          why: "เพราะประโยคคือ She can't remember her password. คำว่า can't แปลว่าทำไม่ได้ ถ้าจำได้จะเป็น She can remember her password.",
          retry: {
            id: '7-12r',
            rule: 'listen-can',
            text: 'เขาล็อกโทรศัพท์ได้ไหม',
            say: 'He can lock his phone.',
            thai: 'เขาล็อกโทรศัพท์ของเขาได้',
            choices: ['ล็อกได้', 'ล็อกไม่ได้'],
            correct: 'ล็อกได้',
            why: "เพราะประโยคคือ He can lock his phone. คำว่า can แปลว่าทำได้ ถ้าทำไม่ได้จะเป็น He can't lock his phone."
          }
        },
        {
          id: '7-13',
          rule: 'listen-must',
          text: 'คนพูดบอกว่าอะไร',
          say: 'You must not share this photo.',
          thai: 'คุณห้ามแชร์รูปนี้',
          choices: ['ต้องแชร์รูปนี้', 'ห้ามแชร์รูปนี้'],
          correct: 'ห้ามแชร์รูปนี้',
          why: 'เพราะประโยคคือ You must not share this photo. คำว่า must not แปลว่าห้าม ถ้าต้องแชร์จะเป็น You must share this photo.',
          retry: {
            id: '7-13r',
            rule: 'listen-must',
            text: 'คนพูดบอกว่าอะไร',
            say: 'You must change your password.',
            thai: 'คุณต้องเปลี่ยนรหัสผ่าน',
            choices: ['ต้องเปลี่ยนรหัสผ่าน', 'ห้ามเปลี่ยนรหัสผ่าน'],
            correct: 'ต้องเปลี่ยนรหัสผ่าน',
            why: 'เพราะประโยคคือ You must change your password. ไม่มี not ถ้าห้ามจะเป็น You must not change your password.'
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
          text: 'มี 10 ข้อ 3 ข้อสุดท้ายทบทวนบทที่ 6, 5 และ 4',
          points: []
        }
      ],
      questions: [
        {
          id: '7-t01',
          rule: 'can-base',
          text: 'My sister ___ lock this phone.',
          thai: 'พี่สาวหรือน้องสาวของฉันล็อกโทรศัพท์เครื่องนี้ได้',
          choices: ['can', 'cans', 'is'],
          correct: 'can',
          why: 'เพราะ can ไม่เติม s และ lock เป็นกริยาหลัก จึงใช้ is ไม่ได้ ถ้าไม่มี can กริยาหลักจึงเติม s เช่น My sister locks this phone.'
        },
        {
          id: '7-t02',
          rule: 'can-base',
          text: 'He can ___ old photos.',
          thai: 'เขาลบรูปเก่าได้',
          choices: ['delete', 'deletes', 'deleting'],
          correct: 'delete',
          why: 'เพราะหลัง can กริยาเป็นรูปเดิม ถ้าไม่มี can จึงเติม s เช่น He deletes old photos.'
        },
        {
          id: '7-t03',
          rule: 'must',
          text: 'กฎของแอป ไม่ทำไม่ได้: You ___ use a strong password.',
          thai: 'คุณต้องใช้รหัสผ่านที่เดายาก',
          choices: ['can', 'must', 'must not'],
          correct: 'must',
          why: 'เพราะไม่ทำไม่ได้คือจำเป็น จึงใช้ must ถ้าห้ามทำใช้ must not เช่น You must not use your name.'
        },
        {
          id: '7-t04',
          rule: 'must',
          text: 'กฎของแอป ห้ามทำ: You ___ share your password.',
          thai: 'คุณห้ามแชร์รหัสผ่าน',
          choices: ['can', 'must', 'must not'],
          correct: 'must not',
          why: 'เพราะห้ามทำใช้ must not ถ้าจำเป็นต้องทำใช้ must เช่น You must lock your phone.'
        },
        {
          id: '7-t05',
          rule: 'can-ask',
          text: '___ they see my photos?',
          thai: 'พวกเขาเห็นรูปของฉันได้ไหม',
          choices: ['Can', 'Are', 'Is'],
          correct: 'Can',
          why: 'เพราะ see เป็นกริยาหลัก จึงใช้ Are หรือ Is ไม่ได้ ถามว่าทำได้ไหมใช้ Can ส่วน Are ใช้เมื่อไม่มีกริยาหลัก เช่น Are they safe?'
        },
        {
          id: '7-t06',
          rule: 'answer-short',
          text: 'Can she change the code? No, she ___.',
          thai: 'เธอเปลี่ยนรหัสได้ไหม ไม่ได้',
          choices: ["can't", "doesn't", "isn't"],
          correct: "can't",
          why: "เพราะถามด้วย Can จึงตอบด้วย can't ถ้าถามด้วย Does จึงตอบ doesn't เช่น Does she know the code? No, she doesn't."
        },
        {
          id: '7-t07',
          rule: 'can-base',
          text: 'ประโยคไหนถูก',
          thai: 'เขาต้องล็อกโทรศัพท์ของเขา',
          choices: ['He must lock his phone.', 'He must locks his phone.', 'He musts lock his phone.'],
          correct: 'He must lock his phone.',
          why: 'เพราะ must ไม่เติม s และกริยาข้างหลังเป็นรูปเดิม ถ้าไม่มี must จึงเติม s เช่น He locks his phone.'
        },
        {
          id: '7-t08',
          rule: 'ask-do',
          text: '___ he know the password?',
          thai: 'เขารู้รหัสผ่านไหม',
          choices: ['Do', 'Does', 'Is'],
          correct: 'Does',
          why: 'เพราะ he คือคนเดียว และ know เป็นกริยาหลัก จึงใช้ Does ส่วน you ใช้ Do เช่น Do you know the password?'
        },
        {
          id: '7-t09',
          rule: 'dont-base',
          text: "This app doesn't ___ my data.",
          thai: 'แอปนี้ไม่เก็บข้อมูลของฉัน',
          choices: ['keep', 'keeps', 'keeping'],
          correct: 'keep',
          why: "เพราะหลัง doesn't กริยาเป็นรูปเดิม ถ้าไม่มี doesn't จึงเติม s เช่น This app keeps my data."
        },
        {
          id: '7-t10',
          rule: 'these-those',
          text: 'รูปอยู่บนโทรศัพท์ในมือฉัน: ___ photos are private.',
          thai: 'รูปพวกนี้เป็นส่วนตัว',
          choices: ['This', 'These', 'Those'],
          correct: 'These',
          why: 'เพราะอยู่ใกล้ตัวและมีหลายรูป จึงใช้ these ถ้าอยู่ไกลใช้ those เช่น Those photos are private.'
        }
      ]
    }
  ]
};
