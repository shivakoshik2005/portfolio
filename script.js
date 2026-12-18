/* ==========================================================================
   1. HELPERS & PORTFOLIO DATA
   ========================================================================== */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const projects = [
  { t: 'Swiftly', img: 'https://i.ibb.co/t69gDVf/Swiftly-thumbnail.png' },
  { t: 'Shopwiser', img: 'https://i.ibb.co/KxjT745x/shopwiserr.png' },
  { t: 'AI Email Composer', img: 'https://i.ibb.co/Y7YZt7qh/ai-mail-agent.png' },
  { t: 'College Blog', img: 'https://i.ibb.co/1tRKYYKN/College-Blog.png' },
  { t: 'UI/UX Designs', img: 'https://i.ibb.co/wh8YvYSR/UX-thumbnail.png' }
];

const featured = [
  { badge: 'District recognition', t: 'Recognised for my innovation', thumb: 'https://i.ibb.co/pjdRSHMm/1742830842104.jpg', full: 'https://i.ibb.co/GvM8z9KZ/1742830842170.jpg', d: 'The District Collector recognised me as an Innovator for my project Swiftly.' },
  { badge: 'National level', t: 'Represented Telangana at VBYLD 2026', thumb: 'https://i.ibb.co/YBGN7mTk/1769709441610.jpg', full: 'https://i.ibb.co/xqTGcQ7Z/1742830971050.jpg', d: 'Represented Telangana nationally and presented my ideas for a Viksit Bharat through Soft Power to Shri Narendra Modi ji.' },
  { badge: 'State level', t: 'Selected for the State Level Youth Parliament', thumb: 'https://i.ibb.co/zpXRwdZ/1754490408314.jpg', full: 'https://i.ibb.co/PzmmrGtz/1742988514942.jpg', d: "Selected under the Government of India's Viksit Bharat initiative to promote youth participation in politics." }
];

const certs = [
  { t: 'Workshop on MCPs by Nxtwave', thumb: 'https://i.ibb.co/dwDJcBzn/1755164796686.jpg', full: 'https://i.ibb.co/BHpjD9qX/image.png', d: 'Took part in a workshop on MCPs and built a project.' },
  { t: 'Robo AI Workshop', thumb: 'https://i.ibb.co/XxJhbwgm/image.png', full: 'https://i.ibb.co/rKXkgTpL/Robo-AI-Kolluri-Shiva-Koushik.jpg', d: 'Explored the world of robotics and AI.' },
  { t: 'Building a Static Website', thumb: 'https://i.ibb.co/SXsh9qR2/image.png', full: 'https://i.ibb.co/PZxh0jfL/BUILDING-STATIC-WEBSITE.jpg', d: 'Completed a project on building a static website with Nxtwave.' },
  { t: 'Cisco Virtual Internship', thumb: 'https://i.ibb.co/V01ByHRz/1762867271456.jpg', full: 'https://i.ibb.co/chDVgB4F/gen-AI-workshop.jpg', d: 'Learned networking and cybersecurity and designed a secure virtual college network in Packet Tracer.' },
  { t: 'Infosys Virtual Internship 6.0', thumb: 'https://i.ibb.co/S7VSHt2Q/1769774202538.jpg', full: 'https://i.ibb.co/2sZz8n9F/CCNA-Cyber-Security.jpg', d: 'Shortlisted and contributed to the assigned project.' }
];

const P = {
  cap: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2.5 9 2.5 12 0v-5M22 10v6"/>',
  terminal: '<path d="m4 17 6-6-6-6M12 19h8"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.1 2.1 0 0 0-2.9-.1z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V18h6v-1.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>',
  spark: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l4 4M15 15l4 4M19 5l-4 4M9 15l4 4"/>',
  trophy: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7l10-5z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="m8.2 13.5-1.2 8.5 5-3 5 3-1.2-8.5"/>',
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>'
};

const [, sh, ai, blog, ux] = projects;

/* ==========================================================================
   2. INTRO CURTAIN, SMOOTH SCROLL & HERO CANVASES
   ========================================================================== */
