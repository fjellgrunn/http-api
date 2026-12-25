# Working on @fjell/http-api

## Match the caller to its version

This checkout of `working` contains 4.4.68-dev.0. Check the caller's lockfile and resolved package first. If it uses 5.0.2, open the installed `@fjell/http-api/AGENTS.md` and its adjacent `FJELL_AGENT.json`. For another version, confirm its own declarations and tests before applying guidance.

**[@fjell/http-api 5.0.2](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/AGENTS.md)** · [Contract](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/FJELL_AGENT.json) · [API](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/agent/api.md) · [Integration](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/agent/use.md) · [Checks](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/agent/verify.md) · [Playbook](https://github.com/fjellgrunn/http-api/blob/b8eb2ab943972833725a559d4d11585877a9ab1a/agent/SKILL.md)

Give a coding assistant the [example](https://github.com/fjellgrunn/example-node/blob/e2e65a79e7de063ed90d258fa3e14faca21c11ce/examples/http-api.mts) and ask it to read `NotFoundError` before editing.

> Identify the result of the first request for player zero and the error on the second. What would the caller do differently for an unavailable service?

In the [Node.js lab](https://github.com/fjellgrunn/example-node/blob/e2e65a79e7de063ed90d258fa3e14faca21c11ce/README.md), run `node scripts/run.mjs --describe http-api` before installation. After a reviewed `npm ci` there, use `node scripts/run.mjs --guide http-api` to verify the installed files. Compile the programs with `npm run build`. Run `npm run example -- http-api` and compare the result with your prediction.

## Earlier example for 5.0.1

[@fjell/http-api@5.0.1](https://www.npmjs.com/package/@fjell/http-api/v/5.0.1) · [source v5.0.1](https://github.com/fjellgrunn/http-api/tree/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8) · [field guide](https://getfjell.com/http-api.html?language=typescript)

Map a typed Item path to a public route while keeping the client and server in agreement.

**When to skip it.** A single fetch call may be enough when the project already has a transport and consistent failure mapping.

## Before editing

**Branch differs.** At the time of this check `working` carried `4.4.68-dev.0`. Run this earlier example against the release directly above. Recheck exports and tests before changing this branch.

1. Read the [local decision](guide/index.md) and [integration boundaries](guide/integration.md). Confirm the application's actual version and dependencies.
2. Start with the [consumer example](guide/usage.md). Can the caller tell a missing player from a successful response? Compare the program's last line with the expected observation.
3. Reproduce against the [focused source tests](guide/playbooks.md) and report the exact revision and Node version. Exercise any new behavior in the application as well as in the library.

Native routes are root first. Item locations are nearest parent first. A wire contract does not authenticate a request.

## Evidence for the change

Decode a route with a final segment of 0. Verify the full key and the exact route on re-encoding.

Include the failing assertion, the smallest change, the passing check and what remains unverified. Keep synthetic fixtures separate from customer data. If you only read the [machine-readable decision](https://getfjell.com/agents/http-api.json), label the result as a proposal.
