// 7. Infinite Currying
function sum(a){
  return function(b){
    if(b===undefined) return a;
    return sum(a+b);
  };
}
// Verification
console.log(sum(1)(2)(3)());
