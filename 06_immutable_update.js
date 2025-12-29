// 6. Immutable Update of Nested Object
function update(obj, path, value){
  const [k,...rest]=path;
  if(rest.length===0) return { ...obj, [k]: value };
  return { ...obj, [k]: update(obj[k]||{}, rest, value) };
}
// Verification
const user={user:{profile:{age:25}}};
console.log(update(user,["user","profile","age"],30));
