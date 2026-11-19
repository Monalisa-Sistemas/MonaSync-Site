// Two beveled arrows move around a shared replication cycle.
(() => {
  const stage = document.querySelector(".sculpture");
  const canvas = stage.querySelector("canvas");
  const hero = stage.closest(".hero");
  const button = stage.querySelector(".motion");
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = preference.matches;
  let renderer,
    frame,
    last = 0,
    time = 0,
    visible = false,
    scrollProgress = 0,
    scrollDirty = true,
    target = 0,
    tilt = 0;

  function geometry() {
    const vertices = [],
      normals = [],
      indices = [];
    const steps = 46,
      radius = 1.56,
      halfWidth = 0.29;
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1];
    const unit = ([x, y]) => {
      const length = Math.hypot(x, y);
      return [x / length, y / length];
    };
    const circle = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
    function vertex(x, y, z, nx, ny, nz) {
      vertices.push(x, y, z);
      normals.push(nx, ny, nz);
      return vertices.length / 3 - 1;
    }
    for (let arrow = 0; arrow < 2; arrow++) {
      const start = arrow * Math.PI + 0.22,
        sweep = 2.22,
        end = start + sweep;
      const outline = [];
      for (let i = 0; i <= steps; i++)
        outline.push(circle(radius + halfWidth, start + (sweep * i) / steps));
      const headOuter = outline.push(circle(radius + 0.59, end)) - 1;
      const tip = outline.push(circle(radius + 0.04, end + 0.51)) - 1;
      const headInner = outline.push(circle(radius - 0.59, end)) - 1;
      const innerStart = outline.length;
      for (let i = steps; i >= 0; i--)
        outline.push(circle(radius - halfWidth, start + (sweep * i) / steps));
      const count = outline.length;
      const edges = outline.map((p, i) => {
        const q = outline[(i + 1) % count];
        return unit([q[1] - p[1], p[0] - q[0]]);
      });
      const corners = edges.map((next, i) => {
        const prev = edges[(i + count - 1) % count];
        const avg = unit([prev[0] + next[0], prev[1] + next[1]]);
        const miter = Math.max(0.28, dot(avg, next));
        return [avg[0] / miter, avg[1] / miter];
      });
      function surface(p) {
        // A shallow twist gives the brushed face a changing studio reflection.
        return 0.13 * Math.sin(Math.atan2(p[1], p[0]) * 2 + 0.3);
      }
      function topNormal([x, y]) {
        const derivative =
          (0.26 * Math.cos(Math.atan2(y, x) * 2 + 0.3)) / (x * x + y * y);
        return [derivative * y, -derivative * x, 1];
      }
      const profile = [
        [-0.052, -0.18, 0, -1],
        [-0.015, -0.167, 0.55, -0.82],
        [0, -0.14, 1, 0],
        [0, 0.105, 1, 0],
        [-0.014, 0.137, 0.83, 0.55],
        [-0.038, 0.161, 0.45, 0.89],
        [-0.068, 0.168, 0, 1],
      ];
      const rings = profile.map(([offset, height, horiz, vert]) =>
        outline.map((p, i) => {
          const [mx, my] = corners[i],
            edge = unit([mx, my]),
            top = topNormal(p);
          return vertex(
            p[0] + offset * mx,
            p[1] + offset * my,
            surface(p) + height,
            edge[0] * horiz + top[0] * vert,
            edge[1] * horiz + top[1] * vert,
            vert,
          );
        }),
      );
      for (let k = 1; k < rings.length; k++)
        for (let i = 0; i < count; i++) {
          const j = (i + 1) % count;
          indices.push(
            rings[k - 1][i],
            rings[k - 1][j],
            rings[k][j],
            rings[k - 1][i],
            rings[k][j],
            rings[k][i],
          );
        }
      for (const face of [rings[0], rings[rings.length - 1]]) {
        for (let i = 0; i < steps; i++) {
          const j = count - i - 1;
          indices.push(
            face[i],
            face[i + 1],
            face[j],
            face[i + 1],
            face[j - 1],
            face[j],
          );
        }
        for (const [a, b] of [
          [headOuter, steps],
          [steps, innerStart],
          [innerStart, headInner],
        ]) {
          indices.push(face[a], face[b], face[tip]);
        }
      }
    }
    return {
      vertices: new Float32Array(vertices),
      normals: new Float32Array(normals),
      indices: new Uint16Array(indices),
    };
  }

  function createRenderer() {
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    if (!gl) return;
    const vert = `
      attribute vec3 position, normal;
      uniform vec3 angles;
      uniform vec2 viewScale;
      varying vec3 n, pos, localPosition;
      mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
      mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
      mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
      void main(){
        mat3 m=ry(angles.y)*rx(angles.x)*rz(angles.z);
        pos=m*position; n=m*normal; localPosition=position;
        float w=7.8-pos.z;
        gl_Position=vec4(pos.xy*viewScale+vec2(0.,0.24), w-2.0, w);
      }`;
    const frag = `
      precision mediump float;
      varying vec3 n,pos,localPosition;
      float light(vec3 r,vec3 d,float p){return pow(max(dot(r,normalize(d)),0.0),p);}
      void main(){
        vec3 N=normalize(n), V=normalize(vec3(0.,0.,7.8)-pos), R=reflect(-V,N);
        float rim=pow(1.0-max(dot(V,N),0.),3.);
        float top=smoothstep(-0.20,0.82,R.y);
        vec3 metal=mix(vec3(0.12,0.045,0.015),vec3(0.79,0.39,0.095),top);
        metal+=vec3(1.0,0.68,0.28)*light(R,vec3(-.6,1.,.45),5.0);
        metal+=vec3(2.4,2.0,1.42)*light(R,vec3(-.62,.78,.35),32.);
        metal+=vec3(.82,.44,.16)*light(R,vec3(.85,-.3,.55),12.);
        float strip=exp(-abs(dot(R,normalize(vec3(.62,.20,.76)))-.64)*14.);
        metal+=vec3(1.35,.90,.42)*strip;
        metal+=vec3(.37,.17,.043)*rim;
        metal+=vec3(.26,.135,.037)*max(N.z,0.0)*(1.1+pos.x*.26);
        float brushed = 0.984 + 0.016*sin(length(localPosition.xy)*145.0);
        metal*=brushed*(.82+.18*smoothstep(-1.,1.,pos.z));
        gl_FragColor=vec4(1.0-exp(-1.36*metal),1.);
      }`;
    const prog = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vert],
      [gl.FRAGMENT_SHADER, frag],
    ]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return;
      gl.attachShader(prog, shader);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    const mesh = geometry();
    for (const [name, values] of [
      ["position", mesh.vertices],
      ["normal", mesh.normals],
    ]) {
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, values, gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, 0, 0);
    }
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
    const angles = gl.getUniformLocation(prog, "angles"),
      scale = gl.getUniformLocation(prog, "viewScale");
    gl.enable(gl.DEPTH_TEST);
    return () => {
      const dpr = Math.min(devicePixelRatio, 1.5),
        w = Math.round(canvas.clientWidth * dpr),
        h = Math.round(canvas.clientHeight * dpr);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform2f(scale, 3.08 * Math.min(1, h / w), 3.08 * Math.min(1, w / h));
      gl.uniform3f(
        angles,
        -0.49 - scrollProgress * 0.48 + 0.04 * Math.sin(time * 0.2),
        -0.25 + tilt,
        0.36 + time * 0.29 + scrollProgress * 1.05,
      );
      gl.drawElements(gl.TRIANGLES, mesh.indices.length, gl.UNSIGNED_SHORT, 0);
    };
  }
  function draw(now) {
    frame = 0;
    if (!visible || document.hidden || paused || !renderer) return;
    if (!last || now - last >= 1000 / 30) {
      if (scrollDirty) readScroll();
      time += last ? Math.min((now - last) / 1000, 0.08) : 0;
      last = now;
      tilt += (target - tilt) * 0.08;
      renderer();
      canvas.classList.add("ready");
    }
    frame = requestAnimationFrame(draw);
  }
  function readScroll() {
    if (!visible || paused || document.hidden || preference.matches) return;
    scrollDirty = false;
    const bounds = hero.getBoundingClientRect();
    scrollProgress = Math.max(0, Math.min(1, -bounds.top / bounds.height));
    hero.style.setProperty("--floor-scale", String(1 + scrollProgress * 0.055));
    hero.style.setProperty("--arrow-descent", scrollProgress * 100 + "px");
    hero.style.setProperty(
      "--reflection-scale",
      String(1 + scrollProgress * 0.6),
    );
    hero.style.setProperty(
      "--reflection-opacity",
      String(0.35 + scrollProgress * 0.4),
    );
  }
  function refresh() {
    cancelAnimationFrame(frame);
    stage.dispatchEvent(new CustomEvent("scenepause", { detail: paused }));
    last = 0;
    if (visible && !document.hidden && !paused && !renderer)
      renderer = createRenderer();
    if (visible && !paused && !renderer) {
      button.hidden = true;
      return;
    }
    button.setAttribute(
      "aria-label",
      paused
        ? "Reproduzir animações da abertura"
        : "Pausar animações da abertura",
    );
    button.title = button.getAttribute("aria-label");
    button.dataset.paused = String(paused);
    readScroll();
    if (visible && !document.hidden && !paused)
      frame = requestAnimationFrame(draw);
  }
  button.hidden = false;
  button.addEventListener("click", () => {
    paused = !paused;
    refresh();
  });
  preference.addEventListener("change", () => {
    paused = preference.matches;
    if (paused) {
      scrollProgress = 0;
      for (const property of [
        "--floor-scale",
        "--arrow-descent",
        "--reflection-scale",
        "--reflection-opacity",
      ])
        hero.style.removeProperty(property);
      canvas.classList.remove("ready");
    }
    refresh();
  });
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse")
      target =
        ((e.clientX - stage.getBoundingClientRect().left) / stage.clientWidth) *
          0.25 -
        0.125;
  });
  stage.addEventListener("pointerleave", () => {
    target = 0;
  });
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    cancelAnimationFrame(frame);
    canvas.classList.remove("ready");
    button.hidden = true;
    renderer = null;
    paused = true;
  });
  canvas.addEventListener("webglcontextrestored", () => {
    button.hidden = false;
    paused = preference.matches;
    refresh();
  });
  document.addEventListener("visibilitychange", refresh);
  function markScrollDirty() {
    scrollDirty = true;
  }
  window.addEventListener("scroll", markScrollDirty, { passive: true });
  window.addEventListener("resize", markScrollDirty, { passive: true });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(stage);
})();
