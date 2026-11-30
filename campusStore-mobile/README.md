# CampusStore Mobile

CampusStore is a React Native mobile application for browsing campus essentials such as stationery, study gear, snacks, bottles and room essentials.

The project was developed progressively through five assignments in a single repository.

## Technology Stack

- React Native
- Expo
- TypeScript
- Expo Router
- StyleSheet
- Local mock data

## Getting Started

```bash
npm install
npx expo start
```

Open the application using Expo Go or a supported mobile simulator.

## Assignment Milestones

| Assignment | Features | Git Tag |
| ---------- | -------- | ------- |
| A1 | Static homepage, header, search input and scrolling | `assignment-1` |
| A2 | Controlled search, conditional rendering and category cards | `assignment-2` |
| A3 | Stack, tabs and dynamic category navigation | `assignment-3` |
| A4 | Typed product data, filtering and reusable product cards | `assignment-4` |
| A5 | FlatList, product counts, empty states and invalid category handling | `assignment-5` |

## Navigation Flow

```
Root Stack
├── Tab Navigator
│   ├── Home
│   └── Explore
└── Category Details
    └── Dynamic route: /category/[id]
```

The Home screen passes the selected category ID using `router.push()`. The category screen receives the ID using `useLocalSearchParams()`, finds the corresponding category and filters its products.

## Folder Structure

```
src/
├── app/
│   ├── _layout.tsx
│   ├── (tabs)/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── explore.tsx
│   └── category/
│       └── [id].tsx
├── components/
│   ├── CategoryCard.tsx
│   └── ProductCard.tsx
└── data/
    ├── categories.ts
    └── products.ts
```

## TypeScript Models

```typescript
type Category = {
  id: string;
  name: string;
  image: ImageSourcePropType | string;
};

type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: ImageSourcePropType | string;
};
```

Each product references its category using `categoryId`.

## Test Scenarios

- Application opens successfully.
- Search input updates the search preview.
- Clear button resets the search input.
- Whitespace-only input does not display a preview.
- Category cards navigate to the correct dynamic screen.
- Products are filtered using the selected category ID.
- ADD displays a product-specific placeholder alert.
- Valid empty categories display an empty catalog message.
- Invalid category IDs display a category-not-found message.
- Back navigation and Home/Explore tabs work.
- Product catalog displays two columns using FlatList virtualization.

## Screenshots

Add the actual screenshots captured for each assignment here.

## Project Scope

This application is a browsing interface. Authentication, backend APIs, persistent storage, payment processing and actual cart management are outside the assignment scope.

The ADD button displays a placeholder alert only.
