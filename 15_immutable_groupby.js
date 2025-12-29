// 15. Immutable Array Grouping
function groupBy(arr,key){
  return arr.reduce((a,i)=>{
    const g=i[key];
    (a[g] ||= []).push({ ...i });
    return a;
  },{});
}
// Verification
console.log(groupBy([{type:"fruit",name:"apple"},{type:"vegetable",name:"carrot"}],"type"));
