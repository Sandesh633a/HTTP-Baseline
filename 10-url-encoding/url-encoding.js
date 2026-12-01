const original = "coffee & tea / 50%";

const encodedComponent = encodeURIComponent(original);
console.log("Encoded:", encodedComponent);
console.log("Decoded:", decodeURIComponent(encodedComponent));

// URLSearchParams encodes query parameter values for you.
const params = new URLSearchParams({
  q: original,
  page: "2"
});
console.log("Query string:", params.toString());

// encodeURIComponent is useful for an individual path/query component.
// Avoid encoding an entire URL as one component.
