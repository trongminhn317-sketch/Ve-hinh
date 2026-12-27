// Bộ vẽ WebGL2: mọi thứ trên màn hình đều là "một miếng" (mảnh giấy, nét thẳng, vòng tròn, cung, tam giác...)
// xếp chồng theo thứ tự. Nét phát sáng được vẽ thêm vào một lớp riêng rồi làm nhòe để ra quầng sáng.
const VS = `#version 300 es
layout(location=0) in vec2 c;
layout(location=1) in vec4 m;
layout(location=2) in vec2 t;
layout(location=3) in vec4 r;
layout(location=4) in vec4 k;
layout(location=5) in vec4 k2;
layout(location=6) in vec4 q;
uniform vec4 cam;
out vec2 uv; out vec2 lo; out vec2 st; out vec4 col; out vec4 col2; flat out vec4 par; flat out vec4 rec; flat out vec2 sz;
void main(){
  vec2 p = t + c.x*m.xy + c.y*m.zw;
  sz = vec2(length(m.xy), length(m.zw));
  st = c; lo = (c-0.5)*sz; uv = mix(r.xy, r.zw, c); col = k; col2 = k2; par = q; rec = r;
  gl_Position = vec4(p.x*cam.x + cam.z, p.y*cam.y + cam.w, 0.0, 1.0);
}`;
const FS = `#version 300 es
precision highp float;
uniform sampler2D tex; uniform sampler2D txt; uniform sampler2D stg;
in vec2 uv; in vec2 lo; in vec2 st; in vec4 col; in vec4 col2; flat in vec4 par; flat in vec4 rec; flat in vec2 sz;
out vec4 o;
vec4 T(vec2 p){ return par.y < 0.5 ? texture(tex, p) : par.y < 1.5 ? texture(txt, p) : texture(stg, p); }
float cov(float d){ float a = max(fwidth(d), 1e-4); return clamp(0.5 - d/a, 0.0, 1.0); }
void main(){
  int mode = int(par.x + 0.5); vec4 c = col; float a = 1.0;
  if (mode == 0) { vec4 s = T(uv); c = vec4(mix(s.rgb*col.rgb, col2.rgb*s.a, col2.a), s.a*col.a); c.rgb *= col.a; o = c; return; }
  if (mode == 1) { float R = par.y, w = par.z, l = length(lo), d = w > 0.0 ? abs(l - (R - w*0.5)) - w*0.5 : l - R; a = cov(d); }
  else if (mode == 2) {                              // cung: rec = góc đầu, độ mở, số nét đứt, pha
    float R = par.y, w = par.z, l = length(lo), d = abs(l - (R - w*0.5)) - w*0.5; a = cov(d);
    float an = mod(atan(lo.y, lo.x) - rec.x, 6.2831853), e = fwidth(l)/max(l, 1.0);
    a *= clamp((rec.y - an)/e + 0.5, 0.0, 1.0) * (rec.y > 6.28 ? 1.0 : clamp(an/e + 0.5, 0.0, 1.0));
    if (rec.z > 0.5) { float f = fract(an*rec.z/6.2831853 + rec.w); float g = rec.z/6.2831853*e; a *= clamp((0.6 - f)/g, 0.0, 1.0)*clamp(f/g, 0.0, 1.0); }
  }
  else if (mode == 3) {                              // nét thẳng đầu tròn, có thể đứt đoạn: par.y rộng, par.z độ dài nhịp, par.w pha
    float w = par.y*0.5, hl = sz.x*0.5 - w; float d;
    if (par.z > 0.0) { float x = lo.x + sz.x*0.5 + par.w, P = par.z, u = mod(x, P) - P*0.5; float h = P*rec.x*0.5 - w; d = length(vec2(max(abs(u) - max(h, 0.0), 0.0), lo.y)) - w; d = max(d, abs(lo.x) - sz.x*0.5); }
    else d = length(vec2(max(abs(lo.x) - hl, 0.0), lo.y)) - w;
    a = cov(d);
  }
  else if (mode == 4) { float l = length(lo*2.0/sz); a = pow(max(0.0, 1.0 - l), par.y); }
  else if (mode == 5) { vec2 h = sz*0.5 - 1.0; float R = par.y, w = par.z; vec2 g = abs(lo) - h + R; float d = length(max(g, 0.0)) + min(max(g.x, g.y), 0.0) - R; if (w > 0.0) d = abs(d + w*0.5) - w*0.5; a = cov(d); }
  else if (mode == 6) {                              // bóng đổ: chỉ lấy hình dáng, nhòe nhẹ
    vec2 e = par.zw; float s = T(uv).a*0.28; s += (T(uv+vec2(e.x,0.0)).a + T(uv-vec2(e.x,0.0)).a + T(uv+vec2(0.0,e.y)).a + T(uv-vec2(0.0,e.y)).a)*0.11;
    s += (T(uv+e*0.75).a + T(uv-e*0.75).a + T(uv+vec2(e.x,-e.y)*0.75).a + T(uv+vec2(-e.x,e.y)*0.75).a)*0.07; a = s;
  }
  else if (mode == 7) { c = mix(col, col2, st.y); }
  else if (mode == 8) {                              // tam giác, chỉ làm mịn những cạnh nằm ngoài
    int e = int(par.y + 0.5); vec2 g = st; float u = 1.0 - g.x - g.y;
    float fx = max(fwidth(g.x), 1e-5), fy = max(fwidth(g.y), 1e-5), fu = max(fwidth(u), 1e-5);
    a = (e & 1) != 0 ? clamp(g.x/fx + 0.5, 0.0, 1.0) : step(0.0, g.x); a *= (e & 2) != 0 ? clamp(g.y/fy + 0.5, 0.0, 1.0) : step(0.0, g.y); a *= (e & 4) != 0 ? clamp(u/fu + 0.5, 0.0, 1.0) : step(0.0, u);
  }
  else if (mode == 9) { float l = length(lo*2.0/sz); a = smoothstep(1.0, par.y, l); }
  a *= c.a; o = vec4(c.rgb*a, a);
}`;
const PV = `#version 300 es
layout(location=0) in vec2 c; out vec2 uv; void main(){ uv = c; gl_Position = vec4(c*2.0-1.0, 0.0, 1.0); }`;
const BLUR = `#version 300 es
precision mediump float; uniform sampler2D t; uniform vec2 d; in vec2 uv; out vec4 o;
void main(){ vec4 s = texture(t, uv)*0.2270; s += (texture(t, uv+d*1.3846)+texture(t, uv-d*1.3846))*0.3162; s += (texture(t, uv+d*3.2308)+texture(t, uv-d*3.2308))*0.0703; o = s; }`;
const POST = `#version 300 es
precision highp float;
uniform sampler2D sc; uniform sampler2D gl; uniform vec2 asp; uniform vec4 wave[4]; uniform vec4 flash; uniform vec4 grade; uniform vec4 fx; uniform vec4 fx2; uniform float time;
in vec2 uv; out vec4 o;
float h(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
void main(){
  vec2 p = uv, off = vec2(0.0);
  for (int i = 0; i < 4; i++) { vec4 w = wave[i]; if (w.w == 0.0) continue; vec2 d = (uv - w.xy)*asp; float l = length(d), k = (l - w.z)/0.075; if (abs(k) < 1.0) off += normalize(d + 1e-5)/asp * (1.0 - k*k)*(1.0 - k*k)*w.w*(-2.8*k); }
  p += off;
  vec2 cd = (uv - 0.5); float ab = fx.x + length(off)*0.6; vec3 c;
  if (ab > 0.0004) { vec2 e = cd*ab; c = vec3(texture(sc, p + e).r, texture(sc, p).g, texture(sc, p - e).b); } else c = texture(sc, p).rgb;
  vec3 g = texture(gl, p).rgb; c += g*fx.y;
  float y = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(c, vec3(y), fx.z);
  c = mix(c, 1.0 - c, fx2.x);
  c = mix(c, c*grade.rgb*1.0, grade.a);
  c = mix(c, flash.rgb, flash.a);
  float v = dot(cd*vec2(1.0, 1.05), cd*vec2(1.0, 1.05)); c *= 1.0 - v*fx.w;
  vec2 gp = floor(gl_FragCoord.xy*fx2.z); c += (h(gp*0.013) - 0.5)*fx2.y;
  o = vec4(c, 1.0);
}`;

