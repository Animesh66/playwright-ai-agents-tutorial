# Product search: test plan

**Requirement:** `docs/requirements/product-search.md`
**Seed:** `tests/ui/seed.spec.ts`

## 1. Product search

### 1.1 The search starts with the second letter (rule 1)

1. Write "wa" in the search field.
   - expect: the list shows products
2. Delete one letter, so that only "w" is left.
   - expect: no list

### 1.2 Small and capital letters find the same products (rule 2)

1. Search for "watch", and then for "WATCH".
   - expect: both times 2 products, one of them is "Smart Watch Series 7"

### 1.3 The list shows at most 5 products, names first (rule 3)

1. Search for "co".
   - expect: 5 products, the first one is "Coffee Maker"

### 1.4 A click opens the product and empties the field (rule 4)

1. Search for "coffee maker" and click the result.
   - expect: the page of "Coffee Maker" is open
   - expect: the search field is empty

### 1.5 No list for an unknown product (rule 5)

1. Search for "coffee".
   - expect: the list shows products
2. Search for "zzz".
   - expect: no list

## Open questions

- Can a customer open a result with the keyboard? The list has no role and no focus, so I could not do it.
