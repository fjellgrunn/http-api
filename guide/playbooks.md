# @fjell/http-api playbook

[@fjell/http-api@5.0.1](https://www.npmjs.com/package/@fjell/http-api/v/5.0.1) · [source v5.0.1](https://github.com/fjellgrunn/http-api/tree/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8) · [field guide](https://getfjell.com/http-api.html?language=typescript)

**Branch differs.** At the time of this check `working` carried `4.4.68-dev.0`. Run the example against the release below. Recheck exports and tests before changing this branch.

## 1. Decide before adding a dependency

Map a typed Item path to a public route while keeping the client and server in agreement. A single fetch call may be enough when the project already has a transport and consistent failure mapping.

Read the [decision record](https://getfjell.com/agents/http-api.json) or run `node src/cli.mjs explain http-api typescript` in [Navigator v0.2.0](https://github.com/fjellgrunn/navigator/tree/v0.2.0). The decision includes a proposed test. An adviser cannot certify the environment where your application will run.

## 2. Reproduce one behavior

Follow [the consumer run](usage.md). Match the package version, source SHA-256 and observation from `node scripts/run.mjs --json http-api` with the [pinned recipe](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/recipes.json). If the dependency tree differs, record it before changing any code.

A warning about a non-structured response is expected for the plain 404. The test uses no authentication or external endpoint.

## 3. Check the source

Use Node.js 22.14+ or 24 in a fresh folder. The checked source revision is `8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8`.

~~~sh
git clone --depth 1 --branch v5.0.1 https://github.com/fjellgrunn/http-api.git inspect-http-api
cd inspect-http-api
test "$(git rev-parse HEAD)" = "8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8" || exit 1
npm ci
node node_modules/vitest/vitest.mjs run tests/api/redact.test.ts tests/api/getMethod.test.ts
~~~

This focused run passed **14 tests** on each of Node.js 22.24 and 24.24. The consumer above runs against npm. The tests here exercise a source checkout.

- [tests/api/redact.test.ts](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/tests/api/redact.test.ts)
- [tests/api/getMethod.test.ts](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/tests/api/getMethod.test.ts)

## 4. Extend the exercise

Interrupt the connection after the valid response. Preserve the distinction between missing data, denied access and an unavailable service. Retry only under the operation’s documented policy.

This is a proposed application check. Record the setup, inputs, observations and any remaining differences. State whether the backing service was real, emulated or absent.
