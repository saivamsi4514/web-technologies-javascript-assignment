// 14. Async Task Queue (Concurrency 1)
class TaskQueue{
  constructor(){ this.current=Promise.resolve(); }
  add(task){
    this.current=this.current.then(()=>task());
    return this.current;
  }
}
// Verification
const q=new TaskQueue();
q.add(()=>Promise.resolve(console.log("task1 completed")));
q.add(()=>Promise.resolve(console.log("task2 completed")));
