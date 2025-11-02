/**
 * Expect
 */
type ExpectValue = string | number | (() => void);
type ExpectFunction = () => void;
export function expect(expectedValue: ExpectValue | ExpectFunction) {
  return {
    // Should pass when expectedValue is not equal to value
    not: {
      toBe: (value: ExpectValue) => {
        if (expectedValue === value) {
          throw new Error(`Expected ${expectedValue} not to be ${value}`);
        }
      },
      toEqual: (value: ExpectValue) => {
        if (JSON.stringify(value) === JSON.stringify(expectedValue)) {
          throw new Error(`Expected ${expectedValue} not to equal ${value}`);
        }
      },
      toThrow: () => {
        if (typeof expectedValue !== "function") {
          throw new Error("Expected a function to test for throwing");
        }

        try {
          expectedValue();
        } catch (_error) {
          throw new Error(`Expected function to NOT throw but it did`);
        }

      },
    },

    // Should pass when expectedValue is equal to value
    toBe: (value: ExpectValue) => {
      if (expectedValue !== value) {
        throw new Error(`Expected ${expectedValue} received ${value}`);
      }
    },

    // Should pass when expectedValue is deeply equal to value using JSON.stringify
    toEqual: (value: ExpectValue) => {
      if (JSON.stringify(value) !== JSON.stringify(expectedValue)) {
        throw new Error(`Expected ${expectedValue} to equal ${value}`);
      }
    },

    // Should pass when expectedValue is a function and it throws an error
    toThrow: () => {
      if (typeof expectedValue !== "function") {
        throw new Error("Expected a function to test for throwing");
      }

      try {
        expectedValue();
      } catch (_error) {
        return;
      }

      throw new Error(`Expected function to throw but it didn't`);
    },
  };
}
