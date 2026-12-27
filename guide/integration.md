# @fjell/http-api · Integration

[npm 5.0.2](https://www.npmjs.com/package/@fjell/http-api/v/5.0.2) · [Release source](https://github.com/fjellgrunn/http-api/tree/b8eb2ab943972833725a559d4d11585877a9ab1a) · [Manifest](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/package.json)

This branch contains `4.4.68-dev.0`. The example installs **5.0.2** in a new directory. Use the release source above when inspecting its implementation.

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

## Related APIs

- [Client requests and response identity](https://getfjell.com/client-api.html?language=typescript)
- [Route parameters and authorization](https://getfjell.com/express-router.html?language=typescript)
- [Key equality and store behavior](https://getfjell.com/core.html?language=typescript)

[Run the example](usage.md) · [Verify the result](playbooks.md)
