import React, { useReducer, useState } from "react";


const initialState = {
  balance: 50,
  orders: []
}

function reducer(state,action){
  switch(action.type){
    case "BUY":
      if(action.payload.amount > state.balance){
        alert("Insufficient Balance")
        return state
      }

      return{
        ...state,
        balance: state.balance - action.payload.amount,
        orders:[
          ...state.orders,
          {
            id: Date.now(),
            assert: action.payload.assert,
            amount: action.payload.amount
          }
        ]
      };

      case "LOAD_BALANCE":
        return{
          ...state,
          balance: state.balance + action.payload.loadBalance
        }

  }
}

const App=()=>{


  const [state,dispatch] = useReducer(reducer,initialState)
  const [assert,setAssert] = useState("")
  const [amount,setAmount] = useState("")
  const [loadBalance,setLoadBalance] = useState("")

  function handleBuy(){
    const amt = Number(amount)
    if(!assert || amt <= 0) return

    dispatch({
      type:"BUY",
      payload: {assert:assert,amount:amt}
    })
    setAmount("")
    setAssert("")
  }


  function handleLoadBalance(){
    const amt = Number(loadBalance)
    dispatch({
      type:'LOAD_BALANCE',
      payload: {loadBalance:amt}
    })
    setLoadBalance('')
  }

  return(
    <>
      <h2>Balance Calculator</h2>

      <div>
        <h3>Balance: {state.balance}</h3>
        <input type="text" placeholder="Assert" value={assert} onChange={(e)=>setAssert(e.target.value)}/>
        <input type="number" placeholder="Amount" value={amount} onChange={(e)=>setAmount(e.target.value)} />
        <button onClick={handleBuy}>Buy</button>
        <br/>
        <input type="number" placeholder="Load Balance" value={loadBalance} onChange={(e)=>setLoadBalance(e.target.value)}/>
        <button onClick={handleLoadBalance}>Load Balance</button>
        {state.orders.map(order=>(
          <ul key={order.id}>
            <li>{order.assert} - {order.amount}</li>
         
          </ul>
        ))}
      </div>
    </>
  )
}

export default App;