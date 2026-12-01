const statusCodes = {
  200: "OK - request succeeded",
  201: "Created - resource created",
  204: "No Content - succeeded with no response body",
  301: "Moved Permanently - permanent redirect",
  302: "Found - temporary redirect",
  304: "Not Modified - use cached representation",
  400: "Bad Request - invalid request",
  401: "Unauthorized - authentication is required or failed",
  403: "Forbidden - server refuses the request",
  404: "Not Found - resource does not exist",
  405: "Method Not Allowed - method not supported for resource",
  409: "Conflict - conflict with current resource state",
  422: "Unprocessable Content - syntactically valid but semantically invalid",
  429: "Too Many Requests - rate limit exceeded",
  500: "Internal Server Error",
  502: "Bad Gateway",
  503: "Service Unavailable",
  504: "Gateway Timeout"
};

for (const [code, meaning] of Object.entries(statusCodes)) {
  console.log(`${code}: ${meaning}`);
}
