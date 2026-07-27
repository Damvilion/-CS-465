# Module Three JSON Rendering Design

## Goal

Complete the CS 465 Module Three Travlr Getaways requirements by moving
customer-facing trip data out of JavaScript and into valid JSON, while
preserving the existing Express, Handlebars, MVC, visual, and routing behavior.

## Architecture

The existing customer-facing request flow remains:

1. Express mounts `app_server/routes/travel.js` at `/travel`.
2. The travel route delegates `GET /` to the travel controller.
3. The controller reads and parses `data/trips.json`.
4. The controller passes the resulting `trips` array to `travel.hbs`.
5. The view renders one table row per trip using `{{#each trips}}`.

The JSON file will live at `data/trips.json`, matching the location prescribed
by the Module Three Full Stack Guide. The controller will use Node's built-in
filesystem module and will not introduce a new dependency or data directory.

## Data

All five trip records currently hard-coded in
`app_server/controllers/travel.js` will move to `data/trips.json`. Their IDs,
names, lengths, start dates, resorts, and prices will remain unchanged.

The file will contain a top-level JSON array with double-quoted keys and string
values. It will contain no JavaScript syntax, comments, or trailing commas.

## Views and Appearance

The existing `app_server/views/travel.hbs` loop, table structure, CSS classes,
navigation, header, footer, and static asset paths will remain intact. Only
changes needed to support or verify JSON-backed rendering will be made.

The homepage and its existing route/controller/view flow will not be
redesigned.

## Error Handling

Malformed or missing trip data will fail visibly during request processing
instead of silently rendering misleading content. Automated validation will
parse the JSON directly so malformed submission data is caught before runtime
verification.

## Testing

Verification will cover:

- `data/trips.json` parses as valid JSON and contains the expected records.
- The `/travel` route delegates to the travel controller.
- The controller loads the JSON file and passes its records to the HBS view.
- The rendered `/travel` response contains every trip and no Handlebars errors.
- `/` and `/travel` return successful responses.
- Referenced CSS and image assets return successfully.
- Existing npm scripts run without adding dependencies.

Runtime checks will use the existing `npm start` script and direct HTTP
requests. Tests may use Node's built-in test runner already configured by
`npm test`.

## Scope

This change will not add search behavior, APIs, databases, packages, UI
redesigns, ZIP output, or edits to `node_modules`. It will leave unrelated
working-tree changes untouched.
