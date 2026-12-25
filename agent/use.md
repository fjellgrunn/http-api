# HTTP contract in TypeScript · @fjell/http-api 5.0.2

The wire format has to recover a typed address and distinguish absence from a failed request. Define both before generating a client.

## Check the fit

A single in-process function has no HTTP status or path convention to reconcile.

Paths usually run from the root to the child. The key's location list starts at the closest parent. Test the reversal at one explicit boundary.

## Locate the implementation

Look in the exact installed package directory selected by the consumer's lockfile. Multiple copies can coexist. The expected entry in the distributed project is `AGENTS.md`. If an older artifact has no guide, compare the version and revision with the [reference checkout](https://github.com/fjellgrunn/http-api/tree/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8). Use the matching guide as an external reference.

Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

## Start with the public surface

`get`, `NotFoundError`

Exercise a local HTTP responder. Test a valid JSON response, a missing result and a transport error independently. Inspect the dependency tree if an error from another package copy fails an instanceof check.

Find the relevant definitions in [the source map](api.md). Inspect [the source example or test](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/tests/api/getMethod.test.ts) for concrete argument shapes. Confirm imports with the package's own exports. Avoid paths inside an implementation just because an example can reach them from its source checkout.

## Ask for a bounded change

Document one GET from encoded URL to typed key and back. Define the application response for a missing entry, permission denial and transport failure.

Keep application policy separate from what a library demonstrates. A valid route reconstructs entry 0 under the intended account. A successful response has the agreed fields and content type. Confirm the counterexample in [the verification guide](verify.md) before enabling the change.

## Give the agent a starting point

In a project-aware coding tool such as Claude Code, point to the exact installed directory. In ChatGPT, share the contract file, public declarations or cited test, and a small synthetic input. Omit customer data and credentials. Without a runner, ask for a test and label its result as predicted.

> Read the installed @fjell/http-api manifest and FJELL_AGENT.json or the attached copies. State the revision and one reason to skip this dependency. Document one GET from encoded URL to typed key and back. Define the application response for a missing entry, permission denial and transport failure. First propose a failing check. Return a server failure or interrupt the request. The client must not cache a missing entry or treat this as an empty success. Use only synthetic data. Ask before any external write or new service. Separate predictions from tests you actually ran. Give the synthetic route, reconstructed key and a table of observed statuses or typed errors.

[Read the machine contract](../FJELL_AGENT.json) · [Open the workflow](SKILL.md)
