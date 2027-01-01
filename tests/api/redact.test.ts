import { describe, expect, it } from 'vitest';
import { redactBody, REDACTED, redactHeaders, redactUrl, sanitizeRequestInfo } from '../../src/api/redact';
import { FjellHttpError } from '../../src/errors/FjellHttpError';

describe('redactHeaders', () => {
  it('redacts Authorization and Cookie headers', () => {
    const result = redactHeaders({
      Authorization: 'Bearer secret-token',
      Cookie: 'session=abc',
      'Content-Type': 'application/json',
      'X-Api-Key': 'key-123',
    });

    expect(result).toEqual({
      Authorization: REDACTED,
      Cookie: REDACTED,
      'Content-Type': 'application/json',
      'X-Api-Key': REDACTED,
    });
  });
});

describe('redactBody', () => {
  it('handles empty, long, binary and collection bodies safely', () => {
    expect(redactBody('')).toBe('');
    expect(redactBody('x'.repeat(201))).toContain('[truncated]');
    expect(redactBody(42)).toBe(42);
    expect(redactBody([1, 2])).toBe('[Array(2)]');
    expect(redactBody(new Blob(['secret']))).toBe('[BinaryOrFormData]');
    expect(redactBody({ description: 'x'.repeat(201), nested: { secret: 'x' } })).toEqual({
      description: `${'x'.repeat(200)}…[truncated]`,
      nested: '[Object]',
    });
    expect(redactHeaders(null)).toBeUndefined();
    expect(redactHeaders(new Headers({ authorization: 'Bearer secret', accept: 'application/json' }))).toEqual({
      authorization: REDACTED,
      accept: 'application/json',
    });
  });
  it('redacts sensitive fields and truncates long strings', () => {
    expect(redactBody({
      email: 'a@b.com',
      password: 'hunter2',
      token: 'abc',
    })).toEqual({
      email: 'a@b.com',
      password: REDACTED,
      token: REDACTED,
    });
  });
});

describe('sanitizeRequestInfo / FjellHttpError', () => {
  it('redacts auth headers on FjellHttpError.requestInfo and toJSON()', () => {
    const error = new FjellHttpError(
      'fail',
      {
        code: 'X',
        message: 'fail',
        operation: { type: 'get', name: 'get', params: {} },
        context: { itemType: 'user' },
      },
      401,
      {
        method: 'GET',
        url: 'http://example.com/x',
        headers: {
          Authorization: 'Bearer top-secret',
          Accept: 'application/json',
        },
        body: { password: 'secret', name: 'Ada' },
      }
    );

    expect(error.requestInfo?.headers?.Authorization).toBe(REDACTED);
    expect(error.requestInfo?.headers?.Accept).toBe('application/json');
    expect(error.requestInfo?.body).toEqual({ password: REDACTED, name: 'Ada' });

    const json = error.toJSON();
    expect(json.requestInfo?.headers?.Authorization).toBe(REDACTED);
    expect(JSON.stringify(json)).not.toContain('top-secret');
    expect(JSON.stringify(json)).not.toContain('secret');
  });

  it('sanitizeRequestInfo returns undefined for missing info', () => {
    expect(sanitizeRequestInfo(undefined)).toBeUndefined();
  });
});

describe('redactUrl', () => {
  it('redacts sensitive query params from absolute URLs', () => {
    const url = 'https://example.com/api?token=secret123&name=foo';
    const result = redactUrl(url);
    expect(result).toContain('token=[REDACTED]');
    expect(result).toContain('name=foo');
    expect(result).not.toContain('secret123');
  });

  it('redacts multiple sensitive params', () => {
    const url = 'https://example.com/api?password=hunter2&apiKey=key123&token=abc';
    const result = redactUrl(url);
    expect(result).toContain('password=[REDACTED]');
    expect(result).toContain('apiKey=[REDACTED]');
    expect(result).toContain('token=[REDACTED]');
    expect(result).not.toContain('hunter2');
    expect(result).not.toContain('key123');
    expect(result).not.toContain('abc');
  });

  it('does not modify URLs without sensitive params', () => {
    const url = 'https://example.com/api?name=foo&page=2';
    const result = redactUrl(url);
    expect(result).toBe(url);
  });

  it('handles relative URLs', () => {
    const url = '/api/users?token=secret&name=bar';
    const result = redactUrl(url);
    expect(result).toContain('token=[REDACTED]');
    expect(result).toContain('name=bar');
    expect(result).not.toContain('secret');
  });

  it('handles URLs without query params', () => {
    const url = 'https://example.com/api';
    expect(redactUrl(url)).toBe(url);
  });

  it('handles empty string', () => {
    expect(redactUrl('')).toBe('');
  });
});

describe('request summaries for diagnostics', () => {
  it('preserves missing headers and copies the public entries of a Headers instance', () => {
    expect(redactHeaders(null)).toBeUndefined();
    const headers = new Headers({ 'X-Access-Token': 'test-value', Accept: 'application/json' });
    expect(redactHeaders(headers)).toEqual({ 'x-access-token': REDACTED, accept: 'application/json' });
    expect(headers.get('x-access-token')).toBe('test-value');
  });

  it('preserves zero, false and empty values while summarizing collections', () => {
    for (const value of [0, false, '', null, undefined]) {
      expect(redactBody(value)).toBe(value);
    }
    expect(redactBody([{ team: 0 }, { team: 1 }])).toBe('[Array(2)]');
  });

  it('omits file contents, form submissions and binary bodies', () => {
    const form = new FormData();
    form.append('name', 'example');
    for (const body of [form, new Blob(['example']), Buffer.from('example')]) {
      expect(redactBody(body)).toBe('[BinaryOrFormData]');
    }
  });

  it('truncates only after the limit and redacts sensitive fields before truncation', () => {
    const limit = 'z'.repeat(200);
    const text = limit + 'x';
    expect(redactBody(limit)).toBe(limit);
    expect(redactBody(text)).toBe(limit + '…[truncated]');
    const body = Object.freeze({ note: text, apiKey: text, extra: { content: text }, score: 0 });
    expect(redactBody(body)).toEqual({
      note: limit + '…[truncated]', apiKey: REDACTED, extra: '[Object]', score: 0,
    });
  });

  it('keeps the player identifier while redacting each matching query value', () => {
    expect(redactUrl('/players?key=first&player=0&key=second#profile'))
      .toBe('/players?key=[REDACTED]&player=0&key=[REDACTED]#profile');
  });
});
