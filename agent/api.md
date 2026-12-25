# Source map · @fjell/http-api 5.0.2

Resolve `@fjell/http-api` in the consuming workspace. Check the exact export map, declarations and ESM entry point before generating an import.

## Start here

- [`get`](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/src/simple-api.ts#L94) · declaration
- [`NotFoundError`](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/src/errors.ts#L47) · declaration

Exercise a local HTTP responder. Test a valid JSON response, a missing result and a transport error independently. Inspect the dependency tree if an error from another package copy fails an instanceof check.

Use these anchors to inspect the declarations and the relevant examples in a single revision. A file path is a reference for reading source. It does not grant a supported deep import. Confirm argument and return types before editing the caller.

## Read a check before implementing

- [`getMethod`](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/tests/api/getMethod.test.ts#L29)
- [`should call http with default options`](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/tests/api/getMethod.test.ts#L51)
- [`should merge default options with provided options`](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/tests/api/getMethod.test.ts#L73)
- [`should handle request with params`](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/tests/api/getMethod.test.ts#L99)
- [`should handle request with authentication`](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/tests/api/getMethod.test.ts#L124)

The [reference file](https://github.com/fjellgrunn/http-api/blob/8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8/tests/api/getMethod.test.ts) comes from `8be0b465f8f8cb71c60ebcb65d3d6b7e85aa89d8`. Its SHA-256 is `114ba70386866da898d55920e3fc31dd037afc10807c8c44d87633b61578c32b`. Compare the complete file at that commit with the recorded bytes if there is a version discrepancy.

## Catch the wrong result

Return a server failure or interrupt the request. The client must not cache a missing entry or treat this as an empty success.

[Run the source checks](verify.md) · [Plan an integration](use.md)
