# @fjell/http-api in a team roster

[@fjell/http-api@5.0.1](https://www.npmjs.com/package/@fjell/http-api/v/5.0.1) · [source v5.0.1](https://github.com/fjellgrunn/http-api/tree/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8) · [field guide](https://getfjell.com/http-api.html?language=typescript)

**Branch differs.** At the time of this check `working` carried `4.4.68-dev.0`. Run the example against the release below. Recheck exports and tests before changing this branch.

## Can the caller tell a missing player from a successful response?

A local service returns JSON for player zero and a plain 404 for another player. The client checks the first payload and classifies the second result as NotFoundError.

| Decision | Criterion |
| --- | --- |
| Choose this library | Map a typed Item path to a public route while keeping the client and server in agreement. |
| Keep it simpler | A single fetch call may be enough when the project already has a transport and consistent failure mapping. |
| Responsibility of the caller | Native routes are root first. Item locations are nearest parent first. A wire contract does not authenticate a request. |

## Choose a starting point

- [Run one program](usage.md) from a clean consumer. Expected result — Player 0 loaded. The second request returned a missing-player error.
- [Trace the interfaces](integration.md) to see what belongs in the surrounding application.
- [Check the source and plan a failure case](playbooks.md) against the verified release.
- [Read the field books](https://getfjell.com/books.html#route-api) · Which fields and identifiers should cross a public interface?

[Decision data](https://getfjell.com/agents/http-api.json) · [All sixteen exercises](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json)
