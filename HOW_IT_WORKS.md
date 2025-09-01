# 🧮 How It Works - Mathematical Algorithm Explained

## 📋 Overview

This document explains the mathematical principles behind the polynomial reconstruction algorithm used in the Hashira assignment. The algorithm takes roots of a polynomial and reconstructs the original polynomial coefficients.

## 🎯 Problem Statement

**Given:** k roots of a polynomial in different number bases
**Find:** The polynomial coefficients, specifically the constant term (c)

**Example:** If we know that 3 and 5 are roots of a polynomial, what is the constant term?

## 🔬 Mathematical Foundation

### 1. Root-Factor Relationship

If `r` is a root of polynomial `P(x)`, then `(x - r)` is a factor of `P(x)`.

**Mathematical principle:** If `P(r) = 0`, then `P(x) = (x - r) × Q(x)` for some polynomial `Q(x)`.

### 2. Polynomial Factorization

For k roots `r₁, r₂, ..., rₖ`, the polynomial can be written as:

```
P(x) = (x - r₁)(x - r₂)...(x - rₖ)
```

This is the **factored form** of the polynomial.

### 3. Degree Relationship

- **Number of roots used:** k
- **Polynomial degree:** k - 1
- **Number of coefficients:** k

**Example:** 3 roots → degree 2 polynomial → 3 coefficients

## 🚀 Algorithm Steps

### Step 1: Base Conversion
Convert all roots from their given bases to decimal:

```javascript
// Example: "111" in base-2 → 7 in decimal
convertToDecimal("111", 2) = 7
```

**Supported bases:** 2 through 16 (binary to hexadecimal)

### Step 2: Polynomial Construction
Start with polynomial `[1]` (representing 1) and multiply by factors:

```javascript
let polynomial = [1];  // Represents 1

for (let root of roots) {
    // (x - root) = -root + x, so coefficients are [-root, 1]
    const factor = [-root, 1];
    polynomial = multiplyPolynomials(polynomial, factor);
}
```

### Step 3: Polynomial Multiplication
Multiply polynomials using the distributive property:

```javascript
function multiplyPolynomials(poly1, poly2) {
    const result = new Array(poly1.length + poly2.length - 1).fill(0);
    
    for (let i = 0; i < poly1.length; i++) {
        for (let j = 0; j < poly2.length; j++) {
            result[i + j] += poly1[i] * poly2[j];
        }
    }
    
    return result;
}
```

## 📊 Step-by-Step Example

### Example: Roots [3, 5]

**Step 1:** Start with `[1]` (representing 1)

**Step 2:** Multiply by `(x - 3)`
- Factor: `[-3, 1]`
- `[1] × [-3, 1] = [-3, 1]`

**Step 3:** Multiply by `(x - 5)`
- Factor: `[-5, 1]`
- `[-3, 1] × [-5, 1] = [15, -8, 1]`

**Result:** Coefficients `[15, -8, 1]` in ascending order

**Polynomial:** P(x) = x² - 8x + 15

**Verification:** P(3) = 9 - 24 + 15 = 0 ✅, P(5) = 25 - 40 + 15 = 0 ✅

## 🔍 Coefficient Ordering

### Ascending Order (Algorithm Output)
Coefficients from lowest degree to highest:
```
[constant_term, x_coefficient, x²_coefficient, ...]
```

**Example:** `[15, -8, 1]` means:
- 15 (constant term, x⁰)
- -8 (coefficient of x¹)
- 1 (coefficient of x²)

### Descending Order (Mathematical Standard)
Coefficients from highest degree to lowest:
```
[xⁿ_coefficient, xⁿ⁻¹_coefficient, ..., constant_term]
```

**Example:** `[1, -8, 15]` means:
- 1 (coefficient of x²)
- -8 (coefficient of x¹)
- 15 (constant term)

## 🧪 Verification Methods

### 1. Root Verification
Substitute each root into the polynomial - result should be 0:

```javascript
function verifyRoots(coefficients, roots) {
    for (let root of roots) {
        const value = evaluatePolynomial(coefficients, root);
        if (Math.abs(value) > tolerance) {
            return false;  // Root verification failed
        }
    }
    return true;
}
```

### 2. Polynomial Evaluation
Use Horner's method for efficient evaluation:

```javascript
function evaluatePolynomial(coefficients, x) {
    let result = 0;
    let power = 1;
    
    for (let i = 0; i < coefficients.length; i++) {
        result += coefficients[i] * power;
        power *= x;
    }
    
    return result;
}
```

## ⚠️ Important Notes

### 1. Precision
- JavaScript uses floating-point arithmetic
- Very large numbers may have precision issues
- Use tolerance (e.g., 1e-10) for root verification

### 2. Base Limitations
- Bases 2-16 are supported
- Larger bases require custom conversion functions
- Invalid bases throw descriptive errors

### 3. Root Count
- Minimum: 1 root
- Maximum: Limited by JavaScript number precision
- k roots produce degree (k-1) polynomial

## 🔬 Mathematical Properties

### 1. Uniqueness
The polynomial is **unique** given k roots (up to a constant multiple).

### 2. Symmetry
Roots can be used in any order - the result is the same.

### 3. Scaling
Multiplying all coefficients by a constant doesn't change the roots.

## 🎓 Advanced Concepts

### 1. Lagrange Interpolation
This algorithm is equivalent to Lagrange interpolation when all y-values are 0.

### 2. Vieta's Formulas
The coefficients relate to elementary symmetric polynomials of the roots.

### 3. Complex Roots
The algorithm works with complex roots, but this implementation handles real roots.

## 🚨 Edge Cases

### 1. Single Root
- Input: [r]
- Output: [r, 1] (representing x - r)
- Degree: 1

### 2. Repeated Roots
- Input: [r, r]
- Output: [r², -2r, 1] (representing (x - r)²)
- Degree: 2

### 3. Zero Root
- Input: [0]
- Output: [0, 1] (representing x)
- Degree: 1

## 📚 References

- **Polynomial Algebra:** Basic polynomial operations and properties
- **Root-Factor Theorem:** Fundamental theorem of algebra
- **Horner's Method:** Efficient polynomial evaluation
- **Base Conversion:** Number system conversions

## 🎯 Summary

The algorithm works by:
1. **Converting roots** from various bases to decimal
2. **Building factors** (x - r) for each root
3. **Multiplying factors** to get the polynomial
4. **Extracting coefficients** in ascending order
5. **Verifying results** by checking P(root) = 0

This approach is mathematically sound, computationally efficient, and handles all the requirements of the Hashira assignment! 🚀
