# ALTEN - Inditex tech assesment - Category Path Finder

A TypeScript solution to recursively find the complete path of a category within a hierarchical category structure.

## 📋 Description

This project implements a `getCategoryPath` function that searches for a category by name within a nested structure and returns its complete path (e.g., `/category1/category3/category4`).

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

This will install all necessary dependencies including TypeScript, Vitest, and Node.js.

### 2. Build the project

```bash
npm run build
```

This command compiles TypeScript files to JavaScript in the `dist/` folder.

### 3. Run the demo

```bash
npm run start
```

Runs the compiled demo file showing examples of how `getCategoryPath` works with sample categories.

**Expected output:**
```
=== Demo getCategoryPath ===

Searching "category4":
Result: /category1/category3/category4
Expect: /category1/category3/category4

Searching "category2":
Result: /category1/category2
Expect: /category1/category2

Searching "category5":
Result: /category5
Expect: /category5

Searching "category6" (not found):
Result: null
Expect: null

```

## 🧪 Run the Tests

To run tests with Vitest:

```bash
npm test
```

This will run all tests in `src/**/*.spec.ts`.

**Expected output:**
```
 ✓ src/index.spec.ts (5 tests)

 Test Files  1 passed (1)
      Tests  5 passed (5)
```

### Usage example:

```typescript
import { getCategoryPath, categories } from './index';

const path = getCategoryPath(categories, 'category4');
console.log(path); // /category1/category3/category4
```

## 📦 Available Scripts

| Script | Description |
|--------|------------|
| `npm install` | Install dependencies |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run the demo |
| `npm test` | Run the tests |

## 🛠️ Technologies Used

- **TypeScript** - Typed programming language
- **Vitest** - Fast and modern testing framework
- **Node.js** - JavaScript runtime
