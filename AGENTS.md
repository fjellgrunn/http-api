# Using @fjell/http-api 5.0.2 with an agent

The wire format has to recover a typed address and distinguish absence from a failed request. Define both before generating a client.

**Read first.** Open [FJELL_AGENT.json](FJELL_AGENT.json) beside this file. Check `distribution` against the application before selecting `get`, `NotFoundError`. Check the installed version and integrity in the application's lockfile. A repository branch can predate the installed package.

Exercise a local HTTP responder. Test a valid JSON response, a missing result and a transport error independently. Inspect the dependency tree if an error from another package copy fails an instanceof check.

**Skip it when appropriate.** A single in-process function has no HTTP status or path convention to reconcile.

**First test.** Return a server failure or interrupt the request. The client must not cache a missing entry or treat this as an empty success.

Choose the [API references](agent/api.md), [integration guide](agent/use.md), [verification steps](agent/verify.md) or [task instructions](agent/SKILL.md). Use the source instructions only in a matching checkout. This guidance grants no access or permission to change a service.
