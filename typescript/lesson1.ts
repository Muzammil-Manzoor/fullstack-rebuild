const city:string='Adelaide';
const rent:number=123;
const isPaid:boolean=true;
console.log(city, rent, isPaid);


function greet(name:string):string{
    return "Hello, "+name;
}


function total(price: number, quantity: number): number{
    return price * quantity
}
console.log(greet("Muzammil"));

console.log(total(50,3))


const skills:string[]=['react','python','java']

interface Expense{
    title:string;
    amount:number;
}


const expense:Expense={title:"Food",amount:3232}

console.log(skills);
console.log(expense.title, expense.amount);