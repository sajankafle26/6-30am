//javascript synchronous Vs asynchronous
//synchronous(Line by Line execute)
console.log("a")
console.log("b")
console.log("c")

//asynchronous (settimeout)
console.log("a")
// setTimeout(function, time)
setTimeout(()=>{
    console.log("b")
}, 3000) //3s=> 3000ms
console.log("c")

console.log("food buy")
setTimeout(()=>{
    console.log("food cooking")
}, 4000)
console.log("food eat")


// CallBack function  function passed as an argument to another function,
console.log("callback food buy")
function cooking(callback)
{
    console.log("callback food  cooking")
    callback()
}
function eat()
{
    console.log("callback food eat")
}
setTimeout(cooking,5000,eat)

//Task: Create a function that takes two numbers and a callback function. The function should add the two numbers and then pass the result to the callback function, which will multiply the result by 2 and print it.
function addNumber(a,b,callback)
{
    let sum=a+b 
    callback(sum)
}
function multiply(a)
{
    console.log("result multi by 2", a*2)
}
addNumber(5,15, multiply)

//change uppercase 
let string='sajan'
console.log(string.toUpperCase().length)

// Task: Create a function that takes a string and a callback function. The function should convert the string to uppercase and then pass the result to the callback function, which will print the length of the uppercase string.
function uppercaseString(a,callback)
{
   let res= a.toUpperCase()
   callback(res)
}
function checkLength(b)
{
    let res1=b.length
    console.log(`Given string ${b} lenth is ${res1}`)
}
uppercaseString('nepal1',checkLength)

//CallBack Hell
function step1(callback)
{
    setTimeout(()=>{
        console.log("STep1 completeed")
        callback()
    }, 4000)
}
function step2(callback)
{
    setTimeout(()=>{
        console.log("STep2 completeed")
        callback()
    }, 5000)
}
function step3()
{
    setTimeout(()=>{
        console.log("STep3 completeed")
    }, 7000)
}
 step1(() => {
    step2(() => {
        step3();
    });
});

// Promise 
// asyn await (try cache)