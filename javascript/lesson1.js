const name="Muzammil";
const city="Adelaide";
const targetJob="AI engineer";

//array

const skills=['javascript','python','react']

//functions
function introduce(name,city,job){
    return `${name} lives in ${city} and searching job as a ${job}`

}

const message =introduce(name,city,targetJob);
console.log(message)
console.log(skills)

const expenses = [
  { name: "Groceries", category: "food", amount: 80 },
  { name: "Fuel", category: "transport", amount: 60 },
  { name: "Coffee", category: "food", amount: 6 },
  { name: "Rent", category: "housing", amount: 450 },
];

//filter
const foodExpenses= expenses.filter((expense)=>expense.category==='food');
console.log(foodExpenses);

//map

const expensesName=expenses.map((expense)=>expense.name);
console.log(expensesName)

const expenseFind=expenses.find((expense)=>expense.name==='Fuel')
console.log(expenseFind);

const expensesTotal=expenses.reduce((sum,expense)=> sum+expense.amount,0)
console.log(expensesTotal)