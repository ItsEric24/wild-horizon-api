# Vanilla Node.js API

A simple REST-style API built using the native Node.js `http` module without frameworks like Express.

This project demonstrates how to:

- Create an HTTP server using vanilla Node.js
- Handle routes manually
- Work with query parameters
- Work with path parameters
- Send JSON responses
- Parse URLs using the `URL` class
- Build simple API endpoints without external libraries

---

# Project Structure

```bash
project/
│
├── main.js
├── db.js
├── utils.js
└── package.json
```

---

# Technologies Used

- Node.js
- Native `http` module
- JavaScript (ES Modules)

---

# How the Server Works

The server is created using:

```js
import http from "node:http";

const app = http.createServer((req, res) => {
  // Handle requests here
});
```

The `createServer()` method listens for incoming HTTP requests and provides:

- `req` → Incoming request object
- `res` → Response object

---

# Running the Server

## 1. Install Node.js

Download Node.js from:

https://nodejs.org

---

## 2. Start the Server

```bash
node main.js
```

If successful, you should see:

```bash
Hello, listening from the server
```

The server runs on:

```bash
http://localhost:8000
```

---

# API Endpoints

---

## GET `/api`

Returns all destinations.

### Example

```bash
http://localhost:8000/api
```

---

## GET `/api?continent=Africa`

Filters data using query parameters.

### Example

```bash
http://localhost:8000/api?continent=Africa
```

### How It Works

The server extracts query parameters using:

```js
const urlObj = new URL(req.url, `http://${req.headers.host}`);

const queryObj = Object.fromEntries(urlObj.searchParams);
```

---

## GET `/api/continent/<continentName>`

Filters destinations by continent.

### Example

```bash
http://localhost:8000/api/continent/Europe
```

### How It Works

The path parameter is extracted manually:

```js
let continentValue = req.url.split("/")[3];
```

---

## GET `/api/country/:countryName`

Filters destinations by country.

### Example

```bash
http://localhost:8000/api/country/South%20Africa
```

### Handling Spaces in URLs

The server uses:

```js
decodeURIComponent(req.url)
```

This converts encoded URL values like:

```txt
South%20Africa
```

into:

```txt
South Africa
```

---

# Sending JSON Responses

Responses are returned using a utility function:

```js
sendJSONResponse(res, 200, data);
```

Example implementation:

```js
export const sendJSONResponse = (res, statusCode, payload) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET");  
  res.statusCode = statusCode;
  res.write(JSON.stringify(payload));
  res.end();
};
```

---

# Route Handling

Since this project uses vanilla Node.js, routing is handled manually using:

```js
if () {}
else if () {}
else {}
```

Example:

```js
if (urlObj.pathname === "/api" && req.method === "GET") {
  // Handle request
}
```

Unlike frameworks such as Express, Node.js does not provide built-in routing.

---

# Error Handling

If a route does not exist, the server returns a `404` response.

Example response:

```json
{
  "error": "Not Found",
  "message": "The requested route does not exist"
}
```

---

# Example Request Flow

1. Client sends request
2. Node.js server receives request
3. URL is parsed
4. Route is checked
5. Data is filtered
6. JSON response is returned

---

# What You Learn From This Project

This project helps you understand what frameworks like Express do behind the scenes.

You learn:

- How HTTP servers work
- How requests and responses work
- Manual routing
- URL parsing
- Query parameters
- Path parameters
- JSON APIs
- HTTP methods
- Response headers

---

# Conclusion

This project is a great way to understand backend fundamentals before using frameworks like Express.

By building APIs manually with the native Node.js `http` module, you gain a deeper understanding of how web servers and backend systems actually work under the hood.