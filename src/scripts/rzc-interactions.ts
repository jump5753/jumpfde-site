// JumpFDE redesign (rzcthink-inspired) interaction layer.
// Progressive enhancement only: every piece of content is static HTML.

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

/* ---------------------------------------------------------------- theme */
function currentTheme(): 'light' | 'dark' {
  return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function applyTheme(next: 'light' | 'dark') {
  root.setAttribute('data-theme', next);
  root.style.colorScheme = next;
  try { localStorage.setItem('jumpfde-theme', next); } catch {}
  window.dispatchEvent(new CustomEvent('rzc:theme', { detail: next }));
}

let themeAnimating = false;
function toggleTheme(btn: HTMLElement) {
  if (themeAnimating) return;
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
  if (!doc.startViewTransition || reduceMotion.matches) {
    applyTheme(next);
    return;
  }
  const r = btn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  root.classList.add('rzc-theme-vt');
  root.style.setProperty('--vt-x', x + 'px');
  root.style.setProperty('--vt-y', y + 'px');
  root.style.setProperty('--vt-r', radius + 'px');
  themeAnimating = true;
  const vt = doc.startViewTransition(() => applyTheme(next));
  vt.finished.finally(() => {
    themeAnimating = false;
    root.classList.remove('rzc-theme-vt');
  });
}

document.querySelectorAll<HTMLElement>('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => toggleTheme(btn));
});

