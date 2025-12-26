// function :- block of code {} , that can be reused for special task

// function decleared 
function welcome()
{
    console.log("Hello I am function")
}

// calling a function
welcome()

// function with argument & parameter
function greeting(a) // parameter
{
    console.log("good",a)
}
greeting('morning') // argument
greeting('night')


//function  with default parameter
function studentInfo(name='student', address='tinkune')
{
    console.log(name,address)
}
studentInfo('sajan','lokenthali')
studentInfo('sagar')
studentInfo()

//ES5
// function expression (store function in variable)
//"function with no name" is known as an anonymous function
let abc=function ()
{
    console.log("hello i am function expression")
}
abc()

// function with return value
function sum(a,b)
{
    return a+b
}
let displaySum=sum(2,3)
console.log(displaySum)
console.log(sum(5,6))


//normal function
function multi(a)
{
    return a*a
}
console.log(multi(3))

//function expression 
let multi1=function(a)
{
    return a*a
}
console.log(multi1(3))

// es6 arrow function single parameter
let multi2=a=>a*a
console.log(multi2(3))
// arrow function with multi parameter
let multi22=(a,b)=>a*b
console.log(multi22(3,4))
//arrow function with no parameter
let text=()=>console.log('no parameter')
text()