// 13. Debounce
function debounce(fn, delay){
  let id;
  return function(...args){
    clearTimeout(id);
    id=setTimeout(()=>fn.apply(this,args), delay);
  };
}
// Verification
const d=debounce(()=>console.log("Called"),500);
d(); d(); d();
