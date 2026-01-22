type Value<T> = T | (() => T);

type EmptySpread<T> = T extends unknown[] ? [] : Record<string, never>;

type Result<T extends object | unknown[]> = (T | EmptySpread<T>) & {
  else: (fallback: Value<T>) => T;
};

const evaluate = <T>(value: Value<T>): T => {
  return typeof value === "function" ? (value as () => T)() : value;
};

export const spreadIf = <T extends object | unknown[]>(
  condition: unknown,
  value: Value<T>,
): Result<T> => {
  const evaluated = condition ? evaluate(value) : null;
  const result =
    evaluated ?? ((Array.isArray(evaluate(value)) ? [] : {}) as EmptySpread<T>);

  return Object.defineProperty(result, "else", {
    enumerable: false,
    value: (fallback: Value<T>): T => evaluated ?? evaluate(fallback),
  }) as Result<T>;
};