const markReady = () => document.body.classList.add('ready');
const startTime = Date.now();
const minLoaderMs = 950;

const finishLoad = () => {
  const elapsed = Date.now() - startTime;
  const remaining = Math.max(0, minLoaderMs - elapsed);
  setTimeout(markReady, remaining);
};

addEventListener('load', finishLoad);
setTimeout(markReady, 2600);

if (window.Lenis && !calm) {
  const lenis = new Lenis({ anchors: { duration: 1.5, easing: t => 1 - Math.pow(1 - t, 4) }, lerp: .085 });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

(() => {
  const canvas = $('#net');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, nodes = [];

  const resize = () => {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    nodes = Array.from({ length: Math.min(60, w / 22) }, () => [Math.random() * w, Math.random() * h, Math.random() - .5, Math.random() - .5]);
  };
  resize();
  addEventListener('resize', resize);

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = ctx.strokeStyle = '#ffffff';
    nodes.forEach((a, i) => {
      a[0] += a[2] * .4; a[1] += a[3] * .4;
      if (a[0] < 0 || a[0] > w) a[2] *= -1;
      if (a[1] < 0 || a[1] > h) a[3] *= -1;
      ctx.globalAlpha = .5;
      ctx.fillRect(a[0], a[1], 2, 2);
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (d < 130) { ctx.globalAlpha = (1 - d / 130) * .25; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      }
    });
    if (!calm) requestAnimationFrame(draw);
  };
  draw();
})();

if (window.THREE) {
  try {
    const canvas = $('#knot');
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, 1, 1, 100);
    camera.position.z = 24;
    const mesh = new THREE.Mesh(new THREE.TorusKnotGeometry(7, 1.8, 120, 14), new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, transparent: true, opacity: .16 }));
    scene.add(mesh);
    const fit = () => { renderer.setSize(canvas.clientWidth, canvas.clientHeight, false); camera.aspect = canvas.clientWidth / canvas.clientHeight; camera.updateProjectionMatrix(); };
    fit();
    addEventListener('resize', fit);
    const spin = () => { mesh.rotation.x += .002; mesh.rotation.y += .003; renderer.render(scene, camera); if (!calm) requestAnimationFrame(spin); };
    spin();
  } catch {}
}

(() => {
  const box = $('.me3d'), img = $('img', box), hero = $('.hero');
  if (!box || !img || !hero || calm) return;
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true });
  if (!gl) return;
  let tx = 0, ty = 0, px = 0, py = 0, lastMove = 0;
  hero.addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; lastMove = Date.now(); });
  hero.addEventListener('pointerleave', () => { lastMove = 0; });
  const load = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  Promise.all([load('assets/art.webp'), load('assets/depth.png')]).then(([art, dep]) => {
    const compile = (type, src) => { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); return sh; };
    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x+1.,1.-p.y)/2.;gl_Position=vec4(p,0,1);}'));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, 'precision mediump float;varying vec2 v;uniform sampler2D a,d;uniform vec2 m;void main(){vec2 u=v;for(int i=0;i<4;i++)u=v+(texture2D(d,u).r-.4)*m;gl_FragColor=texture2D(a,u);}'));
    gl.linkProgram(prog); gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    [art, dep].forEach((tex, unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, tex);
    });
    gl.uniform1i(gl.getUniformLocation(prog, 'd'), 1);
    const uMove = gl.getUniformLocation(prog, 'm');
    canvas.width = art.width; canvas.height = art.height; gl.viewport(0, 0, canvas.width, canvas.height);
    box.append(canvas); img.style.visibility = 'hidden';
    const render = t => {
      const idle = Date.now() - lastMove > 2500, x = idle ? Math.sin(t / 1800) * .5 : tx, y = idle ? Math.sin(t / 2600) * .25 : ty;
      px += (x - px) * .06; py += (y - py) * .06;
      gl.uniform2f(uMove, px * .028, py * .016); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      hero.style.setProperty('--x', (px / 2).toFixed(4)); hero.style.setProperty('--y', (py / 2).toFixed(4));
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  }).catch(() => {});
})();

