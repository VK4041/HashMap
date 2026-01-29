//Import custom hashMap
import hashMap from "./hashmap.js";
const test = new hashMap(); // or HashMap() if using a factory


test.set('apple', 'red')
console.log(test.keys());
console.log(test.values());
console.log(test.entries());
