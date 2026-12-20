import { BoxGeometry } from 'three/src/geometries/BoxGeometry.js'
import { SphereGeometry } from 'three/src/geometries/SphereGeometry.js'
import { Vector3 } from 'three/src/math/Vector3.js'
import { MathUtils } from 'three/src/math/MathUtils.js'
import { Object3D } from 'three/src/core/Object3D.js'
import { scrollP, type Vec3 } from './config'

// Rounded shells are superellipsoids. Project a subdivided cube onto
// the surface and use its analytic normals to avoid seams at the poles.
function shell(power: number, segments: number) {
  const geometry = new BoxGeometry(2, 2, 2, segments, segments, segments)
  const { position, normal } = geometry.attributes
  const n = new Vector3()
  const derivative = (x: number) => Math.sign(x) * Math.pow(Math.abs(x), power - 1)
  for (let i = 0; i < position.count; i++) {
    const { x, y, z } = n.fromBufferAttribute(position, i)
    const r = Math.pow(Math.abs(x) ** power + Math.abs(y) ** power + Math.abs(z) ** power, -1 / power)
    position.setXYZ(i, x * r, y * r, z * r)
    n.set(derivative(x), derivative(y), derivative(z)).normalize()
    normal.setXYZ(i, n.x, n.y, n.z)
  }
  return geometry
}

