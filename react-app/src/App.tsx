import { useState } from "react";

function Header() {
  return (
    <header>
      <h1>My Expenses</h1>
      <p>React basics, Day 6</p>
    </header>
  );
}

type ExpenseProps={
  title: string;
  amount: number;
  paid: boolean;
}

function ExpenseCard({title,amount,paid}:ExpenseProps){

return(
   <div>
      <p>Title: {title}</p> 
      <p>Amount: ${amount}</p>
      <p>{paid ? "Paid" : "Not paid"}</p>
    </div>
)
}


function QuantityPicker(){

  const [quantity,setQuantity]=useState(1);

  const addToggle=()=>setQuantity((previousQuantity) => previousQuantity + 1);
  function subToggle(){
      setQuantity((previousQuantity) => previousQuantity===1?1:previousQuantity-1 )


  //   if (quantity===1)
  //     return setQuantity(1);
  //   else
  //     setQuantity((previousQuantity) => previousQuantity-1 )
  }
  return<>

  <button onClick={addToggle}>+</button>{quantity}
  <button onClick={subToggle}>-</button>
  </>

}


function App() {
  return <>
   <Header />

  
  <ExpenseCard title="Food" amount={20} paid={true} />
    <ExpenseCard title="rice" amount={50} paid={false} />

  <ExpenseCard title="Food" amount={30} paid={true} />
<QuantityPicker/>
 </>
}

export default App;