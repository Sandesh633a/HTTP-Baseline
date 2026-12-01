# Practical HTTP API

This mini API brings the concepts together.

## Run
From the repository root:
```bash
npm install
npm start
```

## Endpoints
| Method | Endpoint | Demonstrates |
|---|---|---|
| GET | `/` | Basic response |
| GET | `/search?q=term&page=1` | Query parameters |
| GET | `/users/:id` | Path parameters |
| POST | `/users` | Create, JSON request body, 201 |
| PUT | `/users/:id` | Replace/update |
| PATCH | `/users/:id` | Partial update |
| DELETE | `/users/:id` | Delete, 204 |
| POST | `/inspect` | Request headers and body |
| GET | `/cache` | Cache-Control |
| GET | `/etag-demo` | ETag and conditional request |
| GET | `/format` | Content negotiation |

## Test with cURL
```bash
curl -i http://localhost:3000/
curl -i "http://localhost:3000/search?q=javascript&page=1"
curl -i http://localhost:3000/users/101
curl -i -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Meera","email":"meera@example.com"}'
curl -i http://localhost:3000/format -H "Accept: text/plain"
```

This is an educational in-memory API, not a production service. Add persistent storage, authentication, authorization, rate limiting, robust validation and production security configuration before real deployment.
