import * as T from "three";

const smooth = T.MathUtils.smoothstep;
const cream = new T.Color("#f3f1eb"),
  ink = new T.Color("#0e1315");
const shots = [
  [-2, 2.58, 2.46, 7.82],
  [-1.64, 0.92, 1.86, 7.52],
  [-1, 1.1, 4.8, 3.05],
  [-0.62, -0.5, 4.45, 2.7],
  [0, 4.1, 3.95, 6.1],
  [0.35, 3.65, 3.1, 7.9],
  [0.466, 0.7, 1.25, 2.75],
  [0.64, 4, 1, 1.8],
  [1, 6, 3, 2],
  [1.57, 1.1, 6.2, 6.8],
  [2, 1, 5.7, 5.6],
  [2.47, 0, 4.4, 0.4],
  [2.58, -0.2, 0.35, 4.7],
  [3, -3, 1.6, 7.3],
];

export function compose(
  stage: T.Group,
  cam: T.PerspectiveCamera,
  scene: T.Scene,
  width: number,
  height: number,
  time: number,
) {
  const p = time - 2;
  const [printer, route, hub, screen, register, payment, ticket] = stage.children;
  const index = shots.findIndex((s, i) => i > 0 && p <= s[0]);
  const a = shots[index - 1],
    b = shots[index];
  const t = smooth(p, a[0], b[0]);
  const coord = (n: number) => T.MathUtils.lerp(a[n], b[n], t);
  cam.position.set(coord(1), coord(2), coord(3));
  cam.lookAt(0, 0, 0);
  const portrait = width / height < 1.14;
  const fov = portrait
    ? Math.max(54, (2 * Math.atan((0.285 * height) / width) * 180) / Math.PI)
    : Math.max(32, (47 * height) / width);
  cam.fov = fov + (height < 700 ? 3 : 0) * (1 - smooth(time, 0.4, 0.85));
  cam.setViewOffset(
    width,
    height,
    portrait ? 0 : -width * (0.225 - 0.14 * Math.sin(Math.PI * smooth(p, 2.3, 2.68))),
    portrait ? -height * 0.127 : 0,
    width,
    height,
  );
  const dark = smooth(p, 0.44, 0.52) - smooth(p, 2.47, 2.54);
  (scene.background as T.Color).copy(cream).lerp(ink, dark);
  scene.environmentIntensity = 0.68 - 0.43 * dark;
  const pay = smooth(time, 0.4, 0.83);
  const print = smooth(time, 1.39, 1.89);
  register.visible = time < 0.83;
  register.position.set(-4.6 * pay, -1.23 - 1.5 * pay, 0);
  register.scale.setScalar(1 - pay);
  register.rotation.y = -0.22 * pay;
  const product = register.getObjectByName("product")!;
  product.position.set(1.49 - 2.54 * smooth(time, 0, 0.47), 0.25 + 0.075 * Math.sin(time * 6), 1.2);
  product.rotation.z = -0.14 + 0.23 * smooth(time, 0, 0.47);
  product.rotation.y = 0.36 - 0.31 * smooth(time, 0, 0.47);
  register.getObjectByName("laser")!.visible = time > 0.16 && time < 0.31;
  payment.visible = time > 0.4 && time < 1.89;
  payment.position.set(5.6 * (1 - pay), -0.36 - 5 * print, 0);
  payment.scale.setScalar(1 - print);
  const card = payment.getObjectByName("card")!;
  const approach = smooth(time, 0.78, 1.09) - smooth(time, 1.12, 1.31);
  card.position.set(1.02 - 0.93 * approach, 0.99 - 0.46 * approach, 0.41 - 0.12 * approach);
  card.scale.setScalar(1 - smooth(time, 1.26, 1.41));
  card.rotation.set(-0.23 * (1 - approach), -0.19, 0.13 * (1 - approach));
  printer.visible = time > 1.39 && p < 0.58;
  printer.position.x = 4.4 * (1 - print);
  printer.position.y =
    -0.87 - 0.66 * smooth(p, 0, 0.35) - 0.82 * smooth(p, 0.36, 0.46) - 4 * smooth(p, 0.45, 0.58);
  printer.rotation.y = -p * 0.45;

  // Bring the bundle into the hub in its local coordinates, then draw
  // the outer ends inward while the rings carry the confirmation.
  const dock = smooth(p, 1.04, 1.56);
  const retract = smooth(p, 2.04, 2.32);
  route.visible = p > 0.38 && p < 2.32;
  route.rotation.z = (portrait ? 0.58 : 0.85) * (1 - dock);
  route.position.x = portrait ? 0 : (0.48 + 1.65 * Math.sin(Math.PI * dock)) * (1 - dock);
  route.position.y =
    -1.2 * (1 - smooth(p, 0.38, 0.49)) +
    0.34 * Math.sin(Math.PI * smooth(p, 0.42, 0.7)) -
    (portrait ? 0.65 : 0.4) * Math.sin(Math.PI * dock);
  route.scale.setScalar((0.04 + 0.96 * smooth(p, 0.32, 0.64)) * (1 - retract));
  if (route.visible)
    route.traverse((o) => {
      if (o.name === "strand") (o as T.Mesh).morphTargetInfluences![0] = dock;
      if (o.name === "packet") {
        const { curve, target, index, dock: path } = o.userData;
        const distance = (p * 0.56 + index * 0.057) % 1;
        const u = index > 17 ? distance : 1 - distance;
        curve.getPointAt(u, o.position);
        path.getPointAt(u, target);
        o.position.lerp(target, dock);
      }
    });
  hub.visible = p > 1.23 && p < 2.62;
  // Separate the outer orbit and the monitor by their combined half-widths.
  const exchange = smooth(p, 2.42, 2.62);
  hub.position.set(-1.95 * exchange, 0, 0);
  if (hub.visible && dock < 1) {
    // The first point of every filament moves from x=-9 to x=0.
    hub.position
      .set(-9 * (1 - dock), 0, 0)
      .applyQuaternion(route.quaternion)
      .add(route.position);
  }
  screen.position.x = 1.95 * (1 - exchange);
  hub.scale.setScalar(smooth(p, 1.23, 1.56) * (1 - exchange));
  hub.rotation.y = Math.atan2(cam.position.x, cam.position.z);
  hub.traverse((o) => {
    if (o.name === "orbit") o.rotation.y = Math.sign(o.rotation.z) * p * 3.1;
  });
  screen.visible = p > 2.42;
  screen.position.y = -1.33 * exchange;
  screen.rotation.y = (3 - p) * 2;
  screen.scale.setScalar(exchange);
  // Fly the sale from the receipt into the center of the synchronizer.
  ticket.visible = p > 0.43 && p < 1.64;
  const launch = smooth(p, 0.43, 0.7);
  const landing = smooth(p, 1.28, 1.64);
  const drift = Math.sin((p - 0.43) * 4);
  ticket.position.set(0.38 * drift, 0.42 - 0.16 * drift, 1.28 * smooth(p, 0.58, 0.92)).applyQuaternion(cam.quaternion);
  ticket.position.lerp(hub.position, landing);
  ticket.quaternion.copy(cam.quaternion);
  ticket.rotateZ(0.17 * drift);
  ticket.scale.setScalar(launch * (1 - landing) * 0.89);
}
