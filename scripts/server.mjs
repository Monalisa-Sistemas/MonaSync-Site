import { createServer } from "node:http";
import sirv from "sirv";

export const base = "/MonaSync-Site/";
export function preview() {
  const serve = sirv("out", { dev: true });
  return createServer((req, res) => {
    if (req.url === "/" || req.url === base.slice(0, -1)) {
      res.writeHead(302, { Location: base }).end();
    } else if (req.url.startsWith(base)) {
      req.url = req.url.slice(base.length - 1);
      serve(req, res);
    } else {
      res.writeHead(404).end();
    }
  });
}
