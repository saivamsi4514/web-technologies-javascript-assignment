// 9. Event Emitter
class EventEmitter{
  constructor(){ this.events={}; }
  on(e,fn){ (this.events[e] ||= []).push(fn); }
  emit(e,d){ (this.events[e]||[]).forEach(fn=>fn(d)); }
  off(e,fn){ this.events[e]=(this.events[e]||[]).filter(f=>f!==fn); }
}
// Verification
const em=new EventEmitter();
em.on("data",console.log);
em.emit("data",10);
