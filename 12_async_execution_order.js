// 12. Async Execution Order
console.log(1);
Promise.resolve().then(()=>console.log(2));
setTimeout(()=>console.log(3));
console.log(4);
// Output: 1 4 2 3
