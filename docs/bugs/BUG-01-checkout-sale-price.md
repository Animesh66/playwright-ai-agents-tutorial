# BUG-01: The checkout shows the full price for a sale product

**Severity:** high, the customer sees two different prices on one page

## Steps

1. Sign in.
2. Open http://localhost:5173/shop.
3. Add "Mechanical Keyboard" to the cart. It is on sale: $103, before $129.
4. Open the cart. It shows $103.
5. Click "Proceed to Checkout".

## Expected

The order summary shows "Mechanical Keyboard × 1" with **$103**.

## Actual

The line shows **$129**, but the subtotal and the total show **$103**.

## Notes

- A product without a sale price is shown correctly.
- Charter: `docs/charters/cart-and-checkout.md`
