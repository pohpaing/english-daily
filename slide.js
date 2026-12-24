// ลิ้นชักระหว่างหน้าแรกกับบทเรียน
// กดบทเรียน: เลื่อนออกมาจากซ้ายไปขวา กดกลับหน้าแรก: เลื่อนเก็บกลับไปทางซ้าย

const slideTime = 700; // ใช้เวลาเลื่อนกี่มิลลิวินาที (1000 = 1 วินาที) ยิ่งมากยิ่งช้า
const slideKey = 'english-daily-slide'; // ฝากเลขบทไว้บอกหน้าแรกว่าต้องเก็บลิ้นชักของบทไหน
const fromKey = 'english-daily-from'; // ฝากบอกหน้าบทเรียนว่ามาจากลิ้นชัก ชื่อบทจึงไม่ต้องเด้งซ้ำ

const lessMotion = matchMedia('(prefers-reduced-motion: reduce)');

// กดเพื่อเปิดแท็บใหม่ หรือเครื่องตั้งไว้ว่าลดภาพเคลื่อนไหว ให้เปิดแบบปกติ
function canSlide(event) {
  return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey && !lessMotion.matches;
}

// ลิ้นชักหน้าตาเหมือนส่วนบนของหน้าบทเรียน พอเปลี่ยนหน้าจริงจึงดูต่อเนื่องกัน
function makeDrawer(lesson) {
  const box = addText(document.body, 'div', '');
  box.id = 'slide';
  box.setAttribute('aria-hidden', 'true');
  box.style.setProperty('--slide-time', slideTime + 'ms');
  const drawer = addText(box, 'div', '');
  drawer.className = 'drawer';

  const bar = addText(drawer, 'div', '');
  bar.className = 'drawerBar';
  addText(bar, 'span', lesson.exam ? '← ออก' : '← บทที่ ' + lesson.id);

  // บทที่ทำค้างไว้จะเปิดต่อกลางบท ซึ่งไม่มีชื่อบทด้านบน
  const place = loadPlaces()[lesson.id];
  if (!lesson.exam && !(place && (place.part > 0 || place.question >= 0))) {
    addText(drawer, 'div', 'บทที่ ' + lesson.id + ': ' + lesson.title).className = 'drawerTitle';
  }
  return box;
}

function removeDrawer() {
  document.getElementById('slide')?.remove();
}

// ---------- หน้าแรก: ดึงลิ้นชักออก ----------

function openDrawer(event) {
  const link = event.target.closest('a');
  const lesson = link && lessonList.find(item => link.href === new URL(linkOf(item), location.href).href);
  if (!lesson || !canSlide(event)) {
    return;
  }
  event.preventDefault();
  if (find('slide')) {
    return; // กดซ้ำระหว่างเลื่อน
  }
  try {
    sessionStorage.setItem(fromKey, '1');
  } catch (error) {
    // เก็บไม่ได้ ชื่อบทแค่เด้งตามปกติ
  }
  makeDrawer(lesson);
  setTimeout(() => {
    location.href = link.href;
  }, slideTime);
  setTimeout(removeDrawer, slideTime + 5000); // เผื่อเปิดหน้าใหม่ไม่ได้ จะได้ไม่บังจอค้าง
}

// ---------- หน้าแรก: เก็บลิ้นชักเมื่อกลับมาจากบทเรียน ----------

function closeDrawer() {
  let id = '';
  try {
    id = sessionStorage.getItem(slideKey) || '';
    sessionStorage.removeItem(slideKey);
  } catch (error) {
    // อ่านไม่ได้ก็แค่ไม่มีเอฟเฟกต์
  }
  const lesson = lessonList.find(item => String(item.id) === id);
  if (lesson && !lessMotion.matches) {
    document.body.classList.remove('starting'); // อยู่หลังลิ้นชัก ไม่ต้องเด้ง และจะได้วัดตำแหน่งตรง
    // คลี่การ์ดช่วงของบทนั้นไว้รอข้างหลัง
    const index = [...new Set(lessonList.map(item => item.stage))].indexOf(lesson.stage);
    openOnly(lesson.stage, true);
    document.querySelectorAll('.pile')[index].scrollIntoView({ behavior: 'instant' });

    makeDrawer(lesson).classList.add('closing');
    setTimeout(removeDrawer, slideTime);
  }
  document.documentElement.classList.remove('covered'); // แผ่นบังชั่วคราวจากหัวไฟล์ index.html
}

// ---------- หน้าบทเรียน: กดกลับหน้าแรก ----------

function leaveLesson(event) {
  const link = event.target.closest('header a');
  const id = new URLSearchParams(location.search).get('id');
  if (!link || !id || !link.href.endsWith('/index.html') || !canSlide(event)) {
    return;
  }
  try {
    sessionStorage.setItem(slideKey, id);
  } catch (error) {
    return; // ฝากบอกหน้าแรกไม่ได้ ให้กลับแบบปกติ
  }
  event.preventDefault();
  document.body.classList.add('leaving'); // เนื้อหาจางลงก่อน
  setTimeout(() => {
    location.href = link.href;
  }, 180);
}

if (find('lessons')) {
  closeDrawer();
  document.addEventListener('click', openDrawer);
} else {
  try {
    if (sessionStorage.getItem(fromKey)) {
      sessionStorage.removeItem(fromKey);
      document.body.classList.add('fromDrawer');
    }
  } catch (error) {
    // แสดงแบบปกติ
  }
  document.addEventListener('click', leaveLesson);
}

// กดย้อนกลับของเบราว์เซอร์ อาจได้หน้าที่จำไว้ตอนลิ้นชักยังเปิดอยู่
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    removeDrawer();
    document.body.classList.remove('leaving');
  }
});
