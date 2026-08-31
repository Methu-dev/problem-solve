let products = [
    { id: 1, name: "Laptop", price: 55000, category: "Computer", available: true },
    { id: 2, name: "Mouse", price: 800, category: "Accessories", available: true },
    { id: 3, name: "Keyboard", price: 1500, category: "Accessories", available: false },
    { id: 4, name: "Monitor", price: 12000, category: "Display", available: true },
    { id: 5, name: "Headphone", price: 2500, category: "Accessories", available: true },
    { id: 6, name: "Webcam", price: 3500, category: "Accessories", available: false }
];

// শুধু available: true product নিয়ে:

// Price অনুযায়ী ছোট থেকে বড় সাজাবে।
// শুধু name + price বের করবে।
// Available productগুলোর মোট price বের করবে।
// সবশেষে সব result console.log করবে।


let product = products.filter((p)=> p.available === true)?.sort((a, b)=> a.price - b.price)
let namePrice = product.map((p)=>{
    return{
        name: p.name,
        price: p.price
    }
})

let totalPrice = product.reduce((acc, current)=>{
    return acc += current.price
},0)
// console.log(totalPrice);

let highProduct = product.sort((a,b)=> b.price - a.price)
console.log(highProduct[0].name);