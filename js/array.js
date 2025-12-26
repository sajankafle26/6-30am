//array => single variables ma multi data storage 
let animals=['lion','tiger', 'dog', 'cat','goat']
let fruits=new Array('mango', 'apple', 'banana', 'kiwi')

//Element access (start indexing from 0)
console.log(animals[3])
console.log(fruits[3])
// access all element by for loop
for(let a=0; a<animals.length; a++)
{
    console.log("for loop",animals[a])
}
// access all element by for of loop
for(let q of fruits)
{
    console.log("for of", q)
}
for(let q in fruits)
{
    console.log("for of", q)
}

//adding 
animals.push('elephant')
console.log(animals)
animals.unshift('fox')
console.log(animals)
//removing
animals.pop()
console.log(animals)
animals.shift()
console.log(animals)
// replacing
animals[2]='puppy'
console.log(animals)

animals.splice(1,0,'ant','bird')
console.log(animals)
console.log(animals.slice(0,2))
console.log(animals.join('/'))
console.log(animals.sort())
console.log(animals.reverse())
console.log(animals.concat(fruits))
console.log(animals.includes('lion'))
console.log(animals.indexOf('lion'))
console.log(animals.lastIndexOf('lion'))
console.log(animals.length)


let number =[20,10,50, 100, 4, 80]
// map, find, filter 
let dataadd=number.map(abc)
function abc(a)
{
    return a+5
}
console.log(dataadd)
let dataadd1=number.map((a)=> a+5)
console.log(dataadd1)

// find 
let findData=number.find((a)=>a> 40)
console.log(findData)
//filter
let filterData=number.filter((a)=>a> 40)
console.log(filterData)

let person=['sajan','sagar', 'nirmal', 'kiran']
person.map(a=>console.log(`Mr. ${a}`))

number.map(a=>console.log(a))