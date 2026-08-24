# Travlr Getaways

Travlr Getaways is a full stack travel application created for CS 465. It contains two clients
backed by one Express and Mongoose application:

- The customer website runs at `http://localhost:3000` and renders server-side Handlebars views.
- The Angular administrator single-page application (SPA) runs at `http://localhost:4200` during
  development.
- The REST API is mounted at `http://localhost:3000/api` and persists trip and user records in
  MongoDB.

Customers can view travel packages without signing in. Authenticated administrators can add,
edit, and delete trips through the Angular SPA. Administrative mutations are protected on the
server with JSON Web Token (JWT) validation.

## Local setup

MongoDB must be running locally with a database named `travlr`. By default the app connects to
`mongodb://127.0.0.1/travlr`. Set `DB_HOST` to use another host/port, or set `MONGODB_URI` to provide
the full connection string.

The API intentionally has no source-controlled JWT signing key. Before running the application,
set `JWT_SECRET` to a private random value containing at least 32 characters. For example, generate
one in your terminal and export it for the current shell without saving it to the repository:

```sh
export JWT_SECRET="$(openssl rand -hex 32)"
```

Then install, seed, and start the Express application:

```sh
npm install
npm run seed
npm start
```

In a second terminal, start the Angular development server. Its proxy sends `/api` and `/images`
requests to Express on port 3000.

```sh
npm --prefix app_admin install
npm --prefix app_admin start
```

Use `POST /api/register` once to create an administrator account. Passwords must contain at least
eight characters and are stored only as a per-user salt and PBKDF2-SHA512 hash. After registration,
use the Angular login page; successful login stores a seven-day JWT in browser local storage.

## Verification commands

```sh
npm test
npm run build:admin
```

Trip reads are public. Creating, updating, and deleting trips require an
`Authorization: Bearer <token>` header obtained from `/api/login` or `/api/register`.

## Architecture

### Frontend approaches

This project gave me experience with three related frontend approaches. The customer-facing site
uses Express routes, controllers, and Handlebars templates to generate complete HTML responses on
the server. This approach works well for public content because the browser receives a finished
page, while partials allow common UI such as the header and footer to be reused. JavaScript on the
Node.js server coordinates routing, database access, API controllers, validation, and view models.

The administrative frontend is an Angular SPA. Unlike the server-rendered customer site, Angular
loads the application shell once and changes views through client-side routing. Angular services
request JSON from the Express API, and components update the interface without requiring a full
page reload. The SPA is a better fit for repeated management tasks such as listing, adding,
editing, and deleting trips, while the Express and Handlebars site provides a straightforward
customer browsing experience.

### Why MongoDB was used

The backend uses MongoDB because trip and user data map naturally to document-shaped records.
Mongoose schemas add validation and consistent data types while retaining the flexibility of a
NoSQL database. MongoDB also exchanges BSON/JSON-like documents with the Node.js application,
which reduces the amount of translation required between persistence, the REST API, and the
Angular client. This architecture can accommodate additions to travel records without requiring
the table migrations normally associated with a relational schema.

## Functionality

### JSON and JavaScript

JavaScript is a programming language with variables, functions, classes, control flow, and runtime
behavior. JSON is a text-based data-interchange format with a smaller set of valid value types and
no executable behavior. Although their object notation looks similar, JSON must follow stricter
syntax, including double-quoted property names and no functions or comments.

JSON connects the layers of Travlr Getaways. Express parses JSON request bodies from Angular, API
controllers validate the data and pass plain objects to Mongoose, and Mongoose documents are
serialized back into JSON responses. Angular's HTTP client converts those responses into objects
that conform to the `Trip` interface and displays them through components. The trip seed file also
uses JSON so the initial MongoDB records share the same shape as the API and frontend models.

### Refactoring and reusable components

I refactored the original static travel content into an MVC flow so trip data was no longer copied
into individual HTML pages. The travel controller now retrieves the same data exposed by the REST
API and passes it to a reusable Handlebars view. I also consolidated trip database behavior into a
Mongoose model and REST controllers, which gives both clients one authoritative data source.

On the Angular side, the `TripDataService` centralizes API URLs, HTTP methods, and authorization
headers. A reusable trip-card component owns the presentation of one trip, while one shared trip
form handles both add and edit routes. These reusable UI components reduce duplicated markup and
logic, make visual behavior consistent, isolate changes, and make the application easier to test
and maintain. Authentication was similarly separated into a service and route guard so login
state and token handling do not have to be reimplemented in every component.

## Testing

HTTP methods communicate the requested operation, while an endpoint identifies the resource on
which that operation is performed. Travlr uses GET for public trip retrieval, POST for creating a
trip, PUT for updating the trip identified by `tripCode`, and DELETE for removing it. Endpoint
testing must check more than a successful response. I tested request bodies, route parameters,
status codes, JSON content types, missing records, duplicate trip codes, invalid input, and
database failures. I also verified that unknown and malformed API requests return JSON errors
instead of accidental HTML error pages.

Security adds another set of cases. Public GET requests must continue to work without a token,
while trip mutations must return HTTP 401 when the bearer token is missing, invalid, or expired.
Registration and login tests verify input validation and authentication results. Password tests
confirm that plaintext credentials are not stored, and JWT tests confirm that signed tokens expire
and do not contain password hashes or salts. End-to-end testing covered registration, login,
authorized creation and update, persistence across a server restart, and authorized deletion.
The Angular tests additionally verify that public reads omit an authorization header and protected
writes include the stored bearer token.

## Reflection

This course helped me move from understanding frontend and backend concepts separately to building
and troubleshooting an integrated application. I practiced organizing an Express application with
MVC, designing RESTful routes, modeling and seeding MongoDB data with Mongoose, and consuming the
same API from both a server-rendered site and an Angular SPA. Adding authentication strengthened my
understanding of password hashing, JWTs, client-side authentication state, and the importance of
enforcing authorization on the server rather than only hiding controls in the browser.

The project also improved skills that transfer directly to professional software development:
reading an existing codebase before making changes, refactoring repeated logic into reusable
services and components, diagnosing integration failures across multiple layers, managing secrets
through environment variables, and verifying behavior with unit, API, build, and persistence
tests. Being able to explain architectural tradeoffs and demonstrate a complete data flow from UI
to database makes me a stronger candidate for full stack and software development roles. This
portfolio project provides concrete evidence that I can build, secure, test, and document a
multi-client web application rather than working on isolated code exercises.
