# @fjell/http-api

Sends requests from a TypeScript application and maps HTTP responses to values or errors. Use it when you need transport and status handling without a complete Item client.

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

## Send HTTP requests

Encode each ID as a path segment using the declared type. Set deadlines in the transport and keep a completed HTTP error distinct from a connection failure. An interrupted response can leave a write’s outcome unknown.

| API | Use |
| --- | --- |
| `get` | Request a resource at a URL and handle the result or transport error. |
| `getHttp`, `getHttpApi` | Configure the HTTP client for use across operations. |
| `NotFoundError` | Handle an HTTP 404 independently from connection or authorization errors. |

Keep a missing record distinct from a timeout, a forbidden request or an unavailable server. Choose retry policies by operation and idempotency.

## Application checks

Check request method, path and decoded body against a local responder. Simulate an absent record, an invalid response and a timeout. Reconcile an uncertain write with the server before retrying.

## Documentation

[API reference](https://getfjell.com/http-api.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-http-api) · [Dependencies](https://getfjell.com/architecture.html?language=typescript#part-http-api) · [Tests](https://getfjell.com/http-api.html?language=typescript#reference-check)

[Integration and tests](https://github.com/fjellgrunn/http-api/blob/working/docs/README.md) · [More examples](https://getfjell.com/example-node.html#sample-http-api) · [Agent guide](https://getfjell.com/agents.html#guide-http-api)

## Source branch

The notes below refer to the earlier source line in this branch (`4.4.68-dev.0`). For the npm API and installation command, use the version listed above.

<details>
<summary>Earlier API notes and migration details</summary>

## Installation

```bash
npm install @fjell/http-api
```

Or with yarn:

```bash
yarn add @fjell/http-api
```

Or with pnpm:

```bash
pnpm add @fjell/http-api
```

## Quick Start

```typescript
import { getHttpApi } from '@fjell/http-api';

const api = getHttpApi({
  config: {
    url: 'https://api.example.com',
    requestCredentials: 'same-origin',
    clientName: 'my-app',
  },
  populateAuthHeader: async (isAuthenticated, headers) => {
    if (isAuthenticated) {
      headers['Authorization'] = 'Bearer your-token';
    }
  },
  uploadAsyncFile: async (destUrl, fileUri, method, uploadType, fieldName, headers) => {
    // Custom upload implementation
    return { headers: {}, status: 200, mimeType: null, body: '' };
  },
});

// Typed GET request
const users = await api.httpGet<User[]>('/users');

// Typed POST request
const created = await api.httpPost<User>('/users', { name: 'Alice', email: 'alice@example.com' });

// Typed PUT request
const updated = await api.httpPut<User>('/users/1', { name: 'Alice Smith' });

// Typed DELETE request
await api.httpDelete('/users/1');
```

## Simple Aliases

For convenience, pre-configured method aliases are also exported:

```typescript
import { get, post, put, deleteMethod } from '@fjell/http-api';
```

## Features

- **Type-safe requests and responses** — Full TypeScript generics for all HTTP methods.
- **Configurable** — Set base URLs, credentials, auth header population, and async file upload handlers.
- **Browser and Node.js support** — Works in both environments.
- **Error handling** — Structured `FjellHttpError` that preserves status codes and response data.
- **Multiple HTTP methods** — GET, POST, PUT, PATCH, DELETE, OPTIONS, CONNECT, TRACE.
- **File upload support** — Post files and async upload methods included.

## API Reference

### `getHttpApi(apiParams: ApiParams): HttpApi`

Creates a configured HTTP API instance.

#### `ApiParams`

| Field | Type | Description |
|-------|------|-------------|
| `config` | `ApiConfig` | Base configuration: `url`, `requestCredentials`, `clientName` |
| `populateAuthHeader` | `(isAuthenticated: boolean, headers: Record<string, string>) => Promise<void>` | Auth header population callback |
| `uploadAsyncFile` | `(destUrl, fileUri, method, uploadType, fieldName, headers) => Promise<...>` | Async file upload handler |

#### `HttpApi` Methods

| Method | Signature |
|--------|-----------|
| `httpGet` | `<S>(path: string, options?: Partial<GetMethodOptions>) => Promise<S>` |
| `httpPost` | `<S>(path: string, body?: any, options?: Partial<PostMethodOptions>) => Promise<S>` |
| `httpPut` | `<S>(path: string, body?: any, options?: Partial<PutMethodOptions>) => Promise<S>` |
| `httpPatch` | `<S>(path: string, body?: any, options?: Partial<PatchMethodOptions>) => Promise<S>` |
| `httpDelete` | `<S>(path: string, body?: any, options?: Partial<DeleteMethodOptions>) => Promise<S>` |
| `httpOptions` | `<S>(path: string, options?: Partial<OptionsMethodOptions>) => Promise<S>` |
| `httpConnect` | `<S>(path: string, options?: Partial<ConnectMethodOptions>) => Promise<S>` |
| `httpTrace` | `<S>(path: string, options?: Partial<TraceMethodOptions>) => Promise<S>` |
| `httpPostFile` | `<S>(path: string, body: any, headers: any, file: { buffer: Buffer; bufferName: string }, options?) => Promise<S>` |
| `uploadAsync` | `<S>(path: string, uri: string, options?: Partial<UploadAsyncMethodOptions>) => Promise<S>` |

## Contributing

This library is part of the [Fjell](https://github.com/fjellgrunn) project. To contribute:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/my-feature`).
3. Commit your changes (`git commit -am 'Add my feature'`).
4. Push to the branch (`git push origin feature/my-feature`).
5. Open a pull request.

Please report bugs and suggest features via the [issue tracker](https://github.com/fjellgrunn/http-api/issues).

## License

Apache-2.0

</details>
