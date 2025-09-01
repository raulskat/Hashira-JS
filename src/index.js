#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { convertToDecimal } = require('./baseConversion');
const { buildPolynomial } = require('./polynomialSolver');

function main() {
  // Take file from CLI, default to sample.json
  const inputFile = process.argv[2] || path.join(__dirname, 'sample.json');
  const data = JSON.parse(fs.readFileSync(inputFile, 'utf8'));

  const { n, k } = data.keys;
  const roots = [];

  // Decode y values (points) from base → decimal
  for (let key in data) {
    if (key === 'keys') continue;
    const base = parseInt(data[key].base);
    const val = data[key].value;
    const decimalValue = convertToDecimal(val, base);
    roots.push(decimalValue);
  }

  // Use only first k roots
  const coefficients = buildPolynomial(roots.slice(0, k));

  // Print only the constant term (c)
  console.log(coefficients[0]);
}

if (require.main === module) {
  main();
}
