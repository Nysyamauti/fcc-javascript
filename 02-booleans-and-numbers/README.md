[⬅️ Back to main README](../README.md)

# 🚀 02 - Booleans and Numbers

## 🛠️ Activities

| # | Project | Type | Path |
|---|---|---|:---:|
| 01 | **Debug Type Coercion Errors in a Buggy App** | *Lab* | [01-debug-type-coercion](./01-debug-type-coercion/script.js) |
| 02 | **Debug Increment and Decrement Operator Error in a Buggy App** | *Lab* | [02-debug-increment-and-decrement](./02-debug-increment-and-decrement/srcipt.js) |
| 03 | **Build a Logic Checker App** | *Workshop* | [03-logic-checker-app](./03-logic-checker-app/script.js) |

## 🧠 Key Concepts

- **Implicit Type Coercion:** JavaScript automatically converts types in mixed expressions (`+` favors string concatenation when a string is present, while `-`, `*`, and `/` convert operands to numbers).

- **Increment & Decrement (`++` / `--`):** Require mutable variables (`let`) because they reassign the value; prefix (`++x`) updates and returns the new value immediately, while postfix (`x++`) returns the current value before updating.
 
- **Strict Equality and Inequality:** Strict equality (`===`) and strict inequality (`!==`) compare both value and data type without performing type coercion, preventing unexpected bugs caused by loose comparisons (`==` and `!=`).

