# 02 - What is HTTP?

HTTP (Hypertext Transfer Protocol) is an application-layer protocol used to transfer representations of resources between clients and servers.

## Characteristics
- Client-server protocol
- Stateless by design
- Extensible through headers
- Supports different methods and media types
- HTTP/1.1, HTTP/2 and HTTP/3 have different transport and framing characteristics

## HTTP vs HTTPS
HTTP does not itself encrypt traffic. HTTPS is HTTP carried over TLS, providing encryption, integrity and server authentication.

## Example
```http
GET /products HTTP/1.1
Host: localhost:3000
Accept: application/json
```
