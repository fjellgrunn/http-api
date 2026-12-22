import assert from 'node:assert/strict';
import { FjellHttpError, getHttpApi } from '@fjell/http-api';
import { getHttpApi as browserGetHttpApi } from '@fjell/http-api/browser';

assert.equal(getHttpApi, browserGetHttpApi);
const fixture = 'synthetic-packed-token';
const api = getHttpApi({
  config: { url: 'https://example.invalid', requestCredentials: 'omit', clientName: 'packed-fixture' },
  populateAuthHeader: async () => {},
  uploadAsyncFile: async () => { throw new Error('Unexpected upload'); },
});
const originalFetch = globalThis.fetch;
let requested;
try {
  globalThis.fetch = async input => {
    requested = new URL(input);
    return Response.json({ success: false, error: {
      code: 'FIXTURE_ERROR', message: 'Synthetic rejected request',
      operation: { type: 'get', name: 'get', params: {} }, context: { itemType: 'person' },
    } }, { status: 400 });
  };
  await assert.rejects(api.httpGet(`/person?token=${fixture}&name=Alex`), error => {
    assert.ok(error instanceof FjellHttpError);
    assert.doesNotMatch(JSON.stringify(error), new RegExp(fixture));
    assert.match(error.requestInfo.url, /token=\[REDACTED\]/);
    assert.match(error.requestInfo.url, /name=Alex/);
    return true;
  });
  assert.equal(requested.searchParams.get('token'), fixture);
} finally {
  globalThis.fetch = originalFetch;
}
console.log('PACKED_SMOKE_COMPLETE');