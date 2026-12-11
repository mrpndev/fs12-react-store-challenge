# TechHub React Challenge

Build a responsive TechHub product catalog in React. This starter is designed for a focused three-hour session and practices the topics from React Week: Vite, components, props, `useState`, and mapping over arrays to render repeated UI.

## Start here

From your terminal, go to the folder where your class projects live:

```bash
cd codecademy/fullstack12/unit-6-react
git clone <the repository URL provided by your instructor> techhub-react-challenge
cd techhub-react-challenge
npm install
npm run dev
```

Open the local address printed by Vite. Keep the development server running while you work. The instructor has not published a GitHub repository for this starter in this package, so use the actual repository URL supplied in class. If you downloaded a ZIP instead, unzip it inside `codecademy/fullstack12/unit-6-react`, rename the folder to `techhub-react-challenge`, and run the same `npm install` and `npm run dev` commands.

## What you are building

Turn the starter catalog into a polished storefront for TechHub, a shop for technology and desk gear. You will work with the existing product data, split the interface into components, pass information through props, use state for at least one interaction, and use `.map()` to render the product cards.

The starter already includes a working baseline: a Vite React JavaScript app, Bootstrap, a separate product dataset, a header with search state, and a responsive product grid. Treat the baseline as scaffolding. The challenge is to improve it and make the key behaviors your own.

## Project conventions

Keep each component in its own folder with its matching stylesheet:

```text
src/components/ComponentName/ComponentName.jsx
src/components/ComponentName/ComponentName.css
```

Put reusable catalog data in `src/data/products.js`. Keep global styles in `src/styles.css`. You may add folders such as `CategoryFilter`, `CartSummary`, or `ProductDetails` when your design needs them.

## Three-hour plan

### Phase 1 — Understand and personalize (20–30 minutes)

1. Run the app and click through the existing interface.
2. Read `src/main.jsx`, then trace how `App` renders `Header`, `ProductGrid`, and `ProductCard`.
3. Inspect the product objects in `src/data/products.js`.
4. Choose a visual direction: colors, type scale, spacing, and card style. Update the starter so it feels like your own TechHub storefront.

### Phase 2 — Components and props (35–45 minutes)

1. Keep the interface broken into small, focused components.
2. Make sure `ProductGrid` receives its products through props.
3. Make sure `ProductCard` receives one product through props and displays its fields dynamically.
4. Add at least one meaningful prop of your own, such as a badge label, featured flag, or button text.
5. Add an empty-state message when there are no products to show.

### Phase 3 — Lists and state (45–55 minutes)

1. Use `.map()` to render the product cards. Do not copy and paste a card for every product.
2. Give each mapped card a stable `key` based on the product data.
3. Use `useState` for at least one user-controlled behavior. The starter includes search state; you may improve it or replace it with category selection, a favorites toggle, a cart count, or another interaction.
4. Make the UI visibly respond when the state changes.
5. If you add a callback prop, keep the data flow understandable: the component that owns state should pass a function down to the component that needs to trigger the update.

### Phase 4 — Polish and test (35–45 minutes)

1. Check the layout at narrow, medium, and wide browser widths.
2. Check keyboard focus and readable color contrast.
3. Add useful `alt` text or accessible labels for interactive and visual elements.
4. Test an empty search or filter result, and test your main interaction more than once.
5. Run `npm run build` before you finish and fix any errors.

## Required acceptance criteria

Your submission should satisfy all of the following:

- The project runs with `npm run dev` and builds successfully with `npm run build`.
- It is a Vite JavaScript React project, not a static HTML-only page.
- The page is divided into multiple React components, including a header, a product-list area, and a reusable product-card component.
- Product information lives in a separate data file and is passed into components with props.
- A repeated product UI is rendered with `.map()` and uses a stable `key`.
- The app uses `useState` for a visible interaction, such as search, filtering, favorites, or a cart count.
- The interaction works for both normal results and an empty-result state.
- Product cards are generated from data rather than duplicated by hand.
- Each component follows the `src/components/ComponentName/ComponentName.jsx` and matching `.css` folder convention.
- The layout is usable on mobile and desktop and includes clear visual hierarchy.
- Buttons, inputs, and other interactive controls have accessible names and sensible behavior.

## Optional stretch goals

Only attempt these after the core requirements are working:

- Add category filter buttons generated from the dataset.
- Add a favorites feature with a favorite count and a favorites-only view.
- Add a cart count and an “Add to cart” action. Keep cart state in `App` and pass a callback down.
- Add a product details panel or modal for the selected product.
- Add sorting by price or name.
- Add a responsive navigation menu or a dark-mode toggle.
- Add a loading state or a friendly error state, even though the starter data is local.

## Helpful React reminders

- A component is a JavaScript function that returns JSX.
- Props are values passed from a parent component to a child component.
- `useState` returns the current value and a setter function: `const [value, setValue] = useState(initialValue)`.
- State updates should use the setter; do not mutate the state variable directly.
- When rendering an array, use `.map()` and give each result a stable `key`.
- If shared state feels confusing, finish search or filtering first. Shared state and callback props are optional extension practice for this challenge.

## Suggested final check

Before turning it in, explain your app to a classmate or instructor in one minute: what your components are, which props they receive, which state you own, and where the product list is mapped. Then make one final commit with a message such as `Complete TechHub React challenge`.
