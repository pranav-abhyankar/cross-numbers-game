// src/utils/validator.js
import { extractNumberFromGrid, isGridComplete } from './gridHelper';

export const validatePuzzle = (grid, cellValues, conditions) => {
  if (!isGridComplete(grid, cellValues)) {
    return {
      valid: false,
      errors: ['Please fill all cells before validating'],
      allFilled: false
    };
  }

  const number1 = extractNumberFromGrid(grid, cellValues, 1);
  const number2 = extractNumberFromGrid(grid, cellValues, 2);

  const numbers = { number1, number2 };

  const errors = [];
  const conditionResults = [];

  conditions.forEach((condition, idx) => {
    const result = validateCondition(condition, numbers);

    conditionResults.push(result);

    if (!result.valid) {
      errors.push(
        result.message ||
          `Condition ${idx + 1}: ${condition.description}`
      );
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    numbers,
    conditionResults,
    message:
      errors.length === 0
        ? `Perfect! Number 1: ${number1}, Number 2: ${number2}`
        : 'Some conditions are not satisfied'
  };
};

const validateCondition = (condition, numbers) => {
  switch (condition.type) {
    case 'no_repeat_within_number':
      return validateNoRepeatWithinNumber(numbers);

    case 'digit_sum':
      return validateDigitSum(
        numbers,
        condition.target,
        condition.number
      );

    case 'divisibility':
      return validateDivisibility(
        numbers,
        condition.divisor,
        condition.number
      );

    case 'greater_than':
      return validateComparison(numbers, condition);

    case 'even_odd':
      return validateEvenOdd(numbers, condition);

    case 'prime':
      return validatePrime(numbers, condition.number);

    case 'digit_at_position':
      return validateDigitAtPosition(numbers, condition);

    default:
      return { valid: true };
  }
};

/**
 * ✅ ROBUST & IMPLEMENTABLE RULE
 * Each number must have unique digits within itself
 */
const validateNoRepeatWithinNumber = (numbers) => {
  const hasUniqueDigits = (numStr) => {
    const digits = numStr.split('');
    return digits.length === new Set(digits).size;
  };

  const valid1 = hasUniqueDigits(numbers.number1);
  const valid2 = hasUniqueDigits(numbers.number2);

  if (valid1 && valid2) {
    return {
      valid: true,
      message: 'No repeated digits within each number ✓'
    };
  }

  return {
    valid: false,
    message: 'Each number must not contain repeated digits'
  };
};

const validateDigitSum = (numbers, target, numberType) => {
  const number =
    numberType === 1 ? numbers.number1 : numbers.number2;

  const sum = number
    .split('')
    .reduce((acc, d) => acc + Number(d), 0);

  return {
    valid: sum === target,
    message:
      sum === target
        ? `Digit sum is ${target} ✓`
        : `Digit sum is ${sum}, should be ${target}`
  };
};

const validateDivisibility = (numbers, divisor, numberType) => {
  const number =
    numberType === 1 ? numbers.number1 : numbers.number2;

  const numValue = Number(number);

  return {
    valid: numValue % divisor === 0,
    message:
      numValue % divisor === 0
        ? `Number ${numberType} is divisible by ${divisor} ✓`
        : `Number ${numberType} is not divisible by ${divisor}`
  };
};

const validateComparison = (numbers, condition) => {
  const num1 = Number(numbers.number1);
  const num2 = Number(numbers.number2);

  const valid =
    condition.operator === '>'
      ? num1 > num2
      : condition.operator === '<'
        ? num1 < num2
        : num1 === num2;

  return {
    valid,
    message: valid
      ? 'Number comparison satisfied ✓'
      : `Number 1 (${num1}) should be ${condition.operator} Number 2 (${num2})`
  };
};

const validateEvenOdd = (numbers, condition) => {
  const number =
    condition.number === 1 ? numbers.number1 : numbers.number2;

  const numValue = Number(number);
  const isEven = numValue % 2 === 0;

  const valid =
    condition.requirement === 'even' ? isEven : !isEven;

  return {
    valid,
    message: valid
      ? `Number ${condition.number} is ${condition.requirement} ✓`
      : `Number ${condition.number} should be ${condition.requirement}`
  };
};

const validatePrime = (numbers, numberType) => {
  const number =
    numberType === 1 ? numbers.number1 : numbers.number2;

  const num = Number(number);

  return {
    valid: isPrime(num),
    message: isPrime(num)
      ? `Number ${numberType} is prime ✓`
      : `Number ${numberType} (${num}) is not prime`
  };
};

const isPrime = (num) => {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;

  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }

  return true;
};

const validateDigitAtPosition = (numbers, condition) => {
  const number =
    condition.number === 1 ? numbers.number1 : numbers.number2;

  const digit = number[condition.position];

  const valid = Number(digit) === condition.value;

  return {
    valid,
    message: valid
      ? `Digit at position ${condition.position + 1} is ${condition.value} ✓`
      : `Digit at position ${condition.position + 1} is ${digit}, should be ${condition.value}`
  };
};
