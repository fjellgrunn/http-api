# @fjell/http-api · Node.js example

[npm 5.0.2](https://www.npmjs.com/package/@fjell/http-api/v/5.0.2) · [Release source](https://github.com/fjellgrunn/http-api/tree/b8eb2ab943972833725a559d4d11585877a9ab1a) · [Manifest](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/package.json)

This branch contains `4.4.68-dev.0`. The example installs **5.0.2** in a new directory. Use the release source above when inspecting its implementation.

## Handle a 404 separately from a successful read

This server accepts requests only on the local machine. A 404 produces NotFoundError. Other failures propagate to the caller.

Save [http-api.mjs](https://github.com/fjellgrunn/http-api/blob/working/docs/http-api.mjs) in an empty directory. Run the following with Node.js 22.14+ or 24 and npm.

```sh
npm install --save-exact @fjell/http-api@5.0.2
node http-api.mjs
```

```js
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
```

Expected output

```text
1250
missing
```

[API and application responsibilities](integration.md) · [Verification](playbooks.md)
