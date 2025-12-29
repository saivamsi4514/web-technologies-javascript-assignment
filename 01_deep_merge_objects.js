// 1. Deep Merge Objects
function deepMerge(obj1, obj2) {
  const result = { ...obj1 };
  for (const key in obj2) {
    const v1 = obj1[key];
    const v2 = obj2[key];
    if (v1 && typeof v1 === "object" && v2 && typeof v2 === "object") {
      result[key] = deepMerge(v1, v2);
    } else {
      result[key] = v2;
    }
  }
  return result;
}
// Verification
console.log(deepMerge({a:1,b:{x:2,y:3}}, {b:{y:99},c:4}));
