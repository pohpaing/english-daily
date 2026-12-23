// เนื้อหาบทที่ 1
lessonData[1] = {
  title: 'กริยาเติม s เมื่อไร',

  parts: [
    {
      name: 'บทเรียน',

      // คำสอนก่อนทำโจทย์ แสดงตามลำดับ
      teach: [
        {
          heading: '',
          text: 'ประธาน คือผู้ที่ทำกริยานั้นๆ ส่วนกริยา คือสิ่งที่ทำ',
          points: [
            'I, you, we, they: กริยาไม่เติม s เช่น I *run*.',
            'he, she, it หรือคนเดียว สิ่งเดียว: กริยาเติม s เช่น She *runs*.'
          ],
          form: [
            'I, you, we, they + V1',
            'he, she, it + V1 เติม s หรือ es'
          ]
        },
        {
          heading: 'เมื่อไรเติม es',
          text: 'ถ้ากริยาลงท้ายด้วย s, sh, ch, x, o ให้เติม es แทน s',
          points: [
            'wash เป็น *washes* เช่น She *washes* the car.',
            'fix เป็น *fixes* เช่น He *fixes* the car.'
          ]
        }
      ],

      // retry คือข้อสำรอง ใช้กฎเดียวกับข้อหลัก แสดงเมื่อตอบข้อหลักผิด
      questions: [
        {
          id: '1-01',
          rule: 's-none',
          text: 'I ___ water.',
          thai: 'ฉันดื่มน้ำ',
          choices: ['drink', 'drinks'],
          correct: 'drink',
          why: 'เพราะ I เป็นประธานพิเศษ กริยาไม่เติม s เหมือน you, we, they ส่วน he, she, it เติม s เช่น She drinks water.',
          retry: {
            id: '1-01r',
            rule: 's-none',
            text: 'You ___ English.',
            thai: 'คุณพูดภาษาอังกฤษ',
            choices: ['speak', 'speaks'],
            correct: 'speak',
            why: 'เพราะ You กริยาไม่เติม s เหมือน I, we, they แม้พูดกับคนเดียว ส่วน he, she, it เติม s เช่น He speaks English.'
          }
        },
        {
          id: '1-02',
          rule: 's-add',
          text: 'She ___ rice.',
          thai: 'เธอกินข้าว',
          choices: ['eat', 'eats'],
          correct: 'eats',
          why: 'เพราะ She คือคนเดียว กริยาต้องเติม s เหมือน he, it ส่วน I, you, we, they ไม่เติม s เช่น I eat rice.',
          retry: {
            id: '1-02r',
            rule: 's-add',
            text: 'He ___ milk.',
            thai: 'เขาชอบนม',
            choices: ['like', 'likes'],
            correct: 'likes',
            why: 'เพราะ He คือคนเดียว กริยาต้องเติม s เหมือน she, it ส่วน I, you, we, they ไม่เติม s เช่น I like milk.'
          }
        },
        {
          id: '1-03',
          rule: 's-none',
          text: 'They ___ football.',
          thai: 'พวกเขาเล่นฟุตบอล',
          choices: ['play', 'plays'],
          correct: 'play',
          why: 'เพราะ They คือหลายคน กริยาไม่เติม s เหมือน I, you, we ส่วน he, she, it เติม s เช่น He plays football.',
          retry: {
            id: '1-03r',
            rule: 's-none',
            text: 'We ___ rice.',
            thai: 'พวกเราหุงข้าว',
            choices: ['cook', 'cooks'],
            correct: 'cook',
            why: 'เพราะ We คือหลายคน กริยาไม่เติม s เหมือน I, you, they ส่วน he, she, it เติม s เช่น She cooks rice.'
          }
        },
        {
          id: '1-04',
          rule: 's-add',
          text: 'My father ___ books.',
          thai: 'พ่อของฉันอ่านหนังสือ',
          choices: ['read', 'reads'],
          correct: 'reads',
          why: 'เพราะ My father คือคนเดียว ใช้แทนด้วย he ได้ กริยาจึงต้องเติม s ส่วน I, you, we, they ไม่เติม s เช่น I read books.',
          retry: {
            id: '1-04r',
            rule: 's-add',
            text: 'My mom ___ cookies.',
            thai: 'แม่ของฉันอบคุกกี้',
            choices: ['bake', 'bakes'],
            correct: 'bakes',
            why: 'เพราะ My mom คือคนเดียว ใช้แทนด้วย she ได้ กริยาจึงต้องเติม s ส่วน I, you, we, they ไม่เติม s เช่น I bake cookies.'
          }
        },
        {
          id: '1-05',
          rule: 'es-add',
          text: 'The bus ___ to Chiang Mai.',
          thai: 'รถบัสไปเชียงใหม่',
          choices: ['go', 'goes'],
          correct: 'goes',
          why: 'เพราะ The bus คือสิ่งเดียว ใช้แทนด้วย it ได้ และ go ลงท้ายด้วย o จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I go to Chiang Mai.',
          retry: {
            id: '1-05r',
            rule: 'es-add',
            text: 'She ___ her homework.',
            thai: 'เธอทำการบ้านของเธอ',
            choices: ['do', 'does'],
            correct: 'does',
            why: 'เพราะ She คือคนเดียว และ do ลงท้ายด้วย o จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I do my homework.'
          }
        },
        {
          id: '1-06',
          rule: 'es-add',
          text: 'My mother ___ TV.',
          thai: 'แม่ของฉันดูทีวี',
          choices: ['watches', 'watchs'],
          correct: 'watches',
          why: 'เพราะ My mother คือคนเดียว ใช้แทนด้วย she ได้ และ watch ลงท้ายด้วย ch จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I watch TV.',
          retry: {
            id: '1-06r',
            rule: 'es-add',
            text: 'He ___ his teeth.',
            thai: 'เขาแปรงฟัน',
            choices: ['brushs', 'brushes'],
            correct: 'brushes',
            why: 'เพราะ He คือคนเดียว และ brush ลงท้ายด้วย sh จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I brush my teeth.'
          }
        }
      ]
    },
    {
      name: 'ทดสอบ',
      isTest: true, // แบบทดสอบไม่มีข้อสำรอง
      teach: [
        { heading: 'แบบทดสอบท้ายบท', text: 'มี 10 ข้อ ใช้กฎของบทนี้ทั้งหมด', points: [] }
      ],
      questions: [
        {
          id: '1-t01',
          rule: 's-none',
          text: 'I ___ a new phone.',
          thai: 'ฉันอยากได้โทรศัพท์ใหม่',
          choices: ['want', 'wants'],
          correct: 'want',
          why: 'เพราะ I กริยาไม่เติม s เหมือน you, we, they ส่วน he, she, it เติม s เช่น She wants a new phone.'
        },
        {
          id: '1-t02',
          rule: 's-add',
          text: 'He ___ Thai food.',
          thai: 'เขาทำอาหารไทย',
          choices: ['cook', 'cooks'],
          correct: 'cooks',
          why: 'เพราะ He คือคนเดียว กริยาต้องเติม s เหมือน she, it ส่วน I, you, we, they ไม่เติม s เช่น I cook Thai food.'
        },
        {
          id: '1-t03',
          rule: 'es-add',
          text: 'My sister ___ her hands.',
          thai: 'พี่สาวของฉันล้างมือ',
          choices: ['wash', 'washs', 'washes'],
          correct: 'washes',
          why: 'เพราะ My sister คือคนเดียว ใช้แทนด้วย she ได้ และ wash ลงท้ายด้วย sh จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I wash my hands.'
        },
        {
          id: '1-t04',
          rule: 's-none',
          text: 'We ___ in Bangkok.',
          thai: 'พวกเราอยู่ที่กรุงเทพฯ',
          choices: ['lives', 'live'],
          correct: 'live',
          why: 'เพราะ We คือหลายคน กริยาไม่เติม s เหมือน I, you, they ส่วน he, she, it เติม s เช่น He lives in Bangkok.'
        },
        {
          id: '1-t05',
          rule: 's-add',
          text: 'My dog ___ on the sofa.',
          thai: 'สุนัขของฉันนอนบนโซฟา',
          choices: ['sleeps', 'sleep'],
          correct: 'sleeps',
          why: 'เพราะ My dog คือสุนัขตัวเดียว ใช้แทนด้วย it ได้ กริยาจึงเติม s ส่วน I, you, we, they ไม่เติม s เช่น They sleep on the sofa.'
        },
        {
          id: '1-t06',
          rule: 'es-add',
          text: 'She ___ to work by bus.',
          thai: 'เธอไปทำงานด้วยรถเมล์',
          choices: ['gos', 'goes', 'go'],
          correct: 'goes',
          why: 'เพราะ She คือคนเดียว และ go ลงท้ายด้วย o จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I go to work by bus.'
        },
        {
          id: '1-t07',
          rule: 's-none',
          text: 'They ___ fruit.',
          thai: 'พวกเขาซื้อผลไม้',
          choices: ['buy', 'buys'],
          correct: 'buy',
          why: 'เพราะ They คือหลายคน กริยาไม่เติม s เหมือน I, you, we ส่วน he, she, it เติม s เช่น She buys fruit.'
        },
        {
          id: '1-t08',
          rule: 's-add',
          text: 'The shop ___ at nine.',
          thai: 'ร้านเปิดตอนเก้าโมง',
          choices: ['open', 'opens'],
          correct: 'opens',
          why: 'เพราะ The shop คือสิ่งเดียว ใช้แทนด้วย it ได้ กริยาจึงเติม s ส่วน I, you, we, they ไม่เติม s เช่น We open at nine.'
        },
        {
          id: '1-t09',
          rule: 'es-add',
          text: 'My brother ___ computers.',
          thai: 'พี่ชายของฉันซ่อมคอมพิวเตอร์',
          choices: ['fixes', 'fix', 'fixs'],
          correct: 'fixes',
          why: 'เพราะ My brother คือคนเดียว ใช้แทนด้วย he ได้ และ fix ลงท้ายด้วย x จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I fix computers.'
        },
        {
          id: '1-t10',
          rule: 's-add',
          text: 'My friend ___ an electric car.',
          thai: 'เพื่อนของฉันขับรถไฟฟ้า',
          choices: ['drives', 'drive'],
          correct: 'drives',
          why: 'เพราะ My friend คือเพื่อนคนเดียว กริยาจึงเติม s ส่วน I, you, we, they ไม่เติม s เช่น I drive an electric car.'
        }
      ]
    }
  ]
};
