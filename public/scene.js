(() => {
  const { buildInstrument, paths, source, terminals } =
    window.MonaSyncInstrument;
  const describeSale = window.describeMonaSyncSale;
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

  const unit = (a) => a.map((v) => v / Math.hypot(...a));
  const cross3 = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const dot3 = (a, b) => a.reduce((n, v, i) => n + v * b[i], 0);
  const clamp = (v) => Math.max(0, Math.min(1, v));

  function screenTexture(gl) {
    const atlas = document.createElement("canvas");
    atlas.width = 512;
    atlas.height = 512;
    const ctx = atlas.getContext("2d");
    ctx.fillStyle = "#17201f";
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 2; i++) {
      const y = i * 0.35 * 512;
      ctx.fillStyle = "#303a37";
      ctx.fillRect(0, y, 512, 34);
      ctx.fillStyle = "#edbb70";
      ctx.font = "600 18px Arial";
      ctx.fillText("MONALISA PDV", 14, y + 24);
      ctx.fillStyle = "#eaece5";
      ctx.font = "600 25px Arial";
      ctx.fillText(i ? "Venda em caixa" : "Catálogo de produtos", 14, y + 66);
      for (let r = 0; r < 3; r++) {
        ctx.fillStyle = r === 1 ? "#3d443b" : "#29322e";
        ctx.fillRect(14, y + 78 + r * 22, 480, 18);
        ctx.fillStyle = "#bbc0af";
        ctx.fillRect(25, y + 85 + r * 22, 124 - r * 20, 3);
      }
      ctx.fillStyle = "#ebae5c";
      ctx.fillRect(345, y + 148, 145, 15);
    }
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(
      gl.TEXTURE_2D,
      gl.TEXTURE_MIN_FILTER,
      gl.LINEAR_MIPMAP_LINEAR,
    );
    return tex;
  }

  function instrumentRenderer(canvas) {
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
    if (!gl) return null;
    const vertexSource = `
    attribute vec3 pos,norm,base; attribute float material,part; attribute vec2 texcoord;
    uniform vec3 eye,right,up,forward,packet0,packet1,packet2; uniform vec2 lens; uniform float story,spin,shadowPass;
    varying vec3 P,N,C,S; varying float mat; varying vec2 uv;
    void main(){
      P=pos;N=norm;C=base;mat=material;uv=texcoord;
      if(part>1.5 && part<2.5){
        float c=cos(spin),s=sin(spin);P.xz=mat2(c,-s,s,c)*P.xz;N.xz=mat2(c,-s,s,c)*N.xz;
      }
      if(part>.5 && part<2.5)P.y+=(part>1.5?.41:.21)+sin(story*3.14159)*(part>1.5?.54:.32);
      if(part>2.5)P+=(part<3.5?packet0:(part<4.5?packet1:packet2));
      vec3 L=normalize(vec3(-.45,1.,.35)), X=normalize(cross(vec3(0,1,0),L)),Y=cross(L,X);
      S=vec3(dot(P,X)/6.8*.5+.5,dot(P,Y)/5.6*.5+.5,.5-dot(P,L)/15.);
      if(shadowPass>.5){gl_Position=vec4(S*2.-1.,1.);}else{
        vec3 q=P-eye;float w=dot(q,forward);
        gl_Position=vec4(dot(q,right)*lens.x,dot(q,up)*lens.y,w*1.0067-.20067,w);
      }
    }`;
    const fragmentSource = `
    precision highp float;varying vec3 P,N,C,S;varying vec2 uv;varying float mat;
    uniform vec3 eye,signals;uniform float shadowPass,hasShadow;uniform sampler2D plate,shadows;
    float shadow(vec2 offset){
      vec2 packedDepth=texture2D(shadows,S.xy+offset).rg;
      return step(dot(packedDepth,vec2(1.,1./255.))+.0025,S.z);
    }
    void main(){
      if(shadowPass>.5){float depth=gl_FragCoord.z;gl_FragColor=vec4(floor(depth*255.)/255.,fract(depth*255.),0.,1.);return;}
      vec3 n=normalize(N),v=normalize(eye-P),r=reflect(-v,n);
      float shade=0.;
      if(hasShadow>.5 && min(S.x,S.y)>0. && max(S.x,S.y)<1.)
        shade=.25*(shadow(vec2(-.0013,-.0013))+shadow(vec2(.0013,-.0013))+shadow(vec2(-.0013,.0013))+shadow(vec2(.0013,.0013)));
      if(mat<-.5){
        float grid=pow(max(abs(cos(P.x*3.14159*2.)),abs(cos(P.z*3.14159*2.))),290.);
        float glow=exp(-.16*dot(P.xz-vec2(.4,0.),P.xz-vec2(.4,0.)));
        float occlusion=exp(-2.5*length(max(abs(P.xz)-vec2(1.35,1.12),0.)));
        vec3 floorColor=mix(vec3(.085,.096,.099),vec3(.245,.224,.188),glow);
        floorColor+=vec3(.027)*grid;floorColor*=1.-.38*shade-.28*occlusion;
        gl_FragColor=vec4(floorColor,1.-smoothstep(3.6,7.7,length(P.xz)));return;
      }
      if(mat>1.5 && mat<2.5){gl_FragColor=vec4(texture2D(plate,uv).rgb*(1.-.24*shade),1.);return;}
      if(mat>2.5 && mat<5.5){
        float t=mat<3.5?signals.x:(mat<4.5?signals.y:signals.z);
        float beam=exp(-30.*abs(uv.x-t));
        gl_FragColor=vec4(mix(vec3(.53,.36,.16),vec3(1.,.84,.43),beam),1.);return;
      }
      float upper=smoothstep(-.35,.8,r.y);
      float strip=exp(-abs(dot(r,normalize(vec3(.62,.19,.72)))-.57)*22.);
      float box=pow(max(dot(r,normalize(vec3(-.53,.84,.26))),0.),13.);
      float side=pow(max(dot(r,normalize(vec3(.85,.17,-.54))),0.),8.);
      float fres=pow(1.-abs(dot(n,v)),3.);
      float diff=.33+.70*max(0.,dot(n,normalize(vec3(-.45,1.,.35))));
      vec3 color=C*(diff+.31*upper)+vec3(.85,.88,.86)*box*.61+vec3(.81,.55,.29)*side*.41+vec3(.72,.75,.72)*strip*.25+vec3(.32,.35,.36)*fres;
      if(mat>5.5)color=C*(.32+1.30*upper)+vec3(1.2,.87,.46)*box+vec3(.93,.62,.27)*strip+vec3(.62,.28,.08)*fres;
      if(mat>.5 && mat<1.5)color=vec3(.98,.70,.29);
      color*=1.-shade*.53;
      gl_FragColor=vec4(clamp(color,0.,1.),1.);
    }`;
    const prog = gl.createProgram();
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertexSource],
      [gl.FRAGMENT_SHADER, fragmentSource],
    ]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error(gl.getShaderInfoLog(shader));
        return null;
      }
      gl.attachShader(prog, shader);
      gl.deleteShader(shader);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    const mesh = buildInstrument(geometry()),
      stride = 13;
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, mesh, gl.STATIC_DRAW);
    for (const [name, size, offset] of [
      ["pos", 3, 0],
      ["norm", 3, 3],
      ["base", 3, 6],
      ["material", 1, 9],
      ["part", 1, 10],
      ["texcoord", 2, 11],
    ]) {
      const loc = gl.getAttribLocation(prog, name);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(
        loc,
        size,
        gl.FLOAT,
        false,
        stride * 4,
        offset * 4,
      );
    }
    const u = Object.fromEntries(
      [
        "eye",
        "right",
        "up",
        "forward",
        "lens",
        "story",
        "spin",
        "shadowPass",
        "hasShadow",
        "plate",
        "shadows",
        "signals",
        "packet0",
        "packet1",
        "packet2",
      ].map((n) => [n, gl.getUniformLocation(prog, n)]),
    );
    gl.activeTexture(gl.TEXTURE0);
    screenTexture(gl);
    gl.uniform1i(u.plate, 0);
    gl.uniform1i(u.shadows, 1);
    const depthSize = 768,
      shadowTexture = gl.createTexture(),
      framebuffer = gl.createFramebuffer();
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, shadowTexture);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      depthSize,
      depthSize,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      null,
    );
    for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, p, gl.NEAREST);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const rb = gl.createRenderbuffer();
    gl.bindRenderbuffer(gl.RENDERBUFFER, rb);
    gl.renderbufferStorage(
      gl.RENDERBUFFER,
      gl.DEPTH_COMPONENT16,
      depthSize,
      depthSize,
    );
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      shadowTexture,
      0,
    );
    gl.framebufferRenderbuffer(
      gl.FRAMEBUFFER,
      gl.DEPTH_ATTACHMENT,
      gl.RENDERBUFFER,
      rb,
    );
    const shadows =
      gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(
      gl.SRC_ALPHA,
      gl.ONE_MINUS_SRC_ALPHA,
      gl.ONE,
      gl.ONE_MINUS_SRC_ALPHA,
    );
    const fallbackTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, fallbackTex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([255, 255, 255, 255]),
    );
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
    const routes = paths.map((points) => {
      let length = 0;
      const stops = points.map((point, i) => {
        if (i)
          length += Math.hypot(
            point[0] - points[i - 1][0],
            point[1] - points[i - 1][1],
          );
        return length;
      });
      return (progress) => {
        if (progress < 0 || progress > 1) return [0, -6, 0];
        const target = progress * length,
          i = Math.max(
            1,
            stops.findIndex((stop) => stop >= target),
          );
        const ratio = (target - stops[i - 1]) / (stops[i] - stops[i - 1]);
        return [
          points[i - 1][0] + (points[i][0] - points[i - 1][0]) * ratio,
          0,
          points[i - 1][1] + (points[i][1] - points[i - 1][1]) * ratio,
        ];
      };
    });
    const drawMesh = () => gl.drawArrays(gl.TRIANGLES, 0, mesh.length / stride);
    return ({ progress, seconds, sale, tilt, signal }) => {
      const width = canvas.clientWidth,
        height = canvas.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(devicePixelRatio, width < 500 ? 1.25 : 1.5);
      if (
        canvas.width !== Math.round(width * dpr) ||
        canvas.height !== Math.round(height * dpr)
      ) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }
      const aspect = width / height,
        yaw = 0.39 + progress * 0.42 + tilt * 0.045 + (sale ? 0.09 : 0);
      const focus = [
        -0.15 + progress * 0.68,
        0.62 + progress * 0.28,
        progress * 0.2,
      ];
      const distance = (8.25 - progress * 0.95) * Math.max(1, 1.56 / aspect);
      const eye = [
        focus[0] + Math.sin(yaw) * distance,
        focus[1] + distance * (0.63 + 0.11 * Math.sin(progress * Math.PI)),
        focus[2] + Math.cos(yaw) * distance,
      ];
      const forward = unit(focus.map((v, i) => v - eye[i])),
        right = unit(cross3(forward, [0, 1, 0])),
        up = cross3(right, forward);
      // Reserve room for the labels as well as the physical footprints at every camera angle.
      let lens = 3.27;
      const horizontalLimit = Math.max(0.6, 1 - 88 / width);
      const verticalLimit = Math.max(0.6, 1 - 60 / height);
      for (const point of framingPoints) {
        const offset = point.map((value, axis) => value - eye[axis]);
        const depth = dot3(offset, forward);
        lens = Math.min(
          lens,
          (horizontalLimit * aspect * depth) /
            Math.max(0.001, Math.abs(dot3(offset, right))),
          (verticalLimit * depth) / Math.max(0.001, Math.abs(dot3(offset, up))),
        );
      }
      gl.uniform3fv(u.eye, eye);
      gl.uniform3fv(u.right, right);
      gl.uniform3fv(u.up, up);
      gl.uniform3fv(u.forward, forward);
      gl.uniform2f(u.lens, lens / aspect, lens);
      gl.uniform1f(u.spin, 0.34 + seconds * 0.2 + progress * 0.88);
      gl.uniform1f(u.story, progress);
      gl.uniform3fv(u.signals, signal);
      routes.forEach((route, i) =>
        gl.uniform3fv(u["packet" + i], route(signal[i])),
      );
      if (shadows) {
        gl.bindTexture(gl.TEXTURE_2D, fallbackTex);
        gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
        gl.viewport(0, 0, depthSize, depthSize);
        gl.clearColor(1, 1, 1, 1);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.uniform1f(u.shadowPass, 1);
        drawMesh();
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.bindTexture(gl.TEXTURE_2D, shadowTexture);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(u.shadowPass, 0);
      gl.uniform1f(u.hasShadow, +shadows);
      drawMesh();
      return (point) => {
        const q = point.map((v, i) => v - eye[i]),
          z = dot3(q, forward);
        return [
          ((1 + (dot3(q, right) * lens) / aspect / z) * width) / 2,
          ((1 - (dot3(q, up) * lens) / z) * height) / 2,
        ];
      };
    };
  }

  const track = document.querySelector(".hero-track");
  const stage = track.querySelector(".instrument");
  const canvas = stage.querySelector("canvas");
  const readout = track.querySelector(".flow-readout"),
    label = readout.querySelector("span");
  const selector = track.querySelector(".flow-selector"),
    modes = [...selector.querySelectorAll("button")];
  const next = track.querySelector(".flow-next"),
    pause = track.querySelector(".motion");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const pins = [...stage.querySelectorAll("[data-node]")];
  const anchors = [
    [source[0], 1.07, source[2]],
    [terminals[1][0], 0.09, terminals[1][2] + 0.64],
    [terminals[0][0], 1.16, terminals[0][2]],
    [0, 1.36, 1.36],
  ];
  const framingPoints = [
    ...anchors,
    [source[0] - 0.55, 0, source[2] + 0.55],
    ...terminals.flatMap(([x, , z]) => [
      [x - 0.7, 1, z],
      [x + 0.7, 0, z + 0.32],
    ]),
  ];
  const descriptions = [
    "Gestores envia os cadastros da loja.",
    "MonaSync prepara a distribuição aos pontos de venda.",
    "Os PDVs recebem a carga ou a replicação incremental.",
  ];
  let draw = null,
    unavailable = false,
    visible = false,
    paused = reduced.matches,
    last = 0,
    frame = 0,
    clock = 0,
    saleTime = 0,
    mode = "catalog",
    position = 0,
    goal = 0,
    pointer = 0,
    tilt = 0,
    manual = false,
    previousScroll = scrollY;
  function textState() {
    const chapter = Math.min(2, Math.floor(goal * 3));
    const state = describeSale(reduced.matches ? Infinity : saleTime);
    const text = mode === "sale" ? state.text : descriptions[chapter];
    if (label.textContent !== text) label.textContent = text;
    stage.dataset.focus =
      mode === "sale" ? "terminals" : ["source", "core", "terminals"][chapter];
    readout.toggleAttribute(
      "data-received",
      mode === "sale" && state.stage === "received",
    );
    readout.dataset.phase = mode === "sale" ? state.stage : String(chapter);
    const action =
      mode === "sale"
        ? "Repetir venda ↻"
        : chapter === 2
          ? "Voltar à origem ↺"
          : "Próxima etapa →";
    if (next.textContent !== action) next.textContent = action;
  }
  function render() {
    if (!draw) return;
    const wave = (clock * 0.42) % 1.8;
    const chapter = Math.min(2, Math.floor(position * 3));
    const signal =
      mode === "sale"
        ? [-2, -2, describeSale(saleTime).packet]
        : [
            chapter === 0 ? wave : chapter === 1 ? wave * 1.5 : -2,
            chapter === 2 ? wave : chapter === 1 ? wave * 1.5 - 1 : -2,
            chapter === 2 ? wave - 0.1 : chapter === 1 ? wave * 1.5 - 1 : -2,
          ];
    const project = draw({
      progress: position,
      seconds: clock,
      tilt,
      sale: mode === "sale",
      signal,
    });
    if (!project) return;
    for (let i = 0; i < pins.length; i++) {
      const anchor = anchors[i];
      const point =
        pins[i].dataset.node === "core"
          ? [
              anchor[0],
              anchor[1] + 0.32 * Math.sin(position * Math.PI),
              anchor[2],
            ]
          : anchor;
      const [x, y] = project(point);
      // Place live browser text on whole CSS pixels without transforming its glyphs.
      pins[i].style.setProperty("--live-x", Math.round(x) + "px");
      pins[i].style.setProperty("--live-y", Math.round(y) + "px");
    }
    canvas.classList.add("ready");
  }
  function tick(now) {
    frame = 0;
    if (reduced.matches) {
      paused = true;
      canvas.classList.remove("ready");
      sync();
      return;
    }
    if (!visible || paused || document.hidden) return;
    const delta = last ? (now - last) / 1000 : 1 / 30;
    if (delta >= 1 / 30) {
      clock += Math.min(delta, 0.08);
      saleTime += Math.min(delta, 0.08);
      last = now;
      position += (goal - position) * 0.14;
      tilt += (pointer - tilt) * 0.08;
      render();
      textState();
    }
    if (draw || (mode === "sale" && describeSale(saleTime).stage !== "received"))
      frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (visible && !reduced.matches && !unavailable && !draw) {
      try {
        draw = instrumentRenderer(canvas);
      } catch (error) {
        console.warn("Cena 3D indisponível.", error);
      }
      unavailable = !draw;
    }
    pause.hidden = reduced.matches || (!draw && mode !== "sale");
    pause.dataset.paused = String(paused);
    pause.setAttribute(
      "aria-label",
      paused ? "Reproduzir a cena" : "Pausar a cena",
    );
    textState();
    if (visible && !paused && !reduced.matches && !document.hidden)
      frame = requestAnimationFrame(tick);
  }
  function scrollState() {
    const delta = Math.abs(scrollY - previousScroll);
    if (delta > 1) manual = false;
    previousScroll = scrollY;
    if (!visible || manual || paused || reduced.matches || mode === "sale")
      return;
    const bounds = track.getBoundingClientRect(),
      distance = track.offsetHeight - track.querySelector(".hero").offsetHeight;
    if (distance > 2) goal = clamp(-bounds.top / distance);
    else {
      const box = stage.getBoundingClientRect();
      goal = clamp((innerHeight * 0.57 - box.top) / Math.max(1, box.height));
    }
    textState();
  }
  function select(modeName) {
    mode = modeName;
    saleTime = 0;
    for (const b of modes)
      b.setAttribute("aria-pressed", String(b.dataset.mode === mode));
    if (mode === "sale") {
      goal = 0.57;
      manual = true;
    } else {
      manual = false;
      goal = 0;
      scrollState();
    }
    sync();
  }
  modes.forEach((b) =>
    b.addEventListener("click", () => select(b.dataset.mode)),
  );
  next.addEventListener("click", () => {
    if (mode === "sale") {
      saleTime = 0;
      if (!reduced.matches) paused = false;
    } else {
      manual = true;
      goal = [0.48, 0.96, 0][Math.min(2, Math.floor(goal * 3))];
    }
    sync();
  });
  pause.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest(".sale-jump")) select("sale");
  });
  selector.hidden = false;
  next.hidden = false;
  track.classList.add("is-interactive");
  stage.addEventListener("pointermove", (e) => {
    if (e.pointerType === "mouse") {
      const r = stage.getBoundingClientRect();
      pointer = (2 * (e.clientX - r.left)) / r.width - 1;
    }
  });
  stage.addEventListener("pointerleave", () => {
    pointer = 0;
  });
  addEventListener("scroll", scrollState, { passive: true });
  addEventListener("resize", () => {
    scrollState();
    if (paused && draw && visible && !reduced.matches) render();
  });
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", () => {
    paused = reduced.matches;
    if (paused) canvas.classList.remove("ready");
    sync();
  });
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    unavailable = true;
    draw = null;
    canvas.classList.remove("ready");
    sync();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    unavailable = false;
    sync();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    scrollState();
    sync();
  }).observe(stage);
})();
