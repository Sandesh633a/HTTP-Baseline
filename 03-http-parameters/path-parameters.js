// Path parameters identify a particular resource.
// Example route: /users/:userId
function getUserPath(userId) {
  return `/users/${encodeURIComponent(String(userId))}`;
}

console.log(getUserPath(101)); // /users/101
console.log(getUserPath("user 22")); // /users/user%2022

// Difference:
// /users/101?include=orders
// 101 is a path parameter; include is a query parameter.
