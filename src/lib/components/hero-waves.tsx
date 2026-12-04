"use client"

import { useEffect, useRef } from "react"

const vertex = `
  attribute vec2 position;
  void main() { gl_Position = vec4(position, 0.0, 1.0); }
`

const fragment = `
  precision mediump float;
  uniform vec2 resolution;
  uniform float time;
  void main() {
    vec2 uv = gl_FragCoord.xy / resolution;
    float x = uv.x;
    float y = uv.y;
    float wave = y + 0.10 * sin(x * 5.0 + time * 0.25) + 0.045 * sin(x * 11.0 - time * 0.18);
    float line = pow(1.0 - abs(sin(wave * 32.0)), 18.0);
    float soft = 0.5 + 0.5 * sin(wave * 8.0 + time * 0.12);
    float fade = smoothstep(0.05, 0.7, x);
    vec3 color = mix(vec3(0.42, 0.28, 0.64), vec3(0.87, 0.72, 0.47), line * 0.4);
    float alpha = fade * (0.12 + soft * 0.10 + line * 0.24);
    gl_FragColor = vec4(color, alpha);
  }
`

export default function HeroWaves() {
  const canvas = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const element = canvas.current
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!element || reduce.matches) return
    const gl = element.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false, powerPreference: "low-power" })
    if (!gl) return

    function shader(type: number, source: string) {
      const result = gl!.createShader(type)
      if (!result) return null
      gl!.shaderSource(result, source)
      gl!.compileShader(result)
      if (!gl!.getShaderParameter(result, gl!.COMPILE_STATUS)) {
        gl!.deleteShader(result)
        return null
      }
      return result
    }

    const vs = shader(gl.VERTEX_SHADER, vertex)
    const fs = shader(gl.FRAGMENT_SHADER, fragment)
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs)
      if (fs) gl.deleteShader(fs)
      return
    }
    const program = gl.createProgram()
    const buffer = gl.createBuffer()
    if (!program || !buffer) {
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      if (program) gl.deleteProgram(program)
      if (buffer) gl.deleteBuffer(buffer)
      return
    }
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
      return
    }
    gl.useProgram(program)
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const position = gl.getAttribLocation(program, "position")
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    const resolution = gl.getUniformLocation(program, "resolution")
    const time = gl.getUniformLocation(program, "time")
    let frame = 0
    let visible = true
    let start = performance.now()

    function draw(now: number) {
      if (!visible || document.hidden || reduce.matches || !gl || !element) return
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5)
      const width = Math.max(1, Math.round(element.clientWidth * ratio))
      const height = Math.max(1, Math.round(element.clientHeight * ratio))
      if (element.width !== width || element.height !== height) {
        element.width = width
        element.height = height
        gl.viewport(0, 0, width, height)
      }
      gl.uniform2f(resolution, width, height)
      gl.uniform1f(time, (now - start) / 1000)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      frame = requestAnimationFrame(draw)
    }
    function update() {
      cancelAnimationFrame(frame)
      if (visible && !document.hidden && !reduce.matches) {
        start = performance.now()
        frame = requestAnimationFrame(draw)
      } else if (reduce.matches && gl) {
        gl.clear(gl.COLOR_BUFFER_BIT)
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(element)
    document.addEventListener("visibilitychange", update)
    reduce.addEventListener("change", update)
    update()
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", update)
      reduce.removeEventListener("change", update)
      cancelAnimationFrame(frame)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return <canvas ref={canvas} aria-hidden="true" className="hero-waves" />
}
