const expense={title:"Food",amount:50}

const {title,amount}=expense;

console.log(`${title} costs ${amount} dollars `)


const skills= ['react','python'];
const newSkills= [...skills,'django']
console.log(skills)
console.log(newSkills)


function total(...numbers){
return(numbers.reduce((sum,number)=>(sum+number),0))
}

console.log(total(10,20,30));