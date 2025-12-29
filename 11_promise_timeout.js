// 11. Promise Timeout Wrapper
function withTimeout(promise, ms){
  const t=new Promise((_,rej)=>setTimeout(()=>rej("Timeout"), ms));
  return Promise.race([promise,t]);
}
// Verification
withTimeout(new Promise(r=>setTimeout(()=>r("Done"),5000)),2000).catch(console.log);
