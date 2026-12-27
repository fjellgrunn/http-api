# @fjell/http-api · Integration

Sends requests from a TypeScript application and maps HTTP responses to values or errors. Use it when you need transport and status handling without a complete Item client.

[npm 5.0.2](https://www.npmjs.com/package/@fjell/http-api/v/5.0.2) · [Release source](https://github.com/fjellgrunn/http-api/tree/b8eb2ab943972833725a559d4d11585877a9ab1a) · [Manifest](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/package.json)

This branch contains `4.4.68-dev.0`. The example installs **5.0.2** in a new directory. Use the release source above when inspecting its implementation.

[Install](../guide/usage.md) · [API](../guide/integration.md) · [Verification](../guide/playbooks.md)

## Send HTTP requests

Encode each ID as a path segment using the declared type. Set deadlines in the transport and keep a completed HTTP error distinct from a connection failure. An interrupted response can leave a write’s outcome unknown.

| API | Use |
| --- | --- |
| `get` | Request a resource at a URL and handle the result or transport error. |
| `getHttp`, `getHttpApi` | Configure the HTTP client for use across operations. |
| `NotFoundError` | Handle an HTTP 404 independently from connection or authorization errors. |

Keep a missing record distinct from a timeout, a forbidden request or an unavailable server. Choose retry policies by operation and idempotency.

## Direct dependencies

Declared Fjell dependencies in the [release manifest](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/package.json).

- [`@fjell/core`](https://getfjell.com/core.html?language=typescript) · `5.0.3`
- [`@fjell/logging`](https://getfjell.com/logging.html?language=typescript) · `5.0.2`

## Verify the release

1. Use an empty directory and the [example program](https://github.com/fjellgrunn/http-api/blob/working/docs/http-api.mjs). Check the output against the expected output.
2. Inspect the dependency tree with `npm ls @fjell/http-api` and confirm `5.0.2`. Match the installed version to the [release source](https://github.com/fjellgrunn/http-api/tree/b8eb2ab943972833725a559d4d11585877a9ab1a) before comparing behavior.
3. Check request method, path and decoded body against a local responder. Simulate an absent record, an invalid response and a timeout. Reconcile an uncertain write with the server before retrying.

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

## Related APIs

- [Client requests and response identity](https://getfjell.com/client-api.html?language=typescript)
- [Route parameters and authorization](https://getfjell.com/express-router.html?language=typescript)
- [Key equality and store behavior](https://getfjell.com/core.html?language=typescript)

[API reference](https://getfjell.com/http-api.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-http-api) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-http-api) · [Tests](https://getfjell.com/http-api.html?language=typescript#reference-check)

<details>
<summary>Earlier API examples and project notes</summary>

## How do I install it?

`yarn add @fjell/http-api`

## What if I use npm?

We think the answer is `npm install @fjell/http-api`, but we're not sure because we (the project) use yarn.



## How does it compare to other HTTP libraries?

We don't know.  Why don't you compare them?  Really, we're not sure.  We're not even sure if this is a good HTTP library.  We're just trying to scratch our own itch.

## How do I participate in this project?

You can participate in this project by forking the repository and making a pull request.  You can also participate by reporting issues or suggesting features.  If you have a question, go ahead and ask it on the issue tracker.  The project that published this isn't particularly active, but we'll try to respond to issues and pull requests.

</details>
