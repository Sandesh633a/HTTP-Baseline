// Common HTTP methods and their typical purpose.
const methods = {
  GET: "Retrieve a representation. Safe and idempotent.",
  HEAD: "Like GET, but asks for headers without response content.",
  POST: "Submit data for processing or resource creation. Not generally idempotent.",
  PUT: "Create or replace the target resource. Idempotent.",
  PATCH: "Apply a partial modification. Idempotency depends on the operation.",
  DELETE: "Delete the target resource. Idempotent by definition.",
  OPTIONS: "Discover communication options, often used for CORS preflight.",
  TRACE: "Diagnostic loop-back method; commonly disabled for security."
};

for (const [method, purpose] of Object.entries(methods)) {
  console.log(`${method.padEnd(8)} ${purpose}`);
}

// Idempotent means repeating the same request has the same intended effect
// as making it once. It does not mean every response must be identical.
