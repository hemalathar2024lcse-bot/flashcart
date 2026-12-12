# FlashCart

Flipkart-style storefront with a scenario prompt on top. Type something like
"Going to a friend's birthday party tonight, budget ₹3000, I'm a girl" and FlashCart builds
a full set (outfit, footwear, accessories, fragrance, bag) that stays within the budget.

## Run the app locally

Requires Java 21+, Maven, and Node.js/npm.

Start the Spring Boot API:
```bash
mvn -f backend/pom.xml spring-boot:run
```

In another terminal, start the frontend:
```bash
npm install
npm run dev
```

Open http://localhost:5173. Vite forwards `/api` requests to `http://localhost:8080`.
The product API is available at http://localhost:8080/api/products. The backend loads its
initial catalogue from `backend/src/main/resources/products.json`; products are in memory
and reset to that seed whenever the backend restarts.

The frontend shows an error and a retry button if it cannot reach the product API. The cart
and login remain browser-local; this backend currently provides the catalogue only.

## Build and configure

Run `mvn clean install` from the repository root to build the frontend and backend and run
the backend tests. For a deployed frontend on a different origin, set
`VITE_API_BASE_URL` to the backend base URL when building the frontend and set
`FLASHCART_CORS_ALLOWED_ORIGINS` to the frontend origin for the backend.
