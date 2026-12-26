type PaymentStatus = "paid" | "pending" | "failed";

let paymentStatus: PaymentStatus = "pending";
let orderStatus: PaymentStatus = "paid";

console.log(paymentStatus)
console.log(orderStatus)

interface Product{
    title:string;
    price:number;
    discount?:number}


const mobile:Product={
    title:"Apple",
    price:123
}

const mobile2:Product={
    title:"Apple",
    price:123,
    discount:10
}

console.log(mobile)
console.log(mobile2)