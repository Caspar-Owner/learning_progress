const marvel_hero = ["ironman", "thor", "loki"]
const dc_hero = ["superman", "wonderwoman", "flash"]

// // push is a bit problemmatic in getting array in array 
// marvel_hero.push(dc_hero)
// console.log(marvel_hero)

// // concat is good for this array marage 2 array
// const allHero = marvel_hero.concat(dc_hero)
// console.log(allHero)

// spread is easy then concat
const allHero = [...dc_hero, ...marvel_hero]
console.log(allHero)

//.flat() make easy to use array
const messyArray = [1,2,3,4,5,[1,2,3],[1,2,3,4[1,2,3]]]
const goodArray = messyArray.flat(Infinity)
// const goodArray = messyArray.flat(3)
console.log(goodArray)

// .isArray() asks if the object a array ? (Ture/False)
console.log(Array.isArray("prabhash"))
// .from() convert elent to array
console.log(Array.from("prabhash"))

console.log(Array.from({name : "prabhash"}))

// .of() gets all the element and combine all to one array
let goal1 = 100
let goal2 = 150
let goal3 = 200
console.log(Array.of(goal1, goal2, goal3))