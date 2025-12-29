// 10. Async String Processing
async function processString(str){
  const trim=async s=>s.trim();
  const upper=async s=>s.toUpperCase();
  const rev=async s=>s.split("").reverse().join("");
  return rev(await upper(await trim(str)));
}
// Verification
processString(" hello ").then(console.log);
