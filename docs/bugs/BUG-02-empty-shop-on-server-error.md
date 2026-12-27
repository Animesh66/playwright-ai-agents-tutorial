# BUG-02: The shop shows "0 items" when the server has an error

**Severity:** medium, the customer thinks that the shop is empty

## Steps

1. Let `GET /api/products` answer with the status 500 (mocked with Playwright MCP).
2. Open http://localhost:5173/shop.

## Expected

A message such as "We could not load the products", and a way to try again.

## Actual

The page shows "0 items" and no message. The error is only in the browser console.
