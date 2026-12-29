[⬅️ Back to main README](../README.md)

# 🚀 02 - Booleans and Numbers

## 🛠️ Activities

| # | Project | Type | Path |
|---|---|---|:---:|
| 01 | **Debug Type Coercion Errors in a Buggy App** | *Lab* | [01-debug-type-coercion](./01-debug-type-coercion/script.js) |
| 02 | **Debug Increment and Decrement Operator Error in a Buggy App** | *Lab* | [02-debug-increment-and-decrement](./02-debug-increment-and-decrement/srcipt.js) |
| 03 | **Build a Logic Checker App** | *Workshop* | [03-logic-checker-app](./03-logic-checker-app/script.js) |
| 04 | **Build a Mathbot** | *Workshop* | [04-mathbot](./04-mathbot/script.js) |
| 05 | **Build a Fortune Teller** | *Lab* | [05-fortune-teller](./05-fortune-teller/script.js) |

## 🧠 Key Concepts

- **Implicit Type Coercion:** JavaScript automatically converts types in mixed expressions (`+` favors string concatenation when a string is present, while `-`, `*`, and `/` convert operands to numbers).

- **Increment & Decrement (`++` / `--`):** Require mutable variables (`let`) because they reassign the value; prefix (`++x`) updates and returns the new value immediately, while postfix (`x++`) returns the current value before updating.
 
- **Strict Equality and Inequality:** Strict equality (`===`) and strict inequality (`!==`) compare both value and data type without performing type coercion, preventing unexpected bugs caused by loose comparisons (`==` and `!=`).

- **The `Math` Object & Rounding Methods:** Provides built-in methods for mathematical operations, including `Math.floor()` (rounds down), `Math.ceil()` (rounds up), `Math.round()` (rounds to the nearest integer), as well as `Math.max()` and `Math.min()` to find extreme values in a set.

- **Generating Random Numbers (`Math.random()`):** Returns a pseudo-random floating-point number in the range `[0, 1)`. Combining it with `Math.floor()` and the formula `Math.floor(Math.random() * (max - min) + min)` generates random integers within a custom range.

- **Special Values & Type Checking (`NaN`, `undefined`, `Number` methods):** `undefined` represents an uninitialized variable, while `NaN` (Not-a-Number) indicates an invalid numeric operation. Use `Number.isNaN()` and `Number.isInteger()` for reliable type and value validation.

- **Number Parsing & Formatting:** Methods like `parseInt()` and `parseFloat()` extract numbers from strings, whereas `.toFixed()` formats a number to a specified number of decimal places (returning a string).
