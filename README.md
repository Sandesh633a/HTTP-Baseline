# HTTP Fundamentals

A hands-on repository covering how the web works and how HTTP is used by clients and servers.

## Topics
1. Working of the Web
2. What is HTTP?
3. HTTP parameters (path, query, headers, body)
4. HTTP messages
5. HTTP requests
6. HTTP responses
7. HTTP entity / message body
8. HTTP methods
9. HTTP caching
10. URL encoding
11. HTTP security
12. Content negotiation
13. HTTP status codes
14. Practical REST API

## Tech stack
- JavaScript (Node.js)
- Express
- Fetch API
- cURL

## Setup
```bash
npm install
npm start
```
The API runs at `http://localhost:3000`.

## Try the examples
```bash
# Health check
curl -i http://localhost:3000/

# Query parameters
curl -i "http://localhost:3000/search?q=http&page=2"

# Path parameter
curl -i http://localhost:3000/users/101

# Request body (POST)
curl -i -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha","email":"asha@example.com"}'

# Update and delete
curl -i -X PUT http://localhost:3000/users/101 \
  -H "Content-Type: application/json" \
  -d '{"name":"Asha Updated","email":"asha@example.com"}'
curl -i -X DELETE http://localhost:3000/users/101

# Content negotiation
curl -i http://localhost:3000/format -H "Accept: text/plain"
curl -i http://localhost:3000/format -H "Accept: application/json"

# Cache headers
curl -i http://localhost:3000/cache

# URL encoding
curl -i "http://localhost:3000/echo?q=hello%20world"
```

## Important notes
- HTTP is an application-layer protocol. HTTPS is HTTP protected by TLS.
- HTTP is stateless by design; cookies, sessions and tokens can add application state.
- `GET` should be safe and idempotent. `PUT` and `DELETE` are idempotent by definition; `POST` is not generally idempotent.
- A `304 Not Modified` response is used in conditional requests and normally has no response body.
- Never put passwords, API keys or other secrets in URLs.
- This repository is for learning. The demo server is not production-hardened.

## Learning outcome
After completing this repository, I can explain the HTTP request-response cycle, inspect messages and headers, use HTTP methods, interpret status codes, encode URL data, implement basic caching and content negotiation, and apply fundamental web security practices.