/* ------------------------------------------------ WebGL fluid + starfield */
function initFluid() {
  const canvas = document.getElementById('rzc-fluid') as HTMLCanvasElement | null;
  if (!canvas) return;
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) { root.classList.add('rzc-no-webgl'); return; }

  const vert = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.0,1.0);}';
  const frag = [
    'precision mediump float;',
    'uniform vec2 u_res;uniform float u_time;uniform vec2 u_mouse;uniform float u_dark;uniform float u_hero;',
    'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'float noise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);vec2 u=f*f*(3.0-2.0*f);',
    ' float a=hash(i);float b=hash(i+vec2(1.0,0.0));float c=hash(i+vec2(0.0,1.0));float d=hash(i+vec2(1.0,1.0));',
    ' return mix(mix(a,b,u.x),mix(c,d,u.x),u.y);}',
    'float fbm(vec2 p){float v=0.0;float a=0.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=0.5;}return v;}',
    'void main(){',
    ' vec2 uv=gl_FragCoord.xy/u_res;float asp=u_res.x/u_res.y;',
    ' vec2 p=vec2(uv.x*asp,uv.y);float t=u_time*0.045;',
    ' vec2 m=(u_mouse-0.5)*vec2(asp,1.0);',
    ' float md=length(p-vec2(u_mouse.x*asp,u_mouse.y));',
    ' vec2 warp=m*0.10*exp(-md*1.6);',
    ' vec2 q=vec2(fbm(p*1.25+vec2(t,t*0.6)+warp),fbm(p*1.25+vec2(5.2,1.3)-t*0.8-warp));',
    ' float f=fbm(p*1.55+1.9*q+vec2(t*0.5,0.0));',
    ' float r1=smoothstep(0.40,0.50,f)*(1.0-smoothstep(0.52,0.64,f));',
    ' float r2=smoothstep(0.56,0.66,f)*(1.0-smoothstep(0.68,0.80,f));',
    ' float body=smoothstep(0.30,0.75,f);',
    ' vec3 cA=vec3(0.70,0.75,0.83);',
    ' vec3 cB=vec3(0.74,0.82,0.76);',
    ' vec3 cC=vec3(0.84,0.66,0.56);',
    ' vec3 col=mix(cA,cB,q.x);col=mix(col,cC,smoothstep(0.45,0.8,q.y)*0.75);',
    ' float la=(body*0.22+r1*0.26+r2*0.20);',
    ' float edge=smoothstep(0.0,0.20,uv.x)+smoothstep(1.0,0.80,uv.x);',
    ' edge=clamp(edge,0.0,1.0);',
    ' la*=mix(0.6,1.0,edge);',
    ' float da=0.0;',
    ' for(int k=0;k<2;k++){',
    '  float sc=k==0?150.0:90.0;',
    '  vec2 sp=vec2(uv.x*asp,uv.y)*sc;vec2 cell=floor(sp);vec2 fr=fract(sp)-0.5;',
    '  float h=hash(cell+float(k)*17.0);',
    '  vec2 off=vec2(hash(cell+3.1),hash(cell+7.7))-0.5;',
    '  float d=length(fr-off*0.7);',
    '  float star=smoothstep(0.11,0.0,d)*step(0.86,h);',
    '  float tw=0.65+0.35*sin(u_time*(0.6+h*1.4)+h*40.0);',
    '  da+=star*tw*(k==0?0.95:0.7);',
    ' }',
    ' vec3 starCol=vec3(0.95,0.92,0.85);',
    ' float neb=smoothstep(0.45,0.85,f)*0.12+r1*0.06;',
    ' vec3 nebCol=mix(vec3(0.40,0.32,0.27),vec3(0.28,0.35,0.40),q.x);',
    ' vec3 dcol=starCol*da+nebCol*neb;',
    ' float dA=clamp(da+neb,0.0,1.0);',
    ' vec3 outC=mix(col,dcol/max(dA,0.001),u_dark);',
    ' float outA=mix(la,dA,u_dark);',
    ' outA*=u_hero;',
    ' gl_FragColor=vec4(outC*outA,outA);',
    '}',
  ].join('\n');

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh) || 'shader');
    return sh;
  };
  let prog: WebGLProgram;
  try {
    prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link');
  } catch {
    root.classList.add('rzc-no-webgl');
    return;
  }
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uTime = gl.getUniformLocation(prog, 'u_time');
  const uMouse = gl.getUniformLocation(prog, 'u_mouse');
  const uDark = gl.getUniformLocation(prog, 'u_dark');
  const uHero = gl.getUniformLocation(prog, 'u_hero');

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5) * (window.innerWidth < 700 ? 0.7 : 1);
    const w = Math.floor(window.innerWidth * dpr);
    const h = Math.floor(window.innerHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
  };

  let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5;
  window.addEventListener('pointermove', (e) => {
    if (!finePointer.matches) return;
    tx = e.clientX / window.innerWidth;
    ty = 1 - e.clientY / window.innerHeight;
  }, { passive: true });

  const start = performance.now();
  let darkMix = currentTheme() === 'dark' ? 1 : 0;
  const hero = document.querySelector<HTMLElement>('.hero-wrap');
  const draw = (now: number) => {
    const targetDark = currentTheme() === 'dark' ? 1 : 0;
    darkMix += (targetDark - darkMix) * 0.08;
    if (Math.abs(targetDark - darkMix) < 0.005) darkMix = targetDark;
    mx += (tx - mx) * 0.04;
    my += (ty - my) * 0.04;
    let heroFade = 0.38;
    if (hero) {
      const b = hero.getBoundingClientRect();
      const visible = Math.max(0, Math.min(b.bottom, window.innerHeight) - Math.max(b.top, 0));
      heroFade = 0.38 + 0.62 * Math.min(1, visible / Math.max(1, Math.min(b.height, window.innerHeight) * 0.6));
    }
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, reduceMotion.matches ? 12 : (now - start) / 1000);
    gl.uniform2f(uMouse, mx, my);
    gl.uniform1f(uDark, darkMix);
    gl.uniform1f(uHero, heroFade);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return Math.abs(targetDark - darkMix) > 0 || Math.abs(tx - mx) > 0.001 || Math.abs(ty - my) > 0.001;
  };

  let raf = 0;
  let running = false;
  const loop = (now: number) => {
    const settling = draw(now);
    if (!running) { raf = 0; return; }
    if (reduceMotion.matches && !settling) { raf = 0; running = false; return; }
    raf = requestAnimationFrame(loop);
  };
  const play = () => {
    if (document.hidden) return;
    if (running && raf) return;
    running = true;
    raf = requestAnimationFrame(loop);
  };
  const stop = () => { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; };
  window.addEventListener('resize', () => { resize(); draw(performance.now()); }, { passive: true });
  resize();
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  window.addEventListener('rzc:theme', () => { running = true; if (!raf) raf = requestAnimationFrame(loop); });
  window.addEventListener('scroll', () => { if (reduceMotion.matches) draw(performance.now()); }, { passive: true });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); root.classList.add('rzc-no-webgl'); });
  root.classList.add('rzc-webgl');
  draw(performance.now());
  play();
}

