// เมฆสีที่ค่อย ๆ ไหลหลังหัวเว็บ วาดด้วย WebGL (การให้การ์ดจอช่วยระบายสี)
// วาดเป็นภาพเล็กแล้วขยาย จึงเบาเครื่อง และหยุดเองเมื่อเลื่อนพ้นจอหรือสลับแอป
// ถ้าเครื่องไม่รองรับ จะเห็นสีไล่ธรรมดาจาก home.css แทน

const sky = (function () {
  const canvas = find('sky');
  const gl = canvas.getContext('webgl', { antialias: false });
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  if (!gl) {
    canvas.hidden = true;
    return { paint: () => {} };
  }

  const pointCode = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';
  const colorCode = `
    #ifdef GL_FRAGMENT_PRECISION_HIGH
    precision highp float;
    #else
    precision mediump float;
    #endif
    uniform vec2 size;
    uniform float time;
    uniform vec3 dark, mid, light;

    float random(vec2 p) {
      p = fract(p * vec2(123.34, 345.45));
      p += dot(p, p + 34.345);
      return fract(p.x * p.y);
    }
    float noise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(mix(random(i), random(i + vec2(1, 0)), f.x),
                 mix(random(i + vec2(0, 1)), random(i + vec2(1, 1)), f.x), f.y);
    }
    float cloud(vec2 p) {
      return noise(p) * 0.55 + noise(p * 2.1 + 7.0) * 0.3 + noise(p * 4.3 + 3.0) * 0.15;
    }
    void main() {
      vec2 p = gl_FragCoord.xy / min(size.x, size.y) * 2.2;
      vec2 bend = vec2(cloud(p + time * 0.10), cloud(p + 5.0 - time * 0.08));
      float a = cloud(p + bend * 1.8 + vec2(time * 0.05, 0.0));
      vec3 color = mix(dark, mid, smoothstep(0.25, 0.55, a));
      color = mix(color, light, smoothstep(0.55, 0.85, a));
      gl_FragColor = vec4(color, 1.0);
    }`;

  const program = gl.createProgram();
  for (const [type, code] of [[gl.VERTEX_SHADER, pointCode], [gl.FRAGMENT_SHADER, colorCode]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    canvas.hidden = true;
    return { paint: () => {} };
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, 'p');
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);
  const place = name => gl.getUniformLocation(program, name);

  function setColor(name, variable) {
    const hex = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
    const parts = [1, 3, 5].map(start => parseInt(hex.slice(start, start + 2), 16) / 255);
    gl.uniform3fv(place(name), parts);
  }

  let clock = 20; // เริ่มกลางทางให้ลายสวยตั้งแต่ภาพแรก

  function draw() {
    const width = Math.max(1, Math.round(canvas.clientWidth / 4));
    const height = Math.max(1, Math.round(canvas.clientHeight / 4));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
    gl.uniform2f(place('size'), width, height);
    gl.uniform1f(place('time'), clock);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  function paint() {
    setColor('dark', '--sky1');
    setColor('mid', '--sky2');
    setColor('light', '--sky3');
    draw();
  }

  let last = 0;
  let running = false;
  let seen = true;

  function step(now) {
    if (!seen || document.hidden || still.matches) {
      running = false;
      return;
    }
    if (now - last > 33) { // ไม่เกิน 30 ภาพต่อวินาที
      clock = clock + Math.min(now - last, 100) / 1000;
      last = now;
      draw();
    }
    requestAnimationFrame(step);
  }

  function start() {
    if (!running && seen && !document.hidden && !still.matches) {
      running = true;
      last = performance.now();
      requestAnimationFrame(step);
    }
  }

  new IntersectionObserver(entries => {
    seen = entries[entries.length - 1].isIntersecting;
    start();
  }).observe(canvas);
  document.addEventListener('visibilitychange', start);
  still.addEventListener('change', start);
  window.addEventListener('resize', draw);
  paint();
  start();
  return { paint: paint };
})();
