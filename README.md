# Simple Product Dashboard

A React + Vite assignment demonstrating functional components, `useState`, props, controlled inputs, conditional rendering, list keys, and `children` composition (with no `useEffect`, API calls, Context, or external UI libraries).

## File Organization
- `index.html`: Root HTML document mounting `#root`.
- `src/main.jsx`: React entry point rendering `App`.
- `src/App.jsx`: Root component holding `showProducts` and `name` state, controlled input, toggle button, greeting, and conditional `<ProductList />`.
- `src/components/ProductList.jsx`: Holds the static `PRODUCTS` array and maps each item to `<Product />` using `product.id` as the key.
- `src/components/Product.jsx`: Stateless display component receiving `title` and `price` props inside `<Card />`.
- `src/components/Card.jsx`: Generic layout wrapper rendering `children` with border, padding, and margin.

## Challenges Faced
- Keeping state centralized in `App.jsx` while keeping `Product` purely prop-driven and `Card` unaware of domain content.
- Using functional state updates (`setShowProducts((prev) => !prev)`) and stable `id` keys rather than array indices.