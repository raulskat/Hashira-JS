# 🚀 How to Use - Project Usage Guide

## 📋 Quick Start

This guide will walk you through using the Hashira assignment project step by step.

## 🏗️ Project Structure

```
hashira-assignment/
├── package.json              # Project configuration
├── README.md                 # Main project documentation
├── HOW_IT_WORKS.md          # Mathematical algorithm explanation
├── HOW_TO_USE.md            # This file - usage guide
├── SETUP.md                 # Quick setup instructions
├── index.html               # Main browser interface
├── test-json.html           # Complete test suite
├── json-verification.html   # JSON processing verification
├── simple-test.html         # Simple test case verification
├── tiny-test.html           # Tiny 1-root test case
├── test.js                  # Node.js test script
└── src/
    ├── index.js             # Main program entry point
    ├── baseConversion.js    # Base conversion utilities
    ├── polynomialSolver.js  # Polynomial reconstruction logic
    ├── sample.json          # Test Case 1 (simple)
    └── testcase2.json       # Test Case 2 (complex)
```

## 🎯 What You Need

### Prerequisites
- **Web Browser** (Chrome, Firefox, Safari, Edge) - for testing
- **Node.js** (optional) - for command-line usage
- **Text Editor** - for viewing/modifying code

### Files You'll Use
- **`index.html`** - Main testing interface
- **`src/sample.json`** - Sample test case
- **`src/testcase2.json`** - Complex test case

## 🚀 Getting Started

### Option 1: Browser-Based Testing (Recommended)

1. **Open the main interface:**
   ```bash
   open index.html
   ```

2. **Load sample data:**
   - Click "Load Sample 1" for simple test case
   - Click "Load Sample 2" for complex test case

3. **Run the solution:**
   - Click "Solve Polynomial" to see results

### Option 2: Command Line (Node.js)

