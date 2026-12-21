'use client'

import { useEffect, useRef } from 'react'
import { Matrix3 } from 'three/src/math/Matrix3.js'
import { Matrix4 } from 'three/src/math/Matrix4.js'
import { createRobot, fragmentShader, vertexShader } from './Room'
import { scrollP } from './config'

// Clicky has one shader and four shared indexed meshes. Upload them once,
// then only pass transforms and expression parameters to WebGL per frame.
function createRenderer(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()!
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertexShader],
    [gl.FRAGMENT_SHADER, fragmentShader],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('Clicky', gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return null
  }
  gl.useProgram(program)
  gl.enable(gl.DEPTH_TEST)
  gl.enable(gl.CULL_FACE)

  const robot = createRobot()
  const buffers: WebGLBuffer[] = []
  const meshes = robot.shapes.map((shape) => {
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    const index = shape.index!
    const buffer = gl.createBuffer()!
    buffers.push(buffer)
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index.array, gl.STATIC_DRAW)
    for (const [slot, name] of ['position', 'normal'].entries()) {
      const attribute = gl.createBuffer()!
      buffers.push(attribute)
      gl.bindBuffer(gl.ARRAY_BUFFER, attribute)
      gl.bufferData(gl.ARRAY_BUFFER, shape.attributes[name].array, gl.STATIC_DRAW)
      gl.enableVertexAttribArray(slot)
      gl.vertexAttribPointer(slot, 3, gl.FLOAT, false, 0, 0)
    }
    return { vao, count: index.count }
  })
  const uniform = (name: string) => gl.getUniformLocation(program, name)
  const model = uniform('modelViewMatrix'),
    normal = uniform('normalMatrix'),
    finish = uniform('finish')
  const blink = uniform('blink'),
    happy = uniform('happy'),
    mail = uniform('mail')
  const mv = new Matrix4(),
    n = new Matrix3(),
    tumble = new Matrix4()
  const spin = robot.parts.map((_, index) => Math.sin(index * 2.4))
  const half = Math.tan((16 * Math.PI) / 180)
  const projection = new Matrix4().makePerspective(-half, half, half, -half, 1, 30)
  const projectionLocation = uniform('projectionMatrix')
  const focalLength = projection.elements[0]
  let lastSpread = -1
  return {
    draw(dt: number, x: number, y: number) {
      robot.animate(dt, x, y)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.uniform1f(blink, robot.face.blink)
      gl.uniform1f(happy, robot.face.happy)
      gl.uniform1f(mail, robot.face.mail)
      const progress = scrollP.breakup
      const spread = Math.max(0, (progress - 0.14) / 0.86)
      const burst = 1 - (1 - spread) ** 2
      const crouch = progress < 0.14 ? Math.sin(Math.PI * progress / 0.14) : 0
      if (spread !== lastSpread) {
        // Widen the view as the pieces separate to keep them inside the canvas.
        projection.elements[0] = projection.elements[5] = focalLength / (1 + burst * 0.68)
        gl.uniformMatrix4fv(projectionLocation, false, projection.elements)
        lastSpread = spread
      }
      for (let index = 0; index < robot.parts.length; index++) {
        const part = robot.parts[index]
        const mesh = meshes[part.shape]
        mv.copy(part.node.matrixWorld)
        if (progress > 0) {
          const matrix = mv.elements
          const twist = spin[index]
          const side = matrix[12]
          const height = matrix[13]
          matrix[12] += burst * (side * 1.48 + twist * 0.62)
          matrix[13] += burst * (height * 0.95 + 0.72 + twist * 0.42) - 2.5 * spread ** 2 - crouch * 0.25
          matrix[14] += burst * (matrix[14] + twist * 0.6)
          mv.multiply(tumble.makeRotationZ(burst * (side + twist)))
        }
        mv.elements[14] -= 10
        gl.uniformMatrix4fv(model, false, mv.elements)
        gl.uniformMatrix3fv(normal, false, n.getNormalMatrix(mv).elements)
        gl.uniform1f(finish, part.finish)
        gl.bindVertexArray(mesh.vao)
        gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0)
      }
    },
    dispose() {
      gl.bindVertexArray(null)
      for (const mesh of meshes) gl.deleteVertexArray(mesh.vao)
      for (const buffer of buffers) gl.deleteBuffer(buffer)
      gl.useProgram(null)
      gl.deleteProgram(program)
    },
  }
}

export default function RoomScene() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current!
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' })
    if (!gl) return
    let renderer = createRenderer(gl)
    let frame = 0,
      last = 0,
      nextIdle = 0,
      activeUntil = 0,
      x = 0,
      y = 0,
      visible = false

    function tick(time: number) {
      frame = 0
      if (!visible || document.hidden || !renderer) return
      // Cap the gentle idle motion at 30 fps. Respond at display rate
      // during interaction, including the settling part of the motion.
      if (time < activeUntil || time >= nextIdle) {
        const interval = 1000 / 30
        nextIdle = time < activeUntil || time - nextIdle > interval ? time + interval : nextIdle + interval
        renderer.draw((time - last) / 1000, x, y)
        last = time
        if (!canvas.dataset.ready) canvas.dataset.ready = 'true'
      }
      frame = requestAnimationFrame(tick)
    }
    function resume() {
      if (!frame && visible && !document.hidden && renderer) frame = requestAnimationFrame(tick)
    }
    function wake() {
      activeUntil = performance.now() + 850
    }
    function move(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return
      x = event.clientX / window.innerWidth - 0.5
      y = event.clientY / window.innerHeight - 0.5
      wake()
    }
    const size = new ResizeObserver(([entry]) => {
      const pixels = Math.min(960, Math.round(entry.contentRect.width * Math.min(devicePixelRatio, 1.5)))
      if (pixels && canvas.width !== pixels) {
        canvas.width = canvas.height = pixels
        gl.viewport(0, 0, pixels, pixels)
        wake()
      }
    })
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      resume()
    })
    function lost(event: Event) {
      event.preventDefault()
      renderer = null
      delete canvas.dataset.ready
    }
    const restored = () => {
      renderer = createRenderer(gl)
      gl.viewport(0, 0, canvas.width, canvas.height)
      resume()
    }
    visibility.observe(canvas)
    size.observe(canvas)
    window.addEventListener('pointermove', move)
    window.addEventListener('scroll', wake, { passive: true })
    document.addEventListener('visibilitychange', resume)
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('webglcontextrestored', restored)
    return () => {
      size.disconnect()
      visibility.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', wake)
      document.removeEventListener('visibilitychange', resume)
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('webglcontextrestored', restored)
      renderer?.dispose()
    }
  }, [])
  return <canvas ref={ref} width={1} height={1} aria-hidden className="absolute inset-0 h-full w-full" />
}