/* --------------------------------------------- keyword capsule connectors */
function initKeywordLinks() {
  const svg = document.getElementById('kw-links') as unknown as SVGSVGElement | null;
  const capsules = Array.from(document.querySelectorAll<HTMLElement>('.kw-capsule'));
  if (!svg || !capsules.length) return;
  const NS = 'http://www.w3.org/2000/svg';
  let hideTimer = 0;
  let active: HTMLElement | null = null;

  const navTarget = (key: string | undefined) => {
    if (!key) return null;
    const host = document.querySelector<HTMLElement>('.nav-links [data-nav-key="' + key + '"]');
    if (!host || window.innerWidth <= 960) return null;
    return (host.matches('a') ? host : host.querySelector<HTMLElement>('.nav-dropdown-trigger')) ?? host;
  };

  const clear = () => { while (svg.firstChild) svg.removeChild(svg.firstChild); };

  // Leaves the capsule straight upward, then eases into the nav item from below.
  const curve = (x1: number, y1: number, x2: number, y2: number, bend: number) => {
    const dy = y1 - y2;
    const c1x = x1 + bend;
    const c1y = y1 - dy * 0.62;
    const c2x = x2;
    const c2y = y2 + dy * 0.34;
    return 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' C ' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ', ' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ', ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
  };

  const addPath = (d: string, cls: string) => {
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', d);
    path.setAttribute('class', cls);
    svg.appendChild(path);
    const len = path.getTotalLength();
    path.style.strokeDasharray = String(len);
    path.style.strokeDashoffset = String(len);
    return path;
  };

  const show = (cap: HTMLElement) => {
    window.clearTimeout(hideTimer);
    if (!finePointer.matches || window.innerWidth <= 960) return;
    active = cap;
    clear();
    svg.classList.remove('is-leaving');
    document.querySelectorAll('.is-kw-target').forEach((n) => n.classList.remove('is-kw-target'));
    const cr = cap.getBoundingClientRect();
    const x1 = cr.left + cr.width / 2;
    const y1 = cr.top - 2;
    const primary = navTarget(cap.dataset.kwNav);
    const paths: SVGPathElement[] = [];
    if (primary) {
      const nr = primary.getBoundingClientRect();
      const x2 = nr.left + nr.width / 2;
      const y2 = nr.bottom + 7;
      paths.push(addPath(curve(x1, y1, x2, y2, (x2 - x1) * 0.22), 'kw-line kw-line-primary'));
      const dot = document.createElementNS(NS, 'circle');
      dot.setAttribute('cx', x2.toFixed(1));
      dot.setAttribute('cy', y2.toFixed(1));
      dot.setAttribute('r', '2.6');
      dot.setAttribute('class', 'kw-dot');
      svg.appendChild(dot);
      primary.classList.add('is-kw-target');
    }
    const lang = document.querySelector<HTMLElement>('.site-header .lang-switch');
    if (lang) {
      const lr = lang.getBoundingClientRect();
      paths.push(addPath(curve(x1 + 8, y1, lr.left + lr.width / 2, lr.bottom + 7, 60), 'kw-line kw-line-secondary'));
    }
    requestAnimationFrame(() => {
      paths.forEach((p, i) => {
        p.style.transitionDelay = i ? '90ms' : '0ms';
        p.style.strokeDashoffset = '0';
      });
      svg.classList.add('is-visible');
    });
  };

  const hide = () => {
    window.clearTimeout(hideTimer);
    hideTimer = window.setTimeout(() => {
      svg.classList.remove('is-visible');
      svg.classList.add('is-leaving');
      document.querySelectorAll('.is-kw-target').forEach((n) => n.classList.remove('is-kw-target'));
      active = null;
      window.setTimeout(() => { if (!active) clear(); }, 220);
    }, 180);
  };

  capsules.forEach((cap) => {
    cap.addEventListener('pointerenter', () => show(cap));
    cap.addEventListener('pointerleave', hide);
    cap.addEventListener('focus', () => show(cap));
    cap.addEventListener('blur', hide);
  });
  window.addEventListener('scroll', () => {
    if (!active) return;
    active = null; clear(); svg.classList.remove('is-visible');
    document.querySelectorAll('.is-kw-target').forEach((n) => n.classList.remove('is-kw-target'));
  }, { passive: true });
  window.addEventListener('resize', () => { if (active) show(active); }, { passive: true });
}

