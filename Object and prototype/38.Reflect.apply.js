const obj = {name: "j"};
console.log(Reflect.get(obj, "name")); // ✅ "j"


const obj1 = {
  get myValue() { return 42; }
};
console.log(Reflect.get(obj1, "myValue")); // ✅ 42
