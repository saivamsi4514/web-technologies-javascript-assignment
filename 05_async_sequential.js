// 5. Async Sequential Execution
async function runSequential(tasks){
  const res=[];
  for(const t of tasks){ res.push(await t()); }
  return res;
}
// Verification
runSequential([()=>Promise.resolve("res1"), ()=>Promise.resolve("res2")]).then(console.log);
