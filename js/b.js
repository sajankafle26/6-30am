// Js Data Type 
// Primitive Data Type (string,number, boolean,undefined,null, symbol, bigInt)
// let a='sajan'
// console.log(typeof a)
// let b=2.5
// console.log(typeof b)
// let c=true
// console.log(typeof c)
// let d 
// console.log(typeof d)
// let e=null  //bug
// console.log(typeof e)
// console.log(Symbol('ram')==Symbol('ram'))
// console.log(BigInt(2345678987654345678987656789876789876))

// // Non-Primitive Data Type (Array, object )
// let animals=['lion','tiger','monkey', 'cow', 'dog']
// console.log(typeof animals)
// // Object Key:value 
// let products={id:1, title: 'Products 1', category: 'cloth'}
// console.log(typeof products)

// Js Operator 
//2+3 2,3=>Operand +=>operator 
//Arithmetic Operators +,-, *, /, %, ++, --, **
// let a,b 
// a=1; b=4;
// console.log(a+b) //5
// console.log(a-b)  //-3
// console.log(a*b) 
// console.log(4/2) 
// console.log(5%2) 
// console.log(a++) // a=a+1 2
// console.log(a--)
// console.log(a)
// console.log(2**2)

//Assignment Operators: =, +=, -=, *=, /=, %=
// let a=2; let b=4
// console.log(a+=b) //a=a+b 2+4 //6
// console.log(a-=b) //a=a-b 6-4 //2
// console.log(a*=b)
// console.log(a/=b)
// console.log(a%=b)

// //Comparison Operators ==, ===, <, <=, >, >= !=
// console.log(2=='2') // only check value
// console.log(2==='2') // check data type and value
// console.log(2>1)
// console.log(2>=2)
// console.log(1!==3)

// // Logical Operators (&&, ||, !)
// console.log(true && true)
// console.log('admin'=='admin' && 'pass'=='pass')
// console.log(true || false)
// console.log(false || false)
// console.log(true || true)
// console.log(!false)

// //String Operators (+)
// let s='sajan'
// let k='kafle'
// console.log("hello i am "+ s+ " "+ k)

// //template literals js
// console.log(`hello i am ${s} ${k}`)

// //Ternary operator
// console.log(2>2 ? "Its true": "Its false")

//Data Type conversion 
// Explicit Type Conversion (manullay)
let a=Number('2')
console.log(typeof a)
let b=parseInt('2.6')
console.log(b)
let c=Number(true)
console.log(c)
// Implicit Type Conversion (automatically )
let aa='sajan'
let bb=3
console.log(aa+bb)
let cc='5'
let dd=3
console.log(cc-dd)