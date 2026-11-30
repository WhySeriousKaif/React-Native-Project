# CampusStore

A React Native mobile application for browsing
campus essentials.

## Assignment 1

- Created Expo application using TypeScript.
- Implemented CampusStore static homepage.
- Added header, tagline and campus location.
- Added search TextInput.
- Used SafeAreaView, ScrollView and Flexbox.
- Organized styling using StyleSheet.

## Assignment 2

- Controlled search TextInput using `useState`.
- Conditional rendering for Clear button and search preview.
- Typed Category model using TypeScript.
- Reusable `CategoryCard` component with callback props.
- 2-column grid layout using `flexWrap`.
- Product-agnostic callback with `Alert.alert`.

## Assignment 3

- Stack Navigation configured in root `_layout.tsx`.
- Tab Navigation (`Home` and `Explore`) configured in `(tabs)/_layout.tsx`.
- Dynamic route `/category/[id]` using `useLocalSearchParams`.
- Programmatic navigation using `useRouter().push()`.
- Category lookup using `find()` with fallback handling ("Category not found").
- Dynamic header title synced to selected category.

## Assignment 4

- Typed `Product` model with `categoryId` relationship.
- Mock catalog with 10 products (2 per category across 5 categories).
- Category-based product filtering via `products.filter()`.
- Reusable `ProductCard` component with image, name, quantity, price, and ADD button.
- Limit long product names using `numberOfLines={2}`.
- Interactive ADD button triggering a product-specific alert callback (`Alert.alert`).
- Product catalog rendered using `ScrollView` and `.map()`.

## Run locally

```bash
npm install
npx expo start
```

## Screenshots

Add Assignment 1, 2, 3, and 4 screenshots here.
