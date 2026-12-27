import { createServer } from "node:http";
import { once } from "node:events";
import { get, NotFoundError } from "@fjell/http-api";

const server = createServer((req, res) => {
  const found = req.url === "/accounts/A/entries/0";
  res.writeHead(found ? 200 : 404, { "Content-Type": "application/json" });
  res.end(JSON.stringify(found ? { cents: 1250 } : { error: "missing" }));
});
server.listen(0, "127.0.0.1");
try {
  await once(server, "listening");
  const url = "http://127.0.0.1:" + server.address().port + "/accounts/A/entries/";
  console.log((await get(url + "0")).cents);
  await get(url + "1");
} catch (error) {
  if (!(error instanceof NotFoundError)) throw error;
  console.log("missing");
} finally {
  server.close();
  server.closeAllConnections();
}
