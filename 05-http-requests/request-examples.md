# 05 - HTTP Requests

A request communicates the desired operation and the resource to the server.

## Example request
```http
GET /products/25 HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer <token>
```

## Useful request headers
| Header | Purpose |
|---|---|
| Host | Target host in HTTP/1.1 |
| Accept | Response media types the client can handle |
| Content-Type | Media type of the request body |
| Authorization | Credentials or access token |
| User-Agent | Identifies the client software |

## Inspect with cURL
```bash
curl -v https://httpbin.org/get
curl -i https://httpbin.org/headers
```
Do not publish real access tokens in screenshots or Git history.