/* ==========================================================================
   3. MARQUEES, ICONS & SKILL ORBIT
   ========================================================================== */
$$('[data-words]').forEach(el => {
  const chunk = el.dataset.words.split(',').map(w => `<span>${w.trim()}</span>`).join('').repeat(8);
  el.innerHTML = `<div>${chunk}</div><div aria-hidden="true">${chunk}</div>`;
});

$$('[data-ic]').forEach(el => {
  el.innerHTML = `<svg class="ic" viewBox="0 0 24 24">${P[el.dataset.ic] || ''}</svg>`;
});

const system = $('#system');
if (system) {
  [[52, 26, ['HTML','Python', 'React JS']], [76, 40, [ 'CSS', 'JS', 'Django']], [100, 56, ['Git', 'Figma', 'MySQL']]].forEach(([size, dur, items]) => {
    const nodes = items.map((label, i) => {
      const angle = (i / items.length) * Math.PI * 2;
      return `<span style="left:${50 + 50 * Math.cos(angle)}%;top:${50 + 50 * Math.sin(angle)}%"><em>${label}</em></span>`;
    }).join('');
    system.insertAdjacentHTML('beforeend', `<div class="ring" style="width:${size}%;height:${size}%;--t:${dur}s">${nodes}</div>`);
  });
}

/* ==========================================================================
   4. CAPABILITIES PREVIEW
   ========================================================================== */
const capShots = ['https://i.pinimg.com/736x/94/41/37/944137e10605f306f1d75cf4ff8dca1d.jpg','https://i.pinimg.com/1200x/7c/2c/0a/7c2c0afceb9cabbba7762d570ddced4f.jpg','https://i.pinimg.com/736x/62/ec/08/62ec088ea222f20c48534678a412b401.jpg','https://i.pinimg.com/736x/09/3b/4e/093b4e6c876080de83d855c3a525708e.jpg'];
const previewImg = $('.preview img');
const previewLabel = $('.preview span');

$$('.caps li').forEach((li, i, all) => {
  const activate = () => {
    all.forEach(item => item.classList.remove('active'));
    li.classList.add('active');
    if (previewImg) { previewImg.src = capShots[i]; previewImg.animate([{ opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1 }], 500); }
    if (previewLabel) previewLabel.textContent = `0${i + 1} / 04`;
  };
  li.onpointerenter = li.onclick = activate;
  if (!i) activate();
});

/* ==========================================================================
   5. CERTIFICATIONS, MODAL & CLIPBOARD TOAST
   ========================================================================== */
const renderCert = c => `<button class="cert" data-full="${c.full}"><img src="${c.thumb}" alt="" loading="lazy">${c.badge ? `<small>${c.badge}</small>` : ''}<h4>${c.t}</h4><p>${c.d}</p></button>`;
const spot = $('#spot'), certsBox = $('#certs'), modal = $('#modal');
if (spot) spot.innerHTML = featured.map(renderCert).join('');
if (certsBox) certsBox.innerHTML = certs.map(renderCert).join('');

$$('.cert').forEach(btn => { btn.onclick = () => { $('img', modal).src = btn.dataset.full; modal.showModal(); }; });

$$('.copy').forEach(btn => {
  btn.onclick = async () => {
    const toast = $('#toast');
    try { await navigator.clipboard.writeText('shivakoshik2005@gmail.com'); toast.textContent = 'Email copied'; }
    catch { toast.textContent = 'shivakoshik2005@gmail.com'; }
    toast.classList.add('on');
    setTimeout(() => toast.classList.remove('on'), 2200);
  };
});

/* ==========================================================================
   6. REVEALS, COUNTERS & SCROLL-DRIVEN EFFECTS
   ========================================================================== */
$$('.head h2, [data-words-in]').forEach(h => {
  h.setAttribute('data-reveal', 'words');
  h.innerHTML = h.textContent.split(' ').map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (!entry.isIntersecting) return; entry.target.classList.add('in'); revealObserver.unobserve(entry.target); });
}, { threshold: .15 });

