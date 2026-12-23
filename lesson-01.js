// เนื้อหาบทที่ 1
const lesson = {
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
            'I, you, we, they: กริยาไม่เติม s เช่น I run.',
            'he, she, it หรือคนเดียว สิ่งเดียว: กริยาเติม s เช่น She runs.'
          ]
        },
        {
          heading: 'เมื่อไรเติม es',
          text: 'ถ้ากริยาลงท้ายด้วย s, sh, ch, x, o ให้เติม es แทน s',
          points: [
            'wash เป็น washes เช่น She washes the car.',
            'fix เป็น fixes เช่น He fixes the car.'
          ]
        }
      ],

      // retry คือข้อสำรอง ใช้กฎเดียวกับข้อหลัก แสดงเมื่อตอบข้อหลักผิด
      questions: [
        {
          text: 'I ___ water.',
          choices: ['drink', 'drinks'],
          correct: 'drink',
          why: 'เพราะ I เป็นประธานพิเศษ กริยาไม่เติม s เหมือน you, we, they ส่วน he, she, it เติม s เช่น She drinks water.',
          retry: {
            text: 'You ___ English.',
            choices: ['speak', 'speaks'],
            correct: 'speak',
            why: 'เพราะ You กริยาไม่เติม s เหมือน I, we, they แม้พูดกับคนเดียว ส่วน he, she, it เติม s เช่น He speaks English.'
          }
        },
        {
          text: 'She ___ rice.',
          choices: ['eat', 'eats'],
          correct: 'eats',
          why: 'เพราะ She คือคนเดียว กริยาต้องเติม s เหมือน he, it ส่วน I, you, we, they ไม่เติม s เช่น I eat rice.',
          retry: {
            text: 'He ___ milk.',
            choices: ['like', 'likes'],
            correct: 'likes',
            why: 'เพราะ He คือคนเดียว กริยาต้องเติม s เหมือน she, it ส่วน I, you, we, they ไม่เติม s เช่น I like milk.'
          }
        },
        {
          text: 'They ___ football.',
          choices: ['play', 'plays'],
          correct: 'play',
          why: 'เพราะ They คือหลายคน กริยาไม่เติม s เหมือน I, you, we ส่วน he, she, it เติม s เช่น He plays football.',
          retry: {
            text: 'We ___ rice.',
            choices: ['cook', 'cooks'],
            correct: 'cook',
            why: 'เพราะ We คือหลายคน กริยาไม่เติม s เหมือน I, you, they ส่วน he, she, it เติม s เช่น She cooks rice.'
          }
        },
        {
          text: 'My father ___ books.',
          choices: ['read', 'reads'],
          correct: 'reads',
          why: 'เพราะ My father คือคนเดียว ใช้แทนด้วย he ได้ กริยาจึงต้องเติม s ส่วน I, you, we, they ไม่เติม s เช่น I read books.',
          retry: {
            text: 'My mom ___ cookies.',
            choices: ['bake', 'bakes'],
            correct: 'bakes',
            why: 'เพราะ My mom คือคนเดียว ใช้แทนด้วย she ได้ กริยาจึงต้องเติม s ส่วน I, you, we, they ไม่เติม s เช่น I bake cookies.'
          }
        },
        {
          text: 'The bus ___ to Chiang Mai.',
          choices: ['go', 'goes'],
          correct: 'goes',
          why: 'เพราะ The bus คือสิ่งเดียว ใช้แทนด้วย it ได้ และ go ลงท้ายด้วย o จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I go to Chiang Mai.',
          retry: {
            text: 'She ___ her homework.',
            choices: ['do', 'does'],
            correct: 'does',
            why: 'เพราะ She คือคนเดียว และ do ลงท้ายด้วย o จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I do my homework.'
          }
        },
        {
          text: 'My mother ___ TV.',
          choices: ['watches', 'watchs'],
          correct: 'watches',
          why: 'เพราะ My mother คือคนเดียว ใช้แทนด้วย she ได้ และ watch ลงท้ายด้วย ch จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I watch TV.',
          retry: {
            text: 'He ___ his teeth.',
            choices: ['brushs', 'brushes'],
            correct: 'brushes',
            why: 'เพราะ He คือคนเดียว และ brush ลงท้ายด้วย sh จึงเติม es ส่วน I, you, we, they ไม่เติม เช่น I brush my teeth.'
          }
        }
      ]
    }
  ]
};
