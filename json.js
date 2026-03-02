//JSON - JS Object Notation
//Notation --> Every key and value in a notation except number and boolean
//JSON.stringify

const person = {
    name: "John",
    age: 20,
    friends: ["Lorme","Normie","Retard", "Orem"],
    isRich: false,
    money: 3400,
};

console.log(person);
console.log(typeof person);

const personJson = JSON.stringify(person);//String Format
console.log(personJson,typeof personJson);

const parseJson = JSON.parse(personJson);//Object Format
console.log(parseJson,typeof parseJson)