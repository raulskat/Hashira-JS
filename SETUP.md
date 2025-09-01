# 🚀 Quick Setup Guide

## Option 1: Run in Browser (Recommended for testing)
1. Open `index.html` in any modern web browser
2. Use the sample buttons or upload your own JSON file
3. Click "Solve Polynomial" to see results

## Option 2: Run with Node.js
1. Install Node.js from [nodejs.org](https://nodejs.org/)
2. Open terminal in project directory
3. Run: `npm start` (uses default sample)
4. Or: `node src/index.js path/to/your/file.json`

## Option 3: Run individual modules
```bash
# Test base conversion
node -e "const {convertToDecimal} = require('./src/baseConversion'); console.log(convertToDecimal('111', 2));"

# Test polynomial solver
node -e "const {buildPolynomial} = require('./src/polynomialSolver'); console.log(buildPolynomial([4, 7, 12]));"
```

## 📁 Project Files
- `src/index.js` - Main program
- `src/baseConversion.js` - Base conversion utilities
- `src/polynomialSolver.js` - Polynomial reconstruction logic
- `src/sample.json` - Test Case 1 (simple)
- `src/testcase2.json` - Test Case 2 (complex)
- `index.html` - Browser-based interface
- `README.md` - Complete documentation

## 🧪 Testing
1. **Test Case 1**: Should give constant term = 336
2. **Test Case 2**: Should give 6th degree polynomial
3. **Custom JSON**: Upload your own test cases

## 🔧 Troubleshooting
- **"File not found"**: Check file path and permissions
- **"Invalid JSON"**: Validate JSON syntax
- **"Base not supported"**: Ensure base is 2-16
- **"Insufficient roots"**: Check n ≥ k in your input

## 📚 Next Steps
1. Understand the mathematical approach in `README.md`
2. Modify the code to handle edge cases
3. Add more error handling
4. Optimize for very large numbers
5. Submit your solution with screenshots!
