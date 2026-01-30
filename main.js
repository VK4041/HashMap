//Import custom hashMap
import HashMap from "./hashmap.js";
import HashSet from "./hashset.js";
const testSet = new HashSet();

testSet.addKey("lion");
testSet.addKey("tiger");
testSet.addKey("bear");
testSet.addKey("snake");
testSet.addKey("rat");
testSet.addKey("pig");
testSet.addKey("blue");
testSet.addKey("red");
testSet.addKey("green");
testSet.addKey("one");
testSet.addKey("two");
testSet.addKey("mouse");

console.log(
  "Capacity = ",
  testSet.capacity,
  "\nKeys = ",
  testSet.length(),
  "\nOverloaded = ",
  testSet.overLoaded(),
);
console.log(testSet.keys());

//Grows to 32 capacity now
testSet.addKey("seven");
testSet.addKey("eight");
testSet.addKey("nine");

console.log(
  "Capacity = ",
  testSet.capacity,
  "\nKeys = ",
  testSet.length(),
  "\nOverloaded = ",
  testSet.overLoaded(),
);
console.log(testSet.keys());
//Checking functions after growth
console.log("Removed \'nine\'?: ", testSet.remove("nine"));
console.log(testSet.keys());

testSet.clear();
console.log("Cleared HashSet");
console.log(testSet.keys(), "\nKeys = ", testSet.length());