const STR = 16; // số ô nhớ 32 bit cho mỗi miếng
export const COL = (hex, a = 1) => { const n = typeof hex === 'string' ? parseInt(hex.slice(1), 16) : hex; return ((Math.max(0, Math.min(255, a * 255)) << 24) | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0; };
export const mixHex = (a, b, t) => { const A = typeof a === 'string' ? parseInt(a.slice(1), 16) : a, B = typeof b === 'string' ? parseInt(b.slice(1), 16) : b, f = (s) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t); return (f(16) << 16) | (f(8) << 8) | f(0); };

class Batch {
  constructor(n) { this.max = n; this.buf = new ArrayBuffer(n * STR * 4); this.f = new Float32Array(this.buf); this.u = new Uint32Array(this.buf); this.n = 0; }
}

export class GL {
  constructor(canvas, quality = 2) {
    this.canvas = canvas; this.q = quality;
    const gl = this.gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false, desynchronized: false });
    if (!gl) throw new Error('Trình duyệt này không có WebGL2');
    this.lost = false;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; });
    canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.init(); this.onrestore && this.onrestore(); });
    this.main = new Batch(9000); this.glow = new Batch(2500); this.b = this.main; this.gk = 1;
    this.cx = 0; this.cy = 0; this.cs = 1; // máy quay: tâm và tỉ lệ
    this.waves = new Float32Array(16); this.flash = [1, 1, 1, 0]; this.grade = [1, 1, 1, 0]; this.fx = { ab: 0, glow: 1, gray: 0, vig: 0.34, inv: 0, grain: 0.03 };
    this.init();
  }
  prog(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
    const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name.replace('[0]', '')] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  }
  init() {
    const gl = this.gl;
    this.p1 = this.prog(VS, FS); this.pb = this.prog(PV, BLUR); this.pp = this.prog(PV, POST);
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    const q = this.qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.ib); gl.bufferData(gl.ARRAY_BUFFER, this.main.buf.byteLength, gl.DYNAMIC_DRAW);
    const A = (l, n, o, ub) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, ub ? gl.UNSIGNED_BYTE : gl.FLOAT, !!ub, STR * 4, o * 4); gl.vertexAttribDivisor(l, 1); };
    A(1, 4, 0); A(2, 2, 4); A(3, 4, 6); A(4, 4, 10, 1); A(5, 4, 11, 1); A(6, 4, 12);
    this.vq = gl.createVertexArray(); gl.bindVertexArray(this.vq); gl.bindBuffer(gl.ARRAY_BUFFER, q); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);
    this.tex = this.mkTex(4, 4); this.txt = this.mkTex(4, 4); this.stg = this.mkTex(4, 4);
    gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); this.fbo = null; if (this.w) this.resize(this.W, this.H, this.dpr);
  }
  mkTex(w, h) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
  }
  upload(which, canvas, mip) {
    const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, this[which]); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
    if (mip) { gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); }
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  }
  uploadPart(which, canvas, x, y) { const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D, this[which]); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, gl.RGBA, gl.UNSIGNED_BYTE, canvas); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); }
  mkFbo(w, h) { const gl = this.gl, t = this.mkTex(w, h), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; }
  dropFbo(o) { if (o) { this.gl.deleteTexture(o.t); this.gl.deleteFramebuffer(o.f); } }
  // W, H: kích thước theo CSS; màn hình lô-gic luôn cao 720
  resize(W, H, dpr) {
    this.W = W; this.H = H; this.dpr = dpr; const w = this.w = Math.max(2, Math.round(W * dpr)), h = this.h = Math.max(2, Math.round(H * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    this.vh = 720; this.vw = 720 * w / h;
    for (const k of ['fs', 'g1', 'g2']) this.dropFbo(this[k]);
    this.fs = this.g1 = this.g2 = null;
    if (this.q > 0) { this.fs = this.mkFbo(w, h); const d = this.q > 1 ? 4 : 5; this.g1 = this.mkFbo(Math.ceil(w / d), Math.ceil(h / d)); this.g2 = this.mkFbo(Math.ceil(w / d), Math.ceil(h / d)); }
    this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
  }
  setQuality(q) { if (q !== this.q) { this.q = q; this.resize(this.W, this.H, this.dpr); } }

  // ---------- mỗi khung hình ----------
  begin(r, g, b) {
    const gl = this.gl; this.main.n = 0; this.glow.n = 0; this.b = this.main; this.draws = 0; this.total = 0; this.over = false;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.fs ? this.fs.f : null); gl.viewport(0, 0, this.w, this.h); gl.clearColor(r, g, b, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    if (this.g1) { gl.bindFramebuffer(gl.FRAMEBUFFER, this.g1.f); gl.viewport(0, 0, this.g1.w, this.g1.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); }
    this.screen();
  }
  // Đặt máy quay: điểm (x, y) của thế giới nằm giữa màn hình, s điểm lô-gic cho một đơn vị. Tính luôn trên CPU nên cả khung chỉ cần hai lượt vẽ.
  cam(x, y, s, sx = 0, sy = 0) { this.cx = x; this.cy = y; this.cs = s; this.ox = this.vw / 2 - x * s + sx; this.oy = this.vh / 2 - y * s + sy; }
  screen() { this.cs = 1; this.ox = 0; this.oy = 0; }
  clip(x, y, w, h) { this.flush(); this.sc = w === undefined ? null : [x, y, w, h]; }
  toScreen(x, y) { return [x * this.cs + this.ox, y * this.cs + this.oy]; }
  flush() {
    if (this.lost) { this.main.n = 0; this.glow.n = 0; return; }
    if (this.main.n > 0) { const gl = this.gl; if (this.sc) { gl.enable(gl.SCISSOR_TEST); gl.scissor(Math.round(this.sc[0] * this.w / this.vw), Math.round(this.h - (this.sc[1] + this.sc[3]) * this.h / this.vh), Math.round(this.sc[2] * this.w / this.vw), Math.round(this.sc[3] * this.h / this.vh)); } this.draw(this.main, this.over ? null : this.fs, false); if (this.sc) gl.disable(gl.SCISSOR_TEST); }
    if (this.glow.n > 0) this.draw(this.glow, this.g1, true);
  }
  draw(b, target, add) {
    const gl = this.gl, p = this.p1; gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.f : null); gl.viewport(0, 0, target ? target.w : this.w, target ? target.h : this.h);
    gl.useProgram(p.p); gl.uniform4f(p.u.cam, 2 / this.vw, -2 / this.vh, -1, 1);
    for (const [i, n] of [[1, 'txt'], [2, 'stg'], [0, 'tex']]) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, this[n]); gl.uniform1i(p.u[n], i); }
    gl.enable(gl.BLEND); if (add) gl.blendFunc(gl.ONE, gl.ONE); else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.ib); gl.bufferData(gl.ARRAY_BUFFER, this.main.buf.byteLength, gl.DYNAMIC_DRAW); gl.bufferSubData(gl.ARRAY_BUFFER, 0, b.f, 0, b.n * STR);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, b.n); this.draws++; this.total += b.n; b.n = 0;
  }
  end(time) {
    const gl = this.gl; this.last = this.main.n + this.glow.n; this.flush(); if (this.lost) return;
    gl.bindVertexArray(this.vq); gl.disable(gl.BLEND);
    if (this.fs) {
      const p = this.pb; gl.useProgram(p.p); gl.uniform1i(p.u.t, 0); gl.activeTexture(gl.TEXTURE0); gl.viewport(0, 0, this.g1.w, this.g1.h);
      const n = this.q > 1 ? 2 : 1; for (let i = 0; i < n; i++) { const s = 1 + i * 1.4; for (const [src, dst, dx, dy] of [[this.g1, this.g2, s, 0], [this.g2, this.g1, 0, s]]) { gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f); gl.bindTexture(gl.TEXTURE_2D, src.t); gl.uniform2f(p.u.d, dx / src.w, dy / src.h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); } }
      const q = this.pp; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, this.w, this.h); gl.useProgram(q.p);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.g1.t); gl.uniform1i(q.u.gl, 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.fs.t); gl.uniform1i(q.u.sc, 0);
      gl.uniform2f(q.u.asp, this.vw / this.vh, 1); gl.uniform4fv(q.u.wave, this.waves); gl.uniform4fv(q.u.flash, this.flash); gl.uniform4fv(q.u.grade, this.grade);
      const f = this.fx; gl.uniform4f(q.u.fx, f.ab, f.glow, f.gray, f.vig); gl.uniform4f(q.u.fx2, f.inv, f.grain, 1 / Math.max(1, this.dpr * 0.9), 0); gl.uniform1f(q.u.time, time || 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
    gl.bindVertexArray(null); this.over = true; this.screen();
  }
  // sau end(): vẽ bảng thông tin thẳng lên màn hình, không bị méo, không bị nhuộm màu
  finish() { this.flush(); this.gl.bindVertexArray(null); }

  // ---------- đặt miếng ----------
  // A = (ax, ay): cạnh ngang, B = (bx, by): cạnh dọc, T: góc trên trái
  put(b, ax, ay, bx, by, tx, ty, r0, r1, r2, r3, c, c2, q0, q1, q2, q3) {
    if (this.over && b === this.glow) return; if (b.n >= b.max) { this.flush(); if (b.n >= b.max) b.n = 0; }
    let i = b.n++ * STR; const f = b.f, u = b.u;
    f[i] = ax; f[i + 1] = ay; f[i + 2] = bx; f[i + 3] = by; f[i + 4] = tx; f[i + 5] = ty; f[i + 6] = r0; f[i + 7] = r1; f[i + 8] = r2; f[i + 9] = r3; u[i + 10] = c; u[i + 11] = c2; f[i + 12] = q0; f[i + 13] = q1; f[i + 14] = q2; f[i + 15] = q3;
  }
  // mảnh giấy s (từ kho hình) đặt chốt tại (x, y), xoay rad, phóng sx, sy
  sprite(s, x, y, rot, sx, sy, c = 0xffffffff, c2 = 0) {
    const z = this.cs, co = Math.cos(rot) * z, si = Math.sin(rot) * z, w = s.w * sx, h = s.h * sy, ox = s.ox * sx, oy = s.oy * sy;
    this.put(this.b, co * w, si * w, -si * h, co * h, x * z + this.ox + co * ox - si * oy, y * z + this.oy + si * ox + co * oy, s.u0, s.v0, s.u1, s.v1, c, c2, 0, s.t | 0, 0, 0);
  }
  // cắt ngang: chỉ vẽ phần từ k0 tới k1 của mảnh (theo chiều dọc)
  spriteV(s, x, y, sx, sy, k0, k1, c = 0xffffffff, c2 = 0) { const z = this.cs, w = s.w * sx * z, h = s.h * sy * z; this.put(this.b, w, 0, 0, h * (k1 - k0), x * z + this.ox + s.ox * sx * z, y * z + this.oy + s.oy * sy * z + h * k0, s.u0, s.v0 + (s.v1 - s.v0) * k0, s.u1, s.v0 + (s.v1 - s.v0) * k1, c, c2, 0, s.t | 0, 0, 0); }
  // chỉ vẽ khúc ngang từ k0 tới k1 của mảnh (chữ phấn đang viết, đang lau)
  spriteH(s, x, y, sx, sy, k0, k1, c = 0xffffffff, c2 = 0) { if (k1 <= k0) return; const z = this.cs, w = s.w * sx * z, h = s.h * sy * z, du = s.u1 - s.u0; this.put(this.b, w * (k1 - k0), 0, 0, h, x * z + this.ox + (s.ox * sx + s.w * sx * k0) * z, y * z + this.oy + s.oy * sy * z, s.u0 + du * k0, s.v0, s.u0 + du * k1, s.v1, c, c2, 0, s.t | 0, 0, 0); }
  shadow(s, x, y, rot, sx, sy, c, bl = 3) {
    const z = this.cs, co = Math.cos(rot) * z, si = Math.sin(rot) * z, w = s.w * sx, h = s.h * sy, ox = s.ox * sx, oy = s.oy * sy;
    this.put(this.b, co * w, si * w, -si * h, co * h, x * z + this.ox + co * ox - si * oy, y * z + this.oy + si * ox + co * oy, s.u0, s.v0, s.u1, s.v1, c, 0, 6, s.t | 0, bl * s.du, bl * s.dv);
  }
  ln(b, X0, Y0, X1, Y1, w, c, dash, phase, duty) { // tọa độ màn hình
    const dx = X1 - X0, dy = Y1 - Y0, l = Math.hypot(dx, dy), ux = l > 0.01 ? dx / l : 1, uy = l > 0.01 ? dy / l : 0, L = l + w, H = w + 2;
    this.put(b, ux * L, uy * L, -uy * H, ux * H, X0 - ux * w / 2 + uy * H / 2, Y0 - uy * w / 2 - ux * H / 2, duty, 0, 0, 0, c, 0, 3, w, dash, phase);
  }
  line(x0, y0, x1, y1, w, c, gw = 0, gc = c, dash = 0, phase = 0, duty = 0.6) {
    const z = this.cs, X0 = x0 * z + this.ox, Y0 = y0 * z + this.oy, X1 = x1 * z + this.ox, Y1 = y1 * z + this.oy;
    this.ln(this.b, X0, Y0, X1, Y1, w * z, c, dash * z, phase * z, duty); if (gw > 0) this.ln(this.glow, X0, Y0, X1, Y1, (w + gw * 2) * z, gc, dash * z, phase * z, duty);
  }
  gline(x0, y0, x1, y1, w, c, dash = 0, phase = 0, duty = 0.6) { const z = this.cs; this.ln(this.glow, x0 * z + this.ox, y0 * z + this.oy, x1 * z + this.ox, y1 * z + this.oy, w * z, c, dash * z, phase * z, duty); }
  ci(b, X, Y, R, W, c, a0, sw, n, ph, m) { const d = 2 * R + 3; this.put(b, d, 0, 0, d, X - d / 2, Y - d / 2, a0, sw, n, ph, c, 0, m, R, W, 0); }
  circle(x, y, r, c, w = 0, gw = 0, gc = c) { const z = this.cs, X = x * z + this.ox, Y = y * z + this.oy; if (r <= 0) return; this.ci(this.b, X, Y, r * z, w * z, c, 0, 0, 0, 0, 1); if (gw > 0) this.ci(this.glow, X, Y, (r + gw) * z, w > 0 ? (w + gw * 2) * z : 0, gc, 0, 0, 0, 0, 1); }
  arc(x, y, r, w, a0, sweep, c, gw = 0, gc = c, dashes = 0, phase = 0) { if (sweep <= 0 || r <= 0) return; const z = this.cs, X = x * z + this.ox, Y = y * z + this.oy, S = Math.min(6.2832, sweep); this.ci(this.b, X, Y, r * z, w * z, c, a0, S, dashes, phase, 2); if (gw > 0) this.ci(this.glow, X, Y, (r + gw) * z, (w + gw * 2) * z, gc, a0, S, dashes, phase, 2); }
  // elip: vòng tròn bị ép theo hai trục và xoay
  oval(x, y, rx, ry, rot, c, w = 0, g = false) { const z = this.cs, co = Math.cos(rot), si = Math.sin(rot), R = rx * z, k = ry / rx, d = 2 * R + 4, X = x * z + this.ox, Y = y * z + this.oy; this.put(g ? this.glow : this.b, co * d, si * d, -si * d * k, co * d * k, X - (co * d - si * d * k) / 2, Y - (si * d + co * d * k) / 2, 0, 0, 0, 0, c, 0, 1, R, w * z, 0); }
  blob(x, y, r, c, p = 2, g = false) { this.blobE(x, y, r, r, c, p, g); }
  blobE(x, y, rx, ry, c, p = 2, g = false) { const z = this.cs; this.put(g ? this.glow : this.b, 2 * rx * z, 0, 0, 2 * ry * z, (x - rx) * z + this.ox, (y - ry) * z + this.oy, 0, 0, 0, 0, c, 0, 4, p, 0, 0); }
  rect(x, y, w, h, c, r = 0, lw = 0, rot = 0, g = false) { const z = this.cs, co = Math.cos(rot), si = Math.sin(rot), W = w * z + 2, H = h * z + 2; this.put(g ? this.glow : this.b, co * W, si * W, -si * H, co * H, x * z + this.ox - (co * W - si * H) / 2, y * z + this.oy - (si * W + co * H) / 2, 0, 0, 0, 0, c, 0, 5, r * z, lw * z, 0); }
  box(x, y, w, h, c, r = 0, lw = 0) { this.rect(x + w / 2, y + h / 2, w, h, c, r, lw); }
  grad(x, y, w, h, c0, c1) { const z = this.cs; this.put(this.b, w * z, 0, 0, h * z, x * z + this.ox, y * z + this.oy, 0, 0, 0, 0, c0, c1, 7, 0, 0, 0); }
  // hình bình hành chuyển màu: góc (x0, y0), cạnh ngang tới (x1, y1), cạnh dọc tới (x2, y2)
  quadGrad(x0, y0, x1, y1, x2, y2, c0, c1) { const z = this.cs; this.put(this.b, (x1 - x0) * z, (y1 - y0) * z, (x2 - x0) * z, (y2 - y0) * z, x0 * z + this.ox, y0 * z + this.oy, 0, 0, 0, 0, c0, c1, 7, 0, 0, 0); }
  tri(x0, y0, x1, y1, x2, y2, c, e = 7, g = false) { const z = this.cs; this.put(g ? this.glow : this.b, (x1 - x0) * z, (y1 - y0) * z, (x2 - x0) * z, (y2 - y0) * z, x0 * z + this.ox, y0 * z + this.oy, 0, 0, 0, 0, c, 0, 8, e, 0, 0); }
  // đa giác lồi: pts = [x0, y0, x1, y1, ...]
  poly(pts, c, g = false) { const n = pts.length / 2; for (let i = 1; i < n - 1; i++) this.tri(pts[0], pts[1], pts[2 * i], pts[2 * i + 1], pts[2 * i + 2], pts[2 * i + 3], c, (i === n - 2 ? 1 : 0) | (i === 1 ? 2 : 0) | 4, g); }
  // nét gấp khúc chỉ vẽ tới tỉ lệ k (0..1) để trông như đang được vẽ ra
  path(pts, w, c, k = 1, gw = 0, gc = c, closed = false, dash = 0, phase = 0) {
    const n = pts.length / 2, m = closed ? n : n - 1; let L = 0; const seg = [];
    for (let i = 0; i < m; i++) { const j = (i + 1) % n, l = Math.hypot(pts[2 * j] - pts[2 * i], pts[2 * j + 1] - pts[2 * i + 1]); seg.push(l); L += l; }
    let left = L * k, run = 0; for (let i = 0; i < m && left > 0; i++) { const j = (i + 1) % n, t = Math.min(1, left / (seg[i] || 1)), x0 = pts[2 * i], y0 = pts[2 * i + 1]; this.line(x0, y0, x0 + (pts[2 * j] - x0) * t, y0 + (pts[2 * j + 1] - y0) * t, w, c, gw, gc, dash, phase + run); left -= seg[i]; run += seg[i]; }
  }
  wave(i, x, y, r, s) { const p = this.toScreen(x, y); this.waves[i * 4] = p[0] / this.vw; this.waves[i * 4 + 1] = 1 - p[1] / this.vh; this.waves[i * 4 + 2] = r * this.cs / this.vh; this.waves[i * 4 + 3] = s; }
}
