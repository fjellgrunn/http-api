# @fjell/http-api · Test an integration

[npm 5.0.2](https://www.npmjs.com/package/@fjell/http-api/v/5.0.2) · [Release source](https://github.com/fjellgrunn/http-api/tree/b8eb2ab943972833725a559d4d11585877a9ab1a) · [Manifest](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/package.json)

This branch contains `4.4.68-dev.0`. The example installs **5.0.2** in a new directory. Use the release source above when inspecting its implementation.

## Verify the release

1. Use an empty directory and the [example program](https://github.com/fjellgrunn/http-api/blob/working/docs/http-api.mjs). Check the output against the example below.
2. Inspect the dependency tree with `npm ls @fjell/http-api` and confirm `5.0.2`. Match the installed version to the [release source](https://github.com/fjellgrunn/http-api/tree/b8eb2ab943972833725a559d4d11585877a9ab1a) before comparing behavior.
3. Check request method, path and decoded body against a local responder. Simulate an absent record, an invalid response and a timeout. Reconcile an uncertain write with the server before retrying.

Keep a missing record distinct from a timeout, a forbidden request or an unavailable server. Choose retry policies by operation and idempotency.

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

## Review a change

Check the consumer’s lockfile and the selected operation before editing. Reproduce the failing case in isolation. Keep a regression test for both success and failure. Compare the observable result and generated requests or stored values with the previous release before rollout.

[API reference](https://getfjell.com/http-api.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-http-api) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-http-api) · [Tests](https://getfjell.com/http-api.html?language=typescript#reference-check)
