export default class HashSet {
  constructor(load_factor = 0.75, capacity = 16) {
    this.load_factor = load_factor;
    this.capacity = capacity;
    this.buckets = [];
  }
  hash(key) {
    const primeNumber = 31;
    let hashCode = 0;
    for (let i = 0; i < key.length; i++) {
      hashCode =
        (hashCode * primeNumber + key.charCodeAt(i)) % Number.MAX_SAFE_INTEGER;
    }
    return hashCode;
  }
  clear() {
    this.buckets.length = 0;
  }
  has(key) {
    return this.keys().includes(key);
  }
  keys() {
    let allKeys = [];
    //Only count actual keys not undefined keys in empty buckets
    for (const bucket of this.buckets) {
      if (bucket) allKeys = allKeys.concat(bucket);
    }
    return allKeys;
  }
  length() {
    return this.keys().length;
  }
  remove(key) {
    for (const bucket of this.buckets) {
      //Bucket array exists and has the key in it
      if (bucket && bucket.includes(key)) {
        bucket.splice(bucket.indexOf(key), 1);
        return true;
      }
    }
    return false;
  }
  overLoaded() {
    return this.capacity * this.load_factor <= this.length();
  }
  growHashSet() {
    let oldKeys = this.keys();
    this.buckets = [];
    this.capacity *= 2;
    oldKeys.forEach((key) => this.addKey(key));
  }
  addKey(key) {
    if (this.has(key)) return; //Do nothing if key already exists (hence a set with no duplicates)
    //Check load before proceeding, grow if needed
    if (this.overLoaded()) this.growHashSet();

    let bucketIndex = this.hash(key) % this.capacity; //This index is independent of growth
    if (!this.buckets[bucketIndex]) this.buckets[bucketIndex] = [];
    this.buckets[bucketIndex].push(key);
  }
}
