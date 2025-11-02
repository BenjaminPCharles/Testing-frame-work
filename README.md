# Testing-frame-work

A simple project inspired by **Jest** to understand how test libraries work

## Usage

Add the project as a dependency in your package.json for the project where you want to run tests: 

```json
 "scripts": {
    "test": "test-framework"
  },
 "dependencies": {
    "testing-frame-work": "file:path-of-this-project"
  },
```

Now you can install it with: 

```bash
  pnpm install 
```
```bash
  yarn install 
```
```bash
  npm install 
```


Finally, create a `.test.ts` or `.test.js` file and try any features you want:
```typescript
import { test, expect, describe } from '@your-org/testing-frame-work'


// Test 
describe("some text", () => {
  test("", () => {})
  ...
})
```

## FEATURES

Describe
- `describe(description, tests)`

Expect
- `expect(value).toBe(expected)`
- `expect(value).toEqual(expected)`
- `expect(value).toThrow(expected)`

(Not) Expect
- `expect(value).not.toBe(expected)`
- `expect(value).not.toEqual(expected)`
- `expect(value).not.toThrow(expected)`


## Execution Flow

```
┌─────────────────────────────────────┐
│  CLI calls runTests()               │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  1. Register TypeScript loader      │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  2. Find all *.test.ts files        │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  3. Import each file                │
│     → describe() is called          │
│     → Promise added to registry     │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  4. Wait for Promise.all(registry)  │
│     → All tests execute             │
└──────────────┬──────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  5. Execution ends                  │
└─────────────────────────────────────┘
```