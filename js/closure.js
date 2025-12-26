// closure  in js 
function outer()
{
    let fname='sajan'
    function inner()
    {
        console.log(fname)
    }
    return inner
}
let d=outer()
d()

function myccount()
{
    let balance=100;
    return function deposit(amt)
    {
        balance+=amt 
        console.log("new balc:-", balance)
    }
}
let abc=myccount()
abc(200)
abc(1200)