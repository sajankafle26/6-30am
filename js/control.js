// control flow if, else, else if , switch case 
// let a = 11
// if (5 > a) {
//     console.log("Its true")
// }
// else if (a == 10) {
//     console.log("Its same")
// }
// else {
//     console.log("its smaller")
// }

// let mark = 96
// if (mark >= 90 && mark <= 100) {
//     console.log("A+")
// }
// else if (mark < 90 && mark >= 80) {
//     console.log("A")
// }

// console.log(new Date())
// console.log(new Date().getFullYear())
// console.log(new Date().getMonth()+1)
// console.log(new Date().getDay()+1)


// let day = new Date().getDay()+1
// switch (day) {
//     case 1: console.log("Today is sunday"); break;
//     case 2: console.log("Today is M"); break;
//     case 3: console.log("Today is T"); break;
//     case 4: console.log("Today is W"); break;
//     default: console.log("UNkown days")
// }

// Loop => for, while, do while, for in , for of 
 console.log("for loop start")
for(let a=10; a< 10; a++)
{
    console.log("for loop", a)
}
 console.log("for loop end")

 let b=10
 while(b< 10)
 {
    console.log("while loop", b)
    b++
 }


//  let pass=''
//  while(pass !== 'pass')
//  {
//     pass=prompt("enter password")
//  }
console.log("login")

// do while loop
let c=1
do 
{
    console.log("do while loop", c)
    c++
}while(c<10)


// for in / for of 
let animals=['lion', 'tiger', 'cow', 'dog', 'cat']
for(let a of animals)
{
   console.log("animal name", a) 
}
for(let a in animals)
{
   console.log("animal index number is", a) 
}

for(let a=1; a<=5; a++)
{
    if(a==3)
    {
        console.log("Today is 3")
        continue;
    }
    console.log(a)
}