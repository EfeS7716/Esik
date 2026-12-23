// Sahne çizici: iki ışık durumu (karanlık / aydınlık), derinlik, el feneri, zaman kayması ve geçişler tek bir gölgelendiricide.
export const IW = 2000, IH = 900;
const VS = `attribute vec2 p; varying vec2 v; void main(){ v=p*.5+.5; gl_Position=vec4(p,0.,1.); }`;
const FS = `precision highp float; varying vec2 v;
uniform sampler2D uL,uD,uZ,uP; uniform vec2 uRes,uOff,uBeam; uniform vec4 uCrop; uniform float uMix,uFake,uBeamOn,uT,uTime,uGrain,uFade,uShift,uFlip,uSlide,uZoom,uWarm,uDesat,uGlow,uPz; uniform vec4 uGlowR;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec2 s=vec2(v.x,1.-v.y);
  vec2 z=(s-.5)*(1.-.02-uZoom)+.5; z.x-=uSlide*(1.-uT)*.12; vec2 uv=uCrop.xy+z*uCrop.zw;
  if(uShift>0.){ float w=uShift; uv.x+=sin(uv.y*22.+uTime*5.)*.012*w+(n(vec2(uv.y*60.,uTime*9.))-.5)*.05*w*w; uv.y+=sin(uv.x*13.-uTime*4.)*.010*w; }
  if(uFlip>.5) uv.x=1.-uv.x;
  float d=texture2D(uZ,uv).r; uv+=uOff*(d-.35);
  vec3 L=texture2D(uL,uv).rgb; vec3 D;
  if(uFake>.5){ float l=dot(L,vec3(.3,.59,.11)); D=mix(vec3(l),L,.35)*vec3(.10,.165,.15)*(.55+.9*smoothstep(1.1,.1,length((s-vec2(.5,.35))*vec2(1.5,1.)))) + vec3(.008,.014,.013); } else D=texture2D(uD,uv).rgb;
  vec3 c=mix(D,L,uMix);
  if(uBeamOn>0.){ vec2 q=(s-uBeam)*vec2(uRes.x/uRes.y,1.); float r=length(q*vec2(1.,1.06)); float a=smoothstep(.40,.05,r); float ring=smoothstep(.055,.0,abs(r-.235))*.07; float core=smoothstep(.20,.0,r)*.42;
    float b=(a*(.86+core)+ring*a)*uBeamOn*(.90+.10*n(vec2(uTime*7.,1.))); c=mix(c,max(c,L*vec3(1.02,1.05,1.0)*1.22),clamp(b,0.,1.)); c+=vec3(.05,.058,.05)*a*uBeamOn*(.4+.6*n(uv*vec2(9.,5.)+uTime*.12)); }
  if(uGlow>0.){ vec2 g=(uv-uGlowR.xy)/uGlowR.zw; float r=length(max(abs(g)-vec2(.75,.55),0.)); c+=vec3(1.,.66,.28)*uGlow*(exp(-r*r*7.)*.40*(.25+L*1.7)); }
  float l=dot(c,vec3(.3,.59,.11)); c=mix(c,vec3(l),uDesat); c*=mix(vec3(1.),vec3(1.10,.99,.84),uWarm);
  vec2 e=(s-.5)*vec2(1.02,1.); float vg=1.-smoothstep(.30,.86,length(e))*.80; c*=vg;
  if(uT<1.){ vec2 pz=(v-.5)*(1.-uT*uPz)+.5; pz.x+=uSlide*uT*.30; float k=smoothstep(0.,1.,uT); vec3 P=texture2D(uP,pz).rgb*step(0.,pz.x)*step(pz.x,1.); c=mix(P*(1.-k*.35),c,k); }
  float g=h(s*uRes+fract(uTime*7.13)*91.7)-.5; c+=g*uGrain*(.35+.65*(1.-l));
  gl_FragColor=vec4(c*uFade,1.); }`;
export function createGfx(canvas) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, preserveDrawingBuffer: false, powerPreference: 'low-power' });
  if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  let U = {}, tex = {}, pr;
  const mk = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0])); return t; };
  function init() {
    pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'p'); const a = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    U = {}; const k = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); for (let i = 0; i < k; i++) { const n = gl.getActiveUniform(pr, i).name; U[n] = gl.getUniformLocation(pr, n); }
    tex = { L: mk(), D: mk(), Z: mk(), P: mk() }; ['L', 'D', 'Z', 'P'].forEach((n, i) => { gl.uniform1i(U['u' + n], i); });
  }
  init();
  let lost = false; const G = {
    s: { mix: 0, fake: 0, beam: [.5, .5], beamOn: 0, off: [0, 0], fade: 0, shift: 0, flip: 0, zoom: 0, warm: 0, desat: 0, glow: 0, glowR: [.5, .5, .2, .1], t: 1, slide: 0, grain: .055 },
    crop: [0, 0, 1, 1], onrestore: null,
    upload(n, src) { gl.activeTexture(gl.TEXTURE0 + 'LDZP'.indexOf(n)); gl.bindTexture(gl.TEXTURE_2D, tex[n]); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); },
    region(n, src, x, y) { gl.activeTexture(gl.TEXTURE0 + 'LDZP'.indexOf(n)); gl.bindTexture(gl.TEXTURE_2D, tex[n]); gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, gl.RGB, gl.UNSIGNED_BYTE, src); },
    resize(w, h) { if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; } },
    grab() { G.draw(performance.now() / 1000); gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, tex.P); gl.copyTexImage2D(gl.TEXTURE_2D, 0, gl.RGB, 0, 0, canvas.width, canvas.height, 0); },
    draw(time) {
      if (lost) return; const s = G.s; gl.viewport(0, 0, canvas.width, canvas.height);
      ['L', 'D', 'Z', 'P'].forEach((n, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, tex[n]); });
      gl.uniform2f(U.uRes, canvas.width, canvas.height); gl.uniform2f(U.uOff, s.off[0], s.off[1]); gl.uniform2f(U.uBeam, s.beam[0], s.beam[1]); gl.uniform4f(U.uCrop, ...G.crop); gl.uniform4f(U.uGlowR, ...s.glowR);
      for (const [a, b] of [['uMix', s.mix], ['uFake', s.fake], ['uBeamOn', s.beamOn], ['uT', s.t], ['uTime', time % 1000], ['uGrain', s.grain], ['uFade', s.fade], ['uShift', s.shift], ['uFlip', s.flip], ['uSlide', s.slide], ['uZoom', s.zoom], ['uWarm', s.warm], ['uDesat', s.desat], ['uGlow', s.glow], ['uPz', s.pz || 0]]) if (U[a]) gl.uniform1f(U[a], b);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; });
  canvas.addEventListener('webglcontextrestored', () => { lost = false; init(); G.onrestore && G.onrestore(); });
  return G;
}
