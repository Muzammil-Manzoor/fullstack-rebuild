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

function App() {
  return <>
   <Header />

  
  <ExpenseCard title="Food" amount={20} paid={true} />
    <ExpenseCard title="rice" amount={50} paid={false} />

  <ExpenseCard title="Food" amount={30} paid={true} />

 </>
}

export default App;