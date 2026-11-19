(() => {
  // Geometry is batched once. Part numbers let the camera, lid and signals move independently.
  const source = [-3.15, 0, 1.1];
  const terminals = [
    [2.02, 0, -2.85],
    [2.97, 0, 1.55],
  ];
  const paths = [
    [
      [-3.15, 1.1],
      [-2.49, 1.1],
      [-2.13, 1.46],
      [-1.17, 1.46],
      [-0.94, 1.23],
    ],
    [
      [0.75, -1.18],
      [0.75, -1.87],
      [1.28, -2.4],
      [2.02, -2.4],
      [2.02, -2.85],
    ],
    [
      [1.3, 0.58],
      [1.84, 0.58],
      [2.26, 1],
      [2.97, 1],
      [2.97, 1.55],
    ],
  ];
  const normalize = (v) => {
    const l = Math.hypot(...v) || 1;
    return v.map((x) => x / l);
  };
  const sub = (a, b) => a.map((v, i) => v - b[i]);
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  function buildInstrument(arrows) {
    const data = [];
    const graphite = [0.19, 0.21, 0.215],
      carbon = [0.08, 0.095, 0.1],
      alloy = [0.38, 0.4, 0.4],
      brass = [0.83, 0.51, 0.2],
      light = [1, 0.65, 0.23],
      glass = [0.13, 0.22, 0.21];
    let part = 0;
    function vertex(p, n, color, kind = 0, u = 0, v = 0) {
      data.push(...p, ...n, ...color, kind, part, u, v);
    }
    function quad(a, b, c, d, color, kind = 0, uv = [0, 0, 1, 1]) {
      const normal = normalize(cross(sub(b, a), sub(c, a)));
      const tex = [
        [uv[0], uv[1]],
        [uv[2], uv[1]],
        [uv[2], uv[3]],
        [uv[0], uv[3]],
      ];
      for (const i of [0, 1, 2, 0, 2, 3])
        vertex([a, b, c, d][i], normal, color, kind, ...tex[i]);
    }
    // Rounded rectangular profile with three bevel rings and a horizontal top.
    function slab(x, y, z, w, h, d, r, color, kind = 0) {
      const bevel = Math.min(h * 0.23, r * 0.39, 0.065),
        rings = [];
      for (const [inset, level, angle] of [
        [bevel, 0, -0.8],
        [0, bevel, 0],
        [0, h - bevel, 0],
        [bevel, h, 0.86],
      ]) {
        const ring = [];
        for (let corner = 0; corner < 4; corner++) {
          const signs = [
            [1, 1],
            [-1, 1],
            [-1, -1],
            [1, -1],
          ][corner];
          for (let j = 0; j <= 5; j++) {
            const a = ((corner + j / 5) * Math.PI) / 2,
              rad = Math.max(0.001, r - inset);
            ring.push({
              p: [
                x + signs[0] * (w / 2 - r) + rad * Math.cos(a),
                y + level,
                z + signs[1] * (d / 2 - r) + rad * Math.sin(a),
              ],
              n: normalize([Math.cos(a), angle, Math.sin(a)]),
            });
          }
        }
        rings.push(ring);
      }
      for (let k = 1; k < rings.length; k++) {
        const lo = rings[k - 1],
          hi = rings[k];
        for (let j = 0; j < lo.length; j++) {
          const n = (j + 1) % lo.length;
          for (const v of [lo[j], hi[j], hi[n], lo[j], hi[n], lo[n]])
            vertex(v.p, v.n, color, kind);
        }
      }
      const top = rings.at(-1);
      for (let j = 0; j < top.length; j++)
        for (const p of [[x, y + h, z], top[(j + 1) % top.length].p, top[j].p])
          vertex(p, [0, 1, 0], color, kind);
    }
    function cylinder(x, y, z, r, h, color, kind = 0, count = 44) {
      for (let i = 0; i < count; i++) {
        const a = (2 * Math.PI * i) / count,
          b = (2 * Math.PI * (i + 1)) / count;
        const ca = Math.cos(a),
          sa = Math.sin(a),
          cb = Math.cos(b),
          sb = Math.sin(b);
        const low = [x + r * ca, y, z + r * sa],
          high = [low[0], y + h, low[2]],
          lo2 = [x + r * cb, y, z + r * sb],
          hi2 = [lo2[0], y + h, lo2[2]];
        for (const [p, n] of [
          [low, [ca, 0, sa]],
          [high, [ca, 0, sa]],
          [hi2, [cb, 0, sb]],
          [low, [ca, 0, sa]],
          [hi2, [cb, 0, sb]],
          [lo2, [cb, 0, sb]],
        ])
          vertex(p, n, color, kind);
        for (const p of [[x, y + h, z], hi2, high])
          vertex(p, [0, 1, 0], color, kind);
      }
    }
    function route(points, width, color, kind, y = 0.012) {
      let length = 0;
      const total = points
        .slice(1)
        .reduce(
          (sum, p, i) =>
            sum + Math.hypot(p[0] - points[i][0], p[1] - points[i][1]),
          0,
        );
      for (let i = 1; i < points.length; i++) {
        const [x, z] = points[i - 1],
          [x2, z2] = points[i],
          dx = x2 - x,
          dz = z2 - z,
          span = Math.hypot(dx, dz);
        const nx = ((-dz / span) * width) / 2,
          nz = ((dx / span) * width) / 2;
        quad(
          [x + nx, y, z + nz],
          [x2 + nx, y, z2 + nz],
          [x2 - nx, y, z2 - nz],
          [x - nx, y, z - nz],
          color,
          kind,
          [length / total, 0, (length + span) / total, 1],
        );
        length += span;
      }
    }
    quad(
      [-18, -0.035, -18],
      [-18, -0.035, 18],
      [18, -0.035, 18],
      [18, -0.035, -18],
      carbon,
      -1,
    );
    // Parallel etched conductors share the actual board coordinate system.
    paths.forEach((points, i) => {
      for (const offset of [-0.12, -0.065, 0.065, 0.12])
        route(
          points.map(([x, z]) => [x, z + offset]),
          0.012,
          [0.29, 0.26, 0.19],
          0,
        );
      route(points, 0.07, [0.73, 0.46, 0.16], 3 + i, 0.022);
    });
    for (let i = 0; i < 14; i++) {
      const x = (i - 6) * 0.27;
      route(
        [
          [x, 0.93],
          [x, 1.43],
          [x - 0.62, 2.05],
          [x - 0.62, 2.43 + (i % 4) * 0.18],
        ],
        0.012,
        [0.21, 0.22, 0.195],
        0,
      );
      cylinder(
        x - 0.62,
        0.001,
        2.43 + (i % 4) * 0.18,
        0.035,
        0.01,
        [0.33, 0.3, 0.23],
        0,
        10,
      );
    }
    // Main carrier and perimeter contacts.
    slab(0, 0.02, 0, 3.18, 0.14, 2.92, 0.17, carbon);
    slab(0, 0.16, 0, 3.08, 0.1, 2.82, 0.15, alloy);
    for (let i = -8; i <= 8; i++)
      for (const side of [-1, 1]) {
        slab(i * 0.152, 0.2, side * 1.37, 0.073, 0.11, 0.14, 0.018, brass);
        slab(side * 1.48, 0.2, i * 0.14, 0.15, 0.11, 0.064, 0.018, brass);
      }
    slab(0, 0.3, 0, 2.96, 0.25, 2.7, 0.12, graphite);
    for (let i = 0; i < 5; i++)
      slab(
        0,
        0.53 + i * 0.072,
        0,
        3.04,
        0.036,
        2.78,
        0.11,
        i === 4 ? alloy : carbon,
      );
    slab(0, 0.89, 0, 2.79, 0.11, 2.54, 0.11, glass);
    for (let i = -5; i <= 5; i++)
      slab(i * 0.195, 0.91, 1.29, 0.105, 0.034, 0.04, 0.01, light, 1);
    part = 1;
    slab(0, 1.02, 0, 2.91, 0.065, 2.66, 0.13, brass);
    slab(0, 1.085, 0, 2.89, 0.19, 2.64, 0.14, graphite);
    slab(0, 1.275, 0, 2.55, 0.025, 2.3, 0.17, carbon);
    for (const x of [-1.23, 1.23])
      for (const z of [-1.08, 1.08]) {
        cylinder(x, 1.269, z, 0.055, 0.017, alloy, 0, 18);
        slab(x, 1.286, z, 0.064, 0.004, 0.012, 0.005, carbon);
      }
    part = 2;
    for (const index of arrows.indices) {
      const i = index * 3,
        p = arrows.vertices,
        n = arrows.normals;
      vertex(
        [p[i] * 0.5, 1.54 + p[i + 2] * 0.46, -p[i + 1] * 0.5],
        [n[i], n[i + 2], -n[i + 1]],
        brass,
        6,
      );
    }
    part = 0;
    const [sx, , sz] = source;
    slab(sx, 0.02, sz, 1.44, 0.13, 1.44, 0.15, carbon);
    for (let i = 0; i < 3; i++) {
      const y = 0.15 + i * 0.25;
      cylinder(sx, y, sz, 0.61, 0.2, graphite);
      cylinder(sx, y + 0.17, sz, 0.62, 0.045, i === 2 ? alloy : brass);
      cylinder(sx, y + 0.215, sz, 0.54, 0.028, carbon);
    }
    cylinder(sx, 0.9, sz, 0.49, 0.023, graphite);
    for (let i = -2; i <= 2; i++)
      slab(
        sx + i * 0.095,
        0.924,
        sz,
        0.055,
        0.008,
        0.27 - Math.abs(i) * 0.043,
        0.01,
        brass,
      );
    terminals.forEach(([x, , z], i) => {
      const y = 0.0;
      slab(x, y + 0.02, z, 1.36, 0.11, 0.94, 0.09, carbon);
      slab(x, y + 0.13, z, 1.24, 0.075, 0.82, 0.09, alloy);
      slab(x, y + 0.19, z - 0.19, 0.27, 0.36, 0.18, 0.04, graphite);
      // Front glass and bezel share one inclined plane; the back remains solid.
      const w = 1.31,
        top = 0.99,
        bottom = 0.28,
        back = z - 0.12,
        front = z + 0.12;
      const a = [x - w / 2, top, back],
        b = [x + w / 2, top, back],
        c = [x + w / 2, bottom, front],
        d = [x - w / 2, bottom, front];
      quad(a, b, c, d, carbon);
      const rear = [a, b, c, d].map((p) => [p[0], p[1], p[2] - 0.12]);
      quad(rear[3], rear[2], rear[1], rear[0], graphite);
      for (let k = 0; k < 4; k++)
        quad(
          [a, b, c, d][k],
          rear[k],
          rear[(k + 1) % 4],
          [a, b, c, d][(k + 1) % 4],
          alloy,
        );
      quad(
        [x - 0.59, top - 0.055, back + 0.025],
        [x + 0.59, top - 0.055, back + 0.025],
        [x + 0.59, bottom + 0.06, front - 0.013],
        [x - 0.59, bottom + 0.06, front - 0.013],
        [1, 1, 1],
        2,
        [0, i * 0.35, 1, i * 0.35 + 0.34],
      );
      slab(x - 0.32, 0.21, z + 0.27, 0.32, 0.014, 0.065, 0.012, light, 1);
    });
    for (let i = 0; i < 3; i++) {
      part = 3 + i;
      cylinder(0, 0.028, 0, 0.066, 0.026, [1, 0.77, 0.35], 1, 12);
    }
    return new Float32Array(data);
  }
  window.MonaSyncInstrument = { buildInstrument, paths, source, terminals };
})();
