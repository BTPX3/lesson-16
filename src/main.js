import { curriedAdd } from './curriedAdd.js';
import { curriedDomain } from './curriedDomain.js';
import { modifyFunction, originalFunction } from './modifyFunction.js';
import { createCounter, recursiveSum } from './nestedFunctions.js';

console.log(curriedAdd(1)(2)(3));
console.log(curriedDomain('https')('example')('com'));
console.log(modifyFunction(originalFunction, 3)(4));

const counter1 = createCounter(0);
const counter2 = createCounter(10);

console.log(counter1());
console.log(counter1());
console.log(counter2());
console.log(counter2());

console.log(recursiveSum(5));