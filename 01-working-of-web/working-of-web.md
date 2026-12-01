# 01 - Working of the Web

## Request-response lifecycle
1. A user enters a URL in a browser.
2. The browser resolves the domain name using DNS.
3. A connection is established with the server (TCP; TLS is also negotiated for HTTPS).
4. The browser sends an HTTP request.
5. The server processes the request and may access a database or another service.
6. The server sends an HTTP response with a status code, headers and optional body.
7. The browser interprets the response and renders the page.

## Example
When visiting `https://example.com/products?category=books`:
- Scheme: `https`
- Host: `example.com`
- Path: `/products`
- Query string: `category=books`

## Key terms
- Client: browser, mobile app or another program making a request.
- Server: software that receives requests and sends responses.
- DNS: translates domain names into IP addresses.
- TLS: protects data in transit for HTTPS.
- HTTP: application-layer protocol used for communication.

## Try it
```bash
curl -v https://example.com
```
Observe DNS/connection details, request headers and response headers in the verbose output.
