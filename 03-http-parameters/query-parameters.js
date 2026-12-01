// Query parameters are commonly used for filtering, searching and pagination.
const url = new URL("https://api.example.com/products?q=phone&page=2&limit=10");

console.log("Search:", url.searchParams.get("q"));
console.log("Page:", Number(url.searchParams.get("page")));
console.log("Limit:", Number(url.searchParams.get("limit")));

// Build a URL safely instead of concatenating untrusted strings.
const searchUrl = new URL("https://api.example.com/search");
searchUrl.searchParams.set("q", "wireless headphones & speakers");
searchUrl.searchParams.set("page", "1");
console.log(searchUrl.toString());
