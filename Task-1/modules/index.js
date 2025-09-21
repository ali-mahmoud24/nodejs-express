(function (moduleName, env, definition) {
  if (typeof module !== 'undefined' && module.exports) {
    // exports
    env[moduleName] = definition();
  } else {
    // window
    env[moduleName] = definition();
  }
})('Calculator', this, function () {
  class Calculator {
    static #toNumbers(nums) {
      const parsed = nums.map((n) => parseFloat(n));
      if (parsed.some((n) => Number.isNaN(n))) {
        throw new TypeError('Invalid parameters, please provide numbers.');
      }
      return parsed;
    }

    static add(...nums) {
      const values = Calculator.#toNumbers(nums);

      return values.reduce((accumlator, curr) => accumlator + curr, 0);
    }
    static subtract(...nums) {
      const values = Calculator.#toNumbers(nums);

      return values.reduce((accumlator, curr) => accumlator - curr);
    }
    static multiply(...nums) {
      const values = Calculator.#toNumbers(nums);
      if (values.length === 0) return 0;

      return values.reduce((accumlator, curr) => accumlator * curr, 1);
    }
    static divide(...nums) {
      const values = Calculator.#toNumbers(nums);

      return values.reduce((accumlator, curr) => {
        if (curr == 0) throw new Error('Invalid divison opeartion by zero.');
        return accumlator / curr;
      });
    }
  }

  return Calculator;
});
