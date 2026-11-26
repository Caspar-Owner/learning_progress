// array 

const my_array =[ 0,1,2,3,4,5, "prabhash"]
let myhero = ["supeerman", "spiderman"]
console.log(my_array , myhero[1])

//  array medthods

// push() to add elements
my_array.push(39)
console.log(my_array)

// pop() to remove last object
my_array.pop()
console.log(my_array)

// unshift() add any element to the first position
my_array.unshift(0 , 32)
console.log(my_array)

// shift() remove any element from the first position
my_array.shift(0)
console.log(my_array)

// .includes() to find if any element is in the array or not (Ture/False)
console.log(my_array.includes(2))

// .indexOf() find location/position of an element in the array
console.log(my_array.indexOf(2))

// .join() covert array to typeof string
const newarray = my_array.join()
console.log(typeof(newarray))
console.log(newarray)

slice, splice 
// slice gets the range u requrier 
// splice gets the range u requrier ,and altor the array and removes the range from the array 
const myArray = [0,1,2,3,4,5]
console.log("A", myArray.slice(1,4))
console.log("A",myArray)
console.log("B",myArray.splice(1,4))
console.log("B",myArray)
