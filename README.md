# spreadIf

Conditionally spread objects or arrays with a clean, type-safe API.

## API

### `spreadIf<T>(condition, value): Result<T>`

- `condition` - Any value. Truthy values return the spread value, falsy values return an empty object/array.
- `value` - The value to spread, or a callback returning the value.

Returns an object/array that can be spread, with an additional `.else()` method.

### `.else(fallback): T`

- `fallback` - The fallback value, or a callback returning the fallback.

Returns the original value if the condition was truthy, otherwise returns the fallback.

## Usage

### Basic spreading

```typescript
import { spreadIf } from "spreadif";

const isAdmin = true;

const user = {
  name: "John",
  ...spreadIf(isAdmin, { role: "admin", permissions: ["read", "write"] }),
};
// { name: "John", role: "admin", permissions: ["read", "write"] }
```

When the condition is falsy, nothing is spread:

```typescript
const isAdmin = false;

const user = {
  name: "John",
  ...spreadIf(isAdmin, { role: "admin" }),
};
// { name: "John" }
```

### With arrays

```typescript
const includeExtras = true;

const items = [1, 2, ...spreadIf(includeExtras, [3, 4, 5]), 6];
// [1, 2, 3, 4, 5, 6]
```

### Lazy evaluation with callbacks

Pass a callback to defer evaluation until the condition is truthy:

```typescript
const config = {
  base: "https://api.example.com",
  ...spreadIf(process.env.DEBUG, () => ({
    debug: true,
    logger: createExpensiveLogger(),
  })),
};
```

### Fallback with `.else()`

Provide a fallback value when the condition is falsy:

```typescript
const theme = spreadIf(user.prefersDark, { mode: "dark" }).else({
  mode: "light",
});
// { mode: "dark" } or { mode: "light" }
```

The fallback also supports lazy evaluation:

```typescript
const config = spreadIf(cached, cachedConfig).else(() => loadConfigFromDisk());
```

## License

MIT
