// เลื่อนหน้าแล้วข้อความค่อย ๆ ชัดจากด้านล่าง และค่อย ๆ จางเมื่อพ้นขึ้นด้านบน

const fadeIn = 240;  // ระยะจากขอบล่าง (พิกเซล) ที่ข้อความค่อย ๆ ชัด ยิ่งมากยิ่งชัดช้า
const fadeRise = 24; // ข้อความลอยขึ้นกี่พิกเซลระหว่างที่ค่อย ๆ ชัด
const menuEnd = 70;  // ขอบล่างของเมนูลอย ข้อความจางหมดเมื่อถึงตรงนี้

const fadeParts = '.hero h1, .lead, .hello, .card, #continue, main h2, .pile, '
  + '.end h2, #endGo, #endNote, .map h3, .map a, .map button, .last';
const between = number => Math.min(1, Math.max(0, number));
let fadeWaiting = false;

function paintFade() {
  fadeWaiting = false;
  const height = window.innerHeight;
  const left = document.documentElement.scrollHeight - height - window.scrollY; // เหลือให้เลื่อนอีกเท่าไร

  // วัดทุกชิ้นให้ครบก่อน แล้วค่อยเปลี่ยน หน้าจะได้ไม่กระตุก
  const steps = [...document.querySelectorAll(fadeParts)].map(part => {
    const box = part.getBoundingClientRect();
    const top = box.top - (part.fadeShift || 0);
    const bottom = top + box.height;
    // อยู่บนสุดหรือล่างสุดของหน้าแล้ว ต้องชัดเสมอ เพราะเลื่อนต่อไม่ได้
    const leaving = Math.max(between((bottom - menuEnd) / (Math.min(box.height, 160) + 10)), between(1 - window.scrollY / 60));
    const coming = Math.max(between((height - top) / Math.min(fadeIn, height * 0.25)), between(1 - left / fadeIn));
    // ปุ่มเรียนต่อและช่วงที่คลี่การ์ดอยู่ไม่ต้องรอชัด
    const isOpen = part.classList.contains('open');
    return { part, leaving: isOpen ? 1 : leaving, coming: isOpen || part.id === 'continue' ? 1 : coming };
  });

  steps.forEach(({ part, leaving, coming }) => {
    const clear = Math.min(leaving, coming);
    part.fadeShift = (1 - coming) * fadeRise;
    part.style.opacity = clear === 1 ? '' : clear.toFixed(3);
    part.style.translate = part.fadeShift ? '0 ' + part.fadeShift.toFixed(1) + 'px' : '';
  });
}

function askFade() {
  if (!fadeWaiting) {
    fadeWaiting = true;
    requestAnimationFrame(paintFade);
  }
}

// เครื่องที่ตั้งไว้ว่าลดภาพเคลื่อนไหวจะเห็นข้อความชัดตลอด
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', askFade, { passive: true });
  window.addEventListener('resize', askFade);
  new ResizeObserver(askFade).observe(document.body); // หน้ายาวขึ้นหรือสั้นลง เช่น ตอนคลี่การ์ด
  new MutationObserver(askFade).observe(find('lessons'), { childList: true, subtree: true });
  document.addEventListener('animationend', askFade); // วัดใหม่หลังเด้งจบ ตำแหน่งจะได้ตรง
  askFade();
}
