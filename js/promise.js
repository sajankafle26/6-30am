let meroPromise = new Promise((resolve, reject) => {
    if (2 == 5) {
        resolve('happy')
    }
    else {
        reject('sad')
    }
})
//console.log(meroPromise)
//meroPromise.then(()=>console.log("sucuess done")).catch(()=>console.log("fail done")).finally(()=>console.log("only printed"))

//fetch('https://dummyjson.com/products').then(a=>a.json()).then(b=>console.log(b. products)).catch(()=>console.log("error in API"))


async function checkData() {
    try {
        let abc = await meroPromise
        console.log(abc)
    } catch (error) {
        console.log(error)
    }
}
checkData()

async function getData() {
    try {
        let fetchData = await fetch('https://dummyjson.com/products')
        let jsonData = await fetchData.json()
        console.log(jsonData.products)
    } catch (error) {
        console.log(error)
    }
}
getData()




async function insertData() {
    try {
        let fetchData = await fetch('https://dummyjson.com/products/add', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                title: 'BMW Pencil',
            })
        })
        let jsonData = await fetchData.json()
        console.log("insert Data succuess",jsonData)
    } catch (error) {
        console.log(error)
    }
}
insertData()

 