1. **Install Node.js** from [nodejs.org](https://nodejs.org/)

2. **Run with default sample:**
   ```bash
   npm start
   ```

3. **Run with custom file:**
   ```bash
   node src/index.js path/to/your/file.json
   ```

## 📊 Testing Your Implementation

### Step 1: Understand the Test Cases

**Test Case 1 (Simple):**
- **n = 4, k = 3** → 3 roots, degree 2 polynomial
- **Expected result:** Constant term = 336
- **Roots:** 4 (base-10), 111 (base-2), 12 (base-10)

**Test Case 2 (Complex):**
- **n = 10, k = 7** → 7 roots, degree 6 polynomial
- **Roots:** Various large numbers in different bases

### Step 2: Run the Tests

1. **Open test suite:**
   ```bash
   open test-json.html
   ```

2. **Click "Run All Tests"** to verify everything works

3. **Check results:**
   - All tests should show ✅ PASS
   - Verify the constant terms match expected values

### Step 3: Manual Verification

1. **Open simple test:**
   ```bash
   open simple-test.html
   ```

2. **Follow the step-by-step manual solution**
3. **Compare with algorithm output**
4. **Verify mathematical correctness**

## 🔧 Custom Test Cases

### Creating Your Own JSON

**Template:**
```json
{
  "keys": {
    "n": <total_roots>,
    "k": <roots_to_use>
  },
  "1": {
    "base": "<base>",
    "value": "<root_value>"
  },
  "2": {
    "base": "<base>",
    "value": "<root_value>"
  }
}
```

**Example:**
```json
{
  "keys": {
    "n": 2,
    "k": 2
  },
  "1": {
    "base": "10",
    "value": "3"
  },
  "2": {
    "base": "10",
    "value": "5"
  }
}
```

### Testing Custom Cases

1. **Save your JSON** to a file (e.g., `my-test.json`)
2. **Open the main interface** (`index.html`)
3. **Upload your file** using the file input
4. **Click "Solve Polynomial"** to see results

## 🧪 Verification Methods

### 1. Root Verification
- **Expected:** P(root) ≈ 0 for all roots
- **Tolerance:** 1e-10 (accounts for floating-point precision)

### 2. Coefficient Verification
- **Count:** Should have k coefficients
- **Degree:** Should be k-1
- **Order:** Ascending (constant term first)

### 3. Mathematical Verification
- **Manual calculation** vs algorithm output
- **Polynomial expansion** verification
- **Base conversion** accuracy

## 📝 Understanding Output

### Algorithm Output Format

**Example output:**
```
🎯 Solution Results:
📈 Polynomial Coefficients (ascending order):
   [336, -172, 23, -1]

📝 Polynomial in Standard Form:
   P(x) = -x³ + 23x² - 172x + 336

🔑 Key Coefficients:
   Constant term (c): 336
   Leading coefficient: -1
   Degree: 3
```

### What Each Part Means

- **Coefficients (ascending):** [constant, x, x², x³, ...]
- **Constant term (c):** The answer for the assignment
- **Polynomial form:** Human-readable polynomial expression
- **Degree:** Highest power of x in the polynomial

## 🚨 Troubleshooting

### Common Issues

**"File not found"**
- Check file path and permissions
- Ensure file exists in the specified location

**"Invalid JSON"**
- Validate JSON syntax using online tools
- Check for missing commas, brackets, or quotes

**"Base not supported"**
- Ensure base is between 2 and 16
- Check for typos in base values

**"Insufficient roots"**
- Verify n ≥ k in your input
- Check that all root entries are valid

### Debugging Tips

1. **Use browser console** (F12) to see error messages
2. **Check JSON syntax** with online validators
3. **Verify base conversions** manually
4. **Test with simple cases** first

## 📚 Learning Resources

### Mathematical Concepts
- **Polynomial algebra** - Basic operations
- **Root-factor theorem** - Mathematical foundation
- **Base conversion** - Number systems
- **Lagrange interpolation** - Alternative approach

### Code Understanding
- **JavaScript basics** - Language fundamentals
- **JSON parsing** - Data format handling
- **Error handling** - Robust programming practices
- **Modular design** - Code organization

## 🎓 Assignment Submission

### What to Submit

1. **GitHub repository** with your code
2. **README.md** explaining your approach
3. **Screenshots** of test results
4. **Repository link** in submission form

### Repository Requirements

- **Public repository** (not private)
- **Clear documentation** in README
- **Working code** that passes all tests
- **Proper file structure** and organization

### Testing Before Submission

1. **Run all test cases** and verify they pass
2. **Test with custom inputs** to ensure robustness
3. **Verify mathematical correctness** manually
4. **Check error handling** with invalid inputs

## 🏆 Success Criteria

### Technical Requirements
- ✅ **All test cases pass**
- ✅ **Correct constant terms** produced
- ✅ **Proper error handling** implemented
- ✅ **Clean, readable code** written

### Documentation Requirements
- ✅ **Clear approach explanation**
- ✅ **Usage instructions** provided
- ✅ **Mathematical foundation** explained
- ✅ **Test results** documented

## 🚀 Next Steps

### After Basic Implementation
1. **Optimize performance** for large numbers
2. **Add more error handling** for edge cases
3. **Implement additional features** (e.g., complex roots)
4. **Create unit tests** for individual functions

### Advanced Features
1. **Support for larger bases** (17+)
2. **Complex number handling**
3. **Polynomial operations** (addition, division)
4. **Graphical visualization** of polynomials

## 📞 Getting Help

### Self-Help Resources
- **Mathematical verification** using simple cases
- **Code debugging** with browser console
- **Test case analysis** to understand issues

### When to Ask for Help
- **Mathematical concepts** you don't understand
- **Code errors** you can't resolve
- **Algorithm verification** questions
- **Test case failures** that seem incorrect

## 🎯 Summary

This project provides:
1. **Complete implementation** of polynomial reconstruction
2. **Multiple testing interfaces** (browser, command-line)
3. **Comprehensive documentation** and examples
4. **Mathematical verification** tools
5. **Ready-to-submit solution** for Hashira assignment

**Follow this guide step by step, and you'll have a working, tested solution ready for submission!** 🚀

---

**Good luck with your Hashira assignment!** 🎉
