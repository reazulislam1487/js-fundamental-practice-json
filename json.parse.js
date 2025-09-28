const jsonString = '{"name":"Reaz","age":25,"isMale":true,"date":"2025-09-28"}';
const objString = '["Reaz","Tasin","Sagor"]';

const parseData = JSON.parse(jsonString, (key, value) => {
  //
  if (key === "age") {
    return 5 + value;
  } else if (key === "date") {
    return new Date(value);
  }
  return value;
});
console.log(parseData);
console.log(objString);