/* ------------------------------------------------------ domain highlight */
function initDomains() {
  const layer = document.querySelector<HTMLElement>('.domain-hl-layer');
  const cards = Array.from(document.querySelectorAll<HTMLElement>('#domains .domain-card'));
  if (!layer || !cards.length) return;
  const set = (i: number | null) => {
    layer.classList.toggle('has-active', i !== null);
    layer.querySelectorAll<HTMLElement>('.domain-hl').forEach((h) => h.classList.toggle('is-on', Number(h.dataset.hlIdx) === i));
  };
  const fig = layer.parentElement as HTMLElement;
  const img = fig.querySelector('img');
  const align = () => {
    if (!img) return;
    const f = fig.getBoundingClientRect();
    const r = img.getBoundingClientRect();
    layer.style.inset = 'auto';
    layer.style.left = r.left - f.left - fig.clientLeft + 'px';
    layer.style.top = r.top - f.top - fig.clientTop + 'px';
    layer.style.width = r.width + 'px';
    layer.style.height = r.height + 'px';
  };
  align();
  window.addEventListener('resize', align, { passive: true });
  img?.addEventListener('load', align);
  window.addEventListener('rzc:theme', () => window.setTimeout(align, 50));
  cards.forEach((card, i) => {
    card.addEventListener('pointerenter', () => set(i));
    card.addEventListener('focus', () => set(i));
    card.addEventListener('pointerleave', () => set(null));
    card.addEventListener('blur', () => set(null));
  });
}

/* -------------------------------------------------------- reading progress */
function initProgress() {
  const bar = document.getElementById('rzc-progress-bar');
  if (!bar) return;
  let raf = 0;
  const update = () => {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = 'scaleY(' + p.toFixed(4) + ')';
    root.classList.toggle('rzc-scrolled', window.scrollY > 12);
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
}

/* --------------------------------------------------------- smooth scroll */
function initSmoothScroll() {
  if (!finePointer.matches || reduceMotion.matches) return;
  let target = window.scrollY;
  let current = window.scrollY;
  let animating = false;
  const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

  const step = () => {
    current += (target - current) * 0.11;
    if (Math.abs(target - current) < 0.4) {
      current = target;
      animating = false;
      window.scrollTo(0, current);
      return;
    }
    window.scrollTo(0, current);
    requestAnimationFrame(step);
  };
  const go = (to: number) => {
    target = Math.max(0, Math.min(maxScroll(), to));
    if (!animating) { animating = true; current = window.scrollY; requestAnimationFrame(step); }
  };

  const scrollableAncestor = (el: Element | null) => {
    while (el && el !== document.body && el !== document.documentElement) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) return true;
      if (/(auto|scroll)/.test(s.overflowX) && el.scrollWidth > el.clientWidth) return true;
      el = el.parentElement;
    }
    return false;
  };

  window.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.defaultPrevented) return;
    if (scrollableAncestor(e.target as Element)) return;
    e.preventDefault();
    const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? window.innerHeight : 1;
    if (!animating) target = window.scrollY;
    go(target + e.deltaY * unit);
  }, { passive: false });

  window.addEventListener('scroll', () => { if (!animating) { target = window.scrollY; current = window.scrollY; } }, { passive: true });

  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null;
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
    const dest = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!dest) return;
    e.preventDefault();
    const top = dest.getBoundingClientRect().top + window.scrollY - 96;
    if (!animating) target = window.scrollY;
    go(top);
    history.pushState(null, '', url.hash);
  });
}

