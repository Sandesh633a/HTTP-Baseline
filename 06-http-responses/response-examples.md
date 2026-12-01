# 06 - HTTP Responses

A response communicates the result of a request.

## Example
```http
HTTP/1.1 200 OK
Content-Type: application/json
Content-Length: 25

{"message":"Success"}
```

## Response components
- Status line: protocol version, status code and reason phrase (in HTTP/1.x).
- Response headers: metadata and instructions.
- Optional body: returned representation.

## Common response headers
`Content-Type`, `Content-Length`, `Cache-Control`, `ETag`, `Last-Modified`, `Location`, `Set-Cookie`.

Try:
```bash
curl -i https://httpbin.org/status/404
```
