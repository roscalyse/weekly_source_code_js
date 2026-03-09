const number=1000;
// number=8000;

const index = Object.freeze([1, 2, 3, 4, 5]);

function addIndex(array, value) {
    return Object.freeze(array.concat(value));
}

const newIndex = addIndex(index, 6);
// console.log("Original:", index);
// newIndex[0] =100
// console.log("New:", newIndex);




const user = Object.freeze({
    name: "Clara",
    age: "20",
    nationality: "Uganda"
});
user.name ="Ruth"
function updateUser(user, updates) {
    return Object.freeze(Object.assign({}, user, updates));
}

console.log("Original User:", user);

const updatedUser = updateUser(user, { age: 26, name: "Kelly" });

console.log("Updated User:", updatedUser);