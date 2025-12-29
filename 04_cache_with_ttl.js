// 4. Cache with TTL
class ExpiryCache {
  constructor(){ this.cache = new Map(); }
  set(key, value, ttl){
    this.cache.set(key, { value, expiry: Date.now()+ttl });
  }
  get(key){
    const d = this.cache.get(key);
    if(!d) return null;
    if(Date.now() > d.expiry){ this.cache.delete(key); return null; }
    return d.value;
  }
}
// Verification
const cache = new ExpiryCache();
cache.set("a",10,1000);
console.log(cache.get("a"));
