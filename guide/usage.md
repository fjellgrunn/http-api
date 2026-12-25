# Can the caller tell a missing player from a successful response?

[@fjell/http-api@5.0.1](https://www.npmjs.com/package/@fjell/http-api/v/5.0.1) · [source v5.0.1](https://github.com/fjellgrunn/http-api/tree/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8) · [field guide](https://getfjell.com/http-api.html?language=typescript)

A local service returns JSON for player zero and a plain 404 for another player. The client checks the first payload and classifies the second result as NotFoundError.

## Run with a checked lockfile

Use Node.js 22.14+ or 24. In a fresh parent directory run the following. The lab's checkout contains all sixteen exercises. The standalone variant below installs just this example’s inputs.

~~~sh
git clone --depth 1 --branch v0.1.0 https://github.com/fjellgrunn/example-node.git fjell-node-lab
cd fjell-node-lab
node scripts/run.mjs --describe http-api
npm ci
npm test
node scripts/run.mjs --json http-api
~~~

Look for this observation in the JSON result.

> Player 0 loaded. The second request returned a missing-player error.

A warning about a non-structured response is expected for the plain 404. The test uses no authentication or external endpoint.

## Run only this program

Start in a new empty directory outside the lab. Save the following as `package.json`. Keep the resulting lockfile for a repeatable run. It pins transitive versions that can change on a new resolution.

~~~json
{
  "name": "club-http-api",
  "private": true,
  "type": "module",
  "version": "0.0.0",
  "dependencies": {
    "@fjell/http-api": "5.0.1"
  },
  "devDependencies": {
    "typescript": "5.9.3",
    "@types/node": "22.20.8"
  }
}
~~~

Save [http-api.mts](https://github.com/fjellgrunn/example-node/blob/a67a9797ed28874a4d0cb6c7c2512ea2673ae076/examples/http-api.mts) alongside the manifest. This listing matches its source at `a67a9797ed28`.

~~~ts
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { get, NotFoundError } from "@fjell/http-api";

const api = createServer((req, res) => {
  const found = req.url === "/players/0";
  res.writeHead(found ? 200 : 404, { "Content-Type": "application/json" });
  res.end(JSON.stringify(found ? { name: "Mira" } : { reason: "No player" }));
});
api.listen(0, "127.0.0.1");
try {
  await once(api, "listening");
  const addr = api.address();
  assert.ok(addr && typeof addr !== "string");
  const base = "http://127.0.0.1:" + addr.port;
  const player = await get<unknown>(base + "/players/0");
  assert.deepEqual(player, { name: "Mira" });
  await assert.rejects(get(base + "/players/1"), NotFoundError);
  console.log("Player 0 loaded. The second request returned a missing-player error.");
} finally {
  api.close();
  api.closeAllConnections();
}
~~~

The two compiler invocations check Bundler resolution and produce a NodeNext build. Check the audit output, including any advisories below the failure threshold.

~~~sh
npm install --package-lock-only
npm ci
npm ls --all
npm audit --audit-level=high
node node_modules/typescript/bin/tsc http-api.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --noEmit --module ESNext --moduleResolution Bundler
node node_modules/typescript/bin/tsc http-api.mts --strict --noUncheckedIndexedAccess --verbatimModuleSyntax --noEmitOnError --target ES2022 --types node --outDir build --module NodeNext
node build/http-api.mjs
~~~

Both variants used synthetic data. The stand-alone program prints the observation above. [Try a related failure case](playbooks.md) or [review the integration](integration.md).
