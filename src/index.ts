export type { QueryParams } from "./types.js";
export * from "./errors.js";
export * from "./errors/FjellHttpError.js";
export * from "./api.js";
export * from "./api/deleteMethod.js";
export * from "./api/getMethod.js";
export * from "./api/http.js";
export * from "./api/postMethod.js";
export * from "./api/putMethod.js";
export * from "./api/optionsMethod.js";
export * from "./api/connectMethod.js";
export * from "./api/traceMethod.js";
export * from "./api/patchMethod.js";
export * from "./api/httpFile.js";
export * from "./api/postFileMethod.js";
export * from "./api/uploadAsyncMethod.js";

// Explicit exports for TypeScript resolution
export type {
  HttpApi,
  DeleteMethodOptions,
  GetMethodOptions,
  PostMethodOptions,
  PutMethodOptions,
  OptionsMethodOptions,
  ConnectMethodOptions,
  TraceMethodOptions,
  PatchMethodOptions,
} from "./api.js";

// Simple aliases for common use - pre-configured for easy usage
export { get, post, put, deleteMethod, postFileMethod, uploadAsyncMethod, options, connect, trace, patch } from "./simple-api.js";
