const {add, subtract, multiply, divide, squareNumber, squareRoot} = require('../src/calculator');

describe('Calculator', ()=>{
  test('adds two numbers', () => {
    expect(add(2,3)).toBe(5);
  });

  test('subtracts two numbers', () => {
    expect(subtract(4,1)).toBe(3);
  });

  test('multiplies two numbers', () => {
    expect(multiply(3,7)).toBe(21);
  });

  test('divides two numbers', () => {
    expect(divide(15,3)).toBe(5);
  });

  test('throws error on division by zero', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero');
  });

  test('should square number', () => {
    expect(squareNumber(5)).toBe(25);
  });

  test('should return square root of a number', () => {
    expect(squareRoot(25)).toBe(5)
  })
})
