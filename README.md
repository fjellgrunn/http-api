[![Fjell HTTP API · TypeScript. Requests and responses.](https://raw.githubusercontent.com/fjellgrunn/.github/852d51c72c2be6148576036a765d66b113c54f45/art/http-api.jpg)](https://getfjell.com/http-api.html?language=typescript)

[Field guide](https://getfjell.com/http-api.html?language=typescript) · [Diagram](https://getfjell.com/diagrams.html?language=typescript#flow-http-api) · [Connections](https://getfjell.com/architecture.html?language=typescript#part-http-api) · [For agents](https://getfjell.com/agents.html)

# @fjell/http-api

> Put the HTTP boundary behind a small interface. Check success and failure on the same path and preserve the original request identity.

**Working with a coding agent?** This branch carries 4.4.68-dev.0. For [@fjell/http-api 5.0.2](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/AGENTS.md), open the [contract](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/FJELL_AGENT.json) and the [tested example](https://github.com/fjellgrunn/example-node/blob/e2e65a79e7de063ed90d258fa3e14faca21c11ce/examples/http-api.mts). [Choose the matching guide](AGENTS.md) before asking for a change. The example below uses 5.0.1.

## Can the caller tell a missing player from a successful response?

**[@fjell/http-api@5.0.1](https://github.com/fjellgrunn/http-api/tree/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8) · Node.js 22 + 24**

Player 0 loaded. The second request returned a missing-player error.

[Run the example](guide/usage.md) · [View source](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/http-api.mts) · [Agent playbook](guide/playbooks.md) · [When to use it](guide/index.md)

A warning about a non-structured response is expected for the plain 404. The test uses no authentication or external endpoint.

> At verification, this branch carried 4.4.68-dev.0. Use the linked tag to reproduce @fjell/http-api@5.0.1.

A typed HTTP client library for the Fjell framework. It provides a simple, type-safe way to interact with REST APIs by making typed requests and receiving typed responses.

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
