import { base, preview } from "./server.mjs";

const port = Number(process.env.PORT || 3180);
preview().listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port + base));
