# TechHub React Challenge

Build a responsive TechHub product catalog in React. This starter is designed for a focused three-hour session and practices the topics from React Week: Vite, components, props, `useState`, and mapping over arrays to render repeated UI.

## Start here: fork, clone, and run

You should work from your own fork so you can commit and push your changes without changing the instructor's repository.

1. Open the instructor's GitHub repository in your browser.
2. Click **Fork** and create the fork in your own GitHub account. Do not clone the instructor's original repository.
3. On your fork, click **Code**, copy the HTTPS clone URL, and then run the following commands in your terminal. Replace `<your-fork-url>` with the URL you copied:

```bash
cd codecademy/fullstack12/unit-6-react
git clone <your-fork-url> techhub-react-challenge
cd techhub-react-challenge
npm install
npm run dev
```

For example, the clone command will look similar to `git clone https://github.com/your-username/techhub-react-challenge.git techhub-react-challenge`. Do not type that example URL literally; use the URL for your fork.

When Vite starts, open the local URL it prints, usually `http://localhost:5173`. Leave that terminal running while you work. Stop the server with `Ctrl+C` when you are finished. If you downloaded the project as a ZIP instead, place the unzipped `techhub-react-challenge` folder inside `codecademy/fullstack12/unit-6-react`, then run `npm install` and `npm run dev` from inside that folder.

## What you are building

Turn the starter catalog into a polished storefront for TechHub, a shop for technology and desk gear. You will work with the existing product data, split the interface into components, pass information through props, use state for at least one interaction, and use `.map()` to render the product cards.

The starter intentionally contains only scaffolding: a Vite React JavaScript app, Bootstrap, a separate product dataset, component folders, and TODO comments. It does not provide the completed catalog, search, filtering, or state solution. Build those pieces yourself.

## Understand the starter before coding

The entry point is `src/main.jsx`. It loads Bootstrap and global styles, then renders the `App` component. `App` is intentionally inside its own folder:

```text
src/components/App/App.jsx
src/components/App/App.css
```

This is slightly different from a common beginner setup where `App.jsx` sits directly inside `src`. In this project, every component—including the top-level `App` component—gets its own folder and its own matching CSS file. Keep that convention when you add or move components.

The starter currently gives you component shells, not the completed storefront. Your job is to connect them:

```text
src/main.jsx                 entry point
src/components/App/          top-level page component
src/components/Header/       site header area
src/components/ProductGrid/  product list/container
src/components/ProductCard/  one reusable product card
src/data/products.js         separate product dataset
src/styles.css               global styles
```

The data is deliberately stored outside the components. Bring it into the component that owns the catalog with an import:

```jsx
import { products } from '../../data/products'
```

From `src/components/App/App.jsx`, `../../data/products` means “go up from `App` to `components`, up again to `src`, then into `data/products.js`.” After importing it, pass the array to `ProductGrid` as a prop. Then `ProductGrid` can pass one product at a time to `ProductCard` while it maps over the array.

Helpful path hint:

```jsx
// App.jsx
<ProductGrid products={products} />

// ProductGrid.jsx
function ProductGrid({ products }) {
  // TODO: products.map(...)
}
```

Do not copy the product objects into a component. Keep the source of truth in `src/data/products.js`.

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
3. Use `useState` for at least one user-controlled behavior. The starter does not provide a completed state interaction; choose search, category selection, a favorites toggle, a cart count, or another interaction.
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

## Hints if you get stuck

### Hint 1: Start with the data flow

Import `products` in `App.jsx`, pass it to `ProductGrid`, and confirm that the prop arrives before adding state or styling.

### Hint 2: Map in the list component

The list component should map over the array. Each mapped item should render one `ProductCard` and use the product's `id` as its `key`:

```jsx
{products.map((product) => (
  <ProductCard key={product.id} product={product} />
))}
```

### Hint 3: Destructure props in the card

The card can receive one object and read its fields:

```jsx
function ProductCard({ product }) {
  return <h3>{product.name}</h3>
}
```

The available fields are visible in `src/data/products.js`, including `name`, `category`, `price`, `emoji`, and `description`.

### Hint 4: Add state where the interaction belongs

If search state lives in `App`, keep the input value there, derive a filtered array, and pass that filtered array to `ProductGrid`. If a child needs to change state owned by `App`, pass a callback prop down to that child.

### Hint 5: Conditional rendering

An empty search or filter result should show a helpful message. One simple pattern is:

```jsx
{products.length === 0 && <p>No products found.</p>}
```

Only add this after the normal mapped list works.

## Suggested final check

Before turning it in, explain your app to a classmate or instructor in one minute: what your components are, which props they receive, which state you own, and where the product list is mapped. Then make one final commit with a message such as `Complete TechHub React challenge`.
