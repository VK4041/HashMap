//Custom HashMap in JavaScript

export default class hashMap {
  constructor(load_factor = 0.75, capacity = 16) {
    this.buckets = [];
    this.load_factor = load_factor;
    this.capacity = capacity;
  }
  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }
    return hashCode;
  }
  set(key, value) {
    let bucketIndex = this.hash(key) % this.capacity;
    if (this.has(key)) {
      this.buckets[bucketIndex].forEach((entry) => {
        if (entry[0] === key) {
          entry[1] = value;
        }
      });
    } else {
      //Create that bucket first if it doesn't exist
      if (!this.buckets[bucketIndex]) this.buckets[bucketIndex] = [];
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
    for (const entry of this.buckets[bucketIndex]) {
      if (entry[0] === key) return entry[1];
    }
    //Key is not found in that bucket
    return null;
  }
  remove(key) {
    let bucketIndex = this.hash(key) % this.capacity;
    this.buckets[bucketIndex].forEach((entry, entryIndex) => {
      if (entry[0] == key) {
        //Remove this entire entry from that bucket
        this.buckets[bucketIndex].splice(entryIndex, 1);
        return true;
      }
    });
    //The key is not in the hashmap
    return false;
  }
  length() {
    let countKeys = 0;
    for (const bucket of this.buckets) countKeys += bucket.length;
    return countKeys;
  }
  clear() {
    this.buckets.length = 0;
  }
  keys() {
    const allKeys = [];
    for (const bucket of this.buckets)
      allKeys.concat(bucket.map((entry) => entry[0]));
    return allKeys;
  }
  values() {
    const allValues = [];
    for (const bucket of this.buckets)
      allValues.concat(bucket.map((entry) => entry[1]));
    return allValues;
  }
  entries() {
    const allEntries = [];
    for (bucket of this.buckets)
      allEntries.concat(bucket.map((entry) => entry));
    return allEntries;
  }
}
