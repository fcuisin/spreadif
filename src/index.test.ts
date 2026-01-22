import { describe, it, expect } from "vitest";
import { spreadIf } from "./index";

describe("spreadIf", () => {
  describe("with truthy condition", () => {
    it("returns the object value", () => {
      const result = spreadIf(true, { a: 1, b: 2 });
      expect(result).toEqual({ a: 1, b: 2 });
    });

    it("returns the array value", () => {
      const result = spreadIf(true, [1, 2, 3]);
      expect(result).toEqual([1, 2, 3]);
    });

    it("evaluates callback and returns its value", () => {
      const result = spreadIf(true, () => ({ computed: "value" }));
      expect(result).toEqual({ computed: "value" });
    });

    it("works with various truthy values", () => {
      expect(spreadIf(1, { a: 1 })).toEqual({ a: 1 });
      expect(spreadIf("non-empty", { a: 1 })).toEqual({ a: 1 });
      expect(spreadIf({}, { a: 1 })).toEqual({ a: 1 });
      expect(spreadIf([], { a: 1 })).toEqual({ a: 1 });
    });
  });

  describe("with falsy condition", () => {
    it("returns empty object for object value", () => {
      const result = spreadIf(false, { a: 1, b: 2 });
      expect(result).toEqual({});
    });

    it("returns empty array for array value", () => {
      const result = spreadIf(false, [1, 2, 3]);
      expect(result).toEqual([]);
    });

    it("returns empty object for callback returning object", () => {
      const result = spreadIf(false, () => ({ computed: "value" }));
      expect(result).toEqual({});
    });

    it("returns empty array for callback returning array", () => {
      const result = spreadIf(false, () => [1, 2, 3]);
      expect(result).toEqual([]);
    });

    it("works with various falsy values", () => {
      expect(spreadIf(0, { a: 1 })).toEqual({});
      expect(spreadIf("", { a: 1 })).toEqual({});
      expect(spreadIf(null, { a: 1 })).toEqual({});
      expect(spreadIf(undefined, { a: 1 })).toEqual({});
    });
  });

  describe("else method", () => {
    it("returns original value when condition is truthy", () => {
      const result = spreadIf(true, { a: 1 }).else({ a: 2 });
      expect(result).toEqual({ a: 1 });
    });

    it("returns fallback when condition is falsy", () => {
      const result = spreadIf(false, { a: 1 }).else({ a: 2 });
      expect(result).toEqual({ a: 2 });
    });

    it("evaluates fallback callback when condition is falsy", () => {
      const result = spreadIf(false, { a: 1 }).else(() => ({ a: 2 }));
      expect(result).toEqual({ a: 2 });
    });

    it("does not evaluate fallback callback when condition is truthy", () => {
      let called = false;
      const result = spreadIf(true, { a: 1 }).else(() => {
        called = true;
        return { a: 2 };
      });
      expect(result).toEqual({ a: 1 });
      expect(called).toBe(false);
    });

    it("is non-enumerable (not spread with object)", () => {
      const result = spreadIf(true, { a: 1 });
      const spread = { ...result };
      expect(spread).toEqual({ a: 1 });
      expect("else" in spread).toBe(false);
    });
  });

  describe("spreading behavior", () => {
    it("spreads object properties when condition is truthy", () => {
      const obj = {
        base: "value",
        ...spreadIf(true, { added: "prop" }),
      };
      expect(obj).toEqual({ base: "value", added: "prop" });
    });

    it("spreads nothing when condition is falsy", () => {
      const obj = {
        base: "value",
        ...spreadIf(false, { added: "prop" }),
      };
      expect(obj).toEqual({ base: "value" });
    });

    it("spreads array elements when condition is truthy", () => {
      const arr = [1, ...spreadIf(true, [2, 3]), 4];
      expect(arr).toEqual([1, 2, 3, 4]);
    });

    it("spreads nothing into array when condition is falsy", () => {
      const arr = [1, ...spreadIf(false, [2, 3]), 4];
      expect(arr).toEqual([1, 4]);
    });
  });
});
