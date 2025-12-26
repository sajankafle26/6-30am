// scope accessibility and visibility of variables and function

// Hoisting In js behavior where declarations of variables moved to the top of their respective before the code is executed

// GLobal Scope 
//  console.log(a)
//  var a=4
//  console.log(b)
//  let b=5

// function Scope

// abc()
// function abc()  // function decleared 
// {
//     console.log("abc function")
// }
// efg()
// let efg=function()  // variable decleared 
// {
//     console.log("efg function")
// }


// block Scope {} (let, const)
{
    const c=4 
}
 console.log(c)