// Studio lighting in view space. The white LEDs and reflected strip
// lights on the visor use the same coordinate system as the shell.
export const vertexShader = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
uniform mat4 modelViewMatrix, projectionMatrix;
uniform mat3 normalMatrix;
out vec3 N, P, V;
void main(){
  vec4 mv = modelViewMatrix*vec4(position,1.);
  V=-mv.xyz;
  N=normalMatrix*normal;
  P=position;
  gl_Position=projectionMatrix*mv;
}`
export const fragmentShader = `#version 300 es
precision highp float;
out vec4 pixel;
in vec3 N, P, V;
uniform float finish, blink, happy, mail;
float line(vec2 p,vec2 a,vec2 b){
  vec2 d=b-a;
  return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));
}
void main(){
  vec3 n=normalize(N), v=normalize(V);
  vec3 r=reflect(-v,n);
  float rim=pow(1.-max(0.,dot(v,n)),3.);
  float light=dot(n,normalize(vec3(-.55,.85,.55)));
  float shine=pow(max(0.,dot(r,normalize(vec3(-.56,.87,.35)))),20.);
  float edge=smoothstep(.54,1.,dot(n,normalize(vec3(.95,.25,-.23))));
  vec3 base=vec3(1.);
  if(finish==1.) base=vec3(.28);
  if(finish==2. || finish==5.) base=vec3(.085);
  vec3 c=base*mix(vec3(.19),vec3(.96),smoothstep(-.83,.9,light));
  c+=vec3(.48)*edge+vec3(.22)*rim+.23*shine;
  c+=vec3(.48)*pow(max(0.,-n.x*.92-n.y*.38),9.)*.65;
  if(finish==3.){
    c=vec3(.012)+vec3(.16)*smoothstep(.1,1.,n.y)+.48*shine;
    c+=vec3(.55)*rim+vec3(.25)*edge;
    c+=vec3(.29)*smoothstep(.89,.98,r.y)*(1.-smoothstep(.2,.85,abs(r.x)));
    vec2 p=vec2(abs(P.x),P.y*.72);
    float eye=line(p,vec2(.38,.06-blink),vec2(.38,.06+blink))-.03-.037*blink/.102;
    float arch=line(vec2(abs(p.x-.38),p.y),vec2(0.,.15),vec2(.097,.045))-.033;
    eye=mix(eye,arch,happy);
    float mouth=length(vec2(max(p.x-.145,0.),p.y+.125-.066*pow(min(1.,p.x/.145),2.)))-.023;
    float led=min(eye,mouth);
    c+=vec3(.2)*exp(-length((p-vec2(.5,-.14))*vec2(.6,1.2))*17.)*(.48+happy);
    c+=vec3(.56)*exp(-led*15.)*.68;
    c=mix(c,vec3(1.),1.-smoothstep(-.005,.008,led));
  }
  if(finish==4.) c=vec3(1.);
  if(finish==5.){
    vec2 p=P.xy;
    float slash=line(p,vec2(-.11,-.33),vec2(.11,.33));
    float bracket=line(abs(p),vec2(.31,.25),vec2(.56,0.));
    vec2 edgeDist=abs(p)-vec2(.56,.34);
    float envelope=min(abs(max(edgeDist.x,edgeDist.y)),line(vec2(abs(p.x),p.y),vec2(0.,-.06),vec2(.56,.33)));
    c=mix(c,vec3(1.),1.-smoothstep(.04,.07,mix(min(slash,bracket),envelope,mail)));
  }
  if (finish==0.) c*=1.-.22*rim;
  pixel=vec4(c,1.);
}`

export function createRobot() {
  const shapes = [new SphereGeometry(1, 22, 16), shell(2.85, 12), shell(3.6, 12), shell(2.85, 22)]
  const parts: { node: Object3D; shape: number; finish: number }[] = []
  const body = new Object3D()
  body.rotation.set(0.08, -0.34, 0.19)
  body.scale.setScalar(0.96)
  function joint(parent: Object3D, position: Vec3) {
    const node = new Object3D()
    node.position.set(...position)
    parent.add(node)
    return node
  }
  function part(parent: Object3D, pos: Vec3, size: Vec3, finish = 0, shape = 0, tilt = 0) {
    const node = joint(parent, pos)
    node.scale.set(...size)
    node.rotation.z = tilt
    node.updateMatrix()
    node.matrixAutoUpdate = false
    // Helmet and visor use a finer mesh than the moving joints.
    parts.push({ node, shape: shape === 1 && size[0] > 1 ? 3 : shape, finish })
  }
  const head = joint(body, [0, 0.72, 0])
  part(head, [0, 0.97, 0], [0.09, 0.32, 0.09], 2)
  part(head, [0, 1.32, 0], [0.16, 0.16, 0.16], 1)
  part(head, [0, 1.34, 0.086], [0.107, 0.107, 0.088], 4)
  part(head, [0, 0, 0], [1.28, 0.9, 0.88], 0, 1)
  part(head, [0, -0.025, 0.473], [1.17, 0.802, 0.535], 2, 1)
  part(head, [0, -0.035, 0.52], [1.132, 0.765, 0.535], 3, 1)
  for (const s of [-1, 1]) {
    const ear = joint(head, [1.21 * s, -0.04, 0])
    part(ear, [0, 0, 0], [0.205, 0.51, 0.49], 2, 1)
    part(ear, [s * 0.095, 0, 0], [0.21, 0.45, 0.435], 1, 1)
    part(ear, [s * 0.26, 0, 0], [0.07, 0.28, 0.28], 4)
    part(ear, [s * 0.28, 0, 0], [0.08, 0.235, 0.235], 1)
  }
  part(body, [0, -0.33, -0.44], [0.8, 0.68, 0.43], 1, 2)
  part(body, [0, -0.23, 0], [0.55, 0.24, 0.45], 2)
  part(body, [0, -0.83, 0], [0.75, 0.68, 0.57], 0, 1)
  part(body, [0, -0.8, 0.52], [0.39, 0.29, 0.1], 5, 2)
  for (const s of [-1, 1]) {
    const leg = joint(body, [0.39 * s, -1.41, 0])
    leg.rotation.set(s * 0.43, 0.1 * s, 0.28 * s)
    part(leg, [0, 0, 0], [0.25, 0.32, 0.24], 2)
    part(leg, [0, -0.34, 0.085], [0.31, 0.39, 0.36], 0, 1)
    part(leg, [0, -0.59, 0.09], [0.29, 0.165, 0.34], 1, 1)
    part(leg, [0, -0.698, 0.09], [0.235, 0.065, 0.265], 2, 1)
    part(leg, [0, -0.735, 0.09], [0.18, 0.04, 0.21], 4, 1)
  }
  part(body, [-0.74, -0.62, 0], [0.235, 0.234, 0.23], 2)
  const arm = joint(body, [-0.74, -0.62, 0])
  part(arm, [-0.25, -0.26, 0.08], [0.24, 0.41, 0.265], 0, 1, -0.7)
  part(arm, [-0.44, -0.48, 0.09], [0.232, 0.115, 0.244], 1, 0, -0.7)
  part(arm, [-0.57, -0.64, 0.12], [0.225, 0.25, 0.22], 2)
  part(arm, [-0.62, -0.68, 0.23], [0.19, 0.198, 0.16], 0, 1)
  part(arm, [-0.46, -0.72, 0.29], [0.096, 0.14, 0.108], 0, 1, -0.55)
  part(body, [0.74, -0.64, 0], [0.23, 0.23, 0.23], 2)
  part(body, [1, -0.78, 0], [0.41, 0.225, 0.23], 0, 1, -0.35)
  const wave = joint(body, [1.32, -0.86, 0])
  part(wave, [0, 0, 0], [0.195, 0.19, 0.19], 2)
  part(wave, [0, 0.29, 0], [0.215, 0.32, 0.24], 0, 1)
  part(wave, [0, 0.51, 0], [0.215, 0.113, 0.24], 1, 1)
  part(wave, [0, 0.7, 0], [0.215, 0.208, 0.15], 2, 1)
  for (const i of [-1, 0, 1])
    part(wave, [i * 0.165, 0.953 - Math.abs(i) * 0.032, 0], [0.076, 0.18, 0.095], 0, 1, -i * 0.21)
  part(wave, [-0.227, 0.725, 0.08], [0.087, 0.17, 0.102], 0, 1, 0.68)

  const state = { time: 0, progress: scrollP.value, signal: scrollP.greeting, smile: 0 }
  const face = { blink: 0.102, happy: 0, mail: 0 }
  function animate(delta: number, x: number, y: number) {
    const dt = Math.min(delta, 0.055)
    const t = (state.time += dt)
    const damp = (a: number, b: number) => MathUtils.damp(a, b, 7, dt)
    // Smooth a single playhead so fast scrolling and reversing never
    // leave the head, hands and visor following different sections.
    state.progress = damp(state.progress, scrollP.value)
    const p = state.progress
    const travel = Math.tanh(scrollP.value - p)
    const near = (stop: number) => 1 - MathUtils.smoothstep(Math.abs(p - stop), 0.1, 0.95)
    const greet = near(0) + near(6)
    if (state.signal !== scrollP.greeting) {
      state.signal = scrollP.greeting
      state.smile = 1.6
    }
    state.smile = Math.max(0, state.smile - dt)
    body.position.y = 0.066 * Math.sin(t * 1.7) - travel * 0.16
    body.position.x = 0.045 * Math.sin(t * 0.91)
    body.rotation.z = 0.15 + 0.04 * Math.sin(t * 1.2) - 0.23 * Math.sin(p * 1.7) + 0.21 * travel
    body.rotation.y = -0.34 - 0.2 * Math.sin(p * 1.32) + 0.3 * travel
    head.rotation.y = damp(head.rotation.y, 0.08 + x * 0.5 - 0.2 * near(2))
    head.rotation.x = damp(head.rotation.x, y * 0.34 - 0.06 + 0.16 * travel)
    head.rotation.z = -0.06 + 0.05 * Math.sin(t * 1.6) + 0.17 * near(5)
    arm.rotation.z = -0.78 * (near(1) + near(3) + near(5)) + 0.055 * Math.sin(t * 1.5)
    wave.rotation.z =
      -0.56 + 0.14 * Math.sin(t * 4) * Math.pow(0.5 + 0.5 * Math.cos(t * 1.55), 2) - 1.44 * (1 - greet)

    face.blink = 0.102 * Math.min(1, Math.abs(((t + 1) % 4) - 2) * 8)
    face.happy = damp(face.happy, state.smile > 0 ? 1 : 0.99 * near(5))
    face.mail = near(6)
    body.updateMatrixWorld()
  }
  return { shapes, parts, face, animate }
}
