# Sale items: test plan

**Requirement:** `docs/requirements/sale-items.md`
**Seed:** `tests/ui/seed.spec.ts`

Checked in the shop: 13 of 40 products are on sale. "Mechanical Keyboard" costs $129, on sale $103. "Coffee Maker" is not on sale, $99.

## 1. Shop page

### 1.1 A sale product shows the badge and both prices (rule 1)

1. Open the shop page.
   - expect: the card "Mechanical Keyboard" has the badge "SALE"
   - expect: the card shows $129 and $103

### 1.2 A normal product shows the badge NEW and one price (rule 2)

1. Open the shop page.
   - expect: the card "Coffee Maker" has the badge "NEW"
   - expect: the only price is $99

## 2. Cart

### 2.1 The cart total uses the sale price, also for two pieces (rules 3 and 4)

1. Add "Mechanical Keyboard" to the cart and open the cart with a click.
   - expect: the product shows $129 and "$103 each"
   - expect: the total is $103
2. Click "+".
   - expect: the total is $206

## 3. Checkout

### 3.1 The checkout has the same total as the cart (rule 5)

1. Add "Mechanical Keyboard" to the cart, open the cart, click "Proceed to Checkout".
   - expect: the total is $103

### 3.2 The order summary shows the sale price (rule 5)

1. The same steps as in 3.1.
   - expect: the line "Mechanical Keyboard × 1" shows $103

## Open questions

- The home page and the product page show $129 without a sale badge. Is this correct? The requirement does not say it.
- The cart is empty after a page reload. Is this wanted?
