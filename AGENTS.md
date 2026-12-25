# Working on @fjell/http-api

[@fjell/http-api@5.0.1](https://www.npmjs.com/package/@fjell/http-api/v/5.0.1) · [source v5.0.1](https://github.com/fjellgrunn/http-api/tree/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8) · [field guide](https://getfjell.com/http-api.html?language=typescript)

Map a typed Item path to a public route while keeping the client and server in agreement.

**When to skip it.** A single fetch call may be enough when the project already has a transport and consistent failure mapping.

## Before editing

**Branch differs.** At the time of this check `working` carried `4.4.68-dev.0`. Run the example against the release below. Recheck exports and tests before changing this branch.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). Can the caller tell a missing player from a successful response? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

Native routes are root first. Item locations are nearest parent first. A wire contract does not authenticate a request.

## Evidence for the change

Decode a route with a final segment of 0. Verify the full key and the exact route on re-encoding.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/http-api.json), label the result as a proposal.
