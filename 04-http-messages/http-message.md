# 04 - HTTP Messages

An HTTP message communicates between a client and server.

## Request message
```http
POST /users HTTP/1.1
Host: localhost:3000
Content-Type: application/json
Accept: application/json

{"name":"Asha"}
```

## Response message
```http
HTTP/1.1 201 Created
Content-Type: application/json
Cache-Control: no-store

{"id":101,"name":"Asha"}
```

## Main parts
- Start line: request line or status line.
- Headers: metadata such as content type and cache policy.
- Empty line: separates headers from the message body.
- Body: optional representation data.

HTTP/2 and HTTP/3 use binary framing rather than the textual message format shown above, but the concepts of fields, method/status and content remain relevant.