$$('[data-reveal], .cert, .three > div, details, .head').forEach(el => {
  if (!el.hasAttribute('data-reveal')) el.setAttribute('data-reveal', '');
  revealObserver.observe(el);
});

['.bento article', '#spot .cert', '.three > div', '.counts > div', '.facts > div', '.caps li'].forEach(selector => {
  $$(selector).forEach((el, i) => el.style.setProperty('--d', `${i * 90}ms`));
});

const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    countObserver.unobserve(entry.target);
    const target = +entry.target.dataset.count;
    let current = 0;
    const timer = setInterval(() => { entry.target.textContent = ++current; if (current >= target) clearInterval(timer); }, 120);
  });
});
$$('[data-count]').forEach(el => countObserver.observe(el));

const fill = $('[data-fill]');
if (fill) fill.innerHTML = fill.textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');

const cases = $$('.case');
const parallaxEls = $$('.shot img, .shot svg, .portrait figure img, .cta figure > img');
const progressBar = $('#bar');
const navLinks = $$('nav a');
const navSections = navLinks.map(a => $(a.getAttribute('href')));

const onScroll = () => {
  document.body.classList.toggle('scrolled', scrollY > innerHeight * .6);
  if (progressBar) { const maxScroll = document.documentElement.scrollHeight - innerHeight || 1; progressBar.style.transform = `scaleX(${scrollY / maxScroll})`; }
  cases.forEach((card, i) => {
    const next = cases[i + 1]; if (!next) return;
    const p = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - card.getBoundingClientRect().top) / card.offsetHeight));
    card.style.scale = 1 - p * .07; card.style.filter = `brightness(${1 - p * .25})`;
  });
  if (fill) {
    const rect = fill.getBoundingClientRect();
    const activeCount = (innerHeight * .85 - rect.top) / (innerHeight * .55) * fill.children.length;
    [...fill.children].forEach((span, i) => span.classList.toggle('on', i < activeCount));
  }
  parallaxEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > innerHeight) return;
    el.style.translate = `0 ${((rect.top + rect.height / 2 - innerHeight / 2) * -.05).toFixed(1)}px`;
  });
  navLinks.forEach((link, i) => {
    const sec = navSections[i]; if (!sec) return;
    const rect = sec.getBoundingClientRect();
    link.classList.toggle('on', rect.top < innerHeight * .45 && rect.bottom > innerHeight * .45);
  });
};

addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
onScroll();

/* ==========================================================================
   7. CURSOR, MAGNETIC BUTTONS & FOOTER LETTER WAVE
   ========================================================================== */
const cursor = $('#cursor');
if (cursor) {
  let mx = -99, my = -99, cx = -99, cy = -99;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; });
  const follow = () => { cx += (mx - cx) * .18; cy += (my - cy) * .18; cursor.style.translate = `${cx}px ${cy}px`; requestAnimationFrame(follow); };
  requestAnimationFrame(follow);
}

if (matchMedia('(hover:hover)').matches && !calm) {
  $$('.pillbtn:not(.start), .solid').forEach(btn => {
    btn.addEventListener('pointermove', e => { const r = btn.getBoundingClientRect(); btn.style.translate = `${(e.clientX - r.left - r.width / 2) * .18}px ${(e.clientY - r.top - r.height / 2) * .28}px`; });
    btn.addEventListener('pointerleave', () => { btn.style.translate = ''; });
  });
}

const footer = $('.foot'), letters = $$('.name span');
if (footer && letters.length) {
  footer.addEventListener('pointermove', e => {
    letters.forEach(letter => {
      const r = letter.getBoundingClientRect();
      const force = calm ? 0 : Math.max(0, 1 - Math.abs(e.clientX - r.left - r.width / 2) / 260);
      letter.style.transform = `translateY(${-force * 40}px) scaleY(${1 + force * .18})`;
      letter.style.color = force > .6 ? '#ff3b1f' : '';
    });
  });
  footer.addEventListener('pointerleave', () => letters.forEach(l => { l.style.cssText = ''; }));
}