/* ---------------------------------------------------------- custom cursor */
function initCursor() {
  const cur = document.getElementById('rzc-cursor');
  if (!cur || !finePointer.matches || reduceMotion.matches) return;
  root.classList.add('rzc-has-cursor');
  let x = -100, y = -100, cx = -100, cy = -100, raf = 0;
  const tick = () => {
    cx += (x - cx) * 0.22;
    cy += (y - cy) * 0.22;
    cur.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
    raf = Math.abs(x - cx) > 0.1 || Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : 0;
  };
  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX; y = e.clientY;
    if (cx < -50) { cx = x; cy = y; }
    cur.classList.add('is-on');
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  document.addEventListener('mouseleave', () => cur.classList.remove('is-on'));
  document.addEventListener('pointerover', (e) => {
    const t = e.target as Element | null;
    const interactive = t?.closest?.('a, button, summary, [role="tab"], label, input, select');
    cur.classList.toggle('is-hover', !!interactive);
    cur.classList.toggle('is-capsule', !!t?.closest?.('.kw-capsule'));
  });
  document.addEventListener('pointerdown', () => cur.classList.add('is-down'));
  document.addEventListener('pointerup', () => cur.classList.remove('is-down'));
}

/* ------------------------------------------------------ footer contours */
function initContours() {
  const canvas = document.querySelector<HTMLCanvasElement>('.footer-contour');
  const footer = document.querySelector<HTMLElement>('.site-footer');
  if (!canvas || !footer) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w = 0, h = 0, dpr = 1;
  let px = -9999, py = -9999, tpx = -9999, tpy = -9999;
  let raf = 0;
  let visible = false;
  let time = 0;

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = footer.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
  };

  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const dark = currentTheme() === 'dark';
    const gap = 22;
    const lines = Math.ceil(h / gap) + 3;
    for (let i = 0; i < lines; i++) {
      const baseY = i * gap - gap;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        let y = baseY
          + Math.sin(x * 0.006 + i * 0.55 + time * 0.00025) * 9
          + Math.sin(x * 0.013 - i * 0.3) * 4
          + Math.cos((x + i * 40) * 0.0035) * 6;
        const dx = x - px;
        const dy = baseY - py;
        const infl = Math.exp(-(dx * dx + dy * dy) / (2 * 150 * 150));
        y += infl * (baseY - py) * 0.35;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      const alpha = dark ? 0.08 : 0.09;
      ctx.strokeStyle = dark ? 'rgba(234,230,222,' + alpha + ')' : 'rgba(28,27,24,' + alpha + ')';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
  };

  const loop = () => {
    raf = 0;
    px += (tpx - px) * 0.12;
    py += (tpy - py) * 0.12;
    if (!reduceMotion.matches) time += 16;
    draw();
    const moving = Math.abs(tpx - px) > 0.3 || Math.abs(tpy - py) > 0.3;
    if (visible && !document.hidden && (!reduceMotion.matches || moving)) raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(loop); };

  footer.addEventListener('pointermove', (e) => {
    if (!finePointer.matches) return;
    const r = footer.getBoundingClientRect();
    tpx = e.clientX - r.left;
    tpy = e.clientY - r.top;
    if (px < -1000) { px = tpx; py = tpy; }
    kick();
  }, { passive: true });
  footer.addEventListener('pointerleave', () => { tpx = -9999; tpy = -9999; kick(); });
  window.addEventListener('resize', () => { resize(); draw(); }, { passive: true });
  window.addEventListener('rzc:theme', () => draw());
  new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? false;
    if (visible) { resize(); kick(); if (!raf) draw(); }
    else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }).observe(footer);
  resize();
  draw();
}

