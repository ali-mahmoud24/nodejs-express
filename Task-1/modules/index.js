(function (moduleName, env, definition) {
  if (typeof module !== 'undefined' && module.exports) {
    // exports
    env[moduleName] = definition(); // -> exports = module.exports
  } else {
    // window
    env[moduleName] = definition();
  }
})('Calculator', this, function () {
  class Calculator {
    static validNumbers(nums) {
      return nums.some((num) => !isNaN(num));
    }

    static add(...nums) {
      if (!Calculator.validNumbers(nums))
        throw new TypeError('Invalid parameters, please provide numbers.');

      return nums.reduce(
        (accumlator, curr) => parseFloat(accumlator) + parseFloat(curr),
        0
      );
    }
    static subtract(...nums) {
      if (!Calculator.validNumbers(nums))
        throw new TypeError('Invalid parameters, please provide numbers.');

      return nums.reduce(
        (accumlator, curr) => parseFloat(accumlator) - parseFloat(curr)
      );
    }
    static multiply(...nums) {
      if (!Calculator.validNumbers(nums))
        throw new TypeError('Invalid parameters, please provide numbers.');

      return nums.reduce(
        (accumlator, curr) => parseFloat(accumlator) * parseFloat(curr),
        1
      );
    }
    static divide(...nums) {
      if (!Calculator.validNumbers(nums))
        throw new TypeError('Invalid parameters, please provide numbers.');

      return nums.reduce((accumlator, curr) => {
        if (curr == 0) throw new Error('Invalid divison opeartion by zero.');
        return parseFloat(accumlator) / parseFloat(curr);
      });
    }
  }

  return Calculator;
});
