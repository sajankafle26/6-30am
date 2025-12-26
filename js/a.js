//document.write("hello world")
console.log("hello Nepal")
console.error("Hello error")
console.warn("Hello warnning")

//Js Variables
var words // declare (create)
words='hello sir' // assign (data storage) 

var fname='sajan'
console.log(words, fname)

//ES6 let, const 
var fname='aarambha'
console.log(fname)
// var can be re-declare and re-assign

let mname='U'
console.log(mname)
  mname='P'
console.log(mname)
// let can not be re-declare but can be re-assign

const lname='kafle'
console.log(lname)
// const can not be re-declare and re-assign

let age=10
console.log(age) //10
if(true)
{
    let age=15
    console.log(age) //15
}
console.log(age) 
//var => global scope 
//let, const=> block scope 