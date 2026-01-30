//Custom HashMap in JavaScript

export default class HashMap {
  constructor(load_factor = 0.75, capacity = 16) {
    this.buckets = [];
    this.load_factor = load_factor;
    this.capacity = capacity;
  }
  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode =
        (primeNumber * hashCode + key.charCodeAt(i)) % Number.MAX_SAFE_INTEGER; //To ensure the hashCode lies within the MAX safe int range;
    }
    return hashCode;
  }
  overLoaded() {
    //If no. of keys are greater than or equal to the load levels, return true
    return this.capacity * this.load_factor <= this.length();
  }
  growHashMap() {
    //Grow hashmap now
    this.capacity *= 2; //Double capacity 16->32

    //Re-hash all keys
    let oldEntries = this.entries();
    this.buckets = []; //Empty the buckets array

    for (const [key, value] of oldEntries) {
      this.set(key, value);
    }
  }
  set(key, value) {
    let bucketIndex = this.hash(key) % this.capacity;
    if (this.has(key)) {
      //Since only inplace updation takes place, no need to grow hashMap nor check overload
      this.buckets[bucketIndex].forEach((entry) => {
        if (entry[0] === key) {
          entry[1] = value;
        }
      });
    } else {
      //Before inserting new key, check loadLevels and grow accordingly
      if (this.overLoaded()) {
        //HashMap load levels full 0.75 * capacity reached, grow now
        this.growHashMap();
        //Find bucketIndex again for new hashMap
        bucketIndex = this.hash(key) % this.capacity;
      }
      if (!this.buckets[bucketIndex]) {
        //Create that bucket first if it doesn't exist
        this.buckets[bucketIndex] = [];
      }
      //Push entry into bucket
      this.buckets[bucketIndex].push([key, value]);
    }
  }
  has(key) {
    let bucketIndex = this.hash(key) % this.capacity;
    //If that bucket sub-array exists
    if (this.buckets[bucketIndex]) {
      return this.buckets[bucketIndex].some((entry) => entry[0] === key);
    }
    //Bucket doesn't exist
    return false;
  }
  get(key) {
    let bucketIndex = this.hash(key) % this.capacity;
    //Bucket itself isn't present so key is not found
    if (!this.buckets[bucketIndex]) return null;
    for (const entry of this.buckets[bucketIndex]) {
      if (entry[0] === key) return entry[1];
    }
    //Bucket is present but key is not found in that bucket
    return null;
  }
  remove(key) {
    let bucketIndex = this.hash(key) % this.capacity;
    for (const [index, entry] of this.buckets[bucketIndex].entries()) {
      if (entry[0] === key) {
        //Key found, remove this entry from this bucket
        this.buckets[bucketIndex].splice(index, 1);
        return true;
      }
    }
    //The key is not in the hashmap
    return false;
  }
  length() {
    let countKeys = 0;
    for (const bucket of this.buckets) {
      //If bucket exists, count its length and add
      if (bucket) countKeys += bucket.length;
    }
    return countKeys;
  }
  clear() {
    this.buckets.length = 0;
  }
  keys() {
    let allKeys = [];
    for (const bucket of this.buckets)
      if (bucket) allKeys = allKeys.concat(bucket.map((entry) => entry[0]));
    return allKeys;
  }
  values() {
    let allValues = [];
    for (const bucket of this.buckets)
      if (bucket) allValues = allValues.concat(bucket.map((entry) => entry[1]));
    return allValues;
  }
  entries() {
    let allEntries = [];
    for (const bucket of this.buckets)
      if (bucket) allEntries = allEntries.concat(bucket.map((entry) => entry));
    return allEntries;
  }
}
