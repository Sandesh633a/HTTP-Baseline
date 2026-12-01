// In modern HTTP terminology, "message body" and "representation data"
// are generally preferred over the older, broad term "entity".
const jsonRepresentation = {
  contentType: "application/json",
  body: JSON.stringify({ id: 7, title: "Learning HTTP" })
};

const textRepresentation = {
  contentType: "text/plain; charset=utf-8",
  body: "Hello from an HTTP response"
};

console.log(jsonRepresentation);
console.log(textRepresentation);

// Content-Type describes the representation's media type.
// Content-Length, when present, describes the message content length in bytes.
console.log("JSON bytes:", Buffer.byteLength(jsonRepresentation.body));