/* --------------------------------------------------------- link prefetch */
function initPrefetch() {
  const done = new Set<string>();
  const prefetch = (a: HTMLAnchorElement) => {
    let url: URL;
    try { url = new URL(a.href, location.href); } catch { return; }
    if (url.origin !== location.origin || done.has(url.pathname)) return;
    if (url.pathname === location.pathname) return;
    if (/\.(xml|txt|png|svg|pdf)$/i.test(url.pathname)) return;
    done.add(url.pathname);
    const l = document.createElement('link');
    l.rel = 'prefetch';
    l.href = url.pathname + url.search;
    document.head.appendChild(l);
  };
  document.addEventListener('pointerover', (e) => {
    const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
    if (a && !a.target) prefetch(a);
  }, { passive: true });
}

/* -------------------------------------------- view transition origin */
document.addEventListener('click', (e) => {
  root.style.setProperty('--nav-x', ((e.clientX / window.innerWidth) * 100).toFixed(2) + '%');
  root.style.setProperty('--nav-y', ((e.clientY / window.innerHeight) * 100).toFixed(2) + '%');
}, { passive: true, capture: true });

initFluid();
initKeywordLinks();
initDomains();
initProgress();
initSmoothScroll();
initCursor();
initContours();
initPrefetch();

/* ------------------------------------------- left rail scroll-spy (home) */
function initRailSpy() {
  const list = document.querySelector<HTMLElement>('.page-guide .pg-list');
  if (!list) return;
  const links = Array.from(list.querySelectorAll<HTMLAnchorElement>('[data-pg-target]'));
  const sections = links
    .map((a) => ({ a, el: document.getElementById(a.dataset.pgTarget || '') }))
    .filter((x): x is { a: HTMLAnchorElement; el: HTMLElement } => !!x.el);
  if (!sections.length || !('IntersectionObserver' in window)) return;
  list.dataset.spy = 'io';
  const visible = new Map<string, number>();
  const pick = () => {
    let best: string | null = null;
    let bestTop = Infinity;
    for (const s of sections) {
      if (!visible.has(s.el.id)) continue;
      const top = Math.abs(s.el.getBoundingClientRect().top - window.innerHeight * 0.35);
      if (top < bestTop) { bestTop = top; best = s.el.id; }
    }
    if (!best) {
      // fall back to the last section whose top passed the marker line
      const marker = window.innerHeight * 0.35;
      for (const s of sections) if (s.el.getBoundingClientRect().top <= marker) best = s.el.id;
    }
    if (!best) best = sections[0].el.id;
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) best = sections[sections.length - 1].el.id;
    links.forEach((l) => {
      const on = l.dataset.pgTarget === best;
      l.classList.toggle('is-active', on);
      if (on) l.setAttribute('aria-current', 'location'); else l.removeAttribute('aria-current');
    });
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) visible.set((e.target as HTMLElement).id, e.intersectionRatio);
      else visible.delete((e.target as HTMLElement).id);
    }
    pick();
  }, { rootMargin: '-20% 0px -45% 0px', threshold: [0, 0.01, 0.25, 0.5] });
  sections.forEach((s) => io.observe(s.el));
  window.addEventListener('scroll', () => { if (!visible.size) pick(); }, { passive: true });
  pick();
}
initRailSpy();
