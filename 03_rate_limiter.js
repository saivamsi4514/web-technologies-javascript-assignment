// 3. Rate Limiter (Throttle)
function rateLimiter(fn, windowMs) {
  let last = 0;
  return function(...args) {
    const now = Date.now();
    if (now - last >= windowMs) {
      last = now;
      return fn.apply(this, args);
    }
  };
}
// Verification
const log = rateLimiter(() => console.log("Executed"), 1000);
log(); log();
