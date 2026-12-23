"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { cn } from "@/lib/utils";
import { prefersLiteMotion } from "@/lib/motionlite";

/**
 * A living sky drawn by the graphics card (WebGL), laid over the still sky
 * underneath it.
 *
 *   day  (hero):    the morning gradient, a softly breathing sun glow, faint
 *                   light rays and haze drifting across the upper sky.
 *   dawn (numbers): night to sunrise as `dawn` goes 0 → 1 (fed by the scroll
 *                   animation): twinkling stars fade, the horizon warms, mist.
 *
 * Kept light: it starts a moment after the page has loaded, draws at half the
 * screen resolution (a sky has no fine detail), and stops whenever it is off
 * screen or the tab is hidden. Light phones, "reduce motion" and browsers
 * without WebGL never start it, and simply keep the still sky below.
 */

const VERT = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() { v_uv = a_pos * 0.5 + 0.5; gl_Position = vec4(a_pos, 0.0, 1.0); }
`;

const FRAG = `
precision mediump float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_dawn;
uniform float u_mode;
varying vec2 v_uv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

void main() {
  vec2 uv = v_uv;
  float y = 1.0 - uv.y;
  float aspect = u_res.x / u_res.y;
  vec2 p = vec2((uv.x - 0.5) * aspect, uv.y);
  vec3 col;

  if (u_mode < 0.5) {
    // Morning: same stops as public/scene/sky.svg, so the hand-over is invisible.
    col = mix(vec3(0.549, 0.784, 0.918), vec3(0.749, 0.886, 0.953), smoothstep(0.0, 0.32, y));
    col = mix(col, vec3(0.918, 0.941, 0.902), smoothstep(0.32, 0.56, y));
    col = mix(col, vec3(0.984, 0.922, 0.816), smoothstep(0.56, 0.68, y));
    col = mix(col, vec3(0.976, 0.867, 0.698), smoothstep(0.68, 1.0, y));
    vec2 sun = vec2(0.0, 0.32);
    float d = length(p - sun);
    float breathe = 0.88 + 0.12 * sin(u_time * 0.5);
    col += vec3(1.0, 0.86, 0.62) * 0.42 * exp(-d * 3.0) * breathe;
    col = mix(col, vec3(1.0, 0.965, 0.88), smoothstep(0.085, 0.055, d));
    float ang = atan(p.y - sun.y, p.x - sun.x);
    float rays = fbm(vec2(ang * 4.0, u_time * 0.04));
    col += vec3(1.0, 0.92, 0.75) * 0.12 * smoothstep(0.5, 0.85, rays) * exp(-d * 1.4) * step(sun.y, p.y);
    float haze = fbm(vec2(p.x * 1.2 + u_time * 0.01, uv.y * 3.0 - u_time * 0.004));
    col = mix(col, vec3(1.0), smoothstep(0.58, 0.86, haze) * 0.32 * smoothstep(0.5, 0.95, uv.y));
  } else {
    vec3 night = mix(vec3(0.02, 0.059, 0.094), vec3(0.039, 0.106, 0.153), smoothstep(0.0, 0.5, y));
    night = mix(night, vec3(0.071, 0.188, 0.286), smoothstep(0.5, 1.0, y));
    vec3 dawn = mix(vec3(0.071, 0.188, 0.286), vec3(0.141, 0.341, 0.498), smoothstep(0.0, 0.34, y));
    dawn = mix(dawn, vec3(0.361, 0.525, 0.651), smoothstep(0.34, 0.56, y));
    dawn = mix(dawn, vec3(0.847, 0.584, 0.416), smoothstep(0.56, 0.76, y));
    dawn = mix(dawn, vec3(0.957, 0.635, 0.298), smoothstep(0.76, 0.88, y));
    dawn = mix(dawn, vec3(0.976, 0.773, 0.537), smoothstep(0.88, 1.0, y));
    col = mix(night, dawn, u_dawn);

    vec2 g = p * 70.0;
    vec2 id = floor(g);
    float h = hash(id);
    float star = step(0.982, h) * smoothstep(0.45, 0.0, length(fract(g) - 0.5));
    float twinkle = 0.55 + 0.45 * sin(u_time * (1.2 + h * 2.0) + h * 40.0);
    col += star * twinkle * (1.0 - u_dawn) * smoothstep(0.3, 0.65, uv.y);

    vec2 sun = vec2(0.0, 0.26 + 0.22 * u_dawn);
    float d = length(p - sun);
    col += vec3(1.0, 0.78, 0.5) * u_dawn * 0.55 * exp(-d * 2.2);
    float mist = fbm(vec2(p.x * 1.8 + u_time * 0.02, uv.y * 5.0));
    col += vec3(0.16, 0.12, 0.12) * u_dawn * smoothstep(0.5, 0.8, mist) * smoothstep(0.5, 0.22, uv.y);
  }

  col += (hash(gl_FragCoord.xy + fract(u_time)) - 0.5) / 255.0; // no colour banding
  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export function LiveSky({
  mode,
  dawn,
  className,
}: {
  mode: "day" | "dawn";
  /** Night (0) to sunrise (1); read every frame. Dawn mode only. */
  dawn?: RefObject<number>;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || prefersLiteMotion()) return;

    let stop = () => {};
    // A moment after load, so the first screen and its buttons come first.
    const startTimer = window.setTimeout(() => {
      const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
      if (!gl) return;
      const vs = compile(gl, gl.VERTEX_SHADER, VERT);
      const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
      const prog = gl.createProgram();
      if (!vs || !fs || !prog) return;
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, "a_pos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uRes = gl.getUniformLocation(prog, "u_res");
      const uTime = gl.getUniformLocation(prog, "u_time");
      const uDawn = gl.getUniformLocation(prog, "u_dawn");
      gl.uniform1f(gl.getUniformLocation(prog, "u_mode"), mode === "dawn" ? 1 : 0);

      const resize = () => {
        const scale = 0.5;
        const w = Math.max(1, Math.round(canvas.clientWidth * scale));
        const h = Math.max(1, Math.round(canvas.clientHeight * scale));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
        }
        gl.uniform2f(uRes, w, h);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);

      let frame = 0;
      let visible = false;
      const t0 = performance.now();
      const draw = () => {
        frame = 0;
        if (!visible || document.hidden) return;
        gl.uniform1f(uTime, (performance.now() - t0) / 1000);
        gl.uniform1f(uDawn, Math.min(1, Math.max(0, dawn?.current ?? 0)));
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        canvas.style.opacity = "1";
        frame = requestAnimationFrame(draw);
      };
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !frame) frame = requestAnimationFrame(draw);
      });
      io.observe(canvas);
      const onVis = () => {
        if (!document.hidden && visible && !frame) frame = requestAnimationFrame(draw);
      };
      document.addEventListener("visibilitychange", onVis);

      stop = () => {
        if (frame) cancelAnimationFrame(frame);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
    }, 1200);

    return () => {
      window.clearTimeout(startTimer);
      stop();
    };
  }, [mode, dawn]);

  return (
    <canvas
      ref={ref}
      className={cn("pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000", className)}
      aria-hidden="true"
    />
  );
}
