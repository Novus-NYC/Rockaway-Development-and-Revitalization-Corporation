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
  uniform vec2 pointer;
  uniform float pointerStrength;
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
    float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
    float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
    float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
      value += amplitude * noise(p);
      p = mat2(1.6, 1.2, -1.2, 1.6) * p;
      amplitude *= 0.5;
    }
    return value;
  }
  void main() {
    vec2 uv = gl_FragCoord.xy / resolution;
    vec2 aspect = vec2(resolution.x / resolution.y, 1.0);
    vec2 p = (uv - 0.5) * aspect * 1.45;
    float t = time * 0.12;
    vec2 offset = (uv - pointer) * aspect;
    float influence = exp(-dot(offset, offset) * 8.0) * pointerStrength;
    p += vec2(-offset.y, offset.x) * influence * 1.5;
    vec2 flow = vec2(
      fbm(p + vec2(t * 0.55, -t * 0.32)),
      fbm(p + vec2(5.2, 1.3) + vec2(-t * 0.38, t * 0.46))
    );
    vec2 swirl = vec2(
      fbm(p + 2.3 * flow + vec2(1.7, 9.2) - t * 0.25),
      fbm(p + 2.3 * flow + vec2(8.3, 2.8) + t * 0.3)
    );
    float ink = fbm(p * 1.15 + 2.8 * swirl + vec2(t * 0.18, -t * 0.22));
    float cloud = smoothstep(0.3, 0.67, ink);
    float eddies = smoothstep(0.40, 0.78, sin((ink + swirl.x * 0.24) * 13.0) * 0.5 + 0.5);
    float highlight = smoothstep(0.51, 0.69, ink);
    vec3 color = mix(vec3(0.22, 0.10, 0.41), vec3(0.62, 0.43, 0.76), cloud);
    color = mix(color, vec3(0.80, 0.62, 0.57), highlight * 0.28);
    color += vec3(0.12, 0.08, 0.18) * eddies;
    float alpha = 0.22 + cloud * 0.32 + eddies * 0.08;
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
    const pointer = gl.getUniformLocation(program, "pointer")
    const pointerStrength = gl.getUniformLocation(program, "pointerStrength")
    let frame = 0
    let visible = true
    let start = performance.now()
    let pointerX = 0.5
    let pointerY = 0.5
    let strength = 0
    const hero = element.parentElement

    function move(event: PointerEvent) {
      if (!element) return
      const bounds = element.getBoundingClientRect()
      pointerX = (event.clientX - bounds.left) / bounds.width
      pointerY = 1 - (event.clientY - bounds.top) / bounds.height
      strength = 1
    }

    function draw(now: number) {
      if (!visible || document.hidden || reduce.matches || !gl || !element) return
      const ratio = Math.min(window.devicePixelRatio || 1, 1)
      const width = Math.max(1, Math.round(element.clientWidth * ratio))
      const height = Math.max(1, Math.round(element.clientHeight * ratio))
      if (element.width !== width || element.height !== height) {
        element.width = width
        element.height = height
        gl.viewport(0, 0, width, height)
      }
      gl.uniform2f(resolution, width, height)
      gl.uniform1f(time, (now - start) / 1000)
      gl.uniform2f(pointer, pointerX, pointerY)
      gl.uniform1f(pointerStrength, strength)
      strength *= 0.97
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
    hero?.addEventListener("pointermove", move)
    update()
    return () => {
      observer.disconnect()
      document.removeEventListener("visibilitychange", update)
      reduce.removeEventListener("change", update)
      hero?.removeEventListener("pointermove", move)
      cancelAnimationFrame(frame)
      gl.deleteBuffer(buffer)
      gl.deleteProgram(program)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [])

  return <canvas ref={canvas} aria-hidden="true" className="hero-waves" />
}
