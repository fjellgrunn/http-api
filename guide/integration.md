# Connecting @fjell/http-api

**Branch differs.** At the time of this check `working` carried `4.4.68-dev.0`. Run the example against the release below. Recheck exports and tests before changing this branch.

## Where it fits

Map a typed Item path to a public route while keeping the client and server in agreement. Native routes are root first. Item locations are nearest parent first. A wire contract does not authenticate a request.

The [example](usage.md) makes one point observable. A local service returns JSON for player zero and a plain 404 for another player. The client checks the first payload and classifies the second result as NotFoundError. A warning about a non-structured response is expected for the plain 404. The test uses no authentication or external endpoint.

## Two connections to consider

| Neighbor | How the application uses it |
| --- | --- |
| [@fjell/client-api](https://getfjell.com/client-api.html?language=typescript) | Feed an encoded key through the Item client. Test both the request path and the error returned to the caller. |
| [@fjell/logging](https://getfjell.com/logging.html?language=typescript) | Keep the status and operation for diagnostics. Leave headers and response bodies out of ordinary logs. |

These are design choices. The actual direct Fjell relationships in the [release manifest](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/package.json) are listed below.

[@fjell/core](https://getfjell.com/core.html?language=typescript), [@fjell/logging](https://getfjell.com/logging.html?language=typescript).

## Try the boundary in your application

Decode a route with a final segment of 0. Verify the full key and the exact route on re-encoding.

Check an outcome and its side effects separately. Keep the authorization decision with the application. [Read the related chapters](https://getfjell.com/books.html#route-api) or [run the focused checks](playbooks.md).
