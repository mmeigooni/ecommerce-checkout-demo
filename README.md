# eCommerce Checkout Demo

This repository simulates checkout/payment code for PR-based review demos.

This branch is a lightweight smoke-test PR for integration validation.

## Modules

- `src/checkout/endpoint.ts`: express checkout handler
- `src/checkout/retry.ts`: retry utilities with exponential backoff
- `src/payments/charge.ts`: payment charge adapter
